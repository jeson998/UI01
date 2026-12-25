# Liquid Porcelain UI — 完整视觉设计系统、逐帧动效拆解与组件框架库蓝图

> **分析对象**：`@jk_mahbub` 发布的 13.616 秒（1920×1080，16:9，无缝循环）UI 动效展示视频（界面主题：**Financial Strength** 个人信用与财务仪表盘）。
> **定位目标**：将视频中所有像素级材质、异形内凹几何、字体层级、微数据可视化、逐帧动画曲线与编排拆解为**可直接工程落地的自有 UI 组件框架库规范**，并严格剥离「展示视频镜头语言」与「真实生产级组件动效」。


> [!NOTE]
> 截图底部约 `12–16px` 的深色渐变条为 X 视频播放器进度条遮罩，**不属于 UI 设计本身**，复刻时应忽略。

---

## 1. 设计语言核心基因与 4 层物理材质栈

这套界面的高级感并非来自复杂的色彩或霓虹发光，而是建立在一个高度克制的 **「液态瓷白雕刻外壳 + 丝绸金属光泽 + 柔和磨砂玻璃 + 哑光石墨炭黑」** 4 层物理光影系统之上：

```mermaid
flowchart LR
    L0["Layer 0: Studio Backdrop (中性冷灰摄影棚柔光背景)"] --> L1["Layer 1: Porcelain Shell (连续纯白液态瓷质外壳 + 内凹倒角)"]
    L1 --> L2["Layer 2: Recessed Ambient Wells (下沉式环境光凹槽: 冷银灰 + 香槟暖光晕)"]
    L2 --> L3["Layer 3: Frosted Glass Panels (高透磨砂玻璃 + 1px 顶部镜面高光边)"]
    L3 --> L4["Layer 4: Tactile Foregrounds (4种丝绸金属卡片 + 哑光石墨胶囊/圆形按钮)"]
```

### 1.1 全局基础色板与环境光场 Tokens

| Token | 精确色值 / 渐变配方 | 使用场景 |
|---|---|---|
| `--lp-studio-bg` | `radial-gradient(ellipse at 20% 15%, #DEDFE3 0%, #CFCFD5 55%, #C1C2C8 100%)` | 外部展示背景（带轻微四角暗角） |
| `--lp-shell-porcelain` | `linear-gradient(160deg, #FDFDFE 0%, #F7F7FA 55%, #F2F3F7 100%)` | 主体连续瓷白外壳（`border-radius: 44px`，外缘 `1.5px solid rgba(255,255,255,0.95)`） |
| `--lp-well-rail` | `linear-gradient(180deg, #E8E9ED 0%, #E2E3E8 100%)` | 左侧导航栏 2 组垂直胶囊凹槽 |
| `--lp-well-rail-util` | `#ECEEF2` | 左下角工具区（Filter / Settings）浅灰凹槽 |
| `--lp-well-panel` | `linear-gradient(180deg, #E8E9EE 0%, #E1E2E8 100%)` | 右侧 `Score Growth`、`Net Worth / Total Debt` 下沉面板 |
| `--lp-well-island` | `linear-gradient(165deg, #E8E9ED 0%, #DFE0E6 100%)` | 左下角独立雕刻出的 `Credit Use` 面板 |
| `--lp-ink-primary` | `#161619` | 主标题、核心指标数字、主图标 |
| `--lp-ink-secondary` | `#3A3B41` | 次强调文字（`Low use,`、`credit limit`、`+12 pts`） |
| `--lp-ink-muted` | `#6E7078` | 卡片说明文字、KPI 标题、`Checked Daily`、`5 in total` |
| `--lp-ink-subtle` | `#84868E` | 坐标轴刻度、`5 cards`、`24 offers for you`、`Sr. Manager` |

> [!IMPORTANT]
> **主工作区底色（`--lp-well-hero-ambient`）绝不是单色灰！**
> 通过视频 `t = 1.6s` 空壳骨架帧验证，中央主凹槽由 **4 层定向摄影棚光照叠加**构成，其中最关键的是**中心香槟金卡片背后散发的暖香槟柔光**，它会向下穿透半透明的 KPI 磨砂玻璃带（在 `Derogatory Marks` 和 `Credit Age` 背后形成温暖的米金色透光）：

