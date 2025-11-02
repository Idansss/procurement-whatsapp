# Multi-stage build for production

# Stage 1: Build shared package
FROM node:18-alpine AS shared-builder
WORKDIR /app
COPY package.json ./
COPY shared/package.json shared/
COPY shared/tsconfig.json shared/
COPY shared/src shared/src
WORKDIR /app/shared
RUN npm install && npm run build

# Stage 2: Build backend
FROM node:18-alpine AS backend-builder
WORKDIR /app
COPY package.json ./
COPY backend/package.json backend/
COPY backend/tsconfig.json backend/
COPY backend/nest-cli.json backend/
COPY backend/src backend/src
COPY --from=shared-builder /app/shared /app/shared
WORKDIR /app/backend
RUN npm install && npm run build

# Stage 3: Production backend image
FROM node:18-alpine AS backend
WORKDIR /app
ENV NODE_ENV=production
COPY --from=backend-builder /app/backend/dist ./dist
COPY --from=backend-builder /app/backend/package.json ./
COPY --from=backend-builder /app/shared /app/shared
RUN npm install --production
EXPOSE 3000
CMD ["node", "dist/main"]

# Stage 4: Build frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app
COPY package.json ./
COPY frontend/package.json frontend/
COPY frontend/tsconfig.json frontend/
COPY frontend/next.config.js frontend/
COPY frontend/tailwind.config.js frontend/
COPY frontend/postcss.config.js frontend/
COPY frontend/src frontend/src
COPY --from=shared-builder /app/shared /app/shared
WORKDIR /app/frontend
RUN npm install && npm run build

# Stage 5: Production frontend image
FROM node:18-alpine AS frontend
WORKDIR /app
ENV NODE_ENV=production
COPY --from=frontend-builder /app/frontend/.next ./.next
COPY --from=frontend-builder /app/frontend/package.json ./
COPY --from=frontend-builder /app/frontend/next.config.js ./
COPY --from=frontend-builder /app/frontend/public ./public
COPY --from=frontend-builder /app/shared /app/shared
RUN npm install --production
EXPOSE 3001
CMD ["npm", "start"]

