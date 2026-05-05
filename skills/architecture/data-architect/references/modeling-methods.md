# 数据建模方法

## 维度建模 (Kimball)

### 事实表设计

```sql
-- 交易事实表
CREATE TABLE fact_sales (
    id BIGINT PRIMARY KEY,
    date_key INT NOT NULL,
    product_key INT NOT NULL,
    customer_key INT NOT NULL,
    store_key INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(10, 2) DEFAULT 0,
    total_amount DECIMAL(12, 2) NOT NULL,
    
    FOREIGN KEY (date_key) REFERENCES dim_date(date_key),
    FOREIGN KEY (product_key) REFERENCES dim_product(product_key),
    FOREIGN KEY (customer_key) REFERENCES dim_customer(customer_key),
    FOREIGN KEY (store_key) REFERENCES dim_store(store_key)
);

-- 索引策略
CREATE INDEX idx_fact_sales_date ON fact_sales(date_key);
CREATE INDEX idx_fact_sales_product ON fact_sales(product_key);
CREATE INDEX idx_fact_sales_customer ON fact_sales(customer_key);
```

### 维度表设计

```sql
-- 缓慢变化维 (SCD Type 2)
CREATE TABLE dim_product (
    product_key INT PRIMARY KEY,
    product_id INT NOT NULL,
    product_name VARCHAR(200),
    category VARCHAR(100),
    brand VARCHAR(100),
    effective_date DATE,
    expiry_date DATE,
    is_current BOOLEAN,
    
    UNIQUE(product_id, effective_date)
);
```

## 数据仓库分层

```
┌─────────────────┐
│   ODS 层         │  (原始数据)
├─────────────────┤
│   DWD 层         │  (明细宽表)
├─────────────────┤
│   DWS 层         │  (轻度汇总)
├─────────────────┤
│   ADS 层         │  (应用层)
└─────────────────┘
```

## 主题域划分

| 主题域 | 包含主题 | 核心实体 |
|--------|----------|----------|
| 客户 | 客户、会员 | 客户表、会员表 |
| 商品 | 商品、SKU | 商品表、SKU表 |
| 交易 | 订单、支付 | 订单表、支付表 |
| 库存 | 仓储、物流 | 库存表、物流表 |
