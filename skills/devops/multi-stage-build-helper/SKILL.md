# Multi-Stage Build Helper

## Purpose
Create optimized multi-stage Docker builds to minimize image size and improve security.

## Usage

### Step 1: Identify Build Stages
Typical stages:
- **builder** - Dependencies installation and compilation
- **deps** - Runtime dependencies only
- **runtime** - Final minimal runtime image

### Step 2: Generate Multi-Stage Dockerfile
```bash
multi-stage-build-helper --type node --output minimal

# Custom stages
multi-stage-build-helper --stages builder,tester,runtime
```

### Step 3: Optimize Build Context
Add patterns to `.dockerignore`:
```
.git
node_modules
*.log
.env*
dist
```

## Stage Patterns

### Node.js
```dockerfile
# Stage 1: Dependencies
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Stage 2: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 3: Runtime
FROM node:20-alpine AS runtime
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
USER node
CMD ["node", "dist/index.js"]
```

### Go Application
```dockerfile
# Build stage
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o main .

# Runtime stage
FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/main .
CMD ["./main"]
```

## Size Comparison

| Type | Single Stage | Multi-Stage | Reduction |
|------|--------------|-------------|-----------|
| Node.js | 1.2 GB | 150 MB | 87% |
| Go | 800 MB | 15 MB | 98% |
| Python | 1.1 GB | 120 MB | 89% |

## Best Practices

1. **Copy only necessary files** - Use specific COPY commands
2. **Combine RUN commands** - Minimize layers
3. **Use specific base images** - alpine over full OS
4. **Build cache optimization** - Order operations by change frequency
5. **Final stage only** - Production image should contain runtime only
