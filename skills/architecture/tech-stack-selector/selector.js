#!/usr/bin/env node

/**
 * Tech Stack Selector - 技术栈选择与架构设计工具
 * 根据需求自动生成技术方案对比和选型建议
 */

// 技术方案数据库
const TECH_DATABASE = {
  // ========== 前端框架 ==========
  frontend: {
    react: {
      name: 'React',
      logo: '⚛️',
      pros: ['生态完善', '组件复用性高', 'Facebook 维护', 'Hooks 优雅', '虚拟 DOM 性能好'],
      cons: ['上手门槛中等', '状态管理复杂', '需要额外配置路由/状态'],
      bestFor: ['企业级应用', '复杂交互界面', '跨平台应用'],
      performance: 8,
      seo: 6,
      devCost: 7,
      maintainability: 9,
      scalability: 9,
      security: 7,
      community: 10,
      learningCurve: 7
    },
    vue: {
      name: 'Vue.js',
      logo: '💚',
      pros: ['上手简单', '文档优秀', '渐进式框架', '双向绑定', '中文社区好'],
      cons: ['社区生态较小', '移动端支持较弱', '大型项目经验相对少'],
      bestFor: ['中小型项目', '快速迭代', '中国项目'],
      performance: 9,
      seo: 7,
      devCost: 9,
      maintainability: 9,
      scalability: 7,
      security: 7,
      community: 8,
      learningCurve: 9
    },
    angular: {
      name: 'Angular',
      logo: '🅰️',
      pros: ['企业级完整方案', 'TypeScript 原生', '依赖注入', '模块化设计'],
      cons: ['学习曲线陡峭', '体积较大', '灵活度较低'],
      bestFor: ['大型企业应用', '银行/金融系统', '长期维护项目'],
      performance: 8,
      seo: 7,
      devCost: 5,
      maintainability: 9,
      scalability: 10,
      security: 9,
      community: 8,
      learningCurve: 4
    },
    svelte: {
      name: 'Svelte',
      logo: '🔥',
      pros: ['编译时优化', '体积最小', '无需虚拟 DOM', '学习成本低'],
      cons: ['生态较小', '大型项目经验少', '工具链不成熟'],
      bestFor: ['轻量级应用', '性能敏感项目', '学习入门'],
      performance: 10,
      seo: 7,
      devCost: 9,
      maintainability: 7,
      scalability: 6,
      security: 7,
      community: 6,
      learningCurve: 9
    },
    nextjs: {
      name: 'Next.js',
      logo: '▲',
      pros: ['SSR/SSG 支持', 'SEO 友好', 'Vercel 部署', 'App Router'],
      cons: ['需要 React 基础', '部署依赖 Vercel/Node'],
      bestFor: ['内容网站', 'SEO 优先项目', '需要 SSR 的应用'],
      performance: 9,
      seo: 10,
      devCost: 7,
      maintainability: 8,
      scalability: 8,
      security: 8,
      community: 9,
      learningCurve: 7
    }
  },

  // ========== 后端框架 ==========
  backend: {
    express: {
      name: 'Express.js',
      logo: '🚂',
      pros: ['最流行', '中间件丰富', '简单灵活', 'Node.js 原生'],
      cons: ['需要手动处理很多东西', '异步错误处理复杂'],
      bestFor: ['快速原型', '微服务', '轻量 API'],
      performance: 8,
      devCost: 10,
      maintainability: 7,
      scalability: 7,
      learningCurve: 9
    },
    koa: {
      name: 'Koa.js',
      logo: '🌟',
      pros: ['async/await 原生', '洋葱模型', '更轻量'],
      cons: ['生态较小', '需要更多手动配置'],
      bestFor: ['中间件密集型', '追求性能'],
      performance: 9,
      devCost: 8,
      maintainability: 8,
      scalability: 8,
      learningCurve: 8
    },
    nestjs: {
      name: 'NestJS',
      logo: '🪺',
      pros: ['TypeScript 优先', '依赖注入', '模块化', 'Angular 风格'],
      cons: ['学习曲线', '文档复杂'],
      bestFor: ['企业级 API', '微服务', '复杂业务逻辑'],
      performance: 8,
      devCost: 6,
      maintainability: 9,
      scalability: 9,
      learningCurve: 6
    },
    fastify: {
      name: 'Fastify',
      logo: '⚡',
      pros: ['性能最高', 'Schema 验证', '插件系统'],
      cons: ['生态较小', '团队经验少'],
      bestFor: ['高并发 API', '性能敏感'],
      performance: 10,
      devCost: 8,
      maintainability: 8,
      scalability: 9,
      learningCurve: 7
    },
    springboot: {
      name: 'Spring Boot',
      logo: '🌱',
      pros: ['Java 生态完善', '企业级稳定', '自动配置'],
      cons: ['Java 环境重', '启动慢'],
      bestFor: ['企业系统', '银行/金融', '微服务'],
      performance: 8,
      devCost: 6,
      maintainability: 9,
      scalability: 10,
      learningCurve: 6
    }
  },

  // ========== 数据库 ==========
  database: {
    postgresql: {
      name: 'PostgreSQL',
      logo: '🐘',
      pros: ['功能最全', 'JSON 支持', '扩展性强', '性能优秀'],
      cons: ['配置复杂', '垂直扩展'],
      bestFor: ['复杂查询', 'GIS 应用', '需要事务'],
      performance: 9,
      scalability: 7,
      reliability: 10,
      learningCurve: 7
    },
    mysql: {
      name: 'MySQL',
      logo: '🐬',
      pros: ['最流行', '简单易用', '复制成熟', '社区大'],
      cons: ['复杂查询较弱', 'JSON 支持一般'],
      bestFor: ['Web 应用', 'CMS', '中小型应用'],
      performance: 8,
      scalability: 7,
      reliability: 8,
      learningCurve: 9
    },
    mongodb: {
      name: 'MongoDB',
      logo: '🍃',
      pros: ['文档模型灵活', '水平扩展', 'JSON 原生', '开发速度快'],
      cons: ['事务支持较弱', '内存消耗大', 'join 复杂'],
      bestFor: ['快速迭代', '内容管理', '大数据量'],
      performance: 8,
      scalability: 10,
      reliability: 8,
      learningCurve: 8
    },
    redis: {
      name: 'Redis',
      logo: '🔴',
      pros: ['内存数据库快', '多种数据结构', '持久化支持'],
      cons: ['内存限制', '数据量受限'],
      bestFor: ['缓存', '会话存储', '实时数据'],
      performance: 10,
      scalability: 8,
      reliability: 9,
      learningCurve: 8
    }
  },

  // ========== 部署方案 ==========
  deployment: {
    vercel: {
      name: 'Vercel',
      logo: '▲',
      pros: ['零配置部署', '边缘网络', 'SSR 支持', '预览部署'],
      cons: ['冷启动', '厂商锁定'],
      bestFor: ['前端/SSR', 'JAMstack', '初创项目'],
      cost: 1,
      difficulty: 10
    },
    docker: {
      name: 'Docker',
      logo: '🐳',
      pros: ['环境一致', '轻量级', '生态完善'],
      cons: ['需要学习', '运维复杂度'],
      bestFor: ['所有项目', '微服务', '生产环境'],
      cost: 3,
      difficulty: 7
    },
    k8s: {
      name: 'Kubernetes',
      logo: '☸️',
      pros: ['容器编排', '自动扩缩容', '自愈能力'],
      cons: ['学习曲线陡峭', '运维复杂'],
      bestFor: ['大规模微服务', '企业级', '多环境管理'],
      cost: 5,
      difficulty: 4
    }
  }
};

