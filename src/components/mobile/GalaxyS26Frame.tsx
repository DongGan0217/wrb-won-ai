import React from 'react';

interface GalaxyS26FrameProps {
  children: React.ReactNode;
  fullscreen?: boolean;
}

export const GalaxyS26Frame: React.FC<GalaxyS26FrameProps> = ({
  children,
  fullscreen = false,
}) => {
  const screenContent = (
    <>
      {/* Punch-hole Infinity-O Front Camera */}
      <div className="pointer-events-none absolute top-[7px] left-1/2 -translate-x-1/2 z-[90] w-[10px] h-[10px] rounded-full bg-[#0A0D12] ring-1 ring-black/20" />

      {/* Android One UI Top Status Bar (Matches Fold8 Capture: SKT 10:31 ... 97%) */}
      <div className="shrink-0 h-[26px] px-[14px] flex items-center justify-between bg-[#EFF3F6] text-[#151C22] text-[11px] font-semibold z-[60] tnum">
        <div className="flex items-center gap-1 tracking-tight">
          <span>SKT</span>
          <span>10:31</span>
          <span className="text-[9px] opacity-70 ml-0.5">🔇 ▾ •</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <svg width="12" height="10" viewBox="0 0 12 10" fill="currentColor" className="opacity-85">
            <path d="M1 7h1.5v2H1V7zm2.8-2h1.5v4H3.8V5zm2.8-2h1.5v6H6.6V3zm2.8-2H11v8H9.4V1z" />
          </svg>
          <svg width="12" height="10" viewBox="0 0 16 12" fill="currentColor" className="opacity-85">
            <path d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-3.6-2.1a5.2 5.2 0 017.2 0l1.1-1.1a6.8 6.8 0 00-9.4 0l1.1 1.1zm-2.5-2.5a8.7 8.7 0 0112.2 0l1.1-1.1a10.3 10.3 0 00-14.4 0l1.1 1.1z" />
          </svg>
          <span className="inline-flex items-center justify-center px-1.5 h-[14px] rounded-full bg-[#151C22] text-white text-[9px] font-bold leading-none">
            97
          </span>
        </div>
      </div>

      {/* Screen Body Container */}
      <div className="relative flex-1 min-h-0 overflow-hidden flex flex-col">
        {children}
      </div>
    </>
  );

  if (fullscreen) {
    return (
      <div className="relative select-none w-full max-w-[412px] h-dvh bg-white flex flex-col overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.65)]">
        {screenContent}
      </div>
    );
  }

  return (
    <div className="relative select-none flex items-center justify-center">
      {/* Side Hardware Buttons (Galaxy S26 Right-side Volume & Power) */}
      <div className="absolute -right-[3px] top-[150px] w-[3px] h-[54px] bg-[#3A4352] rounded-r-sm" />
      <div className="absolute -right-[3px] top-[222px] w-[3px] h-[34px] bg-[#3A4352] rounded-r-sm" />

      {/* Outer Titanium Flat Bezel */}
      <div
        className="relative bg-[#141923] p-[9px] rounded-[40px] shadow-[0_28px_70px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.12)]"
        style={{ width: 378, height: 798 }}
      >
        {/* Exact Samsung Galaxy S26 Viewport: 360 x 780 CSS px (1080 x 2340 @ 3x DPR, 19.5:9) */}
        <div
          className="relative overflow-hidden bg-white rounded-[31px] flex flex-col"
          style={{ width: 360, height: 780 }}
        >
          {screenContent}
        </div>
      </div>
    </div>
  );
};
