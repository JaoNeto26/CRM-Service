FROM node:22-alpine

RUN apk add --no-cache curl openssl

WORKDIR /workspace

COPY package.json package-lock.json ./
COPY crm-system/backend/package.json ./crm-system/backend/package.json
COPY crm-system/frontend/package.json ./crm-system/frontend/package.json

RUN npm ci --workspace=backend

COPY crm-system/backend/prisma ./crm-system/backend/prisma

WORKDIR /workspace/crm-system/backend

RUN npx prisma generate

COPY crm-system/backend ./crm-system/backend

EXPOSE 3001

CMD ["sh", "-c", "npx prisma db push --accept-data-loss && npm run dev"]
