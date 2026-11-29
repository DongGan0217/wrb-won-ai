import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { CompletedReceipt, PendingTransaction } from '../../types/agent';

interface BiometricAuthSheetProps {
  pendingTx: PendingTransaction | null;
  receipt: CompletedReceipt | null;
  onConfirmBiometric: () => void;
  onCancelAuth: () => void;
  onFinishReceipt: () => void;
  onSelectFollowUp: (prompt: string) => void;
}

export const BiometricAuthSheet: React.FC<BiometricAuthSheetProps> = ({
  pendingTx,
  receipt,
  onConfirmBiometric,
  onCancelAuth,
  onFinishReceipt,
  onSelectFollowUp,
}) => {
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    setScanning(false);
  }, [pendingTx]);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      onConfirmBiometric();
    }, 650);
  };

  if (pendingTx && !receipt) {
    return (
      <div
        className="absolute inset-x-0 top-0 bottom-[58px] z-[45] flex flex-col justify-end p-[12px] animate-slide-up"
        style={{
          backgroundColor: 'rgba(12, 23, 35, 0.78)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="bg-white rounded-[26px] p-[20px] text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <span className="inline-block px-[9px] py-[2.5px] rounded-full bg-[#E5F4FF] text-[#2589F4] text-[10.5px] font-extrabold">
            우리WON인증 · HITL 최종 승인 게이트
          </span>

          <h3 className="mt-[10px] text-[16px] font-extrabold text-[#151C22]">{pendingTx.title}</h3>
          <p className="mt-[2px] text-[11.5px] text-[#6D747B]">{pendingTx.subtitle}</p>

          <p className="mt-[8px] text-[24px] font-extrabold text-[#2589F4] tnum">
            {pendingTx.amount.toLocaleString()}원
          </p>

          {/* Genuine APK cert_face.svg Biometric Scanner */}
          <div className="my-[16px] flex flex-col items-center">
            <button
              type="button"
              onClick={handleScan}
              className={`w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all cursor-pointer ${
                scanning
                  ? 'bg-[#2589F4]/15 ring-4 ring-[#2589F4] scale-105'
                  : 'bg-[#F2F5F9] hover:bg-[#E5F4FF] ring-2 ring-[#2589F4]/40'
              }`}
            >
              <img
                src="./woori-assets/icons/cert_face.svg"
                alt="얼굴인증"
                className="w-[38px] h-[38px]"
              />
            </button>
            <span className="mt-[8px] text-[11.5px] font-semibold text-[#495057]">
              {scanning ? '생체정보 인증 중...' : '아이콘 또는 아래 버튼을 눌러 승인하세요'}
            </span>
          </div>

          <div className="flex gap-[8px]">
            <button
              type="button"
              onClick={onCancelAuth}
              className="w-[36%] h-[46px] rounded-[14px] bg-[#F2F5F9] text-[#495057] text-[13px] font-bold cursor-pointer"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleScan}
              disabled={scanning}
              className="flex-1 h-[46px] rounded-[14px] bg-[#2589F4] text-white text-[13.5px] font-bold cursor-pointer"
            >
              {scanning ? '승인 처리 중...' : '생체인증으로 승인'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (receipt) {
    return (
      <div
        className="absolute inset-x-0 top-0 bottom-[58px] z-[45] flex flex-col justify-end p-[12px] animate-slide-up"
        style={{
          backgroundColor: 'rgba(12, 23, 35, 0.72)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="bg-white rounded-[26px] p-[18px] shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
          <div className="flex flex-col items-center text-center">
            <div className="w-[44px] h-[44px] rounded-full bg-[#E8F8EE] text-[#1D873B] flex items-center justify-center">
              <CheckCircle2 className="w-[26px] h-[26px]" />
            </div>
            <h3 className="mt-[8px] text-[16px] font-extrabold text-[#151C22]">{receipt.title}</h3>
            <p className="mt-[2px] text-[22px] font-extrabold text-[#2589F4] tnum">
              {receipt.amount.toLocaleString()}원
            </p>
          </div>

          <div className="mt-[12px] rounded-[15px] bg-[#F2F5F9] p-[12px] space-y-[6px] text-[11.5px]">
            {receipt.summaryRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="text-[#6D747B]">{row.label}</span>
                <span
                  className={`font-bold tnum ${
                    row.highlight ? 'text-[#2589F4]' : 'text-[#151C22]'
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Contextual Follow-up Agent Nudge -> Expands to Conversational Drawer */}
          <button
            type="button"
            onClick={() => onSelectFollowUp(receipt.followUpChip)}
            className="mt-[10px] w-full p-[10px] rounded-[14px] bg-[#E5F4FF] hover:bg-[#DAEEFF] flex items-center justify-between text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-[7px] min-w-0">
              <Sparkles className="w-[14px] h-[14px] text-[#2589F4] shrink-0" />
              <span className="text-[11.5px] font-bold text-[#204B85] truncate">
                AI 후속 질문: "{receipt.followUpChip}"
              </span>
            </div>
            <ArrowRight className="w-[13px] h-[13px] text-[#2589F4] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onFinishReceipt}
            className="mt-[10px] w-full h-[45px] rounded-[14px] bg-[#151C22] text-white text-[13.5px] font-bold cursor-pointer"
          >
            홈화면으로 돌아가기 (잔액 반영됨)
          </button>
        </div>
      </div>
    );
  }

  return null;
};
