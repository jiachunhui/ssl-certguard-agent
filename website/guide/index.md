---
title: 项目概述
description: CertGuard Agent 在 Linux 上部署到 Nginx 或 Apache，在 Windows 上部署到 IIS。部署任务必须带证书和私钥。
---

 # 概述

 > 安全、透明、可控的 SSL 证书自动化管理方案

 CertGuard Agent 是一个轻量级的后台守护进程，安装在您的 Web 服务器上，自动完成 SSL 证书的部署和续签。它配合 [TOPSSL.CN](https://topssl.cn) 平台使用，让证书管理从手动操作变为全自动化。

 ## 核心能力

- **自动发现** — Agent 启动后自动检测服务器上已安装的 Web 服务
- **自动部署** — 接收平台下发的证书任务，写入文件并重载 Web 服务
- **自动续签** — 周期性心跳检查，证书到期前自动续签
- **自动更新** — 检测到新版本时自动下载更新，无需人工介入

 ## 支持的服务

| Web 服务 | 支持平台 | 状态 |
|----------|----------|------|
| Nginx | Linux | ✅ 已支持，自动检测配置 |
| Apache | Linux | ✅ 已支持，自动检测配置 |
| IIS | Windows | ✅ 已支持，自动匹配站点绑定 |

 ## 证书和私钥从哪里来

 Agent 不在本地生成密钥。`deploy_cert` 必须同时带 `cert_pem` 和 `key_pem`，否则部署失败。Agent 把它们写到 Web 服务的证书目录：Nginx 使用 `/etc/nginx/ssl/<主域名>/`，Apache 使用 `/etc/httpd/ssl/` 或 `/etc/apache2/ssl/`。Linux 上私钥文件权限是 600。IIS 会把 PEM 转成 PFX 导入证书存储。

 ## 工作流程

 ![CertGuard Agent 工作原理图](/architecture.svg)

 1. Windows 检测 IIS；Linux 先检测 Nginx，没有再检测 Apache。然后上报环境
 2. 没有已保存身份时，必须用一次性令牌注册。之后请求使用 HMAC 签名
 3. 按本地 `heartbeat_sec` 心跳（默认 60 秒）并拉取任务。平台响应里的 `next_poll_ms` 不会改这个间隔
 4. 收到带证书和私钥的 `deploy_cert` 后写入文件、重载 Web 服务并上报。没有 Web 服务时这次部署失败

 ## 继续阅读

- [为什么开源](/guide/why-open-source) — 了解本项目开源的理念与目标
- [安全架构](/guide/security) — 深入了解安全设计
- [快速入门](/quickstart) — 30 秒上手
