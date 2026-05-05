# Kubernetes Deployment

## Purpose
Generate Kubernetes manifests for deploying applications to K8s clusters.

## Usage

### Step 1: Choose Deployment Type
- **stateless** - Standard web/API deployments
- **stateful** - Databases, message queues
- **daemonset** - Cluster-wide agents
- **cronjob** - Scheduled tasks

### Step 2: Generate Manifests
```bash
kubernetes-deployment --type stateless --name api --replicas 3

# With persistent storage
kubernetes-deployment --type stateful --name postgres --storage 10Gi
```

## Manifest Examples

### Stateless Deployment
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-deployment
  labels:
    app: api
    version: v1
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: api
        version: v1
    spec:
      containers:
        - name: api
          image: myregistry/api:v1.0.0
          ports:
            - containerPort: 8080
              name: http
          resources:
            requests:
              memory: "256Mi"
              cpu: "100m"
            limits:
              memory: "512Mi"
              cpu: "500m"
          livenessProbe:
            httpGet:
              path: /health
              port: 8080
            initialDelaySeconds: 10
            periodSeconds: 15
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 10
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: api-secrets
                  key: database-url
```

### Service
```yaml
apiVersion: v1
kind: Service
metadata:
  name: api-service
spec:
  type: ClusterIP
  selector:
    app: api
  ports:
    - port: 80
      targetPort: 8080
      name: http
---
apiVersion: v1
kind: Service
metadata:
  name: api-service-lb
spec:
  type: LoadBalancer
  selector:
    app: api
  ports:
    - port: 80
      targetPort: 8080
```

### Horizontal Pod Autoscaler
```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-deployment
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| type | string | stateless | Deployment type |
| name | string | required | Application name |
| replicas | number | 3 | Number of replicas |
| port | number | 8080 | Container port |
| storage | string | none | Persistent storage size |

## Best Practices

1. **Resource limits** - Always set CPU/memory limits
2. **Health checks** - Configure liveness and readiness probes
3. **Rolling updates** - Use rolling update strategy
4. **Labels** - Use consistent labeling scheme
5. **Secrets** - Store sensitive data in Secrets
6. **HPA** - Configure autoscaling for production
