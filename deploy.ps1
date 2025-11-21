# GitHub Pages 部署腳本 (PowerShell)
# 使用方法: .\deploy.ps1 [repository-name]
# 例如: .\deploy.ps1 taipei-monopoly

param(
    [string]$RepoName = ""
)

if ([string]::IsNullOrEmpty($RepoName)) {
    Write-Host "❌ 請提供 repository 名稱" -ForegroundColor Red
    Write-Host "使用方法: .\deploy.ps1 [repository-name]"
    Write-Host "例如: .\deploy.ps1 taipei-monopoly"
    exit 1
}

Write-Host "🚀 開始部署到 GitHub Pages..." -ForegroundColor Green
Write-Host "📦 Repository 名稱: $RepoName" -ForegroundColor Cyan

# 設定 base path
$env:VITE_BASE = "/$RepoName/"

# 建置專案
Write-Host "🔨 建置專案中..." -ForegroundColor Yellow
npm run build

# 部署到 gh-pages
Write-Host "📤 部署到 gh-pages 分支..." -ForegroundColor Yellow
npm run deploy

Write-Host "✅ 部署完成！" -ForegroundColor Green
Write-Host "🌐 你的網站應該在幾分鐘後上線：" -ForegroundColor Cyan
Write-Host "   https://[your-username].github.io/$RepoName/" -ForegroundColor White
Write-Host ""
Write-Host "⚠️  記得在 GitHub repository 的 Settings → Pages 中啟用 gh-pages 分支！" -ForegroundColor Yellow
