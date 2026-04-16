#!/bin/bash

# Claude Code 本地配置安装脚本

echo "Claude Code 本地配置安装开始..."

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLAUDE_DIR="$HOME/.claude"

# 创建Claude配置目录
mkdir -p "$CLAUDE_DIR"

# 复制配置文件
echo "复制配置文件..."
cp "$SCRIPT_DIR/.claude-system-prompt.md" "$CLAUDE_DIR/"
cp "$SCRIPT_DIR/.claude-user-settings.json" "$CLAUDE_DIR/"
cp "$SCRIPT_DIR/.claude-permissions.json" "$CLAUDE_DIR/"

# 创建必要的子目录
echo "创建配置目录..."
mkdir -p "$CLAUDE_DIR/memory"
mkdir -p "$CLAUDE_DIR/logs"
mkdir -p "$CLAUDE_DIR/cache"

# 设置文件权限
echo "设置文件权限..."
chmod 644 "$CLAUDE_DIR"/*.json
chmod 644 "$CLAUDE_DIR"/*.md

# 验证安装
echo "验证安装..."
if [ -f "$CLAUDE_DIR/.claude-system-prompt.md" ] && \
   [ -f "$CLAUDE_DIR/.claude-user-settings.json" ] && \
   [ -f "$CLAUDE_DIR/.claude-permissions.json" ]; then
    echo "✓ 配置文件安装成功"
else
    echo "✗ 配置文件安装失败"
    exit 1
fi

# 显示安装信息
echo ""
echo "=================================================="
echo "Claude Code 本地配置安装完成！"
echo "=================================================="
echo ""
echo "配置位置: $CLAUDE_DIR"
echo ""
echo "包含的配置:"
echo "- .claude-system-prompt.md (系统提示词)"
echo "- .claude-user-settings.json (用户设置)"
echo "- .claude-permissions.json (权限配置)"
echo ""
echo "使用方法:"
echo "1. 重启 Claude Code"
echo "2. 开始使用配置好的开发环境"
echo ""
echo "更多详情请查看: $SCRIPT_DIR/README.md"
echo ""
echo "=================================================="