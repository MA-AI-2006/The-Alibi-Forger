import {
  CaseForgeryTemplate,
  CaseOutcome,
  ContradictionDefinition,
  EvidenceItem,
  GameState,
  JournalEntry,
  LocationDef,
  StickyNote,
  SuspectId,
  SuspectState,
  TimelineEvent,
} from '../types/game';
import { CASE_PORTRAITS } from '../utils/portraitPlates';

export const CASE002_COVER_IMAGE = '/assets/aistudio/image_e5e879e9.png';

export const CASE002_LOCATIONS: LocationDef[] = [
  {
    id: 'loc2_first_class',
    name: 'First-Class Compartment 4A & 4B',
    code: 'CAR 04 · BERTHS A–B',
    subtitle: 'Eleanor Whitmore’s private cabin & adjacent Berth 4B',
    atmosphere:
      'Mahogany paneling, frost-rimed brass window latches, and the leather diplomatic pouch strap still buckled to the luggage rack.',
    lightingMood: 'Dim amber sconce swaying with wind gusts outside Simplon Pass',
    hotspots: [
      {
        id: 'hs2_blotter',
        label: 'Inspect Writing Blotter in 4A',
        detail:
          'Underneath a velvet blotter sits a penciled margin note in diplomatic shorthand, along with faint graphite indentations of a 4-digit padlock code.',
        clueNote: 'Note mentions an internal Milan dispatch recall.',
        unlocksEvidenceId: 'ev2_comp_note',
      },
      {
        id: 'hs2_berth_wall',
        label: 'Check Connecting Partition (4A / 4B)',
        detail:
          'Berth 4B smells faintly of Havana cigars and cologne—not Professor Weiss’s pipe tobacco. A freshly scratched brass latch connects the washroom alcove.',
        clueNote: 'Confirms Sebastian Crowe occupied Berth 4B right beside Eleanor.',
      },
    ],
  },
  {
    id: 'loc2_second_class',
    name: 'Second-Class Corridor',
    code: 'CAR 04 · PASSAGE',
    subtitle: 'Narrow oak-trimmed corridor linking sleeping berths to the Dining Car',
    atmosphere:
      'Snowflakes hiss against the vestibule door; damp boot prints trail from the center vestibule toward the rear Luggage Compartment.',
    lightingMood: 'Cold blue Alpine moonlight filtering past frosted glass',
    hotspots: [
      {
        id: 'hs2_vestibule_floor',
        label: 'Examine Carpet Runner by Vestibule',
        detail:
          'Half-tucked beneath the brass stair trim lies a torn Lausanne–Milan ticket stub carrying reversed carbon smudges from a pocket notebook.',
        clueNote: 'Someone memorized or transcribed a combination onto a ticket margin.',
      },
      {
        id: 'hs2_flash_bulb',
        label: 'Inspect Spent Magnesium Flash Bulb',
        detail:
          'A pocket camera flash cartridge dropped near the linen closet points toward Amelie Laurent’s nocturnal corridor vantage.',
        clueNote: 'Amelie photographed movement in Car 4 around the 22:55 tunnel halt.',
        unlocksEvidenceId: 'ev2_witness_stmt',
      },
    ],
  },
  {
    id: 'loc2_dining',
    name: 'Dining Carriage',
    code: 'CAR 05 · SALON-RESTAURANT',
    subtitle: 'White linen tables still half-cleared after the 21:30 Alpine storm halt',
    atmosphere:
      'Silver coffee pots rattle gently on crystal trays. A ledger of 21:40 table chits sits open beside the maître d’ stand.',
    lightingMood: 'Warm shaded table lamps casting sharp pools across white damask',
    hotspots: [
      {
        id: 'hs2_table_chit',
        label: 'Review 21:40 Seating & Napkin Sketch',
        detail:
          'Tables 3 and 4 show Eleanor Whitmore and Professor Nikolai Weiss seated three feet apart at 21:40—close enough to watch a briefcase combination.',
        clueNote: 'Confirms Weiss sat directly behind Eleanor while she checked her satchel.',
      },
      {
        id: 'hs2_wine_corner',
        label: 'Check Rear Corner Booth',
        detail:
          'An uncorked Cognac glass and crumpled Swiss bank telegram draft indicate Sebastian Crowe left dinner early around 22:12.',
        clueNote: 'Places Crowe heading toward the Telegraph Room before the tunnel halt.',
      },
    ],
  },
  {
    id: 'loc2_telegraph',
    name: 'Telegraph Room',
    code: 'CAR 02 · SIGNAL DESK',
    subtitle: 'Cramped brass keyer booth at the forward end of the express',
    atmosphere:
      'Paper Morse tape spills across a green baize desk; the Simplon storm severed the overhead line shortly after 22:50.',
    lightingMood: 'Flickering battery lantern over coiled copper relays',
    hotspots: [
      {
        id: 'hs2_ribbon_spool',
        label: 'Inspect Paper Telegraph Ribbon Spool',
        detail:
          'The stamped hour-wheel reads 22:48, yet an un-inked dry punch perforation underneath clearly marks 22:18 for a second encrypted cipher line.',
        clueNote: 'Two messages went out at 22:18—one financial, one coded about the keybook.',
      },
      {
        id: 'hs2_cipher_scrap',
        label: 'Search Waste Bin Beneath Keyer',
        detail:
          'Among torn weather dispatches sits a scorched scrap of polyalphabetic letter-grid notation matching Treaty Annex IV.',
        clueNote: 'Proof a specialist tested the cipher grid aboard the train.',
        unlocksEvidenceId: 'ev2_cipher_fragment',
      },
    ],
  },
  {
    id: 'loc2_luggage',
    name: 'Luggage Compartment',
    code: 'CAR 03 · BAGGAGE VAN',
    subtitle: 'Locked steel trunks and numbered customs bins ahead of Car 04',
    atmosphere:
      'Heavy canvas mail sacks and iron racks. Bin #12 hangs slightly ajar with a snapped lead customs seal on the floorboards.',
    lightingMood: 'Harsh caged ceiling bulb swaying in freezing drafts',
    hotspots: [
      {
        id: 'hs2_bin_12',
        label: 'Inspect Luggage Bin #12 & Empty Satchel',
        detail:
          'Inside Bin #12 lies Eleanor’s empty 0.9 kg leather satchel shell—the heavy 1.5 kg bound cipher keybook was extracted cleanly.',
        clueNote: 'Only the cipher book was taken; the leather case was ditched here.',
      },
      {
        id: 'hs2_lock_cylinder',
        label: 'Test Bin #12 Brass Lock Bolt',
        detail:
          'Zero pick scratches appear on the lock cylinder—it was turned cleanly using Railway Master Brass Key #3.',
        clueNote: 'Whoever stashed the satchel used the Conductor Office master key.',
      },
    ],
  },
  {
    id: 'loc2_conductor',
    name: 'Conductor’s Office',
    code: 'CAR 04 · STEWARD CUBBY',
    subtitle: 'Viktor Halden’s narrow desk beside the forward car vestibule',
    atmosphere:
      'Pigeonholes stuffed with berth stubs, Swiss customs manifests, and an open brass key board missing Hook #3.',
    lightingMood: 'Shaded green glass desk lamp illuminating ink-stained manifests',
    hotspots: [
      {
        id: 'hs2_key_rack',
        label: 'Check Brass Key Board (Hook #3)',
        detail:
          'Hook #3 for Luggage Compartment Bins sits empty; grease dust shows it was lifted without signing the maintenance checkbook.',
        clueNote: 'Anyone passing Halden’s unlocked door during dinner could grab Key #3.',
      },
      {
        id: 'hs2_hidden_schedule',
        label: 'Lift Blotter Under Timetable Folio',
        detail:
          'Conductor Halden’s private pocket timetable has Berth 4B circled beside a scribbled "+2,500 CHF · Simplon Halt 22:55" margin note.',
        clueNote: 'Exposes Halden’s bribe from Crowe and confirms the 22:55 Simplon halt.',
        unlocksEvidenceId: 'ev2_timetable_annot',
      },
    ],
  },
  {
    id: 'loc2_observation',
    name: 'Observation Carriage',
    code: 'CAR 06 · REAR LOUNGE',
    subtitle: 'Curved panoramic glass lounge looking out onto swirling Simplon snowdrifts',
    atmosphere:
      'Velvet armchairs face white darkness. A leather-bound Milan dictionary sits beside Professor Weiss’s reading lamp.',
    lightingMood: 'Blue snow reflection mixed with low mahogany reading lamps',
    hotspots: [
      {
        id: 'hs2_dictionary',
        label: 'Inspect Professor Weiss’s Folio Dictionary',
        detail:
          'The gilded spine feels unusually stiff—slipped inside a razor-cut hollow pocket lies a folded Milan courier letter addressed to "N.W."',
        clueNote: 'Confirms a 400,000 CHF Milan offer for the Annex IV cipher keybook.',
        unlocksEvidenceId: 'ev2_hidden_corresp',
      },
      {
        id: 'hs2_snow_window',
        label: 'Check Rear Observation Platform Door',
        detail:
          'Heavy snowdrifts seal the rear brake door from outside—nobody boarded or leaped off the express after 22:45.',
        clueNote: 'Confirms the thief and cipher pages remain aboard the snowbound train.',
      },
    ],
  },
];

