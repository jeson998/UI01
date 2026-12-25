import type { CreditOfferItem } from '@lib/components/OfferCapsule';
import type { KpiMetricItem } from '@lib/components/KpiStrip';
import type { StackCardItem } from '@lib/components/LayeredCardStack';
import type { PinstripeDatum } from '@lib/charts/PinstripeBarChart';
import type { RailUserProfile } from '@lib/primitives/RailSidebar';

export const USER_PROFILE: RailUserProfile = {
  name: 'Mitchell John',
  role: 'Sr. Manager',
};

export const INITIAL_CARDS: StackCardItem[] = [
  {
    id: 'card-debit',
    titlePrimary: 'Debit',
    titleSecondary: 'Card',
    label: 'Debit Card',
    annualFee: '$150 / year',
    finish: 'silver',
    last4: '2194',
    limit: 12000,
    balance: 2100,
    apr: '0.0%',
    tier: 'Everyday Silver',
  },
  {
    id: 'card-irid-warm',
    titlePrimary: 'Credit',
    titleSecondary: 'Card',
    label: 'Aurora Rewards',
    annualFee: '$95 / year',
    finish: 'iridescent-warm',
    last4: '7741',
    limit: 18000,
    balance: 2940,
    apr: '16.4%',
    tier: 'Iridescent Plus',
  },
  {
    id: 'card-champagne',
    titlePrimary: 'Credit',
    titleSecondary: 'Card',
    label: 'Champagne Reserve',
    annualFee: '$250 / year',
    finish: 'champagne',
    last4: '4836',
    limit: 35000,
    balance: 5480,
    apr: '14.2%',
    tier: 'Platinum Signature',
  },
  {
    id: 'card-irid-cool',
    titlePrimary: 'Credit',
    titleSecondary: 'Card',
    label: 'Glacier Travel',
    annualFee: '$120 / year',
    finish: 'iridescent-cool',
    last4: '9052',
    limit: 22000,
    balance: 3560,
    apr: '15.9%',
    tier: 'World Elite',
  },
  {
    id: 'card-silver',
    titlePrimary: 'Silver',
    titleSecondary: 'Card',
    label: 'Silver Card',
    annualFee: '$130 / year',
    finish: 'silver',
    last4: '6308',
    limit: 15000,
    balance: 2240,
    apr: '13.8%',
    tier: 'Brushed Platinum',
  },
];

export const KPI_METRICS: KpiMetricItem[] = [
  {
    id: 'payment-history',
    label: 'Payment History',
    value: '100%',
    sparkline: 'histogram',
    impact: 'High',
    detail: '48 of 48 monthly payments made on time across all active credit lines.',
  },
  {
    id: 'derogatory-marks',
    label: 'Derogatory Marks',
    value: '0',
    sparkline: 'zero-ticks',
    impact: 'High',
    detail: 'No collections, tax liens, or late-payment delinquencies on file.',
  },
  {
    id: 'credit-age',
    label: 'Credit Age',
    value: '4 years',
    sparkline: 'dot-matrix',
    impact: 'Medium',
    detail: 'Average account age is 4 years 3 months; oldest active line is 7.5 years.',
  },
  {
    id: 'total-accounts',
    label: 'Total Accounts',
    value: '12',
    sparkline: 'step-bars',
    impact: 'Low',
    detail: '5 credit cards, 3 installment accounts, 2 retail lines, and 2 closed in good standing.',
  },
];

export type GrowthTimeframe = '3m' | '6m' | '1y';

export const SCORE_GROWTH_DATA: Record<GrowthTimeframe, PinstripeDatum[]> = {
  '3m': [
    { label: 'Oct', value: 555 },
    { label: 'Nov', value: 610 },
    { label: 'Dec', value: 680, badgeText: '680+' },
  ],
  '6m': [
    { label: 'Jul', value: 535 },
    { label: 'Aug', value: 500 },
    { label: 'Sep', value: 525 },
    { label: 'Oct', value: 555 },
    { label: 'Nov', value: 610 },
    { label: 'Dec', value: 680, badgeText: '680+' },
  ],
  '1y': [
    { label: 'Jan', value: 355 },
    { label: 'Feb', value: 380 },
    { label: 'Mar', value: 415 },
    { label: 'Apr', value: 455 },
    { label: 'May', value: 470 },
    { label: 'Jun', value: 518 },
    { label: 'Jul', value: 535 },
    { label: 'Aug', value: 500 },
    { label: 'Sep', value: 525 },
    { label: 'Oct', value: 555 },
    { label: 'Nov', value: 610 },
    { label: 'Dec', value: 680, badgeText: '680+' },
  ],
};

export const CREDIT_OFFERS: CreditOfferItem[] = [
  {
    id: 'offer-solvane',
    bankLine1: 'Solvane',
    bankLine2: 'Bank',
    emblem: 'solvane',
    rate: '14%',
    rateValue: 14,
    period: '18 m',
    periodMonths: 18,
    maxAmount: 45000,
    finish: 'champagne',
    highlights: ['Zero origination fee', 'Instant pre-approval soft check', 'Flexible early payoff'],
  },
  {
    id: 'offer-tidora',
    bankLine1: 'Tidora',
    bankLine2: 'Bank',
    emblem: 'tidora',
    rate: '8%',
    rateValue: 8,
    period: '36 m',
    periodMonths: 36,
    maxAmount: 60000,
    finish: 'silver',
    highlights: ['Lowest fixed APR in tier', '0.25% autopay rate discount', 'Same-day disbursement'],
  },
  {
    id: 'offer-archwell',
    bankLine1: 'Archwell',
    bankLine2: 'Bank',
    emblem: 'archwell',
    rate: '12%',
    rateValue: 12,
    period: '12 m',
    periodMonths: 12,
    maxAmount: 30000,
    finish: 'obsidian',
    highlights: ['Short-term accelerator line', 'No prepayment penalty', 'Dedicated private banker'],
  },
];

export const BALANCE_BREAKDOWN = {
  netWorth: 137036,
  totalDebt: 64100,
  assets: [
    { name: 'Liquid Savings & Cash', amount: 42800 },
    { name: 'Brokerage & ETFs', amount: 68436 },
    { name: 'Retirement 401(k)', amount: 25800 },
  ],
  liabilities: [
    { name: 'Auto Financing', amount: 28600 },
    { name: 'Student Loan', amount: 21020 },
    { name: 'Revolving Credit Cards', amount: 14480 },
  ],
};

export const RECENT_TRANSFERS = [
  { id: 'tx-1', title: 'Champagne Reserve Autopay', date: 'Dec 22', amount: '-$1,240.00', status: 'Cleared' },
  { id: 'tx-2', title: 'Brokerage Dividend Credit', date: 'Dec 19', amount: '+$645.20', status: 'Settled' },
  { id: 'tx-3', title: 'Tidora Treasury Sweep', date: 'Dec 15', amount: '+$4,500.00', status: 'Settled' },
  { id: 'tx-4', title: 'Silver Card Statement', date: 'Dec 11', amount: '-$580.40', status: 'Cleared' },
];
