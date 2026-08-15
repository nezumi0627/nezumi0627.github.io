# nezumi0627.github.io — v2

個人ポートフォリオの **v2**。旧サイト(黄金の林檎シネマティック)は [nezumi0627.github.io-old](https://github.com/nezumi0627/nezumi0627.github.io-old) にアーカイブ。

## デザイン

Tactile Brutalism — 2026年のWebデザイントレンドを採用。

- シャープな 1px ボーダー / ドロップシャドウなし / 角丸なし
- 黒基調 + 単一の酸色アクセント `#ff3d00`
- 特大ネオセリフ見出し(Fraunces) + モノスペース(Space Mono)
- CSS ノイズ/グレイン、マーキー、ベントグリッド
- `prefers-reduced-motion` 対応

## スタック

- [Astro 7](https://astro.build) — 静的出力・初期JSゼロ
- TypeScript
- 素の CSS(CSS Custom Properties)
- 最小 JS: IntersectionObserver によるスクロール reveal のみ

## 起動

```sh
npm install
npm run dev      # 開発サーバー localhost:4321
npm run build    # dist/ に静的出力
npm run preview  # ビルド結果のプレビュー
```

## デプロイ

GitHub Actions (`.github/workflows/deploy.yml`) が main プッシュ時にビルドし、GitHub Pages へ自動デプロイする。