```css
.lp-hero-ambient-well {
  background:
    /* 1. 左上柔白雾光（托举 Overview / Financial Strength） */
    radial-gradient(ellipse 46% 34% at 18% 12%, rgba(255, 255, 255, 0.88) 0%, rgba(248, 248, 251, 0.55) 48%, transparent 100%),
    /* 2. 中部偏左暖香槟环境辉光（穿透下方 KPI 磨砂条） */
    radial-gradient(ellipse 34% 24% at 44% 52%, rgba(226, 208, 176, 0.68) 0%, rgba(222, 205, 175, 0.34) 52%, transparent 100%),
    /* 3. 中右轻微冷灰景深暗部（衬托 Your cards 与右侧卡片） */
    radial-gradient(ellipse 35% 32% at 88% 36%, rgba(168, 170, 180, 0.42) 0%, transparent 72%),
    /* 4. 基础冷银灰基底 */
    linear-gradient(180deg, #E5E6EA 0%, #D5D6DC 42%, #D8D9DF 100%);
}
```

### 1.2 磨砂玻璃与哑光石墨炭黑 Tokens

```css
:root {
  /* 磨砂玻璃模块（Your cards / Credit Score / Hard Inquiries / All factors） */
  --lp-glass-bg: rgba(255, 255, 255, 0.44);
  --lp-glass-kpi-bg: linear-gradient(180deg, rgba(242, 243, 246, 0.52) 0%, rgba(235, 236, 240, 0.22) 100%);
  --lp-glass-blur: blur(22px) saturate(115%);
  --lp-glass-border: 1px solid rgba(255, 255, 255, 0.72);
  --lp-glass-inset: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(255, 255, 255, 0.25);
  --lp-glass-divider: rgba(255, 255, 255, 0.58);

  /* 哑光石墨炭黑（绝不用纯黑 #000000，带微妙顶部受光高光） */
  --lp-graphite-bg: linear-gradient(180deg, #3D3E43 0%, #2C2D31 55%, #26272B 100%);
  --lp-graphite-inset: inset 0 1px 0 rgba(255, 255, 255, 0.16);
  --lp-graphite-text: #FFFFFF;
  --lp-graphite-placeholder: #9E9FA6;

  /* 5 级柔和漫反射阴影系统 */
  --lp-shadow-shell: 0 28px 70px -12px rgba(24, 26, 34, 0.16), 0 8px 24px -6px rgba(24, 26, 34, 0.08);
  --lp-shadow-hero-card: 0 18px 40px -8px rgba(42, 38, 30, 0.16), 0 4px 12px rgba(42, 38, 30, 0.08);
  --lp-shadow-orb-dark: 0 12px 26px -4px rgba(22, 23, 28, 0.28), 0 4px 10px rgba(22, 23, 28, 0.14);
  --lp-shadow-orb-light: 0 8px 20px -4px rgba(28, 30, 38, 0.10), 0 2px 6px rgba(28, 30, 38, 0.05);
  --lp-shadow-offer-pill: 0 6px 18px -6px rgba(30, 32, 38, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.65);
}
```

### 1.3 四大标志性丝绸金属 / 全息材质配方（`<MetallicSurface>`）

这套 UI 最抓眼球的质感来自卡片与 Offer 胶囊上的**丝绸褶皱式斜向高光**（curved silk-drape reflections）+ `1px` 镜面描边：

```css
/* Finish A: Warm Champagne Satin（中心主 Credit Card、Credit Use 前卡、Solvane Bank） */
.lp-metal-champagne {
  background:
    radial-gradient(ellipse 95% 60% at 18% 12%, rgba(255, 253, 248, 0.90) 0%, transparent 62%),
    radial-gradient(ellipse 80% 55% at 78% 72%, rgba(246, 240, 228, 0.55) 0%, transparent 60%),
    linear-gradient(132deg, #F4EFE4 0%, #E6DEC9 32%, #F1EBDD 50%, #D9CEB9 74%, #E8E0CF 100%);
  border: 1px solid rgba(255, 253, 248, 0.78);
}

/* Finish B1: Iridescent Pearl Warm（左内侧全息 Credit Card：珠光白 -> 冰蓝 -> 丁香紫 -> 柔桃粉） */
.lp-metal-iridescent-warm {
  background: linear-gradient(
    138deg,
    #F7F8FC 0%, #EEF1F8 28%,
    #D2E4F8 48%, #DDD2F6 64%,
    #F5D5C4 82%, #EFE8F4 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.84);
}

/* Finish B2: Iridescent Pearl Cool（右内侧全息 Credit Card：冷珠光白 -> 冰天蓝 -> 淡紫罗兰） */
.lp-metal-iridescent-cool {
  background: linear-gradient(
    135deg,
    #F5F7FB 0%, #D6E7FA 36%,
    #C8DDF7 52%, #D7CFF5 72%,
    #ECE4F3 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.84);
}

/* Finish C: Cool Brushed Silver（左右外侧 Debit/Silver Card、Credit Use 后卡、Tidora Bank） */
.lp-metal-silver {
  background:
    radial-gradient(ellipse 90% 55% at 22% 18%, rgba(255, 255, 255, 0.92) 0%, transparent 60%),
    linear-gradient(134deg, #F6F7FA 0%, #DCDEE5 34%, #F2F3F7 54%, #CFD2DA 78%, #E6E8EE 100%);
  border: 1px solid rgba(255, 255, 255, 0.82);
}

/* Finish D: Brushed Obsidian Charcoal（Archwell Bank 暗金丝绒胶囊） */
.lp-metal-obsidian {
  background:
    radial-gradient(ellipse 65% 80% at 38% 22%, rgba(115, 117, 126, 0.42) 0%, transparent 62%),
    linear-gradient(132deg, #43444A 0%, #26272B 36%, #4A4C53 56%, #232428 80%, #34353A 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
}
```

