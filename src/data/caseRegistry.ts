import {
  AchievementDefinition,
  CaseForgeryTemplate,
  CaseOutcome,
  CaseSummary,
  ContradictionDefinition,
  DocumentAuthDimension,
  EvidenceItem,
  GameState,
  JournalEntry,
  LocationDef,
  StickyNote,
  SuspectId,
  SuspectState,
  TimelineEvent,
} from '../types/game';
import {
  ACCUSATION_METHODS,
  ACCUSATION_MOTIVES,
  CONTRADICTIONS,
  HERO_DESK_IMAGE,
  INITIAL_EVIDENCE,
  INITIAL_JOURNAL,
  INITIAL_STICKY_NOTES,
  INITIAL_SUSPECTS,
  TIMELINE_EVENTS,
  evaluateAccusation,
} from './mysteryData';
import {
  CASE002_CONTRADICTIONS,
  CASE002_COVER_IMAGE,
  CASE002_EVIDENCE,
  CASE002_FORGERY_TEMPLATES,
  CASE002_JOURNAL,
  CASE002_LOCATIONS,
  CASE002_METHODS,
  CASE002_MOTIVES,
  CASE002_STICKY_NOTES,
  CASE002_SUSPECTS,
  CASE002_TIMELINE,
  evaluateCase002Accusation,
} from './case002Data';
import {
  CASE003_CONTRADICTIONS,
  CASE003_COVER_IMAGE,
  CASE003_EVIDENCE,
  CASE003_FORGERY_TEMPLATES,
  CASE003_JOURNAL,
  CASE003_LOCATIONS,
  CASE003_METHODS,
  CASE003_MOTIVES,
  CASE003_STICKY_NOTES,
  CASE003_SUSPECTS,
  CASE003_TIMELINE,
  evaluateCase003Accusation,
} from './case003Data';
import {
  CASE004_CONTRADICTIONS,
  CASE004_COVER_IMAGE,
  CASE004_DOC_DIMENSIONS,
  CASE004_EVIDENCE,
  CASE004_FORGERY_TEMPLATES,
  CASE004_GENUINE_WILL_OPTIONS,
  CASE004_JOURNAL,
  CASE004_LOCATIONS,
  CASE004_METHODS,
  CASE004_MOTIVES,
  CASE004_STICKY_NOTES,
  CASE004_SUSPECTS,
  CASE004_TIMELINE,
  evaluateCase004Accusation,
} from './case004Data';

export interface PlayableCaseEngineData {
  summary: CaseSummary;
  suspectOrder: SuspectId[];
  heroEvidenceId: string;
  retainerLabel: string;
  deskAtmosphereNote: string;
  initialEvidence: EvidenceItem[];
  contradictions: ContradictionDefinition[];
  initialSuspects: Record<SuspectId, SuspectState>;
  timelineEvents: TimelineEvent[];
  initialStickyNotes: StickyNote[];
  initialJournal: JournalEntry[];
  locations?: LocationDef[];
  docDimensions?: DocumentAuthDimension[];
  forgeryTemplates?: CaseForgeryTemplate[];
  suggestedQuestions: Record<SuspectId, string[]>;
  accusationMotives: { id: string; label: string }[];
  accusationMethods: { id: string; label: string }[];
  genuineWillOptions?: { id: string; label: string }[];
  createInitialState: () => GameState;
  evaluateAccusation: (
    state: GameState,
    accusedId: SuspectId,
    motiveId: string,
    methodId: string,
    evidenceIds: string[],
    genuineWillId?: string
  ) => CaseOutcome;
}

