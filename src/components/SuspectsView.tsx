import React from 'react';
import { MessageSquareQuote, ShieldAlert, User } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { GameState, SuspectId } from '../types/game';

interface SuspectsViewProps {
  gameState: GameState;
  onInterrogate: (id: SuspectId) => void;
}

export const SuspectsView: React.FC<SuspectsViewProps> = ({ gameState, onInterrogate }) => {
  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;

  return (
    <div className="space-y-7">
      <div className="border-b border-[#302622]/15 pb-5">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
          {engine.summary.location} · {engine.suspectOrder.length} Suspects
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
          Suspect Dossiers
        </h1>
        <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
          Every person below held access, motive, or concealed ties to{' '}
          <strong>{engine.summary.title}</strong>. Compare their claimed alibis against uncovered
          evidence, then press them in live interrogation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {engine.suspectOrder.map((id) => {
          const s = gameState.suspects[id];
          if (!s) return null;
          const exchangeCount = s.messages.filter((m) => m.role === 'detective').length;
          return (
            <article
              key={id}
              className="bg-[#FAF6ED] border border-[#302622]/15 paper-shadow flex flex-col sm:flex-row overflow-hidden"
            >
              {/* Portrait Column */}
              <div className="sm:w-52 shrink-0 bg-[#241C18] relative">
                <img
                  src={s.portraitUrl}
                  alt={s.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-72 sm:h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 text-[#FAF6ED]">
                  <p className="font-mono text-[10px] tracking-wider text-[#B49A6A]">
                    AGE {s.age} · {s.emotionalState.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Dossier Content */}
              <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#302622]">{s.name}</h2>
                      <p className="text-xs font-medium text-[#713B46]">{s.role}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#45413D] tabular-nums">
                      {exchangeCount} Qs asked
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-[#45413D] leading-relaxed">{s.bio}</p>

                  <dl className="mt-4 space-y-2 text-xs border-t border-[#302622]/10 pt-3">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#713B46]">
                        Connection to Case
                      </dt>
                      <dd className="text-[#302622] mt-0.5">{s.relationshipToArtwork}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#713B46]">
                        Claimed Alibi
                      </dt>
                      <dd className="text-[#302622] mt-0.5 italic font-serif">“{s.claimedAlibi}”</dd>
                    </div>
                  </dl>

                  {/* Stress & Trust Meters */}
                  <div className="mt-4 grid grid-cols-2 gap-3 pt-3 border-t border-[#302622]/10">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-[#45413D]">Stress</span>
                        <span className="font-mono text-[#713B46] tabular-nums">{s.stress}%</span>
                      </div>
                      <div className="h-1.5 bg-[#302622]/10 overflow-hidden">
                        <div
                          className="h-full bg-[#713B46] transition-all duration-300"
                          style={{ width: `${s.stress}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-[#45413D]">Trust</span>
                        <span className="font-mono text-[#302622] tabular-nums">{s.trust}%</span>
                      </div>
                      <div className="h-1.5 bg-[#302622]/10 overflow-hidden">
                        <div
                          className="h-full bg-[#A6AC91] transition-all duration-300"
                          style={{ width: `${s.trust}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {s.contradictionsExposed.length > 0 && (
                    <div className="mt-3 p-2.5 bg-[#C99D9B]/20 border border-[#713B46]/30 text-[11px] text-[#713B46] flex items-center gap-2">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {s.contradictionsExposed.length} contradiction(s) logged against this
                        account.
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#302622]/10">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#45413D]">
                    <User className="w-3.5 h-3.5 text-[#B49A6A]" />
                    <span className="truncate max-w-[170px]">{s.conversationSummary}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onInterrogate(id)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>Interrogate</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
