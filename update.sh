#!/bin/bash

# Advaita Labs 项目更新脚本
# 使用方法: ./update.sh

echo "🚀 开始更新 Advaita Labs 项目..."

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 1. 停止 PM2 应用
echo "📦 停止 PM2 应用..."
pm2 stop advaitlabs

# 2. 拉取最新代码（如果使用 Git）
if [ -d ".git" ]; then
    echo "📥 拉取最新代码..."
    git pull origin main
else
    echo "⚠️  未检测到 Git 仓库，跳过代码拉取"
fi

# 3. 安装/更新依赖
echo "📦 安装/更新依赖..."
npm install

# 4. 重新构建项目
echo "🔨 构建项目..."
npm run build

# 5. 检查构建是否成功
if [ ! -d ".next" ]; then
    echo "❌ 构建失败: .next 目录不存在"
    exit 1
fi

# 6. 重新启动应用
echo "🔄 启动应用..."
pm2 start advaitlabs

# 7. 检查状态
echo "📊 检查应用状态..."
pm2 status

# 8. 显示日志
echo "📝 显示最新日志..."
pm2 logs advaitlabs --lines 5

echo "✅ 更新完成！"
echo "🌐 应用运行在: http://localhost:3000"
echo "📊 查看状态: pm2 status"
echo "📝 查看日志: pm2 logs advaitlabs"
