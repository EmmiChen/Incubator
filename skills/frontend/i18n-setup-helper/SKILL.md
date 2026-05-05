# i18n Setup Helper - 国际化设置

完整的国际化解决方案，支持 React Intl、Vue I18n、react-i18next 等主流库，自动配置语言包、动态切换、复数处理、日期/货币格式化等国际化功能。

## 核心能力

- **多框架支持**：React、Vue、原生 JS
- **多语言库**：Intl API、i18next、react-intl、vue-i18n
- **自动检测**：浏览器语言自动识别
- **语言切换**：运行时动态切换
- **复数处理**：多语言复数规则
- **格式化**：日期、数字、货币格式化
- **懒加载**：语言包按需加载
- **SSR 支持**：服务端渲染兼容

## 使用方式

```
/i18n-setup-helper [选项]

选项：
  --framework    框架：react|vue|vanilla
  --library      i18n 库：intl|i18next|react-intl|vue-i18n
  --locales      语言列表（逗号分隔）
  --default-locale   默认语言
  --with-plural  启用复数处理
  --with-datetime  启用日期格式化
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| library | string | 是 | - | i18n 库 |
| locales | string[] | 否 | ['en', 'zh'] | 支持的语言 |
| defaultLocale | string | 否 | 'en' | 默认语言 |
| withPlural | boolean | 否 | true | 启用复数 |
| withDatetime | boolean | 否 | true | 启用日期格式化 |
| dir | string | 否 | ./i18n | 输出目录 |

## React i18next 示例

```typescript
// i18n/index.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import zh from './locales/zh.json';
import ja from './locales/ja.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      zh: { translation: zh },
      ja: { translation: ja },
    },
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
```

```json
// locales/en.json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "loading": "Loading..."
  },
  "welcome": {
    "title": "Welcome",
    "message": "Hello, {{name}}!"
  },
  "user": {
    "profile": "User Profile",
    "settings": "Settings",
    "count": "{{count}} user",
    "count_other": "{{count}} users"
  },
  "datetime": {
    "today": "Today",
    "yesterday": "Yesterday"
  }
}
```

```tsx
// 使用组件
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <h1>{t('welcome.title')}</h1>
      <p>{t('welcome.message', { name: 'John' })}</p>
      <p>{t('user.count', { count: 1 })}</p>
      <p>{t('user.count', { count: 5 })}</p>
      
      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('zh')}>中文</button>
    </div>
  );
}
```

## Vue I18n 示例

```typescript
// i18n/index.ts
import { createI18n } from 'vue-i18n';
import en from './locales/en.json';
import zh from './locales/zh.json';

export const i18n = createI18n({
  legacy: false, // 使用 Composition API 模式
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en, zh },
});
```

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();

const changeLanguage = (lang: string) => {
  locale.value = lang;
};
</script>

<template>
  <div>
    <h1>{{ t('welcome.title') }}</h1>
    <p>{{ t('user.count', { count: messageCount }) }}</p>
    
    <button @click="changeLanguage('en')">English</button>
    <button @click="changeLanguage('zh')">中文</button>
  </div>
</template>
```

## 复数处理

```typescript
// i18next 复数
const resources = {
  en: {
    translation: {
      item: '{{count}} item',
      item_plural: '{{count}} items',
      apple: 'no apples | one apple | {{count}} apples',
    }
  },
  zh: {
    translation: {
      item: '{{count}} 个项目',
      item_plural: '{{count}} 个项目',
      // 中文没有复数概念
      apple: '{{count}} 个苹果',
    }
  },
  ar: {
    translation: {
      // 阿拉伯语有6种复数形式
      item: 'لا عناصر | عنصر واحد | عنصران | {{count}} عناصر | {{count}} عنصر | {{count}} عنصر',
    }
  }
};

// 使用
t('item', { count: 0 });  // "no items"
t('item', { count: 1 });  // "1 item"
t('item', { count: 5 });  // "5 items"
```

## 日期/数字格式化

```typescript
// 格式化工具
const formatDate = (date: Date, locale: string = 'en') => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

const formatNumber = (num: number, locale: string = 'en') => {
  return new Intl.NumberFormat(locale).format(num);
};

const formatCurrency = (amount: number, currency: string, locale: string = 'en') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

const formatRelativeTime = (date: Date, locale: string = 'en') => {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  
  const intervals = [
    { unit: 'year', ms: 31536000000 },
    { unit: 'month', ms: 2592000000 },
    { unit: 'day', ms: 86400000 },
    { unit: 'hour', ms: 3600000 },
    { unit: 'minute', ms: 60000 },
  ];
  
  for (const { unit, ms } of intervals) {
    if (Math.abs(diff) >= ms) {
      return rtf.format(Math.round(diff / ms), unit as any);
    }
  }
  
  return rtf.format(Math.round(diff / 1000), 'second');
};

// 使用
formatDate(new Date(), 'en-US');      // "May 5, 2026"
formatDate(new Date(), 'zh-CN');      // "2026年5月5日"
formatCurrency(99.99, 'USD', 'en');   // "$99.99"
formatRelativeTime(new Date(Date.now() + 86400000), 'en'); // "in 1 day"
```

## 语言检测与切换

```typescript
// hooks/useLocale.ts
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

export function useLocale() {
  const { i18n } = useTranslation();
  
  const currentLocale = i18n.language;
  
  const changeLocale = useCallback((locale: string) => {
    i18n.changeLanguage(locale);
    localStorage.setItem('i18nextLng', locale);
    document.documentElement.lang = locale;
  }, [i18n]);
  
  const availableLocales = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  ];
  
  return { currentLocale, changeLocale, availableLocales };
}
```

## 懒加载语言包

```typescript
// 动态加载语言包
const loadLocale = async (locale: string) => {
  if (i18n.hasResourceBundle(locale, 'translation')) {
    return;
  }
  
  try {
    const resource = await import(`./locales/${locale}.json`);
    i18n.addResourceBundle(locale, 'translation', resource.default, true, true);
  } catch (error) {
    console.error(`Failed to load locale ${locale}:`, error);
  }
};

// 切换时懒加载
const changeLanguage = async (locale: string) => {
  await loadLocale(locale);
  await i18n.changeLanguage(locale);
};
```

## 目录结构

```
i18n/
├── index.ts              # 初始化
├── locales/
│   ├── en.json
│   ├── zh.json
│   └── ja.json
├── utils/
│   ├── formatDate.ts
│   ├── formatNumber.ts
│   └── pluralRules.ts
└── hooks/
    └── useLocale.ts
```

## SSR 支持 (Next.js)

```typescript
// next-i18next.config.js
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'ja'],
  },
};

// pages/_app.tsx
import { appWithTranslation } from 'next-i18next';
import nextI18NextConfig from '../next-i18next.config';

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default appWithTranslation(MyApp, nextI18NextConfig);
```
