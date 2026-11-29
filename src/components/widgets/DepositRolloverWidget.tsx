import React from 'react';
import { ArrowLeft, X, TrendingUp } from 'lucide-react';
import { PendingTransaction } from '../../types/agent';

interface DepositRolloverWidgetProps {
  onBack: () => void;
  onClose: () => void;
  onRequestAuth: (tx: PendingTransaction) => void;
}

export const DepositRolloverWidget: React.FC<DepositRolloverWidgetProps> = ({
  onBack,
  onClose,
  onRequestAuth,
}) => {
  return (
    <div
      className="absolute inset-x-0 top-0 bottom-[58px] z-[42] flex flex-col justify-end p-[12px] animate-slide-up"
      style={{
        backgroundColor: 'rgba(12, 23, 35, 0.74)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="bg-white rounded-[24px] p-[18px] shadow-[0_18px_40px_rgba(0,0,0,0.38)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-[10px]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#6D747B] hover:text-[#151C22] cursor-pointer"
          >
            <ArrowLeft className="w-[14px] h-[14px]" />
            <span>추천 목록</span>
          </button>
          <span className="px-[8px] py-[2px] rounded-full bg-[#E8F8EE] text-[#1D873B] text-[10px] font-extrabold">
            UC-07 · 예금 만기 갈아타기
          </span>
          <button type="button" onClick={onClose} className="p-1 text-[#6D747B] cursor-pointer">
            <X className="w-[16px] h-[16px]" />
          </button>
        </div>

        <p className="text-[15px] font-extrabold text-[#151C22]">
          만기 예금 우대금리 재예치 시뮬레이션
        </p>
        <p className="text-[11.5px] text-[#6D747B] mt-[2px]">
          김우리님의 급여이체 · 카드실적 우대조건이 자동 충족됩니다.
        </p>

        {/* Rate Comparison Box */}
        <div className="mt-[12px] grid grid-cols-2 gap-[8px] tnum">
          <div className="rounded-[15px] bg-[#F2F5F9] p-[12px]">
            <span className="text-[10.5px] font-bold text-[#6D747B]">일반 자동재예치</span>
            <p className="text-[17px] font-extrabold text-[#495057] mt-[3px]">연 2.80%</p>
            <p className="text-[11px] text-[#6D747B] mt-[4px]">세후이자 710,640원</p>
          </div>

          <div className="rounded-[15px] bg-[#E5F4FF] border border-[#2589F4] p-[12px]">
            <span className="text-[10.5px] font-extrabold text-[#2589F4]">AI 맞춤 특판 갈아타기</span>
            <p className="text-[17px] font-extrabold text-[#151C22] mt-[3px]">연 3.65%</p>
            <p className="text-[11px] font-bold text-[#2589F4] mt-[4px]">세후이자 894,640원</p>
          </div>
        </div>

        <div className="mt-[10px] p-[11px] rounded-[13px] bg-[#E8F8EE] flex items-center justify-between text-[#1D873B]">
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold">
            <TrendingUp className="w-[15px] h-[15px]" />
            <span>1년 만기 시 추가 수령 세후 이자</span>
          </div>
          <span className="text-[13.5px] font-extrabold tnum">+184,000원</span>
        </div>

        <div className="mt-[12px] pt-[10px] border-t border-[#ECECEC] flex items-center justify-between text-[12px] tnum">
          <span className="text-[#6D747B]">재예치 대상 원금 (12/01 만기)</span>
          <span className="font-extrabold text-[#151C22]">30,000,000원</span>
        </div>

        <button
          type="button"
          onClick={() =>
            onRequestAuth({
              type: 'deposit_rollover',
              title: 'WON플러스 특판예금(연 3.65%) 만기 갈아타기 예약',
              subtitle: '12/01 만기일 자동 전환 · 예상 추가이자 +184,000원',
              amount: 30000000,
              fromAccountLabel: '기존 WON플러스 예금 (만기 도래)',
              toAccountLabel: '우리 첫거래우대·주거래 특판예금 (12개월)',
              followUpPrompt: '이번 달 남은 생활비 예산 괜찮아?',
            })
          }
          className="mt-[12px] w-full h-[48px] rounded-[15px] bg-[#2589F4] hover:bg-[#1871BF] text-white text-[13.5px] font-bold shadow-[0_6px_18px_rgba(37,137,244,0.3)] active:scale-[0.98] transition-all cursor-pointer"
        >
          Face ID로 우대금리 갈아타기 예약
        </button>
      </div>
    </div>
  );
};
