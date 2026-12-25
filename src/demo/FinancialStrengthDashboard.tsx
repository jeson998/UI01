import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ActionOrb,
  BarcodeRatioBar,
  CheckIcon,
  CutoutCard,
  DualRingArcGauge,
  FrostedPanel,
  KpiStrip,
  LayeredCardStack,
  LiquidShell,
  MetallicSurface,
  MicroSparkline,
  MiniCardFan,
  MiniCardGlyph,
  ModalSheet,
  NotchedHeroWell,
  NotchSearchInput,
  OfferCapsule,
  PinstripeBarChart,
  PlusIcon,
  RailSidebar,
  SegmentedPillTabs,
  ShellTransition,
  StatusBadge,
  lpEase,
  type CreditOfferItem,
  type KpiMetricItem,
  type LiquidTheme,
  type MetallicFinish,
  type RailNavId,
  type SearchSuggestion,
  type StackCardItem,
} from '@lib/index';
import {
  BALANCE_BREAKDOWN,
  CREDIT_OFFERS,
  INITIAL_CARDS,
  KPI_METRICS,
  RECENT_TRANSFERS,
  SCORE_GROWTH_DATA,
  USER_PROFILE,
  type GrowthTimeframe,
} from './data/financialData';

type HeaderTab = 'overview' | 'credits' | 'money';

export interface FinancialStrengthDashboardProps {
  theme: LiquidTheme;
  onThemeChange: (theme: LiquidTheme) => void;
  replayKey: number;
  onReplay: () => void;
  reducedMotion: boolean;
  onReducedMotionChange: (value: boolean) => void;
}

function getScoreBand(score: number): { label: string; delta: string } {
  if (score >= 760) return { label: 'Excellent', delta: '+24 pts' };
  if (score >= 660) return { label: 'Good', delta: '+12 pts' };
  if (score >= 580) return { label: 'Fair', delta: '+5 pts' };
  return { label: 'Building', delta: '-4 pts' };
}

function formatCurrency(val: number): string {
  return `$${val.toLocaleString('en-US')}`;
}

