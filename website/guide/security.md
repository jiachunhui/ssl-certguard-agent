---
title: 安全架构
description: CertGuard Agent 的签名、部署任务中的私钥、配置校验与回滚、自动更新和卸载。以当前源码为准。
---

 # 安全架构

 > 从设计上保障私钥和通信安全

 ## 设计原则

 CertGuard Agent 的安全设计遵循以下核心原则：

 1. **最小权限** — Agent 只做一件事：部署证书，不做多余操作
 2. **私钥随部署任务下发** — Agent 不生成密钥，`deploy_cert` 必须带 `key_pem`
 3. **通信加密与认证** — 所有 API 请求携带 HMAC-SHA256 签名
 4. **防重放** — 每个请求携带唯一 nonce 和时间戳
 5. **可审计** — 完整日志记录，所有操作可追溯

 ## 通信安全

 ### HMAC-SHA256 签名机制

 Agent 与平台之间的每次 API 请求都经过签名认证：

 ```
 签名字符串 = HTTP方法 + "|" + 请求路径 + "|" + nonce + "|" + 时间戳
 签名 = HMAC-SHA256(secret, 签名字符串)
 ```

 请求头携带：

| 请求头 | 说明 |
|--------|------|
| `X-Agent-Id` | Agent 唯一标识 |
| `X-Agent-Timestamp` | Unix 时间戳（秒） |
| `X-Agent-Nonce` | 16 字节随机数（Hex 编码） |
| `X-Agent-Signature` | HMAC-SHA256 签名值 |

 ### 防重放攻击

- 每个请求带一个 nonce：16 字节随机数的十六进制
- 同时带 Unix 时间戳（秒）
- Agent 自己不检查时间窗口，也不记录已经用过的 nonce

 ### 注册安全

- 首次注册使用**一次性注册令牌**，注册成功后即失效
- 注册成功后平台返回 `agent_id` + `secret`，后续通信全部使用 HMAC 签名
- `--update-secret` 只替换本地 `agent.json` 里的 `agent_secret`，然后退出。它不轮换注册令牌，也不自动重启服务

 ## 数据安全

 ### 私钥保护

- 部署任务必须带 `cert_pem` 和 `key_pem`。缺任何一段，任务失败
- Agent 不在本地生成密钥
- Linux 上写出的私钥权限是 `600`
- Nginx 私钥在 `/etc/nginx/ssl/<主域名>/privkey.pem`
- Apache 私钥在 `/etc/httpd/ssl/<主域名>/private.key` 或 `/etc/apache2/ssl/<主域名>/private.key`
- 私钥不写在 Agent 数据目录里

 ### 配置文件保护

- `agent.json` 配置文件包含 `agent_id` 和 `agent_secret`
- Linux 上配置文件权限自动设置为 `600`
- 配置文件存储在安装目录或系统数据目录下

 ## 部署安全

 ### 证书写入

- Agent 将证书和密钥写入 Web 服务对应的配置目录
- 写入文件后执行配置检查（如 `nginx -t`），避免错误配置导致服务不可用
- 配置检查通过后才执行 Web 服务重载

 ### Web 服务重载

- Nginx：先 `nginx -t` 校验配置，再 `nginx -s reload` 热重载
- Apache：使用 `apache2ctl graceful` 优雅重载，不中断现有连接
- IIS：无需重载 — HTTPS 绑定提交后内核 HTTP.sys 即时生效（对齐微软 IIS Administration API 约定，不执行 iisreset、不回收应用池）

 ## 自动更新安全

- 心跳只比较响应里的 `latest_version`
- 自动更新的地址是 `{ApiBaseUrl}/agent/certguard-agent-{架构}.{扩展名}`。架构包括 linux-x64、linux-arm64、win-x64、win-arm64。Linux 用 `.tar.gz`，Windows 用 `.zip`
- 下载协议取决于这个地址本身，源码没有强制改成 HTTPS
- 自动更新会写独立脚本，主进程退出后由脚本重启服务
- 命令行 `--update <url>` 只把文件当 zip 解压，然后提示手动重启，自己不重启

 ## 卸载安全

- 命令行 `certguard-agent --uninstall` 会停服务。Windows 上还会删除服务并清理 PATH。它不调用平台注销
- 只有任务 `uninstall_agent` 会先 `POST /api/agent/unregister`
- `--keep-data` 保留数据目录
- Linux 上命令行卸载执行 `systemctl stop` 和 `disable`，不删除 unit 文件
- Windows 用批处理删掉仍在运行的可执行文件

 ## 审计日志

- Agent 所有关键操作记录到日志文件
- 日志按天滚动，保留最近 7 天
- 单文件大小上限 10MB，超限自动滚动
- 日志路径：`{DataDir}/logs/certguard-agent-yyyyMMdd.log`

 > 如果您发现任何安全相关问题，请通过 GitHub Security Advisory 或联系 wo@topssl.cn 报告。

