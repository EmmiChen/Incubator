# Prometheus Setup

## Purpose
Configure Prometheus monitoring stack for metrics collection and alerting.

## Usage

### Step 1: Choose Setup Type
- **standalone** - Single Prometheus instance
- **federation** - Multi-cluster monitoring
- **agent** - Remote write only

### Step 2: Generate Configuration
```bash
prometheus-setup --type standalone --scrape-interval 15s

# With alerting
prometheus-setup --type standalone --alerts enabled --alert-manager url
```

## Configuration Examples

### prometheus.yml
```yaml
global:
  scrape_interval: 15s
  evaluation_interval: 15s
  external_labels:
    cluster: 'production'
    env: 'prod'

alerting:
  alertmanagers:
    - static_configs:
        - targets:
          - alertmanager:9093

rule_files:
  - /etc/prometheus/rules/*.yml

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'kubernetes-apiservers'
    kubernetes_sd_configs:
      - role: endpoints
    scheme: https
    tls_config:
      ca_file: /var/run/secrets/kubernetes.io/serviceaccount/ca.crt
    bearer_token_file: /var/run/secrets/kubernetes.io/serviceaccount/token

  - job_name: 'kubernetes-nodes'
    kubernetes_sd_configs:
      - role: node
    relabel_configs:
      - action: labelmap
        regex: __meta_kubernetes_node_label_(.+)

  - job_name: 'kubernetes-pods'
    kubernetes_sd_configs:
      - role: pod
    relabel_configs:
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
        action: keep
        regex: true

  - job_name: 'my-application'
    static_configs:
      - targets: ['myapp:8080']
    metrics_path: /metrics
    scrape_interval: 10s
```

### Alert Rules
```yaml
groups:
  - name: application
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m])) 
          / sum(rate(http_requests_total[5m])) > 0.05
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "High error rate detected"
          description: "Error rate is {{ $value | humanizePercentage }}"

      - alert: HighLatency
        expr: histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le)) > 1
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "High latency detected"
          description: "P95 latency is {{ $value }}s"

      - alert: InstanceDown
        expr: up == 0
        for: 1m
        labels:
          severity: critical
        annotations:
          summary: "Instance {{ $labels.instance }} is down"
```

## ServiceMonitor (Kubernetes)
```yaml
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: myapp-monitor
  labels:
    release: prometheus
spec:
  selector:
    matchLabels:
      app: myapp
  endpoints:
    - port: metrics
      interval: 15s
      path: /metrics
```

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| type | string | standalone | Setup type |
| scrape_interval | string | 15s | Scrape interval |
| alerts | boolean | false | Include alert rules |

## Best Practices

1. **ServiceMonitor** - Use ServiceMonitor for Kubernetes targets
2. **Recording rules** - Pre-compute expensive queries
3. **Alert thresholds** - Tune based on actual traffic
4. **Retention** - Configure appropriate retention period
5. **Remote write** - Back up metrics to object storage
6. ** Federation** - Aggregate metrics from multiple clusters
