import React, { useState } from 'react';
import { Sparkles, Send, X, ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import {
  ActiveWidgetType,
  AiActionCard,
  RecipientProfile,
  SmartRoutineChip,
} from '../../types/agent';

interface GlassCommandOverlayProps {
  actionCards: AiActionCard[];
  routineChips: SmartRoutineChip[];
  recipients: RecipientProfile[];
  onUpdateRoutineRecipient: (chipId: string, recipientId: string) => void;
  onUpdateRoutineAmount: (chipId: string, newAmount: number) => void;
  onSelectWidget: (
    widgetType: ActiveWidgetType,
    options?: { customAmount?: number; recipientId?: string }
  ) => void;
  onExecuteRoutineChat: (type: 'chat_budget' | 'chat_fx', label: string) => void;
  onSubmitNaturalInput: (text: string) => void;
  onClose: () => void;
}

export const GlassCommandOverlay: React.FC<GlassCommandOverlayProps> = ({
  actionCards,
  routineChips,
  recipients,
  onUpdateRoutineRecipient,
  onUpdateRoutineAmount,
  onSelectWidget,
  onExecuteRoutineChat,
  onSubmitNaturalInput,
  onClose,
}) => {
  const [inputText, setInputText] = useState('');
  /* Collapsed by default — opens compact tray only when recipient or amount slot is tapped */
  const [activeSlotPicker, setActiveSlotPicker] = useState<{
    chipId: string;
    field: 'recipient' | 'amount';
  } | null>(null);

  const toggleSlotPicker = (chipId: string, field: 'recipient' | 'amount') => {
    setActiveSlotPicker((prev) =>
      prev && prev.chipId === chipId && prev.field === field ? null : { chipId, field }
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSubmitNaturalInput(inputText);
    setInputText('');
  };

  return (
    /* UX v3 Option A: Borderless Minimal List with ~45% Open Blurred Top Breathing Room */
    <div
      onClick={onClose}
      className="absolute inset-x-0 top-0 bottom-[58px] z-[40] flex flex-col justify-between px-[16px] pt-[14px] pb-[12px] animate-slide-up"
      style={{
        backgroundColor: 'rgba(12, 22, 34, 0.68)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      {/* Minimal Top-Right Close Button ONLY (Upper ~45% left spacious & open) */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="w-[28px] h-[28px] rounded-full bg-white/10 hover:bg-white/20 text-white/80 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="오버레이 닫기"
        >
          <X className="w-[14px] h-[14px]" />
        </button>
      </div>

      {/* Bottom-Anchored Compact Prompt List & Input Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="space-y-[13px]"
      >
        {/* 1. Data-Driven Custom Suggestions (Borderless 12px Single-Line Prompts) */}
        <section className="space-y-[2px]">
          <p className="text-[10.5px] font-semibold text-sky-300/85 px-[6px] mb-[4px] tracking-tight">
            맞춤 제안
          </p>

          {actionCards.map((card) => {
            const sparkleColor =
              card.badgeTone === 'danger'
                ? 'text-rose-400'
                : card.badgeTone === 'emerald'
                ? 'text-emerald-400'
                : 'text-sky-400';

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectWidget(card.widgetType)}
                className="w-full px-[8px] py-[6.5px] rounded-[9px] hover:bg-white/10 active:bg-white/15 flex items-center justify-between gap-2 text-left text-[12px] text-white/90 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-[8px] min-w-0">
                  <span className={`text-[10px] shrink-0 ${sparkleColor}`}>✦</span>
                  <span className="truncate">
                    {card.promptPrefix}
                    <strong className="font-bold text-sky-300 tnum">
                      {card.promptHighlight}
                    </strong>
                    {card.promptSuffix}
                  </span>
                </div>
                <ChevronRight className="w-[13px] h-[13px] text-white/40 shrink-0" />
              </button>
            );
          })}
        </section>

        {/* Subtle Hairline Divider */}
        <div className="border-t border-white/14" />

        {/* 2. Frequent Smart Routines (Compact 12px Lines & Multi-Slot Inline Tray) */}
        <section className="space-y-[3px]">
          <p className="text-[10.5px] font-semibold text-white/55 px-[6px] mb-[4px] tracking-tight">
            자주 쓰는 루틴
          </p>

          {routineChips.map((chip) => {
            if (chip.actionType === 'transfer') {
              const selectedRec =
                recipients.find((r) => r.id === chip.recipientId) ?? recipients[0];
              const amountVal = chip.slotAmount ?? 100000;
              const isRecOpen =
                activeSlotPicker?.chipId === chip.id && activeSlotPicker?.field === 'recipient';
              const isAmtOpen =
                activeSlotPicker?.chipId === chip.id && activeSlotPicker?.field === 'amount';

              return (
                <div key={chip.id} className="px-[8px] py-[5px] rounded-[9px]">
                  <div className="flex items-center justify-between gap-2 text-[12px] text-white/90">
                    <div className="flex items-center flex-wrap gap-[4px]">
                      <span className="text-amber-300 text-[11px] mr-[2px]">⚡</span>

                      {/* Recipient Slot Pill */}
                      <button
                        type="button"
                        onClick={() => toggleSlotPicker(chip.id, 'recipient')}
                        className={`inline-flex items-center gap-[2px] px-[7px] py-[1.5px] rounded-[6px] text-[11.5px] font-semibold transition-colors cursor-pointer ${
                          isRecOpen
                            ? 'bg-[#2589F4] text-white'
                            : 'bg-white/15 hover:bg-white/25 text-sky-200'
                        }`}
                      >
                        <span>{selectedRec.alias}</span>
                        <ChevronDown
                          className={`w-[11px] h-[11px] transition-transform ${
                            isRecOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <span className="text-white/80">에게</span>

                      {/* Amount Slot Pill */}
                      <button
                        type="button"
                        onClick={() => toggleSlotPicker(chip.id, 'amount')}
                        className={`inline-flex items-center gap-[2px] px-[7px] py-[1.5px] rounded-[6px] text-[11.5px] font-semibold tnum transition-colors cursor-pointer ${
                          isAmtOpen
                            ? 'bg-[#2589F4] text-white'
                            : 'bg-white/15 hover:bg-white/25 text-sky-200'
                        }`}
                      >
                        <span>{(amountVal / 10000).toLocaleString()}만원</span>
                        <ChevronDown
                          className={`w-[11px] h-[11px] transition-transform ${
                            isAmtOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onSelectWidget('transfer', {
                            customAmount: amountVal,
                            recipientId: selectedRec.id,
                          })
                        }
                        className="text-white/90 hover:text-white cursor-pointer"
                      >
                        송금해줘
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectWidget('transfer', {
                          customAmount: amountVal,
                          recipientId: selectedRec.id,
                        })
                      }
                      className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-semibold text-sky-300 hover:text-sky-200 cursor-pointer"
                    >
                      <span>실행</span>
                      <ChevronRight className="w-[12px] h-[12px]" />
                    </button>
                  </div>

                  {/* Compact Inline Tray: Recipient List (Only when clicked) */}
                  {isRecOpen && (
                    <div className="mt-[6px] p-[6px] rounded-[11px] bg-[#0F1722]/92 border border-white/15 flex flex-wrap gap-[5px] animate-slide-up">
                      {recipients.map((rec) => {
                        const selected = rec.id === selectedRec.id;
                        return (
                          <button
                            key={rec.id}
                            type="button"
                            onClick={() => {
                              onUpdateRoutineRecipient(chip.id, rec.id);
                              setActiveSlotPicker(null);
                            }}
                            className={`px-[8px] py-[4.5px] rounded-[7px] text-[11px] cursor-pointer transition-colors ${
                              selected
                                ? 'bg-[#2589F4] text-white font-bold'
                                : 'bg-white/10 text-white/80 hover:bg-white/20'
                            }`}
                          >
                            <span>{rec.alias}</span>
                            <span className="opacity-65 text-[10px] ml-1">{rec.bankLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Compact Inline Tray: Amount List (Only when clicked) */}
                  {isAmtOpen && (
                    <div className="mt-[6px] p-[6px] rounded-[11px] bg-[#0F1722]/92 border border-white/15 flex items-center gap-[5px] animate-slide-up">
                      {(chip.amountOptions ?? [50000, 100000, 200000, 300000, 500000]).map(
                        (opt) => {
                          const active = amountVal === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                onUpdateRoutineAmount(chip.id, opt);
                                setActiveSlotPicker(null);
                              }}
                              className={`flex-1 py-[4.5px] rounded-[7px] text-[11px] font-semibold tnum cursor-pointer transition-colors ${
                                active
                                  ? 'bg-[#2589F4] text-white font-bold'
                                  : 'bg-white/10 text-white/80 hover:bg-white/20'
                              }`}
                            >
                              {(opt / 10000).toLocaleString()}만
                            </button>
                          );
                        }
                      )}
                    </div>
                  )}
                </div>
              );
            }

            const shortLabel = (chip.label ?? '')
              .replace(' 및 남은 예산', '')
              .replace(' 실시간 환율(USD·JPY) 및', ' USD · JPY');

            return (
              <button
                key={chip.id}
                type="button"
                onClick={() =>
                  onExecuteRoutineChat(
                    chip.actionType as 'chat_budget' | 'chat_fx',
                    chip.label ?? ''
                  )
                }
                className="w-full px-[8px] py-[6px] rounded-[9px] hover:bg-white/10 active:bg-white/15 flex items-center justify-between gap-2 text-left text-[12px] text-white/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-[8px] min-w-0">
                  <RotateCcw className="w-[11px] h-[11px] text-white/45 shrink-0" />
                  <span className="truncate">{shortLabel}</span>
                </div>
                <ChevronRight className="w-[13px] h-[13px] text-white/35 shrink-0" />
              </button>
            );
          })}
        </section>

        {/* 3. Gemini-Border Compact Input Bar */}
        <form onSubmit={handleFormSubmit} className="pt-[2px]">
          <div className="gemini-ambient-shell">
            <div className="gemini-ambient-inner h-[42px] px-[13px] flex items-center gap-[8px]">
              <Sparkles className="w-[14px] h-[14px] text-[#2589F4] shrink-0" />
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="무엇이든 물어보세요..."
                className="flex-1 bg-transparent text-[12px] text-[#151C22] placeholder-[#8295A7] focus:outline-none"
              />
              {inputText.trim() ? (
                <button
                  type="submit"
                  className="w-[26px] h-[26px] rounded-full bg-[#2589F4] text-white flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="명령 전송"
                >
                  <Send className="w-[11.5px] h-[11.5px]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSubmitNaturalInput("'어머니'에게 20만원 송금해줘")}
                  title="음성 명령 시뮬레이션"
                  className="w-[26px] h-[26px] rounded-full bg-[#F2F5F9] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <img src="./woori-assets/icons/mic.svg" alt="음성" className="w-[14px] h-[14px]" />
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