export const FinancialStrengthDashboard: React.FC<FinancialStrengthDashboardProps> = ({
  theme,
  onThemeChange,
  replayKey,
  onReplay,
  reducedMotion,
  onReducedMotionChange,
}) => {
  const isDark = theme === 'obsidian';

  // Navigation & View States
  const [railNav, setRailNav] = useState<RailNavId>('dashboard');
  const [headerTab, setHeaderTab] = useState<HeaderTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeframe, setTimeframe] = useState<GrowthTimeframe>('1y');
  const [chartWaveKey, setChartWaveKey] = useState(0);

  // Interactive Financial State
  const [cards, setCards] = useState<StackCardItem[]>(INITIAL_CARDS);
  const [creditScore, setCreditScore] = useState(680);
  const [scorePayoffReady, setScorePayoffReady] = useState(reducedMotion);
  const [creditUseHovered, setCreditUseHovered] = useState(false);
  const [maxAprFilter, setMaxAprFilter] = useState<number>(20);
  const [isDissolving, setIsDissolving] = useState(false);

  // Modals / Popovers
  const [selectedCard, setSelectedCard] = useState<StackCardItem | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<CreditOfferItem | null>(null);
  const [selectedKpi, setSelectedKpi] = useState<KpiMetricItem | null>(null);
  const [addCardOpen, setAddCardOpen] = useState(false);
  const [simulatorOpen, setSimulatorOpen] = useState(false);
  const [balanceOpen, setBalanceOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Add Card Form State
  const [newCardLabel, setNewCardLabel] = useState('Obsidian Reserve');
  const [newCardFinish, setNewCardFinish] = useState<MetallicFinish>('champagne');
  const [newCardFee, setNewCardFee] = useState('$190 / year');

  // Offer Calculator State
  const [loanAmount, setLoanAmount] = useState(18000);
  const [offerAppliedId, setOfferAppliedId] = useState<string | null>(null);

  const scoreBand = getScoreBand(creditScore);

  // Derived Credit Utilization % from live cards
  const { utilizationPct, totalBalance, totalLimit } = useMemo(() => {
    const bal = cards.reduce((sum, c) => sum + c.balance, 0);
    const lim = Math.max(1, cards.reduce((sum, c) => sum + c.limit, 0));
    const pct = Math.round((bal / lim) * 100);
    return { utilizationPct: pct, totalBalance: bal, totalLimit: lim };
  }, [cards]);

  // Filtered offers
  const visibleOffers = useMemo(
    () => CREDIT_OFFERS.filter((o) => o.rateValue <= maxAprFilter),
    [maxAprFilter]
  );

  // Live search suggestions across cards, offers & KPI factors
  const searchSuggestions = useMemo<SearchSuggestion[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    const pool: SearchSuggestion[] = [
      ...cards.map((c) => ({
        id: `s-${c.id}`,
        title: `${c.label} •••• ${c.last4}`,
        subtitle: `${c.tier} · ${c.annualFee}`,
        meta: formatCurrency(c.balance),
        category: 'Card',
      })),
      ...CREDIT_OFFERS.map((o) => ({
        id: `s-${o.id}`,
        title: `${o.bankLine1} ${o.bankLine2}`,
        subtitle: `Period ${o.period} · Up to ${formatCurrency(o.maxAmount)}`,
        meta: o.rate,
        category: 'Offer',
      })),
      ...KPI_METRICS.map((k) => ({
        id: `s-${k.id}`,
        title: k.label,
        subtitle: `${k.impact} score impact`,
        meta: k.value,
        category: 'Factor',
      })),
    ];

    if (!q) return pool.slice(0, 5);
    return pool.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery, cards]);

  const handleSelectSuggestion = (item: SearchSuggestion) => {
    const card = cards.find((c) => `s-${c.id}` === item.id);
    if (card) {
      setSelectedCard(card);
      setSearchQuery('');
      return;
    }
    const offer = CREDIT_OFFERS.find((o) => `s-${o.id}` === item.id);
    if (offer) {
      setSelectedOffer(offer);
      setLoanAmount(Math.min(18000, offer.maxAmount));
      setSearchQuery('');
      return;
    }
    const kpi = KPI_METRICS.find((k) => `s-${k.id}` === item.id);
    if (kpi) {
      setSelectedKpi(kpi);
      setSearchQuery('');
    }
  };

  const handleTimeframeChange = (tf: GrowthTimeframe) => {
    setTimeframe(tf);
    setChartWaveKey((k) => k + 1);
  };

  const handleTriggerReplay = () => {
    if (reducedMotion) {
      onReplay();
      return;
    }
    // Faithful video t=1.2s-1.6s Shell-Preserving Dissolve followed by fresh entrance
    setIsDissolving(true);
    setScorePayoffReady(false);
    setTimeout(() => {
      setIsDissolving(false);
      setChartWaveKey((k) => k + 1);
      onReplay();
    }, 360);
  };

  const handleToggleFreezeCard = (cardId: string) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, frozen: !c.frozen } : c))
    );
    setSelectedCard((prev) =>
      prev && prev.id === cardId ? { ...prev, frozen: !prev.frozen } : prev
    );
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    const last4 = String(Math.floor(1000 + Math.random() * 9000));
    const created: StackCardItem = {
      id: `card-${Date.now()}`,
      titlePrimary: newCardFinish === 'silver' ? 'Silver' : 'Credit',
      titleSecondary: 'Card',
      label: newCardLabel.trim() || 'Custom Reserve',
      annualFee: newCardFee.trim() || '$150 / year',
      finish: newCardFinish,
      last4,
      limit: 20000,
      balance: 0,
      apr: '13.5%',
      tier: 'Custom Issued',
    };
    setCards((prev) => {
      const next = [...prev];
      next.splice(Math.min(2, next.length), 0, created);
      return next;
    });
    setAddCardOpen(false);
    setSelectedCard(created);
  };

  // Monthly loan payment calculation for Credit Offer drawer
  const estimatedMonthlyPayment = useMemo(() => {
    if (!selectedOffer) return 0;
    const r = selectedOffer.rateValue / 100 / 12;
    const n = selectedOffer.periodMonths;
    if (r === 0) return loanAmount / n;
    return (loanAmount * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  }, [selectedOffer, loanAmount]);

  return (
    <LiquidShell theme={theme} withStudioBackdrop={false}>
      {/* Main 3-Column Sculpted Porcelain Layout (Left Rail | Center Sculpted Well | Right Column) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[98px_minmax(0,1.56fr)_minmax(340px,1fr)]">
        {/* === COLUMN 1: Left Vertical Sculpted Navigation Rail === */}
        <RailSidebar
          activeNav={railNav}
          onSelectNav={(id) => {
            setRailNav(id);
            if (id === 'dashboard') setHeaderTab('overview');
          }}
          user={USER_PROFILE}
          onProfileClick={() => setSettingsOpen(true)}
          onBrandClick={handleTriggerReplay}
          onFilterClick={() => setFilterOpen(true)}
          onSettingsClick={() => setSettingsOpen(true)}
          filterActive={maxAprFilter < 20}
          animateIn={!reducedMotion}
        />

        {/* === COLUMN 2: Center Main Sculpted Workspace Well === */}
        <NotchedHeroWell
          isDark={isDark}
          enableBottomLeftBay={headerTab === 'overview' && railNav === 'dashboard'}
          bayWidth={256}
          bayHeight={236}
          topLeft={
            <SegmentedPillTabs
              layoutGroupId="lp-top-tabs"
              value={headerTab === 'money' ? 'overview' : headerTab}
              onChange={(v) => {
                setRailNav('dashboard');
                setHeaderTab(v as HeaderTab);
              }}
              options={[
                { value: 'overview', label: 'Overview' },
                { value: 'credits', label: 'Credits' },
              ]}
            />
          }
          topCenterNotch={
            <NotchSearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search accounts"
              suggestions={searchSuggestions}
              onSelectSuggestion={handleSelectSuggestion}
            />
          }
          topRight={
            <button
              type="button"
              onClick={() => {
                setRailNav('dashboard');
                setHeaderTab(headerTab === 'money' ? 'overview' : 'money');
              }}
              className={`h-[40px] rounded-full px-6 text-[12.5px] font-medium transition-all duration-200 cursor-pointer ${
                headerTab === 'money'
                  ? 'lp-graphite shadow-[var(--lp-shadow-orb-dark)]'
                  : 'lp-surface-white text-[var(--lp-ink-primary)] hover:opacity-95'
              }`}
            >
              Money
            </button>
          }
          bottomLeftIsland={
            headerTab === 'overview' && railNav === 'dashboard' ? (
              <motion.div
                key={`credit-use-${replayKey}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: isDissolving ? 0 : 1 }}
                transition={{ duration: 0.36, delay: reducedMotion ? 0 : 0.25, ease: lpEase.fluidOut }}
                onMouseEnter={() => setCreditUseHovered(true)}
                onMouseLeave={() => setCreditUseHovered(false)}
                className="h-full w-full"
              >
                <CutoutCard
                  corner="top-right"
                  radius={28}
                  notchSize={68}
                  shoulderRadius={21}
                  tone="island"
                  isDark={isDark}
                  className="h-full w-full"
                  contentClassName="flex flex-col justify-between p-4 pt-4"
                  orb={
                    <ActionOrb
                      variant="dark"
                      size="md"
                      ariaLabel="Inspect Credit Utilization"
                      onClick={() => setSimulatorOpen(true)}
                    />
                  }
                >
                  <div className="max-w-[155px]">
                    <h3 className="text-[17.5px] font-semibold leading-tight tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                      Credit Use
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-[1.42] text-[var(--lp-ink-muted)]">
                      <strong className="font-semibold text-[var(--lp-ink-secondary)]">
                        {utilizationPct <= 30 ? 'Low use,' : 'Moderate use,'}
                      </strong>{' '}
                      just {utilizationPct}% of your total{' '}
                      <strong className="font-semibold text-[var(--lp-ink-secondary)]">
                        credit limit
                      </strong>
                    </p>
                  </div>

                  <div className="mt-1 flex items-end justify-between">
                    <StatusBadge
                      variant="light"
                      size="md"
                      icon={<MiniCardGlyph size={13} className="text-[var(--lp-ink-primary)]" />}
                      className="mb-1"
                    >
                      {utilizationPct}%
                    </StatusBadge>

                    <MiniCardFan
                      replayKey={replayKey}
                      reducedMotion={reducedMotion}
                      spread={creditUseHovered}
                      className="-mb-1 -mr-1"
                    />
                  </div>
                </CutoutCard>
              </motion.div>
            ) : undefined
          }
        >
          {/* Shell-Preserving Content Dissolve across Overview / Credits / Money / Sidebar views */}
          <ShellTransition
            contentKey={`${railNav}-${headerTab}`}
            className="flex flex-1 flex-col pt-7"
          >
            {railNav === 'transfers' ? (
              <div className="px-6 pb-8 pt-4">
                <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--lp-ink-primary)]">
                  Sync & Activity
                </h1>
                <p className="mt-2 max-w-[360px] text-[13px] text-[var(--lp-ink-muted)]">
                  Real-time ledger sync across your {cards.length} connected accounts and credit lines.
                </p>
                <div className="mt-6 space-y-3">
                  {RECENT_TRANSFERS.map((tx) => (
                    <FrostedPanel
                      key={tx.id}
                      interactive
                      className="flex items-center justify-between rounded-[20px] px-5 py-4"
                    >
                      <div>
                        <div className="text-[14px] font-semibold text-[var(--lp-ink-primary)]">
                          {tx.title}
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-[var(--lp-ink-muted)]">
                          {tx.date} · {tx.status}
                        </div>
                      </div>
                      <span className="lp-tabular text-[15px] font-semibold text-[var(--lp-ink-primary)]">
                        {tx.amount}
                      </span>
                    </FrostedPanel>
                  ))}
                </div>
              </div>
            ) : railNav === 'statements' ? (
              <div className="px-6 pb-8 pt-4">
                <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--lp-ink-primary)]">
                  Credit Statements
                </h1>
                <p className="mt-2 max-w-[380px] text-[13px] text-[var(--lp-ink-muted)]">
                  Monthly bureau snapshots and downloadable Porcelain PDF summaries.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {['December 2026', 'November 2026', 'October 2026', 'September 2026'].map(
                    (month, idx) => (
                      <FrostedPanel
                        key={month}
                        interactive
                        className="flex items-center justify-between rounded-[22px] p-4"
                      >
                        <div>
                          <div className="text-[14px] font-semibold text-[var(--lp-ink-primary)]">
                            {month}
                          </div>
                          <div className="mt-0.5 text-[11.5px] text-[var(--lp-ink-muted)]">
                            Score {680 - idx * 35} · 0 Late Payments
                          </div>
                        </div>
                        <ActionOrb
                          variant="light"
                          size="xs"
                          ariaLabel={`View ${month} statement`}
                          onClick={() => setSimulatorOpen(true)}
                        />
                      </FrostedPanel>
                    )
                  )}
                </div>
              </div>
            ) : headerTab === 'credits' ? (
              <div className="px-6 pb-8 pt-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h1 className="text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--lp-ink-primary)]">
                      Credit Lines
                    </h1>
                    <p className="mt-2 text-[13px] text-[var(--lp-ink-muted)]">
                      {cards.length} active cards · {formatCurrency(totalBalance)} used of{' '}
                      {formatCurrency(totalLimit)} ({utilizationPct}%).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAddCardOpen(true)}
                    className="lp-graphite inline-flex h-[38px] items-center gap-1.5 rounded-full px-4 text-[12px] font-medium cursor-pointer"
                  >
                    <PlusIcon size={13} /> Add card
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {cards.map((card) => {
                    const ratio = Math.round((card.balance / Math.max(1, card.limit)) * 100);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedCard(card)}
                        className="text-left cursor-pointer"
                      >
                        <MetallicSurface
                          finish={card.finish}
                          interactiveSheen
                          className="rounded-[24px] p-5 shadow-[var(--lp-shadow-offer-pill)] transition-transform hover:-translate-y-0.5"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="lp-card-serif text-[16px] text-[#2E2D2B]">
                                {card.titlePrimary}{' '}
                                <span className="opacity-45">{card.titleSecondary}</span>
                              </div>
                              <div className="mt-0.5 text-[12px] font-semibold text-[#18181B]">
                                {card.label} · •••• {card.last4}
                              </div>
                            </div>
                            <StatusBadge variant="light" size="xs">
                              {card.frozen ? 'Frozen' : `${ratio}%`}
                            </StatusBadge>
                          </div>
                          <div className="mt-5 flex items-baseline justify-between text-[#18181B]">
                            <span className="lp-tabular text-[20px] font-semibold">
                              {formatCurrency(card.balance)}
                            </span>
                            <span className="lp-tabular text-[11px] text-[#56575E]">
                              Limit {formatCurrency(card.limit)} · APR {card.apr}
                            </span>
                          </div>
                        </MetallicSurface>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : headerTab === 'money' ? (
              <div className="px-6 pb-8 pt-4">
                <h1 className="text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--lp-ink-primary)]">
                  Money & Liquidity
                </h1>
                <p className="mt-2 text-[13px] text-[var(--lp-ink-muted)]">
                  Consolidated cash reserves, investment holdings, and active liabilities.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FrostedPanel className="p-5">
                    <div className="text-[11.5px] text-[var(--lp-ink-muted)]">Total Assets</div>
                    <div className="lp-tabular mt-1 text-[28px] font-semibold text-[var(--lp-ink-primary)]">
                      {formatCurrency(BALANCE_BREAKDOWN.netWorth)}
                    </div>
                    <div className="mt-4 space-y-2.5">
                      {BALANCE_BREAKDOWN.assets.map((a) => (
                        <div key={a.name} className="flex items-center justify-between text-[12.5px]">
                          <span className="text-[var(--lp-ink-secondary)]">{a.name}</span>
                          <span className="lp-tabular font-semibold text-[var(--lp-ink-primary)]">
                            {formatCurrency(a.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </FrostedPanel>
                  <FrostedPanel className="p-5">
                    <div className="text-[11.5px] text-[var(--lp-ink-muted)]">Total Liabilities</div>
                    <div className="lp-tabular mt-1 text-[28px] font-semibold text-[var(--lp-ink-primary)]">
                      {formatCurrency(BALANCE_BREAKDOWN.totalDebt)}
                    </div>
                    <div className="mt-4 space-y-2.5">
                      {BALANCE_BREAKDOWN.liabilities.map((l) => (
                        <div key={l.name} className="flex items-center justify-between text-[12.5px]">
                          <span className="text-[var(--lp-ink-secondary)]">{l.name}</span>
                          <span className="lp-tabular font-semibold text-[var(--lp-ink-primary)]">
                            {formatCurrency(l.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </FrostedPanel>
                </div>
              </div>
            ) : (
              /* === DEFAULT 1:1 OVERVIEW DASHBOARD CONTENT === */
              <motion.div
                animate={{ opacity: isDissolving ? 0 : 1 }}
                transition={{ duration: 0.3, ease: lpEase.dissolve }}
                className="flex flex-1 flex-col"
              >
                {/* Hero Header Row: Financial Strength + Your cards glass module */}
                <div className="flex flex-col justify-between gap-4 px-5 sm:flex-row sm:items-start sm:px-7">
                  <motion.div
                    key={`hero-title-${replayKey}`}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.38, delay: 0.05, ease: lpEase.fluidOut }}
                  >
                    <h1 className="text-[38px] sm:text-[45px] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--lp-ink-primary)]">
                      Financial
                      <br />
                      Strength
                    </h1>
                    <p className="mt-3 max-w-[235px] text-[12.5px] font-normal leading-[1.45] tracking-[-0.005em] text-[var(--lp-ink-muted)]">
                      Your credit score and key financial factors, all in one clear view.
                    </p>
                  </motion.div>

                  {/* Floating "Your cards" Frosted Glass Widget */}
                  <motion.div
                    key={`your-cards-${replayKey}`}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.36,
                      delay: reducedMotion ? 0 : 0.38,
                      ease: lpEase.fluidOut,
                    }}
                    className="sm:mt-1"
                  >
                    <FrostedPanel className="w-full rounded-[24px] p-4 sm:w-[238px]">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--lp-ink-primary)]">
                          Your cards
                        </span>
                        <span className="lp-tabular text-[11px] font-normal text-[var(--lp-ink-subtle)]">
                          {cards.length} cards
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setAddCardOpen(true)}
                          className="lp-graphite inline-flex h-[36px] flex-1 items-center justify-center gap-1 rounded-full px-3 text-[11.5px] font-medium whitespace-nowrap cursor-pointer shadow-sm"
                        >
                          <PlusIcon size={12} />
                          Add card
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setAddCardOpen(true)}
                          className="lp-surface-white inline-flex h-[36px] flex-1 items-center justify-center rounded-full px-3 text-[11.5px] font-medium text-[var(--lp-ink-primary)] whitespace-nowrap cursor-pointer"
                        >
                          Order a card
                        </motion.button>
                      </div>
                    </FrostedPanel>
                  </motion.div>
                </div>

                {/* 5-Card Upright Symmetric Pyramid tucked into Frosted Shelf */}
                <LayeredCardStack
                  cards={cards}
                  selectedCardId={selectedCard?.id}
                  onSelectCard={setSelectedCard}
                  replayKey={replayKey}
                  isDissolving={isDissolving}
                  reducedMotion={reducedMotion}
                  className="-mt-1"
                />

                {/* Middle Frosted KPI Strip (Champagne glow bleeds softly behind) */}
                <KpiStrip
                  items={KPI_METRICS}
                  onSelectItem={setSelectedKpi}
                  replayKey={replayKey}
                  reducedMotion={reducedMotion}
                />

                {/* Lower Right-Offset Grid inside Center Well (Credit Score + Hard Inquiries / All factors) */}
                <div className="mt-4 flex-1 px-4 pb-4 lg:pl-[270px]">
                  <div className="grid h-full grid-cols-1 gap-3.5 sm:grid-cols-[1.52fr_1fr]">
                    {/* Credit Score Frosted Panel */}
                    <FrostedPanel
                      interactive
                      onClick={() => setSimulatorOpen(true)}
                      className="flex flex-col justify-between p-4 sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--lp-ink-primary)]">
                            Credit Score
                          </h2>
                          <p className="mt-0.5 text-[11px] font-normal text-[var(--lp-ink-muted)]">
                            Checked Daily
                          </p>
                        </div>

                        {/* Synchronized Completion Payoff Badge (`Good`) */}
                        <div className="h-[26px]">
                          <AnimatePresence>
                            {scorePayoffReady && (
                              <StatusBadge variant="dark" size="sm" animatedPop>
                                {scoreBand.label}
                              </StatusBadge>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <DualRingArcGauge
                        score={creditScore}
                        deltaLabel={scoreBand.delta}
                        replayKey={replayKey}
                        reducedMotion={reducedMotion}
                        onPayoffChange={setScorePayoffReady}
                        className="mt-3"
                      />
                    </FrostedPanel>

                    {/* Right Stack: Hard Inquiries + All factors */}
                    <div className="flex flex-col gap-3.5">
                      {/* Hard Inquiries */}
                      <FrostedPanel
                        interactive
                        onClick={() =>
                          setSelectedKpi({
                            id: 'hard-inquiries',
                            label: 'Hard Inquiries',
                            value: '3',
                            sparkline: 'impulse-needles',
                            impact: 'Low',
                            detail:
                              '3 credit applications in the past 24 months (Auto refi, Platinum Reserve, Home equity check).',
                          })
                        }
                        className="flex flex-1 flex-col justify-between p-4"
                      >
                        <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--lp-ink-primary)]">
                          Hard Inquiries
                        </h3>
                        <div className="mt-4 flex items-end justify-between gap-2">
                          <span className="lp-tabular text-[32px] font-semibold leading-none tracking-[-0.025em] text-[var(--lp-ink-primary)]">
                            3
                          </span>
                          <MicroSparkline
                            variant="impulse-needles"
                            ariaLabel="3 hard inquiries needle chart"
                          />
                        </div>
                      </FrostedPanel>

                      {/* All factors — pixel-verified continuous glass border + inset 66px white ActionOrb */}
                      <FrostedPanel
                        interactive
                        onClick={() => setSimulatorOpen(true)}
                        className="relative flex flex-1 flex-col justify-between p-4 min-h-[138px]"
                      >
                        <div>
                          <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--lp-ink-primary)]">
                            All factors
                          </h3>
                          <p className="mt-0.5 text-[11px] font-normal text-[var(--lp-ink-muted)]">
                            5 in total
                          </p>
                        </div>

                        <div className="flex justify-end">
                          <ActionOrb
                            variant="light"
                            size="xl"
                            ariaLabel="Open all credit factors simulator"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSimulatorOpen(true);
                            }}
                          />
                        </div>
                      </FrostedPanel>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </ShellTransition>
        </NotchedHeroWell>

        {/* === COLUMN 3: Right Analytics & Satin Credit Offers Column === */}
        <motion.div
          animate={{ opacity: isDissolving ? 0 : 1 }}
          transition={{ duration: 0.3, ease: lpEase.dissolve }}
          className="flex flex-col gap-4"
        >
          {/* 1. Score Growth — CutoutCard with Top-Left Concave Pocket + 60-Hairline Pinstripe Wave */}
          <CutoutCard
            corner="top-left"
            radius={30}
            notchSize={76}
            shoulderRadius={23}
            tone="panel"
            isDark={isDark}
            className="w-full"
            contentClassName="p-5 pt-4"
            orb={
              <ActionOrb
                variant="dark"
                size="lg"
                ariaLabel="Replay Score Growth Wave"
                title="Replay wave animation"
                onClick={() => setChartWaveKey((k) => k + 1)}
              />
            }
          >
            {/* Header offset right of the top-left concave cutout pocket */}
            <div className="pl-[74px]">
              <h2 className="text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                Score Growth
              </h2>

              <SegmentedPillTabs
                layoutGroupId="lp-growth-timeframe"
                size="compact"
                value={timeframe}
                onChange={handleTimeframeChange}
                className="mt-2.5"
                options={[
                  { value: '3m', label: '3 months' },
                  { value: '6m', label: '6 months' },
                  { value: '1y', label: '1 year' },
                ]}
              />
            </div>

            <PinstripeBarChart
              data={SCORE_GROWTH_DATA[timeframe]}
              barsPerGroup={5}
              waveKey={`${replayKey}-${timeframe}-${chartWaveKey}`}
              startDelay={0.5}
              reducedMotion={reducedMotion}
              className="mt-4"
            />
          </CutoutCard>

          {/* 2. Net Worth & Total Debt Panel + Asymmetric Barcode Ratio Bar */}
          <div className="lp-well-panel rounded-[28px] border border-[var(--lp-glass-border)] p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-normal text-[var(--lp-ink-muted)]">Net Worth</div>
                  <div className="lp-tabular mt-1 text-[23px] sm:text-[25px] font-semibold leading-none tracking-[-0.025em] text-[var(--lp-ink-primary)]">
                    {formatCurrency(BALANCE_BREAKDOWN.netWorth)}
                  </div>
                </div>
                <ActionOrb
                  variant="light"
                  size="xs"
                  ariaLabel="Inspect Net Worth breakdown"
                  onClick={() => setBalanceOpen(true)}
                />
              </div>

              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-normal text-[var(--lp-ink-muted)]">Total Debt</div>
                  <div className="lp-tabular mt-1 text-[23px] sm:text-[25px] font-semibold leading-none tracking-[-0.025em] text-[var(--lp-ink-primary)]">
                    {formatCurrency(BALANCE_BREAKDOWN.totalDebt)}
                  </div>
                </div>
                <ActionOrb
                  variant="light"
                  size="xs"
                  ariaLabel="Inspect Total Debt breakdown"
                  onClick={() => setBalanceOpen(true)}
                />
              </div>
            </div>

            <BarcodeRatioBar
              primaryValue={BALANCE_BREAKDOWN.netWorth}
              secondaryValue={BALANCE_BREAKDOWN.totalDebt}
              replayKey={replayKey}
              startDelay={0.68}
              reducedMotion={reducedMotion}
              className="mt-3"
            />
          </div>

          {/* 3. Credit Offers — 3 Staggered Satin Metallic Bank Pills */}
          <div className="flex flex-1 flex-col justify-end pt-2">
            <div className="mb-3.5 flex items-baseline justify-between px-1.5">
              <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--lp-ink-primary)]">
                Credit Offers
              </h2>
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="text-[11.5px] font-normal text-[var(--lp-ink-subtle)] hover:text-[var(--lp-ink-primary)] transition-colors cursor-pointer"
              >
                {maxAprFilter < 20 ? `${visibleOffers.length} filtered (≤${maxAprFilter}%)` : '24 offers for you'}
              </button>
            </div>

            <div className="space-y-3.5 overflow-x-hidden py-0.5">
              {visibleOffers.map((offer, idx) => (
                <OfferCapsule
                  key={offer.id}
                  offer={offer}
                  index={idx}
                  replayKey={replayKey}
                  startDelay={0.75}
                  reducedMotion={reducedMotion}
                  onSelect={(o) => {
                    setSelectedOffer(o);
                    setLoanAmount(Math.min(18000, o.maxAmount));
                    setOfferAppliedId(null);
                  }}
                />
              ))}

              {visibleOffers.length === 0 && (
                <FrostedPanel className="p-5 text-center text-[12.5px] text-[var(--lp-ink-muted)]">
                  No offers below {maxAprFilter}% APR.{' '}
                  <button
                    type="button"
                    onClick={() => setMaxAprFilter(20)}
                    className="underline font-medium text-[var(--lp-ink-primary)] cursor-pointer"
                  >
                    Reset filter
                  </button>
                </FrostedPanel>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ================= PRODUCTION INTERACTIVE MODALS ================= */}

      {/* 1. Card Inspector Modal */}
      <ModalSheet
        open={selectedCard !== null}
        onClose={() => setSelectedCard(null)}
        title={selectedCard?.label ?? 'Card Details'}
        subtitle={selectedCard ? `${selectedCard.tier} · Ending in ${selectedCard.last4}` : undefined}
      >
        {selectedCard && (
          <div className="space-y-5">
            <MetallicSurface
              finish={selectedCard.finish}
              interactiveSheen
              className="h-[176px] w-full rounded-[22px] p-5 shadow-[var(--lp-shadow-hero-card)]"
            >
              <div className="flex h-full flex-col justify-between text-[#2E2D2B]">
                <div className="flex items-start justify-between">
                  <span className="lp-card-serif text-[20px]">
                    {selectedCard.titlePrimary}{' '}
                    <span className="opacity-45">{selectedCard.titleSecondary}</span>
                  </span>
                  <StatusBadge variant="light" size="xs">
                    {selectedCard.frozen ? 'Frozen' : 'Active'}
                  </StatusBadge>
                </div>
                <div className="flex items-end justify-between">
                  <div className="lp-tabular text-[15px] font-medium tracking-[0.14em]">
                    •••• •••• •••• {selectedCard.last4}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] opacity-70">
                    {selectedCard.annualFee}
                  </div>
                </div>
              </div>
            </MetallicSurface>

            <div className="grid grid-cols-3 gap-2.5">
              <FrostedPanel className="rounded-[18px] p-3">
                <div className="text-[10.5px] text-[var(--lp-ink-muted)]">Balance</div>
                <div className="lp-tabular mt-1 text-[16px] font-semibold text-[var(--lp-ink-primary)]">
                  {formatCurrency(selectedCard.balance)}
                </div>
              </FrostedPanel>
              <FrostedPanel className="rounded-[18px] p-3">
                <div className="text-[10.5px] text-[var(--lp-ink-muted)]">Limit</div>
                <div className="lp-tabular mt-1 text-[16px] font-semibold text-[var(--lp-ink-primary)]">
                  {formatCurrency(selectedCard.limit)}
                </div>
              </FrostedPanel>
              <FrostedPanel className="rounded-[18px] p-3">
                <div className="text-[10.5px] text-[var(--lp-ink-muted)]">APR</div>
                <div className="lp-tabular mt-1 text-[16px] font-semibold text-[var(--lp-ink-primary)]">
                  {selectedCard.apr}
                </div>
              </FrostedPanel>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleToggleFreezeCard(selectedCard.id)}
                className="lp-graphite h-[42px] flex-1 rounded-full text-[12.5px] font-medium cursor-pointer"
              >
                {selectedCard.frozen ? 'Unfreeze Card' : 'Freeze Card Temporarily'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="lp-surface-white h-[42px] rounded-full px-5 text-[12.5px] font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </ModalSheet>

      {/* 2. Add / Order Card Modal */}
      <ModalSheet
        open={addCardOpen}
        onClose={() => setAddCardOpen(false)}
        title="Issue New Metallic Card"
        subtitle="Configure finish and add directly to your Liquid Porcelain card stack."
      >
        <form onSubmit={handleAddCard} className="space-y-4">
          <div>
            <label className="block text-[11.5px] font-medium text-[var(--lp-ink-muted)]">
              Card Name
            </label>
            <input
              type="text"
              value={newCardLabel}
              onChange={(e) => setNewCardLabel(e.target.value)}
              className="mt-1.5 h-[42px] w-full rounded-[16px] border border-[var(--lp-glass-border)] bg-[var(--lp-white-surface)] px-3.5 text-[13px] text-[var(--lp-ink-primary)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11.5px] font-medium text-[var(--lp-ink-muted)]">
              Metallic Finish
            </label>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {(
                ['champagne', 'iridescent-warm', 'iridescent-cool', 'silver', 'obsidian'] as MetallicFinish[]
              ).map((fin) => (
                <button
                  key={fin}
                  type="button"
                  onClick={() => setNewCardFinish(fin)}
                  className={`rounded-[14px] p-0.5 transition-all cursor-pointer ${
                    newCardFinish === fin ? 'ring-2 ring-[var(--lp-ink-primary)] scale-105' : 'opacity-80'
                  }`}
                >
                  <MetallicSurface finish={fin} className="h-11 w-full rounded-[12px]" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11.5px] font-medium text-[var(--lp-ink-muted)]">
              Annual Membership
            </label>
            <input
              type="text"
              value={newCardFee}
              onChange={(e) => setNewCardFee(e.target.value)}
              className="mt-1.5 h-[42px] w-full rounded-[16px] border border-[var(--lp-glass-border)] bg-[var(--lp-white-surface)] px-3.5 text-[13px] text-[var(--lp-ink-primary)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="lp-graphite mt-2 h-[44px] w-full rounded-full text-[13px] font-medium cursor-pointer"
          >
            Add to Card Stack ({cards.length} → {cards.length + 1})
          </button>
        </form>
      </ModalSheet>

      {/* 3. Interactive Credit Score Simulator Modal */}
      <ModalSheet
        open={simulatorOpen}
        onClose={() => setSimulatorOpen(false)}
        title="Credit Score Simulator"
        subtitle="Drag to test live gauge arcs, inner ticks, status bands, and points to top."
      >
        <div className="space-y-5">
          <div className="flex items-center justify-center rounded-[24px] bg-[var(--lp-well-rail-util)] py-5">
            <DualRingArcGauge
              score={creditScore}
              deltaLabel={scoreBand.delta}
              durationMs={420}
              delayMs={0}
              reducedMotion={reducedMotion}
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[var(--lp-ink-muted)]">Simulated Score</span>
              <span className="lp-tabular font-semibold text-[var(--lp-ink-primary)]">
                {creditScore} ({scoreBand.label})
              </span>
            </div>
            <input
              type="range"
              min={300}
              max={850}
              step={1}
              value={creditScore}
              onChange={(e) => setCreditScore(Number(e.target.value))}
              className="mt-2 w-full accent-[#2c2d31] cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[10.5px] text-[var(--lp-ink-subtle)]">
              <span>300</span>
              <span>580 Fair</span>
              <span>680 Good</span>
              <span>760+ Excellent</span>
              <span>850</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Reset 680', val: 680 },
              { label: 'Pay off 50% (+48)', val: 728 },
              { label: 'Zero Utilization (+115)', val: 795 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setCreditScore(preset.val)}
                className="lp-surface-white rounded-full px-3.5 py-1.5 text-[11.5px] font-medium cursor-pointer hover:opacity-90"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </ModalSheet>

      {/* 4. Credit Offer Loan Calculator Modal */}
      <ModalSheet
        open={selectedOffer !== null}
        onClose={() => setSelectedOffer(null)}
        title={selectedOffer ? `${selectedOffer.bankLine1} ${selectedOffer.bankLine2}` : 'Offer'}
        subtitle={
          selectedOffer
            ? `${selectedOffer.rate} APR · ${selectedOffer.period} fixed term`
            : undefined
        }
      >
        {selectedOffer && (
          <div className="space-y-5">
            <MetallicSurface
              finish={selectedOffer.finish}
              className="rounded-[22px] p-4 shadow-[var(--lp-shadow-offer-pill)]"
            >
              <div
                className={`flex items-center justify-between ${
                  selectedOffer.finish === 'obsidian' ? 'text-white' : 'text-[#161619]'
                }`}
              >
                <div>
                  <div className="text-[11px] opacity-70">Estimated Monthly Payment</div>
                  <div className="lp-tabular mt-0.5 text-[28px] font-semibold leading-none">
                    ${Math.round(estimatedMonthlyPayment).toLocaleString('en-US')}
                    <span className="text-[13px] font-normal opacity-65"> / mo</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] opacity-70">Fixed Rate</div>
                  <div className="lp-tabular text-[20px] font-semibold">{selectedOffer.rate}</div>
                </div>
              </div>
            </MetallicSurface>

            <div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[var(--lp-ink-muted)]">Requested Principal</span>
                <span className="lp-tabular font-semibold text-[var(--lp-ink-primary)]">
                  {formatCurrency(loanAmount)}
                </span>
              </div>
              <input
                type="range"
                min={5000}
                max={selectedOffer.maxAmount}
                step={1000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="mt-2 w-full accent-[#2c2d31] cursor-pointer"
              />
            </div>

            <ul className="space-y-2">
              {selectedOffer.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2 text-[12.5px] text-[var(--lp-ink-secondary)]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/5 text-[var(--lp-ink-primary)]">
                    <CheckIcon size={11} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOfferAppliedId(selectedOffer.id)}
              className="lp-graphite h-[44px] w-full rounded-full text-[13px] font-medium cursor-pointer"
            >
              {offerAppliedId === selectedOffer.id
                ? 'Pre-Approval Locked — Ready for Review'
                : 'Check Pre-Approval Rate (No Score Impact)'}
            </button>
          </div>
        )}
      </ModalSheet>

      {/* 5. KPI Detail Modal */}
      <ModalSheet
        open={selectedKpi !== null}
        onClose={() => setSelectedKpi(null)}
        title={selectedKpi?.label ?? ''}
        subtitle={selectedKpi ? `${selectedKpi.impact} impact on Credit Score` : undefined}
      >
        {selectedKpi && (
          <div className="space-y-4">
            <div className="flex items-end justify-between rounded-[22px] bg-[var(--lp-well-rail-util)] p-5">
              <span className="lp-tabular text-[34px] font-semibold leading-none text-[var(--lp-ink-primary)]">
                {selectedKpi.value}
              </span>
              <MicroSparkline variant={selectedKpi.sparkline} />
            </div>
            <p className="text-[13px] leading-relaxed text-[var(--lp-ink-muted)]">
              {selectedKpi.detail}
            </p>
          </div>
        )}
      </ModalSheet>

      {/* 6. Net Worth / Total Debt Breakdown Modal */}
      <ModalSheet
        open={balanceOpen}
        onClose={() => setBalanceOpen(false)}
        title="Net Worth vs. Total Debt"
        subtitle="Ratio 68.1% assets to 31.9% liabilities (2.14 : 1)"
      >
        <div className="space-y-4">
          <BarcodeRatioBar
            primaryValue={BALANCE_BREAKDOWN.netWorth}
            secondaryValue={BALANCE_BREAKDOWN.totalDebt}
            startDelay={0.05}
            reducedMotion={reducedMotion}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FrostedPanel className="rounded-[20px] p-4">
              <div className="text-[11px] font-medium text-[var(--lp-ink-muted)]">Assets</div>
              <div className="mt-2 space-y-2">
                {BALANCE_BREAKDOWN.assets.map((a) => (
                  <div key={a.name} className="flex justify-between text-[12px]">
                    <span className="text-[var(--lp-ink-secondary)]">{a.name}</span>
                    <span className="lp-tabular font-semibold">{formatCurrency(a.amount)}</span>
                  </div>
                ))}
              </div>
            </FrostedPanel>
            <FrostedPanel className="rounded-[20px] p-4">
              <div className="text-[11px] font-medium text-[var(--lp-ink-muted)]">Liabilities</div>
              <div className="mt-2 space-y-2">
                {BALANCE_BREAKDOWN.liabilities.map((l) => (
                  <div key={l.name} className="flex justify-between text-[12px]">
                    <span className="text-[var(--lp-ink-secondary)]">{l.name}</span>
                    <span className="lp-tabular font-semibold">{formatCurrency(l.amount)}</span>
                  </div>
                ))}
              </div>
            </FrostedPanel>
          </div>
        </div>
      </ModalSheet>

      {/* 7. Offer Filter Modal */}
      <ModalSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filter Credit Offers"
        subtitle="Filter bank pills by maximum acceptable APR."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="text-[var(--lp-ink-muted)]">Maximum APR</span>
            <span className="lp-tabular font-semibold text-[var(--lp-ink-primary)]">
              ≤ {maxAprFilter}%
            </span>
          </div>
          <input
            type="range"
            min={6}
            max={20}
            step={1}
            value={maxAprFilter}
            onChange={(e) => setMaxAprFilter(Number(e.target.value))}
            className="w-full accent-[#2c2d31] cursor-pointer"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setMaxAprFilter(20)}
              className="lp-surface-white rounded-full px-4 py-2 text-[12px] font-medium cursor-pointer"
            >
              Show All
            </button>
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="lp-graphite rounded-full px-5 py-2 text-[12px] font-medium cursor-pointer"
            >
              Apply ({visibleOffers.length})
            </button>
          </div>
        </div>
      </ModalSheet>

      {/* 8. Settings & Theme Preferences Modal */}
      <ModalSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Liquid Porcelain Preferences"
        subtitle="Switch theme material preset, motion settings, or replay entrance choreography."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-[20px] bg-[var(--lp-well-rail-util)] p-4">
            <div>
              <div className="text-[13px] font-semibold text-[var(--lp-ink-primary)]">
                Surface Theme
              </div>
              <div className="text-[11.5px] text-[var(--lp-ink-muted)]">
                Porcelain Light (1:1 original) or Obsidian Ceramic Dark
              </div>
            </div>
            <SegmentedPillTabs
              layoutGroupId="lp-settings-theme"
              size="compact"
              value={theme}
              onChange={(val) => onThemeChange(val as LiquidTheme)}
              options={[
                { value: 'porcelain', label: 'Porcelain' },
                { value: 'obsidian', label: 'Obsidian' },
              ]}
            />
          </div>

          <div className="flex items-center justify-between rounded-[20px] bg-[var(--lp-well-rail-util)] p-4">
            <div>
              <div className="text-[13px] font-semibold text-[var(--lp-ink-primary)]">
                Reduced Motion
              </div>
              <div className="text-[11.5px] text-[var(--lp-ink-muted)]">
                Bypass wave & counter animations for instant display
              </div>
            </div>
            <button
              type="button"
              onClick={() => onReducedMotionChange(!reducedMotion)}
              className={`h-7 w-12 rounded-full p-1 transition-colors cursor-pointer ${
                reducedMotion ? 'lp-graphite' : 'bg-black/15'
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  reducedMotion ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setSettingsOpen(false);
              handleTriggerReplay();
            }}
            className="lp-graphite h-[44px] w-full rounded-full text-[13px] font-medium cursor-pointer"
          >
            Replay 1:1 Shell-Dissolve & Entrance Sequence
          </button>
        </div>
      </ModalSheet>
    </LiquidShell>
  );
};
