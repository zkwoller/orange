# Claude Code 本地配置安装脚本 (PowerShell)

Write-Host "Claude Code 本地配置安装开始..." -ForegroundColor Green

# 获取脚本所在目录
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$ClaudeDir = "$env:USERPROFILE\.claude"

# 创建Claude配置目录
Write-Host "创建配置目录..." -ForegroundColor Yellow
New-Item -ItemType Directory -Path $ClaudeDir -Force | Out-Null
New-Item -ItemType Directory -Path "$ClaudeDir\memory" -Force | Out-Null
New-Item -ItemType Directory -Path "$ClaudeDir\logs" -Force | Out-Null
New-Item -ItemType Directory -Path "$ClaudeDir\cache" -Force | Out-Null

# 复制配置文件
Write-Host "复制配置文件..." -ForegroundColor Yellow
Copy-Item "$ScriptDir\.claude-system-prompt.md" "$ClaudeDir\" -Force
Copy-Item "$ScriptDir\.claude-user-settings.json" "$ClaudeDir\" -Force
Copy-Item "$ScriptDir\.claude-permissions.json" "$ClaudeDir\" -Force

# 设置文件权限
Write-Host "设置文件权限..." -ForegroundColor Yellow
Get-ChildItem "$ClaudeDir\*.json" | ForEach-Object {
    $_.Attributes = $_.Attributes -band -bReadOnly
}

# 验证安装
Write-Host "验证安装..." -ForegroundColor Yellow
$files = @(
    "$ClaudeDir\.claude-system-prompt.md",
    "$ClaudeDir\.claude-user-settings.json",
    "$ClaudeDir\.claude-permissions.json"
)

$allFilesExist = $true
foreach ($file in $files) {
    if (-not (Test-Path $file)) {
        $allFilesExist = $false
        break
    }
}

if ($allFilesExist) {
    Write-Host "✓ 配置文件安装成功" -ForegroundColor Green
} else {
    Write-Host "✗ 配置文件安装失败" -ForegroundColor Red
    exit 1
}

# 显示安装信息
Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "Claude Code 本地配置安装完成！" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "配置位置: $ClaudeDir" -ForegroundColor White
Write-Host ""
Write-Host "包含的配置:" -ForegroundColor White
Write-Host "- .claude-system-prompt.md (系统提示词)" -ForegroundColor White
Write-Host "- .claude-user-settings.json (用户设置)" -ForegroundColor White
Write-Host "- .claude-permissions.json (权限配置)" -ForegroundColor White
Write-Host ""
Write-Host "使用方法:" -ForegroundColor White
Write-Host "1. 重启 Claude Code" -ForegroundColor White
Write-Host "2. 开始使用配置好的开发环境" -ForegroundColor White
Write-Host ""
Write-Host "更多详情请查看: $ScriptDir\README.md" -ForegroundColor White
Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan

# 询问是否要立即查看README
$readme = Read-Host "是否要立即查看README文档? (y/N)"
if ($readme -eq 'y' -or $readme -eq 'Y') {
    Invoke-Item "$ScriptDir\README.md"
}