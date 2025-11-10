# ラテアート練習 Web アプリ（TypeScript + React + Vite）

バリスタ練習のための **スチーム手順／ラテアート手順／練習記録（動画・⭐評価・チェック項目・メモ）／参考動画（お気に入り）／トラブルシューティング** をひとまとめにした、**ローカルのみで動くSPA**です。データは **localStorage** に保存され、サーバ不要で学習ログを残せます。

---

## 🧰 技術スタック

* **Vite + React + TypeScript**
* **react-router-dom**（ルーティング）
* **localStorage**（練習記録・お気に入り動画の永続化）
* 素の CSS（レスポンシブ対応の軽量スタイル）

---

## 🚀 クイックスタート

```bash
# 1) 依存インストール
npm install

# 2) 開発サーバ起動
npm run dev
# -> ブラウザで http://localhost:5173 を開く

# 3) 本番ビルド
npm run build

# 4) ビルドのプレビュー（ローカル確認）
npm run preview
```

> 既に別プロジェクトで :5173 が使われている場合は、Vite が別ポートを割り当てます。ターミナルに表示されるURLをご確認ください。

---

## 🗂 ディレクトリ構成

```
latte-art-app/
├─ public/
│  └─ gifs/                      # お手本GIF置き場（任意）
├─ src/
│  ├─ components/
│  │  ├─ Header.tsx / Header.css
│  │  ├─ Footer.tsx / Footer.css
│  │  ├─ StarRating.tsx          # ⭐ 5段階評価コンポーネント
│  │  └─ VideoCard.tsx           # YouTube埋め込み＋削除ボタン
│  ├─ hooks/
│  │  └─ useLocalStorage.ts      # localStorage ラッパー
│  ├─ pages/
│  │  ├─ Home.tsx                # 5ページへ遷移
│  │  ├─ Steam.tsx               # スチーミング手順（GIFプレースホルダ）
│  │  ├─ LatteArt.tsx            # 描き方手順（GIFプレースホルダ）
│  │  ├─ Record.tsx              # 練習記録（動画/評価/チェック/メモ）
│  │  ├─ Videos.tsx              # 参考動画（YouTubeお気に入り）
│  │  └─ Troubleshoot.tsx        # Q&A
│  ├─ App.tsx                    # ルーティング＆共通レイアウト
│  ├─ main.tsx                   # エントリポイント
│  └─ index.css                  # 全体スタイル
├─ index.html
├─ package.json
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts
```

---

## ✨ 主な機能

### 1. スチーム手順 / ラテアート手順

* 手順を **データ駆動** で表示（タイトル／説明／GIFプレースホルダー）
* 後述の手順で **お手本GIF** を差し替え可能

### 2. 練習記録

* **日付選択**＋**動画アップロード（スマホ動画OK）**
  ※動画はブラウザ内で `dataURL` として保存（localStorage）
* **⭐ 5段階評価**
* **チェック項目**（例：かさ上げ／空気の量／攪拌時間／手首の返し）
* **メモ**（自由記述）
* 一覧表示・削除

### 3. 参考動画（YouTube）

* YouTube URL とタイトルを入力して **お気に入り登録**
* アプリ内で **埋め込み再生**・**削除**が可能

### 4. トラブルシューティング

* よくある失敗を **Q&A形式**で掲載（自由に追記可能）

---

## 🧩 GIF の追加・表示方法

### 方法A（最も簡単・推奨）

1. プロジェクト直下にフォルダを作成：

   ```
   public/gifs/
   ```
2. GIFファイルを配置（例）：

   ```
   public/gifs/steam_purge.gif
   ```
3. ページ側から **絶対パス** で参照：

   ```tsx
   // Steam.tsx のステップ定義例
   const steamSteps = [
     { title: '空吹かし', description: '…', gif: '/gifs/steam_purge.gif' },
   ];
   ```

> `C:\...` のようなPCローカルパスは使えません。必ず `/gifs/...` のURLとして参照してください。

### 方法B（ビルド最適化に乗せたい）

1. `src/assets/gifs/` に配置
2. 使うTSXで import：

   ```tsx
   import purgeGif from '../assets/gifs/steam_purge.gif';
   <img src={purgeGif} alt="空吹かし" />
   ```

---

## 🧾 localStorage のデータ形

### 練習記録（キー: `practiceRecords`）

```ts
type PracticeRecord = {
  id: string;            // uuidなど
  date: string;          // 'YYYY-MM-DD'
  videoDataUrl?: string; // dataURL (アップロード動画の簡易保存)
  videoName?: string;
  rating: number;        // 1..5
  memo: string;
  checks: {
    raise: boolean;      // かさ上げ
    air: boolean;        // 空気の量
    stir: boolean;       // 攪拌時間
    wrist: boolean;      // 手首の返し
  };
};
```

### お気に入り動画（キー: `favoriteVideos`）

```ts
type FavoriteVideo = {
  id: string;   // uuidなど
  title: string;
  url: string;  // YouTube URL
};
```

> **バックアップ**：Chrome の DevTools → Application → Local Storage からエクスポート可能。
> **消去**：同画面で該当キーを削除するとアプリ内のデータも消えます。

---

## 🛠 よくあるトラブルと対処

* **GIFが表示されない**

  * ブラウザで `http://localhost:5173/gifs/xxx.gif` を直叩き → 404なら置き場所またはファイル名が違います
  * 画像URLに `?v=1` を付けてキャッシュ回避
* **ポートが違う**

  * すでに:5173が使用中だと Vite が別ポートで起動します。ターミナルに出るURLが正です。
* **動画が重い**

  * localStorageに `dataURL` として保存するため、**短尺推奨**。長尺はクラウド保存＋URL管理を検討
* **ルート追加してもページが出ない**

  * `App.tsx` の `<Routes>` に `Route` を足したか確認。`path` と `Link/navigate` の綴りもチェック。

---

## 🔧 開発ガイド（拡張時のコツ）

* **ページの追加**

  1. `src/pages/NewPage.tsx` を作る
  2. `App.tsx` の `<Routes>` に `<Route path="/new" element={<NewPage />} />` を追加
  3. `Header.tsx` のナビにリンクを追加

* **練習記録の項目を増やす**

  1. `PracticeRecord` 型にフィールドを追加
  2. `Record.tsx` のフォームと表示に項目を追加
  3. 既存データとの互換に注意（undefined許容や初期値付与）

* **参考動画にタグ機能を追加**

  * `FavoriteVideo` に `tags: string[]` を追加 → 追加・絞り込みUIを実装

---

## 🌐 デプロイのメモ

* GitHub Pages / Netlify / Vercel などの静的ホスティングに適しています。
* **GitHub Pages**（例）

  * `npm run build` で `dist/` を作成 → Pages で `dist` を公開（ビルド/デプロイは各サービスのガイドに沿って設定）

---

## 🤝 コントリビュート

1. issue で提案・不具合報告
2. ブランチを切って修正
3. PR（変更点のスクショや動作手順があると助かります）

---

## 📄 ライセンス

MIT (c) 2025 Taisei Yukawa

---

## 🧭 作者メモ（読む順）

* 起動：`index.html` → `src/main.tsx` → `src/App.tsx`
* 機能本体：`src/pages/*`
* 再利用UI：`src/components/*`
* 永続化の心臓：`src/hooks/useLocalStorage.ts`

> **App.tsx が地図**、**useLocalStorage.ts が倉庫**。この2つを押さえると拡張が速いです。
