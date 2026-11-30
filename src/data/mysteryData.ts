import {
  AudioSegment,
  CaseOutcome,
  ContradictionDefinition,
  EvidenceItem,
  GameState,
  JournalEntry,
  StickyNote,
  SuspectId,
  SuspectState,
  TimelineEvent,
} from '../types/game';

export const PORTRAIT_PATHS: Record<SuspectId, string> = {
  vivienne: '/src/assets/images/portrait_vivienne_1796040400722.jpg',
  adrian: '/src/assets/images/portrait_adrian_1796040401060.jpg',
  celeste: '/src/assets/images/portrait_celeste_1796040401002.jpg',
  elias: '/src/assets/images/portrait_elias_1796040401583.jpg',
  isabelle: '/src/assets/images/portrait_isabelle_1796040402745.jpg',
};

export const HERO_DESK_IMAGE = '/src/assets/images/detective_desk_hero_1796040399763.jpg';

export const INITIAL_EVIDENCE: EvidenceItem[] = [
  {
    id: 'ev_crime_scene',
    code: 'EXH-01',
    title: 'Hall B Crime Scene Photograph',
    category: 'photograph',
    timestamp: 'Oct 18 · 22:15',
    location: 'Main Gallery, Hall B',
    summary: 'Ornate gilt frame of "The Last Light" hangs empty; glass and perimeter velvet rope undisturbed.',
    detailText:
      'No splintered wood, no shattered glazing, and zero tripped perimeter lasers. The canvas was released cleanly from the rear brass tension brackets—requiring knowledge of the inner frame mechanism.',
    authenticText: 'Frame #HD-1894 intact · Rear brass tension clips released without force.',
    linkedSuspects: ['adrian', 'elias'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 6, y: 8, rotation: -1.8 },
  },
  {
    id: 'ev_receipt',
    code: 'DOC-02',
    title: 'Conservation Wing Supply Receipt',
    category: 'receipt',
    timestamp: 'Oct 18 · 21:14',
    location: 'Restoration Wing Terminal 02',
    summary: 'Signed receipt by A. Vale for Dammar solvent and a brass frame-tension key at 21:14.',
    detailText:
      'Carbon-copy stores ledger from the Restoration Wing. Adrian Vale signed for solvent and tension key #4 at 21:14—forty-four minutes after he claims to have boarded his train home.',
    authenticText: 'SIGNED: A. Vale · ITEM: Dammar Varnish + Tension Key #4 · TIME: 21:14',
    linkedSuspects: ['adrian'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 35, y: 6, rotation: 1.4 },
  },
  {
    id: 'ev_security_log',
    code: 'LOG-03',
    title: 'Étoile Security Terminal Printout',
    category: 'log',
    timestamp: 'Oct 18 · 21:40 – 21:52',
    location: 'Security Control Room',
    summary: 'Cameras 04 & 07 entered a 12-minute Maintenance Loop authorized by Badge #ES-01.',
    detailText:
      'Elias Sterling claimed an automated firmware update caused the gap. However, the system log stamps a manual override keystroke from Badge #ES-01 (Elias Sterling) at 21:40:09.',
    authenticText: 'CAM-04 / CAM-07: MANUAL LOOP · AUTH: BADGE #ES-01 · DURATION: 12m 04s',
    linkedSuspects: ['elias', 'vivienne'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 66, y: 9, rotation: -1.1 },
  },
  {
    id: 'ev_audio',
    code: 'AUD-04',
    title: 'Courtyard Terrace Audio Capture',
    category: 'audio',
    timestamp: 'Oct 18 · 21:51',
    location: 'Mezzanine Courtyard Mic',
    summary: '14-second ambient capture: freight door clank, hurried footsteps, whispered voice, and a startled gasp.',
    detailText:
      'Recorded automatically when the courtyard acoustic sensor peaked at 64 dB. Whispered male voice says: "Tube is sealed, stay off the stairs." Followed by a sharp female gasp near the balcony.',
    authenticText: '21:51:12 — Freight latch · "Tube is sealed, stay off the stairs." · Terrace gasp',
    linkedSuspects: ['adrian', 'isabelle'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 10, y: 46, rotation: 1.9 },
  },
  {
    id: 'ev_invitation',
    code: 'DOC-05',
    title: 'Torn Gala Invitation & Pencil Note',
    category: 'document',
    timestamp: 'Oct 18 · 21:50',
    location: 'Mezzanine Ash Urn',
    summary: 'Half of an embossed VIP invitation bearing hasty graphite handwriting signed "I.H."',
    detailText:
      'Recovered from the brass planter on the mezzanine terrace. Back reads: "Rear terrace at 21:50. Do not let them move the Delacroix — I.H." Places Isabelle directly above the freight stairs.',
    authenticText: 'Gala Card #019 (Isabelle Hart) · "Rear terrace at 21:50 — I.H."',
    linkedSuspects: ['isabelle', 'vivienne'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 39, y: 44, rotation: -2.2 },
  },
  {
    id: 'ev_guest_list',
    code: 'DOC-06',
    title: 'Private Exhibition Guest Ledger',
    category: 'document',
    timestamp: 'Oct 18 · 19:30 – 22:05',
    location: 'Foyer Reception Desk',
    summary: 'Concierge arrival notes: Celeste brought a diplomatic courier case; Vivienne left salon at 20:45.',
    detailText:
      'Doorman annotated arrival times and coat-check items. Notes Celeste Moreau refused to check a 110cm leather courier cylinder; also logs Adrian Vale arriving at 17:45 with no exit stamp.',
    authenticText: 'C. Moreau: Retained 110cm cylinder case · A. Vale: Entered 17:45, No Exit Logged',
    linkedSuspects: ['celeste', 'adrian', 'vivienne'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 69, y: 45, rotation: 1.1 },
  },
  {
    id: 'ev_restoration_photo',
    code: 'EXH-07',
    title: 'Pre-Gala Restoration Polaroid',
    category: 'photograph',
    timestamp: 'Oct 15 · 16:20',
    location: 'Restoration Atelier',
    summary: 'Polaroid showing Adrian Vale calibrating the hidden brass release clip behind "The Last Light".',
    detailText:
      'Found tucked inside the conservation binder. Proves Adrian personally installed and mapped the quick-release frame clip three days prior—allowing silent extraction without tripping the wall sensor.',
    authenticText: 'Oct 15 Polaroid · A. Vale demonstrating frame-tension bypass clip',
    linkedSuspects: ['adrian'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 18, y: 74, rotation: -1.5 },
    discoveryHint: 'Inspect the Hall B Crime Scene or press Adrian about his conservation work.',
  },
  {
    id: 'ev_maintenance',
    code: 'LOG-08',
    title: 'Basement Humidity Override Log',
    category: 'log',
    timestamp: 'Oct 18 · 21:38',
    location: 'Vault 2 Climate Panel',
    summary: 'Manual humidity spike alarm triggered from Restoration Terminal 02 two minutes before CCTV blackout.',
    detailText:
      'A false critical-humidity alert in Sub-Basement Vault 2 forced Security Director Sterling down two flights of stairs at 21:39. The command originated locally from Terminal 02 inside the Restoration Wing.',
    authenticText: '21:38:04 · VAULT-2 CRITICAL HUMIDITY OVERRIDE · ORIGIN: TERM-02 (RESTORATION)',
    linkedSuspects: ['adrian', 'elias'],
    discovered: false,
    isImportant: false,
    boardPosition: { x: 48, y: 73, rotation: 1.6 },
    discoveryHint: 'Challenge Elias on what pulled him away at 21:40 or inspect the Security Log.',
  },
  {
    id: 'ev_letter',
    code: 'FIN-09',
    title: 'Crédit Parisien Foreclosure & Draft Option',
    category: 'financial',
    timestamp: 'Oct 14 · Confidential',
    location: "Vivienne's Locked Desk Drawer",
    summary: 'Final bank seizure notice for €1.92M due Oct 25, clipped to a private sale option initialed "C.M."',
    detailText:
      'The Étoile Gallery is days from insolvency. Vivienne pledged "The Last Light" as bank collateral while simultaneously negotiating an off-book sale option with Celeste Moreau.',
    authenticText: 'FINAL DEMAND: €1,920,000 DUE OCT 25 · Attached Option: "C.M. / V.L."',
    linkedSuspects: ['vivienne', 'celeste'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 75, y: 72, rotation: -1.4 },
    discoveryHint: 'Question Vivienne about gallery finances or Celeste about her private deal.',
  },
  {
    id: 'ev_transaction',
    code: 'FIN-10',
    title: 'Zurich Escrow Wire Confirmation',
    category: 'financial',
    timestamp: 'Oct 17 · 14:05',
    location: 'Private Courier Envelope',
    summary: '€650,000 wire from Moreau Holdings Ltd. to numbered Swiss restoration account CH-4491-VALE.',
    detailText:
      'Dated 24 hours before the exhibition. Celeste Moreau wired €650,000 labeled "Private Conservation Retainer" to an offshore account tied to Adrian Vale—the exact payoff to extract the painting.',
    authenticText: 'FROM: Moreau Holdings Ltd. · TO: CH-4491-VALE · AMOUNT: €650,000.00',
    linkedSuspects: ['celeste', 'adrian'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 53, y: 24, rotation: 2.1 },
    discoveryHint: 'Press Celeste on her courier case or Vivienne on who wanted the painting.',
  },
];

