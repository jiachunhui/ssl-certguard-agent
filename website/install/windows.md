---
title: Windows 安装
description: 在 TOPSSL 控制台「服务器部署」中点击「安装新 Agent」，把带一次性令牌的 Windows 命令复制到服务器执行。
---

# Windows 安装

安装必须使用控制台生成的一次性令牌。不带令牌的手动安装无法完成注册。

## 从控制台复制命令

1. 登录 [TOPSSL.CN](https://topssl.cn)，打开「服务器部署」。
2. 点击「安装新 Agent」。
3. 复制抽屉中的 **Windows Server / IIS** 命令，在服务器上以管理员身份打开 PowerShell 执行。

命令形态如下。令牌只出现在控制台给出的命令里，请整段复制，不要手写，也不要复用旧令牌：

```powershell
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; iex ([System.Text.Encoding]::UTF8.GetString((New-Object System.Net.WebClient).DownloadData('https://www.topssl.cn/agent/install.ps1'))); Install-CertGuardAgent -Token <一次性令牌> -Server 'https://www.topssl.cn'"
```

 令牌一次性有效。过期或已经用过之后，回到「安装新 Agent」重新生成，不要复用旧命令。

 控制台命令里的 `-Server` 是 `https://www.topssl.cn`。不改目录时，安装目录是 `%ProgramFiles%\TopSSL-CertGuard-Agent`，数据目录是 `%ProgramData%\TopSSL-CertGuard-Agent`。`-KeepIdentity` 用于保留现有身份再装。

## 验证

```powershell
Get-Service TopSSLCertGuardAgent
```

`Status` 为 `Running` 后，回到控制台确认该 Agent 为在线，再绑定证书。

日志：

```powershell
Get-Content "$env:ProgramData\TopSSL-CertGuard-Agent\logs\certguard-agent-*.log" -Tail 50
```

> 安装后的配置见 **[配置文件说明](/ops/config)**。