export const CASE002_EVIDENCE: EvidenceItem[] = [
  {
    id: 'ev2_satchel_inv',
    title: 'Diplomatic Satchel Inventory Record',
    code: 'INV-201',
    category: 'document',
    timestamp: '18:50 · Lausanne',
    location: 'First-Class Car 4A',
    summary: 'Ministry manifest: Satchel #DC-09 carries Annex IV cipher keybook (total weight 2.4 kg, intact Seal #S-884).',
    detailText:
      'Official Lausanne dispatch receipt signed by Eleanor Whitmore: leather satchel weight 0.9 kg, sealed Treaty Annex IV keybook 1.5 kg (2.4 kg combined), tamper-proof lead clasp #S-884.',
    authenticText:
      'MINISTRY COURIER LEDGER · SATCHEL #DC-09 · SEAL #S-884 INTACT · CONTENTS: ANNEX IV CIPHER BOOK (1.5 KG) · BEARER: E. WHITMORE.',
    linkedSuspects: ['eleanor', 'nikolai'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 4, y: 6, rotation: -1.5 },
  },
  {
    id: 'ev2_berth_receipts',
    title: 'Conflicting Berth Receipts (4B)',
    code: 'BER-202',
    category: 'receipt',
    timestamp: '19:10 · Car 4',
    location: 'Conductor’s Office',
    summary: 'Two contradictory slips assign Berth 4B to both Sebastian Crowe and Professor Weiss.',
    detailText:
      'Carbon duplicate shows Berth 4B originally booked for Prof. N. Weiss, then crossed out in pencil at 19:10 and reissued to S. Crowe while Weiss moved to 4C.',
    authenticText:
      'BERTH 4B RECEIPT DUPLICATE · ORIGINAL: N. WEISS -> OVERRIDE 19:10 BY V. HALDEN: REASSIGNED TO S. CROWE.',
    linkedSuspects: ['viktor', 'sebastian', 'nikolai'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 29, y: 7, rotation: 1.8 },
  },
  {
    id: 'ev2_telegraph_ribbon',
    title: 'Altered Telegraph Ribbon',
    code: 'TEL-203',
    category: 'log',
    timestamp: '22:18 -> 22:48',
    location: 'Telegraph Room',
    summary: 'Morse paper tape timestamped 22:48 over an erased 22:18 perforation, carrying two wires.',
    detailText:
      'First wire requests Zurich share liquidation (Crowe). Immediately behind it, a second coded burst reads: "KEYBOOK DETACHED AT HALT · MEET MILAN PLATFORM 3."',
    authenticText:
      'TAPE #09 · ORIG PUNCH 22:18 [STAMP ALTERED 22:48] · MSG-1: ZURICH BONDS (CROWE) · MSG-2: "KEYBOOK DETACHED AT HALT".',
    linkedSuspects: ['nikolai', 'viktor', 'sebastian'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 55, y: 8, rotation: -1.2 },
  },
  {
    id: 'ev2_torn_ticket',
    title: 'Torn Passenger Ticket Stub',
    code: 'TKT-204',
    category: 'document',
    timestamp: '21:55 · Corridor',
    location: 'Second-Class Corridor',
    summary: 'Ticket stub bearing smudged 4-digit padlock notation "4-7-1-9" in scholarly pencil hand.',
    detailText:
      'Found pressed into the Car 4 vestibule brass trim. Handwriting curls on the numerals "7" and "9" match academic Continental script rather than banking shorthand.',
    authenticText:
      'LAUSANNE-MILAN STUB #4419 · REVERSE PENCIL NOTE: "COMB. 4-7-1-9 (LEFT-RIGHT) · BIN 12".',
    linkedSuspects: ['nikolai', 'amelie'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 76, y: 12, rotation: 2.3 },
  },
  {
    id: 'ev2_comp_note',
    title: 'Handwritten Compartment Note',
    code: 'NTE-205',
    category: 'document',
    timestamp: '21:05 · Car 4A',
    location: 'First-Class Compartment 4A',
    summary: 'Hidden beneath 4A’s blotter: Eleanor’s hurried note fearing diplomatic recall in Milan.',
    detailText:
      'Written on Ministry stationery: "If Annex IV confirms my recall order, must verify before crossing Simplon." Explains why Eleanor herself broke Seal #S-884 early.',
    authenticText:
      'PRIV. NOTE (E. WHITMORE): "VERIFY MILAN RECALL DISPATCH BEFORE FRONTIER · DO NOT SHOW HALDEN."',
    linkedSuspects: ['eleanor'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 8, y: 40, rotation: 1.1 },
  },
  {
    id: 'ev2_maint_record',
    title: 'Railway Maintenance & Key Log',
    code: 'MNT-206',
    category: 'log',
    timestamp: '22:00 · Car 4',
    location: 'Conductor’s Office',
    summary: 'Master Brass Key #3 for Luggage Bin #12 missing from unlocked Conductor rack without sign-out.',
    detailText:
      'Conductor Halden’s log lists Master Key #3 present at 20:00 inspection, then absent at 23:10—no forced-entry marks appear on Luggage Bin #12.',
    authenticText:
      'KEY RACK LEDGER · HOOK #3 (LUGGAGE BINS 10-16) · UNLOGGED REMOVAL BETWEEN 20:00 AND 23:10.',
    linkedSuspects: ['viktor', 'nikolai'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 32, y: 42, rotation: -1.8 },
  },
  {
    id: 'ev2_damaged_seal',
    title: 'Damaged Luggage Seal & Empty Shell',
    code: 'SEL-207',
    category: 'photograph',
    timestamp: '23:12 · Car 3',
    location: 'Luggage Compartment',
    summary: 'Broken Seal #S-884 and empty 0.9 kg leather satchel locked inside Luggage Bin #12.',
    detailText:
      'Forensic inspection shows Seal #S-884 was snapped cleanly with scissors before 22:00, whereas Bin #12’s outer tag was torn later to hide the ditched satchel.',
    authenticText:
      'BIN #12 RECOVERY · EMPTY SATCHEL SHELL (0.9 KG) · ANNEX IV KEYBOOK (1.5 KG) EXTRACTED.',
    linkedSuspects: ['eleanor', 'nikolai'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 56, y: 43, rotation: 1.4 },
  },
  {
    id: 'ev2_dining_receipt',
    title: 'Dining-Car Service Receipt',
    code: 'DIN-208',
    category: 'receipt',
    timestamp: '21:40 · Car 5',
    location: 'Dining Carriage',
    summary: 'Dinner chit placing Nikolai Weiss at Table 4 directly behind Eleanor Whitmore’s satchel.',
    detailText:
      'Server note confirms Eleanor opened her briefcase clasp at 21:42 to check pocket notes while Professor Weiss sat facing her reflection in the carriage window.',
    authenticText:
      'DINING CAR CHIT #118 · 21:40 · TABLE 3: WHITMORE · TABLE 4: PROF. WEISS (OVERLOOKING WINDOW REFLECTION).',
    linkedSuspects: ['nikolai', 'eleanor'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 76, y: 45, rotation: -2.0 },
  },
  {
    id: 'ev2_cipher_fragment',
    title: 'Polyalphabetic Cipher Fragment',
    code: 'CIP-209',
    category: 'document',
    timestamp: '22:22 · Car 2',
    location: 'Telegraph Room',
    summary: 'Torn worksheet matching Treaty Annex IV cipher shifts—annotated in Nikolai Weiss’s handwriting.',
    detailText:
      'Found in the Telegraph Room waste bin: a 19-row polyalphabetic key reduction mapping Ministry diplomatic headers onto commercial Morse blocks.',
    authenticText:
      'CIPHER SCRAP · ANNEX IV SHIFT TABLE · MARGIN INITIALS: "N.W. — MILAN EXCHANGE".',
    linkedSuspects: ['nikolai'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 16, y: 69, rotation: -0.9 },
    discoveryHint: 'Search the Telegraph Room waste bin or press Professor Weiss on his cipher specialty.',
  },
  {
    id: 'ev2_witness_stmt',
    title: 'Amelie’s Contact Sheet & Witness Statement',
    code: 'WIT-210',
    category: 'photograph',
    timestamp: '23:02 · Car 3/4',
    location: 'Second-Class Corridor',
    summary: 'Candid negative showing Nikolai Weiss exiting the Luggage Van at 23:02 clutching a bulky folio.',
    detailText:
      'Journalist Amelie Laurent captured two exposures during the blizzard stop: one of Eleanor arguing with Halden (22:55), and a second of Weiss locking Bin #12 at 23:02.',
    authenticText:
      'ROLL #02 FRAME 14 · TIME 23:02 · SUBJECT: N. WEISS LOCKING LUGGAGE BIN #12 WITH BRASS KEY.',
    linkedSuspects: ['amelie', 'nikolai'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 40, y: 71, rotation: 1.5 },
    discoveryHint: 'Inspect the spent flash bulb in the Second-Class Corridor or press Amelie Laurent.',
  },
  {
    id: 'ev2_timetable_annot',
    title: 'Halden’s Annotated Timetable',
    code: 'TMB-211',
    category: 'financial',
    timestamp: '19:10 · Car 4',
    location: 'Conductor’s Office',
    summary: 'Pocket timetable linking Sebastian Crowe’s 2,500 CHF payment to the Berth 4B reassignment.',
    detailText:
      'Halden circled "4B -> CROWE (+2,500 CHF)" and logged the Simplon Pass snowslide warning at 22:55—explaining why Crowe lurked outside Eleanor’s door.',
    authenticText:
      'HALDEN POCKET SCHEDULE · "BERTH 4B TO CROWE · 2,500 CHF SETTLED · KEEP DISCREET."',
    linkedSuspects: ['viktor', 'sebastian'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 63, y: 70, rotation: -1.6 },
    discoveryHint: 'Check under Conductor Halden’s desk blotter or confront him about Berth 4B.',
  },
  {
    id: 'ev2_hidden_corresp',
    title: 'Milan Buyer Cipher Correspondence',
    code: 'COR-212',
    category: 'financial',
    timestamp: 'Nov 12 · Milan',
    location: 'Observation Carriage',
    summary: 'Coded letter concealed inside Weiss’s folio dictionary offering 400,000 CHF for Annex IV.',
    detailText:
      'Written on Milanese vellum: "Deliver complete Annex IV keybook at Simplon Express arrival; 400,000 CHF clears your Leipzig & Zurich debts immediately. Telegraph confirmation prior to tunnel."',
    authenticText:
      'TO N.W.: "400,000 CHF ESCROW UPON ANNEX IV KEYBOOK DELIVERY · TELEGRAPH HALT CONFIRMATION EN ROUTE."',
    linkedSuspects: ['nikolai'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 78, y: 72, rotation: 1.1 },
    discoveryHint: 'Inspect Professor Weiss’s folio dictionary in the Observation Carriage or press him with the cipher scrap.',
  },
];