---

## 2. 标志性异形内凹几何规范（Liquid Bento Cutouts）

基准画布比例约 `1440 × 940px`，外层瓷白边框内边距 `16–18px`，大三栏比例：**左导航轨 `~8.4%` (`106px`) | 中央主工作区 `~56.4%` (`770px`) | 右侧分析与 Offer 列 `~35.2%` (`470px`)**，栏间距 `16px`。

### 2.1 全界面 5 处异形结构精确盘点

| 位置 | 几何特征 | 关键参数 | 工程实现方案 |
|---|---|---|---|
| **1. 顶部中央搜索刘海槽 (`NotchedHeaderWell`)** | 瓷白顶框在中央向下柔和探出，形成对称 S 曲线凹槽，包裹 `Search accounts` 深色胶囊（内左侧嵌 `46px` 纯白放大镜圆钮） | 槽宽 `~240px`、深 `~66px`；外侧反圆角 `R ≈ 30–32px`，底角正圆角 `R ≈ 34px`；白色呼吸留边 `~6px` | 绝对定位白色 Tab + 双侧 `::before` / `::after` `radial-gradient` 反圆角（见下方代码） |
| **2. 左下大跨度有机 S 曲线凹湾** | 中央主灰底从 `Payment History` 下方（`y ≈ 56%`）不再垂直向下，而是以大型三次贝塞尔 S 曲线向右下方内收，绕开 `Credit Use` 卡片及其右上角悬浮黑圆按钮，再垂直向下形成 `14px` 白色沟槽分隔 `Credit Use` 与 `Credit Score` | S 曲线曲率半径与 `Credit Use` 右上角 `56px` 黑圆钮保持同心圆间距（`~10px` 瓷白通道） | 主容器底层使用响应式 SVG `<path>` 渲染异形背景与光泽描边 |
| **3. `Credit Use` 右上角内凹切角 (`CutoutCard`)** | `~232 × 214px`（外圆角 `28px`）卡片右上角挖出标准圆形内凹口袋，嵌入 `56px` 深炭黑 `↗` 圆钮 | 口袋 `~68 × 68px`，内凹弧 `R ≈ 28px`，肩部圆角 `R ≈ 22px`，白槽通道 `8–10px` | 参数化 `<CutoutCard corner="top-right">` SVG 路径 |
| **4. `Score Growth` 左上角内凹切角 (`CutoutCard`)** | `~470 × 310px`（外圆角 `30px`）卡片左上角挖出内凹口袋，嵌入 `64px` 深炭黑 `↗` 圆钮（带较强悬浮阴影） | 口袋 `~78 × 78px`，内凹弧 `R ≈ 34px`，肩部圆角 `R ≈ 24px`，白槽通道 `10–12px` | 参数化 `<CutoutCard corner="top-left">` SVG 路径 |
| **5. `All factors` 右下角圆钮（关键像素纠偏！）** | **没有外部内凹切角！** 磨砂玻璃边框完整绕过右下角 `26px` 圆角；其内部右下角（`inset: 12px`）嵌套一个 `68px` 纯白浮动 `↗` 圆钮 | `border-radius: 26px` 完整闭合；内部悬浮白圆钮 `68px` | 普通 `<FrostedPanel>` + 绝对定位 `<ActionOrb variant="light" size="lg">` |

### 2.2 框架级可复用实现代码

#### (1) CSS 顶部搜索刘海反圆角（零 SVG 依赖）

