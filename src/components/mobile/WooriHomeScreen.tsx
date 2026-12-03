import React, { useState } from 'react';
import { Copy, Check, ChevronLeft, ChevronRight, Pause } from 'lucide-react';
import { BankAccount } from '../../types/agent';

interface WooriHomeScreenProps {
  accounts: BankAccount[];
  hideBalance: boolean;
  onToggleHideBalance: () => void;
  lastUpdatedAccountIds: string[];
  onOpenAiHub: () => void;
  onQuickTransferClick: (account: BankAccount) => void;
}

const BankBadgeIcon: React.FC<{ bankCode: BankAccount['bankCode'] }> = ({ bankCode }) => {
  if (bankCode === 'woori') {
    return (
      <div className="w-[36px] h-[36px] rounded-full bg-[#DCEEFF] flex items-center justify-center shrink-0 overflow-hidden">
        <img
          src="./woori-assets/images/bank_icon_020.png"
          alt="우리은행"
          className="w-[24px] h-[24px] object-contain"
        />
      </div>
    );
  }
  if (bankCode === 'toss') {
    return (
      <div className="w-[36px] h-[36px] rounded-full bg-[#F2F6FC] flex items-center justify-center shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12.8 4.2C8.6 4.2 5.2 7.5 5.2 11.6C5.2 14.3 6.7 16.7 9 17.9L15.8 6.4C14.9 4.9 13.9 4.2 12.8 4.2Z"
            fill="#3182F6"
          />
          <path
            d="M16.4 6.9L9.5 18.2C10.5 18.7 11.6 19 12.8 19C17 19 20.4 15.7 20.4 11.6C20.4 9.7 18.8 8 16.4 6.9Z"
            fill="#1B64DA"
          />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-[36px] h-[36px] rounded-full bg-[#0F75BC] flex items-center justify-center shrink-0">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M15.5 6.5C13.5 5 10 5.5 9.5 7.8C9 9.8 14.8 11.2 14.5 14.5C14.2 17.2 10.5 18.2 8.2 16.8"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="12" cy="11.5" r="2.2" fill="#38D430" />
      </svg>
    </div>
  );
};

export const WooriHomeScreen: React.FC<WooriHomeScreenProps> = ({
  accounts,
  hideBalance,
  onToggleHideBalance,
  lastUpdatedAccountIds,
  onOpenAiHub,
  onQuickTransferClick,
}) => {
  const [homeMode, setHomeMode] = useState<'normal' | 'easy'>('normal');
  const [showTopPromo, setShowTopPromo] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, num: string) => {
    navigator.clipboard?.writeText(num).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar bg-white pb-[122px]">
      {/* Upper Sky Hero & Account Container (#EFF3F6 -> #E5F4FF -> #E8F2FE -> #FFFFFF) */}
      <div
        style={{
          background:
            'linear-gradient(180deg, #EFF3F6 0%, #E5F4FF 22%, #E8F2FE 84%, #FFFFFF 100%)',
        }}
        className="px-[16px] pt-[6px] pb-[14px]"
      >
        {/* 1. Top AppBar: [일반홈 | 쉬운] Switcher + 4 Action Icons */}
        <header className="flex items-center justify-between h-[38px] mb-[8px]">
          <div className="inline-flex items-center bg-[#90979F] p-[2px] rounded-full h-[28px]">
            <button
              type="button"
              onClick={() => setHomeMode('normal')}
              className={`px-[9px] h-[24px] rounded-full text-[11.5px] transition-all cursor-pointer ${
                homeMode === 'normal'
                  ? 'bg-white text-[#151C22] font-bold shadow-xs'
                  : 'text-white font-medium'
              }`}
            >
              일반홈
            </button>
            <button
              type="button"
              onClick={() => setHomeMode('easy')}
              className={`px-[9px] h-[24px] rounded-full text-[11.5px] transition-all cursor-pointer ${
                homeMode === 'easy'
                  ? 'bg-white text-[#151C22] font-bold shadow-xs'
                  : 'text-white font-medium'
              }`}
            >
              쉬운
            </button>
          </div>

          <div className="flex items-center gap-[11px]">
            <button
              type="button"
              title="우리WON지갑"
              className="w-[26px] h-[26px] flex items-center justify-center cursor-pointer"
            >
              <img
                src="./woori-assets/icons/woori_won_wallet.svg"
                alt="지갑"
                className="w-[21px] h-[21px]"
              />
            </button>

            {/* Existing Tiny Top-Right AI Icon (Connected to AI Hub for comparison) */}
            <button
              type="button"
              onClick={onOpenAiHub}
              title="상단 AI 아이콘"
              className="relative w-[26px] h-[26px] flex items-center justify-center cursor-pointer"
            >
              <span className="w-[21px] h-[21px] rounded-full border-[1.6px] border-[#151C22]/80 flex items-center justify-center text-[8.5px] font-extrabold text-[#151C22]">
                AI
              </span>
              <span className="absolute -top-0.5 -right-0.5 text-[9px] text-[#6366F1]">✦</span>
            </button>

            <button
              type="button"
              title="알림"
              className="relative w-[26px] h-[26px] flex items-center justify-center cursor-pointer"
            >
              <img src="./woori-assets/icons/alarm.svg" alt="알림" className="w-[21px] h-[21px]" />
              <span className="absolute top-[2px] right-[2px] w-[4.5px] h-[4.5px] rounded-full bg-[#EE444A]" />
            </button>

            <button
              type="button"
              title="전체메뉴"
              className="w-[26px] h-[26px] flex items-center justify-center cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6.5H20M4 12H20M4 17.5H20"
                  stroke="#151C22"
                  strokeOpacity="0.82"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>

        {/* 2. Dismissible Top Promo Notification Card */}
        {showTopPromo && (
          <div className="bg-white rounded-[16px] px-[13px] py-[11px] mb-[8px] flex items-center justify-between shadow-[0_2px_10px_rgba(12,23,35,0.03)]">
            <div className="flex items-center gap-[10px]">
              <div className="w-[34px] h-[34px] rounded-[11px] bg-[#FFEFF2] flex items-center justify-center shrink-0">
                <img src="./woori-assets/icons/gift.svg" alt="혜택" className="w-[20px] h-[20px]" />
              </div>
              <div className="leading-[1.32]">
                <p className="text-[12.5px] font-bold text-[#151C22]">블랙프라이데이 파격세일!</p>
                <p className="text-[12px] font-semibold text-[#333A40]">통신비 최종혜택가 0원</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowTopPromo(false)}
              className="p-1 opacity-55 hover:opacity-90 cursor-pointer"
              aria-label="배너 닫기"
            >
              <img src="./woori-assets/icons/close_md.svg" alt="닫기" className="w-[15px] h-[15px]" />
            </button>
          </div>
        )}

        {/* 3. Wibee Friends Living Room Hero Illustration & Controls ([홈계좌설정] / [잔액숨김]) */}
        <div className="relative h-[86px] flex items-end justify-between pb-[6px]">
          {/* Cozy Living Room + Wibee Friends Illustration matching Fold8 Capture */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <svg width="260" height="82" viewBox="0 0 260 82" fill="none">
              {/* Window & Pendant Lamp */}
              <rect x="42" y="6" width="38" height="44" rx="4" fill="#D5EAFC" />
              <line x1="61" y1="6" x2="61" y2="50" stroke="#E5F4FF" strokeWidth="2.5" />
              <line x1="42" y1="28" x2="80" y2="28" stroke="#E5F4FF" strokeWidth="2.5" />
              <line x1="176" y1="0" x2="176" y2="16" stroke="#B6CFE8" strokeWidth="1.5" />
              <path d="M168 22L176 14L184 22H168Z" fill="#F8B62D" />
              <rect x="192" y="24" width="18" height="13" rx="2" fill="#FFFFFF" stroke="#BBD6F2" strokeWidth="1.5" />
              {/* Potted Plant */}
              <rect x="34" y="54" width="11" height="10" rx="2" fill="#E59A6E" />
              <circle cx="39.5" cy="49" r="7" fill="#5BB98B" />
              {/* Cozy Rug */}
              <ellipse cx="144" cy="70" rx="58" ry="9" fill="#FAD7B0" fillOpacity="0.7" />
              {/* Blue Bear 'Cu' resting */}
              <ellipse cx="118" cy="54" rx="26" ry="19" fill="#8FB4DC" />
              <circle cx="99" cy="41" r="6" fill="#8FB4DC" />
              <circle cx="129" cy="39" r="6" fill="#8FB4DC" />
              <ellipse cx="114" cy="56" rx="8" ry="6" fill="#FFFFFF" />
              <circle cx="107" cy="50" r="1.8" fill="#151C22" />
              <circle cx="121" cy="50" r="1.8" fill="#151C22" />
              <ellipse cx="114" cy="54" rx="2.5" ry="1.8" fill="#204B85" />
              {/* Pink Fairy 'Bombom' */}
              <circle cx="176" cy="57" r="9.5" fill="#F6A6C9" />
              <circle cx="173" cy="56" r="1.2" fill="#151C22" />
              <circle cx="179" cy="56" r="1.2" fill="#151C22" />
              {/* Honeybee 'Wibee' in center matching Fold8 Capture */}
              <ellipse cx="151" cy="53" rx="11" ry="13" fill="#FACC15" />
              <path d="M141 52H161M142 57H160" stroke="#422006" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="148" cy="48" r="1.4" fill="#151C22" />
              <circle cx="154" cy="48" r="1.4" fill="#151C22" />
              <line x1="148" y1="40" x2="146" y2="35" stroke="#422006" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="154" y1="40" x2="156" y2="35" stroke="#422006" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="146" cy="34.5" r="1.8" fill="#422006" />
              <circle cx="156" cy="34.5" r="1.8" fill="#422006" />
            </svg>
          </div>

          <button
            type="button"
            className="relative z-10 inline-flex items-center gap-[4px] h-[27px] px-[10px] rounded-full bg-white/92 text-[#333A40] text-[11px] font-semibold shadow-2xs cursor-pointer"
          >
            <img src="./woori-assets/icons/settings.svg" alt="" className="w-[13px] h-[13px] opacity-75" />
            <span>홈계좌설정</span>
          </button>

          <button
            type="button"
            onClick={onToggleHideBalance}
            className="relative z-10 inline-flex items-center gap-[6px] h-[27px] px-[9px] rounded-full bg-white/92 text-[#333A40] text-[11px] font-semibold shadow-2xs cursor-pointer"
          >
            <span>잔액숨김</span>
            <span
              className={`w-[30px] h-[17px] rounded-full p-[2px] transition-colors flex items-center ${
                hideBalance ? 'bg-[#2589F4] justify-end' : 'bg-[#CED4DA] justify-start'
              }`}
            >
              <span className="w-[13px] h-[13px] rounded-full bg-white shadow-xs" />
            </span>
          </button>
        </div>

        {/* 4. Multi-Bank Account Cards Stack (4 Accounts + 전체계좌보기) */}
        <div className="space-y-[10px] mt-[4px]">
          {accounts.map((acc) => {
            const isFlashing = lastUpdatedAccountIds.includes(acc.id);
            return (
              <div
                key={acc.id}
                className={`bg-white rounded-[22px] overflow-hidden shadow-[0_3px_12px_rgba(12,23,35,0.04)] transition-all ${
                  isFlashing ? 'ring-2 ring-[#2589F4] animate-balance-flash' : ''
                }`}
              >
                <div className="px-[16px] pt-[15px] pb-[14px]">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-[10px]">
                      <BankBadgeIcon bankCode={acc.bankCode} />
                      <div>
                        <p
                          className={`font-bold text-[#151C22] leading-[1.3] ${
                            homeMode === 'easy' ? 'text-[16.5px]' : 'text-[14.5px]'
                          }`}
                        >
                          {acc.accountName}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy(acc.id, acc.accountNumber)}
                          className="mt-[2px] inline-flex items-center gap-[4px] text-[11.5px] text-[#6D747B] tnum cursor-pointer hover:text-[#151C22]"
                        >
                          <span>
                            {acc.bankLabel} {acc.accountNumber}
                          </span>
                          {copiedId === acc.id ? (
                            <Check className="w-[11px] h-[11px] text-[#2589F4]" />
                          ) : (
                            <Copy className="w-[11px] h-[11px] opacity-65" />
                          )}
                        </button>
                        {acc.badge && (
                          <div className="mt-[4px]">
                            <span className="inline-block px-[6px] py-[1.5px] rounded-[5px] bg-[#EFF3F6] text-[#6D747B] text-[10px] font-semibold">
                              {acc.badge}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <button type="button" className="p-1 opacity-60 cursor-pointer" aria-label="계좌 메뉴">
                      <img
                        src="./woori-assets/icons/more_vertical.svg"
                        alt="더보기"
                        className="w-[16px] h-[16px]"
                      />
                    </button>
                  </div>

                  <div className="mt-[12px] pl-[46px] flex items-center justify-between">
                    {hideBalance ? (
                      <span className="text-[15.5px] font-bold text-[#495057] tracking-tight">
                        잔액 숨김
                      </span>
                    ) : (
                      <span
                        className={`font-extrabold text-[#151C22] tnum tracking-[-0.02em] ${
                          homeMode === 'easy' ? 'text-[19px]' : 'text-[17px]'
                        }`}
                      >
                        {acc.balance.toLocaleString()}원
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onQuickTransferClick(acc)}
                      className="h-[29px] px-[14px] rounded-full border border-[#DEE2E6] bg-white text-[#333A40] text-[12px] font-semibold active:scale-95 active:bg-[#F2F5F9] transition-all cursor-pointer"
                    >
                      이체
                    </button>
                  </div>
                </div>

                {acc.promoBanner && (
                  <div className="bg-[#3194F7] px-[16px] py-[8px] flex items-center gap-[6px] text-white text-[11px] font-semibold">
                    <span className="opacity-90">↳</span>
                    <span>{acc.promoBanner}</span>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            className="w-full h-[43px] rounded-[16px] bg-white border border-[#E6ECF2] text-[#151C22] text-[13.5px] font-semibold shadow-[0_2px_8px_rgba(12,23,35,0.02)] active:scale-[0.99] transition-transform cursor-pointer"
          >
            전체계좌보기
          </button>
        </div>
      </div>

      {/* Lower White Surface Content */}
      <div className="px-[16px] pt-[12px] space-y-[22px]">
        {/* 5. Warm Peach Event Banner ("2027 소원 이뤄질 거양") */}
        <div className="relative rounded-[20px] bg-[#FBF1E5] p-[16px] flex items-center justify-between overflow-hidden">
          <div>
            <p className="text-[14.5px] font-extrabold text-[#151C22] tracking-[-0.02em]">
              2027 소원 이뤄질 거양
            </p>
            <p className="mt-[4px] text-[11.5px] text-[#6D747B] leading-[1.38]">
              2027년 소원 고르고
              <br />
              선물 받아가세요!
            </p>
          </div>
          <div className="flex flex-col items-end gap-[6px]">
            <div className="w-[56px] h-[44px] rounded-[12px] bg-white/60 flex items-center justify-center text-[24px]">
              🐑🎁
            </div>
            <div className="inline-flex items-center gap-1 px-[7px] h-[20px] rounded-full bg-white/85 text-[#495057] text-[10px] font-semibold tnum">
              <ChevronLeft className="w-[10px] h-[10px]" />
              <span>7 / 10</span>
              <ChevronRight className="w-[10px] h-[10px]" />
              <Pause className="w-[8px] h-[8px] ml-0.5" />
            </div>
          </div>
        </div>

        {/* 6. 추천서비스 (2-Card Horizontal Peek: #F8EEFA & #E8F1FC) */}
        <section>
          <h2 className="text-[16px] font-extrabold text-[#151C22] mb-[10px] tracking-[-0.02em]">
            추천서비스
          </h2>
          <div className="flex gap-[10px] overflow-x-auto no-scrollbar -mx-[16px] px-[16px]">
            {/* Card 1: Pastel Lavender */}
            <div className="shrink-0 w-[256px] rounded-[22px] bg-[#F8EEFA] p-[15px] space-y-[13px]">
              <div className="flex items-center gap-[10px]">
                <div className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center shrink-0 text-[#2589F4] font-extrabold text-[11px]">
                  📱
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#151C22]">우리WON모바일</p>
                  <p className="text-[11px] text-[#6D747B]">우리은행이 만든 알뜰한 통신</p>
                </div>
              </div>
              <div className="flex items-center gap-[10px]">
                <div className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center shrink-0">
                  <img
                    src="./woori-assets/icons/exchange_pocket.svg"
                    alt="환전주머니"
                    className="w-[21px] h-[21px]"
                  />
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#151C22]">환전주머니</p>
                  <p className="text-[11px] text-[#6D747B]">여행 환전을 손쉽게 준비하기</p>
                </div>
              </div>
              <div className="flex items-center gap-[10px]">
                <div className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center shrink-0">
                  <img
                    src="./woori-assets/icons/woori_won_wallet.svg"
                    alt="우리WON지갑"
                    className="w-[20px] h-[20px]"
                  />
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#151C22]">우리WON지갑</p>
                  <p className="text-[11px] text-[#6D747B]">국민비서 등 유용한 생활 서비스</p>
                </div>
              </div>
            </div>

            {/* Card 2: Pastel Ice Blue */}
            <div className="shrink-0 w-[256px] rounded-[22px] bg-[#E8F1FC] p-[15px] space-y-[13px]">
              <div className="flex items-center gap-[10px]">
                <div className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center shrink-0 text-[10px] font-extrabold text-[#EE444A]">
                  365
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#151C22]">우리포용금융 365</p>
                  <p className="text-[11px] text-[#6D747B]">금융 소외계층 맞춤 지원 안내</p>
                </div>
              </div>
              <div className="flex items-center gap-[10px]">
                <div className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center shrink-0 text-[14px]">
                  🎟️
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#151C22]">쿠폰함</p>
                  <p className="text-[11px] text-[#6D747B]">모바일 쿠폰과 우대 혜택을 한곳에</p>
                </div>
              </div>
              <div className="flex items-center gap-[10px]">
                <div className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center shrink-0 text-[14px]">
                  🏧
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#151C22]">ATM/영업점 찾기</p>
                  <p className="text-[11px] text-[#6D747B]">카드 없이 간편 출금·방문 예약</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. 우리금융그룹 서비스 */}
        <section>
          <h2 className="text-[16px] font-extrabold text-[#151C22] mb-[10px] tracking-[-0.02em]">
            우리금융그룹 서비스
          </h2>
          <div className="flex gap-[8px] overflow-x-auto no-scrollbar -mx-[16px] px-[16px]">
            <div className="shrink-0 w-[108px] h-[116px] rounded-[18px] bg-white border border-[#ECECEC] p-[12px] flex flex-col justify-between">
              <div>
                <p className="text-[13px] font-extrabold text-[#D97706]">꿀머니</p>
                <p className="mt-[2px] text-[10.5px] text-[#6D747B] leading-[1.3]">
                  우리금융그룹
                  <br />
                  통합 포인트
                </p>
              </div>
              <div className="flex justify-end">
                <img
                  src="./woori-assets/images/money_point.png"
                  alt="꿀머니"
                  className="w-[28px] h-[28px] object-contain"
                />
              </div>
            </div>

            <div className="shrink-0 w-[108px] h-[116px] rounded-[18px] bg-white border border-[#ECECEC] p-[12px] flex flex-col justify-between">
              <div>
                <p className="text-[13px] font-extrabold text-[#0D9488]">카드</p>
                <p className="mt-[2px] text-[10.5px] text-[#6D747B] leading-[1.3]">
                  생활 속
                  <br />
                  모든 혜택
                </p>
              </div>
              <div className="flex justify-end text-[22px] leading-none">💳</div>
            </div>

            <div className="shrink-0 w-[108px] h-[116px] rounded-[18px] bg-white border border-[#ECECEC] p-[12px] flex flex-col justify-between">
              <div>
                <p className="text-[13px] font-extrabold text-[#9333EA]">보험</p>
                <p className="mt-[2px] text-[10.5px] text-[#6D747B] leading-[1.3]">
                  나를 지켜주는
                  <br />
                  든든한 보장
                </p>
              </div>
              <div className="flex justify-end text-[22px] leading-none">☂️</div>
            </div>
          </div>
        </section>

        {/* 8. Footer Notice Bar */}
        <div className="rounded-[15px] bg-white border border-[#ECECEC] px-[13px] py-[11px] flex items-center justify-between">
          <div className="flex items-center gap-[8px] min-w-0">
            <span className="shrink-0 px-[7px] py-[2px] rounded-full bg-[#5C646D] text-white text-[10px] font-bold">
              공지
            </span>
            <span className="text-[12px] text-[#333A40] font-medium truncate">
              우리WON뱅킹 겨울 시즌 아이콘 적용 안내
            </span>
          </div>
          <img
            src="./woori-assets/icons/chevron_right_s.svg"
            alt=""
            className="w-[14px] h-[14px] opacity-60 shrink-0"
          />
        </div>
      </div>
    </div>
  );
};
