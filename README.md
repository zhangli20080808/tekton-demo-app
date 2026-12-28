# tekton-demo-app

Tekton CI/CD 练习用的最小 Node 服务，零依赖，只为把「代码 → 镜像 → 跑起来的服务」这条链路走通。

## 接口

- `GET /` 返回 `{ app, version, pod }`，版本号来自环境变量 `APP_VERSION`，`pod` 是主机名，用来观察滚动更新和回滚
- `GET /health` 返回 `ok`，给 K8s 探针用

## 本地跑

```bash
node server.js
curl localhost:3000
```

## 构建

```bash
docker build -t tekton-demo-app:v1 .
docker run -p 3000:3000 tekton-demo-app:v1
```

基础镜像走 `docker.m.daocloud.io`，Docker Hub 直连在本机拉不动。