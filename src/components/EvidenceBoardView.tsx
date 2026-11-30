import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  Link2,
  Lock,
  Search,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { EvidenceItem, GameState, NavSection } from '../types/game';
import { EvidenceVisual } from './EvidenceVisual';

interface EvidenceBoardViewProps {
  gameState: GameState;
  onMoveEvidence: (id: string, x: number, y: number) => void;
  onToggleImportant: (id: string) => void;
  onSaveAnnotation: (id: string, note: string) => void;
  onConnectEvidence: (fromId: string, toId: string) => {
    contradictionTitle?: string;
    contradictionSummary?: string;
  } | null;
  onRemoveConnection: (connectionId: string) => void;
  onUnlockEvidence?: (id: string) => void;
  onInspectEvidence?: (id: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const EvidenceBoardView: React.FC<EvidenceBoardViewProps> = ({
  gameState,
  onMoveEvidence,
  onToggleImportant,
  onSaveAnnotation,
  onConnectEvidence,
  onRemoveConnection,
  onUnlockEvidence,
  onInspectEvidence,
  onNavigate,
}) => {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [connectMode, setConnectMode] = useState(false);
  const [pendingFromId, setPendingFromId] = useState<string | null>(null);
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [discoveryBanner, setDiscoveryBanner] = useState<{
    title: string;
    summary: string;
  } | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'important'>('all');

  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const discoveredEvidence = gameState.evidence.filter((e) => e.discovered);
  const lockedEvidence = gameState.evidence.filter((e) => !e.discovered);

  const visibleEvidence =
    filterMode === 'important'
      ? discoveredEvidence.filter((e) => e.isImportant)
      : discoveredEvidence;

  const inspectedItem = gameState.evidence.find((e) => e.id === inspectedId) || null;

  const handleCardClick = (item: EvidenceItem) => {
    if (connectMode) {
      if (!pendingFromId) {
        setPendingFromId(item.id);
      } else if (pendingFromId === item.id) {
        setPendingFromId(null);
      } else {
        const result = onConnectEvidence(pendingFromId, item.id);
        setPendingFromId(null);
        setConnectMode(false);
        if (result?.contradictionTitle) {
          setDiscoveryBanner({
            title: result.contradictionTitle,
            summary: result.contradictionSummary || '',
          });
        }
      }
      return;
    }
    setInspectedId(item.id);
    setNoteDraft(item.userNote || '');
    onInspectEvidence?.(item.id);
  };

  // Drag handler on desktop corkboard (percentage coordinates)
  const handleDragEnd = (
    item: EvidenceItem,
    offset: { x: number; y: number }
  ) => {
    if (!boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const dxPct = (offset.x / rect.width) * 100;
    const dyPct = (offset.y / rect.height) * 100;
    const nextX = Math.max(2, Math.min(76, item.boardPosition.x + dxPct));
    const nextY = Math.max(3, Math.min(76, item.boardPosition.y + dyPct));
    onMoveEvidence(item.id, nextX, nextY);
  };

  return (
    <div className="space-y-6">
      {/* Header & Corkboard Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
            Forensic Pinboard · {discoveredEvidence.length} of {gameState.evidence.length} Discovered
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
            Evidence Board
          </h1>
          <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
            Drag exhibits to organize your layout, click to inspect details and add annotations, or
            link two exhibits with red string to expose contradictions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="flex items-center p-1 bg-[#E9DEC9] border border-[#302622]/15">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                filterMode === 'all' ? 'bg-[#FAF6ED] text-[#302622]' : 'text-[#45413D]'
              }`}
            >
              All ({discoveredEvidence.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('important')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                filterMode === 'important' ? 'bg-[#FAF6ED] text-[#302622]' : 'text-[#45413D]'
              }`}
            >
              Key Clues ({discoveredEvidence.filter((e) => e.isImportant).length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setConnectMode((v) => !v);
              setPendingFromId(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              connectMode
                ? 'bg-[#713B46] text-[#FAF6ED] border-[#713B46]'
                : 'bg-[#FAF6ED] text-[#302622] border-[#302622]/20 hover:border-[#713B46]'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>
              {connectMode
                ? pendingFromId
                  ? 'Select Second Exhibit…'
                  : 'Select First Exhibit…'
                : 'Connect with Red String'}
            </span>
          </button>
        </div>
      </div>

      {/* Contradiction Discovery Banner */}
      {discoveryBanner && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#713B46] text-[#FAF6ED] p-5 border border-[#B49A6A] paper-shadow flex items-start justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#B49A6A] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#F3EBDD]/80">
                Contradiction Exposed · Added to Timeline & Journal
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold">{discoveryBanner.title}</h3>
              <p className="mt-1 text-xs md:text-sm text-[#FAF6ED]/90 leading-relaxed">
                {discoveryBanner.summary}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDiscoveryBanner(null)}
            aria-label="Dismiss discovery banner"
            className="p-1 text-[#FAF6ED]/80 hover:text-[#FAF6ED] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Desktop Interactive Corkboard */}
      <div
        ref={boardRef}
        className="hidden lg:block relative w-full h-[680px] cork-surface border-4 border-[#5C4535] paper-shadow overflow-hidden"
      >
        {/* SVG Red String Layer */}
        <svg className="pointer-events-none absolute inset-0 w-full h-full z-10">
          {gameState.connections.map((conn) => {
            const fromItem = gameState.evidence.find((e) => e.id === conn.fromId);
            const toItem = gameState.evidence.find((e) => e.id === conn.toId);
            if (!fromItem || !toItem) return null;
            const x1 = `${fromItem.boardPosition.x + 10}%`;
            const y1 = `${fromItem.boardPosition.y + 4}%`;
            const x2 = `${toItem.boardPosition.x + 10}%`;
            const y2 = `${toItem.boardPosition.y + 4}%`;
            return (
              <g key={conn.id}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={conn.contradictionId ? '#8B1E2B' : '#713B46'}
                  strokeWidth={conn.contradictionId ? '2.5' : '1.75'}
                  strokeDasharray={conn.contradictionId ? undefined : '6 4'}
                  opacity="0.88"
                />
              </g>
            );
          })}
        </svg>

        {/* Pinned Evidence Cards */}
        {visibleEvidence.map((item) => {
          const isPending = pendingFromId === item.id;
          return (
            <motion.div
              key={item.id}
              drag={!connectMode}
              dragMomentum={false}
              dragConstraints={boardRef}
              onDragEnd={(_, info) => handleDragEnd(item, info.offset)}
              whileHover={{ scale: 1.03, zIndex: 30 }}
              onClick={() => handleCardClick(item)}
              style={{
                left: `${item.boardPosition.x}%`,
                top: `${item.boardPosition.y}%`,
                transform: `rotate(${item.boardPosition.rotation}deg)`,
              }}
              className={`absolute z-20 w-56 bg-[#FAF6ED] p-2.5 border paper-shadow transition-shadow select-none ${
                connectMode ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
              } ${
                isPending
                  ? 'border-[#713B46] ring-2 ring-[#713B46]'
                  : item.isImportant
                    ? 'border-[#B49A6A]'
                    : 'border-[#302622]/20'
              }`}
            >
              {/* Red thumbtack */}
              <div className="w-3 h-3 rounded-full bg-[#8B1E2B] mx-auto -mt-4 mb-1.5 border border-[#FAF6ED] shadow" />
              <div className="flex items-center justify-between text-[10px] font-mono text-[#713B46] mb-1">
                <span>{item.code}</span>
                <span>{item.isImportant ? '★ Key Clue' : item.category}</span>
              </div>
              <EvidenceVisual evidence={item} compact />
              <h3 className="mt-2 font-serif text-sm font-semibold text-[#302622] leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] text-[#45413D] line-clamp-2">{item.summary}</p>
              {item.userNote && (
                <p className="mt-1.5 pt-1 border-t border-dashed border-[#302622]/20 font-serif italic text-[11px] text-[#713B46] truncate">
                  Note: {item.userNote}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Responsive Tablet / Mobile Evidence Grid */}
      <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visibleEvidence.map((item) => {
          const isPending = pendingFromId === item.id;
          return (
            <div
              key={item.id}
              onClick={() => handleCardClick(item)}
              className={`bg-[#FAF6ED] p-3.5 border paper-shadow cursor-pointer ${
                isPending ? 'border-[#713B46] ring-2 ring-[#713B46]' : 'border-[#302622]/20'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#713B46] mb-2">
                <span>{item.code}</span>
                <span>{item.timestamp}</span>
              </div>
              <EvidenceVisual evidence={item} compact />
              <h3 className="mt-2.5 font-serif text-base font-semibold text-[#302622]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[#45413D]">{item.summary}</p>
            </div>
          );
        })}
      </div>

      {/* Active Red String Connections & Undiscovered Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#FAF6ED] border border-[#302622]/15 p-5 paper-shadow">
          <div className="flex items-center justify-between border-b border-[#302622]/10 pb-2.5">
            <h2 className="font-serif text-lg font-semibold text-[#302622]">
              Active Red-String Threads ({gameState.connections.length})
            </h2>
            <span className="text-xs font-mono text-[#713B46]">
              {gameState.discoveredContradictionIds.length}/{engine.contradictions.length} Contradictions
            </span>
          </div>

          {gameState.connections.length === 0 ? (
            <p className="mt-4 text-xs text-[#45413D] leading-relaxed">
              No threads pinned yet. Click <strong>Connect with Red String</strong> above and link
              two exhibits—such as the 21:14 Receipt and the Guest Ledger—to expose lies.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {gameState.connections.map((conn) => {
                const from = gameState.evidence.find((e) => e.id === conn.fromId);
                const to = gameState.evidence.find((e) => e.id === conn.toId);
                const contradiction = engine.contradictions.find((c) => c.id === conn.contradictionId);
                return (
                  <li
                    key={conn.id}
                    className="p-3 bg-[#F3EBDD]/70 border border-[#302622]/10 flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#302622]">
                        {from?.title} ↔ {to?.title}
                      </p>
                      {contradiction ? (
                        <p className="mt-1 text-[#713B46] font-medium">
                          Contradiction: {contradiction.title} — {contradiction.summary}
                        </p>
                      ) : (
                        <p className="mt-1 text-[#45413D]">
                          Manual link pinned (no direct timeline contradiction yet).
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveConnection(conn.id)}
                      aria-label="Remove thread"
                      className="text-[#45413D] hover:text-[#713B46] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Locked / Undiscovered Clues */}
        <div className="bg-[#FAF6ED] border border-[#302622]/15 p-5 paper-shadow">
          <div className="flex items-center justify-between border-b border-[#302622]/10 pb-2.5">
            <h2 className="font-serif text-lg font-semibold text-[#302622]">
              Sealed Leads ({lockedEvidence.length} Remaining)
            </h2>
            <span className="text-xs font-mono text-[#45413D]">Interrogate to Uncover</span>
          </div>

          {lockedEvidence.length === 0 ? (
            <p className="mt-4 text-xs text-[#713B46] font-medium">
              All {gameState.evidence.length} forensic exhibits in {engine.summary.caseNumber} have been uncovered.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {lockedEvidence.map((item) => (
                <li
                  key={item.id}
                  className="p-3 bg-[#F3EBDD]/50 border border-dashed border-[#302622]/20 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <Lock className="w-3.5 h-3.5 text-[#713B46] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#302622]">
                        {item.code} · Unsealed Exhibit
                      </p>
                      <p className="mt-0.5 text-[#45413D]">{item.discoveryHint}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('interrogation')}
                    className="text-[11px] font-medium text-[#713B46] underline shrink-0 cursor-pointer"
                  >
                    Question Suspects
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Inspect & Annotate Modal */}
      {inspectedItem && (
        <div className="fixed inset-0 z-50 bg-[#1D1613]/75 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#FAF6ED] border border-[#B49A6A]/60 p-6 md:p-8 paper-shadow text-[#302622] max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-[#302622]/15 pb-3">
              <div>
                <p className="text-xs font-mono text-[#713B46]">
                  {inspectedItem.code} · {inspectedItem.timestamp} · {inspectedItem.location}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">{inspectedItem.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectedId(null)}
                aria-label="Close inspection"
                className="p-1.5 text-[#45413D] hover:text-[#302622] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5">
              <EvidenceVisual evidence={inspectedItem} />
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-sm text-[#302622] leading-relaxed">{inspectedItem.detailText}</p>
              <div className="p-3 bg-[#F3EBDD] border border-[#302622]/15 font-mono text-xs text-[#302622]">
                {inspectedItem.authenticText}
              </div>
            </div>

            {/* Deep Inspection Clue Discovery: Inspecting Crime Scene closely reveals Restorer photo hint or unlocks Restorer Polaroid */}
            {inspectedItem.id === 'ev_crime_scene' &&
              onUnlockEvidence &&
              !gameState.evidence.find((e) => e.id === 'ev_restoration_photo')?.discovered && (
                <div className="mt-4 p-3.5 bg-[#ECEFE4] border border-[#A6AC91] flex items-center justify-between gap-3 text-xs">
                  <span>
                    <ZoomIn className="w-4 h-4 inline mr-1.5 text-[#302622]" />
                    Zooming on the brass tension clip reveals a conservation archive stamp inside the
                    binder.
                  </span>
                  <button
                    type="button"
                    onClick={() => onUnlockEvidence('ev_restoration_photo')}
                    className="px-3 py-1.5 bg-[#302622] text-[#FAF6ED] font-medium shrink-0 cursor-pointer"
                  >
                    Pull Archive Polaroid
                  </button>
                </div>
              )}

            {inspectedItem.id === 'ev_security_log' &&
              onUnlockEvidence &&
              !gameState.evidence.find((e) => e.id === 'ev_maintenance')?.discovered && (
                <div className="mt-4 p-3.5 bg-[#ECEFE4] border border-[#A6AC91] flex items-center justify-between gap-3 text-xs">
                  <span>
                    <Search className="w-4 h-4 inline mr-1.5 text-[#302622]" />
                    Cross-checking the 21:40 manual loop shows a sub-basement sensor trigger two
                    minutes earlier.
                  </span>
                  <button
                    type="button"
                    onClick={() => onUnlockEvidence('ev_maintenance')}
                    className="px-3 py-1.5 bg-[#302622] text-[#FAF6ED] font-medium shrink-0 cursor-pointer"
                  >
                    Retrieve Climate Log
                  </button>
                </div>
              )}

            {/* Handwritten Annotation */}
            <div className="mt-5 pt-4 border-t border-[#302622]/15">
              <label className="block text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
                Investigator Annotation
              </label>
              <textarea
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Write a margin note about this exhibit…"
                className="w-full p-3 bg-[#F3EBDD]/60 border border-[#302622]/20 text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleImportant(inspectedItem.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs border cursor-pointer ${
                      inspectedItem.isImportant
                        ? 'bg-[#B49A6A]/25 border-[#B49A6A] text-[#302622] font-medium'
                        : 'border-[#302622]/20 text-[#45413D]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{inspectedItem.isImportant ? 'Marked Key Clue' : 'Mark Important'}</span>
                  </button>

                  {(inspectedItem.id === 'ev_receipt' ||
                    inspectedItem.id === 'ev_audio' ||
                    engine.forgeryTemplates?.some((t) => t.evidenceId === inspectedItem.id)) && (
                    <button
                      type="button"
                      onClick={() => {
                        setInspectedId(null);
                        onNavigate('forgery_desk');
                      }}
                      className="px-3 py-2 border border-[#713B46]/40 text-xs font-medium text-[#713B46] hover:bg-[#713B46]/10 cursor-pointer"
                    >
                      Alter at Forgery Desk
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSaveAnnotation(inspectedItem.id, noteDraft);
                      setInspectedId(null);
                    }}
                    className="px-4 py-2 bg-[#713B46] text-[#FAF6ED] text-xs font-medium cursor-pointer"
                  >
                    Save Annotation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
