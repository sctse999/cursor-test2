# GitHub Pages 部署指南

有兩種方式可以將遊戲部署到 GitHub Pages：

## 方法 1: 使用 GitHub Actions（推薦 - 自動部署）

這是最現代且推薦的方式，每次推送到 main/master 分支時會自動部署。

### 步驟：

1. **確保你的 repository 名稱**
   - 記住你的 repository 名稱（例如：`taipei-monopoly`）

2. **更新 vite.config.js 的 base 路徑**
   ```bash
   # 如果 repository 名稱是 "taipei-monopoly"
   # URL 會是：https://username.github.io/taipei-monopoly/
   ```
   
   編輯 `vite.config.js`，將 `base` 改為你的 repository 名稱：
   ```js
   base: '/taipei-monopoly/',  // 替換成你的 repository 名稱
   ```

3. **推送到 GitHub**
   ```bash
   git add .
   git commit -m "Setup GitHub Pages deployment"
   git push origin main
   ```

4. **啟用 GitHub Pages**
   - 到你的 GitHub repository
   - 點擊 **Settings** → **Pages**
   - 在 **Source** 選擇 **GitHub Actions**
   - 保存設定

5. **等待部署完成**
   - 到 **Actions** 標籤查看部署狀態
   - 完成後，你的遊戲會在 `https://username.github.io/taipei-monopoly/` 上線

---

## 方法 2: 使用 gh-pages 套件（手動部署）

### 步驟：

1. **安裝依賴**（如果還沒安裝）
   ```bash
   npm install
   ```

2. **更新 vite.config.js**
   
   如果 repository 名稱是 `taipei-monopoly`，編輯 `vite.config.js`：
   ```js
   base: '/taipei-monopoly/',  // 替換成你的 repository 名稱
   ```
   
   如果使用自訂網域或部署到根路徑，使用：
   ```js
   base: '/',
   ```

3. **建置並部署**
   ```bash
   npm run deploy
   ```
   
   這會：
   - 自動執行 `npm run build`
   - 將 `dist` 資料夾推送到 `gh-pages` 分支

4. **啟用 GitHub Pages**
   - 到 GitHub repository
   - **Settings** → **Pages**
   - **Source** 選擇 **Deploy from a branch**
   - **Branch** 選擇 `gh-pages` / `root`
   - 保存

5. **訪問你的網站**
   - 幾分鐘後，網站會在 `https://username.github.io/taipei-monopoly/` 上線

---

## 使用自訂網域

如果你想使用自訂網域（例如：`monopoly.example.com`）：

1. 在 `vite.config.js` 中設定：
   ```js
   base: '/',
   ```

2. 在 repository 的 **Settings** → **Pages** 中輸入你的自訂網域

3. 在你的 DNS 設定中添加 CNAME 記錄指向 `username.github.io`

---

## 疑難排解

### 問題：頁面顯示空白或資源載入失敗

**解決方案：** 檢查 `vite.config.js` 中的 `base` 路徑是否正確。
- 如果 URL 是 `username.github.io/repo-name/`，base 應該是 `/repo-name/`
- 如果 URL 是 `username.github.io/`（自訂網域），base 應該是 `/`

### 問題：部署後樣式或圖片沒有顯示

**解決方案：** 確保所有資源路徑都是相對路徑，並且 `base` 設定正確。

### 問題：GitHub Actions 部署失敗

**解決方案：**
1. 檢查 **Settings** → **Pages** 中是否已啟用 GitHub Actions
2. 檢查 **Actions** 標籤中的錯誤訊息
3. 確保 workflow 檔案在 `.github/workflows/` 資料夾中

---

## 快速檢查清單

- [ ] Repository 已推送到 GitHub
- [ ] `vite.config.js` 中的 `base` 路徑已設定正確
- [ ] GitHub Pages 已在 Settings 中啟用
- [ ] 已選擇正確的部署來源（GitHub Actions 或 gh-pages 分支）
- [ ] 等待幾分鐘讓部署完成
- [ ] 訪問 `https://username.github.io/repo-name/` 確認網站正常運作

---

## 更新網站

### 使用 GitHub Actions（方法 1）
- 只需推送新的 commit 到 main/master 分支
- 部署會自動觸發

### 使用 gh-pages（方法 2）
- 每次更新後執行：`npm run deploy`
- 或手動執行：`npm run build` 然後推送到 gh-pages 分支
