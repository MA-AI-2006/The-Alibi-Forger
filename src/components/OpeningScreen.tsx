import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Compass,
  FolderKanban,
  HelpCircle,
  Play,
  RotateCcw,
  Settings,
  UserCheck,
  Users,
} from 'lucide-react';
import { HERO_DESK_IMAGE } from '../data/mysteryData';
import { ACHIEVEMENTS } from '../data/caseRegistry';
import {
  CompletedCaseRecord,
  InvestigatorProfile,
  TutorialState,
} from '../types/game';

interface OpeningScreenProps {
  hasSavedGame: boolean;
  savedChapter?: string;
  savedEvidenceCount?: number;
  savedContradictionsCount?: number;
  activeCaseId?: string;
  activeCaseTitle?: string;
  activeCaseNumber?: string;
  activeCaseLocation?: string;
  activeCaseSynopsis?: string;
  activeCaseCoverImage?: string;
  activeCaseRetainer?: string;
  activeCaseSuspectCount?: number;
  totalContradictions?: number;
  completedRecord?: CompletedCaseRecord;
  tutorial: TutorialState;
  unlockedAchievementsCount: number;
  investigator: InvestigatorProfile | null;
  onBeginNew: () => void;
  onContinue: () => void;
  onOpenCaseFiles: () => void;
  onOpenHelp: () => void;
  onOpenAchievements: () => void;
  onOpenAuth: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  onRestartTutorialAndPlay: () => void;
}