export const CASE002_CONTRADICTIONS: ContradictionDefinition[] = [
  {
    id: 'c2_berth',
    pair: ['ev2_berth_receipts', 'ev2_timetable_annot'],
    title: 'Bribed Berth 4B Reassignment',
    suspectId: 'viktor',
    summary:
      'Halden’s pocket timetable proves Sebastian Crowe paid 2,500 CHF at 19:10 to take Berth 4B beside Eleanor—contradicting both Halden’s clean ledger claim and Crowe’s innocence.',
    timelineAnchor: '19:10 · Lausanne Departure',
    journalEntry:
      'Conductor Halden took 2,500 CHF from Sebastian Crowe to falsify Berth 4B’s assignment so Crowe could spy on Eleanor Whitmore.',
  },
  {
    id: 'c2_seal',
    pair: ['ev2_satchel_inv', 'ev2_damaged_seal'],
    title: 'Satchel Opened Early & Stripped of Keybook',
    suspectId: 'eleanor',
    summary:
      'Eleanor claimed Seal #S-884 stayed untouched, yet the satchel shell recovered in Bin #12 was cleanly cut early and stripped specifically of its 1.5 kg cipher book.',
    timelineAnchor: '21:05 & 23:02 · Car 4 -> Car 3',
    journalEntry:
      'Eleanor secretly broke Seal #S-884 earlier to verify her recall rumors, while the real thief later extracted only the 1.5 kg cipher keybook.',
  },
  {
    id: 'c2_dining',
    pair: ['ev2_dining_receipt', 'ev2_torn_ticket'],
    title: 'Combination Observed Over Dinner',
    suspectId: 'nikolai',
    summary:
      'Table 4 sat directly opposite Eleanor’s reflection at 21:40, and the torn ticket stub bears the copied 4-7-1-9 padlock digits in Nikolai Weiss’s scholarly script.',
    timelineAnchor: '21:40 · Dining Carriage',
    journalEntry:
      'Professor Weiss observed Eleanor’s satchel combination at 21:40 and wrote "4-7-1-9" onto a torn ticket margin.',
  },
  {
    id: 'c2_telegraph',
    pair: ['ev2_telegraph_ribbon', 'ev2_hidden_corresp'],
    title: '22:18 Telegraph Sent to Milan Buyer',
    suspectId: 'nikolai',
    summary:
      'The overwritten 22:18 telegraph ("KEYBOOK DETACHED AT HALT") directly fulfills the instructions in Professor Weiss’s concealed 400,000 CHF Milan offer.',
    timelineAnchor: '22:18 · Telegraph Room',
    journalEntry:
      'Someone altered the telegraph stamp to 22:48 to disguise Weiss’s 22:18 confirmation wire to his Milan buyer behind Crowe’s stock telegram.',
  },
  {
    id: 'c2_luggage',
    pair: ['ev2_maint_record', 'ev2_witness_stmt'],
    title: 'Master Key #3 Used at Luggage Bin #12',
    suspectId: 'nikolai',
    summary:
      'Amelie’s 23:02 photograph catches Professor Weiss locking Luggage Bin #12 using Conductor Halden’s missing Master Brass Key #3.',
    timelineAnchor: '23:02 · Luggage Compartment',
    journalEntry:
      'Weiss lifted Master Key #3 from the unguarded Conductor Office, extracted the cipher book during the 22:55 diversion, and locked the empty shell in Bin #12.',
  },
];

