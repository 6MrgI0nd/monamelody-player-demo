# Monamelody Player(demo)

これはMonaparty(Counterpartyを基にしたMonacoinブロックチェーン上のプラットフォーム)のトークンに紐づいた MML（Music Macro Language）データを IPFS から取得し、ブラウザ上で再生する Web アプリのデモ版です。  
本格的なサービスを作るためでなく、ここで紹介する既存の技術やプロジェクトを活用するアイデアを投げることを目的として作成されました。  
使用ライブラリ以外の部分関する改善拡張等はご自由になさってください。

コードはほとんどGeminiに生成してもらったものです。ご了承ください。権利、またはセキュリティ上問題のあるコードが含まれていた場合はご報告いただければ幸いです。

## [Demoはこちら](https://6mrgi0nd.github.io/monamelody-player-demo/)

## Demoの使い方
1. ブラウザ拡張機能 [Mpurse](https://github.com/tadajam/mpurse) をインストールし、ログインします。
2. ページ内の「Mpurseに接続」ボタンを押してアドレスを連携します。
3. 保有している Monamelodyに対応するトークンの一覧が表示されたら、再生したい曲のボタンをクリックします。
## 登録方法及び仕様
1. 登録方法  
    FlMML（おー氏作（~~http://flmml.codeplex.com~~ 現在は閉鎖））対応のテキストファイルを用意。  
    拡張子を `.flmml` または `.mml` に書き換え。  
    以上の条件を満たすファイルをIPFSネットワーク上にアップロードし、CIDを控えてください。  
    負荷軽減のためファイルサイズは16Kbまでに制限しています。
3. 仕様  
    トークンのdescriptionへJSON形式で書き込みます。[参考：Monacard2.0仕様](https://card.mona.jp/monacard2)

例
```
{
   "monacard": {
         "leave_out": "割愛",
   },
   "monamelody": {
         "title": "Innsbruck ich muss dich lassen-short",
         "desc": "Originally composed by Heinrich Isaac",
         "isAiGenerated": false,
         "format":"flmml",
         "cid": "bafkreigk564vgjogyni3ahbnge3msms6nhhsdo7nb7xgtc6qwwni2lovoq"
   }
}
```
現在、本アプリで実際に利用するものは"Monamelody"以下の"cid"のみとなります。  
些細な表記ミスで（「**,**」を打ち間違えるなど）Monacardも正常に読み込めなくなります。書き換える際はバックアップを取るなどしてください。  
Javascriptではキャメルケース（isAiGeneratedのようにアンダーバーを使わず大文字と小文字を併用）が一般的なようです。  

## 使用ライブラリ・ライセンス
本アプリでは以下のオープンソースソフトウェアを使用しています。各ライセンスの詳細は `public/THIRD-PARTY-LICENSES.txt` をご参照ください。開発者ならびに関係者の皆様に感謝します。

* [@helia/verified-fetch](https://github.com/ipfs/helia-verified-fetch) (Apache-2.0 OR MIT)
* [flmml-on-html5](https://github.com/argentum384/flmml-on-html5) (BSD 3-Clause License)
