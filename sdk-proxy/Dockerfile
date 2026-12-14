FROM node:22-alpine

RUN addgroup -S proxy && adduser -S proxy -G proxy

WORKDIR /app

COPY package.json package-lock.json ./
# No global Claude Code: the agent SDK runs the cli.js it bundles. The global
# native install also crashed the arm64 build under QEMU (illegal instruction).
RUN npm ci --omit=dev --ignore-scripts

COPY . .
RUN chown -R proxy:proxy /app

USER proxy

EXPOSE 3003

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3003/health || exit 1

CMD ["node", "server.js"]
