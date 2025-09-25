# Etapa 1 - Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY apps/web ./apps/web
WORKDIR /app/apps/web
RUN npm install && npm run build

# Etapa 2 - Run
FROM nginx:1.25-alpine
WORKDIR /usr/share/nginx/html
COPY --from=builder /app/apps/web/dist ./
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]