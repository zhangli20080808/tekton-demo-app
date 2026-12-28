# Docker Hub 直连拉不动，走 DaoCloud 镜像源
FROM docker.m.daocloud.io/library/node:20-alpine

WORKDIR /app
COPY server.js .

ENV PORT=3000
ENV APP_VERSION=v1

EXPOSE 3000
USER node

CMD ["node", "server.js"]