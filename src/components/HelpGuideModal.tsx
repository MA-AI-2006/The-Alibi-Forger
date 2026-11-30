import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Gavel,
  Link2,
  MessageSquareQuote,
  RotateCcw,
  Save,
  Scissors,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { TutorialState } from '../types/game';

interface HelpGuideModalProps {
  isOpen: boolean;
  tutorial?: TutorialState;
  onClose: () => void;
  onStartOrRestartTutorial?: () => void;
}

type HelpSectionId =
  | 'getting_started'
  | 'case_files'
  | 'evidence'
  | 'interrogation'
  | 'stress'
  | 'presenting'
  | 'forgery'
  | 'connecting'
  | 'accusations'
  | 'saving';

interface HelpTopic {
  id: HelpSectionId;
  index: string;
  title: string;
  icon: React.FC<{ className?: string }>;
  summary: string;
  details: string[];
  example: string;
  illustration: React.ReactNode;
}

const HELP_TOPICS: HelpTopic[] = [
  {
    id: 'getting_started',
    index: '01',
    title: 'Getting Started',
    icon: Compass,
    summary:
      'You are an independent detective retained discreetly to recover a stolen masterpiece before sunrise.',
    details: [
      'Navigate the seven labeled folders on the left rail—each represents a physical station in your investigation office.',
      'Start by reading the Crime Scene brief on the Case File desk, inspect initial exhibits, then cross-examine all five suspects.',
    ],
    example:
      'Tip: Keep your Detective Journal open as a mental anchor; major discoveries are logged there automatically.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#241C18] border border-[#B49A6A]/40">
        <rect x="14" y="16" width="60" height="78" fill="#FAF6ED" stroke="#B49A6A" />
        <text x="44" y="52" textAnchor="middle" fontSize="9" fill="#302622" fontFamily="serif">
          CASE FILE
        </text>
        <line x1="78" y1="55" x2="110" y2="55" stroke="#B49A6A" strokeDasharray="3 2" />
        <rect x="112" y="16" width="64" height="78" fill="#DFCFB8" stroke="#713B46" />
        <text x="144" y="52" textAnchor="middle" fontSize="9" fill="#302622" fontFamily="serif">
          BOARD
        </text>
        <line x1="180" y1="55" x2="206" y2="55" stroke="#B49A6A" strokeDasharray="3 2" />
        <rect x="208" y="16" width="58" height="78" fill="#713B46" stroke="#B49A6A" />
        <text x="237" y="52" textAnchor="middle" fontSize="9" fill="#FAF6ED" fontFamily="serif">
          VERDICT
        </text>
      </svg>
    ),
  },
  {
    id: 'case_files',
    index: '02',
    title: 'Understanding Case Files',
    icon: BookOpen,
    summary:
      'The Case File (Folder 01) is your central investigation desk showing the crime scene, suspect Polaroids, and Inquiry Ledger.',
    details: [
      'Each Case File tracks how many exhibits you have uncovered, how many contradictions are proven, and how many forged items you hold.',
      'You can pin custom sticky notes directly onto the wooden desk and drag them wherever you want.',
    ],
    example:
      'Try clicking any suspect Polaroid on the Case File desk to jump straight into their private salon interview.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#2D221D] border border-[#B49A6A]/40">
        <rect x="20" y="14" width="108" height="82" fill="#FAF6ED" stroke="#B49A6A" />
        <rect x="28" y="22" width="92" height="44" fill="#1D1613" />
        <rect x="44" y="28" width="60" height="32" fill="none" stroke="#B49A6A" strokeWidth="2.5" />
        <rect x="144" y="18" width="54" height="68" fill="#FAF6ED" transform="rotate(-3 171 52)" />
        <rect x="208" y="22" width="54" height="68" fill="#FAF6ED" transform="rotate(3 235 56)" />
        <circle cx="171" cy="24" r="3" fill="#713B46" />
        <circle cx="235" cy="26" r="3" fill="#713B46" />
      </svg>
    ),
  },
  {
    id: 'evidence',
    index: '03',
    title: 'Exploring & Collecting Evidence',
    icon: Search,
    summary:
      'Case 001 begins with 6 exhibits on the Evidence Board—and 4 sealed exhibits hidden behind careful inspections and sharp interviews.',
    details: [
      'Click any exhibit on the Evidence Board to zoom in, read its verified forensic text, mark it as a Key Clue, or write margin notes.',
      'Inspecting Hall B Crime Scene and the Security Log closely unlocks archive documents directly; others unlock when suspects slip during questioning.',
    ],
    example:
      'Example: Press Vivienne Laurent about why she refused to call the police to uncover her hidden bank foreclosure notice.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#DFCFB8] border border-[#302622]/25">
        <rect x="24" y="18" width="105" height="74" fill="#FAF6ED" stroke="#B49A6A" />
        <text x="34" y="36" fontSize="8" fill="#713B46" fontFamily="monospace">
          DOC-02 · 21:14
        </text>
        <line x1="34" y1="48" x2="118" y2="48" stroke="#302622" strokeOpacity="0.25" />
        <line x1="34" y1="60" x2="108" y2="60" stroke="#302622" strokeOpacity="0.25" />
        <circle cx="204" cy="52" r="24" fill="none" stroke="#302622" strokeWidth="3" />
        <line x1="221" y1="69" x2="244" y2="90" stroke="#713B46" strokeWidth="4" />
      </svg>
    ),
  },
  {
    id: 'interrogation',
    index: '04',
    title: 'Interrogating Suspects',
    icon: MessageSquareQuote,
    summary:
      'Interrogations are completely free-text and powered by live AI characters who remember everything you ask.',
    details: [
      'Ask specific questions about times, locations, relationships, or inconsistencies you spotted on the Evidence Board.',
      'Switching suspects never erases transcripts—every suspect retains their cumulative Session Memory across the entire investigation.',
    ],
    example:
      'Try asking Adrian Vale: "You claim you boarded the 20:45 train—why does the supply ledger carry your signature at 21:14?"',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#241C18] border border-[#302622]">
        <rect x="92" y="14" width="170" height="28" fill="#302622" stroke="#B49A6A" strokeOpacity="0.5" />
        <text x="102" y="32" fontSize="8" fill="#FAF6ED" fontFamily="sans-serif">
          “Where were you at 21:14?”
        </text>
        <rect x="18" y="54" width="184" height="38" fill="#FAF6ED" />
        <text x="28" y="72" fontSize="8" fill="#302622" fontFamily="serif">
          “I packed my brushes at eight-thirty…”
        </text>
        <text x="28" y="84" fontSize="7" fill="#713B46" fontFamily="monospace">
          DEMEANOR: GUARDED
        </text>
      </svg>
    ),
  },
  {
    id: 'stress',
    index: '05',
    title: 'Understanding Stress Levels',
    icon: ShieldAlert,
    summary:
      'Every suspect has a live Stress meter (0–100) and Trust score that shape their tone and evasiveness.',
    details: [
      '0–34 (Composed): Smooth, confident, polished denials.',
      '35–69 (Pressured): Guarded, defensive, quicker to rationalize or deflect.',
      '70–100 (High Strain): Fractured composure and accidental slips—though disciplined culprits still fight before confessing.',
    ],
    example:
      'Exposing contradictions on the Evidence Board also raises the implicated suspect’s baseline stress.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#241C18] p-2">
        <rect x="20" y="24" width="240" height="14" fill="#3A2F2A" />
        <rect x="20" y="24" width="80" height="14" fill="#A6AC91" />
        <rect x="100" y="24" width="80" height="14" fill="#B49A6A" />
        <rect x="180" y="24" width="80" height="14" fill="#713B46" />
        <text x="58" y="58" textAnchor="middle" fontSize="8" fill="#A6AC91" fontFamily="monospace">
          0–34 COMPOSED
        </text>
        <text x="140" y="58" textAnchor="middle" fontSize="8" fill="#B49A6A" fontFamily="monospace">
          35–69 PRESSURED
        </text>
        <text x="220" y="58" textAnchor="middle" fontSize="8" fill="#C99D9B" fontFamily="monospace">
          70+ STRAIN
        </text>
      </svg>
    ),
  },
  {
    id: 'presenting',
    index: '06',
    title: 'Presenting Evidence',
    icon: Link2,
    summary:
      'Use "Attach Evidence" to confront suspects with authentic proof—or "Bluff Forgery" to present altered exhibits.',
    details: [
      'Attach an exhibit before clicking Ask so the suspect sees both your question and the exact document.',
      'Authentic evidence forces real timeline confrontations; forged exhibits create a gamble based on Detection Risk.',
    ],
    example:
      'Attach LOG-03 Security Terminal Printout when questioning Elias Sterling about the "automated firmware patch."',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#FAF6ED] border border-[#302622]/20">
        <rect x="20" y="20" width="112" height="70" fill="#F3EBDD" stroke="#B49A6A" />
        <text x="30" y="42" fontSize="8" fill="#302622" fontFamily="monospace">
          AUTHENTIC: LOG-03
        </text>
        <text x="30" y="58" fontSize="7" fill="#45413D">
          High credibility
        </text>
        <rect x="148" y="20" width="112" height="70" fill="#F5E4E3" stroke="#713B46" />
        <text x="158" y="42" fontSize="8" fill="#713B46" fontFamily="monospace">
          BLUFF: FORGED
        </text>
        <text x="158" y="58" fontSize="7" fill="#713B46">
          High risk / reward
        </text>
      </svg>
    ),
  },
  {
    id: 'forgery',
    index: '07',
    title: 'Using the Forgery Desk',
    icon: Scissors,
    summary:
      'The Forgery Desk lets you alter receipt timestamps or splice courtyard audio clips to test suspect reactions.',
    details: [
      'Receipt Editor: Modify dates, times, or signatory fields and compare Forgery Confidence vs Detection Risk side by side.',
      'Audio Splicing Studio: Cut or reorder the four tape segments and preview real synthesized playback before saving.',
      'Forged items never rewrite the true crime history—clever suspects may spot clumsy edits!',
    ],
    example:
      'Subtle timestamp shifts carry lower Detection Risk than altering a person’s name on an official badge log.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#221A17] border border-[#302622]">
        {[24, 52, 34, 70, 48, 62, 28, 76, 58, 38, 66, 42, 30, 54].map((h, i) => (
          <rect
            key={i}
            x={20 + i * 17}
            y={55 - h / 2}
            width="10"
            height={h}
            fill={i >= 7 && i <= 10 ? '#713B46' : '#C99D9B'}
          />
        ))}
        <line x1="138" y1="12" x2="138" y2="98" stroke="#B49A6A" strokeDasharray="3 2" />
      </svg>
    ),
  },
  {
    id: 'connecting',
    index: '08',
    title: 'Connecting Clues',
    icon: Link2,
    summary:
      'On the Evidence Board, toggle "Connect with Red String" and click two exhibits to test whether they form a contradiction.',
    details: [
      'True contradiction pairs snap into solid crimson threads, unlock verified Case Timeline entries, and log into your Detective Journal.',
      'There are 5 major contradictions hidden across Case 001.',
    ],
    example:
      'Try connecting AUD-04 Courtyard Audio Capture with DOC-05 Torn Gala Invitation.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#DFCFB8] border border-[#5C4535]">
        <rect x="26" y="20" width="76" height="66" fill="#FAF6ED" stroke="#B49A6A" />
        <rect x="178" y="20" width="76" height="66" fill="#FAF6ED" stroke="#B49A6A" />
        <line x1="64" y1="26" x2="216" y2="26" stroke="#8B1E2B" strokeWidth="2.5" />
        <circle cx="64" cy="26" r="4" fill="#8B1E2B" />
        <circle cx="216" cy="26" r="4" fill="#8B1E2B" />
      </svg>
    ),
  },
  {
    id: 'accusations',
    index: '09',
    title: 'Making Accusations',
    icon: Gavel,
    summary:
      'When your dossier is ready, click "Make Accusation" in the top bar to convene the private salon tribunal.',
    details: [
      'Select the culprit, their primary motive, execution method, and up to 3 supporting exhibits.',
      'Case 001 features 5 distinct endings—including Perfect Investigation, Incomplete Victory, Dangerous Deception (if you win using forged evidence), Wrongful Accusation, and Unsolved Case.',
    ],
    example:
      'Replay Case 001 afterward to test alternative accusations or unlock every ending without losing your best score.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#FAF6ED] border border-[#B49A6A]">
        <circle cx="140" cy="48" r="24" fill="#713B46" stroke="#B49A6A" strokeWidth="2" />
        <text x="140" y="52" textAnchor="middle" fontSize="11" fill="#FAF6ED" fontFamily="serif">
          VERDICT
        </text>
        <text x="140" y="92" textAnchor="middle" fontSize="8" fill="#45413D" fontFamily="monospace">
          5 DISTINCT OUTCOMES
        </text>
      </svg>
    ),
  },
  {
    id: 'saving',
    index: '10',
    title: 'Saving & Continuing Games',
    icon: Save,
    summary:
      'Every transcript, sticky note, forged item, red-string link, and journal entry saves automatically in your browser.',
    details: [
      'Each mystery saves independently—starting a new investigation asks before overwriting an active save, and completed endings remain archived.',
      'Tutorial completion and unlocked achievements are remembered per investigator profile.',
    ],
    example:
      'Use Case Files from the main menu to continue an open inquiry or replay a solved case for a higher rank.',
    illustration: (
      <svg viewBox="0 0 280 110" className="w-full h-28 bg-[#F3EBDD] border border-[#302622]/20">
        <rect x="26" y="18" width="104" height="72" fill="#FAF6ED" stroke="#302622" strokeOpacity="0.3" />
        <text x="38" y="42" fontSize="8" fill="#713B46" fontFamily="monospace">
          CASE 001 SAVE
        </text>
        <text x="38" y="58" fontSize="8" fill="#302622">
          Auto-Saved
        </text>
        <rect x="150" y="18" width="104" height="72" fill="#FAF6ED" stroke="#B49A6A" />
        <text x="162" y="42" fontSize="8" fill="#713B46" fontFamily="monospace">
          ARCHIVE RECORD
        </text>
        <text x="162" y="58" fontSize="8" fill="#302622">
          Preserved
        </text>
      </svg>
    ),
  },
];

