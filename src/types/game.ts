export type NavSection =
  | 'case_file'
  | 'locations'
  | 'document_lab'
  | 'evidence_board'
  | 'suspects'
  | 'interrogation'
  | 'forgery_desk'
  | 'timeline'
  | 'journal';

export type SuspectId = string;

export type EvidenceCategory =
  | 'photograph'
  | 'receipt'
  | 'log'
  | 'document'
  | 'audio'
  | 'financial';

export interface EvidenceItem {
  id: string;
  title: string;
  code: string;
  category: EvidenceCategory;
  timestamp: string;
  location: string;
  summary: string;
  detailText: string;
  authenticText: string;
  linkedSuspects: SuspectId[];
  discovered: boolean;
  isImportant: boolean;
  boardPosition: { x: number; y: number; rotation: number };
  userNote?: string;
  discoveryHint?: string;
}

export interface ForgedEvidence {
  id: string;
  baseEvidenceId: string;
  kind: 'receipt' | 'audio' | 'document';
  title: string;
  code: string;
  createdAt: string;
  originalSummary: string;
  forgedSummary: string;
  forgedTimestamp?: string;
  forgedDate?: string;
  forgedTargetName?: string;
  audioSegmentOrder?: string[];
  audioCutSegments?: string[];
  audioTranscript?: string;
  forgeryConfidence: number; // 0-100
  detectionRisk: number; // 0-100
  timesPresented: number;
}

export interface RedStringConnection {
  id: string;
  fromId: string;
  toId: string;
  contradictionId?: string;
  createdAt: string;
}

export interface ContradictionDefinition {
  id: string;
  pair: [string, string];
  title: string;
  suspectId: SuspectId;
  summary: string;
  timelineAnchor: string;
  journalEntry: string;
}

export interface ChatMessage {
  id: string;
  role: 'detective' | 'suspect' | 'system';
  text: string;
  timestamp: string;
  attachedEvidenceTitle?: string;
  isForgedAttachment?: boolean;
  stressAfter?: number;
  emotionalState?: string;
}

export interface SuspectState {
  id: SuspectId;
  name: string;
  role: string;
  age: number;
  portraitUrl: string;
  bio: string;
  relationshipToArtwork: string;
  publicPersonality: string;
  claimedAlibi: string;
  hiddenSecret: string;
  privateMotive: string;
  stress: number;
  trust: number;
  suspicion: number;
  emotionalState: string;
  revealedFactIds: string[];
  contradictionsExposed: string[];
  messages: ChatMessage[];
  conversationSummary: string;
}

export interface StickyNote {
  id: string;
  text: string;
  color: 'ivory' | 'rose' | 'sage' | 'gold';
  x: number;
  y: number;
  rotation: number;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  category: 'official' | 'claimed' | 'contradiction';
  suspectId?: SuspectId;
  description: string;
  claimedLocation?: string;
  actualEvent?: string;
  unlockedByEvidenceId?: string;
  unlockedByContradictionId?: string;
}

export type JournalTab =
  | 'case_notes'
  | 'suspect_profiles'
  | 'important_clues'
  | 'contradictions'
  | 'theories'
  | 'unanswered_questions';

export interface JournalEntry {
  id: string;
  tab: JournalTab;
  title: string;
  body: string;
  createdAt: string;
  isAutoLogged?: boolean;
}

export type EndingType =
  | 'perfect_investigation'
  | 'incomplete_victory'
  | 'dangerous_deception'
  | 'partial_truth'
  | 'wrongful_accusation'
  | 'unsolved_case';

export interface CaseOutcome {
  ending: EndingType;
  title: string;
  subtitle: string;
  rating: string;
  score: number;
  accusedSuspectId: SuspectId | null;
  motiveChosen: string;
  methodChosen: string;
  genuineWillChosen?: string;
  evidenceUsedIds: string[];
  usedForgery: boolean;
  summary: string;
  whatReallyHappened: string;
  cluesMissed: string[];
  bluffReport: string;
  completedAt: string;
}

export interface AudioSettings {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  sfxEnabled: boolean;
}

export interface InvestigatorProfile {
  uid?: string;
  name: string;
  email: string;
  mode: 'local_demo' | 'firebase';
  signedInAt: string;
}

export interface AudioSegment {
  id: string;
  label: string;
  timeRange: string;
  durationSec: number;
  speaker: string;
  transcript: string;
  waveformPeaks: number[];
  freqBase: number;
}

export interface LocationHotspot {
  id: string;
  label: string;
  detail: string;
  clueNote?: string;
  unlocksEvidenceId?: string;
}

export interface LocationDef {
  id: string;
  name: string;
  code: string;
  subtitle: string;
  atmosphere: string;
  lightingMood: string;
  hotspots: LocationHotspot[];
}

export interface DocumentAuthDimension {
  id: string;
  label: string;
  subtitle: string;
  willALabel: string;
  willAFinding: string;
  willBLabel: string;
  willBFinding: string;
  verdictSummary: string;
  anomalyDetected: boolean;
  unlocksEvidenceId?: string;
  requiresEvidenceId?: string;
}

export interface CaseForgeryTemplate {
  evidenceId: string;
  categoryLabel: string;
  defaultTime: string;
  defaultDate: string;
  defaultSubject: string;
  origTime: string;
  origDate: string;
  origSubject: string;
  formatLine: (date: string, time: string, subject: string, detailNote?: string) => string;
  defaultDetailNote?: string;
}

export interface GameState {
  version: number;
  caseId: string;
  hasStarted: boolean;
  currentChapter: string;
  activeSection: NavSection;
  activeSuspectId: SuspectId;
  evidence: EvidenceItem[];
  forgedEvidence: ForgedEvidence[];
  connections: RedStringConnection[];
  discoveredContradictionIds: string[];
  suspects: Record<SuspectId, SuspectState>;
  stickyNotes: StickyNote[];
  journalEntries: JournalEntry[];
  customTheoryText: string;
  customQuestionsText: string;
  inspectedHotspotIds?: string[];
  authenticatedDimensions?: string[];
  outcome: CaseOutcome | null;
  lastSavedAt: string;
}

export type CaseAvailabilityStatus =
  | 'available'
  | 'coming_soon'
  | 'locked';

export interface CaseSummary {
  id: string;
  caseNumber: string;
  title: string;
  subtitle: string;
  location: string;
  dateLabel: string;
  synopsis: string;
  difficulty: 'Standard' | 'Complex' | 'Master';
  estimatedPlaytime: string;
  suspectCount: number;
  status: CaseAvailabilityStatus;
  coverImage?: string;
  coverVariant: 'etoile' | 'express' | 'conservatory' | 'vault';
  objectives: string[];
}

export type TutorialStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';

export interface TutorialState {
  status: TutorialStatus;
  currentStepIndex: number;
  promptDismissed: boolean;
  lastUpdatedAt: string;
}

export interface CompletedCaseRecord {
  caseId: string;
  bestScore: number;
  bestRating: string;
  endingsUnlocked: EndingType[];
  completionsCount: number;
  lastOutcome: CaseOutcome;
  lastCompletedAt: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: string;
}

export interface PlayerMetaState {
  playerKey: string;
  activeCaseId: string;
  tutorialByCase: Record<string, TutorialState>;
  completedCases: Record<string, CompletedCaseRecord>;
  unlockedAchievementIds: string[];
  seenHints: string[];
}
