# ---- Fase 1: Construcción ----
FROM node:lts-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# ---- Fase 2: Producción ----
FROM node:lts-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app ./
EXPOSE 3001
CMD ["node", "server.js"]