export const CASE_LIBRARY: CaseSummary[] = [
  {
    id: 'case_001',
    caseNumber: 'CASE NO. 001',
    title: 'The Missing Masterpiece',
    subtitle: 'Heist at The Étoile Gallery',
    location: 'The Étoile Gallery · Paris',
    dateLabel: 'October 18 · 22:30',
    synopsis:
      'Henri Delacroix’s luminous 1894 canvas "The Last Light" vanished from Hall B during an exclusive evening gala without a single broken lock. Five insiders had motive, keys, or secrets.',
    difficulty: 'Standard',
    estimatedPlaytime: '30–45 min',
    suspectCount: 5,
    status: 'available',
    coverImage: HERO_DESK_IMAGE,
    coverVariant: 'etoile',
    objectives: [
      'Inspect the 6 initial exhibits and uncover 4 sealed leads through interrogation',
      'Expose contradictions by connecting evidence pairs with red string',
      'Test suspect alibis—or rattle them using the Forgery Desk',
      'Deliver a formal accusation identifying culprit, motive, and method',
    ],
  },
  {
    id: 'case_002',
    caseNumber: 'CASE NO. 002',
    title: 'The Midnight Telegram',
    subtitle: 'Disappearance on Car No. 4',
    location: 'Alpine Night Express · Simplon Pass',
    dateLabel: 'November 14 · 23:15',
    synopsis:
      'A diplomatic cipher satchel disappears aboard a snowbound train journey between Lausanne and Milan. Five passengers hold conflicting berth receipts and an altered telegraph ribbon.',
    difficulty: 'Complex',
    estimatedPlaytime: '40–55 min',
    suspectCount: 5,
    status: 'available',
    coverImage: CASE002_COVER_IMAGE,
    coverVariant: 'express',
    objectives: [
      'Search all 7 train carriages from Compartment 4A to the Observation Lounge',
      'Recover the 4 sealed leads and connect 5 berth & telegraph contradictions',
      'Manipulate berth slips or telegraph timestamps at the Forgery Desk',
      'Identify the true thief, exact extraction method, and cipher hiding spot',
    ],
  },
  {
    id: 'case_003',
    caseNumber: 'CASE NO. 003',
    title: 'The Glass Conservatory',
    subtitle: 'Botanical Salon Sabotage',
    location: 'Kaisergarten Conservatory · Vienna',
    dateLabel: 'November 16 · 23:45',
    synopsis:
      'An irreplaceable archive of nineteenth-century botanical plates burns inside a locked glasshouse—yet the sprinklers were deliberately silenced forty minutes before the fire.',
    difficulty: 'Complex',
    estimatedPlaytime: '45–60 min',
    suspectCount: 5,
    status: 'available',
    coverImage: CASE003_COVER_IMAGE,
    coverVariant: 'conservatory',
    objectives: [
      'Explore 7 conservatory chambers including the Irrigation Room and Garden Gate',
      'Separate the rescue of Plate XIV from the missing Plates II & VII cover-up',
      'Connect sprinkler, lock-cylinder, and insurance contradictions with red string',
      'Uncover whether greed, custody revenge, or panic sparked the blaze',
    ],
  },
  {
    id: 'case_004',
    caseNumber: 'CASE NO. 004',
    title: 'The Counterfeiter’s Will',
    subtitle: 'Codicil in Vault Seven',
    location: 'Banque Mercier · Zurich',
    dateLabel: 'November 05 · 10:10',
    synopsis:
      'A master engraver dies and two contradictory wills appear hours later, both stamped with authentic nineteenth-century wax seals from his own workshop.',
    difficulty: 'Master',
    estimatedPlaytime: '55–70 min',
    suspectCount: 5,
    status: 'available',
    coverImage: CASE004_COVER_IMAGE,
    coverVariant: 'vault',
    objectives: [
      'Investigate 7 Zurich banking & atelier rooms and uncover all 15 connected exhibits',
      'Authenticate Will A vs Will B across 7 physical criteria in the Document Lab',
      'Solve 6 red-string contradictions separating Apprentice Lucien from the real forger',
      'Name both the genuine will and the criminal architect at the final tribunal',
    ],
  },
];

