import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  RotateCcw,
  SkipForward,
  X,
} from 'lucide-react';
import { GameState, NavSection, TutorialState } from '../types/game';

export interface TutorialStepDef {
  id: string;
  title: string;
  task: string;
  hint: string;
  targetSection?: NavSection;
  targetControlLabel: string;
  isSatisfied: (state: GameState, inspectedAnyEvidence: boolean) => boolean;
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    id: 'step_case_file',
    title: '01 · Open & Understand the Case File',
    task: 'Your first task: Review the Crime Scene exhibit on your desk, then click "Inspect on Corkboard" or open the Evidence Board (02).',
    hint: 'The Case File summarizes the stolen artwork, your active suspect Polaroids, and your Inquiry Ledger.',
    targetSection: 'case_file',
    targetControlLabel: 'Inspect on Corkboard / Evidence Board (02)',
    isSatisfied: (state) => state.activeSection === 'evidence_board',
  },
  {
    id: 'step_inspect_evidence',
    title: '02 · Inspect & Collect Evidence',
    task: 'Click any pinned exhibit on the Evidence Board to inspect its full forensic text—try Hall B Crime Scene (EXH-01) to pull a hidden Polaroid.',
    hint: 'Detailed inspections and sharp interrogations uncover sealed clues beyond the initial six exhibits.',
    targetSection: 'evidence_board',
    targetControlLabel: 'Click any Exhibit Card',
    isSatisfied: (state, inspectedAnyEvidence) =>
      inspectedAnyEvidence ||
      Boolean(state.evidence.find((e) => e.id === 'ev_restoration_photo')?.discovered),
  },
  {
    id: 'step_suspects',
    title: '03 · Examine Suspects',
    task: 'Open the Suspects folder (03) in the navigation rail to study all five insiders and their claimed alibis.',
    hint: 'Each suspect carries a public story, private relationships, and a secret they will defend.',
    targetSection: 'suspects',
    targetControlLabel: '03 Suspects',
    isSatisfied: (state) => state.activeSection === 'suspects',
  },
  {
    id: 'step_interrogation',
    title: '04 · Live Free-Text Interrogation',
    task: 'Click "Interrogate" on any suspect and ask a question in your own words (or choose a starter prompt).',
    hint: 'Suspects respond dynamically via AI while staying faithful to the true timeline of the heist.',
    targetSection: 'interrogation',
    targetControlLabel: 'Interrogate → Ask a Question',
    isSatisfied: (state) =>
      Object.values(state.suspects).some((s) =>
        s.messages.some((m) => m.role === 'detective')
      ),
  },
  {
    id: 'step_stress_memory',
    title: '05 · Read Stress & Conversation Memory',
    task: 'Check the suspect’s Stress meter (0–100) and Session Memory panel on the left, then ask a follow-up or switch suspects.',
    hint: 'Calm suspects (0–34) stay smooth; pressured suspects (35–69) grow evasive; high strain (70+) risks slips—and suspects remember earlier answers.',
    targetSection: 'interrogation',
    targetControlLabel: 'Observe Stress & Session Memory',
    isSatisfied: (state) => {
      const totalQuestions = Object.values(state.suspects).reduce(
        (acc, s) => acc + s.messages.filter((m) => m.role === 'detective').length,
        0
      );
      return totalQuestions >= 2;
    },
  },
  {
    id: 'step_present_evidence',
    title: '06 · Present Authentic Evidence',
    task: 'Click "Attach Evidence" inside the Interrogation Room, choose an exhibit (like DOC-02 Supply Receipt), and send your challenge.',
    hint: 'Confronting a suspect with concrete proof spikes stress and can force hidden leads into the open.',
    targetSection: 'interrogation',
    targetControlLabel: 'Attach Evidence → Ask',
    isSatisfied: (state) =>
      Object.values(state.suspects).some((s) =>
        s.messages.some(
          (m) => m.role === 'detective' && Boolean(m.attachedEvidenceTitle) && !m.isForgedAttachment
        )
      ),
  },
  {
    id: 'step_forgery_desk',
    title: '07 · Craft a Bluff at the Forgery Desk',
    task: 'Open the Forgery Desk (05) and save either an altered receipt timestamp or a spliced audio recording to your vault.',
    hint: 'Forged bluffs can rattle guilty suspects—but fabricated items carry Detection Risk and tribunal consequences.',
    targetSection: 'forgery_desk',
    targetControlLabel: '05 Forgery Desk → Save Forged Exhibit',
    isSatisfied: (state) => state.forgedEvidence.length >= 1,
  },
  {
    id: 'step_connect_clues',
    title: '08 · Connect Clues with Red String',
    task: 'Return to the Evidence Board (02), click "Connect with Red String", and link two conflicting exhibits (try DOC-02 Receipt + DOC-06 Guest Ledger).',
    hint: 'Matching contradictions automatically unlock verified entries in your Case Timeline and Detective Journal.',
    targetSection: 'evidence_board',
    targetControlLabel: 'Connect with Red String',
    isSatisfied: (state) => state.connections.length >= 1,
  },
  {
    id: 'step_final_accusation',
    title: '09 · Reach the Final Accusation',
    task: 'Once you have identified the culprit, motive, method, and proof, click "Make Accusation" in the top bar—or keep investigating first.',
    hint: 'You can inspect the Case Timeline (06) and Detective Journal (07) anytime before delivering your verdict.',
    targetControlLabel: 'Make Accusation (Top Bar)',
    isSatisfied: (state) => Boolean(state.outcome),
  },
];

