import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTRADICTIONS, createInitialGameState } from './data/mysteryData';
import {
  AudioSettings,
  CaseOutcome,
  EvidenceItem,
  ForgedEvidence,
  GameState,
  InvestigatorProfile,
  JournalTab,
  NavSection,
  StickyNote,
  SuspectId,
} from './types/game';
import {
  clearSavedGameState,
  loadAudioSettings,
  loadInvestigatorProfile,
  loadSavedGameState,
  saveAudioSettings,
  saveGameState,
  saveInvestigatorProfile,
} from './utils/persistence';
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

export default function App() {
  const [savedExists, setSavedExists] = useState<boolean>(() => Boolean(loadSavedGameState()));
  const [gameState, setGameState] = useState<GameState>(() => {
    const existing = loadSavedGameState();
    return existing ? { ...existing, hasStarted: false } : createInitialGameState();
  });
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => loadAudioSettings());
  const [investigator, setInvestigator] = useState<InvestigatorProfile | null>(() =>
    loadInvestigatorProfile()
  );

  const [showAuthScreen, setShowAuthScreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showAccusation, setShowAccusation] = useState(false);

  const [interrogationLoading, setInterrogationLoading] = useState(false);
  const [interrogationError, setInterrogationError] = useState<string | null>(null);
  const lastQuestionRef = useRef<{
    suspectId: SuspectId;
    question: string;
    attachment?:
      | { kind: 'authentic'; item: EvidenceItem }
      | { kind: 'forged'; item: ForgedEvidence };
  } | null>(null);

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
      const saved = saveGameState(next);
      setSavedExists(true);
      return saved;
    });
  };

  const handleBeginNew = () => {
    const fresh = clearSavedGameState();
    const started: GameState = { ...fresh, hasStarted: true };
    setGameState(saveGameState(started));
    setSavedExists(true);
    soundEngine.startAfterGesture();
    setAudioSettings((prev) => ({ ...prev, isPlaying: true }));
    soundEngine.playSfx('paper');
  };

  const handleContinue = () => {
    const existing = loadSavedGameState();
    if (existing) {
      setGameState({ ...existing, hasStarted: true });
    } else {
      setGameState((prev) => ({ ...prev, hasStarted: true }));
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

  const handleConnectEvidence = (fromId: string, toId: string) => {
    const alreadyConnected = gameState.connections.some(
      (c) =>
        (c.fromId === fromId && c.toId === toId) ||
        (c.fromId === toId && c.toId === fromId)
    );
    if (alreadyConnected) return null;

    const matchedContradiction = CONTRADICTIONS.find(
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

    // Append detective's message immediately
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

  if (showAuthScreen) {
    return (
      <AuthScreen
        currentProfile={investigator}
        onSignInDemo={(profile) => {
          setInvestigator(profile);
          saveInvestigatorProfile(profile);
          setShowAuthScreen(false);
        }}
        onSignOut={() => {
          setInvestigator(null);
          saveInvestigatorProfile(null);
        }}
        onBack={() => setShowAuthScreen(false)}
      />
    );
  }

  if (!gameState.hasStarted) {
    return (
      <>
        <OpeningScreen
          hasSavedGame={savedExists}
          savedChapter={gameState.currentChapter}
          savedEvidenceCount={gameState.evidence.filter((e) => e.discovered).length}
          investigator={investigator}
          onBeginNew={handleBeginNew}
          onContinue={handleContinue}
          onOpenAuth={() => setShowAuthScreen(true)}
          onOpenSettings={() => setShowSettings(true)}
          onOpenCredits={() => setShowCredits(true)}
        />
        <SettingsModal
          isOpen={showSettings}
          audioSettings={audioSettings}
          investigator={investigator}
          onUpdateAudio={setAudioSettings}
          onOpenAuth={() => setShowAuthScreen(true)}
          onResetCase={handleBeginNew}
          onClose={() => setShowSettings(false)}
        />
        <CreditsModal isOpen={showCredits} onClose={() => setShowCredits(false)} />
      </>
    );
  }

  const discoveredCount = gameState.evidence.filter((e) => e.discovered).length;
  const contradictionsCount = gameState.discoveredContradictionIds.length;
  const canAccuse = discoveredCount >= 6 || contradictionsCount >= 1;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EBDD] text-[#302622]">
      <TopBar
        chapter={gameState.currentChapter}
        discoveredCount={discoveredCount}
        totalEvidence={gameState.evidence.length}
        contradictionsCount={contradictionsCount}
        audioSettings={audioSettings}
        lastSavedAt={gameState.lastSavedAt}
        canAccuse={canAccuse}
        hasOutcome={Boolean(gameState.outcome)}
        onUpdateAudio={setAudioSettings}
        onToggleAudioPlay={handleToggleAudioPlay}
        onOpenSettings={() => setShowSettings(true)}
        onOpenAccusation={() => setShowAccusation(true)}
        onReturnToTitle={() =>
          setGameState((prev) => ({ ...prev, hasStarted: false }))
        }
      />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <FolderNav
          activeSection={gameState.activeSection}
          onSelect={handleNavigate}
          forgedCount={gameState.forgedEvidence.length}
          contradictionsCount={contradictionsCount}
          discoveredCount={discoveredCount}
          totalEvidence={gameState.evidence.length}
        />

        <main className="flex-1 overflow-y-auto paper-grain p-4 sm:p-6 md:p-8 lg:p-10">
          <div className="mx-auto max-w-6xl">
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

      <AccusationModal
        isOpen={showAccusation}
        gameState={gameState}
        onSubmitOutcome={(outcome) => {
          soundEngine.playSfx('discovery');
          commitState((prev) => ({ ...prev, outcome }));
        }}
        onResetCase={handleBeginNew}
        onClose={() => setShowAccusation(false)}
      />

      <SettingsModal
        isOpen={showSettings}
        audioSettings={audioSettings}
        investigator={investigator}
        onUpdateAudio={setAudioSettings}
        onOpenAuth={() => setShowAuthScreen(true)}
        onResetCase={handleBeginNew}
        onClose={() => setShowSettings(false)}
      />

      <CreditsModal isOpen={showCredits} onClose={() => setShowCredits(false)} />
    </div>
  );
}
