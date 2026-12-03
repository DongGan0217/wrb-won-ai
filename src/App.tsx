import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Smartphone } from 'lucide-react';
import {
  ActiveWidgetType,
  AgentOverlayState,
  BankAccount,
  ChatMessage,
  CompletedReceipt,
  HomeTabId,
  InspectorTelemetry,
  PendingTransaction,
  ScenarioPresetId,
  SmartRoutineChip,
  UtilityBillItem,
} from './types/agent';
import {
  buildAiActionCards,
  CARD_PAYMENT_DUE_AMOUNT,
  INITIAL_ACCOUNTS,
  INITIAL_ROUTINE_CHIPS,
  INITIAL_UTILITY_BILLS,
  parseNaturalCommand,
  PRESET_META,
  RECIPIENT_PROFILES,
} from './data/mockBankingData';
import { GalaxyS26Frame } from './components/mobile/GalaxyS26Frame';
import { WooriHomeScreen } from './components/mobile/WooriHomeScreen';
import { BottomTabBar } from './components/mobile/BottomTabBar';
import { ProactiveAmbientBar } from './components/mobile/ProactiveAmbientBar';
import { GlassCommandOverlay } from './components/mobile/GlassCommandOverlay';
import { TransferWidget } from './components/widgets/TransferWidget';
import { UtilityBillsWidget } from './components/widgets/UtilityBillsWidget';
import { CardShortfallWidget } from './components/widgets/CardShortfallWidget';
import { DepositRolloverWidget } from './components/widgets/DepositRolloverWidget';
import { BiometricAuthSheet } from './components/widgets/BiometricAuthSheet';
import { ExpandedChatDrawer } from './components/mobile/ExpandedChatDrawer';
import { ScenarioController } from './components/studio/ScenarioController';
import { ArchitectureInspector } from './components/studio/ArchitectureInspector';

