import React from 'react';
import { RotateCcw, Smartphone, Eye, EyeOff, Play, Layers } from 'lucide-react';
import { ScenarioPresetId } from '../../types/agent';
import { PRESET_META } from '../../data/mockBankingData';

interface ScenarioControllerProps {
  preset: ScenarioPresetId;
  hideBalance: boolean;
  standaloneMode: boolean;
  onChangePreset: (preset: ScenarioPresetId) => void;
  onToggleHideBalance: () => void;
  onToggleStandalone: () => void;
  onQuickLaunchDemo: (
    demo: 'transfer' | 'utility_bills' | 'card_shortfall' | 'deposit_rollover'
  ) => void;
  onResetAll: () => void;
}

export const ScenarioController: React.FC<ScenarioControllerProps> = ({
  preset,
  hideBalance,
  standaloneMode,
  onChangePreset,
  onToggleHideBalance,
  onToggleStandalone,
  onQuickLaunchDemo,
  onResetAll,
}) => {
  const presetKeys: ScenarioPresetId[] = ['utility_due', 'card_shortfall', 'routine'];

  return (
    <aside className="w-[330px] shrink-0 bg-[#111927] border border-white/10 rounded-[24px] p-[20px] text-white flex flex-col justify-between">
      <div className="space-y-[16px]">
        {/* Studio Brand Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-[9px] py-[3px] rounded-full bg-[#2589F4]/20 text-[#7CC4FA] text-[11px] font-bold">
            <Layers className="w-[12px] h-[12px]" />
            <span>우리은행 WON뱅킹 AI 컨설팅 스튜디오 v2</span>
          </div>
          <h1 className="mt-[8px] text-[17.5px] font-extrabold tracking-tight text-white">
            Gemini형 앰비언트 & 인라인 에이전트
          </h1>
          <p className="mt-[4px] text-[11.5px] text-slate-400 leading-[1.45]">
            회색 인라인 제안 · Gemini 그라데이션 보더 · 멀티슬롯 루틴 · 출금계좌 서브시트 반영
          </p>
        </div>

        {/* 1. Customer Context Preset Switcher */}
        <div>
          <p className="text-[11.5px] font-bold text-slate-300 mb-[7px]">
            1. 고객 컨텍스트 전환 (회색 인라인 제안 연동)
          </p>
          <div className="space-y-[6px]">
            {presetKeys.map((key) => {
              const meta = PRESET_META[key];
              const active = preset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onChangePreset(key)}
                  className={`w-full text-left p-[10px] rounded-[14px] border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2589F4]/18 border-[#2589F4] text-white'
                      : 'bg-white/[0.03] border-white/8 text-slate-300 hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold">{meta.label}</span>
                    <span className="text-[10px] px-[6px] py-[1px] rounded bg-white/10 tnum">
                      S={meta.scoring.total.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-[2.5px] text-[10.5px] text-slate-400 leading-[1.35]">
                    {meta.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Representative Demo Shortcuts */}
        <div>
          <p className="text-[11.5px] font-bold text-slate-300 mb-[7px]">
            2. 핵심 시나리오 원클릭 바로가기
          </p>
          <div className="space-y-[5.5px]">
            <button
              type="button"
              onClick={() => onQuickLaunchDemo('transfer')}
              className="w-full px-[11px] py-[8.5px] rounded-[11px] bg-white/[0.05] hover:bg-[#2589F4]/25 border border-white/10 flex items-center justify-between text-[11.5px] font-semibold cursor-pointer transition-colors"
            >
              <span>① 멀티슬롯 송금 (대상·금액·출금계좌 선택)</span>
              <Play className="w-[12.5px] h-[12.5px] text-[#2589F4]" />
            </button>
            <button
              type="button"
              onClick={() => onQuickLaunchDemo('utility_bills')}
              className="w-full px-[11px] py-[8.5px] rounded-[11px] bg-white/[0.05] hover:bg-[#2589F4]/25 border border-white/10 flex items-center justify-between text-[11.5px] font-semibold cursor-pointer transition-colors"
            >
              <span>② 공과금 3건 조회 · 일괄 납부 (14.2만)</span>
              <Play className="w-[12.5px] h-[12.5px] text-[#2589F4]" />
            </button>
            <button
              type="button"
              onClick={() => onQuickLaunchDemo('card_shortfall')}
              className="w-full px-[11px] py-[8.5px] rounded-[11px] bg-white/[0.05] hover:bg-[#2589F4]/25 border border-white/10 flex items-center justify-between text-[11.5px] font-semibold cursor-pointer transition-colors"
            >
              <span>③ 카드결제 부족분 타행 채우기 + 예산대화</span>
              <Play className="w-[12.5px] h-[12.5px] text-[#2589F4]" />
            </button>
            <button
              type="button"
              onClick={() => onQuickLaunchDemo('deposit_rollover')}
              className="w-full px-[11px] py-[8.5px] rounded-[11px] bg-white/[0.05] hover:bg-[#2589F4]/25 border border-white/10 flex items-center justify-between text-[11.5px] font-semibold cursor-pointer transition-colors"
            >
              <span>④ 만기예금 연 3.65% 우대금리 갈아타기</span>
              <Play className="w-[12.5px] h-[12.5px] text-[#2589F4]" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Utility Controls */}
      <div className="pt-[12px] border-t border-white/10 space-y-[7px]">
        <div className="flex gap-[8px]">
          <button
            type="button"
            onClick={onToggleHideBalance}
            className="flex-1 h-[36px] rounded-[11px] bg-white/8 hover:bg-white/14 text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {hideBalance ? (
              <Eye className="w-[14px] h-[14px]" />
            ) : (
              <EyeOff className="w-[14px] h-[14px]" />
            )}
            <span>{hideBalance ? '실잔액 보기' : '잔액숨김 켜기'}</span>
          </button>

          <button
            type="button"
            onClick={onResetAll}
            className="flex-1 h-[36px] rounded-[11px] bg-white/8 hover:bg-white/14 text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-[13px] h-[13px]" />
            <span>원장 초기화</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleStandalone}
          className="w-full h-[39px] rounded-[12px] bg-[#2589F4] hover:bg-[#1871BF] text-white text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Smartphone className="w-[14px] h-[14px]" />
          <span>{standaloneMode ? '컨설팅 스튜디오 뷰로 복귀' : '순수 모바일 단독 뷰 전환'}</span>
        </button>
      </div>
    </aside>
  );
};
