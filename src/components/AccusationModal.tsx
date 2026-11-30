import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Check,
  FileWarning,
  Gavel,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { CaseOutcome, GameState, SuspectId } from '../types/game';

interface AccusationModalProps {
  isOpen: boolean;
  gameState: GameState;
  onSubmitOutcome: (outcome: CaseOutcome) => void;
  onResetCase: () => void;
  onClose: () => void;
}

export const AccusationModal: React.FC<AccusationModalProps> = ({
  isOpen,
  gameState,
  onSubmitOutcome,
  onResetCase,
  onClose,
}) => {
  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const motives = engine.accusationMotives;
  const methods = engine.accusationMethods;
  const genuineWillOptions = engine.genuineWillOptions;

  const [selectedSuspect, setSelectedSuspect] = useState<SuspectId | null>(null);
  const [selectedMotive, setSelectedMotive] = useState<string>(motives[0].id);
  const [selectedMethod, setSelectedMethod] = useState<string>(methods[0].id);
  const [selectedGenuineWill, setSelectedGenuineWill] = useState<string>(
    genuineWillOptions?.[0]?.id || ''
  );
  const [selectedEvidenceIds, setSelectedEvidenceIds] = useState<string[]>([]);
  const [confirmAbandon, setConfirmAbandon] = useState(false);

  useEffect(() => {
    if (isOpen && !gameState.outcome) {
      setSelectedSuspect(null);
      setSelectedMotive(motives[0].id);
      setSelectedMethod(methods[0].id);
      setSelectedGenuineWill(genuineWillOptions?.[0]?.id || '');
      setSelectedEvidenceIds([]);
      setConfirmAbandon(false);
    }
  }, [isOpen, gameState.outcome, gameState.caseId, motives, methods, genuineWillOptions]);

  if (!isOpen) return null;

  const discoveredEvidence = gameState.evidence.filter((e) => e.discovered);

  const toggleEvidence = (id: string) => {
    setSelectedEvidenceIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
          ? [...prev, id]
          : prev
    );
  };

  const handleConfirmAccusation = () => {
    if (!selectedSuspect || selectedEvidenceIds.length === 0) return;
    const outcome = engine.evaluateAccusation(
      gameState,
      selectedSuspect,
      selectedMotive,
      selectedMethod,
      selectedEvidenceIds,
      genuineWillOptions ? selectedGenuineWill : undefined
    );
    onSubmitOutcome(outcome);
  };

  const handleAbandon = () => {
    const fallbackReveal =
      gameState.caseId === 'case_002'
        ? 'Professor Nikolai Weiss copied Eleanor’s satchel combination at dinner, borrowed Master Key #3 during the 22:55 Simplon halt, locked the empty satchel shell in Bin #12, and hid the Annex IV cipher book inside his dictionary.'
        : gameState.caseId === 'case_003'
          ? 'Conservatory Director Matthias Vogel sold Plates II & VII weeks prior, tripled the fire insurance rider, shut Valve Bank B at 22:35, set a linseed slow-burn timer at 22:50, and broke a duplicate key outside at 22:55.'
          : gameState.caseId === 'case_004'
            ? 'Will A (Foundation) was genuine. Bank Director Margot Mercier forged Will B on 1924 tea-stained paper using August Keller’s Venetian wax and putty off the broken 1884 stamp to cover an unauthorized 850,000 CHF pledge.'
            : 'Conservator Adrian Vale accepted €650,000 from Celeste Moreau to extract "The Last Light" during Security Director Sterling’s 12-minute camera loop.';

    const outcome: CaseOutcome = {
      ending: 'unsolved_case',
      title: 'Unsolved Case',
      subtitle: 'You closed the dossier before delivering a formal accusation.',
      rating: 'Rank D · Inquiry Abandoned',
      score: Math.max(10, discoveredEvidence.length * 3),
      accusedSuspectId: null,
      motiveChosen: 'None submitted',
      methodChosen: 'None submitted',
      evidenceUsedIds: [],
      usedForgery: false,
      summary: `Unwilling to risk a wrongful charge in ${engine.summary.title} without further proof, you closed the file prior to tribunal confrontation.`,
      whatReallyHappened: fallbackReveal,
      cluesMissed: gameState.evidence
        .filter((e) => !e.discovered)
        .map((e) => `${e.title} (${e.code})`),
      bluffReport: 'Inquiry closed prior to formal confrontation.',
      completedAt: new Date().toISOString(),
    };
    onSubmitOutcome(outcome);
  };

  // Cinematic Outcome Screen
  if (gameState.outcome) {
    const outcome = gameState.outcome;
    const isVictory =
      outcome.ending === 'perfect_investigation' ||
      outcome.ending === 'incomplete_victory' ||
      outcome.ending === 'dangerous_deception';

    return (
      <div className="fixed inset-0 z-50 bg-[#18120F]/90 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-3xl my-8 bg-[#FAF6ED] border-2 border-[#B49A6A] p-7 md:p-10 paper-shadow text-[#302622] max-h-[92vh] overflow-y-auto"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#302622]/15 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#713B46]">
                Final Case Verdict · {outcome.rating}
              </p>
              <h2 className="mt-1 font-serif text-3xl md:text-4xl font-semibold text-[#302622]">
                {outcome.title}
              </h2>
              <p className="mt-1.5 font-serif italic text-lg text-[#713B46]">
                {outcome.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close verdict"
              className="p-2 text-[#45413D] hover:text-[#302622] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-[#F3EBDD] border border-[#302622]/15">
              <Award
                className={`w-5 h-5 mx-auto mb-1 ${
                  isVictory ? 'text-[#B49A6A]' : 'text-[#713B46]'
                }`}
              />
              <p className="font-serif text-2xl font-semibold tabular-nums">
                {outcome.score}/100
              </p>
              <p className="text-[11px] text-[#45413D]">Case Score</p>
            </div>
            <div className="p-4 bg-[#F3EBDD] border border-[#302622]/15">
              <p className="font-serif text-xl font-semibold text-[#302622]">
                {outcome.accusedSuspectId
                  ? gameState.suspects[outcome.accusedSuspectId]?.name || 'Unknown'
                  : 'None Named'}
              </p>
              <p className="text-[11px] text-[#45413D] mt-1">Accused Party</p>
            </div>
            <div className="p-4 bg-[#F3EBDD] border border-[#302622]/15">
              <p className="font-serif text-xl font-semibold text-[#713B46]">
                {gameState.discoveredContradictionIds.length}/{engine.contradictions.length}
              </p>
              <p className="text-[11px] text-[#45413D] mt-1">Contradictions Exposed</p>
            </div>
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed">
            <div className="p-5 bg-[#F3EBDD]/70 border border-[#302622]/15">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#713B46] mb-2">
                Outcome Summary
              </h3>
              <p className="text-[#302622]">{outcome.summary}</p>
              {outcome.genuineWillChosen && (
                <p className="mt-2 text-xs font-mono text-[#713B46]">
                  Genuine Will Declared: {outcome.genuineWillChosen}
                </p>
              )}
            </div>

            <div className="p-5 bg-[#FAF6ED] border border-[#B49A6A]/50">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#713B46] mb-2">
                What Really Happened · {engine.summary.title}
              </h3>
              <p className="text-[#302622]">{outcome.whatReallyHappened}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-[#F3EBDD]/60 border border-[#302622]/15">
                <h4 className="font-mono uppercase tracking-wider text-[#713B46] mb-1.5">
                  Forgery & Bluff Report
                </h4>
                <p className="text-[#45413D]">{outcome.bluffReport}</p>
              </div>
              <div className="p-4 bg-[#F3EBDD]/60 border border-[#302622]/15">
                <h4 className="font-mono uppercase tracking-wider text-[#713B46] mb-1.5">
                  Unrecovered Leads ({outcome.cluesMissed.length})
                </h4>
                {outcome.cluesMissed.length === 0 ? (
                  <p className="text-[#45413D]">You uncovered every piece of evidence in the case.</p>
                ) : (
                  <ul className="list-disc pl-4 text-[#45413D] space-y-0.5">
                    {outcome.cluesMissed.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#302622]/15 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-[#302622]/25 text-xs font-medium text-[#302622] hover:bg-[#F3EBDD] cursor-pointer"
            >
              Return to Investigation Desk
            </button>
            <button
              type="button"
              onClick={() => {
                onResetCase();
                onClose();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Case (New Investigation)</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#18120F]/85 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl my-6 bg-[#FAF6ED] border-2 border-[#B49A6A]/70 p-6 md:p-8 paper-shadow text-[#302622] max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#302622]/15 pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#713B46]">
              {engine.summary.caseNumber} · Final Tribunal Accusation
            </p>
            <h2 className="mt-1 font-serif text-2xl md:text-3xl font-semibold">
              Expose the Truth · {engine.summary.title}
            </h2>
            <p className="mt-1 text-xs text-[#45413D]">
              Name the responsible party, establish motive and execution, and present up to 3
              supporting exhibits.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close accusation"
            className="p-1.5 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Step 1: Select Suspect */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-3">
              01. Who Committed the Crime?
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {engine.suspectOrder.map((id) => {
                const s = gameState.suspects[id];
                if (!s) return null;
                const active = selectedSuspect === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedSuspect(id)}
                    className={`p-2 border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#302622] text-[#FAF6ED] border-[#713B46] ring-2 ring-[#713B46]'
                        : 'bg-[#F3EBDD]/70 text-[#302622] border-[#302622]/20 hover:border-[#713B46]'
                    }`}
                  >
                    <img
                      src={s.portraitUrl}
                      alt={s.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-28 object-cover object-top"
                    />
                    <p className="mt-2 font-serif text-sm font-semibold truncate">{s.name}</p>
                    <p className="text-[10px] opacity-75 truncate">{s.role}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Case 004 Exclusive: Declare Genuine Will */}
          {genuineWillOptions && (
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
                Genuine Testament · Which Will Reflects Conrad Mercier’s True Wishes?
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {genuineWillOptions.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setSelectedGenuineWill(w.id)}
                    className={`w-full text-left p-3 border text-xs leading-relaxed transition-colors cursor-pointer ${
                      selectedGenuineWill === w.id
                        ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                        : 'bg-[#F3EBDD]/60 text-[#302622] border-[#302622]/15'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 & 3: Motive & Method */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
                02. Primary Motive
              </p>
              <div className="space-y-2">
                {motives.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMotive(m.id)}
                    className={`w-full text-left p-3 border text-xs leading-relaxed transition-colors cursor-pointer ${
                      selectedMotive === m.id
                        ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                        : 'bg-[#F3EBDD]/60 text-[#302622] border-[#302622]/15'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
                03. Execution Method
              </p>
              <div className="space-y-2">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`w-full text-left p-3 border text-xs leading-relaxed transition-colors cursor-pointer ${
                      selectedMethod === m.id
                        ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                        : 'bg-[#F3EBDD]/60 text-[#302622] border-[#302622]/15'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 4: Supporting Evidence (Authentic or Forged) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                04. Present Supporting Exhibits ({selectedEvidenceIds.length}/3 Selected)
              </p>
              <span className="text-[11px] text-[#45413D]">
                Submitting forged exhibits carries tribunal consequences
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto p-1">
              {discoveredEvidence.map((ev) => {
                const chosen = selectedEvidenceIds.includes(ev.id);
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => toggleEvidence(ev.id)}
                    className={`p-2.5 border text-left text-xs flex items-start justify-between gap-2 cursor-pointer ${
                      chosen
                        ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                        : 'bg-[#F3EBDD]/60 text-[#302622] border-[#302622]/15'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] opacity-75">{ev.code}</p>
                      <p className="font-medium truncate">{ev.title}</p>
                    </div>
                    {chosen && <Check className="w-4 h-4 text-[#B49A6A] shrink-0" />}
                  </button>
                );
              })}

              {gameState.forgedEvidence.map((frg) => {
                const chosen = selectedEvidenceIds.includes(frg.id);
                return (
                  <button
                    key={frg.id}
                    type="button"
                    onClick={() => toggleEvidence(frg.id)}
                    className={`p-2.5 border text-left text-xs flex items-start justify-between gap-2 cursor-pointer ${
                      chosen
                        ? 'bg-[#713B46] text-[#FAF6ED] border-[#713B46]'
                        : 'bg-[#F5E4E3]/60 text-[#713B46] border-[#713B46]/35'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3" />
                        FORGED · {frg.code}
                      </p>
                      <p className="font-medium truncate">{frg.title}</p>
                    </div>
                    {chosen && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-7 pt-5 border-t border-[#302622]/15 flex flex-wrap items-center justify-between gap-4">
          {!confirmAbandon ? (
            <button
              type="button"
              onClick={() => setConfirmAbandon(true)}
              className="inline-flex items-center gap-1.5 text-xs text-[#45413D] hover:text-[#713B46] underline cursor-pointer"
            >
              <FileWarning className="w-3.5 h-3.5" />
              <span>Abandon Investigation</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#713B46]">Close case unsolved?</span>
              <button
                type="button"
                onClick={handleAbandon}
                className="px-3 py-1 bg-[#713B46] text-[#FAF6ED] cursor-pointer"
              >
                Confirm Close
              </button>
              <button
                type="button"
                onClick={() => setConfirmAbandon(false)}
                className="px-2 py-1 border border-[#302622]/20 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            disabled={!selectedSuspect || selectedEvidenceIds.length === 0}
            onClick={handleConfirmAccusation}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#713B46] hover:bg-[#824652] disabled:bg-[#302622]/25 text-[#FAF6ED] text-xs font-medium tracking-wide transition-colors cursor-pointer"
          >
            <Gavel className="w-4 h-4" />
            <span>Deliver Formal Accusation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
