# Tailwind CSS 指南 (Tailwind Guidelines)

## 用途说明
Tailwind CSS 专业使用指南，涵盖原子化 CSS 最佳实践、响应式设计模式、自定义主题配置和高级技巧。

## 核心能力

### 1. 基础配置
```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  darkMode: 'class', // 或 'media'
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        display: ['Cabinet Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
```

### 2. @layer 和 @apply 的使用
```css
/* @layer 指令 — 控制样式优先级 */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  h1 {
    @apply text-4xl font-bold text-gray-900 dark:text-white;
  }
  h2 {
    @apply text-2xl font-semibold text-gray-800 dark:text-gray-100;
  }
  body {
    @apply bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 antialiased;
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center px-6 py-3 
      bg-brand-500 text-white font-medium rounded-lg
      hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2
      transition-colors duration-200
      disabled:opacity-50 disabled:cursor-not-allowed;
  }
  
  .card {
    @apply bg-white dark:bg-gray-800 rounded-xl shadow-sm 
      border border-gray-200 dark:border-gray-700 p-6;
  }
}
```

### 3. 响应式设计模式
```tsx
// ✅ 响应式布局
function ResponsiveCardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 lg:p-8">
      {items.map(item => (
        <div key={item.id} className="card hover:shadow-lg transition-shadow">
          <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded-lg" />
          <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

// ✅ 响应式导航
function ResponsiveNav() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Logo className="h-8 w-8" />
          </div>
          
          {/* 桌面导航 */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <NavLink href="/">首页</NavLink>
            <NavLink href="/products">产品</NavLink>
            <NavLink href="/about">关于</NavLink>
          </div>
          
          {/* 移动端汉堡按钮 */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      
      {/* 移动端菜单 */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700">
          <MobileNavLinks />
        </div>
      )}
    </nav>
  );
}
```

### 4. 深色模式
```tsx
// ✅ 深色模式开关
function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  
  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 
        hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
    >
      {theme === 'light' ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
```

## 使用方法
```
使用 tailwind-guidelines 技能，为我创建一个响应式的导航栏。
请用 Tailwind CSS 帮我设计一个产品卡片网格。
帮我配置深色模式支持的 Tailwind 主题。
```

## 最佳实践
1. **优先使用 Tailwind 默认类**：减少自定义 CSS
2. **@apply 用于组件复用**：提取重复的模式为组件类
3. **移动优先**：先用 `sm:`、`md:` 断点增强
4. **类名排序**：定位 → 盒模型 → 排版 → 视觉 → 交互（遵循 Tailwind 官方排序）
5. **避免内联样式**：Tailwind 的 utility 优先于 `style={}`
6. **JIT 模式**：无需担心文件大小，tree-shaking 自动优化
