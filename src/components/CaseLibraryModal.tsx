import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Clock,
  Lock,
  Play,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import { CASE_LIBRARY } from '../data/caseRegistry';
import { CaseSummary, GameState, PlayerMetaState } from '../types/game';

interface CaseLibraryModalProps {
  isOpen: boolean;
  meta: PlayerMetaState;
  savedCaseStates: Record<string, GameState | null>;
  onClose: () => void;
  onContinueCase: (caseId: string) => void;
  onStartNewCase: (caseId: string) => void;
  onReplayCase: (caseId: string) => void;
}

const CaseCoverArt: React.FC<{ item: CaseSummary }> = ({ item }) => {
  if (item.coverImage) {
    return (
      <div className="relative h-44 bg-[#1D1613] overflow-hidden border-b border-[#302622]/20">
        <img
          src={item.coverImage}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,18,15,0.2) 0%, rgba(24,18,15,0.82) 100%)',
          }}
        />
        <div className="absolute bottom-3 left-4 right-4 text-[#FAF6ED]">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#B49A6A]">
            {item.caseNumber}
          </p>
          <p className="font-serif text-lg font-semibold leading-tight">{item.title}</p>
        </div>
      </div>
    );
  }

  // Bespoke archival SVG covers for upcoming dossiers
  return (
    <div className="relative h-44 bg-[#221A17] overflow-hidden border-b border-[#302622]/20">
      <svg viewBox="0 0 360 176" className="w-full h-full" aria-label={item.title}>
        <rect width="360" height="176" fill="#221A17" />
        <rect
          x="14"
          y="14"
          width="332"
          height="148"
          fill="none"
          stroke="#B49A6A"
          strokeOpacity="0.35"
        />
        {item.coverVariant === 'express' && (
          <>
            <line x1="28" y1="118" x2="332" y2="118" stroke="#B49A6A" strokeOpacity="0.45" />
            <rect x="64" y="68" width="232" height="44" fill="#302622" stroke="#B49A6A" strokeOpacity="0.5" />
            <circle cx="96" cy="90" r="8" fill="#B49A6A" fillOpacity="0.35" />
            <circle cx="144" cy="90" r="8" fill="#B49A6A" fillOpacity="0.35" />
            <circle cx="192" cy="90" r="8" fill="#B49A6A" fillOpacity="0.35" />
            <circle cx="240" cy="90" r="8" fill="#B49A6A" fillOpacity="0.35" />
          </>
        )}
        {item.coverVariant === 'conservatory' && (
          <>
            <path
              d="M 70 132 L 70 72 Q 180 22 290 72 L 290 132 Z"
              fill="none"
              stroke="#A6AC91"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            <line x1="180" y1="36" x2="180" y2="132" stroke="#A6AC91" strokeOpacity="0.35" />
            <line x1="125" y1="52" x2="125" y2="132" stroke="#A6AC91" strokeOpacity="0.25" />
            <line x1="235" y1="52" x2="235" y2="132" stroke="#A6AC91" strokeOpacity="0.25" />
          </>
        )}
        {item.coverVariant === 'vault' && (
          <>
            <circle cx="180" cy="84" r="44" fill="none" stroke="#B49A6A" strokeOpacity="0.5" strokeWidth="2.5" />
            <circle cx="180" cy="84" r="24" fill="none" stroke="#713B46" strokeWidth="2" />
            <line x1="180" y1="40" x2="180" y2="128" stroke="#B49A6A" strokeOpacity="0.4" />
            <line x1="136" y1="84" x2="224" y2="84" stroke="#B49A6A" strokeOpacity="0.4" />
          </>
        )}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-[#18120F]/90 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-4 right-4 text-[#FAF6ED]">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#B49A6A]">
          {item.caseNumber}
        </p>
        <p className="font-serif text-lg font-semibold leading-tight">{item.title}</p>
      </div>
    </div>
  );
};

