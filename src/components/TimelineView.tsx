import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Lock } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { GameState, SuspectId } from '../types/game';

interface TimelineViewProps {
  gameState: GameState;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ gameState }) => {
  const [filterSuspect, setFilterSuspect] = useState<'all' | SuspectId>('all');
  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;

  const isEventUnlocked = (evId: string, reqEvidence?: string, reqContradiction?: string) => {
    if (reqContradiction) {
      return gameState.discoveredContradictionIds.includes(reqContradiction);
    }
    if (reqEvidence) {
      return Boolean(gameState.evidence.find((e) => e.id === reqEvidence)?.discovered);
    }
    return Boolean(evId);
  };

  const filteredEvents = engine.timelineEvents.filter(
    (ev) => filterSuspect === 'all' || ev.suspectId === filterSuspect
  );

  return (
    <div className="space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
            {engine.summary.location} · {engine.summary.dateLabel}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
            Case Timeline
          </h1>
          <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
            Compare verified logs against suspect alibis. Exposing red-string contradictions unlocks
            hidden timestamps in red ink below.
          </p>
        </div>

        {/* Suspect Filter */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E9DEC9] border border-[#302622]/15">
          <button
            type="button"
            onClick={() => setFilterSuspect('all')}
            className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
              filterSuspect === 'all' ? 'bg-[#FAF6ED] text-[#302622]' : 'text-[#45413D]'
            }`}
          >
            All Events
          </button>
          {engine.suspectOrder.map((id) => {
            const s = gameState.suspects[id];
            if (!s) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFilterSuspect(id)}
                className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  filterSuspect === id ? 'bg-[#FAF6ED] text-[#302622]' : 'text-[#45413D]'
                }`}
              >
                {s.name.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline Spine */}
      <div className="relative pl-6 md:pl-10 space-y-5 before:content-[''] before:absolute before:left-2.5 md:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-[#302622]/20">
        {filteredEvents.map((ev) => {
          const unlocked = isEventUnlocked(
            ev.id,
            ev.unlockedByEvidenceId,
            ev.unlockedByContradictionId
          );
          const suspect = ev.suspectId ? gameState.suspects[ev.suspectId] : null;
          const isContradiction = ev.category === 'contradiction';

          return (
            <div key={ev.id} className="relative">
              {/* Node Marker */}
              <div
                className={`absolute -left-[22px] md:-left-[29px] top-5 w-3.5 h-3.5 rounded-full border-2 border-[#FAF6ED] ${
                  !unlocked
                    ? 'bg-[#45413D]/35'
                    : isContradiction
                      ? 'bg-[#713B46]'
                      : 'bg-[#B49A6A]'
                }`}
              />

              <article
                className={`p-5 border paper-shadow ${
                  !unlocked
                    ? 'bg-[#F3EBDD]/60 border-dashed border-[#302622]/20 text-[#45413D]'
                    : isContradiction
                      ? 'bg-[#FAF6ED] border-[#713B46]/50 text-[#302622]'
                      : 'bg-[#FAF6ED] border-[#302622]/15 text-[#302622]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-[#713B46] tabular-nums">{ev.time}</span>
                    {suspect && (
                      <>
                        <span>·</span>
                        <span className="text-[#302622]">{suspect.name}</span>
                      </>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px]">
                    {!unlocked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Unverified Window</span>
                      </>
                    ) : isContradiction ? (
                      <span className="inline-flex items-center gap-1 text-[#713B46] font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Contradiction Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#45413D]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A6AC91]" />
                        {ev.category === 'claimed' ? 'Suspect Claim' : 'Logged Fact'}
                      </span>
                    )}
                  </span>
                </div>

                {!unlocked ? (
                  <p className="mt-2 text-xs italic">
                    Connect supporting exhibits on the Evidence Board or uncover hidden logs to
                    verify what occurred at {ev.time}.
                  </p>
                ) : (
                  <>
                    <h2 className="mt-2 font-serif text-xl font-semibold">{ev.title}</h2>
                    <p className="mt-1.5 text-sm text-[#45413D] leading-relaxed">
                      {ev.description}
                    </p>
                    {(ev.claimedLocation || ev.actualEvent) && (
                      <div className="mt-3 pt-3 border-t border-[#302622]/10 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        {ev.claimedLocation && (
                          <div className="p-2.5 bg-[#F3EBDD]/80 border border-[#302622]/10">
                            <span className="font-mono text-[10px] uppercase text-[#45413D]">
                              Suspect Claim
                            </span>
                            <p className="mt-0.5 text-[#302622]">{ev.claimedLocation}</p>
                          </div>
                        )}
                        {ev.actualEvent && (
                          <div className="p-2.5 bg-[#F5E4E3]/70 border border-[#713B46]/30">
                            <span className="font-mono text-[10px] uppercase text-[#713B46]">
                              Forensic Reality
                            </span>
                            <p className="mt-0.5 text-[#713B46] font-medium">{ev.actualEvent}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
};
