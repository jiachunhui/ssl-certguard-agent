---
title: 快速入门
description: 30 秒让您的服务器接入 CertGuard 证书自动部署：获取注册令牌、一键安装、验证运行状态。
---

 # 快速入门

 > 30 秒让您的服务器接入 CertGuard 证书自动部署

 ## 前置条件

- 一台运行 Linux 或 Windows 的服务器
- 服务器上已安装 Nginx / Apache / IIS 之一
- 拥有 [TOPSSL.CN](https://topssl.cn) 账号

 ## 第一步：获取注册令牌

 登录 TOPSSL.CN 控制台，进入 **Agent 管理** → **注册 Agent**，生成一个注册令牌。

 令牌格式：`ct_reg_xxxxxxxxxxxxxxxx`

 ## 第二步：一键安装

 在 [TOPSSL.CN](https://topssl.cn) 控制台打开「服务器部署」，点击「安装新 Agent」，复制抽屉里的命令。

 <figure>
   <img src="/console/install-agent.png" alt="TOPSSL 控制台「服务器部署」页打开「安装新 Agent」，展示 Linux 与 Windows 安装命令" />
   <figcaption>图：安装新 Agent。按抽屉中的顺序执行安装命令、等待 Agent 上线，再绑定证书。图中的安装令牌已打码。</figcaption>
 </figure>

 ### Linux 服务器

 在服务器上执行以下命令（需要 root 权限）：

 ```bash
 curl -fsSL https://agent.topssl.cn/install | bash -s -- --token ct_reg_xxxxxx
 ```

 将命令中的 `ct_reg_xxxxxx` 替换为您的实际注册令牌。

 ### Windows 服务器

 以管理员身份打开 PowerShell，执行：

 ```powershell
 [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
 iex ((New-Object System.Net.WebClient).DownloadString('https://agent.topssl.cn/install.ps1'))
 Install-CertGuardAgent -Token ct_reg_xxxxxx
 ```

 ## 第三步：验证运行状态

 安装完成后，Agent 会自动注册并启动为系统服务。

 ### Linux (systemd)

 ```bash
 systemctl status topssl-certguard-agent
 ```

 预期输出包含 `active (running)`。

 ### Windows (服务管理器)

 ```powershell
 Get-Service TopSSLCertGuardAgent
 ```

 预期输出 `Status` 为 `Running`。

 ## 完成！

 Agent 已成功安装并运行。现在您可以在 TOPSSL.CN 控制台中为您的域名申请证书，Agent 会自动接收任务并部署到您的 Web 服务器上。

 > 接下来，建议阅读 **[操作指南](/ops/)** 了解更多日常管理命令，或查看 **[实践教程](/tutorial/)** 获取特定 Web 服务的详细配置。
