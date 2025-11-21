#!/bin/bash

# GitHub Pages 部署腳本
# 使用方法: ./deploy.sh [repository-name]
# 例如: ./deploy.sh taipei-monopoly

REPO_NAME=${1:-""}

if [ -z "$REPO_NAME" ]; then
  echo "❌ 請提供 repository 名稱"
  echo "使用方法: ./deploy.sh [repository-name]"
  echo "例如: ./deploy.sh taipei-monopoly"
  exit 1
fi

echo "🚀 開始部署到 GitHub Pages..."
echo "📦 Repository 名稱: $REPO_NAME"

# 設定 base path
export VITE_BASE="/$REPO_NAME/"

# 建置專案
echo "🔨 建置專案中..."
npm run build

# 部署到 gh-pages
echo "📤 部署到 gh-pages 分支..."
npm run deploy

echo "✅ 部署完成！"
echo "🌐 你的網站應該在幾分鐘後上線："
echo "   https://[your-username].github.io/$REPO_NAME/"
echo ""
echo "⚠️  記得在 GitHub repository 的 Settings → Pages 中啟用 gh-pages 分支！"
