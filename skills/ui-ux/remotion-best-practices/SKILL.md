# Remotion 视频制作最佳实践 (Remotion Best Practices)

## 用途说明
使用 React 创建程序化视频的最佳实践指南，涵盖 Remotion 框架的核心概念、动画合成、音频集成和性能优化。

## 核心能力

### 1. 基础合成

```tsx
import { Composition, useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate, Sequence } from 'remotion';

// 基础动画
const MyComp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  // 透明度：前30帧从0到1
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });
  
  // 位移动画：从底部滑入
  const translateY = interpolate(frame, [0, 40], [100, 0], {
    extrapolateRight: 'clamp',
  });
  
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e' }}>
      <div style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        color: 'white',
        fontSize: 48,
        textAlign: 'center',
      }}>
        Hello Remotion!
      </div>
    </AbsoluteFill>
  );
};
```

### 2. 序列与多场景

```tsx
const MyVideo: React.FC = () => {
  return (
    <>
      {/* 场景1：开场 (0-60帧) */}
      <Sequence durationInFrames={60}>
        <IntroScene />
      </Sequence>
      
      {/* 场景2：主要内容 (60-240帧) */}
      <Sequence from={60} durationInFrames={180}>
        <MainContent />
      </Sequence>
      
      {/* 场景3：结尾 (240-300帧) */}
      <Sequence from={240} durationInFrames={60}>
        <OutroScene />
      </Sequence>
    </>
  );
};
```

### 3. 文字动画

```tsx
const TitleAnimation: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  
  // 逐个文字出现
  const chars = text.split('').map((char, i) => {
    const delay = i * 3;
    const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    
    return (
      <span key={i} style={{ opacity, display: 'inline-block' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    );
  });
  
  return <div style={{ fontSize: 60, color: 'white' }}>{chars}</div>;
};
```

### 4. 渲染与导出

```bash
# 渲染为视频
npx remotion render src/index.ts my-comp out/video.mp4

# 渲染为 GIF
npx remotion render src/index.ts my-comp out/animation.gif

# 带音频渲染
npx remotion render src/index.ts my-comp out/video.mp4 \
  --overwrite \
  --codec=h264
```

## 使用方法
```
使用 remotion-best-practices 创建一个产品介绍视频。
帮我合成一个带文字动画和背景音乐的品牌宣传短片。
```

## 最佳实践
1. **SSG 渲染**：使用静态站点生成预渲染，避免运行时性能问题
2. **合理帧率**：30fps 适用于大部分场景
3. **过渡效果**：用 interpolate + spring 实现自然过渡
4. **音频同步**：音频文件按帧裁剪，使用 `useAudioData`
5. **并行渲染**：多核机器启用并发渲染加速
