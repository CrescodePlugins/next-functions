# 次にやる関数

[English](README.md)

[Crescode](https://github.com/H0td0gd0g/crescode/blob/main/README.ja.md) のプラグインです。呼び出し先がすべて完了していて、今すぐ着手できる関数に印を付けます。

![今すぐ着手できる関数が枠で囲まれた画面](docs/images/ja.png)

## 入れる

1. [next-functions.zip](https://github.com/CrescodePlugins/next-functions/releases/latest/download/next-functions.zip) をダウンロードする
2. Crescodeの右上の「…」→「プラグイン」→「ファイルから追加」で、ZIPを展開せずに選ぶ

## 開発

```sh
node --test       # Node.js 20以上が必要
python3 pack.py   # distにZIPを作る
```

自分のプラグインを作るときは、[plugin-template](https://github.com/CrescodePlugins/plugin-template/blob/main/README.ja.md) から始めてください。

## ライセンス

[Apache License 2.0](LICENSE)