// 项目类型推荐
const PROJECT_TYPE_RECOMMENDATIONS = {
  'saas': {
    name: 'SaaS 应用',
    frontend: ['react', 'vue'],
    backend: ['nestjs', 'springboot', 'fastify'],
    database: ['postgresql', 'redis'],
    deployment: ['docker', 'k8s']
  },
  'ecommerce': {
    name: '电商平台',
    frontend: ['react', 'nextjs'],
    backend: ['nestjs', 'express'],
    database: ['postgresql', 'mongodb', 'redis'],
    deployment: ['docker', 'k8s']
  },
  'blog': {
    name: '博客/内容站',
    frontend: ['nextjs', 'vue'],
    backend: [],
    database: ['mysql', 'mongodb'],
    deployment: ['vercel', 'docker']
  },
  'api': {
    name: 'API 服务',
    frontend: [],
    backend: ['fastify', 'nestjs', 'express'],
    database: ['postgresql', 'mongodb', 'redis'],
    deployment: ['docker', 'k8s']
  },
  'realtime': {
    name: '实时应用',
    frontend: ['react', 'vue'],
    backend: ['nestjs', 'express'],
    database: ['redis', 'mongodb'],
    deployment: ['docker', 'k8s']
  },
  'dashboard': {
    name: '管理后台',
    frontend: ['react', 'vue', 'angular'],
    backend: ['express', 'nestjs'],
    database: ['postgresql', 'mysql'],
    deployment: ['docker']
  }
};

class TechStackSelector {
  constructor() {
    this.results = {
      requirements: {},
      frontendOptions: [],
      backendOptions: [],
      databaseOptions: [],
      deploymentOptions: [],
      recommendations: []
    };
  }

