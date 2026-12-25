# Liquid Porcelain UI (`@liquid-porcelain/ui`)

A reusable **React + TypeScript + Tailwind CSS + Framer Motion** UI component library and 1:1 interactive implementation of the **Financial Strength** sculpted porcelain & silk-metallic dashboard.

## Features

- **4-Tier Physical Material System** (`src/lib/styles/tokens.css`, `materials.css`)
  - Studio backdrop, Liquid Porcelain outer shell (`44px` radius, `1.5px` specular rim), 4-layer directional ambient studio light field (including warm champagne bleed), `22px` frosted glass panels, matte graphite controls, and 5 satin metallic/holographic finishes (`champagne`, `iridescent-warm`, `iridescent-cool`, `silver`, `obsidian`).
  - Built-in **Porcelain Light** (1:1 original) and **Obsidian Ceramic Dark** themes via `data-lp-theme`.
- **Sculpted Concave Bento Geometry** (`src/lib/primitives/`)
  - `<LiquidShell>`, `<NotchedHeroWell>` (top-center concave search notch + responsive SVG sweeping bottom-left S-curve bay), `<CutoutCard>` (parametric `ResizeObserver` SVG concave corner pockets with continuous `1px` specular border), `<RailSidebar>`, `<FrostedPanel>`, `<MetallicSurface>`, `<ActionOrb>`, `<SegmentedPillTabs>`, `<NotchSearchInput>`, `<StatusBadge>`.
- **Signature Cards & Data Visualizations** (`src/lib/components/`, `src/lib/charts/`)
  - `<LayeredCardStack>`: 5-card upright pyramid clipped behind a frosted shelf with center-outward 2-axis entrance (`0ms -> 160ms -> 320ms`), hover lift, and click-to-inspect modal.
  - `<MiniCardFan>`: 2-card fan-split entrance (`-5deg -> -8deg`, `0deg -> +12deg, +22px`) + hover spread.
  - `<DualRingArcGauge>`: 180° semicircle dual-ring gauge with single-clock Power(2.7) animation, 5-tick feathered leading tip, intentional split-gap remainder arc, and synchronized completion payoff (`+`, `+12 pts`, `Good` badge).
  - `<PinstripeBarChart>`: 60 ultra-thin vertical hairlines (5 bars/month × 12 months) with `16ms` per-bar L→R wave, completion-payoff callout pill, and live hover/timeframe switching.
  - `<MicroSparkline>`: All 5 distinct KPI encodings (`histogram`, `zero-ticks`, `dot-matrix`, `step-bars`, `impulse-needles`).
  - `<BarcodeRatioBar>`: Full-height hairline comb vs. bottom-aligned half-height matte charcoal block expanding at constant ratio.
  - `<OfferCapsule>` & `<ShellTransition>`: Right-to-left staggered satin bank pills + shell-preserving content dissolve transitions.

## Quick Start

```bash
npm install
npm run dev
```

## Build Application & Standalone UI Library

```bash
# Typecheck + build demo site
npm run build

# Build reusable ESM/UMD library bundle + TypeScript declarations into dist-lib/
npm run build:lib
```

## Library Usage Example

```tsx
import '@liquid-porcelain/ui/styles.css';
import {
  LiquidShell,
  CutoutCard,
  ActionOrb,
  DualRingArcGauge,
  PinstripeBarChart,
} from '@liquid-porcelain/ui';

export function Example() {
  return (
    <LiquidShell theme="porcelain">
      <CutoutCard
        corner="top-left"
        radius={30}
        notchSize={76}
        orb={<ActionOrb variant="dark" size="lg" ariaLabel="Expand" />}
      >
        <DualRingArcGauge score={680} deltaLabel="+12 pts" />
      </CutoutCard>
    </LiquidShell>
  );
}
```
