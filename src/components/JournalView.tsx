import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { GameState, JournalTab } from '../types/game';

interface JournalViewProps {
  gameState: GameState;
  onAddJournalEntry: (tab: JournalTab, title: string, body: string) => void;
  onDeleteJournalEntry: (id: string) => void;
  onUpdateTheory: (text: string) => void;
  onUpdateQuestions: (text: string) => void;
}

const TABS: { id: JournalTab; label: string }[] = [
  { id: 'case_notes', label: 'Case Notes' },
  { id: 'suspect_profiles', label: 'Suspect Profiles' },
  { id: 'important_clues', label: 'Important Clues' },
  { id: 'contradictions', label: 'Contradictions' },
  { id: 'theories', label: 'Theories' },
  { id: 'unanswered_questions', label: 'Unanswered Questions' },
];

export const JournalView: React.FC<JournalViewProps> = ({
  gameState,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onUpdateTheory,
  onUpdateQuestions,
}) => {
  const [activeTab, setActiveTab] = useState<JournalTab>('case_notes');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() && !noteBody.trim()) return;
    onAddJournalEntry(
      activeTab,
      noteTitle.trim() || 'Field Observation',
      noteBody.trim()
    );
    setNoteTitle('');
    setNoteBody('');
  };

  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const tabEntries = gameState.journalEntries.filter((j) => j.tab === activeTab);
  const importantClues = gameState.evidence.filter((e) => e.discovered && e.isImportant);
  const exposedContradictions = engine.contradictions.filter((c) =>
    gameState.discoveredContradictionIds.includes(c.id)
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-[#302622]/15 pb-5">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
          Investigator Notebook · Auto-Synced & Persistent
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
          Detective Journal
        </h1>
        <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
          Major contradictions and clue discoveries are archived automatically. Use the ruled pages
          below to record your own deductions and working theories.
        </p>
      </div>

      {/* Notebook Section Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#E9DEC9] border border-[#302622]/15">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === t.id
                ? 'bg-[#FAF6ED] text-[#302622] shadow-sm'
                : 'text-[#45413D] hover:text-[#302622]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Ruled Notebook Page */}
      <div className="bg-[#FAF6ED] border border-[#302622]/20 paper-shadow p-6 md:p-8 space-y-6">
        {activeTab === 'suspect_profiles' && (
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#302622]">
              Suspect Field Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.values(gameState.suspects).map((s) => (
                <div
                  key={s.id}
                  className="p-4 bg-[#F3EBDD]/60 border border-[#302622]/15 text-xs space-y-1.5"
                >
                  <div className="flex justify-between font-serif text-base font-semibold text-[#302622]">
                    <span>{s.name}</span>
                    <span className="font-mono text-xs text-[#713B46]">Stress {s.stress}%</span>
                  </div>
                  <p className="text-[#713B46] font-medium">{s.role}</p>
                  <p className="text-[#45413D]">Alibi: {s.claimedAlibi}</p>
                  <p className="text-[#302622] italic">Memory: {s.conversationSummary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'important_clues' && (
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#302622]">
              Flagged Key Exhibits ({importantClues.length})
            </h2>
            {importantClues.length === 0 ? (
              <p className="text-xs text-[#45413D]">
                No exhibits flagged yet. Inspect clues on the Evidence Board to mark them
                important.
              </p>
            ) : (
              <div className="space-y-3">
                {importantClues.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-4 bg-[#F3EBDD]/60 border border-[#B49A6A]/40 text-xs"
                  >
                    <p className="font-mono text-[11px] text-[#713B46]">
                      {ev.code} · {ev.timestamp}
                    </p>
                    <p className="mt-1 font-serif text-base font-semibold text-[#302622]">
                      {ev.title}
                    </p>
                    <p className="mt-1 text-[#45413D] leading-relaxed">{ev.detailText}</p>
                    {ev.userNote && (
                      <p className="mt-2 font-serif italic text-[#713B46]">
                        Note: “{ev.userNote}”
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'contradictions' && (
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#302622]">
              Exposed Contradictions ({exposedContradictions.length}/{engine.contradictions.length})
            </h2>
            {exposedContradictions.length === 0 ? (
              <p className="text-xs text-[#45413D]">
                No contradictions exposed yet. Connect conflicting exhibits with red string on the
                Evidence Board.
              </p>
            ) : (
              <div className="space-y-3">
                {exposedContradictions.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 bg-[#F5E4E3]/60 border border-[#713B46]/35 text-xs"
                  >
                    <p className="font-mono text-[11px] text-[#713B46]">
                      Timeline Anchor: {c.timelineAnchor}
                    </p>
                    <p className="mt-1 font-serif text-base font-semibold text-[#302622]">
                      {c.title}
                    </p>
                    <p className="mt-1 text-[#302622] leading-relaxed">{c.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'theories' && (
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#302622]">
              Working Hypothesis (Auto-Saved)
            </h2>
            <textarea
              rows={8}
              value={gameState.customTheoryText}
              onChange={(e) => onUpdateTheory(e.target.value)}
              placeholder="Write out who took The Last Light, why they did it, and how they bypassed Hall B’s sensors…"
              className="w-full p-4 ruled-paper border border-[#302622]/15 font-serif text-base text-[#302622] focus:outline-none focus:border-[#713B46]"
            />
          </div>
        )}

        {activeTab === 'unanswered_questions' && (
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#302622]">
              Open Questions Checklist (Auto-Saved)
            </h2>
            <textarea
              rows={6}
              value={gameState.customQuestionsText}
              onChange={(e) => onUpdateQuestions(e.target.value)}
              placeholder="List unanswered leads to press during your next interrogation…"
              className="w-full p-4 ruled-paper border border-[#302622]/15 font-serif text-base text-[#302622] focus:outline-none focus:border-[#713B46]"
            />
          </div>
        )}

        {/* Custom Notebook Entries for any tab */}
        <div className="pt-4 border-t border-[#302622]/15 space-y-4">
          <h3 className="font-serif text-lg font-semibold text-[#302622]">
            Recorded Entries ({tabEntries.length})
          </h3>

          {tabEntries.length > 0 && (
            <div className="space-y-3">
              {tabEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="p-4 ruled-paper border border-[#302622]/15 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#713B46]">
                      <span>{entry.createdAt}</span>
                      {entry.isAutoLogged && <span>· Case Auto-Log</span>}
                    </div>
                    <h4 className="font-serif text-base font-semibold text-[#302622]">
                      {entry.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#45413D] whitespace-pre-line leading-relaxed">
                      {entry.body}
                    </p>
                  </div>
                  {!entry.isAutoLogged && (
                    <button
                      type="button"
                      onClick={() => onDeleteJournalEntry(entry.id)}
                      aria-label="Delete entry"
                      className="text-[#45413D] hover:text-[#713B46] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSaveEntry} className="p-4 bg-[#F3EBDD]/70 border border-[#302622]/15 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
              Add Entry to {TABS.find((t) => t.id === activeTab)?.label}
            </p>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Entry heading…"
              className="w-full px-3 py-2 bg-[#FAF6ED] border border-[#302622]/20 text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
            />
            <textarea
              rows={3}
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              placeholder="Write your notes here…"
              className="w-full px-3 py-2 bg-[#FAF6ED] border border-[#302622]/20 text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record in Journal</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
