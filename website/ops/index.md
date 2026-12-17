---
title: 操作指南
description: CertGuard Agent 日常运维操作手册：命令行参考、配置文件说明、日志管理、更新与卸载。
---

 # 操作指南

 > 日常使用和管理 CertGuard Agent 的操作手册

 本文档涵盖 Agent 的日常运维操作，包括命令行使用、配置文件管理、日志查看等。

 ## 章节导航

| 文档 | 说明 |
|------|------|
| [命令行参考](/ops/cli) | 所有命令参数的完整说明 |
| [配置文件说明](/ops/config) | agent.json 配置详解 |
| [日志管理](/ops/logs) | 日志查看、分析和轮转配置 |
| [更新与卸载](/ops/update-uninstall) | 升级 Agent 版本和卸载操作 |

 ## 在控制台查看 Agent

 在「服务器部署」中点开一台 Agent，可以查看它是否在线、已绑定的证书和部署记录。

 <figure>
   <img src="/console/agent-detail.png" alt="TOPSSL 控制台的 Agent 详情，显示在线状态、已绑定证书和部署记录" />
   <figcaption>图：Agent 详情。可看到在线状态、已绑定证书，以及部署记录和解绑。名称与域名已打码。</figcaption>
 </figure>

 ## 日常操作速查

| 操作 | 命令 |
|------|------|
| 查看服务状态 | Linux: `systemctl status topssl-certguard-agent` / Windows: `Get-Service TopSSLCertGuardAgent` |
| 查看实时日志 | Linux: `journalctl -u topssl-certguard-agent -f` / Windows: `Get-Content {DataDir}\logs\*.log -Tail 50 -Wait` |
| 更新密钥 | `certguard-agent --update-secret <新密钥>` |
| 更新版本 | 心跳发现版本不同后自动下载；或执行 `certguard-agent --update <zip 地址>` 后手动重启 |
| 卸载 Agent | `certguard-agent --uninstall` |
| 仅注册 | `certguard-agent --token <令牌> --register-only` |

 > 首次使用？建议先阅读 **[快速入门](/quickstart)**。