export const PLAYABLE_CASES: Record<string, PlayableCaseEngineData> = {
  case_001: {
    summary: CASE_LIBRARY[0],
    suspectOrder: ['vivienne', 'adrian', 'celeste', 'elias', 'isabelle'],
    heroEvidenceId: 'ev_crime_scene',
    retainerLabel: 'Étoile Retainer',
    deskAtmosphereNote:
      'Henri Delacroix’s "The Last Light" vanished during tonight’s private gala. Review the crime scene, examine suspect Polaroids, or enter the Interrogation Room.',
    initialEvidence: INITIAL_EVIDENCE,
    contradictions: CONTRADICTIONS,
    initialSuspects: INITIAL_SUSPECTS,
    timelineEvents: TIMELINE_EVENTS,
    initialStickyNotes: INITIAL_STICKY_NOTES,
    initialJournal: INITIAL_JOURNAL,
    suggestedQuestions: {
      vivienne: [
        'Why did you forbid calling the police over a €4.2M theft?',
        'What did you discuss with Celeste Moreau in your private office at 20:45?',
      ],
      adrian: [
        'You claim you left at 20:30—why does the supply ledger show your signature at 21:14?',
        'How could someone unclip the frame brackets without tripping the tension alarm?',
      ],
      celeste: [
        'What are you carrying inside that 110cm leather courier cylinder?',
        'Did you wire money to any gallery staff before tonight’s exhibition?',
      ],
      elias: [
        'Why does the log show your badge manually looping Cameras 04 and 07 at 21:40?',
        'What pulled you down to the sub-basement two minutes before the blackout?',
      ],
      isabelle: [
        'Why was your torn invitation found on the mezzanine terrace dated 21:50?',
        'What did you see on the courtyard freight stairs around 21:51?',
      ],
    },
    accusationMotives: ACCUSATION_MOTIVES,
    accusationMethods: ACCUSATION_METHODS,
    createInitialState: () => ({
      version: 1,
      caseId: 'case_001',
      hasStarted: false,
      currentChapter: 'Chapter I · The Silent Frame',
      activeSection: 'case_file',
      activeSuspectId: 'vivienne',
      evidence: INITIAL_EVIDENCE.map((e) => ({ ...e })),
      forgedEvidence: [],
      connections: [],
      discoveredContradictionIds: [],
      suspects: JSON.parse(JSON.stringify(INITIAL_SUSPECTS)),
      stickyNotes: INITIAL_STICKY_NOTES.map((n) => ({ ...n })),
      journalEntries: INITIAL_JOURNAL.map((j) => ({ ...j })),
      customTheoryText: '',
      customQuestionsText: '',
      outcome: null,
      lastSavedAt: new Date().toISOString(),
    }),
    evaluateAccusation,
  },

  case_002: {
    summary: CASE_LIBRARY[1],
    suspectOrder: ['eleanor', 'viktor', 'amelie', 'nikolai', 'sebastian'],
    heroEvidenceId: 'ev2_satchel_inv',
    retainerLabel: 'Simplon Dispatch',
    deskAtmosphereNote:
      'Diplomatic Cipher Satchel #DC-09 vanished inside snowbound Car No. 4 near the Simplon Tunnel. Search the 7 carriages, decode the 22:18 telegraph ribbon, and expose the thief before the line clears.',
    initialEvidence: CASE002_EVIDENCE,
    contradictions: CASE002_CONTRADICTIONS,
    initialSuspects: CASE002_SUSPECTS,
    timelineEvents: CASE002_TIMELINE,
    initialStickyNotes: CASE002_STICKY_NOTES,
    initialJournal: CASE002_JOURNAL,
    locations: CASE002_LOCATIONS,
    forgeryTemplates: CASE002_FORGERY_TEMPLATES,
    suggestedQuestions: {
      eleanor: [
        'Why was inner Seal #S-884 severed cleanly prior to the Simplon halt?',
        'What recall rumor were you checking inside your Compartment 4A note?',
      ],
      viktor: [
        'Why do two conflicting receipts assign Berth 4B to both Professor Weiss and Sebastian Crowe?',
        'Who could have lifted Master Brass Key #3 from your Conductor Office rack?',
      ],
      amelie: [
        'If you are only covering railway engineering, why carry magnesium corridor flash bulbs at 22:55?',
        'Who did you photograph near Luggage Bin #12 at 23:02?',
      ],
      nikolai: [
        'You sat directly behind Eleanor at 21:40—how do you recognize Treaty Annex IV cipher grids?',
        'Why does the 22:18 telegraph ribbon contain a second coded line alongside Crowe’s stock wire?',
      ],
      sebastian: [
        'If you slept all night in Berth 4B, why did you bribe Conductor Halden 2,500 CHF for it?',
        'What did you wire from the Telegraph Room at 22:18?',
      ],
    },
    accusationMotives: CASE002_MOTIVES,
    accusationMethods: CASE002_METHODS,
    createInitialState: () => ({
      version: 2,
      caseId: 'case_002',
      hasStarted: false,
      currentChapter: 'Chapter I · Snowbound on Car Four',
      activeSection: 'case_file',
      activeSuspectId: 'eleanor',
      evidence: CASE002_EVIDENCE.map((e) => ({ ...e })),
      forgedEvidence: [],
      connections: [],
      discoveredContradictionIds: [],
      suspects: JSON.parse(JSON.stringify(CASE002_SUSPECTS)),
      stickyNotes: CASE002_STICKY_NOTES.map((n) => ({ ...n })),
      journalEntries: CASE002_JOURNAL.map((j) => ({ ...j })),
      customTheoryText: '',
      customQuestionsText: '',
      inspectedHotspotIds: [],
      outcome: null,
      lastSavedAt: new Date().toISOString(),
    }),
    evaluateAccusation: evaluateCase002Accusation,
  },

  case_003: {
    summary: CASE_LIBRARY[2],
    suspectOrder: ['helena', 'matthias', 'clara', 'otto', 'isabella_falk'],
    heroEvidenceId: 'ev3_burned_plates',
    retainerLabel: 'Vienna Commission',
    deskAtmosphereNote:
      'Kaisergarten Conservatory’s nineteenth-century botanical plates burned inside a seemingly locked glasshouse—yet Valve Bank B was cranked shut forty minutes before ignition.',
    initialEvidence: CASE003_EVIDENCE,
    contradictions: CASE003_CONTRADICTIONS,
    initialSuspects: CASE003_SUSPECTS,
    timelineEvents: CASE003_TIMELINE,
    initialStickyNotes: CASE003_STICKY_NOTES,
    initialJournal: CASE003_JOURNAL,
    locations: CASE003_LOCATIONS,
    forgeryTemplates: CASE003_FORGERY_TEMPLATES,
    suggestedQuestions: {
      helena: [
        'Why did you move Plate XIV into your Restoration Lab vault at 21:35 without Board sign-off?',
        'What struck you as suspicious about Folio Boxes II and VII last week?',
      ],
      matthias: [
        'Why does your Wednesday sprinkler form contradict the 22:35 pressure drum shutdown?',
        'Why did you triple the Archive fire insurance rider nine days before Monday’s audit?',
      ],
      clara: [
        'What unlisted botanical plates did Director Vogel invite you to inspect at 20:45?',
        'Who brokered the private Munich offer you discussed this autumn?',
      ],
      otto: [
        'Where did you go between 22:25 and 22:45 when your watch clock recorded a boiler alley entry?',
        'Why were fresh brass key filings found outside the North Service Door rather than inside?',
      ],
      isabella_falk: [
        'Does your 1889 ownership reversion deed give your family custody if the archive is destroyed?',
        'Why did you visit the Private Viewing Gallery shortly before closing?',
      ],
    },
    accusationMotives: CASE003_MOTIVES,
    accusationMethods: CASE003_METHODS,
    createInitialState: () => ({
      version: 2,
      caseId: 'case_003',
      hasStarted: false,
      currentChapter: 'Chapter I · Smoke Under Vienna Glass',
      activeSection: 'case_file',
      activeSuspectId: 'helena',
      evidence: CASE003_EVIDENCE.map((e) => ({ ...e })),
      forgedEvidence: [],
      connections: [],
      discoveredContradictionIds: [],
      suspects: JSON.parse(JSON.stringify(CASE003_SUSPECTS)),
      stickyNotes: CASE003_STICKY_NOTES.map((n) => ({ ...n })),
      journalEntries: CASE003_JOURNAL.map((j) => ({ ...j })),
      customTheoryText: '',
      customQuestionsText: '',
      inspectedHotspotIds: [],
      outcome: null,
      lastSavedAt: new Date().toISOString(),
    }),
    evaluateAccusation: evaluateCase003Accusation,
  },

  case_004: {
    summary: CASE_LIBRARY[3],
    suspectOrder: ['margot', 'lucien', 'vivienne_roche', 'august', 'isabelle_laurent'],
    heroEvidenceId: 'ev4_will_a',
    retainerLabel: 'Zurich Probate Panel',
    deskAtmosphereNote:
      'Master Engraver Conrad Mercier left two mutually exclusive wills inside Vault 07—both carrying his authentic 1884 workshop crest. Calibrate both documents in the Document Lab before accusing.',
    initialEvidence: CASE004_EVIDENCE,
    contradictions: CASE004_CONTRADICTIONS,
    initialSuspects: CASE004_SUSPECTS,
    timelineEvents: CASE004_TIMELINE,
    initialStickyNotes: CASE004_STICKY_NOTES,
    initialJournal: CASE004_JOURNAL,
    locations: CASE004_LOCATIONS,
    docDimensions: CASE004_DOC_DIMENSIONS,
    forgeryTemplates: CASE004_FORGERY_TEMPLATES,
    suggestedQuestions: {
      margot: [
        'Why did you authorize an 850,000 CHF loan pledge against Conrad’s estate four days before he died?',
        'How did Will B enter Vault 07 on Nov 04 without Solicitor Roche’s dual custody sign-off?',
      ],
      lucien: [
        'Why did you hide unlisted Copper Plate #00 outside the official workshop inventory?',
        'Could someone press an authentic 1884 wax seal impression without holding the intact die?',
      ],
      vivienne_roche: [
        'Where were you on Nov 04 when Will B claims to have been witnessed in Zurich?',
        'Why were the two instruction memos typed on completely different machines?',
      ],
      august: [
        'Who was client "M.M." who purchased rare Venetian cinnabar-wax and casting putty in cash on Nov 02?',
        'How do you distinguish a direct brass strike from a secondary putty wax cast?',
      ],
      isabelle_laurent: [
        'What did Master Conrad write to you in the Oct 19 letters inside his reading slope?',
        'Did you have any dealings with Rheinhold Trust Ltd. or Banque Mercier’s executive floor?',
      ],
    },
    accusationMotives: CASE004_MOTIVES,
    accusationMethods: CASE004_METHODS,
    genuineWillOptions: CASE004_GENUINE_WILL_OPTIONS,
    createInitialState: () => ({
      version: 2,
      caseId: 'case_004',
      hasStarted: false,
      currentChapter: 'Chapter I · Two Seals in Vault Seven',
      activeSection: 'case_file',
      activeSuspectId: 'margot',
      evidence: CASE004_EVIDENCE.map((e) => ({ ...e })),
      forgedEvidence: [],
      connections: [],
      discoveredContradictionIds: [],
      suspects: JSON.parse(JSON.stringify(CASE004_SUSPECTS)),
      stickyNotes: CASE004_STICKY_NOTES.map((n) => ({ ...n })),
      journalEntries: CASE004_JOURNAL.map((j) => ({ ...j })),
      customTheoryText: '',
      customQuestionsText: '',
      inspectedHotspotIds: [],
      authenticatedDimensions: [],
      outcome: null,
      lastSavedAt: new Date().toISOString(),
    }),
    evaluateAccusation: evaluateCase004Accusation,
  },
};

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'ach_first_thread',
    title: 'First Red Thread',
    description: 'Connect two exhibits on any Evidence Board.',
    category: 'Forensics',
  },
  {
    id: 'ach_all_contradictions',
    title: 'Web of Lies Unraveled',
    description: 'Expose every red-string contradiction in an active mystery.',
    category: 'Deduction',
  },
  {
    id: 'ach_full_dossier',
    title: 'Complete Archive',
    description: 'Uncover every forensic exhibit within a case dossier.',
    category: 'Investigation',
  },
  {
    id: 'ach_master_forger',
    title: 'Dual Craft',
    description: 'Fabricate multiple forged exhibits at the Forgery Desk.',
    category: 'Forgery Desk',
  },
  {
    id: 'ach_bluff_presented',
    title: 'Calculated Bluff',
    description: 'Confront a suspect with forged evidence during interrogation.',
    category: 'Interrogation',
  },
  {
    id: 'ach_perfect_case001',
    title: 'Clean Hands · Étoile',
    description: 'Achieve a Perfect Investigation (Rank S) in Case 001.',
    category: 'Verdict',
  },
  {
    id: 'ach_perfect_case002',
    title: 'Simplon Express Master',
    description: 'Achieve a Perfect Investigation (Rank S) in Case 002.',
    category: 'Verdict',
  },
  {
    id: 'ach_perfect_case003',
    title: 'Ashes & Truth · Vienna',
    description: 'Achieve a Perfect Investigation (Rank S) in Case 003.',
    category: 'Verdict',
  },
  {
    id: 'ach_perfect_case004',
    title: 'Master of Vault Seven',
    description: 'Achieve a Perfect Investigation (Rank S) in Case 004.',
    category: 'Verdict',
  },
  {
    id: 'ach_doc_authenticator',
    title: 'Vault Microscope',
    description: 'Inspect all 7 forensic criteria in Case 004’s Document Lab.',
    category: 'Forensics',
  },
  {
    id: 'ach_dangerous_deception',
    title: 'The Alibi Forger',
    description: 'Win a conviction through Dangerous Deception using forged proof.',
    category: 'Verdict',
  },
  {
    id: 'ach_multi_endings',
    title: 'Every Angle Tested',
    description: 'Unlock 3 different endings in any case across replays.',
    category: 'Replayability',
  },
];
