# 台北大富翁 - 部署指南

這個專案使用 Vite + React + Tailwind CSS 建構。以下是幾種部署方式：

## 🚀 快速部署選項

### 1. Vercel (推薦 - 最簡單)

1. **安裝 Vercel CLI** (可選，也可以直接用網頁版)
   ```bash
   npm i -g vercel
   ```

2. **部署**
   ```bash
   npm run build
   vercel
   ```
   
   或者直接到 [vercel.com](https://vercel.com)：
   - 登入 GitHub 帳號
   - 點擊 "New Project"
   - 選擇這個 repository
   - Vercel 會自動偵測 Vite 專案並部署

### 2. Netlify

1. **安裝 Netlify CLI** (可選)
   ```bash
   npm i -g netlify-cli
   ```

2. **部署**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```
   
   或者使用網頁版：
   - 到 [netlify.com](https://netlify.com)
   - 拖放 `dist` 資料夾到網頁上
   - 或連接 GitHub repository

### 3. GitHub Pages

1. **安裝 gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **在 package.json 添加部署腳本**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **部署**
   ```bash
   npm run deploy
   ```

4. **在 GitHub repository 設定中啟用 Pages**
   - Settings → Pages
   - Source: gh-pages branch

### 4. 其他平台

- **Cloudflare Pages**: 連接 GitHub，自動部署
- **Firebase Hosting**: `firebase init` 然後 `firebase deploy`
- **AWS S3 + CloudFront**: 上傳 `dist` 到 S3 bucket

## 📦 本地建置

```bash
# 安裝依賴
npm install

# 開發模式
npm run dev

# 建置生產版本
npm run build

# 預覽生產版本
npm run preview
```

建置後的檔案會在 `dist` 資料夾中。

## ⚙️ 環境變數 (如果需要)

如果需要環境變數，建立 `.env` 檔案：
```
VITE_API_URL=https://api.example.com
```

在程式碼中使用：`import.meta.env.VITE_API_URL`

## 🔧 疑難排解

- **路由問題**: 如果使用 client-side routing，確保伺服器設定為回傳 `index.html` 給所有路由
- **Base Path**: 如果部署在子路徑下，修改 `vite.config.js` 中的 `base` 選項
- **CORS**: 如果 API 呼叫有問題，檢查 CORS 設定

## 📝 注意事項

- 確保 `dist` 資料夾在 `.gitignore` 中（已包含）
- 建置前確保所有依賴都已安裝
- 測試生產版本：`npm run preview`