  // 颜色输出
  log(message, color = 'reset') {
    const colors = { green: '\x1b[32m', yellow: '\x1b[33m', cyan: '\x1b[36m', reset: '\x1b[0m' };
    console.log(`${colors[color]}${message}${colors.reset}`);
  }

  // 解析需求
  parseRequirements(input) {
    const text = input.toLowerCase();
    const requirements = {
      type: 'general',
      isRealtime: false,
      needsSEO: false,
      isEnterprise: false,
      isStartup: false,
      needsAuth: false,
      needsRealtime: false,
      needsPayments: false,
      scale: 'medium'
    };

    // 检测项目类型
    if (text.includes('saas') || text.includes('多租户')) {
      requirements.type = 'saas';
    } else if (text.includes('电商') || text.includes('商城') || text.includes('shop')) {
      requirements.type = 'ecommerce';
    } else if (text.includes('博客') || text.includes('内容') || text.includes('cms') || text.includes('blog')) {
      requirements.type = 'blog';
    } else if (text.includes('api')) {
      requirements.type = 'api';
    } else if (text.includes('实时') || text.includes('聊天') || text.includes('websocket')) {
      requirements.type = 'realtime';
    } else if (text.includes('后台') || text.includes('管理') || text.includes('dashboard')) {
      requirements.type = 'dashboard';
    }

    // 检测其他需求
    requirements.needsSEO = text.includes('seo') || text.includes('搜索');
    requirements.isEnterprise = text.includes('企业') || text.includes('大型') || text.includes('enterprise');
    requirements.isStartup = text.includes('创业') || text.includes('startup') || text.includes('快速');
    requirements.needsAuth = text.includes('登录') || text.includes('auth') || text.includes('用户');
    requirements.needsRealtime = text.includes('实时') || text.includes('聊天') || text.includes('socket');
    requirements.needsPayments = text.includes('支付') || text.includes('payment');

    // 检测规模
    if (text.includes('大') || text.includes('高并发') || text.includes('large')) {
      requirements.scale = 'large';
    } else if (text.includes('小') || text.includes('轻量') || text.includes('small')) {
      requirements.scale = 'small';
    }

    this.results.requirements = requirements;
    return requirements;
  }

  // 生成前端方案
  generateFrontendOptions(requirements) {
    const options = [];
    const category = TECH_DATABASE.frontend;

    // 根据项目类型推荐
    if (requirements.type === 'blog' || requirements.needsSEO) {
      options.push(category.nextjs);
      options.push(category.vue);
    } else if (requirements.type === 'saas' || requirements.isEnterprise) {
      options.push(category.react);
      options.push(category.angular);
    } else if (requirements.scale === 'small' || requirements.isStartup) {
      options.push(category.vue);
      options.push(category.svelte);
    } else {
      options.push(category.react);
      options.push(category.vue);
    }

    // 总是包含 React 作为主流选项
    if (!options.find(o => o.name === 'React')) {
      options.unshift(category.react);
    }

    this.results.frontendOptions = options.slice(0, 3);
  }

  // 生成后端方案
  generateBackendOptions(requirements) {
    const options = [];
    const category = TECH_DATABASE.backend;

    if (requirements.isEnterprise || requirements.needsPayments) {
      options.push(category.nestjs);
      options.push(category.springboot);
    } else if (requirements.scale === 'small' || requirements.isStartup) {
      options.push(category.fastify);
      options.push(category.express);
    } else {
      options.push(category.nestjs);
      options.push(category.express);
    }

    this.results.backendOptions = options.slice(0, 3);
  }

  // 生成数据库方案
  generateDatabaseOptions(requirements) {
    const options = [];
    const category = TECH_DATABASE.database;

    options.push(category.postgresql);
    options.push(category.redis);

    if (requirements.type === 'ecommerce' || requirements.needsRealtime) {
      options.push(category.mongodb);
    }

    this.results.databaseOptions = options.slice(0, 3);
  }

  // 生成部署方案
  generateDeploymentOptions(requirements) {
    const options = [];
    const category = TECH_DATABASE.deployment;

    if (requirements.type === 'blog' || requirements.needsSEO) {
      options.push(category.vercel);
      options.push(category.docker);
    } else if (requirements.scale === 'small' || requirements.isStartup) {
      options.push(category.docker);
      options.push(category.vercel);
    } else {
      options.push(category.docker);
      options.push(category.k8s);
    }

    this.results.deploymentOptions = options.slice(0, 2);
  }

