# Stage 1: Build & Dependencies
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build step if applicable (e.g., TS compilation)
# RUN npm run build

# Stage 2: Production runtime
FROM node:18-alpine

WORKDIR /app

# Only copy necessary files from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/src ./src

# Expose production port
EXPOSE 5000

# Set environment
ENV NODE_ENV=production

# Start application
CMD ["node", "src/server.js"]
