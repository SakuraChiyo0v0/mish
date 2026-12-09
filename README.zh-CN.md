# mish 中文版

这是 [Roobyx/mish](https://github.com/Roobyx/mish) 的界面汉化 fork，功能与上游一致，只把前端可见文案翻成简体中文。

- 上游：https://github.com/Roobyx/mish （GPL-3.0）
- 汉化范围：导航、表头、磁盘详情、空状态、报告导出提示、登录页、主题描述
- 未改：Rust 扫描内核、API、快照格式、CLI 输出

## 使用

与上游一致，Docker 运行：

```bash
docker run -d --name mish --user 1000:10 -p 9543:9543 \
  -e MISH_AUTH_TOKEN=你的令牌 -e MISH_ROOTS=/host -e MISH_DOCKER=false \
  -v /你的目录:/host:ro -v mish-data:/data \
  --tmpfs /run/mish:uid=1000,gid=10,mode=755 \
  ghcr.io/roobyx/mish/server:latest
```

> 上游镜像不含本汉化；需要自己构建：`docker build -f deploy/docker/Dockerfile.server -t mish-zh .`

## 同步上游

```bash
git remote add upstream https://github.com/Roobyx/mish.git
git fetch upstream && git rebase upstream/main
```

上游新增文案会以英文出现，按 `apps/web/src` 里的组件继续补即可。
