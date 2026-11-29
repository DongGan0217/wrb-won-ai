import React from 'react';
import { ShieldCheck, Database, Cpu, Terminal } from 'lucide-react';
import { InspectorTelemetry } from '../../types/agent';

interface ArchitectureInspectorProps {
  telemetry: InspectorTelemetry;
}

export const ArchitectureInspector: React.FC<ArchitectureInspectorProps> = ({ telemetry }) => {
  const { priorityFormula } = telemetry;

  return (
    <aside className="w-[350px] shrink-0 bg-[#111927] border border-white/10 rounded-[24px] p-[20px] text-white flex flex-col justify-between overflow-y-auto max-h-[800px] no-scrollbar">
      <div className="space-y-[16px]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-[16px] h-[16px] text-[#2589F4]" />
            <h2 className="text-[14.5px] font-extrabold">AI Agent 아키텍처 인스펙터</h2>
          </div>
          <span className="px-[8px] py-[2px] rounded-full bg-emerald-500/20 text-emerald-300 text-[10.5px] font-bold">
            {telemetry.activeStage}
          </span>
        </div>

        {/* 1. Recommendation Priority Scoring Breakdown */}
        <div className="rounded-[15px] bg-white/[0.04] border border-white/8 p-[12px]">
          <div className="flex items-center justify-between text-[11px] mb-[8px]">
            <span className="font-bold text-slate-300">개인화 우선순위 랭킹 수식</span>
            <span className="font-extrabold text-[#7CC4FA] tnum">
              Total = {priorityFormula.total.toFixed(2)}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-[6px] text-center tnum">
            <div className="rounded-[10px] bg-black/30 p-[7px]">
              <p className="text-[9.5px] text-slate-400">시급도(0.45)</p>
              <p className="text-[13px] font-extrabold text-white">{priorityFormula.urgency.toFixed(2)}</p>
            </div>
            <div className="rounded-[10px] bg-black/30 p-[7px]">
              <p className="text-[9.5px] text-slate-400">재무영향(0.35)</p>
              <p className="text-[13px] font-extrabold text-white">{priorityFormula.impact.toFixed(2)}</p>
            </div>
            <div className="rounded-[10px] bg-black/30 p-[7px]">
              <p className="text-[9.5px] text-slate-400">루틴확률(0.20)</p>
              <p className="text-[13px] font-extrabold text-white">{priorityFormula.routine.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* 2. Parsed Intent & Ledger Binding JSON */}
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-slate-300 mb-[6px]">
            <Terminal className="w-[13px] h-[13px] text-[#7CC4FA]" />
            <span>실시간 Intent & 원장 바인딩 Payload</span>
          </div>
          <pre className="rounded-[14px] bg-[#090E17] border border-white/8 p-[11px] text-[10.5px] text-sky-300 font-mono overflow-x-auto leading-[1.45]">
            {JSON.stringify(telemetry.intentJson, null, 2)}
          </pre>
        </div>

        {/* 3. Connected Core Banking & MyData Sources */}
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-slate-300 mb-[6px]">
            <Database className="w-[13px] h-[13px] text-amber-400" />
            <span>참조 코어뱅킹 · 마이데이터 원장</span>
          </div>
          <div className="space-y-[5px]">
            {telemetry.dataSources.map((ds) => (
              <div
                key={ds.table}
                className="px-[10px] py-[7px] rounded-[10px] bg-white/[0.03] border border-white/6 flex items-center justify-between text-[11px]"
              >
                <div>
                  <span className="font-bold text-slate-200">{ds.system}</span>
                  <span className="text-slate-400 ml-1.5">({ds.table})</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400">{ds.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Financial Security Guardrails */}
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-slate-300 mb-[6px]">
            <ShieldCheck className="w-[13px] h-[13px] text-emerald-400" />
            <span>금융보안 · 컴플라이언스 가드레일</span>
          </div>
          <div className="space-y-[5px]">
            {telemetry.guardrails.map((g) => (
              <div
                key={g.name}
                className="px-[10px] py-[7px] rounded-[10px] bg-emerald-950/30 border border-emerald-500/20 flex items-start justify-between gap-2 text-[11px]"
              >
                <div>
                  <p className="font-bold text-emerald-200">{g.name}</p>
                  <p className="text-[10px] text-slate-400">{g.detail}</p>
                </div>
                <span className="shrink-0 text-[10px] font-extrabold text-emerald-400">PASS ✓</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audit Trail Footer */}
      <div className="mt-[14px] pt-[12px] border-t border-white/10">
        <p className="text-[10.5px] font-bold text-slate-400 mb-[4px]">실시간 이벤트 감사 로그</p>
        <div className="space-y-[3px] text-[10px] text-slate-400 font-mono tnum">
          {telemetry.auditLogs.slice(0, 3).map((log, i) => (
            <p key={i} className="truncate">
              {log}
            </p>
          ))}
        </div>
      </div>
    </aside>
  );
};
