import React from 'react';
import { Award, CheckCircle2, Lock, X } from 'lucide-react';
import { ACHIEVEMENTS, CASE_LIBRARY } from '../data/caseRegistry';
import { PlayerMetaState } from '../types/game';

interface AchievementsModalProps {
  isOpen: boolean;
  meta: PlayerMetaState;
  onClose: () => void;
}

const ENDING_LABELS: Record<string, string> = {
  perfect_investigation: 'Perfect Investigation',
  incomplete_victory: 'Incomplete Victory',
  partial_truth: 'Partial Truth',
  dangerous_deception: 'Dangerous Deception',
  wrongful_accusation: 'Wrongful Accusation',
  unsolved_case: 'Unsolved Case',
};

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  meta,
  onClose,
}) => {
  if (!isOpen) return null;

  const unlockedSet = new Set(meta.unlockedAchievementIds);

  return (
    <div className="fixed inset-0 z-50 bg-[#18120F]/80 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#FAF6ED] border-2 border-[#B49A6A]/65 p-6 md:p-8 paper-shadow text-[#302622] max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#302622]/15 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#713B46]">
              Investigator Commendations · {unlockedSet.size} of {ACHIEVEMENTS.length} Earned
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold">
              Achievements & Case Mastery
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close achievements"
            className="p-1.5 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Case Mastery Strips */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          {CASE_LIBRARY.map((c) => {
            const record = meta.completedCases[c.id];
            const endingKeys =
              c.id === 'case_004'
                ? [
                    'perfect_investigation',
                    'incomplete_victory',
                    'partial_truth',
                    'dangerous_deception',
                    'wrongful_accusation',
                  ]
                : [
                    'perfect_investigation',
                    'incomplete_victory',
                    'dangerous_deception',
                    'wrongful_accusation',
                    'unsolved_case',
                  ];

            return (
              <div key={c.id} className="p-4 bg-[#F3EBDD] border border-[#B49A6A]/45">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-serif text-sm font-semibold text-[#302622]">
                    {c.caseNumber} — {c.title}
                  </span>
                  <span className="font-mono text-[11px] text-[#713B46]">
                    {record
                      ? `Best ${record.bestScore}/100 · ${record.bestRating}`
                      : 'Open Dossier'}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5 text-[11px]">
                  {endingKeys.map((key) => {
                    const unlocked = record?.endingsUnlocked.includes(key as never);
                    return (
                      <span
                        key={key}
                        className={`inline-flex items-center gap-1 ${
                          unlocked ? 'text-[#302622] font-medium' : 'text-[#45413D]/55'
                        }`}
                      >
                        {unlocked ? (
                          <CheckCircle2 className="w-3 h-3 text-[#713B46]" />
                        ) : (
                          <Lock className="w-2.5 h-2.5" />
                        )}
                        <span>{ENDING_LABELS[key] || key}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievements List */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ACHIEVEMENTS.map((ach) => {
            const earned = unlockedSet.has(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-4 border flex items-start gap-3 ${
                  earned
                    ? 'bg-[#FAF6ED] border-[#B49A6A] paper-shadow'
                    : 'bg-[#F3EBDD]/50 border-[#302622]/15 opacity-75'
                }`}
              >
                <div
                  className={`w-8 h-8 shrink-0 flex items-center justify-center border ${
                    earned
                      ? 'bg-[#713B46] text-[#FAF6ED] border-[#B49A6A]'
                      : 'bg-[#E9DEC9] text-[#45413D] border-[#302622]/15'
                  }`}
                >
                  {earned ? <Award className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#713B46]">
                    {ach.category}
                  </p>
                  <h3 className="font-serif text-base font-semibold text-[#302622]">
                    {ach.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#45413D] leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
