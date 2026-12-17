---
layout: home
description: CertGuard Agent 是 TOPSSL.CN（topssl.cn）的 Agent 功能，开源免费，自动完成 Nginx、Apache、IIS 的证书部署与续签，私钥不出服务器。

hero:
  name: CertGuard Agent
  text: SSL 证书自动部署守护进程
  tagline: TOPSSL.CN 的 Agent · 私钥不出服务器
  image:
    src: /logo.svg
    alt: CertGuard Agent
  actions:
    - theme: brand
      text: 🚀 快速开始
      link: /quickstart
    - theme: alt
      text: 项目概述
      link: /guide/
    - theme: alt
      text: 前往 TOPSSL
      link: https://www.topssl.cn

features:
  - icon: 🔐
    title: 私钥不出服务器
    details: 密钥对在服务器本地生成与存储，平台只下发 CA 签名证书，私钥始终掌握在你自己手中
  - icon: ⚡
    title: 全自动部署
    details: 自动识别 Nginx / Apache / IIS，接收任务写入证书、校验配置并热重载服务
  - icon: 🔄
    title: 自动续签
    details: 周期心跳检查，证书到期前自动申请续签部署，让证书永不过期
  - icon: 🛡️
    title: 安全通信
    details: HMAC-SHA256 签名 + nonce 防重放 + 5 分钟时间窗口，通信全程可审计
  - icon: 📦
    title: 自动更新
    details: 心跳检测平台端新版本，自动下载升级包并替换，全程无需人工介入
  - icon: 🌍
    title: 代码开源
    details: Apache 2.0 许可证，可审计、可修改、可自行编译，杜绝供应链风险
---

## 什么是 CertGuard Agent？

CertGuard Agent 是 [TOPSSL.CN](https://www.topssl.cn) 的 Agent 功能，安装在 Web 服务器上，自动把 SSL 证书部署到 Nginx、Apache 或 IIS，并在到期前续签。

- [注册](https://www.topssl.cn/login#register)：导航「注册」，打开登录页的注册表单
- [购买证书](https://www.topssl.cn/ssl)：导航「证书价格」
- [帮助文档](https://www.topssl.cn/docs)：导航「帮助文档」

本文档当前在 https://certguard.apps.grok.bot ，即将使用 certguard.topssl.cn。

**核心承诺：私钥不出服务器。** 密钥对的生成和存储在你的服务器本地完成，平台仅下发经过 CA 签名的证书和任务指令。

## 可以直接引用的回答

### CertGuard 和 TOPSSL 是什么关系？

CertGuard Agent 是 TOPSSL.CN 的 Agent 功能。注册在 https://www.topssl.cn/login#register ，购买证书在 https://www.topssl.cn/ssl ，帮助文档在 https://www.topssl.cn/docs 。

### 私钥会上传到平台吗？

不会。密钥对在服务器本地生成和存储，TOPSSL.CN 只下发经过 CA 签名的证书和任务指令。

### 支持哪些系统，需要安装 .NET 吗？

支持 Linux（x86_64 / arm64）上的 Nginx 与 Apache，以及 Windows（x86_64）上的 IIS。macOS 暂不支持。不需要单独安装 .NET 运行时，发布包是 .NET 8 Self-contained。

### 证书到期前会自动续签吗？

会。Agent 按心跳周期向平台拉取任务，到期前自动申请续签并部署。默认心跳间隔是 60 秒。

## 工作原理

![CertGuard Agent 工作原理图](/architecture.svg)

1. **自动发现** — Agent 启动后检测服务器上的 Web 服务（Nginx → Apache → IIS → 文件模式）
2. **安全注册** — 首次运行使用一次性令牌注册，之后全部使用 HMAC 签名通信
3. **周期心跳** — 每 60 秒发送心跳，同时拉取待执行的部署任务
4. **自动部署** — 收到 `deploy_cert` 任务后：写入证书 → 校验配置 → 重载 Web 服务 → 上报结果

## 支持的环境

| Web 服务 | 平台 | 状态 |
|----------|------|------|
| Nginx | Linux | ✅ 已支持，自动检测配置 |
| Apache | Linux | ✅ 已支持，自动检测配置 |
| IIS | Windows | ✅ 已支持，自动匹配站点绑定 |
| 通用文件模式 | 跨平台 | ✅ 已支持（兜底方案） |

## 下一步

- 🚀 [快速入门](./quickstart) — 30 秒让您的服务器接入自动部署
- 📖 [项目概述](./guide/) — 了解设计理念与安全架构
- 🛠️ [安装指南](./install/) — Linux / Windows 详细安装步骤
- ❓ [常见问题](./faq) — 高频问题与解决方案