export const CONTRADICTIONS: ContradictionDefinition[] = [
  {
    id: 'con_alibi_receipt',
    pair: ['ev_receipt', 'ev_guest_list'],
    title: 'Fabricated Departure Alibi',
    suspectId: 'adrian',
    summary:
      'Adrian insists he left at 20:30 for the train, yet the Guest Ledger shows no exit and he signed out solvent & tension key #4 at 21:14.',
    timelineAnchor: '21:14',
    journalEntry:
      'Contradiction Exposed: Adrian Vale was inside the Restoration Wing at 21:14 despite claiming a 20:30 departure.',
  },
  {
    id: 'con_diversion_loop',
    pair: ['ev_security_log', 'ev_maintenance'],
    title: 'Engineered 12-Minute Blackout',
    suspectId: 'elias',
    summary:
      'A false humidity override from the Restoration Wing at 21:38 pulled Elias underground, followed two minutes later by his manual 21:40 camera loop.',
    timelineAnchor: '21:38 – 21:52',
    journalEntry:
      'Contradiction Exposed: The 21:40 CCTV gap was not a firmware patch—Elias manually looped Cameras 04 & 07 while responding to a Restoration Wing override.',
  },
  {
    id: 'con_frame_bypass',
    pair: ['ev_crime_scene', 'ev_restoration_photo'],
    title: 'Insider Frame-Sensor Extraction',
    suspectId: 'adrian',
    summary:
      'Hall B shows zero forced entry because the canvas was released from the exact brass clip Adrian photographed installing on October 15.',
    timelineAnchor: '21:44',
    journalEntry:
      'Contradiction Exposed: Only Adrian Vale possessed the tension-key geometry shown in his Oct 15 Polaroid to unclip the painting silently.',
  },
  {
    id: 'con_terrace_witness',
    pair: ['ev_audio', 'ev_invitation'],
    title: 'Silent Witness on the Mezzanine',
    suspectId: 'isabelle',
    summary:
      'Isabelle claimed she never left the sculpture alcove, yet her torn note places her on the rear terrace at 21:50—matching the gasp on the 21:51 audio recording.',
    timelineAnchor: '21:51',
    journalEntry:
      'Contradiction Exposed: Isabelle Hart stood on the rear terrace at 21:51 and heard/saw Adrian carrying the sealed canvas tube down the freight stairs.',
  },
  {
    id: 'con_hidden_commission',
    pair: ['ev_letter', 'ev_transaction'],
    title: 'Insolvency & Offshore Commission',
    suspectId: 'celeste',
    summary:
      'Vivienne concealed €1.92M in debt while drafting a secret sale to Celeste; when Vivienne stalled, Celeste wired €650,000 directly to Adrian Vale.',
    timelineAnchor: 'Oct 17 · 14:05',
    journalEntry:
      'Contradiction Exposed: Celeste Moreau financed Adrian Vale (€650,000 Zurich wire) to extract the painting amid Vivienne Laurent’s foreclosure crisis.',
  },
];

