#!/usr/bin/env node

/**
 * Project Analyzer - 项目分析器
 * 快速分析和理解软件项目代码库
 */

const fs = require('fs');
const path = require('path');

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

// 技术栈检测规则
const DETECTION_RULES = {
  frameworks: {
    react: {
      files: ['package.json'],
      keywords: ['"react":', '"react-dom":', '"next":'],
      weight: 10
    },
    vue: {
      files: ['package.json', '*.vue'],
      keywords: ['"vue":', '"@vitejs/plugin-vue"'],
      weight: 10
    },
    angular: {
      files: ['package.json', 'angular.json'],
      keywords: ['"@angular/core":', '"@angular/cli":'],
      weight: 10
    },
    svelte: {
      files: ['package.json', '*.svelte'],
      keywords: ['"svelte":'],
      weight: 8
    }
  },
  buildTools: {
    vite: {
      files: ['package.json', 'vite.config.*'],
      keywords: ['"vite":', '"@vitejs/plugin-react"'],
      weight: 10
    },
    webpack: {
      files: ['package.json', 'webpack.config.*'],
      keywords: ['"webpack":', '"webpack-cli":'],
      weight: 8
    },
    parcel: {
      files: ['package.json', '.parcelrc'],
      keywords: ['"parcel":'],
      weight: 6
    },
    esbuild: {
      files: ['package.json'],
      keywords: ['"esbuild":'],
      weight: 5
    }
  },
  cssFrameworks: {
    tailwind: {
      files: ['package.json', 'tailwind.config.*'],
      keywords: ['"tailwindcss":', '"@tailwindcss/vite"'],
      weight: 10
    },
    antd: {
      files: ['package.json'],
      keywords: ['"antd":'],
      weight: 8
    },
    mui: {
      files: ['package.json'],
      keywords: ['"@mui/', '"@emotion/'],
      weight: 8
    },
    bootstrap: {
      files: ['package.json'],
      keywords: ['"bootstrap":'],
      weight: 6
    },
    sass: {
      files: ['package.json'],
      keywords: ['"sass":', '"node-sass":', '"dart-sass":'],
      weight: 5
    }
  },
  stateManagement: {
    zustand: {
      files: ['package.json'],
      keywords: ['"zustand":'],
      weight: 8
    },
    redux: {
      files: ['package.json'],
      keywords: ['"redux":', '"@reduxjs/toolkit":', '"react-redux":'],
      weight: 8
    },
    pinia: {
      files: ['package.json'],
      keywords: ['"pinia":'],
      weight: 8
    },
    vuex: {
      files: ['package.json'],
      keywords: ['"vuex":'],
      weight: 7
    }
  },
  backend: {
    express: {
      files: ['package.json'],
      keywords: ['"express":'],
      weight: 8
    },
    koa: {
      files: ['package.json'],
      keywords: ['"koa":', '"koa-router":'],
      weight: 7
    },
    nestjs: {
      files: ['package.json'],
      keywords: ['"@nestjs/core":'],
      weight: 9
    },
    fastify: {
      files: ['package.json'],
      keywords: ['"fastify":'],
      weight: 7
    }
  },
  testing: {
    jest: {
      files: ['package.json'],
      keywords: ['"jest":', '"@types/jest":'],
      weight: 8
    },
    vitest: {
      files: ['package.json'],
      keywords: ['"vitest":'],
      weight: 8
    },
    mocha: {
      files: ['package.json'],
      keywords: ['"mocha":'],
      weight: 6
    },
    cypress: {
      files: ['package.json'],
      keywords: ['"cypress":'],
      weight: 7
    }
  },
  devTools: {
    eslint: {
      files: ['package.json', '.eslintrc*', 'eslint.config.*'],
      keywords: ['"eslint":'],
      weight: 8
    },
    prettier: {
      files: ['package.json', '.prettierrc*', 'prettier.config.*'],
      keywords: ['"prettier":'],
      weight: 7
    },
    husky: {
      files: ['package.json'],
      keywords: ['"husky":'],
      weight: 7
    },
    typescript: {
      files: ['package.json', 'tsconfig.json'],
      keywords: ['"typescript":', '"@types/'],
      weight: 9
    }
  }
};

