import React, { useState } from 'react';
import {
  BentoGridIcon,
  LayersIcon,
  MoonIcon,
  ReplayIcon,
  SunIcon,
  type LiquidTheme,
} from '@lib/index';
import { ComponentCatalogView } from '@demo/ComponentCatalogView';
import { FinancialStrengthDashboard } from '@demo/FinancialStrengthDashboard';

type AppMode = 'dashboard' | 'catalog';

export const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('dashboard');
  const [theme, setTheme] = useState<LiquidTheme>('porcelain');
  const [replayKey, setReplayKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  return (
    <div
      data-lp-theme={theme}
      className="lp-studio-canvas min-h-screen w-full flex flex-col items-center px-3 pb-10 pt-4 sm:px-6 sm:pt-6 transition-colors duration-300"
    >
      {/* Minimal Studio Floating Dock (outside the 1:1 dashboard chassis so UI stays uncluttered) */}
      <nav
        aria-label="Workspace mode switcher"
        className="lp-glass mb-4 flex flex-wrap items-center justify-center gap-1.5 rounded-full p-1.5 shadow-[var(--lp-shadow-orb-light)]"
      >
        <button
          type="button"
          onClick={() => setMode('dashboard')}
          className={`inline-flex h-[34px] items-center gap-1.5 rounded-full px-4 text-[12px] font-medium transition-all cursor-pointer ${
            mode === 'dashboard'
              ? 'lp-graphite shadow-sm'
              : 'text-[var(--lp-ink-secondary)] hover:text-[var(--lp-ink-primary)]'
          }`}
        >
          <BentoGridIcon size={13} />
          1:1 Financial Strength
        </button>

        <button
          type="button"
          onClick={() => setMode('catalog')}
          className={`inline-flex h-[34px] items-center gap-1.5 rounded-full px-4 text-[12px] font-medium transition-all cursor-pointer ${
            mode === 'catalog'
              ? 'lp-graphite shadow-sm'
              : 'text-[var(--lp-ink-secondary)] hover:text-[var(--lp-ink-primary)]'
          }`}
        >
          <LayersIcon size={13} />
          UI Library Sandbox
        </button>

        <span className="mx-1 h-4 w-[1px] bg-[var(--lp-glass-divider)]" />

        {mode === 'dashboard' && (
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex h-[34px] items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium text-[var(--lp-ink-secondary)] hover:bg-[var(--lp-white-surface)]/70 hover:text-[var(--lp-ink-primary)] transition-colors cursor-pointer"
          >
            <ReplayIcon size={13} />
            Replay Motion
          </button>
        )}

        <button
          type="button"
          aria-label="Toggle theme"
          onClick={() => setTheme((t) => (t === 'porcelain' ? 'obsidian' : 'porcelain'))}
          className="inline-flex h-[34px] items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium text-[var(--lp-ink-secondary)] hover:bg-[var(--lp-white-surface)]/70 hover:text-[var(--lp-ink-primary)] transition-colors cursor-pointer"
        >
          {theme === 'porcelain' ? <MoonIcon size={13} /> : <SunIcon size={13} />}
          {theme === 'porcelain' ? 'Obsidian' : 'Porcelain'}
        </button>
      </nav>

      {/* Main Content Container */}
      <main className="flex w-full justify-center">
        {mode === 'dashboard' ? (
          <FinancialStrengthDashboard
            theme={theme}
            onThemeChange={setTheme}
            replayKey={replayKey}
            onReplay={() => setReplayKey((k) => k + 1)}
            reducedMotion={reducedMotion}
            onReducedMotionChange={setReducedMotion}
          />
        ) : (
          <ComponentCatalogView theme={theme} reducedMotion={reducedMotion} />
        )}
      </main>
    </div>
  );
};

export default App;
