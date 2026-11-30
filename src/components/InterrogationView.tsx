import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  FileCheck2,
  Paperclip,
  RefreshCw,
  Scissors,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EvidenceItem,
  ForgedEvidence,
  GameState,
  NavSection,
  SuspectId,
} from '../types/game';

interface InterrogationViewProps {
  gameState: GameState;
  onSelectSuspect: (id: SuspectId) => void;
  onSendQuestion: (
    suspectId: SuspectId,
    question: string,
    attachment?:
      | { kind: 'authentic'; item: EvidenceItem }
      | { kind: 'forged'; item: ForgedEvidence }
  ) => Promise<void>;
  isLoading: boolean;
  errorBanner: string | null;
  onRetryLast: () => void;
  onDismissError: () => void;
  onNavigate: (section: NavSection) => void;
}

const SUSPECT_ORDER: SuspectId[] = ['vivienne', 'adrian', 'celeste', 'elias', 'isabelle'];

const SUGGESTED_QUESTIONS: Record<SuspectId, string[]> = {
  vivienne: [
    'Why did you forbid calling the police over a €4.2M theft?',
    'What did you discuss with Celeste Moreau in your private office at 20:45?',
  ],
  adrian: [
    'You claim you left at 20:30—why does the supply ledger show your signature at 21:14?',
    'How could someone unclip the frame brackets without tripping the tension alarm?',
  ],
  celeste: [
    'What are you carrying inside that 110cm leather courier cylinder?',
    'Did you wire money to any gallery staff before tonight’s exhibition?',
  ],
  elias: [
    'Why does the log show your badge manually looping Cameras 04 and 07 at 21:40?',
    'What pulled you down to the sub-basement two minutes before the blackout?',
  ],
  isabelle: [
    'Why was your torn invitation found on the mezzanine terrace dated 21:50?',
    'What did you see on the courtyard freight stairs around 21:51?',
  ],
};