  // 生成最终推荐
  generateRecommendations(requirements) {
    const recs = [];

    // 前端推荐
    const fe = this.results.frontendOptions[0];
    if (fe) {
      recs.push({
        layer: '前端',
        recommendation: `${fe.logo} ${fe.name}`,
        reason: `适合 ${fe.bestFor.join(', ')}，${fe.pros[0]}`
      });
    }

    // 后端推荐
    const be = this.results.backendOptions[0];
    if (be) {
      recs.push({
        layer: '后端',
        recommendation: `${be.logo} ${be.name}`,
        reason: `性能 ${be.performance}/10，开发效率 ${be.devCost}/10`
      });
    }

    // 数据库推荐
    const db = this.results.databaseOptions[0];
    if (db) {
      recs.push({
        layer: '数据库',
        recommendation: `${db.logo} ${db.name}`,
        reason: `${db.bestFor.join(', ')}`
      });
    }

    // 部署推荐
    const dep = this.results.deploymentOptions[0];
    if (dep) {
      recs.push({
        layer: '部署',
        recommendation: `${dep.logo} ${dep.name}`,
        reason: `${dep.bestFor.join(', ')}`
      });
    }

    this.results.recommendations = recs;
  }

  // 输出报告
  generateReport(input) {
    console.log('\n' + '='.repeat(60));
    this.log('⚙️ 技术栈选择与架构设计报告', 'green');
    console.log('='.repeat(60) + '\n');

    // 解析需求
    this.log('📋 需求分析', 'cyan');
    const req = this.parseRequirements(input);
    console.log(`   项目类型: ${req.type}`);
    console.log(`   项目规模: ${req.scale}`);
    console.log(`   企业级: ${req.isEnterprise ? '是' : '否'}`);
    console.log(`   SEO 优先: ${req.needsSEO ? '是' : '否'}`);
    console.log(`   需要认证: ${req.needsAuth ? '是' : '否'}`);
    console.log(`   实时需求: ${req.needsRealtime ? '是' : '否'}`);
    console.log('');

    // 生成方案
    this.generateFrontendOptions(req);
    this.generateBackendOptions(req);
    this.generateDatabaseOptions(req);
    this.generateDeploymentOptions(req);
    this.generateRecommendations(req);

    // 输出前端方案
    if (this.results.frontendOptions.length > 0) {
      this.log('🖥️ 前端技术方案', 'cyan');
      this.results.frontendOptions.forEach((opt, i) => {
        console.log(`\n   ${i + 1}. ${opt.logo} ${opt.name}`);
        console.log(`      优势: ${opt.pros.join(', ')}`);
        console.log(`      劣势: ${opt.cons.join(', ')}`);
        console.log(`      适合: ${opt.bestFor.join(', ')}`);
      });
      console.log('');
    }

    // 输出后端方案
    if (this.results.backendOptions.length > 0) {
      this.log('⚙️ 后端技术方案', 'cyan');
      this.results.backendOptions.forEach((opt, i) => {
        console.log(`\n   ${i + 1}. ${opt.logo} ${opt.name}`);
        console.log(`      优势: ${opt.pros.join(', ')}`);
        console.log(`      劣势: ${opt.cons.join(', ')}`);
        console.log(`      适合: ${opt.bestFor.join(', ')}`);
      });
      console.log('');
    }

    // 输出数据库方案
    if (this.results.databaseOptions.length > 0) {
      this.log('🗄️ 数据库方案', 'cyan');
      this.results.databaseOptions.forEach((opt, i) => {
        console.log(`\n   ${i + 1}. ${opt.logo} ${opt.name}`);
        console.log(`      优势: ${opt.pros.join(', ')}`);
        console.log(`      劣势: ${opt.cons.join(', ')}`);
        console.log(`      适合: ${opt.bestFor.join(', ')}`);
      });
      console.log('');
    }

    // 输出部署方案
    if (this.results.deploymentOptions.length > 0) {
      this.log('🚀 部署方案', 'cyan');
      this.results.deploymentOptions.forEach((opt, i) => {
        console.log(`\n   ${i + 1}. ${opt.logo} ${opt.name}`);
        console.log(`      优势: ${opt.pros.join(', ')}`);
        console.log(`      劣势: ${opt.cons.join(', ')}`);
        console.log(`      适合: ${opt.bestFor.join(', ')}`);
      });
      console.log('');
    }

    // 输出最终推荐
    this.log('✅ 最终推荐方案', 'green');
    console.log('-'.repeat(40));
    this.results.recommendations.forEach(rec => {
      console.log(`   ${rec.layer}: ${rec.recommendation}`);
      console.log(`   原因: ${rec.reason}`);
      console.log('');
    });

    console.log('='.repeat(60));
    this.log('✅ 选型完成\n', 'green');
  }
}

// 主入口
const selector = new TechStackSelector();
const input = process.argv.slice(2).join(' ') || '企业级 SaaS 应用，需要用户认证和支付功能';
selector.generateReport(input);
