import { useState } from 'react';
import { CheckCircle2, AlertTriangle, MessageSquare, RotateCcw, Award } from 'lucide-react';
import type { RoleplayTurn } from '../../data/academyDeepDive';

interface ClientRoleplayLabProps {
  day: number;
  turns: RoleplayTurn[];
}

export const ClientRoleplayLab = ({ day, turns }: ClientRoleplayLabProps) => {
  const [selectedByTurn, setSelectedByTurn] = useState<Record<number, number>>({});

  const correctCount = turns.filter((turn, idx) => {
    const picked = selectedByTurn[idx];
    return picked !== undefined && turn.options[picked]?.isBest;
  }).length;

  const allPassed = correctCount === turns.length && turns.length > 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            Interactive Client Roleplay Lab • Day {day}
          </span>
          <h3 className="text-lg font-extrabold text-[#0A1C37] mt-1.5 flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-[#027D9B]" />
            <span>Practice Live Client Responses (Enquiry -&gt; Docs -&gt; Payment)</span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Pick the Bizforgex SOP-compliant response to each real client scenario below before handling live WhatsApp leads.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
              allPassed
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            Score: {correctCount}/{turns.length}
          </span>
          {Object.keys(selectedByTurn).length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedByTurn({})}
              className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {turns.map((turn, tIdx) => {
          const pickedIdx = selectedByTurn[tIdx];
          const pickedOpt = pickedIdx !== undefined ? turn.options[pickedIdx] : null;

          return (
            <div key={tIdx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#027D9B]">
                  Scenario {tIdx + 1} • {turn.stage}
                </span>
                {pickedOpt && (
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      pickedOpt.isBest ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {pickedOpt.isBest ? 'SOP Approved ✓' : 'Needs Fix'}
                  </span>
                )}
              </div>

              <div className="p-3.5 rounded-xl bg-white border-l-4 border-[#027D9B] text-xs sm:text-sm font-bold text-[#0A1C37] shadow-xs">
                Customer: {turn.clientMessage}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {turn.options.map((opt, oIdx) => {
                  const isSelected = pickedIdx === oIdx;
                  const stateClass = !isSelected
                    ? 'bg-white border-slate-200 hover:border-[#027D9B] text-slate-700'
                    : opt.isBest
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-red-50 border-red-400 text-red-950';

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setSelectedByTurn((prev) => ({ ...prev, [tIdx]: oIdx }))}
                      className={`text-left p-3.5 rounded-xl border-2 text-xs leading-relaxed font-medium transition-all cursor-pointer ${stateClass}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {pickedOpt && (
                <div
                  className={`p-3 rounded-xl text-xs flex items-start space-x-2 ${
                    pickedOpt.isBest
                      ? 'bg-emerald-100/70 text-emerald-900 border border-emerald-300'
                      : 'bg-red-100/70 text-red-900 border border-red-300'
                  }`}
                >
                  {pickedOpt.isBest ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-700 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{pickedOpt.feedback}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allPassed && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center space-x-2">
          <Award className="w-4 h-4 flex-shrink-0" />
          <span>Day {day} Client Roleplay Mastered! You handled Enquiry, KYC QA, and Payment Objection cleanly.</span>
        </div>
      )}
    </div>
  );
};
