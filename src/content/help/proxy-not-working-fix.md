---
title: "客户端已开启但软件不走代理：系统代理、TUN 模式与端口冲突排查"
navLabel: "客户端开启但不走代理"
description: "为什么 Clash 或 v2rayN 已经连接成功，浏览器或终端/Git/Cursor/游戏却依然直连报错？系统排查系统代理未接管、TUN 未开启与浏览器插件冲突。"
tldr: "浏览器不走代理通常是系统代理未打开或被 Chrome 扩展（如 SwitchyOmega）覆盖；终端、Git、Cursor 与桌面软件不走代理则是因为它们忽略系统代理，必须开启客户端的「TUN 模式」或设置代理环境变量。"
category: "help"
keywords: ["不走代理怎么办", "Clash开启无效", "终端不走代理", "Cursor不走代理", "系统代理冲突"]
publishedAt: 2026-12-05
updatedAt: 2026-12-06
difficulty: "进阶"
estimatedMinutes: 5
howToSteps:
  - name: "Step 1：检查浏览器是否被旧代理插件接管"
    text: "打开 Chrome/Edge 扩展管理，停用 SwitchyOmega 等代理插件，确保浏览器跟随系统代理。"
  - name: "Step 2：确认客户端「系统代理」开关为绿色开启状态"
    text: "在 Clash Verge Rev 首页确认已打开“系统代理”，或检查 Windows 设置 -> 网络和 Internet -> 代理是否指向 127.0.0.1。"
  - name: "Step 3：针对终端与 AI IDE 开启 TUN 模式"
    text: "安装 Service Mode 服务模式后开启「TUN 模式」，接管全系统命令行与桌面应用流量。"
faqs:
  - q: "为什么 Chrome 能打开 Google，但 Edge 或终端里的 curl 却超时？"
    a: "Chrome 可能装了特定插件或单独走了系统代理，而终端 curl 默认完全无视系统代理。开启 Clash Verge Rev 的 TUN 模式即可让全电脑软件统一走代理。"
  - q: "Windows 系统代理开关打开后又自动弹回关闭怎么办？"
    a: "通常是电脑上装了其他 VPN、游戏加速器或安全卫士正在抢占修改系统注册表代理项。退出冲突软件后重试。"
  - q: "开启 TUN 模式后，怎么验证终端真的已经走代理了？"
    a: "在终端运行 `curl -I https://www.google.com`，如果立刻返回 `HTTP/2 200` 而非超时，说明 TUN 已成功接管。"
  - q: "不想开 TUN 模式，怎么只让 Git 或终端临时走代理？"
    a: "在 PowerShell 中输入 `$env:HTTPS_PROXY=\"http://127.0.0.1:7897\"`（端口号以你的客户端实际混合端口为准）即可。"
---

## 一、 不同软件不走代理的精准定位表

| 失效对象 | 根本原因 | 一步到位解法 |
| :--- | :--- | :--- |
| **Chrome / Edge 浏览器** | 代理扩展覆盖或安全 DNS 拦截 | 停用 SwitchyOmega + 关闭安全 DNS |
| **Git / Curl / NPM / Pip** | 命令行工具不读系统代理 | 开启 **TUN 模式** 或注入 `HTTPS_PROXY` |
| **Cursor / Claude Code / VS Code** | 部分底层请求直连网卡 | 开启 Clash Verge Rev **TUN 模式** |
| **UWP 应用 / 微软商店** | Windows 回环隔离限制 | 在客户端开启 UWP 回环豁免或开 TUN |

## 二、 延伸操作指南

- 详细 TUN 图文步骤：[规则分流与 TUN 模式配置原理](/wiki/rules-and-tun-mode/)
- 开发者专项教程：[Clash Verge Rev 安装与配置教程](/wiki/clash-verge-tutorial/)
