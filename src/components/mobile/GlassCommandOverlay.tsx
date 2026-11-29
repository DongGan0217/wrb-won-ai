import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Send, X, ChevronDown, ArrowUpRight, Zap, Check } from 'lucide-react';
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
  /* Default is NULL (Collapsed! Lists only appear when user taps recipient or amount) */
  const [activeSlotPicker, setActiveSlotPicker] = useState<{
    chipId: string;
    field: 'recipient' | 'amount';
  } | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeSlotPicker && dropdownRef.current) {
      setTimeout(() => {
        dropdownRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  }, [activeSlotPicker]);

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
    <div
      className="absolute inset-x-0 top-0 bottom-[58px] z-[40] flex flex-col justify-between animate-slide-up"
      style={{
        backgroundColor: 'rgba(12, 23, 35, 0.74)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {/* Top Header */}
      <div className="px-[16px] pt-[12px] pb-[8px] flex items-center justify-between">
        <div className="flex items-center gap-[8px]">
          <img
            src="./woori-assets/images/wb_ani_counseling.png"
            alt="위비 AI"
            className="w-[30px] h-[30px] object-contain rounded-full bg-white/15 p-0.5"
          />
          <div>
            <p className="text-[13.5px] font-bold text-white leading-tight">WON AI 컨시어지</p>
            <p className="text-[10.5px] text-white/65">데이터 맞춤 인사이트 · 원터치 루틴 허브</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-[30px] h-[30px] rounded-full bg-white/12 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
          aria-label="오버레이 닫기"
        >
          <X className="w-[16px] h-[16px]" />
        </button>
      </div>

      {/* Scrollable Middle Content: Zero-Overlap 2-Tier Hierarchy */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-[16px] py-[6px] space-y-[16px]">
        {/* Section 1: Data-Driven Recommendations (Deadlines, Shortfalls, Wealth Opportunities ONLY) */}
        <section>
          <div className="flex items-center justify-between mb-[8px]">
            <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#8FC7FF]">
              <Sparkles className="w-[12px] h-[12px]" />
              사용자 데이터 분석 맞춤 추천
            </span>
            <span className="text-[10px] text-white/50">기한 · 이상징후 · 자산기회</span>
          </div>

          <div className="space-y-[8px]">
            {actionCards.map((card, idx) => {
              const badgeCls =
                card.badgeTone === 'danger'
                  ? 'bg-[#FFEEEE] text-[#EE444A]'
                  : card.badgeTone === 'emerald'
                  ? 'bg-[#E8F8EE] text-[#1D873B]'
                  : 'bg-[#E5F4FF] text-[#2589F4]';

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectWidget(card.widgetType)}
                  className={`w-full text-left rounded-[20px] p-[13px] bg-white text-[#151C22] transition-all active:scale-[0.985] cursor-pointer ${
                    idx === 0
                      ? 'shadow-[0_10px_28px_rgba(0,0,0,0.28)] ring-1 ring-[#2589F4]/40'
                      : 'opacity-96'
                  }`}
                >
                  <div className="flex items-center justify-between mb-[5px]">
                    <span className={`px-[7px] py-[2px] rounded-full text-[10px] font-extrabold ${badgeCls}`}>
                      {card.badge}
                    </span>
                    <span className="text-[10.5px] font-bold text-[#2589F4] tnum">
                      {card.metricLabel}
                    </span>
                  </div>
                  <p className="text-[13px] font-extrabold text-[#151C22] leading-[1.35]">
                    {card.title}
                  </p>
                  <p className="mt-[2.5px] text-[11px] text-[#6D747B] leading-[1.38]">
                    {card.subtitle}
                  </p>
                  <div className="mt-[8px] pt-[7px] border-t border-[#ECECEC] flex items-center justify-between">
                    <span className="text-[10px] text-[#8295A7] truncate">
                      근거: {card.dataSources.join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#2589F4] shrink-0">
                      {card.ctaLabel}
                      <ArrowUpRight className="w-[12px] h-[12px]" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Recent & Frequent Smart Routines (Multi-Slot Transfer + Non-overlapping Queries) */}
        <section>
          <div className="flex items-center justify-between mb-[8px]">
            <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-white/90">
              <Zap className="w-[12px] h-[12px] text-[#FBBF24]" />
              최근 · 자주 사용하는 원터치 루틴
            </span>
            <span className="text-[10px] text-white/50">대상 · 금액 탭하여 변경</span>
          </div>

          <div className="space-y-[8px]">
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
                  <div
                    key={chip.id}
                    className="rounded-[16px] bg-white/13 border border-white/18 px-[12px] py-[10px] text-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center flex-wrap gap-[5px] text-[12.5px] font-semibold">
                        {/* Slot 1: Recipient Selector Pill */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSlotPicker(chip.id, 'recipient');
                          }}
                          className={`inline-flex items-center gap-[2px] px-[8px] py-[2px] rounded-full text-[12px] font-extrabold transition-colors cursor-pointer ${
                            isRecOpen
                              ? 'bg-white text-[#151C22]'
                              : 'bg-[#2589F4] text-white hover:bg-[#3194F7]'
                          }`}
                        >
                          <span>'{selectedRec.alias}'</span>
                          <ChevronDown
                            className={`w-[12px] h-[12px] transition-transform ${
                              isRecOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <span>에게</span>

                        {/* Slot 2: Amount Selector Pill */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSlotPicker(chip.id, 'amount');
                          }}
                          className={`inline-flex items-center gap-[2px] px-[8px] py-[2px] rounded-full text-[12px] font-extrabold tnum transition-colors cursor-pointer ${
                            isAmtOpen
                              ? 'bg-white text-[#151C22]'
                              : 'bg-[#2589F4] text-white hover:bg-[#3194F7]'
                          }`}
                        >
                          <span>{(amountVal / 10000).toLocaleString()}만원</span>
                          <ChevronDown
                            className={`w-[12px] h-[12px] transition-transform ${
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
                          className="hover:underline cursor-pointer"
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
                        className="shrink-0 px-[10px] py-[4px] rounded-full bg-white/20 hover:bg-white/30 text-[10.5px] font-bold cursor-pointer"
                      >
                        실행
                      </button>
                    </div>

                    <div className="mt-[4px] flex items-center justify-between text-[10px] text-white/55 tnum">
                      <span>
                        {selectedRec.realName} ({selectedRec.bankLabel} {selectedRec.accountNumber})
                      </span>
                    </div>

                    {/* Dropdown List 1: Recipient List (Shown ONLY when recipient pill is clicked!) */}
                    {isRecOpen && (
                      <div
                        ref={dropdownRef}
                        className="mt-[8px] pt-[8px] border-t border-white/15 space-y-[4px] animate-slide-up"
                      >
                        <p className="text-[10px] font-bold text-sky-300 px-1 mb-1">
                          받을 사람 선택 (최근 · 가족 · 자주 이체)
                        </p>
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
                              className={`w-full px-[10px] py-[7px] rounded-[10px] flex items-center justify-between text-left text-[11.5px] cursor-pointer transition-colors ${
                                selected
                                  ? 'bg-[#2589F4] text-white font-bold'
                                  : 'bg-white/8 text-white/85 hover:bg-white/16'
                              }`}
                            >
                              <div className="flex items-center gap-[6px] min-w-0">
                                <span className="font-bold">
                                  {rec.alias} ({rec.realName})
                                </span>
                                <span className="text-[10px] opacity-75 truncate tnum">
                                  {rec.bankLabel} {rec.accountNumber}
                                </span>
                              </div>
                              {selected && <Check className="w-[13px] h-[13px] shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Dropdown List 2: Amount List (Shown ONLY when amount pill is clicked!) */}
                    {isAmtOpen && (
                      <div
                        ref={dropdownRef}
                        className="mt-[8px] pt-[8px] border-t border-white/15 space-y-[4px] animate-slide-up"
                      >
                        <p className="text-[10px] font-bold text-sky-300 px-1 mb-1">
                          보낼 금액 선택
                        </p>
                        <div className="grid grid-cols-5 gap-[5px]">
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
                                  className={`py-[6px] rounded-[9px] text-[11px] font-bold tnum cursor-pointer transition-colors ${
                                    active
                                      ? 'bg-[#2589F4] text-white'
                                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                                  }`}
                                >
                                  {(opt / 10000).toLocaleString()}만
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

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
                  className="w-full text-left rounded-[15px] bg-white/11 hover:bg-white/18 border border-white/14 px-[12px] py-[9px] text-white flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[12px] font-semibold">{chip.label}</p>
                    <p className="text-[10px] text-white/50 mt-[1px]">{chip.frequencyBadge}</p>
                  </div>
                  <span className="shrink-0 px-[9px] py-[3.5px] rounded-full bg-white/15 text-[10.5px] font-bold">
                    조회
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Active Natural Language Input Form */}
      <form
        onSubmit={handleFormSubmit}
        className="p-[12px] border-t border-white/12 bg-[#0E1824]/80"
      >
        <div className="gemini-ambient-shell">
          <div className="gemini-ambient-inner h-[44px] px-[13px] flex items-center gap-[8px]">
            <Sparkles className="w-[15px] h-[15px] text-[#2589F4] shrink-0" />
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="예) 배우자에게 50만원 송금, 공과금 납부..."
              className="flex-1 bg-transparent text-[12.5px] text-[#151C22] placeholder-[#8295A7] focus:outline-none"
            />
            {inputText.trim() ? (
              <button
                type="submit"
                className="w-[28px] h-[28px] rounded-full bg-[#2589F4] text-white flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="명령 전송"
              >
                <Send className="w-[12px] h-[12px]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSubmitNaturalInput("'어머니'에게 20만원 송금해줘")}
                title="음성 명령 시뮬레이션"
                className="w-[28px] h-[28px] rounded-full bg-[#F2F5F9] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <img src="./woori-assets/icons/mic.svg" alt="음성" className="w-[15px] h-[15px]" />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};
