---
title: 快速入门
description: 在 TOPSSL 控制台「安装新 Agent」复制带一次性令牌的命令，到 Linux 或 Windows 服务器执行并确认服务运行。
---

 # 快速入门

 > 30 秒让您的服务器接入 CertGuard 证书自动部署

 ## 前置条件

- 一台运行 Linux 或 Windows 的服务器
- 服务器上已安装 Nginx / Apache / IIS 之一
- 拥有 [TOPSSL.CN](https://topssl.cn) 账号

 ## 第一步：生成安装命令

 登录 [TOPSSL.CN](https://topssl.cn) 控制台，打开「服务器部署」，点击「安装新 Agent」。抽屉里的 Linux / Windows 命令已经带有一次性令牌。

 令牌只用一次。过期或已经用过之后，在同一页面重新生成，不要复用旧令牌，也不要省略令牌。

 ## 第二步：在服务器上执行

 把控制台里对应系统的命令原样复制到服务器执行。下面只说明命令形态，尖括号里的令牌必须来自控制台，不能手写。

 <figure>
   <img src="/console/install-agent.png" alt="TOPSSL 控制台「服务器部署」页打开「安装新 Agent」，展示 Linux 与 Windows 安装命令" />
   <figcaption>图：安装新 Agent。按抽屉中的顺序执行安装命令、等待 Agent 上线，再绑定证书。图中的安装令牌已打码。</figcaption>
 </figure>

 ### Linux 服务器

 以 root 执行控制台给出的命令。形态为：

 ```bash
 curl -fsSL https://www.topssl.cn/agent/install.sh | bash -s -- --token <一次性令牌> --server https://www.topssl.cn
 ```

 ### Windows 服务器

 以管理员身份执行控制台给出的 PowerShell 命令。形态为：

 ```powershell
 powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; iex ([System.Text.Encoding]::UTF8.GetString((New-Object System.Net.WebClient).DownloadData('https://www.topssl.cn/agent/install.ps1'))); Install-CertGuardAgent -Token <一次性令牌> -Server 'https://www.topssl.cn'"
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
