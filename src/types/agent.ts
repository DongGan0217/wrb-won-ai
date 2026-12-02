export type ScenarioPresetId = 'routine' | 'utility_due' | 'card_shortfall';

export type AgentOverlayState =
  | 'closed'
  | 'command_hub'
  | 'inline_widget'
  | 'biometric_auth'
  | 'receipt'
  | 'expanded_chat';

export type ActiveWidgetType =
  | 'transfer'
  | 'utility_bills'
  | 'card_shortfall'
  | 'deposit_rollover'
  | null;

export type HomeTabId = 'products' | 'assets' | 'home' | 'stock' | 'benefits';

export interface BankAccount {
  id: string;
  bankCode: 'woori' | 'toss' | 'sc';
  bankLabel: string;
  accountName: string;
  accountNumber: string;
  balance: number;
  badge?: string;
  promoBanner?: string;
  group: 'woori' | 'openbanking';
}

export interface RecipientProfile {
  id: string;
  alias: string;
  realName: string;
  bankCode: 'woori' | 'kakao' | 'toss';
  bankLabel: string;
  accountNumber: string;
  relationTag: string;
  defaultAmount: number;
}

export interface UtilityBillItem {
  id: string;
  category: 'water' | 'electric' | 'apt';
  orgName: string;
  title: string;
  dueDateLabel: string;
  amount: number;
  selected: boolean;
  paid: boolean;
}

export interface AiActionCard {
  id: string;
  widgetType: ActiveWidgetType;
  badge: string;
  badgeTone: 'danger' | 'primary' | 'emerald';
  title: string;
  subtitle: string;
  promptPrefix: string;
  promptHighlight: string;
  promptSuffix: string;
  metricLabel: string;
  ctaLabel: string;
  priorityScore: number;
  dataSources: string[];
}

export interface SmartRoutineChip {
  id: string;
  recipientId?: string;
  slotAmount?: number;
  amountOptions?: number[];
  label?: string;
  frequencyBadge: string;
  actionType: 'transfer' | 'chat_budget' | 'chat_fx';
}

export interface PendingTransaction {
  type: 'transfer' | 'utility_bills' | 'card_shortfall' | 'deposit_rollover';
  title: string;
  subtitle: string;
  amount: number;
  fromAccountId?: string;
  fromAccountLabel: string;
  toAccountLabel: string;
  sourceAccountId?: string;
  billIds?: string[];
  followUpPrompt: string;
}

export interface CompletedReceipt {
  txId: string;
  type: 'transfer' | 'utility_bills' | 'card_shortfall' | 'deposit_rollover';
  title: string;
  amount: number;
  summaryRows: { label: string; value: string; highlight?: boolean }[];
  timestamp: string;
  followUpChip: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  text: string;
  budgetCard?: {
    monthBudget: number;
    spentSoFar: number;
    remaining: number;
    safeDaily: number;
    categories: { name: string; amount: number; pct: number; color: string }[];
  };
}

export interface InspectorTelemetry {
  presetName: string;
  activeStage: string;
  intentJson: Record<string, unknown>;
  dataSources: { system: string; table: string; status: string }[];
  priorityFormula: { urgency: number; impact: number; routine: number; total: number };
  guardrails: { name: string; passed: boolean; detail: string }[];
  auditLogs: string[];
}