```css
.lp-top-notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 14px 10px;
  background: var(--lp-shell-porcelain);
  border-radius: 0 0 34px 34px;
  z-index: 10;
}
.lp-top-notch::before,
.lp-top-notch::after {
  content: "";
  position: absolute;
  top: 0;
  width: 32px;
  height: 32px;
  pointer-events: none;
}
.lp-top-notch::before {
  left: -32px;
  background: radial-gradient(circle at 0 100%, transparent 32px, var(--lp-shell-porcelain) 32.5px);
}
.lp-top-notch::after {
  right: -32px;
  background: radial-gradient(circle at 100% 100%, transparent 32px, var(--lp-shell-porcelain) 32.5px);
}
```

#### (2) 参数化 `<CutoutCard>` SVG 路径生成器（支持任意宽高自适应 + `1px` 连续内凹高光描边）

```ts
export function buildCutoutCardPath(
  w: number,
  h: number,
  corner: 'top-left' | 'top-right',
  r = 30,          // 普通外圆角
  s = 76,          // 内凹口袋尺寸
  f = 24           // 肩部凸圆角半径（内凹弧半径 c = s - f）
): string {
  const c = Math.max(8, s - f);
  if (corner === 'top-left') {
    return [
      `M 0 ${s + f}`,
      `A ${f} ${f} 0 0 1 ${f} ${s}`,
      `L ${s - c} ${s}`,
      `A ${c} ${c} 0 0 0 ${s} ${s - c}`,
      `L ${s} ${f}`,
      `A ${f} ${f} 0 0 1 ${s + f} 0`,
      `L ${w - r} 0`,
      `A ${r} ${r} 0 0 1 ${w} ${r}`,
      `L ${w} ${h - r}`,
      `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
      `L ${r} ${h}`,
      `A ${r} ${r} 0 0 1 0 ${h - r}`,
      `Z`,
    ].join(' ');
  }
  // top-right 水平镜像（用于 Credit Use）
  return [
    `M ${r} 0`,
    `L ${w - s - f} 0`,
    `A ${f} ${f} 0 0 1 ${w - s} ${f}`,
    `L ${w - s} ${s - c}`,
    `A ${c} ${c} 0 0 0 ${w - s + c} ${s}`,
    `L ${w - f} ${s}`,
    `A ${f} ${f} 0 0 1 ${w} ${s + f}`,
    `L ${w} ${h - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
    `L ${r} ${h}`,
    `A ${r} ${r} 0 0 1 0 ${h - r}`,
    `L 0 ${r}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    `Z`,
  ].join(' ');
}
```

### 2.3 左侧垂直导航栏 3 段独立结构
由两道白色瓷质桥接分隔（间距 `10px` 与 `16px`）：
1. **Capsule 1（主功能胶囊，`96px` 宽，`border-radius: 999px`，`#E6E7EB`，内边距 `6px`）**：3 个 `84px` 圆形按钮——激活态炭黑圆钮（2×2 实心方格）、纯白圆钮（双向循环同步）、纯白圆钮（文档）。
2. **Capsule 2（个人资料与品牌胶囊，`96px` 宽）**：顶部 `84px` 圆形头像（外带 `4px` 纯白描边环）→ 居中 `Mitchell John` (`12.5px` SemiBold) / `Sr. Manager` (`10.5px` `#76777D`) → 居中水平细线 (`22px × 1px`, `#C6C7CC`) → 底部 `84px` 纯白圆钮（内置黑色几何品牌徽标）。
3. **Bottom Utility Bay（工具区，`106 × 240px`，`border-radius: 30px`，`#ECEEF2`）**：顶部 `48px` 纯白漏斗圆钮 + `12px` 间距 + 底部 `48 × 126px` 纯白垂直胶囊（顶部 `Settings` 文字 → 居中**竖直**细分割线 `1px × 20px` → 底部 `38px` 浅灰内嵌圆形齿轮按钮）。

---

## 3. 字体体系、视觉图标与 5 卡堆叠结构

### 3.1 字体配对策略（无衬线 + 卡片专属衬线）
- **UI 主字体（Neo-Grotesk Sans）**：`'Inter', 'SF Pro Display', -apple-system, sans-serif`；所有数字强制开启 `font-variant-numeric: tabular-nums`（保证滚动计数与对齐零抖动）。
- **物理卡片专属衬线（Editorial Serif）**：`'Instrument Serif', 'Newsreader', 'Playfair Display', Georgia, serif`（仅 `400` 常规体），专门用于实体卡面的 `"Credit Card"` / `"Debit Card"`，且采用**双色渐弱排版**：首词 `Credit` / `Debit` 为 `#2E2D2B`，次词 `Card` 为 `rgba(46, 45, 43, 0.42)`，制造高端金属蚀刻质感。

