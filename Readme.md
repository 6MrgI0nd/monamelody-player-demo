# Monamelody Player(demo)

Monapartyのトークンに紐づいた MML（Music Macro Language）データを IPFS から取得し、ブラウザ上で再生する Web アプリのデモ版です。
本格的なサービスを作るためでなくMonacoinやMonaprty、MMLなどの技術を活用するアイデアを投げることを目的として作成されました
改善や拡張などご自由になさってください

コードはほとんどGeminiに生成してもらったものです。ご了承ください

## [Demoページ](https://6mrgi0nd.github.io/monamelody-player-demo/)

## Demoページの使い方
1. ブラウザ拡張機能 [Mpurse](https://github.com/tadajam/mpurse) をインストールし、ログインします。
2. ページ内の「Mpurseに接続」ボタンを押してアドレスを連携します。
3. 保有している Monamelodyに対応するトークンの一覧が表示されたら、再生したい曲のボタンをクリックします。
## 仕様及び登録方法
1. 対応ファイル  
    **FlMML**（おー氏作（~~http://flmml.codeplex.com~~ 現在は閉鎖））対応のテキストファイル
    拡張子は **.flmml** または **.mml** 。負荷軽減のためファイルサイズは**16Kb**までに制限中
    以上の条件を満たすファイルをIPFSネットワーク上にアップロードし、CIDを控えてください。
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
         "is-ai-generated": false,
         "format":"flmml",
         "cid": "bafkreigk564vgjogyni3ahbnge3msms6nhhsdo7nb7xgtc6qwwni2lovoq"
   }
}
```
現在、当アプリで実際に利用するものは"Monamelody"以下の"cid"のみとなります
些細な表記ミスで（「**,**」の位置を間違えるなど）Monacardも正常に読み込めなくなります。書き換える際はバックアップを取るなどしてください。 

## 使用ライブラリ・ライセンス
本アプリでは以下のオープンソースソフトウェアを使用しています。各ライセンスの詳細は `public/THIRD-PARTY-LICENSES.txt` をご参照ください。開発者ならびに関係者の皆様に感謝します。

* [@helia/verified-fetch](https://github.com/ipfs/helia-verified-fetch) (Apache-2.0 OR MIT)
* [flmml-on-html5](https://github.com/argentum384/flmml-on-html5) (BSD 3-Clause License)
