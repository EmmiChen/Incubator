# Performance Analyzer - 性能分析器

全面的前端性能分析工具，提供性能指标采集、Core Web Vitals 监控、Lighthouse 集成、性能报告生成、React Profiler 等功能，帮助识别和解决性能瓶颈。

## 核心能力

- **Core Web Vitals**：LCP、FID、CLS、FCP、TTFB
- **性能指标采集**：Navigation Timing、Resource Timing
- **Lighthouse 集成**：自动化性能审计
- **React Profiler**：组件渲染性能分析
- **内存分析**：内存泄漏检测
- **网络分析**：请求监控、带宽分析
- **报告生成**：可视化性能报告

## 使用方式

```
/performance-analyzer [选项]

选项：
  --framework    框架：react|vue|vanilla
  --metrics      采集指标类型
  --with-report  生成性能报告
  --with-alert   启用阈值告警
  --output       输出格式：json|html|md
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| metrics | string[] | 否 | ['lcp', 'fid', 'cls'] | 监控指标 |
| withReport | boolean | 否 | true | 生成报告 |
| withAlert | boolean | 否 | true | 启用告警 |
| output | string | 否 | html | 输出格式 |
| threshold | ThresholdConfig | 否 | {} | 指标阈值 |
| dir | string | 否 | ./performance | 输出目录 |

## Core Web Vitals 采集

```typescript
// analytics/webVitals.ts
import { onLCP, onFID, onCLS, onFCP, onTTFB, onINP } from 'web-vitals';

interface VitalMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
}

const reportVital = (metric: VitalMetric) => {
  // 发送到分析服务
  console.log(`[${metric.name}]:`, metric.value, metric.rating);
  
  // 上报到监控平台
  analytics.track('web_vital', {
    name: metric.name,
    value: metric.value,
    rating: metric.rating,
    page: window.location.pathname,
  });
};

// 采集 Core Web Vitals
function initWebVitals() {
  onLCP(reportVital);
  onFID(reportVital);
  onCLS(reportVital);
  onFCP(reportVital);
  onTTFB(reportVital);
  onINP(reportVital);
}

// 阈值配置
const THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 },      // 毫秒
  FID: { good: 100, poor: 300 },         // 毫秒
  CLS: { good: 0.1, poor: 0.25 },        // 无单位
  FCP: { good: 1800, poor: 3000 },       // 毫秒
  TTFB: { good: 800, poor: 1800 },       // 毫秒
};

function getRating(name: string, value: number): 'good' | 'needs-improvement' | 'poor' {
  const threshold = THRESHOLDS[name as keyof typeof THRESHOLDS];
  if (!threshold) return 'needs-improvement';
  if (value <= threshold.good) return 'good';
  if (value <= threshold.poor) return 'needs-improvement';
  return 'poor';
}
```

## React Profiler 集成

```tsx
// components/PerformanceProfiler.tsx
import { Profiler, ProfilerProps } from 'react';

interface RenderMetric {
  id: string;
  phase: 'mount' | 'update';
  actualDuration: number;
  baseDuration: number;
  startTime: number;
  commitTime: number;
}

export function PerformanceProfiler({ id, children }: { id: string; children: React.ReactNode }) {
  const onRender: ProfilerProps['onRender'] = (
    profilerId,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime
  ) => {
    const metric: RenderMetric = {
      id: profilerId,
      phase,
      actualDuration,
      baseDuration,
      startTime,
      commitTime,
    };

    // 记录慢渲染
    if (actualDuration > 16.67) { // 超过 60fps 帧时间
      console.warn(`[Performance] Slow render detected:`, metric);
      analytics.track('slow_render', metric);
    }

    // 上报数据
    if (process.env.NODE_ENV === 'production') {
      reportMetric(metric);
    }
  };

  return (
    <Profiler id={id} onRender={onRender}>
      {children}
    </Profiler>
  );
}

// 使用
function App() {
  return (
    <PerformanceProfiler id="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </PerformanceProfiler>
  );
}
```

## 性能 Hook

```typescript
// hooks/usePerformanceMonitor.ts
import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  memory?: {
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
  };
  navigation?: PerformanceNavigationTiming;
  resources?: PerformanceResourceTiming[];
}

export function usePerformanceMonitor(onReport?: (metrics: PerformanceMetrics) => void) {
  const reportInterval = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!onReport) return;

    const collectMetrics = (): PerformanceMetrics => {
      const memory = (performance as any).memory;
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];

      return { memory, navigation, resources };
    };

    // 页面加载时采集
    const handleLoad = () => {
      onReport(collectMetrics());
    };

    // 定期采集
    reportInterval.current = setInterval(() => {
      onReport(collectMetrics());
    }, 30000); // 30秒

    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      if (reportInterval.current) {
        clearInterval(reportInterval.current);
      }
    };
  }, [onReport]);
}