export const CASE002_SUSPECTS: Record<SuspectId, SuspectState> = {
  eleanor: {
    id: 'eleanor',
    name: 'Eleanor Whitmore',
    role: 'The Diplomat',
    age: 38,
    portraitUrl: CASE_PORTRAITS.eleanor,
    bio: 'Senior diplomatic secretary carrying Treaty Annex IV from Bern to the Milan consulate under sealed Ministry orders.',
    relationshipToArtwork: 'Official custodian of Diplomatic Cipher Satchel #DC-09.',
    publicPersonality: 'Poised, articulated precision, protective of Ministry protocol.',
    claimedAlibi:
      'I kept Compartment 4A bolted and never let the satchel out of my sight until the compartment was entered during the Simplon halt.',
    hiddenSecret:
      'Concealed an earlier personal breach at 21:05 when she cut Seal #S-884 herself to check whether her recall notice was inside.',
    privateMotive: 'Career preservation and terror of diplomatic disgrace.',
    stress: 26,
    trust: 45,
    suspicion: 22,
    emotionalState: 'Guardedly Poised',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Insists the satchel remained sealed until the blizzard halt.',
    messages: [
      {
        id: 'm2_el_1',
        role: 'suspect',
        text: 'This train is trapped in a blizzard half a mile from Italian jurisdiction. Whoever opened Compartment 4A knew precisely what that satchel held—and I expect discretion, not rumors.',
        timestamp: '23:20',
        stressAfter: 26,
        emotionalState: 'Guardedly Poised',
      },
    ],
  },
  viktor: {
    id: 'viktor',
    name: 'Viktor Halden',
    role: 'The Railway Conductor',
    age: 51,
    portraitUrl: CASE_PORTRAITS.viktor,
    bio: 'Twenty-year veteran chief conductor of the Lausanne–Milan line overseeing berth manifests, keys, and telegraph relays.',
    relationshipToArtwork: 'Controls passenger manifests, Master Brass Keys, and signal logs.',
    publicPersonality: 'Orderly and officious, bristling whenever railway bookkeeping is questioned.',
    claimedAlibi:
      'Every berth receipt matches Lausanne dispatch, and the 22:48 telegraph ribbon was merely my storm-delay bulletin.',
    hiddenSecret:
      'Accepted 2,500 CHF from Sebastian Crowe to secretly move him into Berth 4B and left Master Key #3 unattended while arguing at 22:55.',
    privateMotive: 'Covering up petty bribery and lax key custody.',
    stress: 30,
    trust: 42,
    suspicion: 35,
    emotionalState: 'Briskly Defensive',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Defends berth assignments and refuses blame for luggage key access.',
    messages: [
      {
        id: 'm2_vk_1',
        role: 'suspect',
        text: 'Simplon Pass is frozen solid, Inspector. My berth sheets were filed in Lausanne and nobody enters my signal desk without railway authority.',
        timestamp: '23:22',
        stressAfter: 30,
        emotionalState: 'Briskly Defensive',
      },
    ],
  },
  amelie: {
    id: 'amelie',
    name: 'Amelie Laurent',
    role: 'The Journalist',
    age: 29,
    portraitUrl: CASE_PORTRAITS.amelie,
    bio: 'Parisian investigative reporter boarding at Lausanne with a folding camera and shorthand press pass.',
    relationshipToArtwork: 'Tipped off anonymously that diplomatic secrets were moving on Car 4.',
    publicPersonality: 'Quick-witted, observant, charmingly evasive about sources.',
    claimedAlibi:
      'I am photographing snowplows and Alpine railway infrastructure for a winter magazine feature.',
    hiddenSecret:
      'Came aboard specifically tracking rumors of Eleanor’s diplomatic recall, and photographed Nikolai Weiss locking Luggage Bin #12 at 23:02.',
    privateMotive: 'Protecting an exclusive political scoop before the Milan press.',
    stress: 20,
    trust: 50,
    suspicion: 25,
    emotionalState: 'Alert & Measuring',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Claims harmless railway journalism while holding back Car 3 photos.',
    messages: [
      {
        id: 'm2_am_1',
        role: 'suspect',
        text: 'Every stalled express has a story, Detective. If a diplomatic satchel vanishes three compartments from mine, surely you cannot blame a reporter for keeping her notebook open.',
        timestamp: '23:24',
        stressAfter: 20,
        emotionalState: 'Alert & Measuring',
      },
    ],
  },
  nikolai: {
    id: 'nikolai',
    name: 'Prof. Nikolai Weiss',
    role: 'The Cryptographer',
    age: 56,
    portraitUrl: CASE_PORTRAITS.nikolai,
    bio: 'Former wartime cryptanalyst and historian of classical ciphers traveling to Milan for an archival lecture.',
    relationshipToArtwork: 'Helped design the foundational cipher system later adopted in Treaty Annex IV.',
    publicPersonality: 'Scholarly, dryly understated, subtly condescending toward amateur deductions.',
    claimedAlibi:
      'I dined quietly at Table 4, returned to read my dictionary in the Observation Carriage, and never stepped near Luggage Car 3.',
    hiddenSecret:
      'Stole the Annex IV cipher keybook using Eleanor’s copied padlock combination and Halden’s Master Key #3 to settle 400,000 CHF in debts via a Milan buyer.',
    privateMotive: '400,000 CHF Milan sale and bitterness over being blacklisted by the Ministry.',
    stress: 22,
    trust: 46,
    suspicion: 24,
    emotionalState: 'Scholarly Calm',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Maintains academic detachment while concealing Milan buyer ties.',
    messages: [
      {
        id: 'm2_nk_1',
        role: 'suspect',
        text: 'Diplomats lock leather cases as though brass tumblers confer intelligence. I came aboard to lecture in Milan, not babysit Ministry couriers.',
        timestamp: '23:25',
        stressAfter: 22,
        emotionalState: 'Scholarly Calm',
      },
    ],
  },
  sebastian: {
    id: 'sebastian',
    name: 'Sebastian Crowe',
    role: 'The Wealthy Passenger',
    age: 47,
    portraitUrl: CASE_PORTRAITS.sebastian,
    bio: 'Zurich rail-freight financier holding heavy short positions tied to Swiss–Italian customs tariffs.',
    relationshipToArtwork: 'Bribed Conductor Halden for Berth 4B beside Eleanor Whitmore to overhear trade news.',
    publicPersonality: 'Impatient, entitled, dismissive of inspectors who inconvenience first class.',
    claimedAlibi:
      'I took a sleeping draught at 21:30 in my private compartment and slept straight through until the commotion.',
    hiddenSecret:
      'Bribed Halden 2,500 CHF for Berth 4B and slipped into the Telegraph Room at 22:18 to wire his Zurich broker—not the cipher accomplice.',
    privateMotive: 'Concealing insider market trading and Berth 4B bribery.',
    stress: 28,
    trust: 36,
    suspicion: 40,
    emotionalState: 'Coldly Impatient',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Insists he slept all evening despite berth & telegraph discrepancies.',
    messages: [
      {
        id: 'm2_sb_1',
        role: 'suspect',
        text: 'I paid handsomely for silence on this train, not a freezing layover. Ask your diplomatic lady if she misplaced her own pouch before harassing first-class passengers.',
        timestamp: '23:27',
        stressAfter: 28,
        emotionalState: 'Coldly Impatient',
      },
    ],
  },
};

