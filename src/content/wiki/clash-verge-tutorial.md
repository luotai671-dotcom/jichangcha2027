---
title: "Clash Verge Rev 安装与配置教程（2027 Windows / macOS 最新版）"
navLabel: "Clash Verge Rev 安装配置"
description: "2027 最新 Clash Verge Rev 保姆级安装配置教程：包含 Windows 与 macOS (Apple Silicon) 下载选型、Mihomo 内核确认、订阅导入、TUN 模式与 AI 分流设置。"
tldr: "Clash Verge Rev 是目前 Windows 与 macOS 最稳健的开源主力客户端。下载对应架构安装包后，确认内核为 Mihomo，导入机场 Clash 订阅链接并保持「规则模式」打开「系统代理」或「TUN 模式」即可。"
category: "wiki"
keywords: ["Clash Verge Rev教程", "Clash Verge安装", "Mihomo教程", "Windows科学上网", "Mac代理教程"]
publishedAt: 2026-12-05
updatedAt: 2026-12-06
difficulty: "入门"
estimatedMinutes: 6
howToSteps:
  - name: "Step 1：下载并安装对应架构安装包"
    text: "Windows 64位选 x64-setup.exe；macOS M1/M2/M3/M4 选 aarch64.dmg，Intel Mac 选 x64.dmg。"
  - name: "Step 2：确认内核已设为 Mihomo"
    text: "打开设置 -> Clash 内核，确保选中 Mihomo（Clash.Meta）以完整支持 VLESS 与 Hysteria2。"
  - name: "Step 3：导入机场订阅链接并激活"
    text: "进入「订阅」页面，粘贴闪电鼠或大佬云提供的 Clash 订阅 URL 点击导入并激活配置卡。"
  - name: "Step 4：测速选节点并开启系统代理 / TUN"
    text: "在「代理」页保持规则模式（Rule）并测速选点，随后开启首页「系统代理」或「TUN 模式」。"
faqs:
  - q: "macOS 安装 Clash Verge Rev 后提示“已损坏，无法打开”怎么办？"
    a: "由于开源软件未向苹果购买付费签名，打开终端执行 sudo xattr -r -d com.apple.quarantine /Applications/Clash\\ Verge.app 后即可正常启动。"
  - q: "Clash Verge Rev 的 TUN 模式和系统代理有什么区别？"
    a: "系统代理仅管浏览器；TUN 模式通过虚拟网卡接管全系统（含 Git、终端、Cursor 与 Docker）。开启 TUN 前需先在设置安装服务模式（Service Mode）。"
  - q: "更新订阅时提示 Failed to fetch 怎么解决？"
    a: "通常是旧订阅域名被本地干扰，可去机场官网复制备用订阅地址，或切换手机热点拉取，也可右键订阅选择“通过代理更新”。"
  - q: "推荐搭配哪些机场配合 Clash Verge Rev 使用？"
    a: "推荐使用原生内置 Clash 规则且支持 VLESS 的闪电鼠（#1 · sd88）、大佬云（#2 · dly88）与云界线（#5 · yjx888）。"
---

## 一、 安装包版本选择对照表

| 操作系统 | 芯片架构 | 推荐下载文件名特征 | 备注 |
| :--- | :--- | :--- | :--- |
| **Windows 10 / 11** | 64 位 (x86_64) | `Clash.Verge_x.x.x_x64-setup.exe` | 绝大多数 PC 首选 |
| **Windows 11 ARM** | Snapdragon ARM64 | `Clash.Verge_x.x.x_arm64-setup.exe` | Surface ARM 等设备 |
| **macOS (M1–M4)** | Apple Silicon | `Clash.Verge_x.x.x_aarch64.dmg` | 苹果 M 系列芯片专用 |
| **macOS (老款)** | Intel | `Clash.Verge_x.x.x_x64.dmg` | 2020 年前 Intel Mac |

## 二、 详细配置四步走

1. **导入订阅与设置自动更新**：在左侧栏点击「订阅」，粘贴机场复制的 Clash 订阅链接，点击「导入」。导入后右键该配置卡片 -> 「编辑信息」，将更新间隔设为 `720` 分钟（12 小时自动更新一次）。
2. **确认运行模式为「规则 (Rule)」**：在「代理」页面顶部确认选中 `Rule`（切勿长期使用 Global 全局）。
3. **节点测速与 AI 策略组指定**：点击各策略组右侧的闪电测速按钮，为常规代理选定低延迟节点，为 `OpenAI / AI` 组手动指定新加坡或美国节点。
4. **开启网络接管**：
   - 日常网页：打开首页 **系统代理（System Proxy）**。
   - 终端与 AI IDE：在设置中安装并启动服务模式后，打开 **TUN 模式**。

## 三、 相关进阶教程

- 想看可视化 UI 界面示意图？前往 [Clash Verge Rev 图文界面向导](/guides/clash-verge-rev/)。
- 需要专门配置 Claude / ChatGPT 独立分流？查看 [AI 终端与网页防风控设置](/wiki/ai-network-setup/)。
