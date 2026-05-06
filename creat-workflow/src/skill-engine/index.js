/**
 * Skill Engine Core - 智能 Skill 加载与匹配引擎
 * @version v3.0
 */

const fs = require('fs');
const path = require('path');

// ============ Trie 树索引 ============
class Trie {
  constructor() {
    this.root = { children: {}, isEnd: false, ids: [] };
  }

  insert(word, id) {
    let node = this.root;
    for (const char of word.toLowerCase()) {
      if (!node.children[char]) {
        node.children[char] = { children: {}, isEnd: false, ids: [] };
      }
      node = node.children[char];
      if (!node.ids.includes(id)) {
        node.ids.push(id);
      }
    }
    node.isEnd = true;
  }

  searchPrefix(prefix) {
    let node = this.root;
    for (const char of prefix.toLowerCase()) {
      if (!node.children[char]) {
        return [];
      }
      node = node.children[char];
    }
    return this._collectIds(node);
  }

  _collectIds(node) {
    const ids = [...node.ids];
    for (const child of Object.values(node.children)) {
      ids.push(...this._collectIds(child));
    }
    return [...new Set(ids)];
  }
}

// ============ LRU 缓存 ============
class LRUCache {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return undefined;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }

  has(key) {
    return this.cache.has(key);
  }

  clear() {
    this.cache.clear();
  }
}

// ============ TF-IDF 匹配器 ============
class TFIDFMatcher {
  constructor(skills) {
    this.skills = skills;
    this.documents = skills.map(s => this.tokenize(s.keyword + ' ' + s.description));
    this.idf = this.calculateIDF();
  }

  tokenize(text) {
    return text
      .toLowerCase()
      .split(/[\s\-\_\/\.]+/)
      .filter(token => token.length > 2)
      .filter(token => !this.isStopWord(token));
  }

  get stopWords() {
    return new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
      'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
      'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these',
      'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', '的', '了', '在'
    ]);
  }

  isStopWord(word) {
    return this.stopWords.has(word.toLowerCase());
  }

  calculateIDF() {
    const N = this.documents.length;
    const idf = {};
    this.documents.forEach(doc => {
      const uniqueTerms = new Set(doc);
      uniqueTerms.forEach(term => {
        idf[term] = (idf[term] || 0) + 1;
      });
    });
    Object.keys(idf).forEach(term => {
      idf[term] = Math.log(N / idf[term]);
    });
    return idf;
  }

  vectorize(text) {
    const tokens = this.tokenize(text);
    const tf = {};
    tokens.forEach(term => {
      tf[term] = (tf[term] || 0) + 1;
    });
    const vector = {};
    Object.keys(tf).forEach(term => {
      vector[term] = tf[term] * (this.idf[term] || 0);
    });
    return vector;
  }

  cosineSimilarity(vecA, vecB) {
    const dotProduct = (v1, v2) => {
      let sum = 0;
      const keys = new Set([...Object.keys(v1), ...Object.keys(v2)]);
      keys.forEach(k => {
        sum += (v1[k] || 0) * (v2[k] || 0);
      });
      return sum;
    };
    const magnitude = (v) => {
      return Math.sqrt(Object.values(v).reduce((sum, val) => sum + val * val, 0));
    };
    const magA = magnitude(vecA);
    const magB = magnitude(vecB);
    if (magA === 0 || magB === 0) return 0;
    return dotProduct(vecA, vecB) / (magA * magB);
  }

  match(input, topN = 5) {
    const inputVector = this.vectorize(input);
    const scores = this.skills.map((skill, index) => {
      const skillVector = this.vectorize(skill.keyword + ' ' + skill.description);
      const similarity = this.cosineSimilarity(inputVector, skillVector);
      return { skill, score: similarity, index };
    });
    return scores.sort((a, b) => b.score - a.score).slice(0, topN);
  }
}

// ============ Skill 引擎主类 ============
class SkillEngine {
  constructor(options = {}) {
    this.options = {
      maxCacheSize: options.maxCacheSize || 500,
      maxSkillsToLoad: options.maxSkillsToLoad || 5,
      minRelevanceScore: options.minRelevanceScore || 0.1,
      ...options
    };

    this.skills = [];
    this.skillIndex = new Map();
    this.trieIndex = new Trie();
    this.tfidfMatcher = null;
    this.cache = new LRUCache(this.options.maxCacheSize);
    this.loadedSkills = new Map();
    this.stats = {
      totalRequests: 0,
      cacheHits: 0,
      loadTime: 0,
      matchTime: 0
    };
  }

  async initialize(skillsDir) {
    const startTime = Date.now();
    
    // 加载所有 Skills 索引
    await this.loadSkillIndex(skillsDir);
    
    // 构建 TF-IDF 索引
    this.tfidfMatcher = new TFIDFMatcher(this.skills);
    
    // 构建 Trie 索引
    this.skills.forEach(skill => {
      const words = this.tokenize(skill.keyword + ' ' + skill.description);
      words.forEach(word => {
        if (word.length > 2) {
          this.trieIndex.insert(word, skill.id);
        }
      });
    });

    this.stats.loadTime = Date.now() - startTime;
    console.log(`[SkillEngine] Initialized with ${this.skills.length} skills in ${this.stats.loadTime}ms`);
  }