export const CASE002_TIMELINE: TimelineEvent[] = [
  {
    id: 't2_1',
    time: '19:10',
    title: 'Berth 4B Secret Reassignment',
    category: 'contradiction',
    suspectId: 'viktor',
    description: 'Crowe pays Halden 2,500 CHF to swap Weiss out of Berth 4B beside Eleanor’s compartment.',
    claimedLocation: 'Halden claims berth manifests were finalized at ticket office.',
    actualEvent: 'Halden altered Berth 4B for cash and moved Weiss to 4C.',
    unlockedByContradictionId: 'c2_berth',
  },
  {
    id: 't2_2',
    time: '21:05',
    title: 'Eleanor Cuts Inner Seal #S-884',
    category: 'contradiction',
    suspectId: 'eleanor',
    description: 'Fearing diplomatic recall, Eleanor privately inspects her own satchel inside 4A.',
    claimedLocation: 'Claimed Seal #S-884 stayed intact all evening.',
    actualEvent: 'She left the inner clasp weakened before heading to dinner.',
    unlockedByContradictionId: 'c2_seal',
  },
  {
    id: 't2_3',
    time: '21:40',
    title: 'Padlock Digits Observed in Dining Car',
    category: 'contradiction',
    suspectId: 'nikolai',
    description: 'Weiss observes Eleanor’s 4-7-1-9 clasp entry from Table 4 and jots it on a ticket margin.',
    claimedLocation: 'Claimed he merely read wine lists and went straight to the rear lounge.',
    actualEvent: 'Copied Eleanor’s combination onto Ticket Stub #4419.',
    unlockedByContradictionId: 'c2_dining',
  },
  {
    id: 't2_4',
    time: '22:18',
    title: 'Dual Telegraph Burst Behind Storm Static',
    category: 'contradiction',
    suspectId: 'nikolai',
    description: 'Crowe sends a Zurich broker wire while Weiss slips a coded Milan delivery trigger right after it.',
    claimedLocation: 'Tape stamped 22:48 as routine weather alert.',
    actualEvent: 'Timestamp overwritten to mask the 22:18 "KEYBOOK DETACHED AT HALT" wire.',
    unlockedByContradictionId: 'c2_telegraph',
  },
  {
    id: 't2_5',
    time: '22:55',
    title: 'Simplon Halt & Corridor Flash Diversion',
    category: 'official',
    suspectId: 'amelie',
    description: 'Emergency snowstop jolts Car 4; Amelie’s flash bulb catches Eleanor arguing with Halden.',
    claimedLocation: 'Corridor chaotic; Conductor Office door left unlatched.',
    actualEvent: 'Weiss takes Master Key #3 and enters Compartment 4A.',
  },
  {
    id: 't2_6',
    time: '23:02',
    title: 'Empty Shell Locked in Bin #12',
    category: 'contradiction',
    suspectId: 'nikolai',
    description: 'Weiss ditches the empty 0.9 kg leather satchel inside Luggage Bin #12 and hides the cipher book in his dictionary.',
    claimedLocation: 'Claimed he remained seated in the Observation Carriage.',
    actualEvent: 'Caught by Amelie’s camera leaving the Luggage Compartment with Key #3.',
    unlockedByContradictionId: 'c2_luggage',
  },
];

