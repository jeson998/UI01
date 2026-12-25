// Liquid Porcelain UI Framework — Public Entrypoint
import './styles/index.css';

// Utils
export { cn } from './utils/cn';

// Motion System
export { lpEase, lpSpring, lpTimings, powerOutCurve } from './motion/motionTokens';
export { ShellTransition, type ShellTransitionProps } from './motion/ShellTransition';

// Hooks
export { useElementSize, type ElementSize } from './hooks/useElementSize';
export {
  useAnimatedNumber,
  type UseAnimatedNumberOptions,
  type AnimatedNumberState,
} from './hooks/useAnimatedNumber';

// Icons & Brand Marks
export {
  BrandMark,
  SolvaneEmblem,
  TidoraEmblem,
  ArchwellEmblem,
  BankEmblem,
  BentoGridIcon,
  SyncCycleIcon,
  DocumentPageIcon,
  SearchGlassIcon,
  FilterFunnelIcon,
  SettingsGearIcon,
  ArrowUpRightIcon,
  ContactlessNfcIcon,
  MiniCardGlyph,
  PlusIcon,
  CloseIcon,
  CheckIcon,
  ReplayIcon,
  SunIcon,
  MoonIcon,
  LayersIcon,
  type IconProps,
  type BankEmblemName,
} from './icons/Icons';

// Sculpted Layout & Surface Primitives
export { LiquidShell, type LiquidShellProps, type LiquidTheme } from './primitives/LiquidShell';
export {
  CutoutCard,
  buildCutoutCardPath,
  type CutoutCardProps,
  type CutoutCorner,
} from './primitives/CutoutCard';
export {
  NotchedHeroWell,
  buildHeroWellPath,
  type NotchedHeroWellProps,
} from './primitives/NotchedHeroWell';
export { FrostedPanel, type FrostedPanelProps } from './primitives/FrostedPanel';
export {
  MetallicSurface,
  type MetallicSurfaceProps,
  type MetallicFinish,
} from './primitives/MetallicSurface';
export {
  ActionOrb,
  type ActionOrbProps,
  type ActionOrbSize,
  type ActionOrbVariant,
} from './primitives/ActionOrb';
export {
  SegmentedPillTabs,
  type SegmentedPillTabsProps,
  type PillTabOption,
} from './primitives/SegmentedPillTabs';
export {
  NotchSearchInput,
  type NotchSearchInputProps,
  type SearchSuggestion,
} from './primitives/NotchSearchInput';
export { StatusBadge, type StatusBadgeProps } from './primitives/StatusBadge';
export {
  RailSidebar,
  type RailSidebarProps,
  type RailNavId,
  type RailUserProfile,
} from './primitives/RailSidebar';

// Signature Components
export {
  LayeredCardStack,
  type LayeredCardStackProps,
  type StackCardItem,
} from './components/LayeredCardStack';
export { MiniCardFan, type MiniCardFanProps } from './components/MiniCardFan';
export { KpiStrip, type KpiStripProps, type KpiMetricItem } from './components/KpiStrip';
export {
  OfferCapsule,
  type OfferCapsuleProps,
  type CreditOfferItem,
} from './components/OfferCapsule';
export { ModalSheet, type ModalSheetProps } from './components/ModalSheet';

// Data Visualizations
export {
  MicroSparkline,
  type MicroSparklineProps,
  type MicroSparklineVariant,
} from './charts/MicroSparkline';
export {
  DualRingArcGauge,
  type DualRingArcGaugeProps,
} from './charts/DualRingArcGauge';
export {
  PinstripeBarChart,
  type PinstripeBarChartProps,
  type PinstripeDatum,
} from './charts/PinstripeBarChart';
export {
  BarcodeRatioBar,
  type BarcodeRatioBarProps,
} from './charts/BarcodeRatioBar';
