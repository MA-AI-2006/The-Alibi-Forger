import React, { useState } from 'react';
import { CheckCircle2, Compass, Eye, MapPin, Sparkles } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { GameState, NavSection } from '../types/game';

interface LocationsViewProps {
  gameState: GameState;
  onInspectHotspot: (hotspotId: string, unlocksEvidenceId?: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const LocationsView: React.FC<LocationsViewProps> = ({
  gameState,
  onInspectHotspot,
  onNavigate,
}) => {
  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const locations = engine.locations || [];
  const [selectedLocId, setSelectedLocId] = useState<string>(locations[0]?.id || '');

  const activeLoc = locations.find((l) => l.id === selectedLocId) || locations[0];
  const inspectedSet = new Set(gameState.inspectedHotspotIds || []);

  if (!activeLoc) {
    return (
      <div className="p-8 bg-[#FAF6ED] border border-[#302622]/15 text-sm text-[#45413D]">
        No interactive rooms configured for this archive.
      </div>
    );
  }

  const totalHotspots = locations.reduce((acc, l) => acc + l.hotspots.length, 0);
  const inspectedCount = locations.reduce(
    (acc, l) => acc + l.hotspots.filter((h) => inspectedSet.has(h.id)).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
            {engine.summary.location} · {inspectedCount}/{totalHotspots} Points Examined
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
            Explore Investigation Scene
          </h1>
          <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
            Examine all seven connected spaces to uncover environmental inconsistencies, private
            correspondence, and sealed exhibits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('evidence_board')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF6ED] hover:bg-[#302622] hover:text-[#FAF6ED] border border-[#302622]/20 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>View Evidence Board</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Location Selector Rail */}
        <div className="lg:col-span-4 space-y-2">
          {locations.map((loc, idx) => {
            const locInspected = loc.hotspots.filter((h) => inspectedSet.has(h.id)).length;
            const active = loc.id === activeLoc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedLocId(loc.id)}
                className={`w-full text-left p-4 border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#302622] text-[#FAF6ED] border-[#B49A6A] paper-shadow'
                    : 'bg-[#FAF6ED] text-[#302622] border-[#302622]/15 hover:border-[#713B46]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={active ? 'text-[#B49A6A]' : 'text-[#713B46]'}>
                    0{idx + 1} · {loc.code}
                  </span>
                  <span className="tabular-nums opacity-80">
                    {locInspected}/{loc.hotspots.length} Checked
                  </span>
                </div>
                <p className="mt-1 font-serif text-base font-semibold">{loc.name}</p>
                <p className={`mt-0.5 text-xs line-clamp-1 ${active ? 'text-[#F3EBDD]/75' : 'text-[#45413D]'}`}>
                  {loc.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Room Atmospheric Panel & Interactive Hotspots */}
        <section className="lg:col-span-8 bg-[#FAF6ED] border border-[#302622]/20 paper-shadow overflow-hidden">
          {engine.summary.coverImage && (
            <div className="relative h-52 bg-[#1D1613] overflow-hidden border-b border-[#302622]/20">
              <img
                src={engine.summary.coverImage}
                alt={activeLoc.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-75"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(24,18,15,0.2) 0%, rgba(24,18,15,0.9) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 text-[#FAF6ED]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B49A6A]">
                  {activeLoc.code} · {activeLoc.lightingMood}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">{activeLoc.name}</h2>
              </div>
            </div>
          )}

          <div className="p-6 space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-1">
                Scene Atmosphere
              </p>
              <p className="text-sm text-[#302622] leading-relaxed">{activeLoc.atmosphere}</p>
            </div>

            <div className="pt-4 border-t border-[#302622]/15 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                Interactive Points of Inspection
              </p>

              {activeLoc.hotspots.map((hs) => {
                const isChecked = inspectedSet.has(hs.id);
                const unlockedEv = hs.unlocksEvidenceId
                  ? gameState.evidence.find((e) => e.id === hs.unlocksEvidenceId)
                  : undefined;

                return (
                  <div
                    key={hs.id}
                    className={`p-4 border transition-colors ${
                      isChecked
                        ? 'bg-[#F3EBDD]/75 border-[#B49A6A]/60'
                        : 'bg-[#FAF6ED] border-[#302622]/20'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-[#713B46] shrink-0" />
                        <h3 className="font-serif text-base font-semibold text-[#302622]">
                          {hs.label}
                        </h3>
                      </div>

                      {!isChecked ? (
                        <button
                          type="button"
                          onClick={() => onInspectHotspot(hs.id, hs.unlocksEvidenceId)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Examine Closely</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-[#713B46]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Examined</span>
                        </span>
                      )}
                    </div>

                    {isChecked ? (
                      <div className="mt-3 pt-3 border-t border-dashed border-[#302622]/20 space-y-2 text-xs">
                        <p className="text-[#302622] leading-relaxed">{hs.detail}</p>
                        {hs.clueNote && (
                          <p className="font-serif italic text-[#713B46]">
                            Field Observation: {hs.clueNote}
                          </p>
                        )}
                        {unlockedEv && (
                          <div className="p-2.5 bg-[#ECEFE4] border border-[#A6AC91] flex items-center justify-between gap-2 text-[#302622]">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Sparkles className="w-3.5 h-3.5 text-[#713B46]" />
                              Exhibit Logged: {unlockedEv.code} · {unlockedEv.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => onNavigate('evidence_board')}
                              className="text-[#713B46] underline cursor-pointer shrink-0"
                            >
                              Board →
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1.5 text-xs text-[#45413D]">
                        Click “Examine Closely” to inspect physical traces in this area.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
