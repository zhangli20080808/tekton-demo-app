const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || 'dev';

const server = http.createServer((req, res) => {
  // 给 K8s readiness / liveness 探针用，只回 ok，不做任何耗时操作
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok');
    return;
  }

  // 首页回版本号和 Pod 名，滚动更新 / 回滚时一眼能看出换没换
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(
    JSON.stringify({
      app: 'tekton-demo-app',
      version: VERSION,
      pod: os.hostname(),
    }) + '\n'
  );
});

server.listen(PORT, () => {
  console.log(`listening on ${PORT}, version=${VERSION}`);
});