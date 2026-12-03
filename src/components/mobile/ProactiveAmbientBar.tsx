import React, { useEffect, useState } from 'react';

interface ProactiveAmbientBarProps {
  suggestions: string[];
  onInputFocus: () => void;
}

export const ProactiveAmbientBar: React.FC<ProactiveAmbientBarProps> = ({
  suggestions,
  onInputFocus,
}) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [suggestions]);

  useEffect(() => {
    if (suggestions.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % suggestions.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [suggestions]);

  const currentSuggestion = suggestions[idx] ?? '무엇을 도와드릴까요?';

  return (
    /* Clean Single Ambient Bar floating right above the preserved 58px 5-Tab Bottom Bar */
    <div className="pointer-events-none absolute left-0 right-0 bottom-[calc(66px+env(safe-area-inset-bottom))] px-[12px] z-[30]">
      <div
        role="button"
        tabIndex={0}
        onClick={onInputFocus}
        onKeyDown={(e) => e.key === 'Enter' && onInputFocus()}
        aria-label="WON AI 입력바 열기"
        className="pointer-events-auto w-full gemini-ambient-shell cursor-pointer active:scale-[0.985] transition-transform"
      >
        <div className="gemini-ambient-inner h-[46px] px-[13px] flex items-center justify-between gap-[9px]">
          <div className="flex items-center gap-[9px] min-w-0 flex-1">
            {/* Gemini-style Four-Point Sparkle Symbol */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="geminiSparkleGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2589F4" />
                  <stop offset="55%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <path
                d="M12 2.5C12.5 7.2 16.8 11.5 21.5 12C16.8 12.5 12.5 16.8 12 21.5C11.5 16.8 7.2 12.5 2.5 12C7.2 11.5 11.5 7.2 12 2.5Z"
                fill="url(#geminiSparkleGrad)"
              />
            </svg>

            {/* Option A: Subtle Gray Inline Suggestion Inside the Ambient Bar */}
            <span
              key={`${idx}-${currentSuggestion}`}
              className="text-[12.5px] font-medium text-[#6D747B] truncate animate-nudge-cycle"
            >
              {currentSuggestion}
            </span>
          </div>

          <span className="w-[28px] h-[28px] rounded-full bg-[#F2F5F9] flex items-center justify-center shrink-0">
            <img src="./woori-assets/icons/mic.svg" alt="음성 명령" className="w-[15px] h-[15px] opacity-80" />
          </span>
        </div>
      </div>
    </div>
  );
};
