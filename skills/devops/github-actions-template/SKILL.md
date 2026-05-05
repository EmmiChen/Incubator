# GitHub Actions Template

## Purpose
Generate CI/CD pipelines using GitHub Actions for automated testing, building, and deployment.

## Usage

### Step 1: Choose Workflow Type
- **CI** - Continuous Integration
- **CD** - Continuous Deployment
- **Scheduled** - Cron-based jobs
- **Multi-branch** - Branch-specific workflows

### Step 2: Generate Workflow
```bash
github-actions-template --type ci --language node --test-framework jest

# CD with deployment
github-actions-template --type cd --language python --deploy-to aws
```

## Workflow Examples

### Node.js CI Pipeline
```yaml
name: Node.js CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          push: ${{ github.event_name != 'pull_request' }}
          tags: ${{ github.repository }}:${{ github.sha }}
```

### Python CD Pipeline
```yaml
name: Python CD

on:
  push:
    branches: [main]
    tags: ['v*']

jobs:
  deploy:
    runs-on: ubuntu-latest
    if: startsWith(github.ref, 'refs/tags/')
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'
      
      - name: Deploy to production
        env:
          DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}
        run: |
          pip install -r requirements.txt
          ./deploy.sh production
```

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| type | string | ci | Workflow type |
| language | string | auto | Programming language |
| test_framework | string | none | Testing framework |
| deploy_target | string | none | Deployment target |

## Best Practices

1. **Use latest actions** - Keep actions up to date
2. **Cache dependencies** - Reduce workflow execution time
3. **Fail fast** - Run tests before build steps
4. **Secrets management** - Store sensitive data in secrets
5. **Concurrency limits** - Prevent duplicate runs
6. **Timeout settings** - Prevent stuck jobs