export const InterrogationView: React.FC<InterrogationViewProps> = ({
  gameState,
  onSelectSuspect,
  onSendQuestion,
  isLoading,
  errorBanner,
  onRetryLast,
  onDismissError,
  onNavigate,
}) => {
  const [input, setInput] = useState('');
  const [pickerMode, setPickerMode] = useState<'none' | 'authentic' | 'forged'>('none');
  const [selectedAttachment, setSelectedAttachment] = useState<
    | { kind: 'authentic'; item: EvidenceItem }
    | { kind: 'forged'; item: ForgedEvidence }
    | undefined
  >(undefined);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  const suspect = gameState.suspects[gameState.activeSuspectId];
  const discoveredEvidence = gameState.evidence.filter((e) => e.discovered);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [suspect.messages.length, isLoading, suspect.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const questionText = input.trim();
    const attach = selectedAttachment;
    setInput('');
    setSelectedAttachment(undefined);
    setPickerMode('none');
    await onSendQuestion(suspect.id, questionText, attach);
  };

  const stressLabel =
    suspect.stress < 35
      ? 'Composed'
      : suspect.stress < 70
        ? 'Pressured'
        : 'High Strain';

  return (
    <div className="space-y-5">
      {/* Top Suspect Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#302622]/15 pb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {SUSPECT_ORDER.map((id) => {
            const s = gameState.suspects[id];
            const active = s.id === suspect.id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectSuspect(id);
                  setSelectedAttachment(undefined);
                  setPickerMode('none');
                }}
                className={`inline-flex items-center gap-2.5 px-3.5 py-2 border text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                    : 'bg-[#FAF6ED] text-[#302622] border-[#302622]/15 hover:border-[#713B46]'
                }`}
              >
                <img
                  src={s.portraitUrl}
                  alt={s.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full object-cover object-top border border-[#B49A6A]/50"
                />
                <span className="font-medium">{s.name}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-[#B49A6A]' : 'text-[#713B46]'
                  }`}
                >
                  {s.stress}%
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('forgery_desk')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#713B46] hover:text-[#302622] underline whitespace-nowrap cursor-pointer"
        >
          <Scissors className="w-3.5 h-3.5" />
          <span>Craft Bluff at Forgery Desk</span>
        </button>
      </div>

      {/* Main Split Interrogation Chamber */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Portrait, Stress Meter & Psychological Dossier */}
        <aside className="lg:col-span-4 bg-[#241C18] text-[#FAF6ED] border border-[#302622] paper-shadow flex flex-col justify-between overflow-hidden">
          <div>
            <div className="relative h-72 sm:h-80 overflow-hidden bg-[#18120F]">
              <img
                src={suspect.portraitUrl}
                alt={suspect.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 40%, rgba(24,18,15,0.92) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#B49A6A]">
                  {suspect.role}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#FAF6ED]">
                  {suspect.name}
                </h2>
                <p className="mt-1 text-xs text-[#C99D9B]">
                  Demeanor: {suspect.emotionalState}
                </p>
              </div>
            </div>

            {/* Animated Stress & Trust Telemetry */}
            <div className="p-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#F3EBDD]/80">
                    Psychological Stress · {stressLabel}
                  </span>
                  <span className="font-mono text-[#C99D9B] tabular-nums">
                    {suspect.stress}/100
                  </span>
                </div>
                <div className="h-2.5 bg-[#FAF6ED]/10 overflow-hidden border border-[#FAF6ED]/10">
                  <motion.div
                    initial={false}
                    animate={{ width: `${suspect.stress}%` }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full ${
                      suspect.stress >= 70
                        ? 'bg-[#A62C3B]'
                        : suspect.stress >= 40
                          ? 'bg-[#B49A6A]'
                          : 'bg-[#A6AC91]'
                    }`}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#F3EBDD]/80">Suspect Trust</span>
                  <span className="font-mono text-[#F3EBDD] tabular-nums">
                    {suspect.trust}/100
                  </span>
                </div>
                <div className="h-1.5 bg-[#FAF6ED]/10 overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${suspect.trust}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full bg-[#A6AC91]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#FAF6ED]/10 space-y-2 text-xs">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#B49A6A]">
                  Claimed Alibi
                </p>
                <p className="text-[#F3EBDD]/85 leading-relaxed font-serif italic">
                  “{suspect.claimedAlibi}”
                </p>
              </div>

              <div className="pt-3 border-t border-[#FAF6ED]/10 space-y-1.5 text-xs">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#B49A6A]">
                  Session Memory
                </p>
                <p className="text-[#F3EBDD]/75 leading-relaxed">
                  {suspect.conversationSummary}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Live AI Transcript & Evidence Confrontation Desk */}
        <section className="lg:col-span-8 bg-[#FAF6ED] border border-[#302622]/20 paper-shadow flex flex-col min-h-[560px] max-h-[720px]">
          {/* Transcript Header */}
          <div className="px-5 py-3.5 border-b border-[#302622]/15 bg-[#F3EBDD]/80 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#302622]">
                Private Salon Interview
              </h3>
              <p className="text-xs text-[#45413D]">
                Free-text questioning · Suspect retains full conversation memory
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#713B46] tabular-nums">
              {suspect.messages.length} entries
            </span>
          </div>

          {/* Conversation Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 paper-grain">
            {suspect.messages.map((msg) => {
              if (msg.role === 'system') {
                return (
                  <div
                    key={msg.id}
                    className="p-3 bg-[#ECEFE4] border border-[#A6AC91] text-xs text-[#302622] flex items-center gap-2.5"
                  >
                    <Sparkles className="w-4 h-4 text-[#713B46] shrink-0" />
                    <span>{msg.text}</span>
                  </div>
                );
              }

              const isDetective = msg.role === 'detective';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`flex flex-col ${isDetective ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 border ${
                      isDetective
                        ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                        : 'bg-[#FAF6ED] text-[#302622] border-[#302622]/20 paper-shadow'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-[10px] font-mono mb-1.5 opacity-75">
                      <span>{isDetective ? 'YOU (DETECTIVE)' : suspect.name.toUpperCase()}</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    {msg.attachedEvidenceTitle && (
                      <div
                        className={`mb-2 px-2.5 py-1.5 text-[11px] font-mono border flex items-center gap-2 ${
                          msg.isForgedAttachment
                            ? 'bg-[#713B46] border-[#B49A6A] text-[#FAF6ED]'
                            : 'bg-[#F3EBDD]/15 border-[#B49A6A]/50 text-[#B49A6A]'
                        }`}
                      >
                        {msg.isForgedAttachment ? (
                          <Scissors className="w-3 h-3 shrink-0" />
                        ) : (
                          <FileCheck2 className="w-3 h-3 shrink-0" />
                        )}
                        <span>
                          {msg.isForgedAttachment ? 'BLUFF PRESENTED: ' : 'EXHIBIT PRESENTED: '}
                          {msg.attachedEvidenceTitle}
                        </span>
                      </div>
                    )}

                    <p
                      className={`text-sm leading-relaxed ${
                        isDetective ? 'font-sans' : 'font-serif text-[15px]'
                      }`}
                    >
                      {msg.text}
                    </p>

                    {!isDetective && msg.emotionalState && (
                      <p className="mt-2 pt-1.5 border-t border-[#302622]/10 text-[10px] font-mono text-[#713B46]">
                        {msg.emotionalState} · Stress {msg.stressAfter ?? suspect.stress}%
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="bg-[#FAF6ED] border border-[#302622]/20 px-4 py-3 paper-shadow">
                  <p className="text-xs font-serif italic text-[#45413D]">
                    {suspect.name} is weighing their words…
                  </p>
                </div>
              </div>
            )}
            <div ref={transcriptEndRef} />
          </div>

          {/* API Error Banner with Retry */}
          {errorBanner && (
            <div className="mx-4 mb-3 p-3.5 bg-[#C99D9B]/25 border border-[#713B46]/50 text-xs text-[#302622] flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#713B46] shrink-0 mt-0.5" />
                <p>{errorBanner}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onRetryLast}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#713B46] text-[#FAF6ED] font-medium cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Retry</span>
                </button>
                <button
                  type="button"
                  onClick={onDismissError}
                  aria-label="Dismiss error"
                  className="p-1 text-[#45413D] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Evidence Picker Drawer */}
          {pickerMode !== 'none' && (
            <div className="mx-4 mb-3 p-3.5 bg-[#F3EBDD] border border-[#302622]/20 max-h-48 overflow-y-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                  {pickerMode === 'authentic'
                    ? 'Select Authentic Evidence to Confront Suspect'
                    : 'Select Forged Evidence to Bluff Suspect'}
                </span>
                <button
                  type="button"
                  onClick={() => setPickerMode('none')}
                  className="text-xs text-[#45413D] hover:text-[#302622] cursor-pointer"
                >
                  Close
                </button>
              </div>

              {pickerMode === 'authentic' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {discoveredEvidence.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => {
                        setSelectedAttachment({ kind: 'authentic', item: ev });
                        setPickerMode('none');
                      }}
                      className="text-left p-2.5 bg-[#FAF6ED] hover:border-[#713B46] border border-[#302622]/15 text-xs cursor-pointer"
                    >
                      <p className="font-medium text-[#302622]">
                        {ev.code} · {ev.title}
                      </p>
                      <p className="text-[11px] text-[#45413D] truncate">{ev.timestamp}</p>
                    </button>
                  ))}
                </div>
              ) : gameState.forgedEvidence.length === 0 ? (
                <div className="text-xs text-[#45413D] py-2 flex items-center justify-between gap-3">
                  <span>You have not forged any documents or audio clips yet.</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('forgery_desk')}
                    className="text-[#713B46] font-medium underline cursor-pointer"
                  >
                    Go to Forgery Desk
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {gameState.forgedEvidence.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setSelectedAttachment({ kind: 'forged', item: f });
                        setPickerMode('none');
                      }}
                      className="text-left p-2.5 bg-[#FAF6ED] hover:border-[#713B46] border border-[#713B46]/35 text-xs cursor-pointer"
                    >
                      <p className="font-medium text-[#713B46]">
                        FORGED · {f.title}
                      </p>
                      <p className="text-[11px] text-[#45413D] truncate">
                        Confidence {f.forgeryConfidence}% · Detection Risk {f.detectionRisk}%
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Suggested Prompts & Input Form */}
          <div className="p-4 border-t border-[#302622]/15 bg-[#F3EBDD]/60 space-y-3">
            {/* Helpful prompt starters */}
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS[suspect.id].map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setInput(q)}
                  className="text-left text-[11px] px-2.5 py-1 bg-[#FAF6ED] hover:bg-[#302622] hover:text-[#FAF6ED] border border-[#302622]/15 text-[#45413D] transition-colors cursor-pointer"
                >
                  “{q}”
                </button>
              ))}
            </div>

            {selectedAttachment && (
              <div
                className={`px-3 py-2 text-xs flex items-center justify-between gap-2 border ${
                  selectedAttachment.kind === 'forged'
                    ? 'bg-[#713B46]/10 border-[#713B46] text-[#713B46]'
                    : 'bg-[#FAF6ED] border-[#B49A6A] text-[#302622]'
                }`}
              >
                <span className="truncate font-medium">
                  {selectedAttachment.kind === 'forged'
                    ? `Bluff Attached: ${selectedAttachment.item.title} (Risk ${selectedAttachment.item.detectionRisk}%)`
                    : `Exhibit Attached: ${selectedAttachment.item.title}`}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedAttachment(undefined)}
                  className="p-0.5 hover:opacity-70 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setPickerMode((m) => (m === 'authentic' ? 'none' : 'authentic'))
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-2.5 border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    pickerMode === 'authentic'
                      ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                      : 'bg-[#FAF6ED] text-[#302622] border-[#302622]/20 hover:border-[#302622]'
                  }`}
                >
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>Attach Evidence</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPickerMode((m) => (m === 'forged' ? 'none' : 'forged'))}
                  className={`inline-flex items-center gap-1.5 px-3 py-2.5 border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    pickerMode === 'forged'
                      ? 'bg-[#713B46] text-[#FAF6ED] border-[#713B46]'
                      : 'bg-[#FAF6ED] text-[#713B46] border-[#713B46]/35 hover:bg-[#713B46]/10'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Bluff Forgery</span>
                </button>
              </div>

              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  placeholder={`Ask ${suspect.name} anything…`}
                  className="flex-1 px-3.5 py-2.5 bg-[#FAF6ED] border border-[#302622]/20 text-sm text-[#302622] focus:outline-none focus:border-[#713B46] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#713B46] hover:bg-[#824652] disabled:bg-[#302622]/30 text-[#FAF6ED] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Ask</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};