| 层级 | 字号 / 行高 | 字重 | 字距 | 示例 |
|---|---|---|---|---|
| Hero H1 | `46px / 1.04` | `600` | `-0.035em` | `Financial Strength` |
| Gauge 主分 | `42px / 1.0` | `600` | `-0.03em` | `680+` |
| 单项大数 | `34px / 1.0` | `600` | `-0.025em` | `3` (`Hard Inquiries`) |
| 货币大数 | `26px / 1.1` | `600` | `-0.025em` | `$137,036`, `$64,100` |
| KPI 条大数 | `23px / 1.1` | `600` | `-0.02em` | `100%`, `0`, `4 years`, `12` |
| 区块标题 | `20px / 1.15` | `600` | `-0.02em` | `Score Growth` |
| Offer 数值 | `19.5px / 1.1` | `600` | `-0.02em` | `14%`, `18 m`, `8%`, `36 m`, `12%`, `12 m` |
| 卡片标题 | `15.5–18px / 1.2` | `600` | `-0.015em` | `Credit Use`, `Credit Score`, `Your cards`, `Credit Offers` |
| 卡面衬线 | `13–15px / 1.1` | `400` Serif | `+0.01em` | `Credit Card`, `Debit Card` |
| 正文/按钮 | `12.5–13px / 1.4` | `400–500` | `-0.005em` | 导航胶囊、说明副文（注意 `Credit Use` 中局部加粗 **`Low use,`** 与 **`credit limit`**） |
| 标注/坐标轴 | `10.5–11.5px / 1.3` | `400` (`Dec` `600`) | `0` | 坐标刻度、年费标签 (`$150 / year` 左、`$130 / year` 右)、底部脚注 |

### 3.2 5 卡中心对称阶梯扇堆（`<LayeredCardStack>`）
全部 5 张卡均 **严格 `0deg` 垂直挺立**，底部齐平插入下方磨砂 KPI 条顶缘之后（形成 `overflow: hidden` 物理卡槽）：
- **Card 3（正中，香槟丝绸，`z: 3`）**：宽 `~196px`，可见高 `~202px`，顶部圆角 `20px`；左上衬线 `Credit Card`、右上品牌徽标、右下向上三弧 NFC 图标。
- **Card 2 & 4（内侧一对，暖/冷全息珠光，`z: 2`）**：宽 `~168px`，可见高 `~164px`（中卡 81%），水平偏移 `±92px`，顶部圆角 `18px`。
- **Card 1 & 5（外侧一对，拉丝冷银，`z: 1`）**：宽 `~148px`，可见高 `~132px`（中卡 65%），水平偏移 `±170px`，顶部圆角 `16px`。左侧外部标注 `Debit Card` / `$150 / year`，右侧外部标注 `Silver Card` / `$130 / year`。

### 3.3 自定义品牌徽标与银行徽章矢量几何
品牌徽标（出现在左侧栏底圆与卡片右上角）是一个 **2×2 切分象限圆**：左上 90° 实心扇形 + 右下 90° 实心扇形 + 右上实心圆点 + 左下纯负空间留白：

```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M14.5 14.5 H2 A12.5 12.5 0 0 1 14.5 2 Z" fill="currentColor" />
  <path d="M17.5 17.5 H30 A12.5 12.5 0 0 1 17.5 30 Z" fill="currentColor" />
  <circle cx="23" cy="9" r="4.6" fill="currentColor" />
</svg>
```
- **3 枚银行圆形徽章（`44px` 圆托）**：`Solvane Bank`（半圆旭日 + 2 条渐短水平水纹）、`Tidora Bank`（双层圆润波浪 `≈`）、`Archwell Bank`（同心双层倒 U 建筑拱门）。
- **全局 UI 图标规范**：`1.5–1.75px` 均匀圆头线条（`stroke-linecap="round"`），全界面高频复用统一的 45° 右上箭头 `↗` 表达「下钻/进入详情」。

---

## 4. 数据可视化微组件解剖

### 4.1 五种完全不同的微型 Sparkline 编码（`<MicroSparkline>`）
这是极易被忽略的高级细节——**5 张 KPI 卡片的微型图表并非同一模板，而是各自匹配语义的 5 种独立视觉编码**：

