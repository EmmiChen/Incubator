# GitLab CI Template

## Purpose
Generate GitLab CI/CD pipelines for automated testing, building, and deployment.

## Usage

### Step 1: Choose Pipeline Structure
- **Simple** - Single-stage pipeline
- **Advanced** - Multi-stage with approval gates
- **Mono-repo** - Multiple services in one repo

### Step 2: Generate CI Configuration
```bash
gitlab-ci-template --language node --stages build,test,deploy

# With Docker build
gitlab-ci-template --docker --registry gitlab.com/user/project
```

## Pipeline Examples

### Node.js Pipeline
```yaml
stages:
  - install
  - test
  - build
  - deploy

variables:
  NODE_VERSION: "20"
  NPM_CONFIG_CACHE: ${CI_PROJECT_DIR}/.npm

cache:
  key: ${CI_COMMIT_REF_SLUG}
  paths:
    - .npm

install_dependencies:
  stage: install
  image: node:${NODE_VERSION}-alpine
  script:
    - npm ci
  artifacts:
    paths:
      - node_modules/

unit_tests:
  stage: test
  image: node:${NODE_VERSION}-alpine
  script:
    - npm test
  coverage: '/All files[^|]*\|[^|]*\s+([\d\.]+)/'
  artifacts:
    reports:
      junit: junit.xml
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml

docker_build:
  stage: build
  image: docker:24-dind
  services:
    - docker:24-dind
  script:
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
  only:
    - main

deploy_production:
  stage: deploy
  script:
    - kubectl set image deployment/app app=$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
    - kubectl rollout status deployment/app
  environment:
    name: production
  when: manual
  only:
    - main
```

### Python Pipeline with Dagger
```yaml
stages:
  - lint
  - test
  - build
  - deploy

pep8_check:
  stage: lint
  image: python:3.11-slim
  script:
    - pip install flake8
    - flake8 . --count --select=E9,F63,F7,F82 --show-source --statistics

pytest:
  stage: test
  image: python:3.11-slim
  before_script:
    - pip install -r requirements-dev.txt
  script:
    - pytest tests/ --junitxml=report.xml
  coverage: '/TOTAL.*\s+(\d+%)$/'
  artifacts:
    reports:
      junit: report.xml

deploy_staging:
  stage: deploy
  environment:
    name: staging
  script:
    - pip install -r requirements.txt
    - python deploy.py staging
  only:
    - develop
```

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| language | string | auto | Programming language |
| stages | string[] | [build,test,deploy] | Pipeline stages |
| docker | boolean | false | Include Docker build |
| registry | string | auto | Container registry |

## Best Practices

1. **Use Docker executor** - Consistent environment across runners
2. **Cache dependencies** - Speed up pipeline execution
3. **Artifacts** - Share build artifacts between stages
4. **Dependencies keyword** - Control job execution order
5. **Rules** - Control when jobs run (not just `only/except`)
6. **Include templates** - Reuse common configurations
