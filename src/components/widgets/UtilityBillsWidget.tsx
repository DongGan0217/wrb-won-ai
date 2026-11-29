import React from 'react';
import { ArrowLeft, X, Droplets, Zap, Building2 } from 'lucide-react';
import { BankAccount, PendingTransaction, UtilityBillItem } from '../../types/agent';

interface UtilityBillsWidgetProps {
  bills: UtilityBillItem[];
  wonAccount: BankAccount;
  onToggleBill: (billId: string) => void;
  onBack: () => void;
  onClose: () => void;
  onRequestAuth: (tx: PendingTransaction) => void;
}

export const UtilityBillsWidget: React.FC<UtilityBillsWidgetProps> = ({
  bills,
  wonAccount,
  onToggleBill,
  onBack,
  onClose,
  onRequestAuth,
}) => {
  const unpaidBills = bills.filter((b) => !b.paid);
  const selectedBills = unpaidBills.filter((b) => b.selected);
  const totalAmount = selectedBills.reduce((acc, b) => acc + b.amount, 0);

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
          <span className="px-[8px] py-[2px] rounded-full bg-[#E5F4FF] text-[#2589F4] text-[10px] font-extrabold">
            UC-02 · 공과금 일괄납부
          </span>
          <button type="button" onClick={onClose} className="p-1 text-[#6D747B] cursor-pointer">
            <X className="w-[16px] h-[16px]" />
          </button>
        </div>

        <p className="text-[15px] font-extrabold text-[#151C22]">
          납부하실 공과금 목록 ({unpaidBills.length}건)
        </p>
        <p className="text-[11.5px] text-[#6D747B] mt-[2px]">
          전자고지·지로·관리비 원장을 통합 조회했습니다.
        </p>

        {/* Bills Checklist */}
        {unpaidBills.length === 0 ? (
          <div className="my-[20px] p-[18px] rounded-[16px] bg-[#F2F5F9] text-center">
            <p className="text-[13.5px] font-bold text-[#151C22]">이번 달 공과금을 모두 납부하셨어요!</p>
            <p className="text-[11.5px] text-[#6D747B] mt-1">미납 고지서 0건</p>
          </div>
        ) : (
          <div className="mt-[12px] space-y-[8px]">
            {unpaidBills.map((bill) => (
              <button
                key={bill.id}
                type="button"
                onClick={() => onToggleBill(bill.id)}
                className={`w-full text-left p-[11px] rounded-[15px] border transition-all flex items-center justify-between cursor-pointer ${
                  bill.selected
                    ? 'border-[#2589F4] bg-[#F5FAFF]'
                    : 'border-[#ECECEC] bg-white opacity-70'
                }`}
              >
                <div className="flex items-center gap-[9px] min-w-0">
                  <img
                    src={
                      bill.selected
                        ? './woori-assets/icons/check_on_circle.svg'
                        : './woori-assets/icons/check_off_circle.svg'
                    }
                    alt=""
                    className="w-[20px] h-[20px] shrink-0"
                  />
                  <div
                    className={`w-[30px] h-[30px] rounded-[9px] flex items-center justify-center shrink-0 ${
                      bill.category === 'water'
                        ? 'bg-[#E5F4FF] text-[#2589F4]'
                        : bill.category === 'electric'
                        ? 'bg-[#FFF4E5] text-[#D97706]'
                        : 'bg-[#E8F8EE] text-[#0D9488]'
                    }`}
                  >
                    {bill.category === 'water' ? (
                      <Droplets className="w-[15px] h-[15px]" />
                    ) : bill.category === 'electric' ? (
                      <Zap className="w-[15px] h-[15px]" />
                    ) : (
                      <Building2 className="w-[15px] h-[15px]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-[5px]">
                      <p className="text-[12.5px] font-bold text-[#151C22] truncate">{bill.title}</p>
                    </div>
                    <p className="text-[10.5px] text-[#6D747B] truncate">
                      {bill.orgName} ·{' '}
                      <span
                        className={
                          bill.dueDateLabel.includes('오늘')
                            ? 'text-[#EE444A] font-bold'
                            : 'text-[#2589F4] font-semibold'
                        }
                      >
                        {bill.dueDateLabel}
                      </span>
                    </p>
                  </div>
                </div>

                <span className="text-[13px] font-extrabold text-[#151C22] tnum shrink-0 ml-2">
                  {bill.amount.toLocaleString()}원
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Summary & CTA */}
        <div className="mt-[12px] pt-[11px] border-t border-[#ECECEC] space-y-[4px] text-[12px]">
          <div className="flex items-center justify-between">
            <span className="text-[#6D747B]">출금계좌 ({wonAccount.accountName})</span>
            <span className="font-semibold text-[#333A40] tnum">
              잔액 {wonAccount.balance.toLocaleString()}원
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#151C22]">선택 합계 ({selectedBills.length}건)</span>
            <span className="text-[16px] font-extrabold text-[#2589F4] tnum">
              {totalAmount.toLocaleString()}원
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={selectedBills.length === 0}
          onClick={() =>
            onRequestAuth({
              type: 'utility_bills',
              title: `공과금 ${selectedBills.length}건 일괄 납부`,
              subtitle: selectedBills.map((b) => b.title.replace('11월 ', '')).join(', '),
              amount: totalAmount,
              fromAccountLabel: `WON 통장 (${wonAccount.accountNumber})`,
              toAccountLabel: '금융결제원 통합수납원장',
              billIds: selectedBills.map((b) => b.id),
              followUpPrompt: '이번 달 남은 생활비 예산 괜찮아?',
            })
          }
          className="mt-[12px] w-full h-[48px] rounded-[15px] bg-[#2589F4] disabled:bg-[#CED4DA] hover:bg-[#1871BF] text-white text-[14px] font-bold shadow-[0_6px_18px_rgba(37,137,244,0.3)] active:scale-[0.98] transition-all cursor-pointer disabled:cursor-not-allowed"
        >
          {selectedBills.length > 0
            ? `선택한 ${selectedBills.length}건 (${totalAmount.toLocaleString()}원) 일괄 납부`
            : '납부할 항목을 선택해 주세요'}
        </button>
      </div>
    </div>
  );
};