| 组件 | 数值 | 图表变体 (`variant`) | 像素级构成细节 |
|---|---|---|---|
| `Payment History` | `100%` | `histogram`（右偏细柱直方图） | 15–16 根 `1.5px` 细竖条（间距 `1.5px`）；左侧 ~5 根浅灰矮柱，右侧形成 7–8 根深炭黑高峰簇，最右 2 根快速回落 |
| `Derogatory Marks` | `0` | `zero-ticks`（零基线微刻度） | 16 根统一 `1.5 × 3.5px` 极矮浅暖灰短刻度，直观传达「0 记录 / 平直基线」 |
| `Credit Age` | `4 years` | `dot-matrix`（点阵阶梯图） | **非实心柱！** 由 `2 × 2px` 微方点（间距 `1.5px`）纵向堆叠成约 10 列递增阶梯（左 1 点 → 右 8 点），最右 2–3 列转为深炭黑 |
| `Total Accounts` | `12` | `step-bars`（三阶平台递增柱） | 12–13 根 `1.5–2px` 竖条分 3 个清晰台阶：低灰（~35%）→ 中灰（~60%）→ 高炭黑（~95–100%） |
| `Hard Inquiries` | `3` | `impulse-needles`（稀疏脉冲针图） | 约 15 个基线刻度位置中，12 个为 `4–6px` 淡灰底桩，**恰好 3 根深炭黑高脉冲细针**（高约 `18 / 30 / 14px`）精准映射数值 `3` |

### 4.2 双环半圆信用分仪表盘（`<DualRingArcGauge>`）
- **180° 上半圆**（直径 `~196px`，左端 `300` 在 `180°`，右端 `850` 在 `0°`）。
- **外环连续弧（`r = 96px`）**：未激活灰轨 `3.5px` `#C9CBD1`；激活深炭黑弧 `4.5px` `#333438`（圆头），进度比例 `(680 - 300) / (850 - 300) = 69.1%`，**终点与右侧未激活浅灰余弧之间特意保留 `~5–6px` 断开呼吸间隙**。
- **内环放射刻度（`r = 80–89px`）**：约 **56–60 根**径向短刻度线（长 `9px`，粗 `1.5px`），已达区 `#7D7F87`，未达区 `#C7C9D0`。

### 4.3 细条纹柱状图（`<PinstripeBarChart>`）
- 共 12 个月（`Jan`–`Dec`），**每个月由恰好 5 根等高极细竖条组成**（总计 **60 根细条**，`barWidth: 1.75–2px`，组内间距 `2px`，月间距 `6–8px`）。
- 水平参考线为 `1px dotted rgba(155, 157, 165, 0.28)`（`300 / 400 / 500 / 600 / 700`）。
- `Jan–Nov` 为冷银灰 `#B4B6BD`，`Dec` 为深炭黑 `#333439` 且顶部居中悬浮深色 `680+` 胶囊气泡。

### 4.4 非对称条形码比例条（`<BarcodeRatioBar>`）
- 精确按数值比例切分：`Net Worth ($137,036)` 占 `68.13%` vs `Total Debt ($64,100)` 占 `31.87%`（恒定 `2.14 : 1`）。
- **左侧 Net Worth**：满高 `~30px` 的**高密度细竖条梳齿**（约 `52–56` 根 `1.5px` 竖线，间距 `2px`，`#B2B4BC`）。
- **右侧 Total Debt**：**半高（`~13–14px`，约 45% 高度）且底部基线对齐**的哑光炭黑实心块（圆角 `2–3px`）。

---

## 5. 逐帧动效审计（13.616s 完整时序与物理曲线）

### 5.1 镜头层 vs. 组件层分离原则

> [!WARNING]
> 在做 UI 框架库时，**必须把原视频的「展示镜头动画」和「真实 UI 组件动画」严格拆开**！原视频为了在社交媒体 13 秒内展示局部细节，叠加了 AE 级虚拟摄像机推拉（`1.0x → 2.15x`）、四象限巡航平移以及浅景深虚化（Rack-Focus DoF Blur）。这些**不应写进常规业务组件里**，但可以作为一个可选的 `<ShowcaseStage>` 演示包装器提供给文档站/宣传页。

