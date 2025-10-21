# TypeScript Calculator

Vanilla TypeScript + Webpack で作成したシンプルな計算機アプリです。

## 目的

このプロジェクトは以下の学習を目的としています

- **TypeScript**のアプトプット実践
- **Webpack**の設定を通じたバンドルツールの理解
- トランスパイルの仕組みの学習
- クラスベースのオブジェクト指向設計の実践

## スクリーンショット

<div align="center">
  <img src="./images//calculator-sp.png" alt="縦レイアウト" width="300">
  <img src="./images//calculator-pc.png" alt="横レイアウト" width="500">
</div>

## 機能

- 基本的な四則演算(+、-、×、÷)
- 連続計算対応(5 + 3 + 2 = など)
- レスポンシブデザイン(1200px 以上で横レイアウトに切り替え)
- 演算子表示機能

## 技術スタック

- TypeScript
- Webpack
- CSS
- HTML5

## セットアップ

```bash

# リポジトリをクローン
$ git clone https://github.com/takeshi0518/typescript-calculator.git

```

```bash

# ディレクトリに移動
$ cd typescript-calculator

```

```bash

# 依存関係をインストール
$ npm install

```

```bash
# 開発サーバーを起動

$ npm start

```

```bash
## ビルド

$ npm run build

```

## 今後の開発予定

- [ ] 小数点入力
- [ ] +/-ボタン(符号反転)
- [ ] %ボタン
- [ ] 桁数制限
