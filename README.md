# 香港大富翁 🎲

一個以香港地標為主題的大富翁遊戲，使用 React + Vite + Tailwind CSS 建構。

## 🎮 遊戲特色

- 香港知名地標（國際金融中心、銅鑼灣、尖沙咀等）
- 支援 2-4 人遊玩
- 機會/命運卡片系統
- 監獄機制
- 破產系統
- 響應式設計，支援手機、平板、桌面

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

開啟瀏覽器訪問 `http://localhost:5173`

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 📦 技術棧

- **React 18** - UI 框架
- **Vite** - 建置工具
- **Tailwind CSS** - 樣式框架
- **Lucide React** - 圖示庫

## 🌐 部署

### GitHub Pages（推薦）

**方法 1: 使用 GitHub Actions（自動部署）**

1. 更新 `vite.config.js` 中的 base 路徑為你的 repository 名稱：
   ```js
   base: '/taipei-monopoly/',  // 替換成你的 repository 名稱
   ```

2. 推送到 GitHub：
   ```bash
   git add .
   git commit -m "Setup GitHub Pages"
   git push origin main
   ```

3. 在 GitHub repository 中：
   - 前往 **Settings** → **Pages**
   - **Source** 選擇 **GitHub Actions**
   - 保存設定

4. 完成！網站會在 `https://[username].github.io/[repo-name]/` 上線

**方法 2: 使用 gh-pages（手動部署）**

```bash
# 使用部署腳本（Linux/Mac）
./deploy.sh taipei-monopoly

# 或使用 PowerShell（Windows）
.\deploy.ps1 taipei-monopoly

# 或手動部署
export VITE_BASE="/taipei-monopoly/"  # Linux/Mac
# $env:VITE_BASE="/taipei-monopoly/"  # Windows PowerShell
npm run deploy
```

然後在 GitHub repository 的 **Settings** → **Pages** 中啟用 `gh-pages` 分支。

📖 詳細說明請見 [GITHUB_PAGES_SETUP.md](./GITHUB_PAGES_SETUP.md)

### 其他部署選項

詳見 [DEPLOYMENT.md](./DEPLOYMENT.md) 了解 Vercel、Netlify 等其他部署方式。

## 📝 遊戲規則

1. 選擇 2-4 名玩家開始遊戲
2. 輪流擲骰子移動
3. 購買地產、支付租金
4. 抽機會/命運卡片
5. 最後一位未破產的玩家獲勝

## 🎯 未來改進

- [ ] 動畫效果優化
- [ ] 音效系統
- [ ] 地產升級系統
- [ ] 多人線上對戰
- [ ] 遊戲記錄儲存

## 📄 授權

MIT License

