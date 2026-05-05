# Helm Chart Generator

## Purpose
Generate production-ready Helm charts for Kubernetes applications with templating and values management.

## Usage

### Step 1: Initialize Chart
```bash
helm-chart-generator --name myapp --namespace production

# With dependencies
helm-chart-generator --name myapp --dependencies postgresql,redis
```

### Step 2: Configure Values
Customize `values.yaml` for different environments:
```yaml
replicaCount: 3

image:
  repository: myregistry/myapp
  tag: "v1.0.0"
  pullPolicy: IfNotPresent

service:
  type: ClusterIP
  port: 80

ingress:
  enabled: true
  className: nginx
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt-prod
  hosts:
    - host: myapp.example.com
      paths:
        - path: /
          pathType: Prefix

resources:
  limits:
    cpu: 500m
    memory: 512Mi
  requests:
    cpu: 100m
    memory: 256Mi

autoscaling:
  enabled: true
  minReplicas: 3
  maxReplicas: 10
  targetCPUUtilizationPercentage: 70
```

### Step 3: Deploy with Helm
```bash
helm install myapp ./myapp-chart -n production
helm upgrade myapp ./myapp-chart -n production
```

## Chart Structure
```
myapp-chart/
├── Chart.yaml
├── values.yaml
├── values-production.yaml
├── values-staging.yaml
├── templates/
│   ├── deployment.yaml
│   ├── service.yaml
│   ├── ingress.yaml
│   ├── hpa.yaml
│   ├── _helpers.tpl
│   └── NOTES.txt
└── charts/
```

## Templates

### Deployment Template
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "myapp.fullname" . }}
  labels:
    {{- include "myapp.labels" . | nindent 4 }}
spec:
  replicas: {{ .Values.replicaCount }}
  selector:
    matchLabels:
      {{- include "myapp.selectorLabels" . | nindent 6 }}
  template:
    metadata:
      labels:
        {{- include "myapp.selectorLabels" . | nindent 8 }}
    spec:
      containers:
        - name: {{ .Chart.Name }}
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          imagePullPolicy: {{ .Values.image.pullPolicy }}
          ports:
            - name: http
              containerPort: {{ .Values.service.port }}
              protocol: TCP
          livenessProbe:
            {{- toYaml .Values.probes.liveness | nindent 12 }}
          readinessProbe:
            {{- toYaml .Values.probes.readiness | nindent 12 }}
```

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| name | string | required | Chart name |
| namespace | string | default | Target namespace |
| dependencies | string[] | [] | Chart dependencies |

## Best Practices

1. **Use helpers** - Define common templates in `_helpers.tpl`
2. **Validate templates** - Run `helm template` before install
3. **Test installations** - Use `helm test` for validation
4. **Version control** - Pin dependency versions
5. **Hooks** - Use hooks for database migrations
6. **NOTES.txt** - Provide post-install instructions
