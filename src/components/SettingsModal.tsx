import React, { useState } from 'react';
import { BookOpen, Compass, RotateCcw, UserCheck, X } from 'lucide-react';
import { AudioSettings, InvestigatorProfile, TutorialState } from '../types/game';

interface SettingsModalProps {
  isOpen: boolean;
  audioSettings: AudioSettings;
  investigator: InvestigatorProfile | null;
  tutorial?: TutorialState;
  onUpdateAudio: (next: AudioSettings) => void;
  onOpenAuth: () => void;
  onOpenHelp?: () => void;
  onRestartTutorial?: () => void;
  onResetCase: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  audioSettings,
  investigator,
  tutorial,
  onUpdateAudio,
  onOpenAuth,
  onOpenHelp,
  onRestartTutorial,
  onResetCase,
  onClose,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const tutorialStatusText =
    tutorial?.status === 'completed'
      ? 'Completed'
      : tutorial?.status === 'in_progress'
        ? `In Progress (Step ${(tutorial.currentStepIndex || 0) + 1}/9)`
        : tutorial?.status === 'skipped'
          ? 'Skipped'
          : 'Not Started';

  return (
    <div className="fixed inset-0 z-50 bg-[#1D1613]/70 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FAF6ED] border border-[#302622]/25 p-6 paper-shadow text-[#302622] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#302622]/15 pb-3">
          <h2 className="font-serif text-xl font-semibold">Investigation Settings</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Audio */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-3">
              Score & Sound Design
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Background Score</span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({ ...audioSettings, isPlaying: !audioSettings.isPlaying })
                  }
                  className="px-3 py-1.5 border border-[#302622]/20 bg-[#F3EBDD] text-xs font-medium cursor-pointer"
                >
                  {audioSettings.isPlaying ? 'Playing' : 'Paused'}
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span>Tactile Sound Effects</span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({ ...audioSettings, sfxEnabled: !audioSettings.sfxEnabled })
                  }
                  className="px-3 py-1.5 border border-[#302622]/20 bg-[#F3EBDD] text-xs font-medium cursor-pointer"
                >
                  {audioSettings.sfxEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
              <div>
                <div className="flex justify-between text-xs text-[#45413D] mb-1">
                  <span>Master Volume</span>
                  <span className="tabular-nums">{Math.round(audioSettings.volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audioSettings.volume}
                  onChange={(e) =>
                    onUpdateAudio({
                      ...audioSettings,
                      volume: parseFloat(e.target.value),
                      isMuted: false,
                    })
                  }
                  className="w-full accent-[#713B46] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Tutorial & Handbook */}
          <div className="pt-4 border-t border-[#302622]/15">
            <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
              Tutorial & Handbook
            </p>
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span>Tutorial Status</span>
              <span className="font-mono text-[#713B46]">{tutorialStatusText}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {onRestartTutorial && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRestartTutorial();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#302622]/20 bg-[#F3EBDD] text-xs font-medium hover:border-[#713B46] cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#713B46]" />
                  <span>
                    {tutorial?.status === 'in_progress'
                      ? 'Continue Tutorial'
                      : tutorial?.status === 'completed'
                        ? 'Restart Tutorial'
                        : 'Start Tutorial'}
                  </span>
                </button>
              )}
              {onOpenHelp && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenHelp();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#302622]/20 bg-[#FAF6ED] text-xs font-medium hover:border-[#713B46] cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#713B46]" />
                  <span>How to Play</span>
                </button>
              )}
            </div>
          </div>

          {/* Profile */}
          <div className="pt-4 border-t border-[#302622]/15">
            <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
              Investigator Profile
            </p>
            <div className="flex items-center justify-between text-xs">
              <span>
                {investigator
                  ? `${investigator.name} (${
                      investigator.mode === 'firebase' ? 'Firebase Cloud' : 'Local Demo'
                    })`
                  : 'Guest Investigator (Local)'}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="inline-flex items-center gap-1.5 text-[#713B46] underline cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Manage Sign-In</span>
              </button>
            </div>
          </div>

          {/* Reset Case */}
          <div className="pt-4 border-t border-[#302622]/15">
            <p className="text-xs font-mono uppercase tracking-wider text-[#713B46] mb-2">
              Case Progress
            </p>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#713B46]/40 text-xs font-medium text-[#713B46] hover:bg-[#713B46]/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Active Case Progress</span>
              </button>
            ) : (
              <div className="p-3 bg-[#C99D9B]/20 border border-[#713B46]/35 space-y-2">
                <p className="text-xs text-[#302622]">
                  Reset active transcripts, forged items, red-string links, and notes for this case?
                  Completed endings and achievements stay archived.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetCase();
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-[#713B46] text-[#FAF6ED] text-xs font-medium cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 border border-[#302622]/20 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CreditsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#1D1613]/75 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FAF6ED] border border-[#B49A6A]/50 p-7 paper-shadow text-[#302622]">
        <div className="flex items-center justify-between border-b border-[#302622]/15 pb-3">
          <h2 className="font-serif text-xl font-semibold">Credits & Production Notes</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close credits"
            className="p-1.5 text-[#45413D] hover:text-[#302622] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#45413D]">
          <p className="font-serif text-base text-[#302622]">
            The Alibi Forger — Case No. 001: The Missing Masterpiece
          </p>
          <p>
            An interactive mystery experience combining tactile scrapbook forensics, live
            character interrogation, and strategic evidence manipulation.
          </p>
          <div className="pt-2 border-t border-[#302622]/10 space-y-1.5 font-mono text-[11px]">
            <p>Story & Canonical Case Design · Étoile Gallery Heist</p>
            <p>Live Suspect Psychology · Structured Gemini AI Dialogue</p>
            <p>Atmospheric Score · Procedural Web Audio Engine</p>
            <p>Typography · Playfair Display, DM Sans & IBM Plex Mono</p>
          </div>
        </div>
      </div>
    </div>
  );
};