export const CaseLibraryModal: React.FC<CaseLibraryModalProps> = ({
  isOpen,
  meta,
  savedCaseStates,
  onClose,
  onContinueCase,
  onStartNewCase,
  onReplayCase,
}) => {
  const [confirmOverwriteId, setConfirmOverwriteId] = useState<string | null>(null);
  const [upcomingNoticeId, setUpcomingNoticeId] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#18120F]/85 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-[#F3EBDD] border-2 border-[#B49A6A]/65 paper-shadow text-[#302622] flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#FAF6ED] border-b border-[#302622]/15 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#713B46]">
              Bureau Mystery Library · Independent Dossiers
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#302622]">
              Case Files Archive
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case library"
            className="p-2 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grid of Case Dossiers */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 paper-grain">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CASE_LIBRARY.map((c) => {
              const saved = savedCaseStates[c.id];
              const completed = meta.completedCases[c.id];
              const isAvailable = c.status === 'available';

              const statusLabel = !isAvailable
                ? c.status === 'locked'
                  ? 'Locked'
                  : 'Coming Soon'
                : completed && !saved
                  ? 'Completed'
                  : saved?.outcome
                    ? 'Completed'
                    : saved
                      ? 'In Progress'
                      : 'Available';

              const discoveredCount = saved
                ? saved.evidence.filter((e) => e.discovered).length
                : 0;

              return (
                <article
                  key={c.id}
                  className={`bg-[#FAF6ED] border paper-shadow flex flex-col justify-between ${
                    isAvailable
                      ? 'border-[#302622]/20'
                      : 'border-[#302622]/15 opacity-90'
                  }`}
                >
                  <div>
                    <CaseCoverArt item={c} />

                    <div className="p-5 space-y-3">
                      {/* Clean unboxed metadata */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#45413D]">
                          {c.difficulty} · {c.estimatedPlaytime} · {c.suspectCount} Suspects
                        </span>
                        <span
                          className={`font-semibold ${
                            statusLabel === 'Completed' || statusLabel === 'In Progress'
                              ? 'text-[#713B46]'
                              : statusLabel === 'Available'
                                ? 'text-[#302622]'
                                : 'text-[#45413D]/70'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-[#713B46]">{c.location}</p>
                      <p className="text-sm text-[#45413D] leading-relaxed">{c.synopsis}</p>

                      {saved && isAvailable && (
                        <div className="p-3 bg-[#F3EBDD] border border-[#302622]/10 text-xs flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-[#302622]">
                            Saved: {saved.currentChapter}
                          </span>
                          <span className="font-mono text-[#713B46] tabular-nums">
                            {discoveredCount}/{saved.evidence.length} Clues ·{' '}
                            {saved.discoveredContradictionIds.length} Contradictions
                          </span>
                        </div>
                      )}

                      {completed && (
                        <div className="p-3 bg-[#ECEFE4]/80 border border-[#A6AC91] text-xs flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#302622]">
                            <Award className="w-3.5 h-3.5 text-[#713B46]" />
                            Best: {completed.bestRating} ({completed.bestScore}/100)
                          </span>
                          <span className="font-mono text-[11px] text-[#45413D]">
                            {completed.endingsUnlocked.length}{' '}
                            {completed.endingsUnlocked.length === 1 ? 'Ending' : 'Endings'} Unlocked
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-[#302622]/10 bg-[#F3EBDD]/50">
                    {isAvailable ? (
                      confirmOverwriteId === c.id ? (
                        <div className="space-y-2 text-xs">
                          <p className="text-[#713B46] font-medium">
                            Starting fresh clears your active {c.title} board (your completed
                            endings and achievements stay archived). Proceed?
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmOverwriteId(null);
                                onStartNewCase(c.id);
                                onClose();
                              }}
                              className="px-3.5 py-2 bg-[#713B46] text-[#FAF6ED] font-medium cursor-pointer"
                            >
                              Confirm New Run
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmOverwriteId(null)}
                              className="px-3 py-2 border border-[#302622]/20 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2.5">
                          {saved && (
                            <button
                              type="button"
                              onClick={() => {
                                onContinueCase(c.id);
                                onClose();
                              }}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>Continue Investigation</span>
                            </button>
                          )}

                          {!saved ? (
                            <button
                              type="button"
                              onClick={() => {
                                onStartNewCase(c.id);
                                onClose();
                              }}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Begin Investigation</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmOverwriteId(c.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#302622]/25 bg-[#FAF6ED] hover:bg-[#302622] hover:text-[#FAF6ED] text-xs font-medium transition-colors cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>{completed ? 'Replay Case' : 'New Investigation'}</span>
                            </button>
                          )}

                          {completed && !saved && (
                            <button
                              type="button"
                              onClick={() => {
                                onReplayCase(c.id);
                                onClose();
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#713B46]/40 text-xs font-medium text-[#713B46] cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Replay Case</span>
                            </button>
                          )}
                        </div>
                      )
                    ) : (
                      <div className="flex items-center justify-between gap-3 text-xs text-[#45413D]">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          {c.status === 'locked' ? (
                            <Lock className="w-3.5 h-3.5 text-[#713B46]" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-[#B49A6A]" />
                          )}
                          <span>
                            {c.status === 'locked'
                              ? 'Locked · Future Case Expansion'
                              : 'Coming Soon · In Development'}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setUpcomingNoticeId((prev) => (prev === c.id ? null : c.id))
                          }
                          className="inline-flex items-center gap-1 text-[#713B46] underline cursor-pointer"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>Dossier Note</span>
                        </button>
                      </div>
                    )}

                    {upcomingNoticeId === c.id && (
                      <p className="mt-2.5 pt-2.5 border-t border-dashed border-[#302622]/20 text-[11px] text-[#45413D]">
                        This independent case slot is reserved in the Bureau archive and will
                        launch as a separate self-contained mystery with its own suspects, board,
                        and canonical solution.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
