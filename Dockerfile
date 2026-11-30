# Hardened Backend Image (Non-Root Alpine + Patched OS Packages)
FROM node:22-alpine

# อัปเดต OS packages ล่าสุดเพื่อปิด CRITICAL CVE ก่อนสแกน Trivy
RUN apk update && apk upgrade --no-cache

WORKDIR /app
COPY --chown=node:node server.mjs ./server.mjs

# รันด้วย non-root user (uid 1000) เสมอ
USER node
EXPOSE 8080

CMD ["node", "server.mjs"]
