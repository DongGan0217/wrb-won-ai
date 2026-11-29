import React, { useState } from 'react';
import { ArrowLeft, X, ArrowDown } from 'lucide-react';
import { BankAccount, PendingTransaction } from '../../types/agent';
import { CARD_PAYMENT_DUE_AMOUNT } from '../../data/mockBankingData';

interface CardShortfallWidgetProps {
  accounts: BankAccount[];
  onBack: () => void;
  onClose: () => void;
  onRequestAuth: (tx: PendingTransaction) => void;
}

export const CardShortfallWidget: React.FC<CardShortfallWidgetProps> = ({
  accounts,
  onBack,
  onClose,
  onRequestAuth,
}) => {
  const wonAccount = accounts.find((a) => a.id === 'woori-main')!;
  const openAccounts = accounts.filter((a) => a.id === 'toss-open' || a.id === 'sc-open');
  const [selectedSourceId, setSelectedSourceId] = useState<string>('toss-open');

  const shortfall = Math.max(0, CARD_PAYMENT_DUE_AMOUNT - wonAccount.balance);
  const fillAmount = shortfall > 0 ? shortfall : 300000;
  const selectedSource = openAccounts.find((a) => a.id === selectedSourceId) ?? openAccounts[0];
  const fillRatio = Math.min(100, Math.round((wonAccount.balance / CARD_PAYMENT_DUE_AMOUNT) * 100));

  return (
    <div
      className="absolute inset-x-0 top-0 bottom-[58px] z-[42] flex flex-col justify-end p-[12px] animate-slide-up"
      style={{
        backgroundColor: 'rgba(12, 23, 35, 0.72)',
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
          <span className="px-[8px] py-[2px] rounded-full bg-[#FFEEEE] text-[#EE444A] text-[10px] font-extrabold">
            UC-04 · 오픈뱅킹 잔액 채우기
          </span>
          <button type="button" onClick={onClose} className="p-1 text-[#6D747B] cursor-pointer">
            <X className="w-[16px] h-[16px]" />
          </button>
        </div>

        {/* Shortfall Gauge Box */}
        <div className="rounded-[16px] bg-[#F2F5F9] p-[13px]">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-bold text-[#333A40]">내일(11/30) 우리카드 결제예정액</span>
            <span className="font-extrabold text-[#151C22] tnum">
              {CARD_PAYMENT_DUE_AMOUNT.toLocaleString()}원
            </span>
          </div>

          <div className="mt-[8px] h-[8px] rounded-full bg-[#DEE2E6] overflow-hidden flex">
            <div
              className="h-full bg-[#2589F4] transition-all"
              style={{ width: `${fillRatio}%` }}
            />
            {shortfall > 0 && (
              <div
                className="h-full bg-[#EE444A]/80"
                style={{ width: `${100 - fillRatio}%` }}
              />
            )}
          </div>

          <div className="mt-[7px] flex items-center justify-between text-[11px] tnum">
            <span className="text-[#6D747B]">
              현재 WON 통장 잔액: <strong>{wonAccount.balance.toLocaleString()}원</strong>
            </span>
            {shortfall > 0 ? (
              <span className="font-extrabold text-[#EE444A]">
                부족분 {shortfall.toLocaleString()}원
              </span>
            ) : (
              <span className="font-extrabold text-[#1D873B]">결제 잔액 충족됨 ✓</span>
            )}
          </div>
        </div>

        {/* Source Open-Banking Account Picker (Directly linked to Home Accounts!) */}
        <div className="mt-[12px]">
          <p className="text-[11.5px] font-bold text-[#333A40] mb-[7px]">
            어느 연결 계좌에서 가져올까요? (수수료 0원)
          </p>
          <div className="space-y-[6px]">
            {openAccounts.map((acc) => {
              const isSelected = acc.id === selectedSource.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => setSelectedSourceId(acc.id)}
                  className={`w-full p-[10px] rounded-[14px] border flex items-center justify-between text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#2589F4] bg-[#F5FAFF]'
                      : 'border-[#ECECEC] bg-white'
                  }`}
                >
                  <div>
                    <p className="text-[12.5px] font-bold text-[#151C22]">{acc.accountName}</p>
                    <p className="text-[10.5px] text-[#6D747B] tnum">
                      {acc.bankLabel} {acc.accountNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[12.5px] font-extrabold text-[#151C22] tnum">
                      {acc.balance.toLocaleString()}원
                    </p>
                    <span className="text-[10px] text-[#2589F4] font-semibold">출금 가능</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="my-[9px] flex items-center justify-center gap-1 text-[11px] font-bold text-[#2589F4]">
          <ArrowDown className="w-[13px] h-[13px]" />
          <span>우리은행 WON 통장 ({wonAccount.accountNumber})으로 즉시 충전</span>
        </div>

        <button
          type="button"
          onClick={() =>
            onRequestAuth({
              type: 'card_shortfall',
              title: `결제계좌 부족분 ${fillAmount.toLocaleString()}원 채우기`,
              subtitle: `${selectedSource.accountName} → 우리 WON 통장`,
              amount: fillAmount,
              fromAccountLabel: `${selectedSource.accountName} (${selectedSource.accountNumber})`,
              toAccountLabel: `우리 WON 통장 (${wonAccount.accountNumber})`,
              sourceAccountId: selectedSource.id,
              followUpPrompt: '이번 달 남은 생활비 예산 괜찮아?',
            })
          }
          className="w-full h-[48px] rounded-[15px] bg-[#2589F4] hover:bg-[#1871BF] text-white text-[14px] font-bold shadow-[0_6px_18px_rgba(37,137,244,0.3)] active:scale-[0.98] transition-all cursor-pointer"
        >
          Face ID로 {fillAmount.toLocaleString()}원 즉시 채우기
        </button>
      </div>
    </div>
  );
};