const DUST_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  top: `${(i * 23 + 11) % 88}%`,
  size: (i % 3) + 2,
  duration: `${10 + (i % 6) * 2.4}s`,
  delay: `${-(i % 5) * 2.2}s`,
}));

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  hasSavedGame,
  savedChapter,
  savedEvidenceCount = 0,
  savedContradictionsCount = 0,
  activeCaseId = 'case_001',
  activeCaseTitle = 'The Missing Masterpiece',
  activeCaseNumber = 'CASE NO. 001',
  activeCaseLocation = 'The Étoile Gallery · Paris · October 18',
  activeCaseSynopsis,
  activeCaseCoverImage,
  activeCaseRetainer = 'Étoile Archive',
  activeCaseSuspectCount = 5,
  totalContradictions = 5,
  completedRecord,
  tutorial,
  unlockedAchievementsCount,
  investigator,
  onBeginNew,
  onContinue,
  onOpenCaseFiles,
  onOpenHelp,
  onOpenAchievements,
  onOpenAuth,
  onOpenSettings,
  onOpenCredits,
  onRestartTutorialAndPlay,
}) => {
  const [openingCaseFolder, setOpeningCaseFolder] = useState<'new' | 'continue' | null>(null);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);

  const handleLaunch = (mode: 'new' | 'continue') => {
    setOpeningCaseFolder(mode);
    window.setTimeout(() => {
      if (mode === 'continue') {
        onContinue();
      } else {
        onBeginNew();
      }
    }, 850);
  };

  const handleNewInvestigationClick = () => {
    if (hasSavedGame) {
      setConfirmOverwrite(true);
    } else {
      handleLaunch('new');
    }
  };

  const tutorialLabel =
    tutorial.status === 'completed'
      ? 'Tutorial Completed'
      : tutorial.status === 'in_progress'
        ? `Tutorial Step ${tutorial.currentStepIndex + 1}/9`
        : tutorial.status === 'skipped'
          ? 'Tutorial Skipped'
          : 'Tutorial Ready';

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#1D1613] text-[#FAF6ED] flex flex-col justify-between">
      {/* Background atmospheric investigation desk with slow drift */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={activeCaseCoverImage || HERO_DESK_IMAGE}
          alt={`${activeCaseTitle} investigation desk`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 38% 45%, rgba(48,38,34,0.32) 0%, rgba(24,18,15,0.86) 68%, rgba(16,12,10,0.96) 100%)',
          }}
        />
      </motion.div>

      {/* Subtle floating dust motes */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {DUST_PARTICLES.map((p) => (
          <span
            key={p.id}
            className="dust-mote absolute rounded-full bg-[#F3EBDD]/40"
            style={
              {
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--duration': p.duration,
                '--delay': p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Top minimal editorial bar */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-12 border-b border-[#F3EBDD]/10">
        <span className="font-serif text-sm tracking-[0.22em] text-[#B49A6A] uppercase whitespace-nowrap shrink-0">
          {activeCaseNumber} · {activeCaseRetainer}
        </span>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#F3EBDD]/80">
          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex items-center gap-1.5 hover:text-[#FAF6ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#B49A6A]" />
            <span>How to Play</span>
          </button>
          <button
            type="button"
            onClick={onOpenAchievements}
            className="inline-flex items-center gap-1.5 hover:text-[#FAF6ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-[#B49A6A]" />
            <span>
              Achievements ({unlockedAchievementsCount}/{ACHIEVEMENTS.length})
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center gap-1.5 hover:text-[#FAF6ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-[#B49A6A]" />
            <span>{investigator ? investigator.name : 'Investigator Sign-In'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 hover:text-[#FAF6ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-[#B49A6A]" />
            <span>Settings</span>
          </button>
          <button
            type="button"
            onClick={onOpenCredits}
            className="inline-flex items-center gap-1.5 hover:text-[#FAF6ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Users className="w-3.5 h-3.5 text-[#B49A6A]" />
            <span>Credits</span>
          </button>
        </div>
      </header>

      {/* Main focal editorial title composition */}
      <main className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12 py-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#B49A6A] mb-4">
            {activeCaseLocation}
          </p>

          <h1
            className="font-serif font-semibold tracking-tight text-[#FAF6ED] leading-[1.03]"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 4.9rem)' }}
          >
            The Alibi Forger
          </h1>

          <p className="mt-4 font-serif italic text-xl md:text-2xl text-[#C99D9B] leading-relaxed max-w-xl">
            “Every lie leaves a trace. Every truth has a price.”
          </p>

          <p className="mt-4 text-sm md:text-base text-[#F3EBDD]/75 leading-relaxed max-w-xl">
            {activeCaseId === 'case_001' || !activeCaseSynopsis ? (
              <>
                Henri Delacroix’s priceless canvas <em>The Last Light</em> vanished during a
                closed-door gala without a single broken lock. Five suspects hold the keys—and only
                you decide whether to uncover the facts or forge the evidence that breaks them.
              </>
            ) : (
              activeCaseSynopsis
            )}
          </p>

          {/* Primary Menu Navigation Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {hasSavedGame ? (
              <button
                type="button"
                onClick={() => handleLaunch('continue')}
                className="inline-flex items-center gap-2.5 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-200 paper-shadow cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Continue Investigation</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleNewInvestigationClick}
              className={`inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                hasSavedGame
                  ? 'bg-[#FAF6ED]/10 hover:bg-[#FAF6ED]/20 border border-[#B49A6A]/40 text-[#FAF6ED]'
                  : 'bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] paper-shadow'
              }`}
            >
              {hasSavedGame ? (
                <RotateCcw className="w-4 h-4 text-[#B49A6A]" />
              ) : (
                <BookOpen className="w-4 h-4" />
              )}
              <span>{hasSavedGame ? 'New Investigation' : 'Begin Investigation'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenCaseFiles}
              className="inline-flex items-center gap-2 bg-[#FAF6ED]/10 hover:bg-[#FAF6ED]/20 border border-[#F3EBDD]/20 text-[#FAF6ED] px-5 py-3.5 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FolderKanban className="w-4 h-4 text-[#B49A6A]" />
              <span>Case Files</span>
            </button>

            <button
              type="button"
              onClick={onOpenHelp}
              className="inline-flex items-center gap-2 bg-transparent hover:bg-[#FAF6ED]/10 border border-[#F3EBDD]/20 text-[#F3EBDD] px-5 py-3.5 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-4 h-4 text-[#B49A6A]" />
              <span>How to Play</span>
            </button>
          </div>

          {/* Overwrite Safeguard Confirmation */}
          {confirmOverwrite && (
            <div className="mt-4 p-4 bg-[#2A201C] border border-[#B49A6A]/60 text-xs text-[#FAF6ED] space-y-2.5 max-w-lg">
              <p className="leading-relaxed">
                You already have an active save in <strong>{activeCaseTitle}</strong> (
                {savedChapter}, {savedEvidenceCount} clues). Starting a fresh run resets the
                active board while keeping your completed endings and achievements archived.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmOverwrite(false);
                    handleLaunch('new');
                  }}
                  className="px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] font-medium cursor-pointer"
                >
                  Start Fresh Investigation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmOverwrite(false);
                    handleLaunch('continue');
                  }}
                  className="px-4 py-2 border border-[#B49A6A]/50 text-[#FAF6ED] cursor-pointer"
                >
                  Resume Saved Game Instead
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmOverwrite(false)}
                  className="px-3 py-2 text-[#F3EBDD]/70 hover:text-[#FAF6ED] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Current Progress & Tutorial Status Line */}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono text-[#B49A6A]/90">
            {hasSavedGame ? (
              <span>
                Active Save: {activeCaseTitle} · {savedChapter || 'Chapter I'} ·{' '}
                {savedEvidenceCount} Clues · {savedContradictionsCount}/{totalContradictions} Contradictions
              </span>
            ) : (
              <span>{activeCaseTitle} · Ready for Inspection</span>
            )}
            <span aria-hidden="true">·</span>
            <span>{tutorialLabel}</span>
            {tutorial.status !== 'not_started' && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onRestartTutorialAndPlay}
                  className="inline-flex items-center gap-1 underline hover:text-[#FAF6ED] cursor-pointer"
                >
                  <Compass className="w-3 h-3" />
                  <span>
                    {tutorial.status === 'in_progress'
                      ? 'Continue Tutorial'
                      : 'Restart Tutorial'}
                  </span>
                </button>
              </>
            )}
          </div>
        </motion.div>

        {/* Tactile Case Folder Teaser Card */}
        <motion.aside
          initial={{ opacity: 0, y: 24, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block w-80 bg-[#F3EBDD] text-[#302622] p-6 polaroid-shadow border border-[#B49A6A]/40 relative"
        >
          <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 -rotate-1" />
          <div className="flex items-center justify-between border-b border-[#302622]/15 pb-2 text-[11px] font-mono text-[#713B46]">
            <span>{activeCaseNumber}</span>
            <span>
              {completedRecord
                ? `${completedRecord.endingsUnlocked.length} ENDING${completedRecord.endingsUnlocked.length === 1 ? '' : 'S'}`
                : 'PRIVATE RETAINER'}
            </span>
          </div>
          <h2 className="mt-3 font-serif text-xl font-semibold text-[#302622]">
            {activeCaseTitle}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#45413D]">
            {completedRecord
              ? `Archive Best: ${completedRecord.bestRating} (${completedRecord.bestScore}/100). Replay anytime to explore alternative accusations and endings.`
              : activeCaseId === 'case_001'
                ? 'Client: Vivienne Laurent, Étoile Gallery. Strictly confidential inquiry. Police notification suspended pending private recovery.'
                : `${activeCaseRetainer} — Confidential dossier assigned. Police intervention suspended pending private forensic inquiry.`}
          </p>
          <div className="mt-4 pt-3 border-t border-dashed border-[#302622]/20 flex items-center justify-between text-[11px] font-mono text-[#45413D]">
            <span>{activeCaseSuspectCount} Suspects</span>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenCaseFiles}
              className="text-[#713B46] font-medium hover:underline cursor-pointer"
            >
              Browse Case Files →
            </button>
          </div>
        </motion.aside>
      </main>

      <footer className="relative z-20 px-6 py-4 md:px-12 border-t border-[#F3EBDD]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F3EBDD]/55">
        <span>The Alibi Forger · Interactive Mystery & Forensic Drama</span>
        <span>Audio initializes upon opening the case file</span>
      </footer>

      {/* Animated Case-File Opening Transition Overlay */}
      {openingCaseFolder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18120F]/95"
        >
          <motion.div
            initial={{ scale: 0.92, rotateX: 0 }}
            animate={{ scale: 1.04, rotateX: -12 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md mx-4 bg-[#E6D8C3] text-[#302622] p-8 border-2 border-[#B49A6A] polaroid-shadow text-center relative"
          >
            <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-[#713B46] text-[#FAF6ED] flex items-center justify-center font-serif text-lg font-bold shadow-inner border-2 border-[#B49A6A]/70">
              {activeCaseId === 'case_002'
                ? '02'
                : activeCaseId === 'case_003'
                  ? '03'
                  : activeCaseId === 'case_004'
                    ? '04'
                    : 'ÉG'}
            </div>
            <p className="text-[11px] font-mono tracking-[0.22em] text-[#713B46] uppercase">
              Unsealing {activeCaseNumber}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#302622]">
              {activeCaseTitle}
            </h3>
            <p className="mt-2 text-xs text-[#45413D] font-serif italic">
              Entering Investigation Workspace…
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