export const AUDIO_SEGMENTS: AudioSegment[] = [
  {
    id: 'seg_rain',
    label: '01 · Rain & Salon Jazz',
    timeRange: '00:00 – 00:04',
    durationSec: 3.5,
    speaker: 'Ambient Courtyard',
    transcript: '[Steady Parisian rain on slate; muffled quartet saxophone from Main Salon]',
    waveformPeaks: [18, 24, 21, 29, 22, 19, 25, 28, 20, 17, 23, 26],
    freqBase: 196,
  },
  {
    id: 'seg_latch',
    label: '02 · Freight Latch & Steps',
    timeRange: '00:04 – 00:08',
    durationSec: 3.5,
    speaker: 'Service Stairwell',
    transcript: '[Heavy iron bolt slides open; brisk leather soles descending stone steps]',
    waveformPeaks: [26, 72, 48, 34, 65, 31, 61, 29, 58, 36, 54, 28],
    freqBase: 261.6,
  },
  {
    id: 'seg_whisper',
    label: '03 · Whispered Exchange',
    timeRange: '00:08 – 00:11',
    durationSec: 3.2,
    speaker: 'Male Whisper (Adrian)',
    transcript: '"Tube is sealed—keep off the courtyard stairs until eleven."',
    waveformPeaks: [35, 52, 68, 79, 61, 44, 73, 84, 59, 41, 63, 47],
    freqBase: 329.6,
  },
  {
    id: 'seg_gasp',
    label: '04 · Terrace Gasp',
    timeRange: '00:11 – 00:14',
    durationSec: 3.0,
    speaker: 'Female Breath (Isabelle)',
    transcript: '[Sharp intake of breath above mezzanine rail; rapid retreating heels]',
    waveformPeaks: [22, 88, 64, 30, 56, 44, 39, 31, 24, 18, 14, 12],
    freqBase: 392,
  },
];

