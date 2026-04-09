FROM node:22-bookworm-slim AS builder

WORKDIR /app

COPY package.json package-lock.json ./
# STANDAR INDUSTRI: Gunakan 'npm ci' untuk build produksi yang konsisten dan cepat
RUN npm ci

COPY . .

ARG VITE_API_URL=
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build

FROM node:22-bookworm-slim

WORKDIR /app

ENV NODE_ENV=production
ENV NITRO_HOST=0.0.0.0
ENV NITRO_PORT=3000
ENV PORT=3000

# Copy hasil build dari stage builder
COPY --from=builder /app/.output ./.output

# STANDAR INDUSTRI (SECURITY): Ubah kepemilikan file ke user 'node'
RUN chown -R node:node /app/.output

# Gunakan user non-root bawaan image Node.js
USER node

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]