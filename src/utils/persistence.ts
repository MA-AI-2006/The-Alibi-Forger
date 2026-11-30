import {
  AudioSettings,
  CaseOutcome,
  GameState,
  InvestigatorProfile,
  PlayerMetaState,
  TutorialState,
} from '../types/game';
import { PLAYABLE_CASES } from '../data/caseRegistry';

const LEGACY_CASE001_KEY = 'alibi_forger_case001_state_v1';
const AUDIO_SETTINGS_KEY = 'alibi_forger_audio_settings_v1';
const INVESTIGATOR_KEY = 'alibi_forger_investigator_v1';

export function getPlayerStorageKey(profile: InvestigatorProfile | null): string {
  if (profile?.uid) return `fb_${profile.uid}`;
  if (!profile?.email) return 'guest';
  return profile.email.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
}

function getCaseKey(playerKey: string, caseId: string): string {
  return `alibi_forger_case_${playerKey}_${caseId}_v2`;
}

function getMetaKey(playerKey: string): string {
  return `alibi_forger_meta_${playerKey}_v2`;
}

export function createDefaultTutorialState(): TutorialState {
  return {
    status: 'not_started',
    currentStepIndex: 0,
    promptDismissed: false,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function loadPlayerMeta(playerKey: string): PlayerMetaState {
  try {
    const raw = localStorage.getItem(getMetaKey(playerKey));
    if (raw) {
      const parsed = JSON.parse(raw) as PlayerMetaState;
      return {
        playerKey,
        activeCaseId: parsed.activeCaseId || 'case_001',
        tutorialByCase: parsed.tutorialByCase || {},
        completedCases: parsed.completedCases || {},
        unlockedAchievementIds: Array.isArray(parsed.unlockedAchievementIds)
          ? parsed.unlockedAchievementIds
          : [],
        seenHints: Array.isArray(parsed.seenHints) ? parsed.seenHints : [],
      };
    }
  } catch {
    // Ignore parse error
  }
  return {
    playerKey,
    activeCaseId: 'case_001',
    tutorialByCase: {},
    completedCases: {},
    unlockedAchievementIds: [],
    seenHints: [],
  };
}

export function savePlayerMeta(meta: PlayerMetaState): PlayerMetaState {
  try {
    localStorage.setItem(getMetaKey(meta.playerKey), JSON.stringify(meta));
  } catch {
    // Ignore storage quota errors
  }
  return meta;
}

export function loadCaseState(playerKey: string, caseId: string): GameState | null {
  try {
    const raw = localStorage.getItem(getCaseKey(playerKey, caseId));
    if (raw) {
      const parsed = JSON.parse(raw) as GameState;
      if (parsed && typeof parsed === 'object' && parsed.suspects && parsed.evidence) {
        return { ...parsed, caseId: parsed.caseId || caseId };
      }
    }

    // Seamless migration from v1 Case 001 save if present for guest/first load
    if (caseId === 'case_001' && playerKey === 'guest') {
      const legacyRaw = localStorage.getItem(LEGACY_CASE001_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw) as GameState;
        if (legacy && typeof legacy === 'object' && legacy.suspects && legacy.evidence) {
          return { ...legacy, caseId: 'case_001' };
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCaseState(playerKey: string, state: GameState): GameState {
  const stamped: GameState = {
    ...state,
    caseId: state.caseId || 'case_001',
    lastSavedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(getCaseKey(playerKey, stamped.caseId), JSON.stringify(stamped));
  } catch {
    // Ignore storage quota errors
  }
  return stamped;
}

export function resetCaseState(playerKey: string, caseId: string): GameState {
  try {
    localStorage.removeItem(getCaseKey(playerKey, caseId));
    if (caseId === 'case_001' && playerKey === 'guest') {
      localStorage.removeItem(LEGACY_CASE001_KEY);
    }
  } catch {
    // Ignore
  }
  const caseDef = PLAYABLE_CASES[caseId] || PLAYABLE_CASES.case_001;
  return caseDef.createInitialState();
}

export function recordCompletedCase(
  meta: PlayerMetaState,
  caseId: string,
  outcome: CaseOutcome
): PlayerMetaState {
  const existing = meta.completedCases[caseId];
  const endings = new Set(existing?.endingsUnlocked || []);
  endings.add(outcome.ending);

  const bestScore = existing ? Math.max(existing.bestScore, outcome.score) : outcome.score;
  const bestRating =
    existing && existing.bestScore > outcome.score ? existing.bestRating : outcome.rating;

  const updated: PlayerMetaState = {
    ...meta,
    completedCases: {
      ...meta.completedCases,
      [caseId]: {
        caseId,
        bestScore,
        bestRating,
        endingsUnlocked: Array.from(endings),
        completionsCount: (existing?.completionsCount || 0) + 1,
        lastOutcome: outcome,
        lastCompletedAt: outcome.completedAt,
      },
    },
  };
  return savePlayerMeta(updated);
}

export function loadAudioSettings(): AudioSettings {
  try {
    const raw = localStorage.getItem(AUDIO_SETTINGS_KEY);
    if (!raw) {
      return { isPlaying: false, isMuted: false, volume: 0.45, sfxEnabled: true };
    }
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    return {
      isPlaying: false,
      isMuted: Boolean(parsed.isMuted),
      volume: typeof parsed.volume === 'number' ? parsed.volume : 0.45,
      sfxEnabled: parsed.sfxEnabled !== undefined ? Boolean(parsed.sfxEnabled) : true,
    };
  } catch {
    return { isPlaying: false, isMuted: false, volume: 0.45, sfxEnabled: true };
  }
}

export function saveAudioSettings(settings: AudioSettings): void {
  try {
    localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}

export function loadInvestigatorProfile(): InvestigatorProfile | null {
  try {
    const raw = localStorage.getItem(INVESTIGATOR_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as InvestigatorProfile;
  } catch {
    return null;
  }
}

export function saveInvestigatorProfile(profile: InvestigatorProfile | null): void {
  try {
    if (!profile) {
      localStorage.removeItem(INVESTIGATOR_KEY);
    } else {
      localStorage.setItem(INVESTIGATOR_KEY, JSON.stringify(profile));
    }
  } catch {
    // Ignore
  }
}