export const INITIAL_SUSPECTS: Record<SuspectId, SuspectState> = {
  vivienne: {
    id: 'vivienne',
    name: 'Vivienne Laurent',
    role: 'The Gallery Owner',
    age: 45,
    portraitUrl: PORTRAIT_PATHS.vivienne,
    bio: 'Third-generation Parisian gallerist whose poised composure masks ruthless pragmatism. She curated the Étoile Gala to save her family’s tarnished house.',
    relationshipToArtwork: 'Legal custodian and seller of "The Last Light".',
    publicPersonality: 'Immaculately poised, sharp-tongued, commanding, fiercely protective of reputation.',
    claimedAlibi: 'Hosting patrons in the Main Salon from 20:00 until discovering the empty frame at 22:05.',
    hiddenSecret: 'The Étoile Gallery owes €1.92M to Crédit Parisien with seizure set for Oct 25; she avoided calling police to prevent an audit of double-pledged collateral.',
    privateMotive: 'Needed liquidity by Monday morning—and briefly considered staging an insurance loss or private off-book sale.',
    stress: 22,
    trust: 45,
    suspicion: 40,
    emotionalState: 'Composed & Guarded',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'No questioning recorded yet.',
    messages: [
      {
        id: 'msg_v_init',
        role: 'suspect',
        text: 'You were retained for discretion, Detective—not to turn my salon into a spectacle. Our perimeter is immaculate. Find the painting before dawn, and keep the prefecture out of my corridors.',
        timestamp: '22:35',
        stressAfter: 22,
        emotionalState: 'Composed & Guarded',
      },
    ],
  },
  adrian: {
    id: 'adrian',
    name: 'Adrian Vale',
    role: 'The Art Restorer',
    age: 38,
    portraitUrl: PORTRAIT_PATHS.adrian,
    bio: 'Soft-spoken conservation prodigy trained in Antwerp. Trusted with the delicate varnish work on "The Last Light" ahead of tonight’s private unveiling.',
    relationshipToArtwork: 'Lead conservator with exclusive workshop keycard access.',
    publicPersonality: 'Quiet, scholarly, meticulous, chooses every syllable with clinical care.',
    claimedAlibi: 'Completed varnish inspection at 18:00, packed his satchel, and departed the gallery at 20:30 sharp.',
    hiddenSecret: 'He stayed in the Restoration Wing past 21:14, triggered the 21:38 humidity override, unclipped the canvas during the camera gap, and accepted a €650,000 Zurich commission.',
    privateMotive: 'Desperate to clear catastrophic family debts and convinced Vivienne’s imminent bankruptcy would bury the Delacroix in bank vaults.',
    stress: 18,
    trust: 55,
    suspicion: 25,
    emotionalState: 'Calm & Measured',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'No questioning recorded yet.',
    messages: [
      {
        id: 'msg_a_init',
        role: 'suspect',
        text: 'Terrible business, Detective. A luminist canvas of that fragility cannot simply be rolled like newsprint. I finished my final varnish check before dinner and left at eight-thirty.',
        timestamp: '22:38',
        stressAfter: 18,
        emotionalState: 'Calm & Measured',
      },
    ],
  },
  celeste: {
    id: 'celeste',
    name: 'Celeste Moreau',
    role: 'The Art Collector',
    age: 52,
    portraitUrl: PORTRAIT_PATHS.celeste,
    bio: 'Heiress to an industrial shipping fortune and patron of private European salons. Known for acquiring coveted works before they ever reach public auction.',
    relationshipToArtwork: 'Obsessive prospective buyer who tried to purchase the piece privately.',
    publicPersonality: 'Velvet-voiced, aristocratic, subtly intimidating, enjoys testing people’s price.',
    claimedAlibi: 'Remained in the Main Salon and champagne conservatory from 19:45 until Vivienne summoned her at 22:05.',
    hiddenSecret: 'Wired €650,000 from Moreau Holdings to Adrian Vale’s Swiss escrow account on Oct 17 and brought a 110cm diplomatic courier tube to spirit the canvas away.',
    privateMotive: 'Determined to own "The Last Light" off-record after Vivienne stalled on their private option.',
    stress: 15,
    trust: 40,
    suspicion: 45,
    emotionalState: 'Amused & Detached',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'No questioning recorded yet.',
    messages: [
      {
        id: 'msg_c_init',
        role: 'suspect',
        text: 'How theatrical. Vivienne charges champagne prices for a gallery that cannot even guard a single stretcher frame. Ask your questions, Detective—I have an early flight to Geneva.',
        timestamp: '22:41',
        stressAfter: 15,
        emotionalState: 'Amused & Detached',
      },
    ],
  },
  elias: {
    id: 'elias',
    name: 'Elias Sterling',
    role: 'The Security Director',
    age: 44,
    portraitUrl: PORTRAIT_PATHS.elias,
    bio: 'Former diplomatic security officer hired three years ago to modernize the Étoile’s vaults and laser grid. Rigidly disciplined on the surface.',
    relationshipToArtwork: 'Custodian of all CCTV feeds, badge logs, and vault climate overrides.',
    publicPersonality: 'Terse, disciplined, defensive about protocol, allergic to improvisation.',
    claimedAlibi: 'Patrolling the ground-floor corridors all evening; attributes the 21:40 camera gap to an automated software patch.',
    hiddenSecret: 'Manually looped Cameras 04 & 07 from 21:40 to 21:52 while racing to the basement humidity alarm—and took a €15,000 "discretion retainer" from Celeste’s agent to delay official reporting.',
    privateMotive: 'Hiding his lapse in protocol and the bribe he took believing it only covered an off-hours private viewing.',
    stress: 28,
    trust: 35,
    suspicion: 50,
    emotionalState: 'Rigid & Defensive',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'No questioning recorded yet.',
    messages: [
      {
        id: 'msg_e_init',
        role: 'suspect',
        text: 'My protocols are sound. Every door seal held, every motion corridor logged green. If there was a flicker on Corridor Four, it was scheduled firmware maintenance—nothing more.',
        timestamp: '22:44',
        stressAfter: 28,
        emotionalState: 'Rigid & Defensive',
      },
    ],
  },
  isabelle: {
    id: 'isabelle',
    name: 'Isabelle Hart',
    role: 'The Guest Artist',
    age: 29,
    portraitUrl: PORTRAIT_PATHS.isabelle,
    bio: 'Acclaimed young oil painter exhibiting two nocturnal studies in the side wing—and secretly the great-niece of "The Last Light" painter, Henri Delacroix.',
    relationshipToArtwork: 'Descendant of the original artist; believes the work belongs to her family estate.',
    publicPersonality: 'Perceptive, high-strung, artistic, watches rooms from the shadows.',
    claimedAlibi: 'Spent the entire evening sketching and talking near the bronze sculpture alcove.',
    hiddenSecret: 'Stepped onto the mezzanine rear terrace at 21:50 to intercept Vivienne and instead witnessed Adrian Vale slip out the freight stairs with a brass-capped canvas tube at 21:51.',
    privateMotive: 'Terrified that revealing her family claim to the Delacroix would immediately frame her as the prime suspect.',
    stress: 36,
    trust: 50,
    suspicion: 35,
    emotionalState: 'Restless & Vigilant',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'No questioning recorded yet.',
    messages: [
      {
        id: 'msg_i_init',
        role: 'suspect',
        text: 'Everyone in that room looks at paintings like balance sheets. I stayed by the bronzes, kept to myself. You shouldn’t trust anyone who owns a key to this building.',
        timestamp: '22:47',
        stressAfter: 36,
        emotionalState: 'Restless & Vigilant',
      },
    ],
  },
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl_1745',
    time: '17:45',
    title: 'Restorer Check-In',
    category: 'official',
    suspectId: 'adrian',
    description: 'Adrian Vale checks into the Restoration Wing ahead of the gala.',
  },
  {
    id: 'tl_1930',
    time: '19:30',
    title: 'Étoile Gala Doors Open',
    category: 'official',
    description: 'VIP reception opens. Guest ledger notes Celeste Moreau retains a 110cm leather courier cylinder.',
  },
  {
    id: 'tl_2030',
    time: '20:30',
    title: "Adrian's Claimed Departure",
    category: 'claimed',
    suspectId: 'adrian',
    claimedLocation: '20:45 Regional Train Home',
    description: 'Adrian Vale claims he finished varnish checks, packed up, and exited the building.',
  },
  {
    id: 'tl_2045',
    time: '20:45',
    title: 'Private Office Meeting',
    category: 'official',
    suspectId: 'vivienne',
    description: 'Reception log notes Vivienne Laurent slipping into her private office with Celeste Moreau.',
  },
  {
    id: 'tl_2114',
    time: '21:14',
    title: 'Solvent & Tension Key Signed Out',
    category: 'contradiction',
    suspectId: 'adrian',
    claimedLocation: 'Supposedly on train',
    actualEvent: 'Signed Restoration Receipt for Dammar solvent & Tension Key #4',
    description: 'Contradicts Adrian’s 20:30 departure alibi—placing him inside the wing 44 minutes later.',
    unlockedByContradictionId: 'con_alibi_receipt',
  },
  {
    id: 'tl_2138',
    time: '21:38',
    title: 'Vault 2 Humidity Override',
    category: 'official',
    suspectId: 'elias',
    description: 'Manual humidity spike alarm triggered from Restoration Terminal 02, pulling Elias to the sub-basement.',
    unlockedByEvidenceId: 'ev_maintenance',
  },
  {
    id: 'tl_2140',
    time: '21:40 – 21:52',
    title: '12-Minute CCTV Blackout',
    category: 'contradiction',
    suspectId: 'elias',
    claimedLocation: 'Automated firmware update',
    actualEvent: 'Manual camera loop authorized by Badge #ES-01 (Elias Sterling)',
    description: 'Cameras 04 & 07 looped during the exact extraction window in Hall B.',
    unlockedByContradictionId: 'con_diversion_loop',
  },
  {
    id: 'tl_2144',
    time: '21:44',
    title: 'Silent Frame Extraction',
    category: 'contradiction',
    suspectId: 'adrian',
    actualEvent: '"The Last Light" unclipped via rear brass bracket without tripping sensors',
    description: 'Executed using the quick-release geometry from Adrian’s Oct 15 restoration Polaroid.',
    unlockedByContradictionId: 'con_frame_bypass',
  },
  {
    id: 'tl_2151',
    time: '21:51',
    title: 'Freight Stairs & Terrace Witness',
    category: 'contradiction',
    suspectId: 'isabelle',
    claimedLocation: 'Sculpture Alcove',
    actualEvent: 'Heard freight latch & witnessed Adrian carrying the canvas tube',
    description: 'Courtyard mic captures Adrian’s whisper and Isabelle’s startled gasp from the mezzanine.',
    unlockedByContradictionId: 'con_terrace_witness',
  },
  {
    id: 'tl_2205',
    time: '22:05',
    title: 'The Empty Frame Discovered',
    category: 'official',
    suspectId: 'vivienne',
    description: 'Vivienne brings Celeste for a private viewing and discovers the empty gilt frame.',
  },
];

