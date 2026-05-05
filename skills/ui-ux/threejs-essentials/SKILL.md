# Three.js 3D 开发必备技能 (Three.js Essentials)

## 用途说明
Three.js 3D 开发必备技能指南，涵盖场景构建、几何体与材质、光照系统、动画系统和粒子特效。帮助开发者在网页中轻松创建精美的 3D 图形。

## 核心能力

### 1. 基础场景搭建

```typescript
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface SceneConfig {
  container: HTMLElement;
  backgroundColor?: number;
  cameraPosition?: [number, number, number];
}

function createScene({ 
  container, 
  backgroundColor = 0x0a0a0a, 
  cameraPosition = [0, 2, 5] 
}: SceneConfig) {
  // 1. 场景
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(backgroundColor);
  scene.fog = new THREE.Fog(backgroundColor, 10, 50); // 雾效
  
  // 2. 相机
  const camera = new THREE.PerspectiveCamera(
    75,                             // FOV
    container.clientWidth / container.clientHeight,  // 宽高比
    0.1,                            // near
    1000                            // far
  );
  camera.position.set(...cameraPosition);
  
  // 3. 渲染器
  const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: true 
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);
  
  // 4. 控制器
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  
  return { scene, camera, renderer, controls };
}
```

### 2. 几何体与材质

```typescript
// 创建3D物体
function createGeometries() {
  const geometries = {
    // 立方体
    box: new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        metalness: 0.3,
        roughness: 0.4,
      })
    ),
    
    // 球体
    sphere: new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0x10b981,
        metalness: 0.1,
        roughness: 0.2,
        clearcoat: 0.3,
        clearcoatRoughness: 0.4,
      })
    ),
    
    // 环面扣
    torus: new THREE.Mesh(
      new THREE.TorusKnotGeometry(1, 0.3, 100, 16),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.8,
        roughness: 0.2,
        wireframe: false,
      })
    ),
  };
  
  return geometries;
}
```

### 3. 光照系统

```typescript
function setupLighting(scene: THREE.Scene) {
  // 环境光 — 基础照明
  const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
  scene.add(ambientLight);
  
  // 半球光 — 天空/地面颜色
  const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x362907, 0.6);
  scene.add(hemisphereLight);
  
  // 主光源 — 方向光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
  directionalLight.position.set(5, 10, 5);
  directionalLight.castShadow = true;
  scene.add(directionalLight);
  
  // 点光源
  const pointLight = new THREE.PointLight(0xff6b6b, 1, 10);
  pointLight.position.set(-3, 2, 2);
  scene.add(pointLight);
  
  // 聚光灯
  const spotLight = new THREE.SpotLight(0xffffff, 1);
  spotLight.position.set(0, 5, 0);
  spotLight.angle = Math.PI / 4;
  spotLight.penumbra = 0.2;
  scene.add(spotLight);
}
```

### 4. 动画循环

```typescript
function createAnimation(
  meshes: THREE.Mesh[], 
  renderer: THREE.WebGLRenderer, 
  scene: THREE.Scene, 
  camera: THREE.PerspectiveCamera
) {
  const clock = new THREE.Clock();
  
  function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();
    
    // 旋转动画
    meshes.forEach((mesh, index) => {
      mesh.rotation.x = elapsedTime * 0.5 + index;
      mesh.rotation.y = elapsedTime * 0.3 + index;
      
      // 浮动效果
      mesh.position.y = Math.sin(elapsedTime + index) * 0.5;
    });
    
    renderer.render(scene, camera);
  }
  
  animate();
}
```

### 5. 粒子系统 —— 星空背景

```typescript
function createStarfield(scene: THREE.Scene, count = 5000) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    // 随机分布在球壳上
    const radius = 50 + Math.random() * 50;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
    
    // 颜色：白/蓝/黄 随机
    const colorChoice = Math.random();
    if (colorChoice < 0.6) {
      colors[i * 3] = 1; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 1; // 白
    } else if (colorChoice < 0.8) {
      colors[i * 3] = 0.6; colors[i * 3 + 1] = 0.8; colors[i * 3 + 2] = 1; // 蓝
    } else {
      colors[i * 3] = 1; colors[i * 3 + 1] = 0.9; colors[i * 3 + 2] = 0.6; // 黄
    }
  }
  
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  
  const material = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
  });
  
  const stars = new THREE.Points(geometry, material);
  scene.add(stars);
  
  return stars;
}
```

## 使用方法
```
使用 threejs-essentials 技能，创建一个带有粒子效果的3D星空背景。
帮我用Three.js创建一个旋转的3D产品展示。
为我的网站首页添加一个交互式3D背景。
```

## 最佳实践
1. **性能优化**：控制面数（poly count），使用 LOD（Level of Detail）
2. **pixel ratio 限制**：`Math.min(devicePixelRatio, 2)` 防止高 DPI 性能问题
3. **使用 BufferGeometry**：比 Geometry 性能更好
4. **合并绘制调用**：同一材质的物体用 `BufferGeometryUtils.mergeBufferGeometries`
5. **纹理压缩**：使用 KTX2/Basis 格式压缩纹理
6. **帧率控制**：复杂场景使用 Delta Time 而非固定增量
