# GitHub Info Extractor 🔍

GitHubのリポジトリURLを入力するだけで、AI（Google Gemini）がそのプロジェクトの概要・特徴・技術スタック・インストール方法などを自動的に抽出し、きれいなレポートとして生成・保存してくれるWindowsデスクトップアプリケーションです。

## ✨ 特徴

- **カンタン解析**: ターミナル操作不要。URLを貼り付けてボタンを押すだけ。
- **AI要約**: `README.md` や `package.json` をAIが解析し、日本語で分かりやすく要約します。
- **自動モデル選択**: お使いのAPIキーで利用可能な最新のGeminiモデル（2.0 Flash / 1.5 Proなど）を自動で選択します。
- **エクスポート機能**: 解析結果をプレビューしてから、Markdownファイルとしてローカルに保存できます。
- **BYOK (Bring Your Own Key)**: ご自身のGoogle Gemini APIキーを使用するため、セキュアで安価（無料枠利用可能）に利用できます。

## 🚀 インストール & 起動方法

### 前提条件
- Node.js (v18以上推奨) がインストールされていること

### セットアップ
1. このリポジトリをクローンまたはダウンロードします。
   ```bash
   git clone https://github.com/okamotoryolee/GitCrawling.git
   cd GitCrawling/git-info-extractor
   ```
2. 依存関係をインストールします。
   ```bash
   npm install
   ```

### 起動
以下のいずれかの方法で起動できます。

- **バッチファイル（Windows向け）**: フォルダ内の `launch_app.bat` をダブルクリック
- **コマンドライン**: 
  ```bash
  npm run dev
  ```

## 📝 使い方

1. アプリを起動するとブラウザが開きます。
2. **GitHub Repository URL**: 解析したいリポジトリのURLを入力（例: `https://github.com/facebook/react`）。
3. **保存先フォルダ**: レポートを保存したいローカルフォルダのパスを入力。
4. **Google Gemini API Key**: APIキーを入力（[Google AI Studio](https://aistudio.google.com/app/apikey)から無料で取得可能）。
5. **Analyze Repository** ボタンをクリック。
6. 解析結果が表示されたら、**Export Report** ボタンでファイルに保存できます。

## 🛠️ 技術スタック

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (`@google/generative-ai`)
- **Icons**: Lucide React

## 📄 ライセンス

MIT License
