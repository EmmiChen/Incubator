# Dockerfile Generator

## Purpose
Generate optimized Dockerfiles for various application types with best practices built-in.

## Usage

### Step 1: Identify Application Type
Determine your application type:
- Node.js (JavaScript/TypeScript)
- Python
- Go
- Java
- .NET
- Static files
- Multi-language monorepo

### Step 2: Generate Dockerfile
```bash
# Generate based on detected technology
dockerfile-generator --language node --version 20-alpine

# Custom options
dockerfile-generator --language python --framework fastapi --multi-stage
```

### Step 3: Review and Customize
Review the generated Dockerfile and adjust:
- Base image version
- Environment variables
- Exposed ports
- Build arguments

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| language | string | auto | Programming language |
| framework | string | none | Web framework (optional) |
| version | string | latest | Language runtime version |
| multi-stage | boolean | true | Enable multi-stage builds |
| user | string | app | Non-root user name |

## Examples

### Node.js Application
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:20-alpine AS runtime
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Python FastAPI Application
```dockerfile
FROM python:3.11-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

FROM python:3.11-slim
WORKDIR /app
COPY --from=builder /usr/local/lib/python3.11/site-packages ./site-packages
COPY . .
USER python
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]
```

## Best Practices

1. **Use specific version tags** - Avoid `latest` for reproducibility
2. **Multi-stage builds** - Reduce final image size by 50-90%
3. **Layer caching** - Copy dependency files before source code
4. **Non-root user** - Run containers as non-privileged user
5. **.dockerignore** - Exclude build artifacts and sensitive files
6. **Health checks** - Add HEALTHCHECK for container orchestration
