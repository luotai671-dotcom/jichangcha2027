---
title: "iOS 小火箭（Shadowrocket）配置教程：订阅导入、规则分流与防断流设置"
navLabel: "iOS 小火箭配置教程"
description: "2027 最新 iPhone / iPad Shadowrocket 小火箭保姆级配置教程：涵盖外区下载、订阅一键导入、配置模式（Config）切换、连通性测速与锁屏防断流技巧。"
tldr: "Shadowrocket 小火箭上手只需 3 步：1）用外区 Apple ID 下载正版蓝色小火箭；2）粘贴机场订阅 URL 导入并开启“打开时更新”；3）将首页全局路由设为「配置（Config）」并打开顶部连接开关。"
category: "wiki"
keywords: ["小火箭教程", "Shadowrocket配置教程", "iPhone梯子教程", "小火箭订阅", "iOS代理教程"]
publishedAt: 2026-12-05
updatedAt: 2026-12-06
difficulty: "入门"
estimatedMinutes: 5
howToSteps:
  - name: "Step 1：获取正版 Shadowrocket"
    text: "使用美区或港区 Apple ID 登录 App Store 搜索 Shadowrocket 下载（开发者为 Shadow Launch Technology）。"
  - name: "Step 2：添加机场订阅链接"
    text: "点击首页右上角「+」，类型选择 Subscribe，粘贴机场订阅 URL 后点击“完成”自动拉取全部节点。"
  - name: "Step 3：切换全局路由为「配置」"
    text: "在首页将“全局路由”从代理改为「配置（Config）」，保证国内 App 直连、海外自动走代理。"
  - name: "Step 4：测速选点并开启连接"
    text: "点击“连通性测试”选中低延迟节点（如新加坡/日本/美西），打开顶部总开关并允许 VPN 权限。"
faqs:
  - q: "小火箭首页“全局路由”里的 配置、代理、直连、场景 有什么区别？"
    a: "「配置」= 智能分流（日常必选）；「代理」= 全局所有流量走节点（会导致微信变慢）；「直连」= 全部不走代理；「场景」= 按不同 Wi-Fi 自动切换策略。"
  - q: "小火箭里如何开启自动后台更新订阅？"
    a: "进入右下角「设置」-> 「订阅」，打开「打开时更新」与「自动后台更新」开关即可。"
  - q: "为什么每次切换 5G 和 Wi-Fi 时小火箭都会卡一下？"
    a: "建议选用支持 VLESS 协议的 IEPL 专线机场（如闪电鼠、大佬云），并在小火箭「设置 -> 按需连接」中启用“按需连接”以加快唤醒重连。"
  - q: "小火箭和 Karing / Stash 相比哪个更适合我？"
    a: "小火箭轻巧且兼容几乎所有机场订阅，是单机 iPhone 首选；若需免费替代选 Karing，若需苹果全家桶 iCloud 同步 Clash 规则选 Stash。"
---

## 一、 小火箭核心设置检查清单

| 设置项路径 | 推荐配置值 | 作用说明 |
| :--- | :--- | :--- |
| **首页 -> 全局路由** | `配置 (Config)` | 实现国内直连、海外与 AI 智能分流 |
| **设置 -> 订阅 -> 打开时更新** | `开启` | 每次打开软件自动同步机场最新节点 |
| **设置 -> 延迟测试方法** | `CONNECT` | 比 ICMP Ping 更真实反映 TLS 连通性 |
| **设置 -> UDP 转发** | `开启` | 保障语音通话与 QUIC 协议正常通信 |

## 二、 详细图文步骤与常见问题处理

1. **一键导入捷径**：在 [闪电鼠](/reviews/shandianshu/) 或 [大佬云](/reviews/dalaoyun/) 官网后台点击“一键导入 Shadowrocket”，Safari 会自动弹出跳转提示，点击「打开」即可跳过手动粘贴。
2. **AI 选点建议**：使用 ChatGPT 与 Claude 时，请点击“连通性测试”后手动选中 **新加坡、日本或美国** 节点（避开香港节点）。
3. **延伸阅读**：
   - 查看界面示意图：[Shadowrocket 图文界面向导](/guides/shadowrocket/)
   - 遇到“无效订阅”？查看 [订阅更新失败解决方法](/help/subscription-update-fix/)
   - 苹果生态其他选择：[iPhone 小火箭机场推荐](/best/shadowrocket-jichang/)
