# Docker Compose Setup

## Purpose
Generate Docker Compose configurations for local development, staging, and production environments.

## Usage

### Step 1: Define Services
List all services needed:
- Application services (web, api, worker)
- Database services (postgres, mysql, redis)
- Supporting services (nginx, traefik)

### Step 2: Generate Compose File
```bash
docker-compose-setup --services web,postgres,redis --environment dev

# Production setup
docker-compose-setup --services api,worker,postgres,redis,nginx --environment prod
```

### Step 3: Configure Networking
- Define custom networks for service isolation
- Configure port mappings
- Set up volume mounts

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| services | string[] | required | List of services |
| environment | string | dev | Environment (dev/staging/prod) |
| with_traefik | boolean | false | Enable Traefik reverse proxy |
| with_monitoring | boolean | false | Include Prometheus/Grafana |

## Examples

### Development Environment
```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgres://postgres:postgres@db:5432/app
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - db
      - redis

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
```

## Best Practices

1. **Use version keys** - Pin image versions for reproducibility
2. **Health checks** - Add healthcheck for dependent services
3. **Resource limits** - Set memory/CPU limits in production
4. **Secrets management** - Use docker secrets for sensitive data
5. **Logging** - Configure centralized logging driver
6. **Networks** - Use custom networks for service isolation
