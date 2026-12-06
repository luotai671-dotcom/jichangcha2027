---
title: "零基础新手上手教程：从注册购买到首次科学上网的 5 分钟全流程"
description: "专为完全零基础的小白准备的保姆级机场上手教程：涵盖选机场、注册月付、下载客户端、导入订阅与开启代理的完整 5 分钟步骤。"
tldr: "零基础上手只需 4 步：1）选择月付 8 元的闪电鼠或大佬云完成注册；2）按设备安装 Clash Verge Rev（电脑）或小火箭（iPhone）；3）复制订阅链接导入软件；4）保持「规则模式」打开开关即可。"
publishedAt: 2026-12-05
updatedAt: 2026-12-06
category: "client"
difficulty: "入门"
estimatedMinutes: 5
howToSteps:
  - name: "注册并购买入门月付套餐"
    text: "点击本站推荐的闪电鼠（sd88）或大佬云（dly88）官网入口注册账号，首单选购 1 个月基础套餐。"
  - name: "下载安装对应设备的开源客户端"
    text: "Windows/Mac 下载 Clash Verge Rev；iOS 下载 Shadowrocket 小火箭；安卓下载 FlClash 或 v2rayNG。"
  - name: "在机场后台复制订阅并导入客户端"
    text: "点击“一键导入”或复制订阅 URL 粘贴至客户端配置栏并激活。"
  - name: "开启规则模式与连接开关"
    text: "确认运行模式为「规则（Rule / Config）」，打开代理开关并验证访问 Google / ChatGPT。"
faqs:
  - q: "注册机场账号可以用 QQ 邮箱或 163 邮箱吗？"
    a: "多数机场支持常见国内邮箱，但从长期隐私与防拦截角度，更推荐注册一个专门用于海外服务的 Outlook 或 Gmail 邮箱。"
  - q: "为什么导入订阅后浏览器还是打不开外网？"
    a: "请检查两项：1）是否忘记开启客户端首页的「系统代理」开关；2）电脑或手机的系统时间是否与网络时间同步。"
  - q: "手机和电脑可以共用同一个机场账号吗？"
    a: "可以，绝大多数机场允许 3–5 台甚至更多设备同时在线，只需在手机和电脑分别导入同一条订阅链接即可。"
  - q: "用完外网后需要每次都关闭客户端吗？"
    a: "由于客户端开启了「规则模式」（国内直连），日常一直挂在后台也没问题；不过低频用户关闭开关可以更省电。"
---

## 一、 准备工作（1 分钟）

在开始之前，先确认你的设备类型并准备好对应的客户端软件：
- **Windows / macOS 电脑**：免费开源的 [Clash Verge Rev](/guides/clash-verge-rev/)（主力首选）或 [FlClash](/guides/flclash/)。
- **iPhone / iPad 苹果手机**：[Shadowrocket（小火箭）](/guides/shadowrocket/)（需外区 Apple ID）或免费的 [Karing](/guides/karing/) / [Hiddify](/guides/hiddify/)。
- **Android 安卓手机**：免费开源的 [v2rayNG](/guides/v2rayng/) 或 [FlClash](/guides/flclash/)。

## 二、 四步完成首次连接（4 分钟）

### Step 1：选定机场并购买月付体验套餐
新手建议从低门槛的 **¥8/月 IEPL 专线** 开始（如 [闪电鼠](/reviews/shandianshu/)，结账填优惠码 `sd88`；或 [大佬云](/reviews/dalaoyun/)，优惠码 `dly88`）。注册登录后购买 1 个月最低档套餐即可。

### Step 2：复制专属订阅链接
购买成功后回到机场仪表盘首页，找到 **「一键订阅」** 按钮：
- 如果页面支持「一键导入 Clash / Shadowrocket」，直接点击会自动拉起你已安装的软件。
- 若未自动拉起，点击「复制订阅链接」备用。

### Step 3：导入客户端并测速选节点
打开客户端的「订阅 / 配置」页面，粘贴刚才复制的链接并点击导入。导入成功后进入「节点 / 代理」列表，点击一次测速（闪电图标），选一个延迟在 `30ms–100ms` 之间的节点（如香港、新加坡或日本）。

### Step 4：打开「规则模式」与代理开关
- **桌面端**：确保顶部为「规则（Rule）」，打开「系统代理」开关。
- **移动端**：小火箭将全局路由设为「配置（Config）」，打开顶部连接开关并允许系统添加 VPN 配置。

## 三、 首次使用验证与常见排错

打开浏览器访问 `google.com` 或 `chatgpt.com` 测试是否秒开。如果遇到任何报错（如全部超时或订阅拉取失败），请直接查看：
- [机场连不上/节点全部超时排查](/help/connection-timeout-fix/)
- [订阅更新失败解决方法](/help/subscription-update-fix/)