export const CASE002_FORGERY_TEMPLATES: CaseForgeryTemplate[] = [
  {
    evidenceId: 'ev2_berth_receipts',
    categoryLabel: 'Berth Receipt',
    defaultDate: 'Nov 14',
    defaultTime: '22:30',
    defaultSubject: 'Berth 4B · N. Weiss (No Swap)',
    origDate: 'Nov 14',
    origTime: '19:10',
    origSubject: 'Berth 4B · S. Crowe Override',
    formatLine: (date, time, subject) =>
      `BERTH MANIFEST · CAR 04 · ASSIGNED: ${subject} · STAMPED: ${date} ${time}`,
  },
  {
    evidenceId: 'ev2_telegraph_ribbon',
    categoryLabel: 'Telegraph Timestamp',
    defaultDate: 'Nov 14',
    defaultTime: '22:04',
    defaultSubject: 'WIRE ORIGIN: COMPARTMENT 4B (N. WEISS)',
    origDate: 'Nov 14',
    origTime: '22:18',
    origSubject: 'ZURICH BONDS / KEYBOOK DETACHED',
    formatLine: (date, time, subject) =>
      `MORSE TAPE #09 · KEYED AT ${time} (${date}) · SENDER: ${subject}`,
  },
  {
    evidenceId: 'ev2_maint_record',
    categoryLabel: 'Written Passenger Record',
    defaultDate: 'Nov 14',
    defaultTime: '22:58',
    defaultSubject: 'Key #3 Signed Out by S. Crowe',
    origDate: 'Nov 14',
    origTime: '20:00',
    origSubject: 'Unlogged Removal from Hook #3',
    formatLine: (date, time, subject) =>
      `CONDUCTOR KEY LEDGER · BRASS KEY #3 · ENTRY: ${subject} · ${date} ${time}`,
  },
];

