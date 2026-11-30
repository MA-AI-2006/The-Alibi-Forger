import { AudioSettings, GameState, InvestigatorProfile } from '../types/game';
import { createInitialGameState } from '../data/mysteryData';

const GAME_STATE_KEY = 'alibi_forger_case001_state_v1';
const AUDIO_SETTINGS_KEY = 'alibi_forger_audio_settings_v1';
const INVESTIGATOR_KEY = 'alibi_forger_investigator_v1';

export function loadSavedGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(GAME_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || typeof parsed !== 'object' || !parsed.suspects || !parsed.evidence) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveGameState(state: GameState): GameState {
  const stamped: GameState = {
    ...state,
    lastSavedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(stamped));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return stamped;
}

export function clearSavedGameState(): GameState {
  try {
    localStorage.removeItem(GAME_STATE_KEY);
  } catch {
    // Ignore
  }
  return createInitialGameState();
}

export function loadAudioSettings(): AudioSettings {
  try {
    const raw = localStorage.getItem(AUDIO_SETTINGS_KEY);
    if (!raw) {
      return { isPlaying: false, isMuted: false, volume: 0.45, sfxEnabled: true };
    }
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    return {
      isPlaying: false, // Never autoplay before user gesture on fresh page load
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
