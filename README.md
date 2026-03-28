# へべれけ度メーター

React + Vite（JavaScript）の静的Webアプリです。`npm run build` で `dist/` を生成します。

## Cloudflare Pages などへのデプロイ

本番では **必ず `npm run build` の結果である `dist` ディレクトリだけ**を公開してください。

リポジトリ直下をそのまま静的配信すると、ブラウザは `index.html` から `/src/main.jsx` を読みに行きます。多くのサーバーは `.jsx` を `application/octet-stream` で返すため、次のようなエラーになります。

> Failed to load module script … MIME type of "application/octet-stream"

ビルド後の `dist/index.html` では `/assets/index-….js` のみを読み込み、この問題は発生しません。

| 設定 | 値 |
|------|-----|
| ビルドコマンド | `npm run build` |
| 出力ディレクトリ（ビルド成果物） | `dist` |
| Node バージョン | 20 前後（環境変数 `NODE_VERSION=20` など） |

## スクリプト

- `npm run dev` — 開発サーバー
- `npm run build` — 本番ビルド
- `npm run preview` — ビルド結果のプレビュー
