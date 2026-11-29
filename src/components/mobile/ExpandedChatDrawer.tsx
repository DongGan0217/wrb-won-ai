import React, { useState } from 'react';
import { ArrowLeft, Send, Sparkles, X } from 'lucide-react';
import { ChatMessage } from '../../types/agent';

interface ExpandedChatDrawerProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onBackToHub: () => void;
  onClose: () => void;
}

export const ExpandedChatDrawer: React.FC<ExpandedChatDrawerProps> = ({
  messages,
  onSendMessage,
  onBackToHub,
  onClose,
}) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="absolute inset-x-0 top-0 bottom-[58px] z-[44] bg-[#F2F5F9] flex flex-col animate-slide-up">
      {/* Header */}
      <div className="h-[48px] px-[14px] bg-white border-b border-[#ECECEC] flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-1 text-[12px] font-bold text-[#333A40] cursor-pointer"
        >
          <ArrowLeft className="w-[15px] h-[15px]" />
          <span>AI 추천 허브</span>
        </button>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-[14px] h-[14px] text-[#2589F4]" />
          <span className="text-[13.5px] font-extrabold text-[#151C22]">WON AI 재무코칭</span>
        </div>
        <button type="button" onClick={onClose} className="p-1 text-[#6D747B] cursor-pointer">
          <X className="w-[16px] h-[16px]" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-[14px] space-y-[12px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-[18px] px-[13px] py-[10px] text-[12.5px] leading-[1.45] ${
                msg.role === 'user'
                  ? 'bg-[#2589F4] text-white font-semibold rounded-br-[4px]'
                  : 'bg-white text-[#151C22] shadow-2xs rounded-bl-[4px]'
              }`}
            >
              {msg.text}
            </div>

            {msg.budgetCard && (
              <div className="mt-[8px] w-full rounded-[20px] bg-white p-[14px] border border-[#E6ECF2] shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] font-bold text-[#6D747B]">11월 잔여 생활비 예산</span>
                  <span className="px-[7px] py-[1.5px] rounded-full bg-[#E8F8EE] text-[#1D873B] text-[10px] font-extrabold">
                    안정권 유지 중
                  </span>
                </div>
                <p className="mt-[4px] text-[20px] font-extrabold text-[#151C22] tnum">
                  {msg.budgetCard.remaining.toLocaleString()}원 남음
                </p>
                <p className="text-[11px] text-[#6D747B] tnum">
                  월 목표 {msg.budgetCard.monthBudget.toLocaleString()}원 중{' '}
                  {msg.budgetCard.spentSoFar.toLocaleString()}원 지출 (일 권장{' '}
                  {msg.budgetCard.safeDaily.toLocaleString()}원)
                </p>

                <div className="mt-[10px] space-y-[7px]">
                  {msg.budgetCard.categories.map((cat) => (
                    <div key={cat.name}>
                      <div className="flex justify-between text-[11px] mb-[2px] tnum">
                        <span className="font-semibold text-[#333A40]">{cat.name}</span>
                        <span className="text-[#6D747B]">
                          {cat.amount.toLocaleString()}원 ({cat.pct}%)
                        </span>
                      </div>
                      <div className="h-[6px] rounded-full bg-[#EFF3F6] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-[10px] bg-white border-t border-[#ECECEC]">
        <div className="h-[42px] rounded-full bg-[#F2F5F9] px-[12px] flex items-center gap-[8px]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="추가 질문을 입력하세요 (예: 공과금 납부해줘)"
            className="flex-1 bg-transparent text-[12px] text-[#151C22] placeholder-[#8295A7] focus:outline-none"
          />
          <button
            type="submit"
            className="w-[28px] h-[28px] rounded-full bg-[#2589F4] text-white flex items-center justify-center cursor-pointer"
          >
            <Send className="w-[12px] h-[12px]" />
          </button>
        </div>
      </form>
    </div>
  );
};
