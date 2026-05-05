# 响应优化规则

## 响应模式选择规则

### 任务复杂度评估

```python
def assess_complexity(task):
    factors = {
        'file_count': len(task.files),
        'step_count': len(task.steps),
        'code_lines': task.code_lines,
        'tool_calls': task.estimated_tools
    }
    
    score = 0
    if factors['file_count'] > 5: score += 2
    if factors['step_count'] > 3: score += 2
    if factors['code_lines'] > 500: score += 2
    if factors['tool_calls'] > 5: score += 1
    
    if score >= 5: return 'full'
    if score >= 2: return 'lean'
    return 'fast'
```

### 工具调用优化规则

#### 并行化条件
- 文件读取操作可并行（最多 5 个）
- 独立文件写入可并行（最多 3 个）
- 搜索操作可并行（最多 3 个）
- 相关联的操作必须串行

#### 合并条件
- 相同文件的多个读取 → 一次读取
- 相同目录的多个搜索 → 合并搜索
- 相邻的相同操作 → 合并执行

### Token 优化规则

#### 压缩策略
1. **代码块压缩**：移除空行和注释（可选）
2. **重复检测**：跳过已加载的内容
3. **增量更新**：只传递变更部分
4. **摘要替代**：用摘要替代完整输出

#### 保留策略
- 函数签名和关键注释必须保留
- 错误信息必须完整
- 用户可见输出必须完整