```mermaid
flowchart TD
    S0["0.0s - 1.2s: 全览静态定格 (1.0x 清晰首尾无缝闭环)"] --> S1["1.2s - 1.8s: 留壳溶隐 (纯透明度分批消隐 + 中卡回收, 1.4s后镜头推进至1.85x)"]
    S1 --> S2["1.85s - 3.0s: Hero与5卡入场 (导航/标题先显 -> 中卡直上 -> 内外两对卡垂直+水平展开 -> Your cards & KPI显)"]
    S2 --> S3["4.5s - 6.5s: 左下区聚焦 (Credit Use双卡扇形展开 + 信用分300->680同步弧线计数 -> 落地触发 +/+12 pts/Good)"]
    S3 --> S4["7.3s - 9.0s: Score Growth聚焦 (60根细条逐根L->R波浪拔高 -> 第60根落地后触发 680+ 胶囊弹出)"]
    S4 --> S5["9.65s - 10.5s: 右下区聚焦 (2.14:1比例条同比例L->R展开 + 3张银行Offer自右向左交错滑入)"]
    S5 --> S6["11.5s - 13.6s: 镜头拉远复位 (2.0x -> 1.0x 景深复清, 零空闲漂移动画, 完美循环)"]
```

### 5.2 八大核心逐帧实测真相（修正肉眼直觉误判）

1. **留壳溶隐 (`1.2s–1.6s`, `~350–400ms`)**：
   - 先于镜头推进启动；所有前景文字/图标/卡片做**纯 `opacity` 消隐（无模糊、无缩放）**，但外框、侧边胶囊凹槽、顶部搜索刘海、左下 S 曲线与环境光场 **100% 保持实体不消失**。唯一带位移动画的是中心香槟卡——一边淡出一边向下滑回卡槽遮罩内。
2. **5 卡中心向外双轴展开 (`1.95s–3.0s`)**：
   - **并非只有 Y 轴上移！** 通过 `2.5s` vs `3.0s` 帧像素对比发现：正中香槟卡纯垂直上滑（`translateY: 100% → 0`）；而**内侧一对**与**外侧一对**是 **`translateY` 上升 + `±translateX` 水平向外扇开**（`2.5s` 时内左卡 `"Credit Car..."` 的字母 `d` 仍被中卡挡住，`3.0s` 才完全滑出）。
   - 全程严格 `0deg` 垂直（无旋转、无缩放回弹），且卡片表面光泽**静态锁定，无扫光动画**。
3. **`Credit Use` 迷你双卡扇形展开 (`4.95s–5.5s`)**：
   - 极易遗漏的微动效！`5.0s` 时迷你卡片呈收拢叠放态（前卡 `~-5°`，后卡藏在背后）；`5.2s–5.5s` 后方白银卡顺时针向右旋转滑出（`translateX: +22px`, `rotate: 0° → +12°`），露出品牌四叶徽标与 NFC 图标，同时前卡微倾至 `-8°`。
4. **`Credit Score` 同步计数 + 终点「三连爆发」(`5.0s–6.5s`)**：
   - 逐帧实测读数：`5.0s = 300` (`p=0.000`) → `5.2s = 454` (`p=0.405`) → `5.5s = 601` (`p=0.792`) → `6.0s = 679` (`p=0.997`) → `6.5s = 680+` (`p=1.000`)。
   - 完全符合高阻尼减速曲线 $p(t) \approx 1 - (1 - u)^{2.7}$（约 `1050–1100ms`），主数字、外弧 `stroke-dashoffset` 与内圈刻度**共享同一归一化进度**，且进度前端带有约 `5–6` 根羽化过渡刻度。
   - **关键节奏设计**：在 `679` 时仍不显示 `+`、`+12 pts` 和 `Good`；直到读数精准停稳 `680` 的瞬间（`p === 1`），三者同步弹出完成收尾仪式感！
5. **`Score Growth` 60 根细条「单根波浪」(`7.35s–9.0s`)**：
   - **并非按月整块升起！** `7.8s` 与 `8.5s` 帧清楚拍到每个月内部 5 根细条呈现从左向右倾斜下降的波峰斜坡，证明是以 **单根细条为单位 `15–18ms` 连续交错（`scaleY: 0 → 1`，`transform-origin: bottom`）**。
   - `Dec` 的 5 根柱子从诞生起就是深炭黑（无中途变色）；悬浮 `680+` 深色胶囊同样作为**终点 Payoff**，等第 60 根柱子完全站稳后才弹出。
6. **`Net Worth / Total Debt` 同比例伸缩条 (`9.65s–10.35s`)**：
   - 金额数字 `$137,036` 与 `$64,100` **不做计数滚动**（始终静态）。
   - 下方双段比例条整体自左向右展开（`9.8s` 约 `32%` 宽 → `10.0s` 约 `81%` 宽 → `10.5s` `100%` 宽），展开全程中左侧灰梳齿与右侧黑实心块始终保持 **`2.14 : 1` 恒定比例**。
