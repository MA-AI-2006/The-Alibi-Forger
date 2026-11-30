import React, { useState } from 'react';
import {
  Check,
  FolderKanban,
  Gavel,
  HelpCircle,
  Pause,
  Play,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AudioSettings } from '../types/game';

interface TopBarProps {
  caseTitleLine: string;
  chapter: string;
  discoveredCount: number;
  totalEvidence: number;
  contradictionsCount: number;
  totalContradictions?: number;
  audioSettings: AudioSettings;
  lastSavedAt: string;
  canAccuse: boolean;
  hasOutcome: boolean;
  onUpdateAudio: (next: AudioSettings) => void;
  onToggleAudioPlay: () => void;
  onOpenHelp: () => void;
  onOpenCaseFiles: () => void;
  onOpenSettings: () => void;
  onOpenAccusation: () => void;
  onReturnToTitle: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  caseTitleLine,
  chapter,
  discoveredCount,
  totalEvidence,
  contradictionsCount,
  totalContradictions = 5,
  audioSettings,
  lastSavedAt,
  canAccuse,
  hasOutcome,
  onUpdateAudio,
  onToggleAudioPlay,
  onOpenHelp,
  onOpenCaseFiles,
  onOpenSettings,
  onOpenAccusation,
  onReturnToTitle,
}) => {
  const [showAudioPopover, setShowAudioPopover] = useState(false);

  const savedLabel = React.useMemo(() => {
    try {
      const d = new Date(lastSavedAt);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Saved';
    }
  }, [lastSavedAt]);

  return (
    <header className="relative z-30 bg-[#FAF6ED] border-b border-[#302622]/15 px-4 md:px-7 py-3 flex items-center justify-between gap-4">
      {/* Zone 1: Case Brand Mark */}
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={onReturnToTitle}
          className="font-serif text-sm md:text-base font-semibold tracking-wide text-[#302622] hover:text-[#713B46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {caseTitleLine}
        </button>
      </div>

      {/* Zone 2: Quiet Typographic Investigation Progress (desktop) */}
      <div className="hidden xl:flex items-center gap-3 text-xs text-[#45413D] whitespace-nowrap shrink-0 tabular-nums">
        <span className="font-medium text-[#302622]">{chapter}</span>
        <span aria-hidden="true">·</span>
        <span>
          Evidence {discoveredCount}/{totalEvidence}
        </span>
        <span aria-hidden="true">·</span>
        <span className={contradictionsCount > 0 ? 'text-[#713B46] font-medium' : ''}>
          Contradictions {contradictionsCount}/{totalContradictions}
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1 text-[#45413D]/80">
          <Check className="w-3 h-3 text-[#713B46]" />
          Saved {savedLabel}
        </span>
      </div>

      {/* Zone 3: Library, Help, Audio, Settings & Accusation Action */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenCaseFiles}
          title="Case Files Archive"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 border border-[#302622]/15 bg-[#F3EBDD]/70 text-xs font-medium text-[#302622] hover:bg-[#302622]/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FolderKanban className="w-3.5 h-3.5 text-[#713B46]" />
          <span>Cases</span>
        </button>

        <button
          type="button"
          onClick={onOpenHelp}
          title="How to Play & Handbook"
          className="inline-flex items-center gap-1.5 px-2.5 py-2 border border-[#302622]/15 bg-[#F3EBDD]/70 text-xs font-medium text-[#302622] hover:bg-[#302622]/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#713B46]" />
          <span className="hidden md:inline">Help</span>
        </button>

        {/* Audio Controls */}
        <div className="relative flex items-center border border-[#302622]/15 bg-[#F3EBDD]/70">
          <button
            type="button"
            onClick={onToggleAudioPlay}
            aria-label={audioSettings.isPlaying ? 'Pause music' : 'Play music'}
            className="px-2.5 py-2 text-[#302622] hover:bg-[#302622]/5 transition-colors cursor-pointer"
          >
            {audioSettings.isPlaying && !audioSettings.isMuted ? (
              <Pause className="w-3.5 h-3.5 text-[#713B46]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#302622]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setShowAudioPopover((prev) => !prev)}
            aria-label="Audio mixer"
            className="px-2.5 py-2 border-l border-[#302622]/15 text-[#302622] hover:bg-[#302622]/5 transition-colors cursor-pointer"
          >
            {audioSettings.isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-[#713B46]" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#302622]" />
            )}
          </button>

          {showAudioPopover && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-[#FAF6ED] border border-[#302622]/20 p-4 paper-shadow z-50">
              <div className="flex items-center justify-between text-xs font-medium text-[#302622] mb-3">
                <span>Atmosphere & Score</span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({ ...audioSettings, isMuted: !audioSettings.isMuted })
                  }
                  className="text-[#713B46] underline cursor-pointer"
                >
                  {audioSettings.isMuted ? 'Unmute' : 'Mute'}
                </button>
              </div>
              <label className="block text-[11px] text-[#45413D] mb-1">
                Volume ({Math.round(audioSettings.volume * 100)}%)
              </label>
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
              <div className="mt-3 pt-3 border-t border-[#302622]/10 flex items-center justify-between text-xs">
                <span className="text-[#45413D]">Tactile Sound Effects</span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateAudio({
                      ...audioSettings,
                      sfxEnabled: !audioSettings.sfxEnabled,
                    })
                  }
                  className="px-2 py-1 border border-[#302622]/20 text-[11px] font-medium text-[#302622] hover:bg-[#F3EBDD] cursor-pointer"
                >
                  {audioSettings.sfxEnabled ? 'On' : 'Off'}
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Case settings"
          className="p-2 border border-[#302622]/15 bg-[#F3EBDD]/70 text-[#302622] hover:bg-[#302622]/5 transition-colors cursor-pointer"
        >
          <Settings className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenAccusation}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            canAccuse || hasOutcome
              ? 'bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED]'
              : 'bg-[#302622]/10 hover:bg-[#302622]/20 text-[#302622]'
          }`}
        >
          <Gavel className="w-3.5 h-3.5" />
          <span>{hasOutcome ? 'View Verdict' : 'Make Accusation'}</span>
        </button>
      </div>
    </header>
  );
};