export const CASE002_MOTIVES = [
  {
    id: 'm2_milan_sale',
    label: 'Selling Treaty Annex IV’s cipher keybook to a Milan buyer for 400,000 CHF to clear private debts',
  },
  {
    id: 'm2_trade_insider',
    label: 'Manipulating Swiss–Italian freight tariffs ahead of Monday’s Zurich market open',
  },
  {
    id: 'm2_recall_cover',
    label: 'Destroying a confidential Ministry recall order before reaching the Milan consulate',
  },
];

export const CASE002_METHODS = [
  {
    id: 'meth2_comb_key',
    label: 'Copied Eleanor’s 4-7-1-9 clasp code at dinner, took Key #3 during the 22:55 halt, extracted the cipher book, and hid it in a folio dictionary',
  },
  {
    id: 'meth2_telegraph_bribe',
    label: 'Cut the exterior corridor lock and tossed the satchel into a Simplon snowdrift during the 22:18 telegraph blackout',
  },
  {
    id: 'meth2_berth_wall',
    label: 'Crawled through the shared 4A/4B partition while Eleanor slept after drugging the dining car wine',
  },
];

export const CASE002_STICKY_NOTES: StickyNote[] = [
  {
    id: 'n2_1',
    text: 'Satchel shell weighed 0.9 kg in Bin 12—the 1.5 kg cipher book is still hidden aboard the train.',
    color: 'ivory',
    x: 10,
    y: 12,
    rotation: -2,
  },
  {
    id: 'n2_2',
    text: 'Telegraph tape shows 22:48 stamped over a 22:18 punch—someone sent a coded wire before the storm.',
    color: 'rose',
    x: 34,
    y: 16,
    rotation: 1.5,
  },
  {
    id: 'n2_3',
    text: 'Explore all 7 carriages before interrogating suspects hard on Berth 4B.',
    color: 'sage',
    x: 58,
    y: 10,
    rotation: -1.1,
  },
];

export const CASE002_JOURNAL: JournalEntry[] = [
  {
    id: 'j2_init_1',
    tab: 'case_notes',
    title: 'Briefing · Snowbound Above Simplon Pass',
    body: 'Car No. 4 of the Alpine Night Express is halted before the Simplon Tunnel. Five passengers hold conflicting berth receipts while Diplomatic Cipher Satchel #DC-09 vanished without a forced compartment lock.',
    createdAt: '23:15',
    isAutoLogged: true,
  },
];

