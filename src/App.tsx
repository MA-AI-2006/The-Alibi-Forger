import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS, CASE_LIBRARY, PLAYABLE_CASES } from './data/caseRegistry';
import {
  AudioSettings,
  CaseOutcome,
  EvidenceItem,
  ForgedEvidence,
  GameState,
  InvestigatorProfile,
  JournalTab,
  NavSection,
  PlayerMetaState,
  SuspectId,
  TutorialState,
} from './types/game';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import {
  createDefaultTutorialState,
  getPlayerStorageKey,
  loadAudioSettings,
  loadCaseState,
  loadInvestigatorProfile,
  loadPlayerMeta,
  recordCompletedCase,
  resetCaseState,
  saveAudioSettings,
  saveCaseState,
  saveInvestigatorProfile,
  savePlayerMeta,
} from './utils/persistence';
import {
  loadAllCloudCaseStates,
  loadCloudPlayerMeta,
  saveCloudCaseState,
  saveCloudPlayerMeta,
  saveCloudUserProfile,
} from './utils/cloudPersistence';
import { MusicMood, soundEngine } from './audio/soundEngine';
import { OpeningScreen } from './components/OpeningScreen';
import { AuthScreen } from './components/AuthScreen';
import { TopBar } from './components/TopBar';
import { FolderNav } from './components/FolderNav';
import { CaseFileView } from './components/CaseFileView';
import { EvidenceBoardView } from './components/EvidenceBoardView';
import { SuspectsView } from './components/SuspectsView';
import { InterrogationView } from './components/InterrogationView';
import { ForgeryDeskView } from './components/ForgeryDeskView';
import { TimelineView } from './components/TimelineView';
import { JournalView } from './components/JournalView';
import { AccusationModal } from './components/AccusationModal';
import { CreditsModal, SettingsModal } from './components/SettingsModal';
import { HelpGuideModal } from './components/HelpGuideModal';
import { CaseLibraryModal } from './components/CaseLibraryModal';
import { AchievementsModal } from './components/AchievementsModal';
import { LocationsView } from './components/LocationsView';
import { DocumentAuthView } from './components/DocumentAuthView';
import {
  ContextualHintBanner,
  TUTORIAL_STEPS,
  TutorialOverlay,
} from './components/TutorialOverlay';

const CONTEXTUAL_HINTS: Record<NavSection, { title: string; message: string } | null> = {
  case_file: null,
  locations: {
    title: 'Scene Exploration',
    message:
      'Inspect every room and point of interest closely. Physical traces here frequently unlock sealed exhibits for your Evidence Board.',
  },
  document_lab: {
    title: 'Document Authentication Lab',
    message:
      'Test both disputed wills side-by-side across all seven physical criteria—ink, paper, watermarks, wax seals, engraving, dates, and signatures.',
  },
  evidence_board: {
    title: 'Evidence Board',
    message:
      'Click any exhibit to inspect details or pull hidden clues. Use "Connect with Red String" to test two exhibits for contradictions.',
  },
  suspects: {
    title: 'Suspect Dossiers',
    message:
      'Compare each suspect’s claimed alibi against what you uncovered—then launch an interrogation directly from their dossier.',
  },
  interrogation: {
    title: 'AI Interrogation',
    message:
      'Ask open questions in your own words. Watch the Stress meter and use "Attach Evidence" or "Bluff Forgery" to break rehearsed alibis.',
  },
  forgery_desk: {
    title: 'Forgery Desk',
    message:
      'Alter timestamps, records, or audio clips to rattle suspects during questioning. Higher edits carry higher Detection Risk.',
  },
  timeline: {
    title: 'Case Timeline',
    message:
      'Filter by suspect to spot where their claimed schedule collides with forensic timestamps.',
  },
  journal: {
    title: 'Detective Journal',
    message:
      'Your contradictions and uncovered exhibits are archived here automatically alongside your custom working theories.',
  },
};

