# CertGuard Agent

TOPSSL.CN 的 SSL 证书自动部署守护进程。安装在运行 Web 服务的服务器上，接收平台下发的证书与私钥，写入 Nginx、Apache 或 IIS 并重载服务。

文档站：<https://certguard.topssl.cn>

## 能做什么

这是一个常驻后台的 .NET 8 程序，以 self-contained 方式发布，服务器上不用另装运行时。它不向 CA 申请证书，也不在本机生成私钥。

- 用控制台签发的一次性注册令牌向平台注册。成功后令牌不再使用，之后的请求带 HMAC-SHA256 签名。
- 默认每 60 秒心跳一次（`heartbeat_sec` 或 `--heartbeat`），并拉取任务。
- `deploy_cert` 必须同时带证书 PEM、私钥 PEM 和域名。Agent 写入本机 Web 服务，校验通过后重载，再把结果报回平台。缺少证书或私钥会直接失败。
- 本机没有可用的 Web 服务时，Agent 保持在线，但拒绝部署任务。
- 心跳带回的平台版本与本地不一致时，按架构下载更新包并替换。Linux 包是 `.tar.gz`，Windows 包是 `.zip`。
- 另外处理 `update_agent`、`health_report`、`uninstall_agent`。

Agent 不向平台上传密钥文件内容。

## 支持的系统

按操作系统检测，没有通用文件部署。

| 系统 | 架构 | 部署目标 |
|------|------|----------|
| Linux | x64、arm64 | 先找 Nginx（`/usr/sbin/nginx`、`/usr/bin/nginx`、`/usr/local/nginx/sbin/nginx`），没有再找 Apache（`/usr/sbin/apache2` 或 `/usr/sbin/httpd`） |
| Windows | x64；Arm64 安装脚本会下载 `win-arm64` 包 | 只认 IIS（需要 `appcmd.exe`） |

两者都没有时不能部署。macOS 只会在环境上报里带上系统类型，不能部署，也不能自动更新。

服务名：Linux `topssl-certguard-agent`，Windows `TopSSLCertGuardAgent`。安装目录：`/opt/TopSSL-CertGuard-Agent` 与 `%ProgramFiles%\TopSSL-CertGuard-Agent`。

## 从 TOPSSL 控制台安装

登录 [TOPSSL.CN](https://www.topssl.cn)，打开「服务器部署」，点击「安装新 Agent」。抽屉里的 Linux / Windows 命令已经带有一次性令牌，按系统原样复制到服务器执行。令牌只用一次，不要把真实令牌写进仓库。下面只保留命令形态，尖括号里的令牌必须来自控制台。

仓库里的 `deploy/install.sh` 和 `deploy/install.ps1` 在不传 `--server` / `-Server` 时，默认平台地址是 `http://localhost:5003`。控制台给出的命令会带上 `https://www.topssl.cn`。

Linux（root）：

```bash
curl -fsSL https://www.topssl.cn/agent/install.sh | bash -s -- --token <一次性令牌> --server https://www.topssl.cn
```

Windows（管理员 PowerShell）：

```powershell
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; iex ([System.Text.Encoding]::UTF8.GetString((New-Object System.Net.WebClient).DownloadData('https://www.topssl.cn/agent/install.ps1'))); Install-CertGuardAgent -Token <一次性令牌> -Server 'https://www.topssl.cn'"
```

脚本下载对应架构的程序，用令牌注册，并注册系统服务。手动安装、配置和卸载见文档站的[安装指南](https://certguard.topssl.cn/install/)与[操作指南](https://certguard.topssl.cn/ops/)。仓库内 Markdown 在 [docs/](./docs/README.md)。

## 构建

需要 .NET 8 SDK。

```bash
cd src/CertGuard.Agent

dotnet publish -c Release -r linux-x64 --self-contained -o ../build/linux-x64
dotnet publish -c Release -r linux-arm64 --self-contained -o ../build/linux-arm64
dotnet publish -c Release -r win-x64 --self-contained -o ../build/win-x64
```

版本号以 `src/CertGuard.Agent/CertGuard.Agent.csproj` 的 `<Version>` 为准，当前是 1.1.28。

## 文档

| 地址 | 内容 |
|------|------|
| <https://certguard.topssl.cn> | 文档站：安装、操作、Nginx / Apache / IIS 教程 |
| [docs/](./docs/README.md) | 仓库内中文文档 |
| [website/](./website/README.md) | 文档站源码（VitePress） |

## 许可证

Apache License 2.0。
