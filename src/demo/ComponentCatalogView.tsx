import React, { useState } from 'react';
import {
  ActionOrb,
  BankEmblem,
  BarcodeRatioBar,
  BrandMark,
  CutoutCard,
  DualRingArcGauge,
  FrostedPanel,
  LiquidShell,
  MetallicSurface,
  MicroSparkline,
  MiniCardFan,
  NotchSearchInput,
  OfferCapsule,
  PinstripeBarChart,
  ReplayIcon,
  SegmentedPillTabs,
  StatusBadge,
  type CutoutCorner,
  type LiquidTheme,
  type MetallicFinish,
  type MicroSparklineVariant,
} from '@lib/index';
import { CREDIT_OFFERS, SCORE_GROWTH_DATA } from './data/financialData';

export interface ComponentCatalogViewProps {
  theme: LiquidTheme;
  reducedMotion: boolean;
}

const FINISH_LIST: { id: MetallicFinish; label: string; desc: string }[] = [
  { id: 'champagne', label: 'Warm Champagne Satin', desc: 'Center Credit Card · Solvane Bank' },
  { id: 'iridescent-warm', label: 'Iridescent Warm Pearl', desc: 'Peach · Lilac · Ice diagonal bands' },
  { id: 'iridescent-cool', label: 'Iridescent Cool Pearl', desc: 'Ice-Blue · Periwinkle · Blush' },
  { id: 'silver', label: 'Brushed Silver Platinum', desc: 'Debit/Silver Cards · Tidora Bank' },
  { id: 'obsidian', label: 'Brushed Obsidian Satin', desc: 'Archwell Bank · Matte Charcoal' },
];

const SPARKLINE_LIST: { variant: MicroSparklineVariant; title: string; value: string }[] = [
  { variant: 'histogram', title: 'Histogram', value: '100%' },
  { variant: 'zero-ticks', title: 'Zero Ticks', value: '0' },
  { variant: 'dot-matrix', title: 'Dot Matrix', value: '4 years' },
  { variant: 'step-bars', title: 'Step Bars', value: '12' },
  { variant: 'impulse-needles', title: 'Impulse Needles', value: '3' },
];

/**
 * Interactive UI Framework Library Sandbox allowing developers to inspect,
 * configure, and test every reusable primitive in `@liquid-porcelain/ui`.
 */
