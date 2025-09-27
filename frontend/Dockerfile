FROM node:20-alpine AS builder

WORKDIR /app

# Install dev dependencies during build stage
ENV NODE_ENV=development

COPY package.json package-lock.json ./
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json

RUN npm ci

COPY frontend ./frontend
COPY assets ./assets

RUN npm run --workspace frontend build

FROM nginx:1.27-alpine AS runner

COPY --from=builder /app/frontend/dist /usr/share/nginx/html
COPY frontend/docker-nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
