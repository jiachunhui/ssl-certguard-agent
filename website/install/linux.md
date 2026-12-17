---
title: Linux 安装
description: 在 TOPSSL 控制台「服务器部署」中点击「安装新 Agent」，把带一次性令牌的 Linux 命令复制到服务器执行。
---

# Linux 安装

安装必须使用控制台生成的一次性令牌。不带令牌的手动安装无法完成注册。

## 从控制台复制命令

1. 登录 [TOPSSL.CN](https://topssl.cn)，打开「服务器部署」。
2. 点击「安装新 Agent」。
3. 复制抽屉中的 **Linux** 命令，到服务器上以 root 执行。

命令形态如下。令牌只出现在控制台给出的命令里，请整段复制，不要手写，也不要复用旧令牌：

```bash
curl -fsSL https://www.topssl.cn/agent/install.sh | bash -s -- --token <一次性令牌> --server https://www.topssl.cn
```

 令牌一次性有效。过期或已经用过之后，回到「安装新 Agent」重新生成，不要复用旧命令。

 控制台命令里的 `--server` 是 `https://www.topssl.cn`。脚本还会接受 `--dir` 和 `--keep-identity`。不带这些参数时，安装目录是 `/opt/TopSSL-CertGuard-Agent`，数据目录是 `/var/lib/TopSSL-CertGuard-Agent`。

## 验证

```bash
systemctl status topssl-certguard-agent
journalctl -u topssl-certguard-agent -f
```

服务处于运行中后，回到控制台确认该 Agent 为在线，再绑定证书。

> 安装后的配置见 **[配置文件说明](/ops/config)**。