export function evaluateCase002Accusation(
  state: GameState,
  accusedId: SuspectId,
  motiveId: string,
  methodId: string,
  evidenceIds: string[]
): CaseOutcome {
  const discoveredCount = state.evidence.filter((e) => e.discovered).length;
  const contradictionCount = state.discoveredContradictionIds.length;
  const forgedUsed = evidenceIds.some((id) => state.forgedEvidence.some((f) => f.id === id));

  const keyAuthenticIds = new Set([
    'ev2_satchel_inv',
    'ev2_telegraph_ribbon',
    'ev2_torn_ticket',
    'ev2_maint_record',
    'ev2_damaged_seal',
    'ev2_cipher_fragment',
    'ev2_witness_stmt',
    'ev2_hidden_corresp',
  ]);
  const strongAuthenticCount = evidenceIds.filter((id) => keyAuthenticIds.has(id)).length;

  const isRightSuspect = accusedId === 'nikolai';
  const isRightMotive = motiveId === 'm2_milan_sale';
  const isRightMethod = methodId === 'meth2_comb_key';

  const motiveLabel = CASE002_MOTIVES.find((m) => m.id === motiveId)?.label || motiveId;
  const methodLabel = CASE002_METHODS.find((m) => m.id === methodId)?.label || methodId;
  const missed = state.evidence.filter((e) => !e.discovered).map((e) => `${e.title} (${e.code})`);

  let score =
    (isRightSuspect ? 38 : 8) +
    (isRightMotive ? 14 : 0) +
    (isRightMethod ? 16 : 0) +
    Math.min(18, discoveredCount * 1.5) +
    Math.min(14, contradictionCount * 3) -
    (forgedUsed ? 18 : 0);
  score = Math.max(8, Math.min(100, Math.round(score)));

  if (!isRightSuspect) {
    return {
      ending: 'wrongful_accusation',
      title: 'Wrongful Accusation on Car Four',
      subtitle: `${state.suspects[accusedId].name} was detained while the cipher crossed into Milan.`,
      rating: 'Rank C · Misdirected Charge',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: forgedUsed,
      summary: `You accused ${state.suspects[accusedId].name}, overlooking the scholarly handwriting on the torn ticket and the hidden folio in the Observation Carriage. By dawn when the snowplow cleared Simplon Tunnel, Nikolai Weiss slipped away at Milan Centrale.`,
      whatReallyHappened:
        'Professor Nikolai Weiss copied Eleanor’s 4-7-1-9 clasp combination at dinner, took Halden’s unguarded Brass Key #3 during the 22:55 Simplon halt diversion, hid the empty shell in Luggage Bin #12, and concealed the Annex IV cipher keybook inside his hollowed dictionary for a 400,000 CHF Milan buyer.',
      cluesMissed: missed,
      bluffReport: forgedUsed
        ? 'Your fabricated exhibits failed under customs scrutiny.'
        : 'All submitted exhibits were authentic.',
      completedAt: new Date().toISOString(),
    };
  }

  if (forgedUsed) {
    return {
      ending: 'dangerous_deception',
      title: 'Dangerous Deception on the Express',
      subtitle: 'You trapped Nikolai Weiss, though fabricated train records tarnished the Ministry report.',
      rating: 'Rank B · Tainted Recovery',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: true,
      summary:
        'Professor Weiss broke under confrontation and surrendered the hollowed Milan dictionary containing the Annex IV cipher pages—yet railway auditors flagged your forged timestamps inside the official dossier.',
      whatReallyHappened:
        'Professor Nikolai Weiss copied Eleanor’s 4-7-1-9 clasp combination at dinner, took Halden’s Brass Key #3 during the 22:55 halt, locked the empty satchel shell in Bin #12, and arranged a 400,000 CHF sale via the disguised 22:18 telegram.',
      cluesMissed: missed,
      bluffReport: 'Forged railway exhibits submitted at final confrontation; diplomatic tribunal issued a formal reprimand.',
      completedAt: new Date().toISOString(),
    };
  }

  if (isRightMotive && isRightMethod && strongAuthenticCount >= 2 && contradictionCount >= 3) {
    return {
      ending: 'perfect_investigation',
      title: 'Perfect Reconstruction · Simplon Cipher Recovered',
      subtitle: 'Nikolai Weiss arrested intact before the tunnel cleared—with zero forged papers.',
      rating: 'Rank S · Master Investigator',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: false,
      summary:
        'With ironclad receipts, the 22:18 telegraph perforation, and Amelie’s 23:02 Bin #12 exposure, you compelled Nikolai Weiss to open his hollowed Milan dictionary—recovering every sheet of Treaty Annex IV before the snowbound express moved an inch.',
      whatReallyHappened:
        'Nikolai Weiss spied Eleanor’s 4-7-1-9 clasp code at dinner (21:40), piggybacked his coded confirmation behind Sebastian Crowe’s 22:18 broker wire, borrowed Conductor Halden’s unguarded Master Key #3 during the 22:55 halt, locked the stripped satchel in Bin #12 (23:02), and hid the cipher book in his dictionary.',
      cluesMissed: missed,
      bluffReport: 'Impeccable chain of custody—zero fabricated evidence entered.',
      completedAt: new Date().toISOString(),
    };
  }

  return {
    ending: 'incomplete_victory',
    title: 'Correct Culprit, Gaps in the Manifest',
    subtitle: 'You identified Professor Weiss, though parts of the berth & telegraph conspiracy remained unproven.',
    rating: 'Rank A · Incomplete Reconstruction',
    score,
    accusedSuspectId: accusedId,
    motiveChosen: motiveLabel,
    methodChosen: methodLabel,
    evidenceUsedIds: evidenceIds,
    usedForgery: false,
    summary:
      'Nikolai Weiss was detained and the cipher sheets recovered from his folio, but missing supporting connections left Conductor Halden’s Berth 4B bribe and Eleanor’s early clasp breach unresolved.',
    whatReallyHappened:
      'Nikolai Weiss copied Eleanor’s 4-7-1-9 clasp code at dinner, piggybacked his coded 22:18 Milan confirmation wire, used Halden’s unguarded Key #3 at 22:55–23:02 to lock the empty satchel in Bin #12, and hid the keybook inside his dictionary.',
    cluesMissed: missed,
    bluffReport: 'No forged evidence presented at final tribunal.',
    completedAt: new Date().toISOString(),
  };
}
