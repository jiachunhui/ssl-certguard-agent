---
title: 系统要求
description: 安装 CertGuard Agent 前的系统要求：操作系统、软件、网络、硬件与权限要求。
---

 # 系统要求

 > 在安装前确认您的服务器满足以下要求

 ## 操作系统

| 平台 | 架构 | 支持情况 |
|------|------|----------|
| Linux | x86_64 | ✅ 完整支持 |
| Linux | arm64 | ✅ 完整支持（如树莓派、AWS Graviton） |
| Windows | x86_64 | ✅ 完整支持 |
| macOS | - | ❌ 暂不支持（后续考虑） |

 ## 软件要求

 ### Linux

- 已安装 **Nginx** 或 **Apache**（至少一个）
- systemd 作为服务管理器（大部分现代发行版默认）
- `curl` 或 `wget`（用于下载安装包）

 ### Windows

- Windows Server 2016 / 2019 / 2022，或 Windows 10 / 11
- 已安装 **IIS**（Internet Information Services）
- PowerShell 5.1 或更高版本

 ## 网络要求

- Agent 需要能够访问 TOPSSL.CN 平台 API
- 默认 API 地址：`https://www.topssl.cn`
- 出站连接即可，无需开放入站端口

 ## 硬件要求

| 资源 | 程序里的规定 |
|------|----------------|
| CPU | 没有写下限 |
| 内存 | 没有写下限 |
| 磁盘 | 安装脚本要求临时目录至少 200 MB。没有写运行时磁盘下限 |

 程序没有写运行时内存占用。

 ## 权限要求

| 操作 | 所需权限 |
|------|----------|
| 安装程序 | Linux：root / Windows：管理员 |
| 读写证书文件 | 对应 Web 服务的运行用户 |
| 重载 Web 服务 | root / 管理员 |
| 写入日志 | 对数据目录有写权限 |