interface TutorialOverlayProps {
  tutorial: TutorialState;
  gameState: GameState;
  inspectedAnyEvidence: boolean;
  onStartTutorial: () => void;
  onSkipTutorial: () => void;
  onAdvanceStep: () => void;
  onCompleteTutorial: () => void;
  onRestartTutorial: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenHelp: () => void;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({
  tutorial,
  gameState,
  inspectedAnyEvidence,
  onStartTutorial,
  onSkipTutorial,
  onAdvanceStep,
  onCompleteTutorial,
  onRestartTutorial,
  onNavigate,
  onOpenHelp,
}) => {
  const [minimized, setMinimized] = useState(false);

  // First-time optional invitation banner
  if (tutorial.status === 'not_started' && !tutorial.promptDismissed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[430px] z-40 bg-[#FAF6ED] border-2 border-[#B49A6A] p-5 polaroid-shadow text-[#302622]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#302622]/15 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#713B46]">
              First-Time Investigator Briefing
            </p>
            <h3 className="mt-0.5 font-serif text-xl font-semibold">
              Guided Investigation Tutorial
            </h3>
          </div>
          <button
            type="button"
            onClick={onSkipTutorial}
            aria-label="Skip tutorial"
            className="p-1 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-[#45413D] leading-relaxed">
          New to <strong>The Alibi Forger</strong>? Follow a 9-step interactive walkthrough covering
          evidence inspection, live AI interrogation, the Forgery Desk, and red-string deductions.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onStartTutorial}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Start Guided Tutorial</span>
          </button>
          <button
            type="button"
            onClick={onSkipTutorial}
            className="px-3 py-2 text-xs text-[#45413D] hover:text-[#302622] underline cursor-pointer"
          >
            Skip for Now
          </button>
        </div>
      </motion.div>
    );
  }

  if (tutorial.status !== 'in_progress') return null;

