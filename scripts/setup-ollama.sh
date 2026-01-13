#!/bin/bash

echo "🚀 GitHub 项目分析器 - Ollama 设置脚本"
echo "======================================="

# 检查 Ollama 是否已安装
if ! command -v ollama &> /dev/null; then
    echo "❌ Ollama 未安装"
    echo ""
    echo "请先安装 Ollama:"
    echo "  macOS:   brew install ollama"
    echo "  Linux:   curl -fsSL https://ollama.ai/install.sh | sh"
    echo "  Windows: https://ollama.ai/download"
    exit 1
fi

echo "✅ Ollama 已安装"
echo ""

# 启动 Ollama 服务（如果未运行）
echo "🔍 检查 Ollama 服务状态..."
if ! curl -s http://localhost:11434/api/tags &> /dev/null; then
    echo "⚠️  Ollama 服务未运行，正在启动..."
    ollama serve > /dev/null 2>&1 &
    echo "⏳ 等待服务启动..."
    sleep 5
else
    echo "✅ Ollama 服务正在运行"
fi

# 检查可用的模型
echo ""
echo "📋 当前已安装的模型:"
ollama list

echo ""
echo "🤖 选择要安装的编码模型:"
echo "1) codellama:7b (推荐，7GB)"
echo "2) deepseek-coder:6.7b (4GB，较小)"
echo "3) starcoder2:7b (7GB)"
echo "4) qwen2.5-coder:7b (7GB)"
echo "5) 安装所有上述模型"
echo "6) 跳过"
read -p "请输入选项 (1-6): " choice

case $choice in
    1)
        echo "📥 正在下载 codellama:7b..."
        ollama pull codellama:7b
        ;;
    2)
        echo "📥 正在下载 deepseek-coder:6.7b..."
        ollama pull deepseek-coder:6.7b
        ;;
    3)
        echo "📥 正在下载 starcoder2:7b..."
        ollama pull starcoder2:7b
        ;;
    4)
        echo "📥 正在下载 qwen2.5-coder:7b..."
        ollama pull qwen2.5-coder:7b
        ;;
    5)
        echo "📥 正在下载所有模型..."
        ollama pull codellama:7b
        ollama pull deepseek-coder:6.7b
        ollama pull starcoder2:7b
        ollama pull qwen2.5-coder:7b
        ;;
    6)
        echo "⏭️  跳过模型安装"
        ;;
    *)
        echo "❌ 无效选项"
        exit 1
        ;;
esac

echo ""
echo "📋 安装后的模型列表:"
ollama list

echo ""
echo "✅ 设置完成！"
echo ""
echo "📝 下一步:"
echo "1. 配置 .env 文件 (参考 .env.example)"
echo "2. 在 Supabase 中执行 supabase/schema.sql"
echo "3. 运行 npm install"
echo "4. 运行 npm run dev"
echo ""
echo "🌐 访问 http://localhost:5173 开始使用"