export const INITIAL_STICKY_NOTES: StickyNote[] = [
  {
    id: 'note_1',
    text: 'Check 21:14 receipt against Adrian’s train alibi — 44 min discrepancy!',
    color: 'ivory',
    x: 5,
    y: 70,
    rotation: -2.5,
  },
  {
    id: 'note_2',
    text: 'Why did Vivienne refuse to call the prefecture? Follow the money.',
    color: 'rose',
    x: 68,
    y: 72,
    rotation: 2.1,
  },
];

export const INITIAL_JOURNAL: JournalEntry[] = [
  {
    id: 'j_init_1',
    tab: 'case_notes',
    title: 'Briefing: The Étoile Gallery Heist',
    body: 'Retained privately at 22:30 by Vivienne Laurent after "The Last Light" (Henri Delacroix, 1894) vanished from Hall B during a closed VIP gala. No broken glass, no forced entry. Five insiders had motive or proximity.',
    createdAt: '22:30',
    isAutoLogged: true,
  },
  {
    id: 'j_init_2',
    tab: 'unanswered_questions',
    title: 'Open Leads to Verify',
    body: '1. Why did Adrian sign a stores receipt at 21:14 if he left at 20:30?\n2. Who actually triggered the 12-minute loop on Cameras 04 & 07?\n3. What was Celeste Moreau carrying in her 110cm courier cylinder?',
    createdAt: '22:32',
    isAutoLogged: true,
  },
];

