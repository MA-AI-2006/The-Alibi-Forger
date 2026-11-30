import React, { useState } from 'react';
import { CheckCircle2, Microscope, Search, Sparkles } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { GameState, NavSection } from '../types/game';

interface DocumentAuthViewProps {
  gameState: GameState;
  onAuthenticateDimension: (dimensionId: string, unlocksEvidenceId?: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const DocumentAuthView: React.FC<DocumentAuthViewProps> = ({
  gameState,
  onAuthenticateDimension,
  onNavigate,
}) => {
  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const dimensions = engine.docDimensions || [];
  const [selectedDimId, setSelectedDimId] = useState<string>(dimensions[0]?.id || '');

  const activeDim = dimensions.find((d) => d.id === selectedDimId) || dimensions[0];
  const verifiedSet = new Set(gameState.authenticatedDimensions || []);

  if (!activeDim) return null;

  const isVerified = verifiedSet.has(activeDim.id);
  const unlockedEv = activeDim.unlocksEvidenceId
    ? gameState.evidence.find((e) => e.id === activeDim.unlocksEvidenceId)
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
            Forensic Document Laboratory · {verifiedSet.size}/{dimensions.length} Criteria Tested
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
            Document Authentication Desk
          </h1>
          <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
            Compare Disputed Will A (Foundation) against Disputed Will B (Rheinhold Trust) across
            seven physical criteria—ink, paper, watermarks, wax seals, engraving cuts, dates, and
            signatures.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('evidence_board')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF6ED] hover:bg-[#302622] hover:text-[#FAF6ED] border border-[#302622]/20 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Connect Findings on Board →</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Criteria Selector */}
        <div className="lg:col-span-4 space-y-2">
          {dimensions.map((dim) => {
            const done = verifiedSet.has(dim.id);
            const active = dim.id === activeDim.id;
            return (
              <button
                key={dim.id}
                type="button"
                onClick={() => setSelectedDimId(dim.id)}
                className={`w-full text-left p-4 border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#302622] text-[#FAF6ED] border-[#B49A6A] paper-shadow'
                    : 'bg-[#FAF6ED] text-[#302622] border-[#302622]/15 hover:border-[#713B46]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={active ? 'text-[#B49A6A]' : 'text-[#713B46]'}>
                    {done ? 'CALIBRATED' : 'UNEXAMINED'}
                  </span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#A6AC91]" />}
                </div>
                <p className="mt-1 font-serif text-base font-semibold">{dim.label}</p>
                <p className={`mt-0.5 text-xs ${active ? 'text-[#F3EBDD]/75' : 'text-[#45413D]'}`}>
                  {dim.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Comparison Bench */}
        <section className="lg:col-span-8 bg-[#221A17] text-[#FAF6ED] border border-[#302622] p-6 md:p-7 paper-shadow space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF6ED]/15 pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B49A6A]">
                Optical & Chemical Bench · 10x Loupe
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold">{activeDim.label}</h2>
              <p className="text-xs text-[#F3EBDD]/75 mt-0.5">{activeDim.subtitle}</p>
            </div>

            {!isVerified ? (
              <button
                type="button"
                onClick={() =>
                  onAuthenticateDimension(activeDim.id, activeDim.unlocksEvidenceId)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer whitespace-nowrap"
              >
                <Microscope className="w-4 h-4" />
                <span>Run Forensic Comparison</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A6AC91]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Comparison Logged</span>
              </span>
            )}
          </div>

          {!isVerified ? (
            <div className="py-12 px-6 border border-dashed border-[#FAF6ED]/20 text-center space-y-3">
              <Search className="w-7 h-7 text-[#B49A6A] mx-auto" />
              <p className="font-serif text-lg">Instruments Ready for {activeDim.label}</p>
              <p className="text-xs text-[#F3EBDD]/70 max-w-md mx-auto leading-relaxed">
                Place Disputed Will A and Disputed Will B under the raking optical bench to inspect{' '}
                {activeDim.subtitle.toLowerCase()}.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-[#FAF6ED] text-[#302622] p-5 border border-[#A6AC91]">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#45413D]">
                    {activeDim.willALabel}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed">{activeDim.willAFinding}</p>
                </div>

                <div className="bg-[#FAF6ED] text-[#302622] p-5 border-2 border-[#713B46]">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#713B46]">
                    {activeDim.willBLabel}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed">{activeDim.willBFinding}</p>
                </div>
              </div>

              <div className="p-4 bg-[#302622] border border-[#B49A6A]/60 text-xs space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#B49A6A]">
                  Laboratory Conclusion
                </p>
                <p className="text-sm font-medium text-[#FAF6ED]">{activeDim.verdictSummary}</p>

                {unlockedEv && (
                  <div className="pt-2 mt-2 border-t border-[#FAF6ED]/15 flex items-center justify-between gap-3 text-[#C99D9B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        New Exhibit Verified: {unlockedEv.code} · {unlockedEv.title}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('evidence_board')}
                      className="text-[#FAF6ED] underline cursor-pointer shrink-0"
                    >
                      Inspect on Board →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
