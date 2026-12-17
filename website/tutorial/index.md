---
title: 实践教程
description: 真实场景下的 CertGuard Agent 部署教程：Nginx、Apache、IIS 与多域名证书部署。
---

 # 实践教程

 > 真实场景下的 CertGuard Agent 部署与使用案例

 本文档提供常见 Web 服务环境下的 Agent 部署教程，帮助您在实际生产环境中快速落地。

 ## 教程列表

| 教程 | 适用场景 | 难度 |
|------|----------|------|
| [Nginx 证书部署](/tutorial/nginx) | Linux + Nginx 环境 | ⭐⭐ |
| [Apache 证书部署](/tutorial/apache) | Linux + Apache 环境 | ⭐⭐ |
| [IIS 证书部署](/tutorial/iis) | Windows + IIS 环境 | ⭐⭐⭐ |
| [多域名部署](/tutorial/multi-domain) | 多域名证书的批量部署 | ⭐⭐ |

 ## 选择合适的教程

 Agent 在首次启动时会自动检测 Web 服务类型：

- Windows 只检测 IIS（存在 `appcmd.exe`）
- Linux 先检测 Nginx，没有再检测 Apache
- 都没有时不能部署证书。Windows 上不会去找 Nginx 或 Apache

 ## 生产环境建议

 - **先测试后上线**：在测试环境验证后再部署到生产服务器
 - **心跳间隔**：默认 60 秒，由本地 `heartbeat_sec` 或 `--heartbeat` 决定。代码不限制范围，也不采用平台返回的 `next_poll_ms`
 - **监控服务状态**：配置外部监控检查 Agent 服务是否正常运行
 - **定期查看日志**：建议每天检查一次日志，确认证书部署正常

 > 开始之前，请确保已按照 **[快速入门](/quickstart)** 完成 Agent 安装。