  const stepIndex = Math.min(tutorial.currentStepIndex, TUTORIAL_STEPS.length - 1);
  const step = TUTORIAL_STEPS[stepIndex];
  const stepSatisfied = step.isSatisfied(gameState, inspectedAnyEvidence);
  const isFinalStep = stepIndex === TUTORIAL_STEPS.length - 1;

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#302622] text-[#FAF6ED] border border-[#B49A6A] text-xs font-medium polaroid-shadow cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-[#B49A6A]" />
          <span>
            Continue Tutorial ({stepIndex + 1}/{TUTORIAL_STEPS.length})
          </span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <motion.aside
      key={step.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      aria-label="Interactive Tutorial Guide"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[420px] z-40 bg-[#FAF6ED] border-2 border-[#B49A6A] p-5 polaroid-shadow text-[#302622]"
    >
      {/* Top progress bar */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#302622]/15">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#713B46]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#713B46]">
            Briefing · Step {stepIndex + 1} of {TUTORIAL_STEPS.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenHelp}
            title="Open Full Handbook"
            className="p-1 text-[#45413D] hover:text-[#713B46] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            title="Minimize tutorial"
            className="p-1 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Step progress strip */}
      <div className="mt-2.5 h-1 bg-[#302622]/10 overflow-hidden">
        <div
          className="h-full bg-[#713B46] transition-all duration-300"
          style={{ width: `${((stepIndex + 1) / TUTORIAL_STEPS.length) * 100}%` }}
        />
      </div>

      <h3 className="mt-3 font-serif text-lg font-semibold text-[#302622]">{step.title}</h3>
      <p className="mt-1.5 text-xs text-[#302622] leading-relaxed font-medium">{step.task}</p>
      <p className="mt-1.5 text-[11px] text-[#45413D] leading-relaxed">{step.hint}</p>

      <div className="mt-3 px-3 py-2 bg-[#F3EBDD] border border-[#302622]/15 flex items-center justify-between gap-2 text-[11px]">
        <span className="font-mono text-[#713B46] truncate">
          Target: {step.targetControlLabel}
        </span>
        {step.targetSection && gameState.activeSection !== step.targetSection && (
          <button
            type="button"
            onClick={() => onNavigate(step.targetSection!)}
            className="text-[#302622] font-medium underline shrink-0 cursor-pointer"
          >
            Go There →
          </button>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-[#302622]/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-[11px]">
          <button
            type="button"
            onClick={onSkipTutorial}
            className="inline-flex items-center gap-1 text-[#45413D] hover:text-[#713B46] cursor-pointer"
          >
            <SkipForward className="w-3 h-3" />
            <span>Skip</span>
          </button>
          <button
            type="button"
            onClick={onRestartTutorial}
            className="inline-flex items-center gap-1 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restart</span>
          </button>
        </div>

        {isFinalStep ? (
          <button
            type="button"
            onClick={onCompleteTutorial}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Complete Tutorial</span>
          </button>
        ) : stepSatisfied ? (
          <button
            type="button"
            onClick={onAdvanceStep}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium cursor-pointer"
          >
            <span>Next Step</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="text-[11px] font-mono text-[#713B46]">
            Complete action to proceed
          </span>
        )}
      </div>
    </motion.aside>
  );
};

interface ContextualHintBannerProps {
  hintKey: string;
  title: string;
  message: string;
  onDismiss: (key: string) => void;
}

export const ContextualHintBanner: React.FC<ContextualHintBannerProps> = ({
  hintKey,
  title,
  message,
  onDismiss,
}) => (
  <div className="mb-5 px-4 py-3 bg-[#F3EBDD] border border-[#B49A6A]/60 flex items-start justify-between gap-3 text-xs text-[#302622]">
    <div>
      <span className="font-mono text-[10px] uppercase tracking-wider text-[#713B46]">
        Investigator Tip · {title}
      </span>
      <p className="mt-0.5 text-[#45413D] leading-relaxed">{message}</p>
    </div>
    <button
      type="button"
      onClick={() => onDismiss(hintKey)}
      aria-label="Dismiss tip"
      className="p-1 text-[#45413D] hover:text-[#302622] shrink-0 cursor-pointer"
    >
      <X className="w-3.5 h-3.5" />
    </button>
  </div>
);