export function App() {
  const [preset, setPreset] = useState<ScenarioPresetId>('utility_due');
  const [overlayState, setOverlayState] = useState<AgentOverlayState>('closed');
  const [activeWidget, setActiveWidget] = useState<ActiveWidgetType>(null);
  const [activeTab, setActiveTab] = useState<HomeTabId>('home');

  const [accounts, setAccounts] = useState<BankAccount[]>(INITIAL_ACCOUNTS);
  const [bills, setBills] = useState<UtilityBillItem[]>(INITIAL_UTILITY_BILLS);
  const [routineChips, setRoutineChips] = useState<SmartRoutineChip[]>(INITIAL_ROUTINE_CHIPS);
  const [depositRolledOver, setDepositRolledOver] = useState<boolean>(false);

  const [hideBalance, setHideBalance] = useState<boolean>(false);
  const [standaloneMode, setStandaloneMode] = useState<boolean>(false);
  const [presentationFullscreen, setPresentationFullscreen] = useState<boolean>(false);
  const prevStandaloneBeforeFs = useRef<boolean>(false);

  const enterFullscreenPresentation = useCallback(() => {
    setPresentationFullscreen((alreadyFs) => {
      if (!alreadyFs) {
        prevStandaloneBeforeFs.current = standaloneMode;
      }
      return true;
    });
    setStandaloneMode(true);
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, [standaloneMode]);

  const exitFullscreenPresentation = useCallback(() => {
    setPresentationFullscreen(false);
    setStandaloneMode(prevStandaloneBeforeFs.current);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.code === 'KeyF' || e.key === 'f' || e.key === 'F' || e.key === 'ㄹ') {
          e.preventDefault();
          enterFullscreenPresentation();
          return;
        }
      }

      if (e.key === 'Escape') {
        if (presentationFullscreen || standaloneMode) {
          e.preventDefault();
          exitFullscreenPresentation();
        }
      }
    };

    const handleFullscreenChange = () => {
      /* When browser exits native fullscreen via ESC, restore previous mode automatically */
      if (!document.fullscreenElement && presentationFullscreen) {
        setPresentationFullscreen(false);
        setStandaloneMode(prevStandaloneBeforeFs.current);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [enterFullscreenPresentation, exitFullscreenPresentation, presentationFullscreen, standaloneMode]);

  const [transferInitAmount, setTransferInitAmount] = useState<number>(100000);
  const [transferInitRecipientId, setTransferInitRecipientId] = useState<string>('rec-mom');

  const [pendingTx, setPendingTx] = useState<PendingTransaction | null>(null);
  const [receipt, setReceipt] = useState<CompletedReceipt | null>(null);
  const [lastUpdatedAccountIds, setLastUpdatedAccountIds] = useState<string[]>([]);
  const [lastIntentName, setLastIntentName] = useState<string>('AMBIENT_GRAY_SUGGESTION_IDLE');
  const [auditLogs, setAuditLogs] = useState<string[]>([
    '[23:58:01] Gemini-Border Ambient Bar initialized (Inline Gray Suggestion)',
    '[23:58:01] Zero-Overlap Taxonomy verified: Top Insights(3) vs Routines(3)',
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'agent',
      text: '김우리님의 입출금·카드·공과금·예금 만기 흐름을 실시간 분석했습니다. 무엇을 도와드릴까요?',
    },
  ]);

  const appendLog = (msg: string) => {
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);
    setAuditLogs((prev) => [`[${ts}] ${msg}`, ...prev.slice(0, 9)]);
  };

  const wonAccount = useMemo(
    () => accounts.find((a) => a.id === 'woori-main')!,
    [accounts]
  );

  const unpaidBills = useMemo(() => bills.filter((b) => !b.paid), [bills]);

  const actionCards = useMemo(
    () => buildAiActionCards(preset, unpaidBills, wonAccount.balance, depositRolledOver),
    [preset, unpaidBills, wonAccount.balance, depositRolledOver]
  );

  const currentPresetMeta = PRESET_META[preset];

  const handleOpenHub = () => {
    setOverlayState('command_hub');
    setLastIntentName('OPEN_GLASS_COMMAND_OVERLAY');
    appendLog('User tapped Gemini Ambient Bar -> Glass Overlay (blur 20px) opened');
  };

  const handleSelectWidget = (
    widgetType: ActiveWidgetType,
    options?: { customAmount?: number; recipientId?: string }
  ) => {
    if (!widgetType) return;
    if (widgetType === 'transfer') {
      const txChip = routineChips.find((c) => c.id === 'routine-transfer');
      const recId = options?.recipientId ?? txChip?.recipientId ?? 'rec-mom';
      const amt = options?.customAmount ?? txChip?.slotAmount ?? 100000;
      setTransferInitRecipientId(recId);
      setTransferInitAmount(amt);
      setLastIntentName('INTENT_MULTI_SLOT_TRANSFER');
    } else if (widgetType === 'utility_bills') {
      setLastIntentName('INTENT_PAY_UTILITY_BILLS');
    } else if (widgetType === 'card_shortfall') {
      setLastIntentName('INTENT_OPENBANKING_SWEEP_SHORTFALL');
    } else if (widgetType === 'deposit_rollover') {
      setLastIntentName('INTENT_DEPOSIT_MATURITY_ROLLOVER');
    }
    setActiveWidget(widgetType);
    setOverlayState('inline_widget');
    appendLog(`Launched Inline Widget: ${widgetType}`);
  };

  const handleUpdateRoutineRecipient = (chipId: string, recipientId: string) => {
    const profile = RECIPIENT_PROFILES.find((r) => r.id === recipientId);
    setRoutineChips((prev) =>
      prev.map((c) =>
        c.id === chipId
          ? { ...c, recipientId, slotAmount: profile?.defaultAmount ?? c.slotAmount }
          : c
      )
    );
    setTransferInitRecipientId(recipientId);
    if (profile) {
      setTransferInitAmount(profile.defaultAmount);
      appendLog(`Updated Routine Recipient -> ${profile.alias}(${profile.realName})`);
    }
  };

  const handleUpdateRoutineAmount = (chipId: string, newAmount: number) => {
    setRoutineChips((prev) =>
      prev.map((c) => (c.id === chipId ? { ...c, slotAmount: newAmount } : c))
    );
    setTransferInitAmount(newAmount);
    appendLog(`Updated Routine Amount -> ${newAmount.toLocaleString()}원`);
  };

  const handleToggleBill = (billId: string) => {
    setBills((prev) =>
      prev.map((b) => (b.id === billId ? { ...b, selected: !b.selected } : b))
    );
  };

  const handleRequestAuth = (tx: PendingTransaction) => {
    setPendingTx(tx);
    setReceipt(null);
    setOverlayState('biometric_auth');
    setLastIntentName('STEPUP_BIOMETRIC_HITL_GATE');
    appendLog(`HITL Biometric Gate requested (${tx.amount.toLocaleString()}원)`);
  };

  const handleConfirmBiometric = () => {
    if (!pendingTx) return;
    const txId = `WRB-${Math.floor(100000 + Math.random() * 900000)}`;

    if (pendingTx.type === 'transfer') {
      const withdrawId = pendingTx.fromAccountId ?? 'woori-main';
      const targetAcc = accounts.find((a) => a.id === withdrawId) ?? wonAccount;
      const nextBal = targetAcc.balance - pendingTx.amount;

      const withdrawLabel = targetAcc.accountName.startsWith(targetAcc.bankLabel)
        ? targetAcc.accountName
        : `${targetAcc.bankLabel} ${targetAcc.accountName}`;

      setAccounts((prev) =>
        prev.map((a) => (a.id === withdrawId ? { ...a, balance: nextBal } : a))
      );
      setLastUpdatedAccountIds([withdrawId]);
      setReceipt({
        txId,
        type: 'transfer',
        title: `${pendingTx.title} 완료`,
        amount: pendingTx.amount,
        summaryRows: [
          { label: '받는 분', value: pendingTx.toAccountLabel },
          { label: '출금 계좌', value: withdrawLabel },
          { label: '출금 후 잔액', value: `${nextBal.toLocaleString()}원`, highlight: true },
          { label: '수수료', value: '면제 (0원)' },
        ],
        timestamp: '2026.11.29 23:58',
        followUpChip: pendingTx.followUpPrompt,
      });
    } else if (pendingTx.type === 'utility_bills') {
      const nextWonBal = wonAccount.balance - pendingTx.amount;
      const targetIds = pendingTx.billIds ?? [];
      setAccounts((prev) =>
        prev.map((a) => (a.id === 'woori-main' ? { ...a, balance: nextWonBal } : a))
      );
      setBills((prev) =>
        prev.map((b) => (targetIds.includes(b.id) ? { ...b, paid: true } : b))
      );
      setLastUpdatedAccountIds(['woori-main']);
      setReceipt({
        txId,
        type: 'utility_bills',
        title: `공과금 ${targetIds.length}건 일괄 납부 완료`,
        amount: pendingTx.amount,
        summaryRows: [
          { label: '납부 내역', value: pendingTx.subtitle },
          { label: '출금 계좌', value: '우리 WON 통장' },
          { label: '납부 후 잔액', value: `${nextWonBal.toLocaleString()}원`, highlight: true },
          { label: '전자수납번호', value: txId },
        ],
        timestamp: '2026.11.29 23:58',
        followUpChip: pendingTx.followUpPrompt,
      });
    } else if (pendingTx.type === 'card_shortfall') {
      const srcId = pendingTx.sourceAccountId ?? 'toss-open';
      const nextWonBal = wonAccount.balance + pendingTx.amount;
      setAccounts((prev) =>
        prev.map((a) => {
          if (a.id === 'woori-main') return { ...a, balance: nextWonBal };
          if (a.id === srcId) return { ...a, balance: a.balance - pendingTx.amount };
          return a;
        })
      );
      setLastUpdatedAccountIds(['woori-main', srcId]);
      setReceipt({
        txId,
        type: 'card_shortfall',
        title: '오픈뱅킹 결제계좌 잔액 채우기 완료',
        amount: pendingTx.amount,
        summaryRows: [
          { label: '출금 계좌', value: pendingTx.fromAccountLabel },
          { label: '입금 계좌', value: '우리 WON 통장' },
          {
            label: '충전 후 WON통장 잔액',
            value: `${nextWonBal.toLocaleString()}원 (결제액 충족)`,
            highlight: true,
          },
        ],
        timestamp: '2026.11.29 23:58',
        followUpChip: pendingTx.followUpPrompt,
      });
    } else if (pendingTx.type === 'deposit_rollover') {
      setDepositRolledOver(true);
      setReceipt({
        txId,
        type: 'deposit_rollover',
        title: '우대금리(연 3.65%) 만기 갈아타기 예약 완료',
        amount: pendingTx.amount,
        summaryRows: [
          { label: '전환 예정일', value: '2026.12.01 (만기 당일 자동 실행)' },
          { label: '적용 우대금리', value: '연 3.65% (세후 +184,000원 이득)', highlight: true },
          { label: '예약 번호', value: txId },
        ],
        timestamp: '2026.11.29 23:58',
        followUpChip: pendingTx.followUpPrompt,
      });
    }

    setHideBalance(false);
    setPendingTx(null);
    setOverlayState('receipt');
    setLastIntentName('LEDGER_COMMIT_SUCCESS');
    appendLog(`Biometric Verified -> Ledger TX [${txId}] committed`);
  };

  const openBudgetCoachingChat = (userQuestion: string) => {
    setLastIntentName('INTENT_FINANCIAL_COACHING_QA');
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: userQuestion },
      {
        id: `a-${Date.now() + 1}`,
        role: 'agent',
        text: `현재 지출 추이와 고정비를 반영한 결과, 이번 달 생활비 예산은 48만원 여유가 있습니다. 남은 기간 하루 48,000원 이내로 지출하시면 월 저축 목표를 100% 달성할 수 있어요.`,
        budgetCard: {
          monthBudget: 1500000,
          spentSoFar: 1020000,
          remaining: 480000,
          safeDaily: 48000,
          categories: [
            { name: '식비 · 외식', amount: 460000, pct: 45, color: '#2589F4' },
            { name: '공과금 · 관리비', amount: 142000, pct: 14, color: '#0D9488' },
            { name: '쇼핑 · 생활', amount: 418000, pct: 41, color: '#6366F1' },
          ],
        },
      },
    ]);
    setReceipt(null);
    setOverlayState('expanded_chat');
    appendLog(`Opened Spending & Budget Report: "${userQuestion}"`);
  };

  const openFxRateChat = (userQuestion: string) => {
    setLastIntentName('INTENT_FX_RATE_CHECK');
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: userQuestion },
      {
        id: `a-${Date.now() + 1}`,
        role: 'agent',
        text: `현재 우리WON 환전주머니 기준 실시간 환율은 미국 USD 1,392.40원(90% 환율우대 적용), 일본 JPY(100엔) 912.80원(90% 우대)입니다. 최근 1개월 평균 대비 엔화가 낮은 구간입니다.`,
      },
    ]);
    setReceipt(null);
    setOverlayState('expanded_chat');
    appendLog('Queried Exchange Pocket FX Rates (USD / JPY)');
  };

  const handleRoutineChat = (type: 'chat_budget' | 'chat_fx', label: string) => {
    if (type === 'chat_fx') openFxRateChat(label);
    else openBudgetCoachingChat(label);
  };

  const handleNaturalInput = (text: string) => {
    const parsed = parseNaturalCommand(text);
    setLastIntentName(parsed.intentName);
    appendLog(`NLU Parsed "${text}" -> ${parsed.intentName}`);
    if (parsed.route === 'transfer') {
      handleSelectWidget('transfer', {
        customAmount: parsed.extractedAmount,
        recipientId: parsed.extractedRecipientId,
      });
    } else if (parsed.route === 'utility_bills') {
      handleSelectWidget('utility_bills');
    } else if (parsed.route === 'card_shortfall') {
      handleSelectWidget('card_shortfall');
    } else if (parsed.route === 'deposit_rollover') {
      handleSelectWidget('deposit_rollover');
    } else if (parsed.route === 'chat_fx') {
      openFxRateChat(text);
    } else {
      openBudgetCoachingChat(text);
    }
  };

  const handleResetAll = () => {
    setAccounts(INITIAL_ACCOUNTS);
    setBills(INITIAL_UTILITY_BILLS);
    setRoutineChips(INITIAL_ROUTINE_CHIPS);
    setDepositRolledOver(false);
    setOverlayState('closed');
    setActiveWidget(null);
    setPendingTx(null);
    setReceipt(null);
    setLastUpdatedAccountIds([]);
    setLastIntentName('AMBIENT_GRAY_SUGGESTION_IDLE');
    appendLog('Demo state & balances reset to initial values');
  };

  const currentRecipient = useMemo(
    () =>
      RECIPIENT_PROFILES.find((r) => r.id === transferInitRecipientId) ??
      RECIPIENT_PROFILES[0],
    [transferInitRecipientId]
  );

  const telemetry: InspectorTelemetry = useMemo(
    () => ({
      presetName: currentPresetMeta.label,
      activeStage: overlayState.toUpperCase(),
      intentJson: {
        intent: lastIntentName,
        overlay_state: overlayState,
        active_widget: activeWidget,
        slots: {
          recipient:
            activeWidget === 'transfer'
              ? `${currentRecipient.alias}(${currentRecipient.realName})`
              : undefined,
          transfer_amount_krw: activeWidget === 'transfer' ? transferInitAmount : undefined,
          unpaid_bills_count: unpaidBills.length,
          won_account_balance: wonAccount.balance,
          card_shortfall: Math.max(0, CARD_PAYMENT_DUE_AMOUNT - wonAccount.balance),
        },
      },
      dataSources: [
        { system: '우리 코어뱅킹', table: 'ACCT_BAL_4_LINKED', status: 'SYNCED' },
        { system: '금융결제원 지로', table: 'EBILL_UNPAID_3', status: 'SYNCED' },
        { system: '수신 만기·우대엔진', table: 'DEPOSIT_D2_MATCH', status: 'READY' },
      ],
      priorityFormula: currentPresetMeta.scoring,
      guardrails: [
        {
          name: 'Zero-Overlap 추천·루틴 분리',
          passed: true,
          detail: '데이터 인사이트(연체·마감·만기) vs 반복 루틴(송금·조회) 중복 0건',
        },
        {
          name: 'Mandatory HITL 생체인증 (cert_face)',
          passed: true,
          detail: '선택 출금계좌 검증 및 고객 생체인증 승인 필수',
        },
        {
          name: 'FDS & 사기계좌 안심 검증 (shield_won)',
          passed: true,
          detail: '더치트·경찰청 사기 이력 0건 실시간 조회 통과',
        },
      ],
      auditLogs,
    }),
    [
      currentPresetMeta,
      overlayState,
      lastIntentName,
      activeWidget,
      currentRecipient,
      transferInitAmount,
      unpaidBills.length,
      wonAccount.balance,
      auditLogs,
    ]
  );

  return (
    <div
      className={
        presentationFullscreen
          ? 'h-dvh overflow-hidden bg-[#0B111B] text-white flex flex-col items-center justify-center p-0'
          : 'min-h-screen bg-[#0B111B] text-white flex flex-col items-center justify-center p-4 lg:p-6'
      }
    >
      {standaloneMode && !presentationFullscreen && (
        <div className="mb-3">
          <button
            type="button"
            onClick={() => setStandaloneMode(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C273B] border border-white/15 text-[12px] font-bold text-[#7CC4FA] hover:bg-[#2589F4] hover:text-white transition-colors cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>컨설팅 데모 스튜디오(듀얼 패널) 다시 열기 (ESC)</span>
          </button>
        </div>
      )}
      {presentationFullscreen && (
        <button
          type="button"
          onClick={exitFullscreenPresentation}
          title="ESC 키를 눌러 이전 모드로 복귀"
          className="fixed top-4 right-4 z-50 px-3 py-1 rounded-full bg-white/8 hover:bg-white/18 border border-white/12 text-[11px] text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          ESC · 이전 모드 복귀
        </button>
      )}

      <div
        className={
          presentationFullscreen
            ? 'h-full w-full flex items-center justify-center'
            : 'flex flex-col xl:flex-row items-center justify-center gap-6 max-w-[1200px] w-full'
        }
      >
        {!standaloneMode && (
          <ScenarioController
            preset={preset}
            hideBalance={hideBalance}
            standaloneMode={standaloneMode}
            onChangePreset={(next) => {
              setPreset(next);
              appendLog(`Switched Context Preset -> ${next}`);
            }}
            onToggleHideBalance={() => setHideBalance((prev) => !prev)}
            onToggleStandalone={enterFullscreenPresentation}
            onQuickLaunchDemo={(demo) => handleSelectWidget(demo)}
            onResetAll={handleResetAll}
          />
        )}

        {/* Center: Samsung Galaxy S26 Precision Mobile Frame (360 x 780 CSS px / Full-Height in Fullscreen) */}
        <GalaxyS26Frame fullscreen={presentationFullscreen}>
          {/* 1. Authentic Woori WON Banking Home Screen */}
          <WooriHomeScreen
            accounts={accounts}
            hideBalance={hideBalance}
            onToggleHideBalance={() => setHideBalance((prev) => !prev)}
            lastUpdatedAccountIds={lastUpdatedAccountIds}
            onOpenAiHub={handleOpenHub}
            onQuickTransferClick={() => handleSelectWidget('transfer')}
          />

          {/* 2. Option A + Gemini Animated Gradient Border Ambient Bar (Inline Gray Suggestion) */}
          {overlayState === 'closed' && (
            <ProactiveAmbientBar
              suggestions={currentPresetMeta.graySuggestions}
              onInputFocus={handleOpenHub}
            />
          )}

          {/* 3. Glassmorphic Command Overlay (Zero-Overlap + Collapsed Multi-Slot Routine) */}
          {overlayState === 'command_hub' && (
            <GlassCommandOverlay
              actionCards={actionCards}
              routineChips={routineChips}
              recipients={RECIPIENT_PROFILES}
              onUpdateRoutineRecipient={handleUpdateRoutineRecipient}
              onUpdateRoutineAmount={handleUpdateRoutineAmount}
              onSelectWidget={handleSelectWidget}
              onExecuteRoutineChat={handleRoutineChat}
              onSubmitNaturalInput={handleNaturalInput}
              onClose={() => setOverlayState('closed')}
            />
          )}

          {/* 4. Inline Generative UI Widgets */}
          {overlayState === 'inline_widget' && activeWidget === 'transfer' && (
            <TransferWidget
              initialAmount={transferInitAmount}
              initialRecipientId={transferInitRecipientId}
              recipients={RECIPIENT_PROFILES}
              accounts={accounts}
              onBack={() => setOverlayState('command_hub')}
              onClose={() => setOverlayState('closed')}
              onRequestAuth={handleRequestAuth}
              onFallbackShortfall={() => handleSelectWidget('card_shortfall')}
            />
          )}

          {overlayState === 'inline_widget' && activeWidget === 'utility_bills' && (
            <UtilityBillsWidget
              bills={bills}
              wonAccount={wonAccount}
              onToggleBill={handleToggleBill}
              onBack={() => setOverlayState('command_hub')}
              onClose={() => setOverlayState('closed')}
              onRequestAuth={handleRequestAuth}
            />
          )}

          {overlayState === 'inline_widget' && activeWidget === 'card_shortfall' && (
            <CardShortfallWidget
              accounts={accounts}
              onBack={() => setOverlayState('command_hub')}
              onClose={() => setOverlayState('closed')}
              onRequestAuth={handleRequestAuth}
            />
          )}

          {overlayState === 'inline_widget' && activeWidget === 'deposit_rollover' && (
            <DepositRolloverWidget
              onBack={() => setOverlayState('command_hub')}
              onClose={() => setOverlayState('closed')}
              onRequestAuth={handleRequestAuth}
            />
          )}

          {/* 5. Step-up Biometric HITL Auth & Receipt */}
          {(overlayState === 'biometric_auth' || overlayState === 'receipt') && (
            <BiometricAuthSheet
              pendingTx={pendingTx}
              receipt={receipt}
              onConfirmBiometric={handleConfirmBiometric}
              onCancelAuth={() => setOverlayState('inline_widget')}
              onFinishReceipt={() => {
                setReceipt(null);
                setOverlayState('closed');
              }}
              onSelectFollowUp={openBudgetCoachingChat}
            />
          )}

          {/* 6. Expanded Conversational Coaching Drawer */}
          {overlayState === 'expanded_chat' && (
            <ExpandedChatDrawer
              messages={chatMessages}
              onSendMessage={handleNaturalInput}
              onBackToHub={() => setOverlayState('command_hub')}
              onClose={() => setOverlayState('closed')}
            />
          )}

          {/* 7. Preserved Fixed 5-Tab Bottom Navigation Bar */}
          <BottomTabBar
            activeTab={activeTab}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              if (tab === 'home') setOverlayState('closed');
            }}
          />
        </GalaxyS26Frame>

        {!standaloneMode && <ArchitectureInspector telemetry={telemetry} />}
      </div>
    </div>
  );
}

export default App;