// 目录结构识别
const DIRECTORY_PATTERNS = {
  'src/': '源代码目录',
  'components/': '组件目录',
  'pages/': '页面目录',
  'routes/': '路由目录',
  'views/': '视图目录',
  'components/': 'UI组件',
  'hooks/': '自定义Hooks',
  'stores/': '状态管理',
  'utils/': '工具函数',
  'lib/': '库文件',
  'services/': '服务层',
  'api/': 'API接口',
  'config/': '配置文件',
  'types/': '类型定义',
  'assets/': '静态资源',
  'public/': '公共资源',
  'tests/': '测试目录',
  '__tests__/': '测试文件',
  'docs/': '文档',
  'dist/': '构建输出',
  'build/': '构建输出',
  'node_modules/': '依赖包'
};

// 文件统计
const FILE_EXTENSIONS = {
  '.ts': 'TypeScript',
  '.tsx': 'React TSX',
  '.js': 'JavaScript',
  '.jsx': 'React JSX',
  '.vue': 'Vue SFC',
  '.py': 'Python',
  '.java': 'Java',
  '.go': 'Go',
  '.rs': 'Rust',
  '.rb': 'Ruby',
  '.php': 'PHP',
  '.cs': 'C#',
  '.css': 'CSS',
  '.scss': 'SCSS',
  '.less': 'LESS',
  '.json': 'JSON配置',
  '.yaml': 'YAML配置',
  '.yml': 'YAML配置',
  '.md': 'Markdown',
  '.html': 'HTML',
};

class ProjectAnalyzer {
  constructor(projectPath) {
    this.projectPath = path.resolve(projectPath);
    this.results = {
      projectInfo: {},
      techStack: {},
      directoryStructure: [],
      fileStats: {},
      devTools: [],
      architecture: [],
      warnings: []
    };
  }