7. **`Credit Offers` 银行胶囊水平右入交错 (`9.85s–10.5s`)**：
   - **不是自下而上！** 而是干净利落的**自右向左水平滑入 + 透明度渐显**（`translateX: +48px → 0`, `opacity: 0 → 1`），按 `Solvane` → `Tidora` → `Archwell` 自上而下延迟 `100–120ms` 依次归位；无缩放、无 Y 轴位移、无金属流光扫描。
8. **绝对克制的静止态 (`12.5s–13.6s` & `0.0s–1.2s`)**：
   - 所有组件落位后**零无意义呼吸/漂浮/扫光循环动画**，保持瑞士精密仪表的静谧高级感。

### 5.3 生产级动效原语表（可直接导出为 `motionTokens.ts`）

```ts
export const lpMotion = {
  ease: {
    fluidOut: [0.22, 1, 0.36, 1] as const,      // 主力顺滑减速（仪表盘、柱状图、比例条）
    snappyOut: [0.16, 1, 0.3, 1] as const,      // 卡片展开、Offer 水平滑入、Payoff 徽章弹出
    dissolve: [0.4, 0, 0.2, 1] as const,        // 留壳内容溶隐切换
  },
  spring: {
    cardDeck: { type: 'spring', stiffness: 180, damping: 24, mass: 1 },
    miniFan:  { type: 'spring', stiffness: 210, damping: 22 },
    badgePop: { type: 'spring', stiffness: 320, damping: 26 },
  },
  primitives: {
    shellDissolve: { duration: 0.35, staggerZone: 0.04 },
    chromeFadeIn:  { duration: 0.35, staggerTier: 0.10 },
    cardStack:     { duration: 0.60, tierStagger: 0.16, innerOffsetX: 24, outerOffsetX: 48 },
    miniCardFan:   { duration: 0.52, frontRotate: [-5, -8], rearRotate: [0, 12], rearOffsetX: [0, 22] },
    radialGauge:   { duration: 1.08, powerOut: 2.7, payoffDelay: 0.04, payoffDuration: 0.28 },
    pinstripeWave: { barDuration: 0.40, barStagger: 0.016, calloutDuration: 0.25 },
    splitRatioBar: { duration: 0.68 },
    offerSlideRow: { duration: 0.45, rowStagger: 0.11, offsetX: 48 },
  },
} as const;
```

---

## 6. 自有 UI 框架库架构设计建议

如果要把这套风格打造成真正可复用、可扩展、主题化的自有组件库（而非一次性仪表盘页面），建议按 **5 层包结构**组织：

| 分层 | 核心原语 / 组件 | 职责 |
|---|---|---|
| **1. Tokens & Theme** | `tokens.css`, `materials.css`, `motion.ts` | 瓷白外壳、4 层环境光、磨砂玻璃、4 种丝绸金属材质、5 级阴影、排版与动效曲线（预留 `data-theme="porcelain-light" \| "obsidian-dark"` 扩展口） |
| **2. Sculpted Layout** | `<LiquidShell>`, `<RailSidebar>`, `<RailCapsule>`, `<NotchedHeroWell>`, `<CutoutCard>`, `<FrostedPanel>` | 封装最难写的**反圆角刘海槽**、**参数化 SVG 内凹切角容器**、**磨砂光边容器**，让业务层像写普通布局一样组合异形界面 |
| **3. Surfaces & Controls** | `<MetallicSurface>`, `<ActionOrb>`, `<SegmentedPillTabs>`, `<NotchSearchInput>`, `<StatusBadge>`, `<OfferCapsule>` | 哑光炭黑/纯白悬浮 `↗` 圆钮、顶部胶囊切换、内嵌放大镜搜索胶囊、丝绸金属列表行 |
| **4. Signature Cards** | `<LayeredCardStack>`, `<MiniCardFan>`, `<KpiStrip>` | 5 卡中心向外双轴展开 + Hover 抽卡交互、迷你双卡扇形展开、带穿透辉光的磨砂 KPI 横条 |
| **5. Data Viz & Motion** | `<MicroSparkline>`, `<DualRingArcGauge>`, `<PinstripeBarChart>`, `<BarcodeRatioBar>`, `<ShellTransition>` | 5 种微图表、带「同步计数 + 终点 Payoff」的半圆仪表盘、60 根单根波浪柱图、恒定比例条形码对比条、留壳溶隐路由切换容器 |
