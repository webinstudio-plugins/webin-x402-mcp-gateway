FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
RUN chmod +x ./bin/mcp-stdio.mjs
ENTRYPOINT ["node", "/app/bin/mcp-stdio.mjs"]