  log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
  }

  async analyze() {
    this.log('\n🔍 开始分析项目...\n', 'cyan');

    // 检查项目是否存在
    if (!fs.existsSync(this.projectPath)) {
      console.error(`❌ 项目路径不存在: ${this.projectPath}`);
      process.exit(1);
    }

    // 1. 获取项目基本信息
    await this.collectBasicInfo();

    // 2. 统计文件
    await this.countFiles();

    // 3. 检测技术栈
    await this.detectTechStack();

    // 4. 分析目录结构
    await this.analyzeDirectories();

    // 5. 检测开发工具
    await this.detectDevTools();

    // 6. 识别架构模式
    await this.recognizeArchitecture();

    // 7. 输出报告
    this.generateReport();
  }

  async collectBasicInfo() {
    const packageJsonPath = path.join(this.projectPath, 'package.json');
    const readmePath = path.join(this.projectPath, 'README.md');

    this.results.projectInfo = {
      path: this.projectPath,
      name: path.basename(this.projectPath),
      hasPackageJson: fs.existsSync(packageJsonPath),
      hasReadme: fs.existsSync(readmePath)
    };

    if (fs.existsSync(packageJsonPath)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
        this.results.projectInfo.description = pkg.description || '无描述';
        this.results.projectInfo.version = pkg.version || '未知';
        this.results.projectInfo.author = pkg.author || '未知';
        this.results.projectInfo.engines = pkg.engines;
        this.results.projectInfo.packageJson = pkg;
      } catch (e) {
        this.results.warnings.push('package.json 解析失败');
      }
    }
  }

  async countFiles() {
    const stats = {};
    let totalFiles = 0;

    const countDir = (dir) => {
      if (!fs.existsSync(dir)) return;
      
      try {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        
        for (const item of items) {
          const fullPath = path.join(dir, item.name);
          
          if (item.name === 'node_modules' || item.name === '.git') continue;
          
          if (item.isDirectory()) {
            countDir(fullPath);
          } else {
            totalFiles++;
            const ext = path.extname(item.name).toLowerCase();
            const category = FILE_EXTENSIONS[ext] || '其他';
            stats[category] = (stats[category] || 0) + 1;
          }
        }
      } catch (e) {
        // 忽略权限错误
      }
    };

    countDir(this.projectPath);
    this.results.fileStats = { ...stats, total: totalFiles };
  }

  async detectTechStack() {
    const pkg = this.results.projectInfo.packageJson;
    if (!pkg) return;

    const deps = {
      ...pkg.dependencies,
      ...pkg.devDependencies
    };

    // 检测框架
    const detectedFrameworks = [];
    if (deps.react) detectedFrameworks.push({ name: 'React', version: deps.react });
    if (deps.vue) detectedFrameworks.push({ name: 'Vue', version: deps.vue });
    if (deps.angular) detectedFrameworks.push({ name: 'Angular', version: deps.angular });
    if (deps.svelte) detectedFrameworks.push({ name: 'Svelte', version: deps.svelte });
    this.results.techStack.frameworks = detectedFrameworks;

    // 检测后端
    const detectedBackends = [];
    if (deps.express) detectedBackends.push({ name: 'Express', version: deps.express });
    if (deps.koa) detectedBackends.push({ name: 'Koa', version: deps.koa });
    if (deps['@nestjs/core']) detectedBackends.push({ name: 'NestJS', version: deps['@nestjs/core'] });
    if (deps.fastify) detectedBackends.push({ name: 'Fastify', version: deps.fastify });
    if (deps.next) detectedBackends.push({ name: 'Next.js', version: deps.next });
    this.results.techStack.backends = detectedBackends;

    // 检测构建工具
    const detectedBuilders = [];
    if (deps.vite) detectedBuilders.push({ name: 'Vite', version: deps.vite });
    if (deps.webpack) detectedBuilders.push({ name: 'Webpack', version: deps.webpack });
    if (deps.parcel) detectedBuilders.push({ name: 'Parcel', version: deps.parcel });
    if (deps.esbuild) detectedBuilders.push({ name: 'esbuild', version: deps.esbuild });
    this.results.techStack.builders = detectedBuilders;

    // 检测 CSS 框架
    const detectedCSS = [];
    if (deps.tailwindcss) detectedCSS.push({ name: 'Tailwind CSS', version: deps.tailwindcss });
    if (deps.antd) detectedCSS.push({ name: 'Ant Design', version: deps.antd });
    if (deps['@mui/material']) detectedCSS.push({ name: 'Material UI', version: deps['@mui/material'] });
    if (deps.bootstrap) detectedCSS.push({ name: 'Bootstrap', version: deps.bootstrap });
    if (deps.sass || deps['node-sass']) detectedCSS.push({ name: 'Sass/SCSS', version: deps.sass || deps['node-sass'] });
    this.results.techStack.cssFrameworks = detectedCSS;

    // 检测状态管理
    const detectedState = [];
    if (deps.zustand) detectedState.push({ name: 'Zustand', version: deps.zustand });
    if (deps.redux || deps['@reduxjs/toolkit']) detectedState.push({ name: 'Redux', version: deps.redux || deps['@reduxjs/toolkit'] });
    if (deps.pinia) detectedState.push({ name: 'Pinia', version: deps.pinia });
    if (deps.vuex) detectedState.push({ name: 'Vuex', version: deps.vuex });
    this.results.techStack.stateManagement = detectedState;

    // 检测测试框架
    const detectedTesting = [];
    if (deps.jest) detectedTesting.push({ name: 'Jest', version: deps.jest });
    if (deps.vitest) detectedTesting.push({ name: 'Vitest', version: deps.vitest });
    if (deps.mocha) detectedTesting.push({ name: 'Mocha', version: deps.mocha });
    if (deps.cypress) detectedTesting.push({ name: 'Cypress', version: deps.cypress });
    if (deps['@testing-library/react']) detectedTesting.push({ name: 'Testing Library', version: deps['@testing-library/react'] });
    this.results.techStack.testing = detectedTesting;

    // 检测语言
    const detectedLanguages = [];
    if (deps.typescript || deps['@types/react']) detectedLanguages.push('TypeScript');
    else detectedLanguages.push('JavaScript');
    if (deps.python) detectedLanguages.push('Python');
    if (deps.java) detectedLanguages.push('Java');
    if (deps.go) detectedLanguages.push('Go');
    this.results.techStack.languages = detectedLanguages;
  }

  async analyzeDirectories() {
    const directories = [];

    const scanDir = (dir, depth = 0) => {
      if (depth > 3) return; // 限制扫描深度
      
      if (!fs.existsSync(dir)) return;
      
      try {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        
        for (const item of items) {
          if (item.name === 'node_modules' || item.name === '.git' || item.name === 'dist' || item.name === 'build') continue;
          
          if (item.isDirectory()) {
            const fullPath = path.join(dir, item.name);
            const indent = '  '.repeat(depth);
            directories.push({
              path: path.join(item.name),
              depth,
              description: DIRECTORY_PATTERNS[item.name] || ''
            });
            scanDir(fullPath, depth + 1);
          }
        }
      } catch (e) {
        // 忽略
      }
    };

    scanDir(path.join(this.projectPath, 'src'));
    scanDir(this.projectPath, 0);
    
    // 只取前20个目录
    this.results.directoryStructure = directories.slice(0, 20);
  }

  async detectDevTools() {
    const tools = [];
    const pkg = this.results.projectInfo.packageJson;
    
    if (!pkg) {
      this.results.devTools = [];
      return;
    }

    const deps = { ...pkg.devDependencies || {}, ...pkg.dependencies || {} };

    if (pkg.eslintConfig || deps.eslint) tools.push({ name: 'ESLint', status: '已配置' });
    if (deps.prettier) tools.push({ name: 'Prettier', status: '已配置' });
    if (deps.husky) tools.push({ name: 'Husky', status: '已配置' });
    if (deps['lint-staged']) tools.push({ name: 'lint-staged', status: '已配置' });
    if (deps.commitlint) tools.push({ name: 'Commitlint', status: '已配置' });
    if (deps.typescript) tools.push({ name: 'TypeScript', status: '已配置' });
    if (deps['@types/node']) tools.push({ name: 'Node Types', status: '已配置' });

    this.results.devTools = tools;
  }

  async recognizeArchitecture() {
    const patterns = [];
    const pkg = this.results.projectInfo.packageJson;

    // SPA 检测
    if (pkg?.dependencies?.react || pkg?.dependencies?.vue) {
      patterns.push({ pattern: 'SPA 单页应用', confidence: '高' });
    }

    // SSR 检测
    if (pkg?.dependencies?.next) {
      patterns.push({ pattern: 'SSR 服务端渲染', confidence: '高' });
    }

    // 微前端检测
    if (pkg?.dependencies?.['qiankun'] || pkg?.dependencies?.['single-spa']) {
      patterns.push({ pattern: '微前端架构', confidence: '高' });
    }

    // API 优先
    const hasApiDir = fs.existsSync(path.join(this.projectPath, 'src/api')) ||
                      fs.existsSync(path.join(this.projectPath, 'api'));
    if (hasApiDir) {
      patterns.push({ pattern: 'API 分离设计', confidence: '中' });
    }

    // 组件化
    const hasComponentsDir = fs.existsSync(path.join(this.projectPath, 'src/components')) ||
                             fs.existsSync(path.join(this.projectPath, 'components'));
    if (hasComponentsDir) {
      patterns.push({ pattern: '组件化架构', confidence: '高' });
    }

    // 全栈
    if (this.results.techStack.frameworks.length > 0 && 
        (this.results.techStack.backends.length > 0 || pkg?.dependencies?.express)) {
      patterns.push({ pattern: '全栈应用', confidence: '高' });
    }

    // BFF
    if (fs.existsSync(path.join(this.projectPath, 'bff'))) {
      patterns.push({ pattern: 'BFF 模式', confidence: '高' });
    }

    // 模块联邦
    if (pkg?.dependencies?.['@module-federation']) {
      patterns.push({ pattern: '模块联邦', confidence: '高' });
    }

    this.results.architecture = patterns;
  }

  generateReport() {
    const { projectInfo, techStack, directoryStructure, fileStats, devTools, architecture } = this.results;

    console.log('\n' + '='.repeat(60));
    console.log(`${colors.bright}${colors.green}📊 项目分析报告${colors.reset}`);
    console.log('='.repeat(60) + '\n');

    // 项目概览
    this.log('📋 项目概览', 'bright');
    console.log(`   名称: ${projectInfo.name}`);
    console.log(`   路径: ${projectInfo.path}`);
    if (projectInfo.description) console.log(`   描述: ${projectInfo.description}`);
    if (projectInfo.version) console.log(`   版本: ${projectInfo.version}`);
    console.log(`   总文件数: ${fileStats.total || 0}`);
    console.log('');

    // 语言
    if (techStack.languages?.length > 0) {
      this.log('💻 编程语言', 'bright');
      console.log(`   ${techStack.languages.join(', ')}`);
      console.log('');
    }

    // 技术栈
    if (techStack.frameworks?.length > 0) {
      this.log('🛠 前端框架', 'bright');
      techStack.frameworks.forEach(f => console.log(`   • ${f.name} ${f.version}`));
      console.log('');
    }

    if (techStack.backends?.length > 0) {
      this.log('⚙️ 后端框架', 'bright');
      techStack.backends.forEach(f => console.log(`   • ${f.name} ${f.version}`));
      console.log('');
    }

    if (techStack.builders?.length > 0) {
      this.log('🔨 构建工具', 'bright');
      techStack.builders.forEach(f => console.log(`   • ${f.name} ${f.version}`));
      console.log('');
    }

    if (techStack.cssFrameworks?.length > 0) {
      this.log('🎨 CSS 框架', 'bright');
      techStack.cssFrameworks.forEach(f => console.log(`   • ${f.name} ${f.version}`));
      console.log('');
    }

    if (techStack.stateManagement?.length > 0) {
      this.log('📦 状态管理', 'bright');
      techStack.stateManagement.forEach(f => console.log(`   • ${f.name} ${f.version}`));
      console.log('');
    }

    if (techStack.testing?.length > 0) {
      this.log('🧪 测试框架', 'bright');
      techStack.testing.forEach(f => console.log(`   • ${f.name} ${f.version}`));
      console.log('');
    }

    // 架构模式
    if (architecture.length > 0) {
      this.log('🏗️ 架构模式', 'bright');
      architecture.forEach(a => console.log(`   ✓ ${a.pattern} (${a.confidence})`));
      console.log('');
    }

    // 开发工具
    if (devTools.length > 0) {
      this.log('🔧 开发工具', 'bright');
      devTools.forEach(t => console.log(`   ✓ ${t.name}`));
      console.log('');
    }

    // 目录结构
    if (directoryStructure.length > 0) {
      this.log('📂 目录结构 (Top 20)', 'bright');
      directoryStructure.forEach(d => {
        const indent = '  '.repeat(d.depth);
        console.log(`   ${indent}📁 ${d.path}${d.description ? ` - ${d.description}` : ''}`);
      });
      console.log('');
    }

    // 文件统计
    if (Object.keys(fileStats).length > 1) {
      this.log('📈 文件统计', 'bright');
      Object.entries(fileStats)
        .filter(([k]) => k !== 'total')
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .forEach(([ext, count]) => {
          console.log(`   ${ext}: ${count}`);
        });
      console.log('');
    }

    // 警告
    if (projectInfo.warnings?.length > 0) {
      this.log('⚠️ 警告', 'yellow');
      projectInfo.warnings.forEach(w => console.log(`   ! ${w}`));
      console.log('');
    }

    console.log('='.repeat(60));
    this.log('✅ 分析完成\n', 'green');
  }
}

// 主入口
const projectPath = process.argv[2] || process.cwd();
const analyzer = new ProjectAnalyzer(projectPath);
analyzer.analyze().catch(console.error);
