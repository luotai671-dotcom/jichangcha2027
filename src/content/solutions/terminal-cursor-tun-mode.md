---
title: "浏览器正常但终端 Git / Curl / Cursor / Claude Code 不走代理？TUN 模式与环境变量配置"
navLabel: "终端 / Cursor TUN 模式"
description: "解决开发者在使用 Git、Curl、NPM、Pip、Docker、Cursor 与 Claude Code CLI 时终端连接超时的问题，详解 Clash Verge Rev TUN 模式与终端代理环境变量配置。"
tldr: "命令行与桌面 IDE 默认忽略系统 HTTP 代理。最彻底的解法是在 Clash Verge Rev 中开启“TUN 模式（虚拟网卡）”接管全系统流量，或在终端临时导出 HTTP_PROXY/HTTPS_PROXY 环境变量。"
keywords: ["TUN模式", "Cursor 代理", "Claude Code 代理", "Git 走代理", "终端不走代理", "Clash TUN模式"]
publishedAt: 2026-12-01
updatedAt: 2026-12-06
difficulty: "进阶"
estimatedMinutes: 6
howToSteps:
  - name: "方案 A（推荐）：在 Clash Verge Rev 开启 TUN 模式"
    text: "打开 Clash Verge Rev 设置，先点击“服务模式（Service Mode）”旁的小盾牌安装系统服务，随后打开首页「TUN 模式」开关即可接管全系统终端与 IDE。"
  - name: "方案 B：终端临时注入代理环境变量"
    text: "若不想开启全局虚拟网卡，可在 PowerShell 或 Bash 中注入本地混合端口（默认 7897 或 7890）的环境变量。"
  - name: "验证终端连通性"
    text: "在终端执行 curl -I https://api.openai.com，返回 HTTP/2 200 或 401/403（非超时）即说明链路已打通。"
faqs:
  - q: "Windows 开启 Clash Verge Rev 的 TUN 模式提示失败怎么办？"
    a: "Windows 创建虚拟网卡需要管理员权限。请右键以管理员身份运行 Clash Verge Rev，在「设置 -> 服务模式」中点击安装服务并重启软件，再开启 TUN。"
  - q: "开启 TUN 模式后还需要同时开“系统代理”吗？"
    a: "一般不需要。TUN 模式工作在网络层，已经接管了浏览器和终端的全部流量；如果发现部分老旧软件异常，可同时保留系统代理。"
---

## 一、 为什么“系统代理”管不住终端和 AI IDE？

Windows 与 macOS 的“系统代理”只是一个通知标记，Chrome、Edge 等浏览器会主动读取它，但 **`git`、`curl`、`pip`、`npm`、`Claude Code CLI` 以及部分电子桌面应用** 默认直连网卡，不会理会系统代理设置。

## 二、 两种标准解决方式对比

### 方式一：开启 TUN 模式（虚拟网卡，一劳永逸）

1. 在 [Clash Verge Rev](/guides/clash-verge-rev/) 中进入「设置 -> Clash 设置 -> 服务模式」，完成安装并启动服务。
2. 返回首页开启 **TUN 模式** 开关。
3. 此时所有终端命令、Docker 拉取与 Cursor / Claude Code 都会自动遵循你的分流规则（国内直连、海外走代理）。

### 方式二：终端环境变量注入（轻量按需使用）

**Windows PowerShell**（假设本地代理端口为 `7897`）：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

**macOS / Linux (Zsh / Bash)**：

```bash
export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897
export all_proxy=socks5://127.0.0.1:7897
```

**Git 单独配置代理**：

```bash
git config --global http.proxy http://127.0.0.1:7897
git config --global https.proxy http://127.0.0.1:7897
```

## 三、 延伸阅读

- 查看 [Clash Verge Rev 完整图文配置](/guides/clash-verge-rev/)
- 查看 [AI 独立分流规则进阶教程](/guides/clash-verge-ai-routing/)
