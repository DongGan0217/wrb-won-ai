import React, { useState } from 'react';
import { ArrowLeft, X, AlertCircle, Check } from 'lucide-react';
import { BankAccount, PendingTransaction, RecipientProfile } from '../../types/agent';

interface TransferWidgetProps {
  initialAmount: number;
  initialRecipientId: string;
  recipients: RecipientProfile[];
  accounts: BankAccount[];
  onBack: () => void;
  onClose: () => void;
  onRequestAuth: (tx: PendingTransaction) => void;
  onFallbackShortfall: () => void;
}

export const TransferWidget: React.FC<TransferWidgetProps> = ({
  initialAmount,
  initialRecipientId,
  recipients,
  accounts,
  onBack,
  onClose,
  onRequestAuth,
  onFallbackShortfall,
}) => {
  const [amount, setAmount] = useState<number>(initialAmount);
  const [recipientId, setRecipientId] = useState<string>(initialRecipientId);
  const [fromAccountId, setFromAccountId] = useState<string>('woori-main');

  /* Option C: Dedicated Sub-Bottom-Sheet for Withdrawal Account Selection */
  const [showAccountSubSheet, setShowAccountSubSheet] = useState<boolean>(false);
  const [showRecipientPicker, setShowRecipientPicker] = useState<boolean>(false);

  const selectedRecipient =
    recipients.find((r) => r.id === recipientId) ?? recipients[0];
  const selectedFromAccount =
    accounts.find((a) => a.id === fromAccountId) ?? accounts[0];

  const insufficient = amount > selectedFromAccount.balance;
  const formatAccountFullName = (acc: BankAccount) =>
    acc.accountName.startsWith(acc.bankLabel)
      ? acc.accountName
      : `${acc.bankLabel} ${acc.accountName}`;

  const wooriAccounts = accounts.filter((a) => a.group === 'woori');
  const openBankingAccounts = accounts.filter((a) => a.group === 'openbanking');

  return (
    <div
      className="absolute inset-x-0 top-0 bottom-[58px] z-[42] flex flex-col justify-end p-[12px] animate-slide-up"
      style={{
        backgroundColor: 'rgba(12, 23, 35, 0.74)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="relative bg-white rounded-[24px] p-[18px] shadow-[0_18px_40px_rgba(0,0,0,0.38)] overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-[12px]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#6D747B] hover:text-[#151C22] cursor-pointer"
          >
            <ArrowLeft className="w-[14px] h-[14px]" />
            <span>추천 목록</span>
          </button>
          <span className="px-[8px] py-[2px] rounded-full bg-[#E5F4FF] text-[#2589F4] text-[10px] font-extrabold">
            UC-01 · 멀티슬롯 송금
          </span>
          <button type="button" onClick={onClose} className="p-1 text-[#6D747B] cursor-pointer">
            <X className="w-[16px] h-[16px]" />
          </button>
        </div>

        {/* Recipient Summary (Editable) */}
        <div className="p-[12px] rounded-[16px] bg-[#F2F5F9]">
          <div className="flex items-center justify-between gap-[10px]">
            <div className="flex items-center gap-[10px] min-w-0">
              <div className="w-[36px] h-[36px] rounded-full bg-[#DCEEFF] flex items-center justify-center shrink-0">
                {selectedRecipient.bankCode === 'woori' ? (
                  <img
                    src="./woori-assets/images/bank_icon_020.png"
                    alt="우리은행"
                    className="w-[22px] h-[22px] object-contain"
                  />
                ) : (
                  <span className="text-[11px] font-extrabold text-[#2589F4]">
                    {selectedRecipient.bankLabel.slice(0, 2)}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-[5px]">
                  <p className="text-[14px] font-extrabold text-[#151C22] truncate">
                    {selectedRecipient.realName} ({selectedRecipient.alias})
                  </p>
                </div>
                <p className="text-[11px] text-[#6D747B] tnum truncate">
                  {selectedRecipient.bankLabel} {selectedRecipient.accountNumber}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowRecipientPicker((prev) => !prev)}
              className="shrink-0 px-[9px] py-[5px] rounded-[9px] bg-white border border-[#DEE2E6] text-[11px] font-bold text-[#333A40] hover:border-[#2589F4] hover:text-[#2589F4] cursor-pointer"
            >
              대상변경
            </button>
          </div>

          {showRecipientPicker && (
            <div className="mt-[9px] pt-[9px] border-t border-[#DEE2E6] grid grid-cols-2 gap-[5px]">
              {recipients.map((rec) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => {
                    setRecipientId(rec.id);
                    setShowRecipientPicker(false);
                  }}
                  className={`px-[9px] py-[6px] rounded-[9px] text-left text-[11px] cursor-pointer ${
                    rec.id === selectedRecipient.id
                      ? 'bg-[#2589F4] text-white font-bold'
                      : 'bg-white text-[#333A40] hover:bg-[#E5F4FF]'
                  }`}
                >
                  <p className="font-bold">{rec.alias} ({rec.realName})</p>
                  <p className="text-[9.5px] opacity-75">{rec.bankLabel}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* FDS Safe Account Verification Shield */}
        <div className="mt-[8px] px-[10px] py-[6.5px] rounded-[11px] bg-[#E8F8EE] flex items-center gap-[7px]">
          <img src="./woori-assets/icons/shield_won.svg" alt="안심" className="w-[15px] h-[15px]" />
          <span className="text-[10.5px] font-semibold text-[#1D873B]">
            사기 신고 이력 없음 · {selectedRecipient.relationTag} 확인됨
          </span>
        </div>

        {/* Editable Amount Display */}
        <div className="mt-[13px] text-center">
          <p className="text-[11px] text-[#6D747B] font-medium">보내실 금액</p>
          <div className="mt-[2px] flex items-center justify-center">
            <span className="text-[26px] font-extrabold text-[#151C22] tnum tracking-[-0.02em]">
              {amount.toLocaleString()}원
            </span>
          </div>

          <div className="mt-[8px] flex items-center gap-[5px]">
            {[
              { label: '+1만', delta: 10000 },
              { label: '+5만', delta: 50000 },
              { label: '+10만', delta: 100000 },
              { label: '초기화', delta: 0 },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() =>
                  btn.delta === 0 ? setAmount(initialAmount) : setAmount((p) => p + btn.delta)
                }
                className="flex-1 h-[29px] rounded-[9px] bg-[#F2F5F9] hover:bg-[#E5F4FF] hover:text-[#2589F4] text-[#333A40] text-[11px] font-bold tnum cursor-pointer transition-colors"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Option C: Withdrawal Account Summary Box + [계좌변경] Sub-Sheet Trigger */}
        <div className="mt-[13px] p-[11px] rounded-[14px] bg-[#F2F5F9] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10.5px] text-[#6D747B] font-semibold block">출금계좌</span>
            <p className="text-[12.5px] font-extrabold text-[#151C22] truncate">
              {formatAccountFullName(selectedFromAccount)}
            </p>
            <p
              className={`text-[11px] font-bold tnum ${
                insufficient ? 'text-[#EE444A]' : 'text-[#2589F4]'
              }`}
            >
              출금가능 {selectedFromAccount.balance.toLocaleString()}원
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAccountSubSheet(true)}
            className="shrink-0 px-[10px] py-[6px] rounded-[10px] bg-white border border-[#DEE2E6] text-[11.5px] font-bold text-[#333A40] hover:border-[#2589F4] hover:text-[#2589F4] shadow-2xs cursor-pointer"
          >
            계좌변경
          </button>
        </div>

        {insufficient ? (
          <div className="mt-[10px] space-y-[7px]">
            <div className="p-[9px] rounded-[11px] bg-[#FFEEEE] flex items-center gap-2 text-[#EE444A] text-[11px] font-semibold">
              <AlertCircle className="w-[14px] h-[14px] shrink-0" />
              <span>
                선택 계좌 잔액이 {(amount - selectedFromAccount.balance).toLocaleString()}원 부족합니다.
              </span>
            </div>
            <div className="flex gap-[6px]">
              <button
                type="button"
                onClick={() => setShowAccountSubSheet(true)}
                className="flex-1 h-[44px] rounded-[13px] bg-[#151C22] text-white text-[12.5px] font-bold cursor-pointer"
              >
                다른 출금계좌 선택
              </button>
              <button
                type="button"
                onClick={onFallbackShortfall}
                className="flex-1 h-[44px] rounded-[13px] bg-[#2589F4] text-white text-[12.5px] font-bold cursor-pointer"
              >
                잔액 채우기
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              onRequestAuth({
                type: 'transfer',
                title: `'${selectedRecipient.alias}(${selectedRecipient.realName})'님께 송금`,
                subtitle: `수수료 면제 · ${selectedRecipient.bankLabel} ${selectedRecipient.accountNumber}`,
                amount,
                fromAccountId: selectedFromAccount.id,
                fromAccountLabel: `${selectedFromAccount.bankLabel} ${selectedFromAccount.accountName} (${selectedFromAccount.accountNumber})`,
                toAccountLabel: `${selectedRecipient.realName} · ${selectedRecipient.bankLabel}`,
                followUpPrompt: '이번 달 남은 생활비 예산 괜찮아?',
              })
            }
            className="mt-[12px] w-full h-[47px] rounded-[15px] bg-[#2589F4] hover:bg-[#1871BF] text-white text-[13.5px] font-bold flex items-center justify-center gap-[8px] shadow-[0_6px_18px_rgba(37,137,244,0.32)] active:scale-[0.98] transition-all cursor-pointer tnum"
          >
            <span>
              {selectedFromAccount.accountName}에서 {amount.toLocaleString()}원 송금
            </span>
          </button>
        )}

        {/* Option C: Account Selection Sub-Bottom-Sheet (Grouped by Woori / OpenBanking) */}
        {showAccountSubSheet && (
          <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] z-[55] flex flex-col justify-end animate-slide-up">
            <div className="bg-white rounded-t-[24px] p-[16px] shadow-[0_-10px_30px_rgba(0,0,0,0.2)] max-h-[92%] overflow-y-auto no-scrollbar">
              <div className="w-[34px] h-[4px] rounded-full bg-[#DEE2E6] mx-auto mb-[10px]" />
              <div className="flex items-center justify-between mb-[12px]">
                <h4 className="text-[14.5px] font-extrabold text-[#151C22]">출금계좌 선택</h4>
                <button
                  type="button"
                  onClick={() => setShowAccountSubSheet(false)}
                  className="p-1 text-[#6D747B] cursor-pointer"
                >
                  <X className="w-[16px] h-[16px]" />
                </button>
              </div>

              {/* Group 1: Woori Bank Accounts */}
              <div className="mb-[10px]">
                <p className="text-[10.5px] font-bold text-[#8295A7] mb-[6px]">우리은행 계좌</p>
                <div className="space-y-[6px]">
                  {wooriAccounts.map((acc) => {
                    const active = acc.id === selectedFromAccount.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => {
                          setFromAccountId(acc.id);
                          setShowAccountSubSheet(false);
                        }}
                        className={`w-full p-[10px] rounded-[13px] border text-left flex items-center justify-between cursor-pointer transition-colors ${
                          active
                            ? 'border-[#2589F4] bg-[#F0F7FF]'
                            : 'border-[#ECECEC] bg-white hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[12.5px] font-bold text-[#151C22]">
                              {acc.accountName}
                            </span>
                            {acc.badge && (
                              <span className="px-[5px] py-[1px] rounded bg-[#EFF3F6] text-[9.5px] text-[#6D747B] font-semibold">
                                {acc.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[10.5px] text-[#6D747B] tnum">
                            {acc.bankLabel} {acc.accountNumber}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[12.5px] font-extrabold text-[#151C22] tnum">
                            {acc.balance.toLocaleString()}원
                          </span>
                          {active && <Check className="w-[15px] h-[15px] text-[#2589F4]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: Open-Banking Accounts */}
              <div>
                <p className="text-[10.5px] font-bold text-[#8295A7] mb-[6px]">
                  오픈뱅킹 타행 계좌 (수수료 면제)
                </p>
                <div className="space-y-[6px]">
                  {openBankingAccounts.map((acc) => {
                    const active = acc.id === selectedFromAccount.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => {
                          setFromAccountId(acc.id);
                          setShowAccountSubSheet(false);
                        }}
                        className={`w-full p-[10px] rounded-[13px] border text-left flex items-center justify-between cursor-pointer transition-colors ${
                          active
                            ? 'border-[#2589F4] bg-[#F0F7FF]'
                            : 'border-[#ECECEC] bg-white hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div>
                          <span className="text-[12.5px] font-bold text-[#151C22]">
                            {acc.accountName}
                          </span>
                          <p className="text-[10.5px] text-[#6D747B] tnum">
                            {acc.bankLabel} {acc.accountNumber}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[12.5px] font-extrabold text-[#151C22] tnum">
                            {acc.balance.toLocaleString()}원
                          </span>
                          {active && <Check className="w-[15px] h-[15px] text-[#2589F4]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
