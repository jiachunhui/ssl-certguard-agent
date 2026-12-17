---
title: 更新与卸载
description: 如何更新 CertGuard Agent 版本以及彻底卸载 Agent：自动更新、手动更新、标准卸载。
---

 # 更新与卸载

 > 如何更新 Agent 版本以及彻底卸载 Agent

 ## 更新 Agent

 ### 自动更新（推荐）

 Agent 会自动通过心跳检测平台端的最新版本。当发现版本不一致时，Agent 会自动执行以下步骤：

 1. 检测架构：linux-x64、linux-arm64、win-x64、win-arm64。其他系统不自动更新
 2. 下载 `{ApiBaseUrl}/agent/certguard-agent-{架构}.tar.gz`（Linux）或 `.zip`（Windows）
 3. 备份当前版本，但不备份正在运行的可执行文件本身
 4. 写出更新脚本后退出。脚本复制新文件并重启服务
 5. 命令行 `certguard-agent --update <url>` 只接受 zip，解压后提示手动重启，不会自己重启

 整个过程无需人工介入。

 ### 手动更新

 在 Agent 详情中可以打开「手动更新 Agent」。对话框里的 Linux / Windows 命令会保留现有配置与已绑定证书，并提示更新完成后 Agent 会自动重连，无需手动重启服务。

 <figure>
   <img src="/console/manual-update.png" alt="TOPSSL 控制台「手动更新 Agent」对话框，给出 Linux 与 Windows 更新命令" />
   <figcaption>图：手动更新 Agent。命令分为 Linux 与 Windows，并写明保留现有配置与已绑定证书。</figcaption>
 </figure>

 更新请使用上面的控制台命令。文档不提供安装包下载地址。

 更新完成后，可在日志中查看新版本号确认更新成功。

 ### Windows 更新注意

 Windows 下更新脚本通过 `sc start` 重新启动服务。确保服务名正确：

 ```powershell
 sc query TopSSLCertGuardAgent
 ```

 ## 卸载 Agent

 ### 标准卸载

 ```bash
certguard-agent --uninstall
```

 卸载过程执行以下步骤：

 1. **停止服务** — Windows 上还会 `sc delete`。Linux 上是 `systemctl stop` 和 `disable`，不删除 unit 文件，也不通知平台。只有任务 `uninstall_agent` 会先注销
 2. **清理 PATH 环境变量**（仅 Windows）— 移除安装目录的系统 PATH
 3. **删除数据目录** — 删除日志、配置、临时证书等所有数据
 4. **删除安装目录** — 删除 Agent 二进制文件和相关文件

 ### 保留数据卸载

 如果希望保留配置和日志数据：

 ```bash
certguard-agent --uninstall --keep-data
```

 数据目录会被保留，重新安装时可复用已有配置。

 ### Linux 卸载后清理

 如果使用 systemd 安装，卸载后还需要清理服务文件：

 ```bash
 rm -f /etc/systemd/system/topssl-certguard-agent.service
 systemctl daemon-reload
 ```

 ### Windows 删除残留文件

 标准卸载会自动清理。如果手动删除，请确认停止并删除了服务：

 ```powershell
 sc.exe stop TopSSLCertGuardAgent
 sc.exe delete TopSSLCertGuardAgent
 ```

 然后删除安装目录和数据目录。

 > 重新安装时，使用新的注册令牌即可重新注册。