export default function App() {
  const [investigator, setInvestigator] = useState<InvestigatorProfile | null>(() =>
    loadInvestigatorProfile()
  );
  const playerKey = useMemo(() => getPlayerStorageKey(investigator), [investigator]);

  const [meta, setMeta] = useState<PlayerMetaState>(() => loadPlayerMeta(playerKey));
  const activeCaseId = meta.activeCaseId || 'case_001';
  const activeCaseEngine = PLAYABLE_CASES[activeCaseId] || PLAYABLE_CASES.case_001;

  const [savedExists, setSavedExists] = useState<boolean>(() =>
    Boolean(loadCaseState(playerKey, activeCaseId))
  );
  const [gameState, setGameState] = useState<GameState>(() => {
    const existing = loadCaseState(playerKey, activeCaseId);
    return existing ? { ...existing, hasStarted: false } : activeCaseEngine.createInitialState();
  });

  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => loadAudioSettings());
  const [inspectedAnyEvidence, setInspectedAnyEvidence] = useState(false);

  const [showAuthScreen, setShowAuthScreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showAccusation, setShowAccusation] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showCaseLibrary, setShowCaseLibrary] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [achievementToast, setAchievementToast] = useState<string | null>(null);

  const [interrogationLoading, setInterrogationLoading] = useState(false);
  const [interrogationError, setInterrogationError] = useState<string | null>(null);
  const lastQuestionRef = useRef<{
    suspectId: SuspectId;
    question: string;
    attachment?:
      | { kind: 'authentic'; item: EvidenceItem }
      | { kind: 'forged'; item: ForgedEvidence };
  } | null>(null);

  const syncCloudCase = (profile: InvestigatorProfile | null, state: GameState) => {
    if (profile?.mode !== 'firebase' || !profile.uid) return;
    void saveCloudCaseState(profile.uid, state).catch(() => {});
  };

  const syncCloudMeta = (profile: InvestigatorProfile | null, nextMeta: PlayerMetaState) => {
    if (profile?.mode !== 'firebase' || !profile.uid) return;
    void saveCloudPlayerMeta(profile.uid, nextMeta).catch(() => {});
  };

  // Reload per-player meta & case state when investigator profile switches
  const switchPlayerStorage = (nextProfile: InvestigatorProfile | null) => {
    const nextKey = getPlayerStorageKey(nextProfile);
    const nextMeta = loadPlayerMeta(nextKey);
    const caseId = nextMeta.activeCaseId || 'case_001';
    const existing = loadCaseState(nextKey, caseId);
    const engine = PLAYABLE_CASES[caseId] || PLAYABLE_CASES.case_001;
    setMeta(nextMeta);
    setSavedExists(Boolean(existing));
    setGameState(existing ? { ...existing, hasStarted: false } : engine.createInitialState());
    setInspectedAnyEvidence(false);
  };

  const hydrateFirebaseAccount = async (profile: InvestigatorProfile) => {
    if (profile.mode !== 'firebase' || !profile.uid) return;
    const uid = profile.uid;
    const fbKey = getPlayerStorageKey(profile);
    try {
      await saveCloudUserProfile(profile);
      const [cloudMeta, cloudCases] = await Promise.all([
        loadCloudPlayerMeta(uid),
        loadAllCloudCaseStates(uid),
      ]);

      Object.values(cloudCases).forEach((cs) => {
        saveCaseState(fbKey, cs);
      });

      const resolvedMeta = cloudMeta
        ? savePlayerMeta({ ...cloudMeta, playerKey: fbKey })
        : loadPlayerMeta(fbKey);

      if (!cloudMeta) {
        void saveCloudPlayerMeta(uid, resolvedMeta).catch(() => {});
      }

      const targetCaseId = resolvedMeta.activeCaseId || 'case_001';
      const cloudActiveCase = cloudCases[targetCaseId] || loadCaseState(fbKey, targetCaseId);
      const engine = PLAYABLE_CASES[targetCaseId] || PLAYABLE_CASES.case_001;

      setMeta(resolvedMeta);
      setSavedExists(Boolean(cloudActiveCase));
      setGameState((prev) =>
        cloudActiveCase
          ? { ...cloudActiveCase, hasStarted: prev.hasStarted }
          : { ...engine.createInitialState(), hasStarted: prev.hasStarted }
      );
    } catch {
      // Fallback gracefully to local storage cache if cloud read is restricted
    }
  };

  // Keep Firebase Auth state synchronized across reloads
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) return;
      const fbProfile: InvestigatorProfile = {
        uid: firebaseUser.uid,
        name:
          firebaseUser.displayName ||
          firebaseUser.email?.split('@')[0] ||
          'Investigator',
        email: firebaseUser.email || '',
        mode: 'firebase',
        signedInAt: new Date().toISOString(),
      };
      setInvestigator(fbProfile);
      saveInvestigatorProfile(fbProfile);
      void hydrateFirebaseAccount(fbProfile);
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeTutorial: TutorialState =
    meta.tutorialByCase[activeCaseId] || createDefaultTutorialState();

  const updateMeta = (updater: (prev: PlayerMetaState) => PlayerMetaState) => {
    setMeta((prev) => {
      const saved = savePlayerMeta(updater(prev));
      syncCloudMeta(investigator, saved);
      return saved;
    });
  };

  const updateTutorial = (updater: (prev: TutorialState) => TutorialState) => {
    updateMeta((prev) => {
      const current = prev.tutorialByCase[activeCaseId] || createDefaultTutorialState();
      return {
        ...prev,
        tutorialByCase: {
          ...prev.tutorialByCase,
          [activeCaseId]: {
            ...updater(current),
            lastUpdatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const unlockAchievements = (idsToGrant: string[]) => {
    const freshIds = idsToGrant.filter((id) => !meta.unlockedAchievementIds.includes(id));
    if (freshIds.length === 0) return;
    const firstDef = ACHIEVEMENTS.find((a) => a.id === freshIds[0]);
    if (firstDef) {
      setAchievementToast(firstDef.title);
      window.setTimeout(() => setAchievementToast(null), 4200);
    }
    updateMeta((prev) => ({
      ...prev,
      unlockedAchievementIds: Array.from(
        new Set([...prev.unlockedAchievementIds, ...freshIds])
      ),
    }));
  };

  // Sync audio mood with active workspace
  useEffect(() => {
    let mood: MusicMood = 'menu';
    if (showAccusation) {
      mood = 'accusation';
    } else if (gameState.hasStarted) {
      if (gameState.activeSection === 'interrogation') mood = 'interrogation';
      else if (gameState.activeSection === 'forgery_desk') mood = 'forgery';
      else mood = 'desk';
    }
    const activeStress = gameState.suspects[gameState.activeSuspectId]?.stress ?? 20;
    soundEngine.setMood(mood, activeStress);
  }, [
    gameState.hasStarted,
    gameState.activeSection,
    gameState.activeSuspectId,
    gameState.suspects,
    showAccusation,
  ]);

  useEffect(() => {
    soundEngine.setSettings(audioSettings);
    saveAudioSettings(audioSettings);
  }, [audioSettings]);

  const commitState = (updater: (prev: GameState) => GameState) => {
    setGameState((prev) => {
      const next = updater(prev);
      const saved = saveCaseState(playerKey, next);
      setSavedExists(true);
      syncCloudCase(investigator, saved);
      return saved;
    });
  };

  // Evaluate achievements whenever key milestones change
  useEffect(() => {
    if (!gameState.hasStarted) return;
    const caseEngine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
    const toUnlock: string[] = [];
    if (gameState.connections.length >= 1) toUnlock.push('ach_first_thread');
    if (gameState.discoveredContradictionIds.length >= caseEngine.contradictions.length)
      toUnlock.push('ach_all_contradictions');
    if (gameState.evidence.every((e) => e.discovered)) toUnlock.push('ach_full_dossier');
    const hasReceiptForgery = gameState.forgedEvidence.some((f) => f.kind === 'receipt');
    const hasAudioForgery = gameState.forgedEvidence.some((f) => f.kind === 'audio');
    if ((hasReceiptForgery && hasAudioForgery) || gameState.forgedEvidence.length >= 2)
      toUnlock.push('ach_master_forger');
    if (gameState.forgedEvidence.some((f) => f.timesPresented > 0))
      toUnlock.push('ach_bluff_presented');
    if (
      gameState.caseId === 'case_004' &&
      (gameState.authenticatedDimensions?.length || 0) >= 7
    ) {
      toUnlock.push('ach_doc_authenticator');
    }

    if (toUnlock.length > 0) {
      unlockAchievements(toUnlock);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    gameState.caseId,
    gameState.connections.length,
    gameState.discoveredContradictionIds.length,
    gameState.evidence,
    gameState.forgedEvidence,
    gameState.authenticatedDimensions,
    gameState.hasStarted,
  ]);

  const handleBeginNewCase = (caseId = activeCaseId, forceTutorial = false) => {
    lastQuestionRef.current = null;
    setInterrogationError(null);
    const fresh = resetCaseState(playerKey, caseId);
    const started: GameState = { ...fresh, caseId, hasStarted: true };
    const saved = saveCaseState(playerKey, started);
    setGameState(saved);
    setSavedExists(true);
    setInspectedAnyEvidence(false);
    syncCloudCase(investigator, saved);
    updateMeta((prev) => ({
      ...prev,
      activeCaseId: caseId,
      tutorialByCase: forceTutorial
        ? {
            ...prev.tutorialByCase,
            [caseId]: {
              status: 'in_progress',
              currentStepIndex: 0,
              promptDismissed: true,
              lastUpdatedAt: new Date().toISOString(),
            },
          }
        : prev.tutorialByCase,
    }));
    soundEngine.startAfterGesture();
    setAudioSettings((prev) => ({ ...prev, isPlaying: true }));
    soundEngine.playSfx('paper');
  };

  const handleContinueCase = (caseId = activeCaseId) => {
    lastQuestionRef.current = null;
    setInterrogationError(null);
    const existing = loadCaseState(playerKey, caseId);
    const engine = PLAYABLE_CASES[caseId] || PLAYABLE_CASES.case_001;
    updateMeta((prev) => ({ ...prev, activeCaseId: caseId }));
    if (existing) {
      setGameState({ ...existing, hasStarted: true });
      setSavedExists(true);
    } else {
      const started = { ...engine.createInitialState(), hasStarted: true };
      const saved = saveCaseState(playerKey, started);
      setGameState(saved);
      setSavedExists(true);
      syncCloudCase(investigator, saved);
    }
    soundEngine.startAfterGesture();
    setAudioSettings((prev) => ({ ...prev, isPlaying: true }));
    soundEngine.playSfx('paper');
  };

  const handleToggleAudioPlay = () => {
    if (!audioSettings.isPlaying) {
      soundEngine.startAfterGesture();
      setAudioSettings((prev) => ({ ...prev, isPlaying: true, isMuted: false }));
    } else {
      setAudioSettings((prev) => ({ ...prev, isPlaying: false }));
    }
  };

  const handleNavigate = (section: NavSection) => {
    soundEngine.playSfx('paper');
    commitState((prev) => ({ ...prev, activeSection: section }));
  };

  const handleUnlockEvidence = (evidenceId: string) => {
    const target = gameState.evidence.find((e) => e.id === evidenceId);
    if (!target || target.discovered) return;
    soundEngine.playSfx('discovery');
    commitState((prev) => ({
      ...prev,
      evidence: prev.evidence.map((e) =>
        e.id === evidenceId ? { ...e, discovered: true } : e
      ),
      journalEntries: [
        {
          id: `j_ev_${Date.now()}`,
          tab: 'important_clues',
          title: `Exhibit Uncovered: ${target.title}`,
          body: target.detailText,
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isAutoLogged: true,
        },
        ...prev.journalEntries,
      ],
    }));
  };

  const handleInspectHotspot = (hotspotId: string, unlocksEvidenceId?: string) => {
    const targetEv = unlocksEvidenceId
      ? gameState.evidence.find((e) => e.id === unlocksEvidenceId && !e.discovered)
      : undefined;
    soundEngine.playSfx(targetEv ? 'discovery' : 'paper');
    commitState((prev) => {
      const nextInspected = Array.from(
        new Set([...(prev.inspectedHotspotIds || []), hotspotId])
      );
      const unlockedItem = unlocksEvidenceId
        ? prev.evidence.find((e) => e.id === unlocksEvidenceId && !e.discovered)
        : undefined;

      return {
        ...prev,
        inspectedHotspotIds: nextInspected,
        evidence: unlockedItem
          ? prev.evidence.map((e) =>
              e.id === unlockedItem.id ? { ...e, discovered: true } : e
            )
          : prev.evidence,
        journalEntries: unlockedItem
          ? [
              {
                id: `j_loc_${Date.now()}`,
                tab: 'important_clues',
                title: `Scene Recovery: ${unlockedItem.title}`,
                body: unlockedItem.detailText,
                createdAt: new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                isAutoLogged: true,
              },
              ...prev.journalEntries,
            ]
          : prev.journalEntries,
      };
    });
  };

  const handleAuthenticateDimension = (dimensionId: string, unlocksEvidenceId?: string) => {
    const targetEv = unlocksEvidenceId
      ? gameState.evidence.find((e) => e.id === unlocksEvidenceId && !e.discovered)
      : undefined;
    soundEngine.playSfx(targetEv ? 'discovery' : 'click');
    commitState((prev) => {
      const nextAuth = Array.from(
        new Set([...(prev.authenticatedDimensions || []), dimensionId])
      );
      const unlockedItem = unlocksEvidenceId
        ? prev.evidence.find((e) => e.id === unlocksEvidenceId && !e.discovered)
        : undefined;

      return {
        ...prev,
        authenticatedDimensions: nextAuth,
        evidence: unlockedItem
          ? prev.evidence.map((e) =>
              e.id === unlockedItem.id ? { ...e, discovered: true } : e
            )
          : prev.evidence,
        journalEntries: unlockedItem
          ? [
              {
                id: `j_lab_${Date.now()}`,
                tab: 'important_clues',
                title: `Document Lab Finding: ${unlockedItem.title}`,
                body: unlockedItem.detailText,
                createdAt: new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                isAutoLogged: true,
              },
              ...prev.journalEntries,
            ]
          : prev.journalEntries,
      };
    });
  };

  const handleConnectEvidence = (fromId: string, toId: string) => {
    const alreadyConnected = gameState.connections.some(
      (c) =>
        (c.fromId === fromId && c.toId === toId) ||
        (c.fromId === toId && c.toId === fromId)
    );
    if (alreadyConnected) return null;

    const matchedContradiction = activeCaseEngine.contradictions.find(
      (c) =>
        (c.pair[0] === fromId && c.pair[1] === toId) ||
        (c.pair[1] === fromId && c.pair[0] === toId)
    );

    soundEngine.playSfx(matchedContradiction ? 'discovery' : 'string');

    commitState((prev) => {
      const nextContradictions =
        matchedContradiction &&
        !prev.discoveredContradictionIds.includes(matchedContradiction.id)
          ? [...prev.discoveredContradictionIds, matchedContradiction.id]
          : prev.discoveredContradictionIds;

      const nextChapter =
        nextContradictions.length >= 3
          ? 'Chapter III · Closing the Net'
          : nextContradictions.length >= 1
            ? 'Chapter II · Fractured Alibis'
            : prev.currentChapter;

      const nextSuspects = { ...prev.suspects };
      if (matchedContradiction) {
        const s = nextSuspects[matchedContradiction.suspectId];
        if (!s.contradictionsExposed.includes(matchedContradiction.id)) {
          nextSuspects[matchedContradiction.suspectId] = {
            ...s,
            contradictionsExposed: [...s.contradictionsExposed, matchedContradiction.id],
            stress: Math.min(100, s.stress + 10),
          };
        }
      }

      const nextJournal =
        matchedContradiction &&
        !prev.discoveredContradictionIds.includes(matchedContradiction.id)
          ? [
              {
                id: `j_con_${Date.now()}`,
                tab: 'contradictions' as JournalTab,
                title: matchedContradiction.title,
                body: matchedContradiction.journalEntry,
                createdAt: new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                isAutoLogged: true,
              },
              ...prev.journalEntries,
            ]
          : prev.journalEntries;

      return {
        ...prev,
        currentChapter: nextChapter,
        discoveredContradictionIds: nextContradictions,
        suspects: nextSuspects,
        journalEntries: nextJournal,
        connections: [
          ...prev.connections,
          {
            id: `conn_${Date.now()}`,
            fromId,
            toId,
            contradictionId: matchedContradiction?.id,
            createdAt: new Date().toISOString(),
          },
        ],
      };
    });

    if (matchedContradiction) {
      return {
        contradictionTitle: matchedContradiction.title,
        contradictionSummary: matchedContradiction.summary,
      };
    }
    return null;
  };

  const handleSendQuestion = async (
    suspectId: SuspectId,
    question: string,
    attachment?:
      | { kind: 'authentic'; item: EvidenceItem }
      | { kind: 'forged'; item: ForgedEvidence }
  ) => {
    lastQuestionRef.current = { suspectId, question, attachment };
    setInterrogationError(null);
    setInterrogationLoading(true);
    soundEngine.playSfx('click');

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const suspectBefore = gameState.suspects[suspectId];

    const detectiveMsgId = `msg_d_${Date.now()}`;
    commitState((prev) => ({
      ...prev,
      suspects: {
        ...prev.suspects,
        [suspectId]: {
          ...prev.suspects[suspectId],
          messages: [
            ...prev.suspects[suspectId].messages,
            {
              id: detectiveMsgId,
              role: 'detective',
              text: question,
              timestamp,
              attachedEvidenceTitle: attachment?.item.title,
              isForgedAttachment: attachment?.kind === 'forged',
            },
          ],
        },
      },
      forgedEvidence:
        attachment?.kind === 'forged'
          ? prev.forgedEvidence.map((f) =>
              f.id === attachment.item.id
                ? { ...f, timesPresented: f.timesPresented + 1 }
                : f
            )
          : prev.forgedEvidence,
    }));

    try {
      const discoveredSummaries = gameState.evidence
        .filter((e) => e.discovered)
        .map((e) => `${e.code} ${e.title}: ${e.summary}`);

      const res = await fetch('/api/interrogate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: gameState.caseId,
          suspectId,
          playerMessage: question,
          stress: suspectBefore.stress,
          trust: suspectBefore.trust,
          conversationSummary: suspectBefore.conversationSummary,
          recentMessages: suspectBefore.messages.slice(-10),
          discoveredEvidenceSummaries: discoveredSummaries,
          discoveredContradictions: gameState.discoveredContradictionIds,
          attachedEvidence: attachment
            ? attachment.kind === 'forged'
              ? {
                  isForged: true,
                  title: attachment.item.title,
                  kind: attachment.item.kind,
                  forgedSummary: attachment.item.forgedSummary,
                  originalSummary: attachment.item.originalSummary,
                  forgeryConfidence: attachment.item.forgeryConfidence,
                  detectionRisk: attachment.item.detectionRisk,
                }
              : {
                  isForged: false,
                  title: attachment.item.title,
                  code: attachment.item.code,
                  authenticText: attachment.item.authenticText,
                }
            : null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Interrogation request failed.');
      }

      const replyTimestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });

      const unlockedId =
        typeof data.newlyUnlockedEvidenceId === 'string' &&
        data.newlyUnlockedEvidenceId.trim()
          ? data.newlyUnlockedEvidenceId.trim()
          : '';

      const unlockedItem = unlockedId
        ? gameState.evidence.find((e) => e.id === unlockedId && !e.discovered)
        : undefined;

      if (unlockedItem || data.contradictionTriggered) {
        soundEngine.playSfx('discovery');
      } else {
        soundEngine.playSfx('paper');
      }

      commitState((prev) => {
        const s = prev.suspects[suspectId];
        const nextStress = Math.max(0, Math.min(100, s.stress + Number(data.stressDelta || 0)));
        const nextTrust = Math.max(0, Math.min(100, s.trust + Number(data.trustDelta || 0)));

        const extraMessages = [];
        if (data.forgerySpotted) {
          extraMessages.push({
            id: `msg_sys_frg_${Date.now()}`,
            role: 'system' as const,
            text: `${s.name} spotted inconsistencies in your forged exhibit. Trust decreased.`,
            timestamp: replyTimestamp,
          });
        }
        if (unlockedItem) {
          extraMessages.push({
            id: `msg_sys_ev_${Date.now() + 1}`,
            role: 'system' as const,
            text: `New Exhibit Unlocked: ${unlockedItem.title} (${unlockedItem.code}) added to your Evidence Board.`,
            timestamp: replyTimestamp,
          });
        }

        const nextEvidence = unlockedItem
          ? prev.evidence.map((e) =>
              e.id === unlockedItem.id ? { ...e, discovered: true } : e
            )
          : prev.evidence;

        const nextJournal = unlockedItem
          ? [
              {
                id: `j_unlock_${Date.now()}`,
                tab: 'important_clues' as JournalTab,
                title: `Uncovered During Interrogation: ${unlockedItem.title}`,
                body: `${s.name} let slip a lead pointing to ${unlockedItem.title}: ${unlockedItem.detailText}`,
                createdAt: replyTimestamp,
                isAutoLogged: true,
              },
              ...prev.journalEntries,
            ]
          : prev.journalEntries;

        return {
          ...prev,
          evidence: nextEvidence,
          journalEntries: nextJournal,
          suspects: {
            ...prev.suspects,
            [suspectId]: {
              ...s,
              stress: nextStress,
              trust: nextTrust,
              emotionalState: String(data.emotionalState || s.emotionalState),
              conversationSummary: String(data.updatedSummary || s.conversationSummary),
              messages: [
                ...s.messages,
                {
                  id: `msg_s_${Date.now()}`,
                  role: 'suspect',
                  text: String(data.reply),
                  timestamp: replyTimestamp,
                  stressAfter: nextStress,
                  emotionalState: String(data.emotionalState || s.emotionalState),
                },
                ...extraMessages,
              ],
            },
          },
        };
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the suspect interrogation engine.';
      setInterrogationError(msg);
    } finally {
      setInterrogationLoading(false);
    }
  };

  const handleRetryLastQuestion = () => {
    if (!lastQuestionRef.current) return;
    const { suspectId, question, attachment } = lastQuestionRef.current;
    handleSendQuestion(suspectId, question, attachment);
  };

  const handleSubmitOutcome = (outcome: CaseOutcome) => {
    soundEngine.playSfx('discovery');
    commitState((prev) => ({ ...prev, outcome }));

    const nextMeta = recordCompletedCase(meta, activeCaseId, outcome);
    setMeta(nextMeta);
    syncCloudMeta(investigator, nextMeta);

    const outcomeAchievements: string[] = [];
    if (outcome.ending === 'perfect_investigation') {
      if (activeCaseId === 'case_001') outcomeAchievements.push('ach_perfect_case001');
      if (activeCaseId === 'case_002') outcomeAchievements.push('ach_perfect_case002');
      if (activeCaseId === 'case_003') outcomeAchievements.push('ach_perfect_case003');
      if (activeCaseId === 'case_004') outcomeAchievements.push('ach_perfect_case004');
    }
    if (outcome.ending === 'dangerous_deception')
      outcomeAchievements.push('ach_dangerous_deception');
    if ((nextMeta.completedCases[activeCaseId]?.endingsUnlocked.length || 0) >= 3) {
      outcomeAchievements.push('ach_multi_endings');
    }
    if (outcomeAchievements.length > 0) {
      // Grant achievements cleanly on the updated meta state
      const fresh = outcomeAchievements.filter(
        (id) => !nextMeta.unlockedAchievementIds.includes(id)
      );
      if (fresh.length > 0) {
        const firstDef = ACHIEVEMENTS.find((a) => a.id === fresh[0]);
        if (firstDef) {
          setAchievementToast(firstDef.title);
          window.setTimeout(() => setAchievementToast(null), 4200);
        }
        const savedAchMeta = savePlayerMeta({
          ...nextMeta,
          unlockedAchievementIds: Array.from(
            new Set([...nextMeta.unlockedAchievementIds, ...fresh])
          ),
        });
        setMeta(savedAchMeta);
        syncCloudMeta(investigator, savedAchMeta);
      }
    }

    if (activeTutorial.status === 'in_progress') {
      updateTutorial((prev) => ({ ...prev, status: 'completed' }));
    }
  };

  const savedCaseMap = useMemo(() => {
    const map: Record<string, GameState | null> = {};
    CASE_LIBRARY.forEach((c) => {
      if (c.status === 'available') {
        map[c.id] = loadCaseState(playerKey, c.id);
      } else {
        map[c.id] = null;
      }
    });
    return map;
  }, [playerKey, gameState.lastSavedAt, showCaseLibrary]);

  const handleStartOrRestartTutorial = () => {
    updateTutorial(() => ({
      status: 'in_progress',
      currentStepIndex: 0,
      promptDismissed: true,
      lastUpdatedAt: new Date().toISOString(),
    }));
    if (!gameState.hasStarted) {
      handleContinueCase(activeCaseId);
    } else {
      handleNavigate('case_file');
    }
  };

  if (showAuthScreen) {
    return (
      <AuthScreen
        currentProfile={investigator}
        onSignInDemo={(profile) => {
          setInvestigator(profile);
          saveInvestigatorProfile(profile);
          switchPlayerStorage(profile);
          setShowAuthScreen(false);
        }}
        onSignInFirebase={(profile) => {
          setInvestigator(profile);
          saveInvestigatorProfile(profile);
          switchPlayerStorage(profile);
          void hydrateFirebaseAccount(profile);
          setShowAuthScreen(false);
        }}
        onSignOut={() => {
          setInvestigator(null);
          saveInvestigatorProfile(null);
          switchPlayerStorage(null);
        }}
        onBack={() => setShowAuthScreen(false)}
      />
    );
  }

  const sharedModals = (
    <>
      <HelpGuideModal
        isOpen={showHelp}
        tutorial={activeTutorial}
        onClose={() => setShowHelp(false)}
        onStartOrRestartTutorial={handleStartOrRestartTutorial}
      />
      <CaseLibraryModal
        isOpen={showCaseLibrary}
        meta={meta}
        savedCaseStates={savedCaseMap}
        onClose={() => setShowCaseLibrary(false)}
        onContinueCase={(id) => handleContinueCase(id)}
        onStartNewCase={(id) => handleBeginNewCase(id)}
        onReplayCase={(id) => handleBeginNewCase(id)}
      />
      <AchievementsModal
        isOpen={showAchievements}
        meta={meta}
        onClose={() => setShowAchievements(false)}
      />
      <SettingsModal
        isOpen={showSettings}
        audioSettings={audioSettings}
        investigator={investigator}
        tutorial={activeTutorial}
        onUpdateAudio={setAudioSettings}
        onOpenAuth={() => setShowAuthScreen(true)}
        onOpenHelp={() => setShowHelp(true)}
        onRestartTutorial={handleStartOrRestartTutorial}
        onResetCase={() => handleBeginNewCase(activeCaseId)}
        onClose={() => setShowSettings(false)}
      />
      <CreditsModal isOpen={showCredits} onClose={() => setShowCredits(false)} />
    </>
  );

  if (!gameState.hasStarted) {
    return (
      <>
        <OpeningScreen
          hasSavedGame={savedExists}
          savedChapter={gameState.currentChapter}
          savedEvidenceCount={gameState.evidence.filter((e) => e.discovered).length}
          savedContradictionsCount={gameState.discoveredContradictionIds.length}
          activeCaseId={activeCaseId}
          activeCaseTitle={activeCaseEngine.summary.title}
          activeCaseNumber={activeCaseEngine.summary.caseNumber}
          activeCaseLocation={`${activeCaseEngine.summary.location} · ${activeCaseEngine.summary.dateLabel}`}
          activeCaseSynopsis={activeCaseEngine.summary.synopsis}
          activeCaseCoverImage={activeCaseEngine.summary.coverImage}
          activeCaseRetainer={activeCaseEngine.retainerLabel}
          activeCaseSuspectCount={activeCaseEngine.summary.suspectCount}
          totalContradictions={activeCaseEngine.contradictions.length}
          completedRecord={meta.completedCases[activeCaseId]}
          tutorial={activeTutorial}
          unlockedAchievementsCount={meta.unlockedAchievementIds.length}
          investigator={investigator}
          onBeginNew={() => handleBeginNewCase(activeCaseId)}
          onContinue={() => handleContinueCase(activeCaseId)}
          onOpenCaseFiles={() => setShowCaseLibrary(true)}
          onOpenHelp={() => setShowHelp(true)}
          onOpenAchievements={() => setShowAchievements(true)}
          onOpenAuth={() => setShowAuthScreen(true)}
          onOpenSettings={() => setShowSettings(true)}
          onOpenCredits={() => setShowCredits(true)}
          onRestartTutorialAndPlay={() => {
            if (activeTutorial.status === 'in_progress') {
              handleContinueCase(activeCaseId);
            } else {
              handleStartOrRestartTutorial();
            }
          }}
        />
        {sharedModals}
      </>
    );
  }

  const discoveredCount = gameState.evidence.filter((e) => e.discovered).length;
  const contradictionsCount = gameState.discoveredContradictionIds.length;
  const canAccuse = discoveredCount >= 6 || contradictionsCount >= 1;

  const activeHint = CONTEXTUAL_HINTS[gameState.activeSection];
  const hintKey = `${activeCaseId}_${gameState.activeSection}`;
  const showContextualHint =
    Boolean(activeHint) &&
    activeTutorial.status !== 'in_progress' &&
    !meta.seenHints.includes(hintKey);

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EBDD] text-[#302622]">
      <TopBar
        caseTitleLine={`${activeCaseEngine.summary.caseNumber} — ${activeCaseEngine.summary.title.toUpperCase()}`}
        chapter={gameState.currentChapter}
        discoveredCount={discoveredCount}
        totalEvidence={gameState.evidence.length}
        contradictionsCount={contradictionsCount}
        totalContradictions={activeCaseEngine.contradictions.length}
        audioSettings={audioSettings}
        lastSavedAt={gameState.lastSavedAt}
        canAccuse={canAccuse}
        hasOutcome={Boolean(gameState.outcome)}
        onUpdateAudio={setAudioSettings}
        onToggleAudioPlay={handleToggleAudioPlay}
        onOpenHelp={() => setShowHelp(true)}
        onOpenCaseFiles={() => setShowCaseLibrary(true)}
        onOpenSettings={() => setShowSettings(true)}
        onOpenAccusation={() => setShowAccusation(true)}
        onReturnToTitle={() =>
          setGameState((prev) => ({ ...prev, hasStarted: false }))
        }
      />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <FolderNav
          caseId={gameState.caseId}
          activeSection={gameState.activeSection}
          onSelect={handleNavigate}
          forgedCount={gameState.forgedEvidence.length}
          contradictionsCount={contradictionsCount}
          discoveredCount={discoveredCount}
          totalEvidence={gameState.evidence.length}
        />

        <main className="flex-1 overflow-y-auto paper-grain p-4 sm:p-6 md:p-8 lg:p-10">
          <div className="mx-auto max-w-6xl">
            {showContextualHint && activeHint && (
              <ContextualHintBanner
                hintKey={hintKey}
                title={activeHint.title}
                message={activeHint.message}
                onDismiss={(key) =>
                  updateMeta((prev) => ({
                    ...prev,
                    seenHints: Array.from(new Set([...prev.seenHints, key])),
                  }))
                }
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={gameState.activeSection}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {gameState.activeSection === 'case_file' && (
                  <CaseFileView
                    gameState={gameState}
                    onNavigate={handleNavigate}
                    onInterrogateSuspect={(id) => {
                      soundEngine.playSfx('paper');
                      commitState((prev) => ({
                        ...prev,
                        activeSuspectId: id,
                        activeSection: 'interrogation',
                      }));
                    }}
                    onAddStickyNote={(text, color) => {
                      soundEngine.playSfx('pin');
                      commitState((prev) => ({
                        ...prev,
                        stickyNotes: [
                          ...prev.stickyNotes,
                          {
                            id: `note_${Date.now()}`,
                            text,
                            color,
                            x: 15,
                            y: 25,
                            rotation: (Math.random() - 0.5) * 4,
                          },
                        ],
                      }));
                    }}
                    onDeleteStickyNote={(id) =>
                      commitState((prev) => ({
                        ...prev,
                        stickyNotes: prev.stickyNotes.filter((n) => n.id !== id),
                      }))
                    }
                    onMoveStickyNote={(id, x, y) =>
                      commitState((prev) => ({
                        ...prev,
                        stickyNotes: prev.stickyNotes.map((n) =>
                          n.id === id ? { ...n, x, y } : n
                        ),
                      }))
                    }
                  />
                )}

                {gameState.activeSection === 'locations' && (
                  <LocationsView
                    gameState={gameState}
                    onInspectHotspot={handleInspectHotspot}
                    onNavigate={handleNavigate}
                  />
                )}

                {gameState.activeSection === 'document_lab' && (
                  <DocumentAuthView
                    gameState={gameState}
                    onAuthenticateDimension={handleAuthenticateDimension}
                    onNavigate={handleNavigate}
                  />
                )}

                {gameState.activeSection === 'evidence_board' && (
                  <EvidenceBoardView
                    gameState={gameState}
                    onMoveEvidence={(id, x, y) => {
                      soundEngine.playSfx('pin');
                      commitState((prev) => ({
                        ...prev,
                        evidence: prev.evidence.map((e) =>
                          e.id === id
                            ? { ...e, boardPosition: { ...e.boardPosition, x, y } }
                            : e
                        ),
                      }));
                    }}
                    onToggleImportant={(id) =>
                      commitState((prev) => ({
                        ...prev,
                        evidence: prev.evidence.map((e) =>
                          e.id === id ? { ...e, isImportant: !e.isImportant } : e
                        ),
                      }))
                    }
                    onSaveAnnotation={(id, note) =>
                      commitState((prev) => ({
                        ...prev,
                        evidence: prev.evidence.map((e) =>
                          e.id === id ? { ...e, userNote: note } : e
                        ),
                      }))
                    }
                    onConnectEvidence={handleConnectEvidence}
                    onRemoveConnection={(connId) =>
                      commitState((prev) => ({
                        ...prev,
                        connections: prev.connections.filter((c) => c.id !== connId),
                      }))
                    }
                    onUnlockEvidence={handleUnlockEvidence}
                    onInspectEvidence={() => setInspectedAnyEvidence(true)}
                    onNavigate={handleNavigate}
                  />
                )}

                {gameState.activeSection === 'suspects' && (
                  <SuspectsView
                    gameState={gameState}
                    onInterrogate={(id) => {
                      soundEngine.playSfx('paper');
                      commitState((prev) => ({
                        ...prev,
                        activeSuspectId: id,
                        activeSection: 'interrogation',
                      }));
                    }}
                  />
                )}

                {gameState.activeSection === 'interrogation' && (
                  <InterrogationView
                    gameState={gameState}
                    onSelectSuspect={(id) =>
                      commitState((prev) => ({ ...prev, activeSuspectId: id }))
                    }
                    onSendQuestion={handleSendQuestion}
                    isLoading={interrogationLoading}
                    errorBanner={interrogationError}
                    onRetryLast={handleRetryLastQuestion}
                    onDismissError={() => setInterrogationError(null)}
                    onNavigate={handleNavigate}
                  />
                )}

                {gameState.activeSection === 'forgery_desk' && (
                  <ForgeryDeskView
                    gameState={gameState}
                    onSaveForged={(forged) =>
                      commitState((prev) => ({
                        ...prev,
                        forgedEvidence: [forged, ...prev.forgedEvidence],
                      }))
                    }
                    onDeleteForged={(id) =>
                      commitState((prev) => ({
                        ...prev,
                        forgedEvidence: prev.forgedEvidence.filter((f) => f.id !== id),
                      }))
                    }
                    onNavigate={handleNavigate}
                  />
                )}

                {gameState.activeSection === 'timeline' && (
                  <TimelineView gameState={gameState} />
                )}

                {gameState.activeSection === 'journal' && (
                  <JournalView
                    gameState={gameState}
                    onAddJournalEntry={(tab, title, body) =>
                      commitState((prev) => ({
                        ...prev,
                        journalEntries: [
                          {
                            id: `j_${Date.now()}`,
                            tab,
                            title,
                            body,
                            createdAt: new Date().toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            }),
                          },
                          ...prev.journalEntries,
                        ],
                      }))
                    }
                    onDeleteJournalEntry={(id) =>
                      commitState((prev) => ({
                        ...prev,
                        journalEntries: prev.journalEntries.filter((j) => j.id !== id),
                      }))
                    }
                    onUpdateTheory={(text) =>
                      commitState((prev) => ({ ...prev, customTheoryText: text }))
                    }
                    onUpdateQuestions={(text) =>
                      commitState((prev) => ({ ...prev, customQuestionsText: text }))
                    }
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Interactive First-Time Tutorial */}
      <TutorialOverlay
        tutorial={activeTutorial}
        gameState={gameState}
        inspectedAnyEvidence={inspectedAnyEvidence}
        onStartTutorial={() =>
          updateTutorial(() => ({
            status: 'in_progress',
            currentStepIndex: 0,
            promptDismissed: true,
            lastUpdatedAt: new Date().toISOString(),
          }))
        }
        onSkipTutorial={() =>
          updateTutorial((prev) => ({
            ...prev,
            status: 'skipped',
            promptDismissed: true,
          }))
        }
        onAdvanceStep={() =>
          updateTutorial((prev) => {
            const nextIdx = prev.currentStepIndex + 1;
            if (nextIdx >= TUTORIAL_STEPS.length) {
              return { ...prev, status: 'completed', promptDismissed: true };
            }
            return { ...prev, currentStepIndex: nextIdx };
          })
        }
        onCompleteTutorial={() => {
          soundEngine.playSfx('discovery');
          updateTutorial((prev) => ({
            ...prev,
            status: 'completed',
            promptDismissed: true,
          }));
        }}
        onRestartTutorial={() => {
          handleNavigate('case_file');
          updateTutorial(() => ({
            status: 'in_progress',
            currentStepIndex: 0,
            promptDismissed: true,
            lastUpdatedAt: new Date().toISOString(),
          }));
        }}
        onNavigate={handleNavigate}
        onOpenHelp={() => setShowHelp(true)}
      />

      {/* Subtle Achievement Unlocked Toast */}
      {achievementToast && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 left-4 z-50 bg-[#302622] text-[#FAF6ED] border border-[#B49A6A] px-4 py-3 paper-shadow flex items-center gap-3 text-xs"
        >
          <Award className="w-4 h-4 text-[#B49A6A] shrink-0" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#B49A6A]">
              Commendation Unlocked
            </p>
            <p className="font-serif text-sm font-semibold">{achievementToast}</p>
          </div>
        </motion.div>
      )}

      <AccusationModal
        isOpen={showAccusation}
        gameState={gameState}
        onSubmitOutcome={handleSubmitOutcome}
        onResetCase={() => handleBeginNewCase(activeCaseId)}
        onClose={() => setShowAccusation(false)}
      />

      {sharedModals}
    </div>
  );
}