// 使用内存监控
export function useMemoryMonitor(threshold = 0.8) {
  const [memoryUsage, setMemoryUsage] = useState<number | null>(null);
  const [isLeaking, setIsLeaking] = useState(false);

  useEffect(() => {
    const checkMemory = () => {
      const memory = (performance as any).memory;
      if (memory) {
        const usage = memory.usedJSHeapSize / memory.jsHeapSizeLimit;
        setMemoryUsage(usage);
        setIsLeaking(usage > threshold);
      }
    };

    checkMemory();
    const interval = setInterval(checkMemory, 5000);
    return () => clearInterval(interval);
  }, [threshold]);

  return { memoryUsage, isLeaking };
}
```

## Lighthouse 集成

```typescript
// scripts/runLighthouse.ts
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

async function runLighthouse(url: string, options: lighthouse.ExtendedOptions) {
  const chrome = await launch({ chromeFlags: ['--headless'] });
  
  const result = await lighthouse(url, {
    ...options,
    port: chrome.port,
  });

  await chrome.kill();

  return {
    performance: result.lhr.categories.performance?.score ?? 0,
    accessibility: result.lhr.categories.accessibility?.score ?? 0,
    bestPractices: result.lhr.categories['best-practices']?.score ?? 0,
    seo: result.lhr.categories.seo?.score ?? 0,
    pwa: result.lhr.categories.pwa?.score ?? 0,
    metrics: {
      FCP: result.lhr.audits['first-contentful-paint']?.numericValue,
      LCP: result.lhr.audits['largest-contentful-paint']?.numericValue,
      TBT: result.lhr.audits['total-blocking-time']?.numericValue,
      CLS: result.lhr.audits['cumulative-layout-shift']?.numericValue,
      TTFB: result.lhr.audits['server-response-time']?.numericValue,
    },
  };
}

// 使用
const report = await runLighthouse('https://example.com', {
  output: 'html',
  onlyCategories: ['performance'],
  throttling: { mobile3G: true },
});

console.log('Performance Score:', report.performance);
console.log('LCP:', report.metrics.LCP);
```

## 性能报告组件

```tsx
// components/PerformanceReport.tsx
interface MetricCardProps {
  name: string;
  value: number;
  unit: string;
  rating: 'good' | 'needs-improvement' | 'poor';
}

function MetricCard({ name, value, unit, rating }: MetricCardProps) {
  const colorMap = {
    good: 'green',
    'needs-improvement': 'yellow',
    poor: 'red',
  };

  return (
    <div className={`metric-card ${colorMap[rating]}`}>
      <div className="metric-name">{name}</div>
      <div className="metric-value">
        {value.toFixed(0)} <span className="metric-unit">{unit}</span>
      </div>
      <div className="metric-badge">{rating}</div>
    </div>
  );
}

function PerformanceDashboard({ metrics }) {
  return (
    <div className="performance-dashboard">
      <h2>Core Web Vitals</h2>
      <div className="metrics-grid">
        <MetricCard name="LCP" value={metrics.LCP} unit="ms" rating={metrics.lcpRating} />
        <MetricCard name="FID" value={metrics.FID} unit="ms" rating={metrics.fidRating} />
        <MetricCard name="CLS" value={metrics.CLS} unit="" rating={metrics.clsRating} />
        <MetricCard name="FCP" value={metrics.FCP} unit="ms" rating={metrics.fcpRating} />
      </div>
    </div>
  );
}
```

## Network Request 监控

```typescript
// utils/networkMonitor.ts
class NetworkMonitor {
  private requests: Map<string, PerformanceResourceTiming> = new Map();
  private listeners: ((report: NetworkReport) => void)[] = [];

  start() {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const resource = entry as PerformanceResourceTiming;
        this.requests.set(resource.name, resource);
      }
    });

    observer.observe({ entryTypes: ['resource'] });
  }

  getReport(): NetworkReport {
    const entries = Array.from(this.requests.values());
    
    return {
      totalRequests: entries.length,
      totalSize: entries.reduce((sum, e) => sum + e.transferSize, 0),
      totalDuration: entries.reduce((max, e) => Math.max(max, e.duration), 0),
      avgResponseTime: entries.reduce((sum, e) => sum + e.responseStart, 0) / entries.length,
      slowRequests: entries.filter(e => e.duration > 1000),
    };
  }

  onReport(callback: (report: NetworkReport) => void) {
    this.listeners.push(callback);
  }
}
```

## 目录结构

```
performance/
├── analytics/
│   ├── webVitals.ts
│   └── metrics.ts
├── hooks/
│   ├── usePerformanceMonitor.ts
│   └── useMemoryMonitor.ts
├── components/
│   ├── PerformanceProfiler.tsx
│   └── PerformanceDashboard.tsx
├── reports/
│   └── template.html
└── utils/
    ├── networkMonitor.ts
    └── lighthouse.ts
```