export const ACCUSATION_MOTIVES = [
  {
    id: 'motive_debt_commission',
    label: 'Accepted a €650,000 clandestine commission to pay off debts before gallery foreclosure',
  },
  {
    id: 'motive_insurance_fraud',
    label: 'Staged an insurance disappearance to rescue the gallery from bankruptcy',
  },
  {
    id: 'motive_family_reclaim',
    label: 'Reclaimed a family heirloom believed stolen during wartime provenance',
  },
  {
    id: 'motive_blackmail',
    label: 'Stole the painting as leverage over a rival collector',
  },
];

export const ACCUSATION_METHODS = [
  {
    id: 'method_bypass_loop',
    label: 'Triggered a false climate alarm at 21:38, unclipped the frame bracket during the 21:40 camera loop, and exited via freight stairs in a canvas tube',
  },
  {
    id: 'method_duplicate_key',
    label: 'Used a master security pass at midnight after the guests departed',
  },
  {
    id: 'method_courier_swap',
    label: 'Walked directly out the front foyer during the champagne toast',
  },
];

export function createInitialGameState(): GameState {
  return {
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
  };
}

export function evaluateAccusation(
  state: GameState,
  accusedId: SuspectId,
  motiveId: string,
  methodId: string,
  evidenceIds: string[]
): CaseOutcome {
  const discoveredCount = state.evidence.filter((e) => e.discovered).length;
  const contradictionCount = state.discoveredContradictionIds.length;
  const forgedUsed = evidenceIds.some((id) =>
    state.forgedEvidence.some((f) => f.id === id)
  );

  const keyAuthenticIds = new Set([
    'ev_receipt',
    'ev_restoration_photo',
    'ev_audio',
    'ev_transaction',
    'ev_maintenance',
    'ev_security_log',
  ]);
  const strongAuthenticCount = evidenceIds.filter((id) =>
    keyAuthenticIds.has(id)
  ).length;

  const isCorrectCulprit = accusedId === 'adrian';
  const isCorrectMotive = motiveId === 'motive_debt_commission';
  const isCorrectMethod = methodId === 'method_bypass_loop';

  const cluesMissed = state.evidence
    .filter((e) => !e.discovered)
    .map((e) => `${e.title} (${e.code})`);

  const bluffsAttempted = state.forgedEvidence.reduce(
    (acc, f) => acc + f.timesPresented,
    0
  );

  const bluffReport =
    state.forgedEvidence.length === 0
      ? 'You kept your dossier strictly forensic—no forged documents or spliced tapes were entered into play.'
      : `You fabricated ${state.forgedEvidence.length} piece(s) of forged evidence and deployed ${bluffsAttempted} interrogation bluff(s).`;

  const whatReallyHappened =
    'Three days before the gala, conservator Adrian Vale mapped the frame’s brass tension clip. Facing ruinous debt—and aware Vivienne Laurent’s Étoile Gallery faced bank seizure on Oct 25—Adrian accepted €650,000 via Zurich escrow from collector Celeste Moreau. At 21:14 he signed out solvent; at 21:38 he triggered a false basement humidity alarm, slipping out during Security Director Sterling’s 12-minute manual camera loop with "The Last Light" sealed inside a canvas tube, passing unseen beneath guest artist Isabelle Hart on the rear terrace.';

  if (!isCorrectCulprit) {
    const accusedName = state.suspects[accusedId].name;
    return {
      ending: 'wrongful_accusation',
      title: 'Wrongful Accusation',
      subtitle: `${accusedName} was detained while the true thief boarded the morning train.`,
      rating: 'Rank C · Compromised Inquiry',
      score: Math.max(20, discoveredCount * 4 + contradictionCount * 5),
      accusedSuspectId: accusedId,
      motiveChosen: motiveId,
      methodChosen: methodId,
      evidenceUsedIds: evidenceIds,
      usedForgery: forgedUsed,
      summary: `While ${accusedName} concealed damaging secrets of their own, they did not unclip "The Last Light" from Hall B. By 06:00, Adrian Vale and the rolled canvas had vanished across the Swiss border.`,
      whatReallyHappened,
      cluesMissed,
      bluffReport,
      completedAt: new Date().toISOString(),
    };
  }

  if (forgedUsed) {
    return {
      ending: 'dangerous_deception',
      title: 'Dangerous Deception',
      subtitle: 'You caught the right man—by corrupting the very evidence that condemned him.',
      rating: 'Rank A- · The Alibi Forger',
      score: Math.min(94, 68 + contradictionCount * 5 + strongAuthenticCount * 4),
      accusedSuspectId: accusedId,
      motiveChosen: motiveId,
      methodChosen: methodId,
      evidenceUsedIds: evidenceIds,
      usedForgery: true,
      summary:
        'Adrian Vale broke under confrontation and confessed to extracting the Delacroix, yet your reliance on forged evidence hangs over the tribunal. Vivienne recovers her canvas, though she wonders what else you altered in the dark.',
      whatReallyHappened,
      cluesMissed,
      bluffReport,
      completedAt: new Date().toISOString(),
    };
  }

  if (isCorrectMotive && isCorrectMethod && strongAuthenticCount >= 2 && contradictionCount >= 2) {
    return {
      ending: 'perfect_investigation',
      title: 'Perfect Investigation',
      subtitle: 'Every thread pulled tight. Adrian Vale and Celeste Moreau’s conspiracy collapsed in full.',
      rating: 'Rank S · Master Investigator',
      score: Math.min(100, 75 + contradictionCount * 4 + Math.min(discoveredCount, 10)),
      accusedSuspectId: accusedId,
      motiveChosen: motiveId,
      methodChosen: methodId,
      evidenceUsedIds: evidenceIds,
      usedForgery: false,
      summary:
        'With surgical precision, you dismantled Adrian Vale’s 20:30 train alibi, traced the 21:38 humidity diversion, corroborated Isabelle’s terrace witness audio, and exposed Celeste’s €650,000 Zurich wire. "The Last Light" was recovered intact before sunrise.',
      whatReallyHappened,
      cluesMissed,
      bluffReport,
      completedAt: new Date().toISOString(),
    };
  }

  return {
    ending: 'incomplete_victory',
    title: 'Incomplete Victory',
    subtitle: 'You named the true culprit, though gaps in the dossier let his co-conspirator slip away.',
    rating: 'Rank B · Partial Recovery',
    score: Math.min(82, 52 + strongAuthenticCount * 6 + contradictionCount * 4),
    accusedSuspectId: accusedId,
    motiveChosen: motiveId,
    methodChosen: methodId,
    evidenceUsedIds: evidenceIds,
    usedForgery: false,
    summary:
      'Adrian Vale was cornered and the canvas recovered in his atelier locker, yet insufficient corroboration on motive or method allowed Celeste Moreau’s Zurich lawyers to distance her from the theft.',
    whatReallyHappened,
    cluesMissed,
    bluffReport,
    completedAt: new Date().toISOString(),
  };
}
