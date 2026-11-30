import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookmarkCheck,
  Compass,
  MessageSquareQuote,
  Microscope,
  Plus,
  Scissors,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import {
  GameState,
  NavSection,
  StickyNote,
  SuspectId,
} from '../types/game';
import { EvidenceVisual } from './EvidenceVisual';

interface CaseFileViewProps {
  gameState: GameState;
  onNavigate: (section: NavSection) => void;
  onInterrogateSuspect: (suspectId: SuspectId) => void;
  onAddStickyNote: (text: string, color: StickyNote['color']) => void;
  onDeleteStickyNote: (id: string) => void;
  onMoveStickyNote: (id: string, x: number, y: number) => void;
}

export const CaseFileView: React.FC<CaseFileViewProps> = ({
  gameState,
  onNavigate,
  onInterrogateSuspect,
  onAddStickyNote,
  onDeleteStickyNote,
  onMoveStickyNote,
}) => {
  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteColor, setNewNoteColor] = useState<StickyNote['color']>('ivory');
  const [showNoteForm, setShowNoteForm] = useState(false);

  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const heroExhibit =
    gameState.evidence.find((e) => e.id === engine.heroEvidenceId) || gameState.evidence[0];
  const discoveredCount = gameState.evidence.filter((e) => e.discovered).length;
  const totalCount = gameState.evidence.length;
  const contradictionsCount = gameState.discoveredContradictionIds.length;
  const totalContradictions = engine.contradictions.length;
  const sealedRemaining = gameState.evidence.filter((e) => !e.discovered).length;

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddStickyNote(newNoteText.trim(), newNoteColor);
    setNewNoteText('');
    setShowNoteForm(false);
  };

  const noteColorMap: Record<StickyNote['color'], string> = {
    ivory: 'bg-[#FAF6ED] border-[#B49A6A]/45',
    rose: 'bg-[#F5E4E3] border-[#713B46]/35',
    sage: 'bg-[#ECEFE4] border-[#A6AC91]/60',
    gold: 'bg-[#F4ECD6] border-[#B49A6A]/65',
  };

  return (
    <div className="space-y-8">
      {/* Editorial Case Header Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
            {engine.summary.location} · {engine.summary.dateLabel}
          </p>
          <h1 className="mt-1 font-serif text-3xl md:text-4xl font-semibold text-[#302622]">
            {gameState.caseId === 'case_001'
              ? 'Investigation Desk'
              : `${engine.summary.title}`}
          </h1>
          <p className="mt-2 text-sm text-[#45413D] max-w-2xl leading-relaxed">
            {engine.deskAtmosphereNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {engine.locations && engine.locations.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('locations')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#302622] hover:bg-[#45413D] text-[#FAF6ED] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[#B49A6A]" />
              <span>Explore Scene ({engine.locations.length})</span>
            </button>
          )}
          {engine.docDimensions && engine.docDimensions.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('document_lab')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6ED] hover:bg-[#302622] hover:text-[#FAF6ED] border border-[#B49A6A] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Microscope className="w-3.5 h-3.5 text-[#713B46]" />
              <span>Document Lab</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('evidence_board')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6ED] hover:bg-[#302622] hover:text-[#FAF6ED] border border-[#302622]/20 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Open Evidence Board</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('forgery_desk')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Open Forgery Desk</span>
          </button>
        </div>
      </div>

      {/* Physical Detective Desk Surface */}
      <section className="relative desk-wood-surface p-5 md:p-8 border border-[#302622]/30 paper-shadow overflow-hidden">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          {/* Left Focal Exhibit: Pinned Primary Exhibit + Inquiry Ledger */}
          <div className="xl:col-span-5 space-y-5">
            <motion.div
              whileHover={{ rotate: -0.4 }}
              transition={{ duration: 0.2 }}
              className="relative bg-[#FAF6ED] p-4 pb-5 border border-[#302622]/20 polaroid-shadow -rotate-1"
            >
              <div className="washi-tape absolute -top-3 left-8 w-20 h-5 rotate-2" />
              <div className="flex items-center justify-between text-[11px] font-mono text-[#713B46] mb-2">
                <span>EXHIBIT A · PRIMARY BRIEF</span>
                <span>{heroExhibit.timestamp}</span>
              </div>
              {gameState.caseId !== 'case_001' && engine.summary.coverImage ? (
                <div className="relative h-48 bg-[#1D1613] overflow-hidden border border-[#B49A6A]/40 mb-1">
                  <img
                    src={engine.summary.coverImage}
                    alt={engine.summary.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              ) : (
                <EvidenceVisual evidence={heroExhibit} />
              )}
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#302622]">
                {gameState.caseId === 'case_001'
                  ? '“The Last Light” — Empty Stretcher Frame'
                  : heroExhibit.title}
              </h2>
              <p className="mt-1.5 text-xs text-[#45413D] leading-relaxed">
                {heroExhibit.detailText}
              </p>
              <div className="mt-4 pt-3 border-t border-dashed border-[#302622]/20 flex items-center justify-between text-[11px] text-[#45413D]">
                <span>{heroExhibit.location}</span>
                <button
                  type="button"
                  onClick={() => onNavigate('evidence_board')}
                  className="text-[#713B46] font-medium hover:underline cursor-pointer"
                >
                  Inspect on Corkboard →
                </button>
              </div>
            </motion.div>

            {/* Case Progress Summary Slip */}
            <div className="bg-[#F3EBDD] p-5 border border-[#B49A6A]/45 paper-shadow relative rotate-[0.6deg]">
              <div className="flex items-center justify-between border-b border-[#302622]/15 pb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#713B46]">
                  Inquiry Ledger
                </span>
                <span className="font-mono text-xs text-[#302622] tabular-nums">
                  {Math.min(
                    100,
                    Math.round(
                      ((discoveredCount + contradictionsCount * 2) /
                        (totalCount + totalContradictions * 2)) *
                        100
                    )
                  )}
                  % Dossier
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div className="p-2 bg-[#FAF6ED] border border-[#302622]/10">
                  <p className="font-serif text-2xl font-semibold text-[#302622] tabular-nums">
                    {discoveredCount}/{totalCount}
                  </p>
                  <p className="text-[11px] text-[#45413D]">Clues Logged</p>
                </div>
                <div className="p-2 bg-[#FAF6ED] border border-[#302622]/10">
                  <p className="font-serif text-2xl font-semibold text-[#713B46] tabular-nums">
                    {contradictionsCount}/{totalContradictions}
                  </p>
                  <p className="text-[11px] text-[#45413D]">Contradictions</p>
                </div>
                <div className="p-2 bg-[#FAF6ED] border border-[#302622]/10">
                  <p className="font-serif text-2xl font-semibold text-[#302622] tabular-nums">
                    {gameState.forgedEvidence.length}
                  </p>
                  <p className="text-[11px] text-[#45413D]">Forged Exhibits</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Suspect Polaroid Spread & Desk Sticky Notes */}
          <div className="xl:col-span-7 space-y-6">
            <div className="flex items-center justify-between text-[#FAF6ED]">
              <div>
                <h2 className="font-serif text-xl font-medium text-[#FAF6ED]">
                  Persons of Interest
                </h2>
                <p className="text-xs text-[#F3EBDD]/70">
                  Select a Polaroid to enter live interrogation or review their dossier.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('suspects')}
                className="text-xs text-[#B49A6A] hover:text-[#FAF6ED] underline cursor-pointer whitespace-nowrap"
              >
                Full Suspect Profiles →
              </button>
            </div>

            {/* Organic Polaroid Spread */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {engine.suspectOrder.map((id, idx) => {
                const s = gameState.suspects[id];
                if (!s) return null;
                const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1'];
                return (
                  <motion.article
                    key={id}
                    whileHover={{ y: -4, rotate: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`bg-[#FAF6ED] p-3 pb-3.5 border border-[#302622]/20 polaroid-shadow ${tilts[idx % tilts.length]} flex flex-col justify-between`}
                  >
                    <div>
                      <div className="relative aspect-[4/5] bg-[#241C18] overflow-hidden border border-[#302622]/15">
                        <img
                          src={s.portraitUrl}
                          alt={s.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5 text-[#FAF6ED]">
                          <p className="font-mono text-[10px] tracking-wider uppercase text-[#B49A6A]">
                            Stress {s.stress}/100
                          </p>
                        </div>
                      </div>
                      <h3 className="mt-2.5 font-serif text-base font-semibold text-[#302622]">
                        {s.name}
                      </h3>
                      <p className="text-[11px] text-[#713B46] font-medium">{s.role}</p>
                      <p className="mt-1.5 text-[11px] text-[#45413D] line-clamp-2 leading-relaxed">
                        {s.claimedAlibi}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#302622]/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-[#45413D]">
                        {s.emotionalState}
                      </span>
                      <button
                        type="button"
                        onClick={() => onInterrogateSuspect(id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#713B46] hover:text-[#302622] cursor-pointer"
                      >
                        <MessageSquareQuote className="w-3.5 h-3.5" />
                        <span>Question</span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}

              {/* Desk Prompt / Quick Action Card */}
              <div className="bg-[#F3EBDD]/95 p-4 border border-[#B49A6A]/50 polaroid-shadow rotate-1 flex flex-col justify-between text-[#302622]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#713B46]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>FORENSIC TIP</span>
                  </div>
                  <h3 className="mt-2 font-serif text-base font-semibold">
                    Uncover Hidden Clues
                  </h3>
                  <p className="mt-1.5 text-xs text-[#45413D] leading-relaxed">
                    {sealedRemaining > 0
                      ? `${sealedRemaining} sealed lead(s) remain locked in scenes or suspect memories. Inspect locations, connect red threads, or bluff at the Forgery Desk.`
                      : 'All physical leads in this dossier are uncovered. Connect contradictions and deliver your verdict.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#302622] hover:text-[#713B46] underline cursor-pointer"
                >
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  <span>Open Detective Journal</span>
                </button>
              </div>
            </div>

            {/* Handwritten Sticky Notes Strip */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#B49A6A]">
                  Desk Annotations & Sticky Notes
                </span>
                <button
                  type="button"
                  onClick={() => setShowNoteForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF6ED]/15 hover:bg-[#FAF6ED]/25 text-[#FAF6ED] text-xs border border-[#FAF6ED]/20 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Pin Note</span>
                </button>
              </div>

              {showNoteForm && (
                <form
                  onSubmit={handleCreateNote}
                  className="mb-4 p-4 bg-[#FAF6ED] border border-[#302622]/20 space-y-3"
                >
                  <textarea
                    rows={2}
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Jot down an observation, suspect slip, or theory…"
                    className="w-full p-2.5 bg-[#F3EBDD]/60 border border-[#302622]/20 text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs">
                      {(['ivory', 'rose', 'sage', 'gold'] as StickyNote['color'][]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setNewNoteColor(c)}
                          className={`px-2.5 py-1 border text-[11px] capitalize cursor-pointer ${
                            noteColorMap[c]
                          } ${newNoteColor === c ? 'ring-2 ring-[#713B46]' : ''}`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowNoteForm(false)}
                        className="px-3 py-1.5 text-xs text-[#45413D] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3.5 py-1.5 bg-[#713B46] text-[#FAF6ED] text-xs font-medium cursor-pointer"
                      >
                        Pin to Desk
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {gameState.stickyNotes.map((note) => (
                  <motion.div
                    key={note.id}
                    drag
                    dragMomentum={false}
                    onDragEnd={(_, info) =>
                      onMoveStickyNote(
                        note.id,
                        note.x + info.offset.x * 0.1,
                        note.y + info.offset.y * 0.1
                      )
                    }
                    whileHover={{ scale: 1.02 }}
                    className={`${noteColorMap[note.color]} p-4 border paper-shadow cursor-grab active:cursor-grabbing relative`}
                    style={{ transform: `rotate(${note.rotation}deg)` }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[#713B46] mx-auto -mt-5 mb-2 shadow" />
                    <p className="font-serif italic text-sm text-[#302622] leading-relaxed">
                      “{note.text}”
                    </p>
                    <button
                      type="button"
                      onClick={() => onDeleteStickyNote(note.id)}
                      aria-label="Remove note"
                      className="mt-2 text-[11px] text-[#45413D]/60 hover:text-[#713B46] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Unpin</span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
