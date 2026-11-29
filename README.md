# ひらめきラボ — 雑学チャレンジ (Trivia)

10ジャンル×各100問＝**全1,000問**の日本語4択雑学クイズアプリです。

## 主な機能

- **全1,000問・10ジャンル収録**:
  - 生きもの・天文・地理・植物・音楽・歴史・科学・食と生活・言葉と文化・からだ（各100問）
  - 各ジャンル専用の銅版画風挿絵（10種）
- **通常クイズ（1回最大5問）**: 回答済み除外のオン/オフ、ジャンル絞り込み、フィッシャー・イェーツ法によるシャッフル、ヒント開閉、解説表示、全問振り返り
- **参考文献リンク**: 全1,000問それぞれの回答後解説・振り返り・学習ノートに実在確認済みの参考文献リンク（日本語版 Wikipedia 該当記事）を掲載。フッターから主な公的出典一覧も閲覧可能
- **アカウントログイン & 進行状況の保存・引き継ぎ**:
  - ユーザーID＋パスワード（PBKDF2-SHA256 ハッシュ保存）でのアカウント登録・ログイン・ログアウト・パスワード変更
  - ゲストプレイ中の記録を新規登録時にアカウントへ引き継ぎ可能
  - **引き継ぎコード**（圧縮ベース64）および **JSONバックアップファイル** による別端末への復元・統合に対応
- **学習ノートと復習**: 回答済み件数（ジャンル別進捗バー付き）、間違えた問題の一覧（最新回答順）、通常スコアを保ったまま1問ずつ解き直す復習モード
- **成績履歴・オフライン・キーボード対応**: 直近20回の成績記録、`A`〜`D` / `1`〜`4` / `Esc` キー操作、別タブ同期、完全オフライン動作
- **HisatorNotebook Pro / Max ライセンス認証（広告非表示）**:
  - ECDSA P-256 公開鍵署名トークン（`HNLIC1.<payload>.<signature>`）をブラウザの Web Crypto API で検証
  - **Pro 版以上（Pro / Max）** が有効な場合はフッター広告・1時間ごとの広告ポップアップを完全非表示
  - 未認証または Free プランの場合は、初回アクセスから1時間後および閉じてから1時間ごとに案内ポップアップを表示

## ライセンス発行 CLI（管理者向け）

秘密鍵はローカルの `secrets/`（`.gitignore` 除外）に保管し、公開リポジトリには含めません。

```bash
# 新規鍵ペア生成（出力された公開鍵JWKを dist/license.js に設定）
node tools/license-cli.cjs keygen

# Pro / Max ライセンストークン発行
node tools/license-cli.cjs issue --plan pro --sub user@example.com --days 365
node tools/license-cli.cjs issue --plan max --sub vip@example.com --days 365
```

## ディレクトリ構成

- `materials/`: 全1,000問の原本 (`questions.json`)、ジャンル挿絵10種 (`art/`)、`favicon.svg`
- `reference/`: 画面を構成する HTML / CSS の原本 (`index.html`, `style.css`)
- `prepare.cjs`: `materials/questions.json` から `dist/questions.js` を生成するスクリプト
- `dist/`: 実行用静的ファイル一式 (`index.html`, `style.css`, `favicon.svg`, `art/`, `questions.js`, `players.js`, `app.js`)

## ローカル起動

```bash
node prepare.cjs
python -m http.server 4186 --bind 127.0.0.1 --directory dist
```

起動後、ブラウザで `http://127.0.0.1:4186/` を開くか、`dist/index.html` を直接開いてオフラインで利用できます。
