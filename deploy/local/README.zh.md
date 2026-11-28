# 360Hub Social 本地免费运行指南

在自己电脑上运行，**不需要买服务器**。等用熟了、确定有收入，再把同一套配置搬到 VPS 上。

## 需要准备

- 电脑内存 8 GB 以上（Windows / Mac 都可以）
- 安装 [Docker Desktop](https://www.docker.com/products/docker-desktop/)（个人使用免费）
- 安装 Git

## 第一次启动（约 10 分钟）

```bash
git clone -b 360hub-brand https://github.com/chenlibin2021/postiz-app.git
cd postiz-app/deploy/local
cp .env.example .env          # Windows PowerShell: copy .env.example .env
```

打开 `.env`，把 `JWT_SECRET=` 后面填一串随机字符（至少 32 位，随便敲也行）。

```bash
docker compose up -d
```

等 1–2 分钟，浏览器打开 **http://localhost:4007**，注册你自己的账号。

注册完成后，把 `.env` 里的 `DISABLE_REGISTRATION` 改成 `true`，再运行一次 `docker compose up -d`，别人就无法注册了。

## 日常使用

| 操作 | 命令（在 deploy/local 文件夹里运行） |
|---|---|
| 启动 | `docker compose up -d` |
| 停止 | `docker compose stop` |
| 查看日志 | `docker compose logs -f postiz` |
| 更新到最新版本 | `docker compose pull && docker compose up -d` |

数据（帖子、账号、上传的图片）保存在 Docker 数据卷里，停止或重启都不会丢。

## 本地运行的限制

- **电脑关机或睡眠时，排好的帖子不会发出去。** 需要准时发布时，保持电脑开机。
- 部分平台（如 Facebook、Instagram、LinkedIn）连接账号时要求 https 回调地址，本地 `localhost` 可能连不上。这类平台等搬到 VPS 后再接。
- 只有你这台电脑能访问。

## 以后搬到 VPS

同一个 `docker-compose.yaml` 直接可以在 VPS 上用，只需要：

1. 把 `MAIN_URL`、`FRONTEND_URL`、`NEXT_PUBLIC_BACKEND_URL` 改成你的域名（如 `https://social.360hub.ca`）
2. 前面加一个 HTTPS 反向代理（Caddy / Nginx）
3. 用 `pg_dump` 把本地数据库导出、在 VPS 上导入，帖子和账号就都带过去了

## 许可证

本项目基于开源项目 [Postiz](https://github.com/gitroomhq/postiz-app)，采用 AGPL-3.0 许可。
