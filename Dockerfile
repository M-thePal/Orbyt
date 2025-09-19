# ==============================
# BUILD STAGE — Compile TypeScript
# ==============================
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first (for better caching)
COPY package*.json ./

# Install all dependencies (including dev) for building
RUN npm ci --include=dev

# Copy entire source code
COPY . .

# Build TypeScript → output to ./dist
RUN npx tsc

# ==============================
# PRODUCTION STAGE — Run app
# ==============================
FROM node:20-alpine

# 👇 Install OpenSSL — REQUIRED for Prisma to work on Alpine
RUN apk add --no-cache openssl

WORKDIR /app

# Copy package.json and install ONLY production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy built files from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Generate Prisma Client (ensures it's compatible with current Node.js version)
RUN npx prisma generate

# Expose app port
EXPOSE 3003

# Start the app
CMD ["node", "dist/index.js"]