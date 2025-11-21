# 如何手動觸發 GitHub Actions Workflow

如果看不到 GitHub Actions 選項，請按照以下步驟：

## 方法 1: 手動觸發 Workflow（推薦）

1. **前往 Actions 標籤**
   - 到你的 repository: https://github.com/sctse999/cursor-test2
   - 點擊上方的 **Actions** 標籤

2. **找到 "Deploy to GitHub Pages" workflow**
   - 在左側選單中找到 "Deploy to GitHub Pages"
   - 點擊它

3. **手動觸發**
   - 點擊右側的 **Run workflow** 按鈕
   - 選擇 `main` 分支
   - 點擊綠色的 **Run workflow** 按鈕

4. **等待執行完成**
   - 點擊正在運行的 workflow
   - 等待所有步驟完成（通常 1-2 分鐘）

5. **啟用 GitHub Pages**
   - 完成後，回到 **Settings** → **Pages**
   - 現在應該可以看到 **GitHub Actions** 選項了
   - 選擇它並保存

## 方法 2: 先使用 gh-pages 分支（臨時方案）

如果方法 1 不行，可以先使用傳統方式：

1. **執行部署命令**（在本地）：
   ```bash
   npm run deploy
   ```

2. **在 GitHub 啟用 Pages**：
   - Settings → Pages
   - Source: 選擇 **Deploy from a branch**
   - Branch: 選擇 `gh-pages` / `root`
   - 保存

3. **之後再切換到 GitHub Actions**：
   - 等網站上線後
   - 回到 Settings → Pages
   - 切換到 **GitHub Actions**

## 檢查 Workflow 是否運行

如果 workflow 沒有自動觸發，可能是因為：
- 需要先啟用 GitHub Actions（Settings → Actions → General → 確保已啟用）
- 或者需要手動觸發一次