export const ComponentCatalogView: React.FC<ComponentCatalogViewProps> = ({
  theme,
  reducedMotion,
}) => {
  const isDark = theme === 'obsidian';

  // CutoutCard Sandbox Controls
  const [cutoutCorner, setCutoutCorner] = useState<CutoutCorner>('top-left');
  const [notchSize, setNotchSize] = useState(76);
  const [cardRadius, setCardRadius] = useState(30);

  // Gauge Sandbox Controls
  const [gaugeScore, setGaugeScore] = useState(680);
  const [gaugeReplay, setGaugeReplay] = useState(0);

  // Pinstripe Chart Controls
  const [barsPerGroup, setBarsPerGroup] = useState(5);
  const [chartReplay, setChartReplay] = useState(0);

  // Ratio Bar Controls
  const [netWorthVal, setNetWorthVal] = useState(137036);
  const [debtVal, setDebtVal] = useState(64100);
  const [ratioReplay, setRatioReplay] = useState(0);

  // Controls Preview
  const [demoTab, setDemoTab] = useState<'design' | 'motion' | 'tokens'>('design');
  const [demoSearch, setDemoSearch] = useState('');
  const [miniFanReplay, setMiniFanReplay] = useState(0);

  return (
    <LiquidShell theme={theme} withStudioBackdrop={false} shellClassName="p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--lp-glass-divider)] pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-[11.5px] font-medium text-[var(--lp-ink-muted)]">
            <BrandMark size={16} className="text-[var(--lp-ink-primary)]" />
            <span>@liquid-porcelain/ui · v1.0.0</span>
          </div>
          <h1 className="mt-2 text-[32px] sm:text-[38px] font-semibold leading-tight tracking-[-0.03em] text-[var(--lp-ink-primary)]">
            Component Library & Motion Sandbox
          </h1>
          <p className="mt-1.5 max-w-[600px] text-[13px] text-[var(--lp-ink-muted)]">
            Interactive specification of all sculpted layout primitives, 4-tier metallic & frosted
            materials, 5 micro-data visualizations, and video-verified Framer Motion curves.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge variant="dark" size="md">
            React 18 + TS
          </StatusBadge>
          <StatusBadge variant="light" size="md">
            Framer Motion
          </StatusBadge>
        </div>
      </div>

      {/* Grid of Interactive Primitive Sections */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Parametric <CutoutCard> Live Builder */}
        <div className="lp-hero-ambient rounded-[32px] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                1. Parametric &lt;CutoutCard /&gt;
              </h2>
              <p className="text-[11.5px] text-[var(--lp-ink-muted)]">
                ResizeObserver SVG path with continuous 1px concave border highlight
              </p>
            </div>
            <StatusBadge variant="light" size="xs">
              SVG Path
            </StatusBadge>
          </div>

          <div className="mt-5">
            <CutoutCard
              corner={cutoutCorner}
              radius={cardRadius}
              notchSize={notchSize}
              shoulderRadius={Math.round(notchSize * 0.3)}
              isDark={isDark}
              tone="panel"
              className="h-[190px] w-full"
              contentClassName="flex flex-col justify-center items-center text-center p-6"
              orb={
                <ActionOrb
                  variant="dark"
                  size={notchSize >= 74 ? 'lg' : 'md'}
                  ariaLabel="Cutout pocket action"
                />
              }
            >
              <span className="text-[15px] font-semibold text-[var(--lp-ink-primary)]">
                corner=&quot;{cutoutCorner}&quot;
              </span>
              <span className="lp-tabular mt-1 text-[11.5px] text-[var(--lp-ink-muted)]">
                radius={cardRadius}px · notchSize={notchSize}px
              </span>
            </CutoutCard>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as CutoutCorner[]).map(
                (c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCutoutCorner(c)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                      cutoutCorner === c ? 'lp-graphite' : 'lp-surface-white'
                    }`}
                  >
                    {c}
                  </button>
                )
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <label className="block">
                <span className="text-[var(--lp-ink-muted)]">Notch Size ({notchSize}px)</span>
                <input
                  type="range"
                  min={58}
                  max={92}
                  value={notchSize}
                  onChange={(e) => setNotchSize(Number(e.target.value))}
                  className="mt-1 w-full accent-[#2c2d31]"
                />
              </label>
              <label className="block">
                <span className="text-[var(--lp-ink-muted)]">Corner Radius ({cardRadius}px)</span>
                <input
                  type="range"
                  min={16}
                  max={40}
                  value={cardRadius}
                  onChange={(e) => setCardRadius(Number(e.target.value))}
                  className="mt-1 w-full accent-[#2c2d31]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* 2. <MetallicSurface> 5-Finish Material Swatch Deck */}
        <div className="lp-well-panel rounded-[32px] border border-[var(--lp-glass-border)] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                2. &lt;MetallicSurface /&gt; Materials
              </h2>
              <p className="text-[11.5px] text-[var(--lp-ink-muted)]">
                Hover swatches to test pointer-reactive silk sheen & curved drape layers
              </p>
            </div>
            <StatusBadge variant="dark" size="xs">
              5 Finishes
            </StatusBadge>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {FINISH_LIST.map((item) => (
              <MetallicSurface
                key={item.id}
                finish={item.id}
                withSilkWave
                interactiveSheen
                className="rounded-[20px] p-4 shadow-[var(--lp-shadow-offer-pill)]"
              >
                <div className={item.id === 'obsidian' ? 'text-white' : 'text-[#18181B]'}>
                  <div className="flex items-center justify-between">
                    <span className="lp-card-serif text-[15px]">
                      Credit <span className="opacity-45">Card</span>
                    </span>
                    <BrandMark size={13} />
                  </div>
                  <div className="mt-4 text-[12px] font-semibold">{item.label}</div>
                  <div className="text-[10.5px] opacity-65">{item.desc}</div>
                </div>
              </MetallicSurface>
            ))}
          </div>
        </div>

        {/* 3. <DualRingArcGauge> Live Power(2.7) Scrubber */}
        <div className="lp-well-panel rounded-[32px] border border-[var(--lp-glass-border)] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                3. &lt;DualRingArcGauge /&gt;
              </h2>
              <p className="text-[11.5px] text-[var(--lp-ink-muted)]">
                Power(2.7) single-clock driver + 5-tick feathered tip + split-gap remainder arc
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGaugeReplay((k) => k + 1)}
              className="lp-surface-white inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium cursor-pointer"
            >
              <ReplayIcon size={12} /> Replay
            </button>
          </div>

          <FrostedPanel className="mt-5 flex flex-col items-center py-6">
            <DualRingArcGauge
              score={gaugeScore}
              delayMs={80}
              replayKey={gaugeReplay}
              reducedMotion={reducedMotion}
            />
          </FrostedPanel>

          <div className="mt-4">
            <div className="flex justify-between text-[11.5px]">
              <span className="text-[var(--lp-ink-muted)]">Score Value</span>
              <span className="lp-tabular font-semibold text-[var(--lp-ink-primary)]">
                {gaugeScore} / 850
              </span>
            </div>
            <input
              type="range"
              min={300}
              max={850}
              value={gaugeScore}
              onChange={(e) => setGaugeScore(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#2c2d31]"
            />
          </div>
        </div>

        {/* 4. <PinstripeBarChart> 60-Hairline Wave Sandbox */}
        <div className="lp-well-panel rounded-[32px] border border-[var(--lp-glass-border)] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                4. &lt;PinstripeBarChart /&gt;
              </h2>
              <p className="text-[11.5px] text-[var(--lp-ink-muted)]">
                Individual 16ms per-hairline wave + completion-payoff callout + hover tracking
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChartReplay((k) => k + 1)}
              className="lp-surface-white inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium cursor-pointer"
            >
              <ReplayIcon size={12} /> Replay Wave
            </button>
          </div>

          <div className="mt-5 rounded-[24px] bg-[var(--lp-shell-solid)]/60 p-4">
            <PinstripeBarChart
              data={SCORE_GROWTH_DATA['1y']}
              barsPerGroup={barsPerGroup}
              startDelay={0.05}
              waveKey={`${chartReplay}-${barsPerGroup}`}
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-[11.5px]">
            <span className="text-[var(--lp-ink-muted)]">
              Hairlines per month: <strong className="text-[var(--lp-ink-primary)]">{barsPerGroup}</strong>{' '}
              ({barsPerGroup * 12} total bars)
            </span>
            <div className="flex gap-1.5">
              {[3, 5, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setBarsPerGroup(n);
                    setChartReplay((k) => k + 1);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer ${
                    barsPerGroup === n ? 'lp-graphite' : 'lp-surface-white'
                  }`}
                >
                  {n}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5. <MicroSparkline> 5-Encoding Matrix + <BarcodeRatioBar> */}
        <div className="lp-well-panel rounded-[32px] border border-[var(--lp-glass-border)] p-6">
          <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
            5. Micro-Data Visualizations
          </h2>
          <p className="text-[11.5px] text-[var(--lp-ink-muted)]">
            All 5 distinct KPI sparkline encodings + asymmetric Barcode Ratio Bar
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {SPARKLINE_LIST.map((sp) => (
              <FrostedPanel key={sp.variant} className="rounded-[18px] p-3.5">
                <div className="text-[10.5px] text-[var(--lp-ink-muted)]">{sp.title}</div>
                <div className="mt-2.5 flex items-end justify-between gap-2">
                  <span className="lp-tabular text-[17px] font-semibold text-[var(--lp-ink-primary)]">
                    {sp.value}
                  </span>
                  <MicroSparkline variant={sp.variant} />
                </div>
              </FrostedPanel>
            ))}
          </div>

          <div className="mt-5 rounded-[22px] bg-[var(--lp-shell-solid)]/60 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[var(--lp-ink-primary)]">
                &lt;BarcodeRatioBar /&gt;
              </span>
              <button
                type="button"
                onClick={() => setRatioReplay((k) => k + 1)}
                className="lp-surface-white inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-medium cursor-pointer"
              >
                <ReplayIcon size={11} /> Expand
              </button>
            </div>
            <BarcodeRatioBar
              primaryValue={netWorthVal}
              secondaryValue={debtVal}
              startDelay={0.05}
              replayKey={ratioReplay}
              reducedMotion={reducedMotion}
            />
            <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
              <label>
                <span className="text-[var(--lp-ink-muted)]">
                  Net Worth (${netWorthVal.toLocaleString()})
                </span>
                <input
                  type="range"
                  min={20000}
                  max={250000}
                  step={5000}
                  value={netWorthVal}
                  onChange={(e) => setNetWorthVal(Number(e.target.value))}
                  className="mt-1 w-full accent-[#2c2d31]"
                />
              </label>
              <label>
                <span className="text-[var(--lp-ink-muted)]">
                  Total Debt (${debtVal.toLocaleString()})
                </span>
                <input
                  type="range"
                  min={10000}
                  max={180000}
                  step={5000}
                  value={debtVal}
                  onChange={(e) => setDebtVal(Number(e.target.value))}
                  className="mt-1 w-full accent-[#2c2d31]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* 6. Controls, Orbs, MiniCardFan, Brand Marks & Offer Capsules */}
        <div className="lp-well-panel rounded-[32px] border border-[var(--lp-glass-border)] p-6">
          <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
            6. Interactive Controls, Orbs & Marks
          </h2>
          <p className="text-[11.5px] text-[var(--lp-ink-muted)]">
            Spring pills, notch search, ActionOrbs, MiniCardFan, and Bank Emblems
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <SegmentedPillTabs
              layoutGroupId="lp-sandbox-tabs"
              value={demoTab}
              onChange={(v) => setDemoTab(v as 'design' | 'motion' | 'tokens')}
              options={[
                { value: 'design', label: 'Design' },
                { value: 'motion', label: 'Motion' },
                { value: 'tokens', label: 'Tokens' },
              ]}
            />
            <NotchSearchInput
              value={demoSearch}
              onChange={setDemoSearch}
              placeholder="Search tokens"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--lp-shell-solid)]/60 p-4">
            <div className="flex items-center gap-3">
              <ActionOrb variant="dark" size="lg" ariaLabel="Dark large orb" />
              <ActionOrb variant="dark" size="md" ariaLabel="Dark medium orb" />
              <ActionOrb variant="light" size="md" ariaLabel="Light medium orb" />
              <ActionOrb variant="light" size="xs" ariaLabel="Light small orb" />
            </div>

            <div className="flex items-center gap-3 text-[var(--lp-ink-primary)]">
              <span className="lp-surface-white flex h-11 w-11 items-center justify-center rounded-full">
                <BrandMark size={20} />
              </span>
              <span className="lp-surface-white flex h-11 w-11 items-center justify-center rounded-full">
                <BankEmblem name="solvane" size={19} />
              </span>
              <span className="lp-surface-white flex h-11 w-11 items-center justify-center rounded-full">
                <BankEmblem name="tidora" size={19} />
              </span>
              <span className="lp-surface-white flex h-11 w-11 items-center justify-center rounded-full">
                <BankEmblem name="archwell" size={19} />
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMiniFanReplay((k) => k + 1)}
              className="cursor-pointer"
              title="Click to replay MiniCardFan spread"
            >
              <MiniCardFan replayKey={miniFanReplay} reducedMotion={reducedMotion} />
            </button>
          </div>

          <div className="mt-4">
            <OfferCapsule
              offer={CREDIT_OFFERS[0]}
              index={0}
              startDelay={0.05}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>
    </LiquidShell>
  );
};
