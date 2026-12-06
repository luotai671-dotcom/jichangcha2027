---
title: "机场连接不上、订阅失败与节点超时故障排查全指南（2027版）"
description: "系统排查 Clash Verge Rev / Shadowrocket / v2rayN 订阅导入失败、节点全红超时与系统代理冲突的常见原因。"
tldr: "遇到节点全部超时或订阅更新失败，90% 是由于本地系统时间不同步、TUN 模式与系统代理冲突、或订阅地址被本地 DNS 污染所致。按本文 4 步排查即可快速恢复。"
publishedAt: 2026-12-03
updatedAt: 2026-12-06
category: "diagnostics"
difficulty: "入门"
estimatedMinutes: 5
howToSteps:
  - name: "校准系统时间（最常见原因）"
    text: "VLESS 与 Trojan 等现代加密协议对设备本地时间误差要求极严（通常需在 30 秒内），请在系统设置中开启“自动同步时间”。"
  - name: "关闭浏览器代理插件冲突"
    text: "如果同时开启了 SwitchyOmega 等浏览器插件与 Clash 系统代理/TUN 模式，会导致回环或断流，请将浏览器代理设为“直接连接/系统代理”。"
  - name: "切换订阅更新方式"
    text: "若订阅拉取失败，尝试在客户端中勾选“通过代理更新订阅”，或登录机场官网获取最新备用订阅域名。"
  - name: "检查本地防火墙与杀毒软件"
    text: "Windows Defender 或第三方安全软件有时会拦截 Mihomo 内核的 TUN 虚拟网卡，将其加入白名单即可。"
faqs:
  - q: "为什么测速延迟显示正常，但网页依然打不开？"
    a: "通常是本地 DNS 缓存未刷新或浏览器开启了安全 DNS（DoH）绕过了代理。建议关闭浏览器的“使用安全 DNS”，由 Clash 内核统一接管 DNS 解析。"
---

## 一、 高频故障自检清单

1. **所有节点显示 Timeout（超时）**：首先检查电脑/手机系统时间是否与网络时间一致（误差超过 1 分钟会导致 TLS 握手直接被拒）。
2. **订阅导入提示 `Failed to fetch`**：检查是否开启了“全局代理”去拉取已经被屏蔽的旧订阅链接，建议从机场官网重新复制最新订阅地址。
3. **终端/命令行无法联网**：浏览器正常但 `git` / `curl` / `Claude Code` 报错，请在 Clash Verge Rev 中开启 **TUN 模式**。
