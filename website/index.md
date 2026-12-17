---
layout: home
description: CertGuard Agent 是 TOPSSL.CN 的 Agent。Linux 上部署到 Nginx 或 Apache，Windows 上部署到 IIS。部署任务必须带证书和私钥。

hero:
  name: CertGuard Agent
  text: SSL 证书自动部署守护进程
  tagline: TOPSSL.CN 的 Agent · 部署到 Nginx、Apache、IIS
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
    title: 按任务写入证书和私钥
    details: 部署任务必须同时带 cert_pem 和 key_pem。Agent 不在本地生成密钥，而是把它们写到 Web 服务的证书目录
  - icon: ⚡
    title: 按系统选择 Web 服务
    details: Windows 只检测 IIS。Linux 先检测 Nginx，没有再检测 Apache。都没有时不部署证书
  - icon: 🔄
    title: 自动续签
    details: 默认每 60 秒心跳并拉取任务。收到 deploy_cert 后写入证书并重载；间隔由本地 heartbeat_sec 决定
  - icon: 🛡️
    title: 安全通信
    details: 已注册请求使用 HMAC-SHA256，并带上 nonce 和时间戳。Agent 自己不校验时间窗口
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

**证书怎么落地：** `deploy_cert` 必须同时带证书和私钥。Agent 把它们写到 Nginx、Apache 或 IIS 使用的位置，源码里没有本地生成密钥。没有 Web 服务器时，这次部署会失败。

## 可以直接引用的回答

### CertGuard 和 TOPSSL 是什么关系？

CertGuard Agent 是 TOPSSL.CN 的 Agent 功能。注册在 https://www.topssl.cn/login#register ，购买证书在 https://www.topssl.cn/ssl ，帮助文档在 https://www.topssl.cn/docs 。

### Agent 会在本地生成私钥吗？

不会。源码里没有生成密钥。部署时任务必须带 `key_pem`，Agent 把它写到服务器上的证书目录。Linux 上该文件权限是 600。

### 支持哪些系统，需要安装 .NET 吗？

Linux（x86_64 / arm64）上是 Nginx，没有 Nginx 再用 Apache。Windows（x64 / arm64）上是 IIS。没有这些 Web 服务时不能部署证书。macOS 只能上报系统类型，不能部署，也不能自动更新。发布包是 .NET 8 Self-contained，不需要另装运行时。

### 证书到期前会自动续签吗？

Agent 不会自己向 CA 申请证书。它按本地心跳（默认 60 秒）拉取任务，收到 `deploy_cert` 后写入并重载。

## 工作原理

![CertGuard Agent 工作原理图](/architecture.svg)

1. **自动发现** — Windows 检测 IIS；Linux 先检测 Nginx，没有再检测 Apache。都没有则不能部署证书
2. **安全注册** — 首次运行使用一次性令牌注册，之后全部使用 HMAC 签名通信
3. **周期心跳** — 每 60 秒发送心跳，同时拉取待执行的部署任务
4. **自动部署** — 收到 `deploy_cert` 任务后：写入证书 → 校验配置 → 重载 Web 服务 → 上报结果

## 支持的环境

| Web 服务 | 平台 | 状态 |
|----------|------|------|
| Nginx | Linux | ✅ 已支持，自动检测配置 |
| Apache | Linux | ✅ 已支持，自动检测配置 |
| IIS | Windows | ✅ 已支持，自动匹配站点绑定 |

## 下一步

- 🚀 [快速入门](./quickstart) — 30 秒让您的服务器接入自动部署
- 📖 [项目概述](./guide/) — 了解设计理念与安全架构
- 🛠️ [安装指南](./install/) — Linux / Windows 详细安装步骤
- ❓ [常见问题](./faq) — 高频问题与解决方案