export const HelpGuideModal: React.FC<HelpGuideModalProps> = ({
  isOpen,
  tutorial,
  onClose,
  onStartOrRestartTutorial,
}) => {
  const [activeId, setActiveId] = useState<HelpSectionId>('getting_started');

  if (!isOpen) return null;

  const topic = HELP_TOPICS.find((t) => t.id === activeId) || HELP_TOPICS[0];

  return (
    <div className="fixed inset-0 z-50 bg-[#18120F]/80 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-[#FAF6ED] border-2 border-[#B49A6A]/65 paper-shadow text-[#302622] flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#F3EBDD] border-b border-[#302622]/15 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#713B46]">
              Investigator Handbook · Field Reference
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#302622]">
              How to Play The Alibi Forger
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {onStartOrRestartTutorial && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartOrRestartTutorial();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {tutorial?.status === 'in_progress'
                    ? 'Resume Tutorial'
                    : tutorial?.status === 'completed'
                      ? 'Restart Tutorial'
                      : 'Launch Interactive Tutorial'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close handbook"
              className="p-1.5 text-[#45413D] hover:text-[#302622] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body: Left Chapter List + Right Illustrated Guide */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 min-h-0">
          <nav
            aria-label="Handbook Chapters"
            className="md:col-span-4 bg-[#E9DEC9]/70 border-b md:border-b-0 md:border-r border-[#302622]/15 p-3 space-y-1 overflow-y-auto"
          >
            {HELP_TOPICS.map((item) => {
              const Icon = item.icon;
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left text-xs transition-colors border cursor-pointer ${
                    active
                      ? 'bg-[#FAF6ED] text-[#302622] border-[#302622]/20 paper-shadow font-medium'
                      : 'bg-transparent text-[#45413D] border-transparent hover:bg-[#FAF6ED]/60'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#713B46]">{item.index}</span>
                  <Icon className="w-3.5 h-3.5 text-[#713B46] shrink-0" />
                  <span className="truncate">{item.title}</span>
                </button>
              );
            })}
          </nav>

          <div className="md:col-span-8 p-6 md:p-8 overflow-y-auto paper-grain space-y-5">
            <div className="flex items-center justify-between border-b border-[#302622]/10 pb-3">
              <div>
                <p className="font-mono text-xs text-[#713B46]">CHAPTER {topic.index}</p>
                <h3 className="font-serif text-2xl font-semibold text-[#302622]">
                  {topic.title}
                </h3>
              </div>
              {tutorial?.status === 'completed' && (
                <span className="font-mono text-[11px] text-[#45413D]">
                  Tutorial Completed
                </span>
              )}
            </div>

            <div>{topic.illustration}</div>

            <p className="font-serif text-lg text-[#302622] leading-relaxed">{topic.summary}</p>

            <ul className="space-y-2.5 text-sm text-[#45413D] leading-relaxed list-disc pl-5">
              {topic.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>

            <div className="p-4 bg-[#F3EBDD] border border-[#B49A6A]/50 text-xs text-[#302622] leading-relaxed">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#713B46] block mb-1">
                Example in Practice
              </span>
              {topic.example}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
