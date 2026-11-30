import { verifiedFetch } from '@helia/verified-fetch';
import { FlMML } from 'flmml-on-html5';

const connectBtn = document.getElementById('connectBtn');
const showList = document.getElementById('showList');
const ALLOWED_EXT = /\.(fl)?mml$/i;
const MAX_BYTES = 16 * 1024;

const flmml = new FlMML({
  workerURL: new URL('flmml-on-html5/dist/flmml-on-html5.worker.js', import.meta.url).href
});

let activeController = null;

function extractCid(description) {
  try {
    const { monamelody } = JSON.parse(description || '{}');
    if (!monamelody) return null;

    const str = typeof monamelody === 'string' ? monamelody : JSON.stringify(monamelody);
    const match = str.match(/(Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{58,})(\/[^\s"'<>]*)?/);
    if (!match) return null;

    const [fullPath, , subPath] = match;
    if (subPath && !ALLOWED_EXT.test(subPath.split('?')[0])) return null;

    return fullPath;
  } catch {
    return null;
  }
}

async function fetchTextWithLimit(url, controller, maxBytes = MAX_BYTES, timeoutMs = 30000) {
  const timer = setTimeout(() => controller.abort(new Error('接続がタイムアウトしました。')), timeoutMs);

  const abortWith = (msg) => {
    const err = new Error(msg);
    controller.abort(err);
    throw err;
  };

  try {
    const res = await verifiedFetch(url, { signal: controller.signal });
    if (!res.ok) abortWith(`データ取得エラー (HTTP ${res.status})`);

    const type = res.headers.get('content-type') || '';
    if (/^(image|audio|video)\//i.test(type)) abortWith(`非対応のファイル形式です (${type})`);

    const len = res.headers.get('content-length');
    if (len && Number(len) > maxBytes) abortWith(`楽譜サイズが上限(${maxBytes}B)を超えています。`);

    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((received += value.byteLength) > maxBytes) abortWith(`楽譜サイズが上限(${maxBytes}B)を超えました。`);
      chunks.push(value);
    }

    const merged = new Uint8Array(received);
    chunks.reduce((offset, chunk) => (merged.set(chunk, offset), offset + chunk.byteLength), 0);

    if (merged.includes(0)) abortWith('バイナリファイルは再生できません。');
    return new TextDecoder().decode(merged);
  } catch (e) {
    if (controller.signal.aborted) throw controller.signal.reason;
    if (e instanceof TypeError || /fetch|network|cors/i.test(e.message)) {
      throw new Error('通信ブロックまたはネットワークエラーが発生しました。');
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

connectBtn.addEventListener('click', async () => {
  if (!window.mpurse) {
    showList.textContent = 'エラー: window.mpurse が見つかりません。';
    return;
  }

  connectBtn.disabled = true;
  try {
    showList.textContent = '1. Mpurseにアドレスを要求中...';
    const address = await window.mpurse.getAddress();

    showList.textContent = `2. アドレス取得成功 (${address})。トークン取得中...`;
    const res = await window.mpurse.mpchain('balances', { address });
    const list = Array.isArray(res) ? res : (res?.data ?? []);

    const validTokens = list.flatMap(t => {
      const cid = extractCid(t.description);
      return cid ? [{ name: t.asset_longname || t.asset, cid }] : [];
    });

    if (!validTokens.length) {
      showList.textContent = `アドレス: ${address}\n再生可能なMonamelodyトークンはありません。（全${list.length}件中）`;
      return;
    }

    showList.textContent = `アドレス: ${address}\n\n再生可能なトークン一覧（${validTokens.length}件 / 全${list.length}件）:\n\n`;

    for (const { name, cid } of validTokens) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `▶ ${name}`;
      btn.className = 'token-item';
      btn.style.display = 'block';
      btn.style.marginBottom = '8px';
      btn.style.cursor = 'pointer';

      btn.onclick = async () => {
        activeController?.abort('canceled');
        const controller = new AbortController();
        activeController = controller;

        FlMML.prepare('play');
        try {
          const text = await fetchTextWithLimit(`ipfs://${cid.trim()}`, controller);
          if (controller.signal.aborted) return;
          flmml.stop();
          flmml.play(text);
        } catch (err) {
          if (err !== 'canceled') alert(err.message);
        }
      };
      showList.appendChild(btn);
    }
  } catch (err) {
    showList.textContent = `エラー発生: ${err?.message || String(err)}`;
  } finally {
    connectBtn.disabled = false;
  }
});

