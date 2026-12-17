---
title: 安装指南
description: 在 TOPSSL 控制台「安装新 Agent」复制带一次性令牌的 Linux 或 Windows 命令。不带令牌无法完成安装。
---

 # 安装指南

 > 详细的安装说明，覆盖 Linux 和 Windows 平台

 本文档提供 CertGuard Agent 的完整安装步骤。如果追求最快上手，请直接使用 [一键安装](/quickstart) 方式。

 ## 在控制台安装

 登录 [TOPSSL.CN](https://topssl.cn) 后进入「服务器部署」，点击「安装新 Agent」，把带一次性令牌的 Linux 或 Windows 命令复制到服务器执行。不带令牌的手动安装无法注册。令牌过期后在控制台重新生成，不要复用旧令牌。

 <figure>
   <img src="/console/install-agent.png" alt="TOPSSL 控制台「服务器部署」页打开「安装新 Agent」，展示 Linux 与 Windows 安装命令" />
   <figcaption>图：安装新 Agent。命令分 Linux 与 Windows 两段，随后等待上线并绑定证书。图中的安装令牌已打码。</figcaption>
 </figure>

 ## 系统要求

| 项目 | 要求 |
|------|------|
| 操作系统 | Linux (x86_64 / arm64) 或 Windows (x86_64) |
| .NET 运行时 | 无需预装（使用 Self-contained 发布包） |
| 磁盘空间 | 程序没有写运行时下限。安装脚本要求临时目录至少 200 MB |
| 内存 | 程序没有写内存下限 |
| 权限 | Linux root / Windows 管理员 |
| 网络 | 可访问 TOPSSL.CN API（默认 `https://www.topssl.cn`） |

 ## 安装方式选择

| 方式 | 适用场景 | 难度 |
|------|----------|------|
| [快速入门](/quickstart) | 复制控制台命令并确认服务运行 | ⭐ |
| [Linux 安装](/install/linux) | 在 Linux 服务器执行控制台中的 Linux 命令 | ⭐ |
| [Windows 安装](/install/windows) | 在 Windows 服务器执行控制台中的 Windows 命令 | ⭐ |

 ## 安装后检查清单

<ul class="task-list">
  <li><input type="checkbox" disabled> Agent 服务正在运行（<code>systemctl status</code> / <code>Get-Service</code>）</li>
  <li><input type="checkbox" disabled> 查看日志确认注册成功（<code>journalctl -u topssl-certguard-agent</code> / <code>{DataDir}/logs/</code>）</li>
  <li><input type="checkbox" disabled> 在 TOPSSL.CN 控制台确认 Agent 状态为在线</li>
  <li><input type="checkbox" disabled> （可选）调整心跳间隔等配置</li>
</ul>

 > 遇到安装问题？请查阅 **[常见问题](/faq)** 或 **[服务支持](/support)**。
