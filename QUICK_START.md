# 🚀 GitHub Pages 快速部署指南

## 最簡單的方式（3 步驟）

### 步驟 1: 更新 repository 名稱

編輯 `vite.config.js`，將 `base` 改為你的 repository 名稱：

```js
export default defineConfig({
  plugins: [react()],
  base: '/taipei-monopoly/',  // 👈 改成你的 repository 名稱
})
```

**重要：** 如果你的 repository 名稱是 `my-game`，就改成 `'/my-game/'`

### 步驟 2: 推送到 GitHub

```bash
git add .
git commit -m "Ready for GitHub Pages"
git push origin main
```

### 步驟 3: 啟用 GitHub Pages

1. 到你的 GitHub repository 網頁
2. 點擊 **Settings**（設定）
3. 左側選單找到 **Pages**
4. 在 **Source** 選擇 **GitHub Actions**
5. 保存

### 完成！🎉

幾分鐘後，你的遊戲會在以下網址上線：
```
https://[你的GitHub帳號].github.io/[repository名稱]/
```

例如：`https://john.github.io/taipei-monopoly/`

---

## 使用 gh-pages 套件（替代方式）

如果你偏好手動控制部署：

### 1. 設定 base path（同上）

### 2. 執行部署

**Linux/Mac:**
```bash
./deploy.sh taipei-monopoly
```

**Windows PowerShell:**
```powershell
.\deploy.ps1 taipei-monopoly
```

**或手動執行:**
```bash
# Linux/Mac
export VITE_BASE="/taipei-monopoly/"
npm run deploy

# Windows PowerShell
$env:VITE_BASE="/taipei-monopoly/"
npm run deploy
```

### 3. 啟用 GitHub Pages

在 GitHub repository 的 **Settings** → **Pages**：
- **Source** 選擇 **Deploy from a branch**
- **Branch** 選擇 `gh-pages` / `root`
- 保存

---

## 疑難排解

### ❌ 頁面顯示空白

**原因：** base 路徑設定錯誤

**解決：** 檢查 `vite.config.js` 中的 base 是否與你的 repository 名稱一致

### ❌ 樣式或圖片沒有顯示

**原因：** 資源路徑問題

**解決：** 確保 base 路徑正確，並且以 `/` 開頭和結尾（例如：`/repo-name/`）

### ❌ GitHub Actions 沒有觸發

**原因：** Pages 設定未啟用 GitHub Actions

**解決：** 到 **Settings** → **Pages**，確保選擇了 **GitHub Actions** 作為來源

---

## 需要幫助？

查看完整文件：
- [GITHUB_PAGES_SETUP.md](./GITHUB_PAGES_SETUP.md) - 詳細部署指南
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 其他部署選項