  async loadSkillIndex(skillsDir) {
    const categories = ['requirement', 'design', 'frontend', 'backend', 'qa', 'devops', 'meta'];
    
    for (const category of categories) {
      const categoryPath = path.join(skillsDir, category);
      
      if (fs.existsSync(categoryPath)) {
        const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.md'));
        
        for (const file of files) {
          const skillPath = path.join(categoryPath, file);
          const content = fs.readFileSync(skillPath, 'utf-8');
          const skill = this.parseSkillMeta(file, content, category);
          
          this.skills.push(skill);
          this.skillIndex.set(skill.id, { ...skill, path: skillPath });
        }
      }
    }

    // 加载根目录的 Skills
    const rootFiles = fs.readdirSync(skillsDir).filter(f => f.endsWith('.md'));
    for (const file of rootFiles) {
      if (!['INDEX-MASTER.md', 'INDEX-REQUIREMENT.md', 'INDEX-DESIGN.md'].includes(file)) {
        const skillPath = path.join(skillsDir, file);
        const content = fs.readFileSync(skillPath, 'utf-8');
        const skill = this.parseSkillMeta(file, content, 'root');
        this.skills.push(skill);
        this.skillIndex.set(skill.id, { ...skill, path: skillPath });
      }
    }
  }

  parseSkillMeta(filename, content, category) {
    // 从文件名提取 ID
    const idMatch = filename.match(/^(\d+)-(.+)\.md$/);
    const id = idMatch 
      ? `${category.toUpperCase().slice(0, 2)}-${idMatch[1].padStart(4, '0')}`
      : `${category.toUpperCase().slice(0, 2)}-${Date.now()}`;

    // 从内容提取标题
    const titleMatch = content.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1] : filename.replace('.md', '');

    // 提取关键词
    const keywords = this.extractKeywords(content);

    return {
      id,
      filename,
      title,
      category,
      keywords,
      content,
      description: content.slice(0, 200)
    };
  }

  extractKeywords(content) {
    const lines = content.split('\n');
    const keywords = [];

    // 从标题和描述提取
    const titleLine = lines.find(l => l.startsWith('#'));
    if (titleLine) {
      keywords.push(...titleLine.replace(/^#+\s*/, '').split(/[\s\-\_]+/));
    }

    // 从标签行提取
    const tagLine = lines.find(l => l.startsWith('> Agent:'));
    if (tagLine) {
      const agent = tagLine.match(/Agent:\s*(.+)/)?.[1];
      if (agent) keywords.push(agent.trim());
    }

    return [...new Set(keywords.filter(k => k.length > 1))];
  }

  tokenize(text) {
    return text.toLowerCase().split(/[\s\-\_\/\.]+/).filter(t => t.length > 2);
  }

  // 智能匹配
  async match(input, context = {}, topN = 5) {
    const startTime = Date.now();
    this.stats.totalRequests++;

    // 检查缓存
    const cacheKey = `${input}:${JSON.stringify(context)}`;
    if (this.cache.has(cacheKey)) {
      this.stats.cacheHits++;
      return this.cache.get(cacheKey);
    }

    // 1. Trie 前缀匹配
    const trieResults = this.trieMatch(input);

    // 2. TF-IDF 语义匹配
    const tfidfResults = this.tfidfMatcher.match(input, topN * 2);

    // 3. 混合评分
    const scores = this.calculateHybridScores(input, trieResults, tfidfResults);

    // 4. 排序选择 Top N
    const results = scores
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.min(topN, this.options.maxSkillsToLoad))
      .filter(r => r.score >= this.options.minRelevanceScore);

    this.stats.matchTime = Date.now() - startTime;

    // 缓存结果
    this.cache.set(cacheKey, results);

    return results;
  }

  trieMatch(input) {
    const tokens = this.tokenize(input);
    const scores = new Map();

    tokens.forEach(token => {
      const matches = this.trieIndex.searchPrefix(token);
      matches.forEach(id => {
        scores.set(id, (scores.get(id) || 0) + 1);
      });
    });

    return Array.from(scores.entries()).map(([id, score]) => ({
      id,
      score: score / tokens.length
    }));
  }

  calculateHybridScores(input, trieResults, tfidfResults) {
    const trieMap = new Map(trieResults.map(r => [r.id, r.score]));
    const tfidfMap = new Map(tfidfResults.map(r => [r.skill.id, r.score]));

    const allIds = new Set([...trieMap.keys(), ...tfidfMap.keys()]);

    return Array.from(allIds).map(id => {
      const trieScore = trieMap.get(id) || 0;
      const tfidfScore = tfidfMap.get(id) || 0;

      return {
        ...this.skillIndex.get(id),
        score: trieScore * 0.4 + tfidfScore * 0.6
      };
    });
  }

  // 加载 Skill 内容
  async loadSkill(skillId) {
    if (this.loadedSkills.has(skillId)) {
      return this.loadedSkills.get(skillId);
    }

    const skillMeta = this.skillIndex.get(skillId);
    if (!skillMeta) return null;

    const content = fs.readFileSync(skillMeta.path, 'utf-8');
    this.loadedSkills.set(skillId, content);

    return content;
  }

  // 批量加载 Skills
  async loadSkills(skillIds) {
    return Promise.all(skillIds.map(id => this.loadSkill(id)));
  }

  // 获取统计信息
  getStats() {
    return {
      ...this.stats,
      cacheHitRate: this.stats.totalRequests > 0 
        ? (this.stats.cacheHits / this.stats.totalRequests * 100).toFixed(1) + '%'
        : '0%',
      totalSkills: this.skills.length,
      loadedSkills: this.loadedSkills.size
    };
  }
}

module.exports = { SkillEngine, Trie, LRUCache, TFIDFMatcher };
