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

export const CASE003_COVER_IMAGE = '/assets/aistudio/image_87c196fa.png';

export const CASE003_LOCATIONS: LocationDef[] = [
  {
    id: 'loc3_glasshouse',
    name: 'Main Glasshouse',
    code: 'WING A · PALM PAVILION',
    subtitle: 'Soaring iron-and-glass dome filled with soot-streaked tropical ferns',
    atmosphere:
      'Shattered roof panes steam in chill Vienna night air; dry sprinkler nozzles hang uselessly above scorched Victorian iron catwalks.',
    lightingMood: 'Pale emerald moonlight refracting through wet fractured glass',
    hotspots: [
      {
        id: 'hs3_sprinkler_head',
        label: 'Inspect Overhead Brass Sprinkler Valve',
        detail:
          'Bone dry—not a drop of condensation inside the main feed line. The fire burned freely because the mains had been starved well beforehand.',
        clueNote: 'Valve Bank B remained dry throughout the 23:15 blaze.',
      },
      {
        id: 'hs3_heater_wire',
        label: 'Check East Wall Heating Conduit',
        detail:
          'An electrical junction box shows clumsy pliers marks—someone cut the insulation deliberately to fake an electrical short near the archive archway.',
        clueNote: 'Staged to look accidental, yet fire spread from the Archive side.',
      },
    ],
  },
  {
    id: 'loc3_archive',
    name: 'Botanical Archive',
    code: 'WING B · FOLIO VAULT',
    subtitle: 'Cedar-lined storage alcove housing nineteenth-century hand-colored plates',
    atmosphere:
      'Blackened folio spines curl across stone shelves; surprisingly, half the ash inside Folio Boxes II and VII is plain coarse rag paper rather than copper-inked plates.',
    lightingMood: 'Acidsmoke haze lit by portable forensic lamps',
    hotspots: [
      {
        id: 'hs3_folio_crates',
        label: 'Examine Burned Folio Boxes II & VII',
        detail:
          'Blank modern filler sheets burned inside Folio Boxes II and VII—those rare plates were missing long before tonight’s match was struck.',
        clueNote: 'Someone concealed pre-existing missing plates with filler paper.',
      },
      {
        id: 'hs3_archive_grate',
        label: 'Sift Iron Floor Grate by Archive Door',
        detail:
          'Caught in the ventilation grate lies a partially burned Munich broker letter pressing Director Vogel for debt settlement before Monday’s audit.',
        clueNote: 'Links Director Vogel’s financial desperation to missing archival plates.',
        unlocksEvidenceId: 'ev3_burned_letter',
      },
    ],
  },
  {
    id: 'loc3_director_office',
    name: 'Director’s Office',
    code: 'ADMIN · UPPER GALLERY',
    subtitle: 'Matthias Vogel’s mahogany study overlooking the glasshouse nave',
    atmosphere:
      'Endowment ledgers lie neatly stacked beside silver tea service, yet a private tin lockbox behind the bookcase smells sharply of linseed oil.',
    lightingMood: 'Low brass banker lamp gleaming on leather ledgers',
    hotspots: [
      {
        id: 'hs3_insurance_drawer',
        label: 'Open Bottom Ledger Drawer',
        detail:
          'Nine days before the fire, Matthias Vogel countersigned an unannounced insurance rider tripling payout for "Total Botanical Archive Loss."',
        clueNote: 'Insurance payout jumps threefold only if the archive burns.',
        unlocksEvidenceId: 'ev3_altered_insurance',
      },
      {
        id: 'hs3_inventory_clip',
        label: 'Check Torn Folio Inventory Index',
        detail:
          'A detached index slip confirms Plates II and VII vanished six weeks prior—while Dr. Weiss only signed out Plate XIV tonight.',
        clueNote: 'Separates Vogel’s old theft from Helena’s protective removal.',
        unlocksEvidenceId: 'ev3_missing_inventory',
      },
    ],
  },
  {
    id: 'loc3_restoration_lab',
    name: 'Restoration Laboratory',
    code: 'LAB 01 · HUMIDITY VAULT',
    subtitle: 'Dr. Helena Weiss’s cedar press tables, magnifiers, and sealed glass cabinets',
    atmosphere:
      'Smells of gum arabic, lavender preservative, and damp stone. A steel drying cabinet bears a fresh 21:35 deposit tag.',
    lightingMood: 'Crisp cool task lamps reflecting off specimen jars',
    hotspots: [
      {
        id: 'hs3_plate_xiv',
        label: 'Inspect Humidity Cabinet #04',
        detail:
          'Resting intact inside acid-free tissue is Plate XIV (Cypripedium Imperiale), logged by Dr. Weiss at 21:35 with a note warning of roof drips.',
        clueNote: 'Helena rescued Plate XIV 100 minutes before the fire began.',
      },
      {
        id: 'hs3_microscope_notes',
        label: 'Read Botanist Bench Annotations',
        detail:
          'Dr. Weiss circled fungal damp streaks under Boxes II and VII last week—noting she suspected "stock tampering" by administration.',
        clueNote: 'Helena noticed Boxes II & VII felt unusually light days ago.',
      },
    ],
  },
  {
    id: 'loc3_irrigation',
    name: 'Irrigation Control Room',
    code: 'SUB-LEVEL · VALVE BANK B',
    subtitle: 'Damp brick pump chamber housing main brass sprinkler wheels',
    atmosphere:
      'Copper pressure gauges tick silently; Valve Bank B stands cranked fully shut while a typed maintenance card hangs crookedly on a nail.',
    lightingMood: 'Stark bare bulb reflecting across pooled condensation',
    hotspots: [
      {
        id: 'hs3_pressure_chart',
        label: 'Read Rotating Pressure Drum Chart',
        detail:
          'Ink stylus records Valve Bank B dropping sharply from 6.4 bar to zero at 22:35—forty minutes prior to the 23:15 ignition.',
        clueNote: 'Sprinklers were deliberately shut off at 22:35.',
      },
      {
        id: 'hs3_boiler_door',
        label: 'Inspect Caretaker’s Boiler Passage',
        detail:
          'Muddy boot prints show Otto Reinhardt slipped through the adjacent boiler door at 22:25—leaving the Irrigation Room unguarded for twenty minutes.',
        clueNote: 'Otto’s unauthorized absence gave Vogel an open window at 22:35.',
      },
    ],
  },
  {
    id: 'loc3_viewing_gallery',
    name: 'Private Viewing Gallery',
    code: 'SALON · WEST WING',
    subtitle: 'Velvet-draped alcove reserved for aristocratic patrons and scholars',
    atmosphere:
      'Two porcelain cups sit beside an easel used for private after-hours appraisals.',
    lightingMood: 'Soft amber wall sconces illuminating gilded botanical prints',
    hotspots: [
      {
        id: 'hs3_visitor_card',
        label: 'Inspect Desk Blotter Appointment Card',
        detail:
          'An embossed 20:45 appointment pass signed by Vogel grants Art Historian Clara Beaumont a "private preview of unlisted plates."',
        clueNote: 'Places Clara inside after closing hours discussing unlisted plates.',
        unlocksEvidenceId: 'ev3_appointment_card',
      },
      {
        id: 'hs3_deed_folder',
        label: 'Check Lady Isabella Falk’s Coat Alcove',
        detail:
          'A velvet portfolio bears an 1889 Kaisergarten charter copy stipulating title reversion if the collection is neglected—not destroyed.',
        clueNote: 'Falk wanted custody of living plates, not ashes.',
      },
    ],
  },
  {
    id: 'loc3_exterior_garden',
    name: 'Exterior Garden & Service Entrance',
    code: 'GARDEN · NORTH GATE',
    subtitle: 'Gravel path bordering the iron-and-glass service door',
    atmosphere:
      'Autumn rain drips from cast-iron gutters; the rear service door bolt is deadlocked with a brass key tip snapped neatly inside.',
    lightingMood: 'Misty Vienna streetlamp glow piercing ironwork',
    hotspots: [
      {
        id: 'hs3_sheared_key',
        label: 'Examine Jammed Service Door Lock',
        detail:
          'Fresh brass filings sit on the *exterior* stone sill—proving someone locked the door from outside at 22:55 and snapped the blade to mimic an unbreakable locked room.',
        clueNote: 'Locked-room illusion was staged from the exterior garden.',
      },
      {
        id: 'hs3_stair_ash',
        label: 'Inspect Director’s Side Stairwell',
        detail:
          'Oily linseed rag ash dropped near the stone plinth matches Vogel’s private maintenance cupboard, not the boiler room.',
        clueNote: 'Connects accelerant rags directly to Director Vogel’s wing.',
      },
    ],
  },
];

export const CASE003_EVIDENCE: EvidenceItem[] = [
  {
    id: 'ev3_burned_plates',
    title: 'Burned Botanical Plate Fragments',
    code: 'PLT-301',
    category: 'photograph',
    timestamp: '23:40 · Archive',
    location: 'Botanical Archive',
    summary: 'Charred paper from Folio Boxes 1–12 reveals Boxes II & VII held blank filler sheets, not real plates.',
    detailText:
      'Forensic sweep of the Archive rubble shows genuine 1840 copper-plate pigment residue in Boxes I, III, and IV—while Boxes II and VII burned cleanly as blank modern rag filler.',
    authenticText:
      'ARCHIVE ASH SWEEP · BOXES II & VII CONTAINED UNINKED MODERN RAG FILLER · PLATES ABSENT PRIOR TO IGNITION.',
    linkedSuspects: ['matthias', 'helena'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 4, y: 6, rotation: -1.4 },
  },
  {
    id: 'ev3_sprinkler_maint',
    title: 'Sprinkler Maintenance Record',
    code: 'MNT-302',
    category: 'document',
    timestamp: 'Pre-dated · Control Room',
    location: 'Irrigation Control Room',
    summary: 'Typed form claiming "Valve Bank B Pressure Drop"—dated for a Wednesday when the building was closed.',
    detailText:
      'Signed in Matthias Vogel’s blue fountain pen ink claiming a plumber ordered Valve Bank B closed for gasket testing, yet no municipal plumber logged an entry.',
    authenticText:
      'MAINT FORM #88 · VALVE BANK B CLOSED FOR TESTING · SIGNED: M. VOGEL (NO PLUMBER COUNTER-SIGN).',
    linkedSuspects: ['matthias', 'otto'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 29, y: 7, rotation: 1.7 },
  },
  {
    id: 'ev3_irrigation_log',
    title: 'Irrigation Control Panel Log',
    code: 'LOG-303',
    category: 'log',
    timestamp: '22:35 · Control Room',
    location: 'Irrigation Control Room',
    summary: 'Mechanical drum gauge records Valve Bank B manually turned to 0 bar at 22:35 (40 mins pre-fire).',
    detailText:
      'Automatic pressure needle fell smoothly from 6.4 bar to 0 bar between 22:34:50 and 22:35:15—indicating deliberate manual wheel closure.',
    authenticText:
      'PRESSURE DRUM LOG · 22:35:00 · VALVE BANK B: 6.4 BAR -> 0.0 BAR (MANUAL SHUTOFF) · IGNITION AT 23:15.',
    linkedSuspects: ['matthias', 'otto'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 54, y: 8, rotation: -1.1 },
  },
  {
    id: 'ev3_access_ledger',
    title: 'Restricted Access Ledger',
    code: 'LED-304',
    category: 'log',
    timestamp: '22:25 · Boiler Wing',
    location: 'Irrigation Control Room',
    summary: 'Night Caretaker Otto Reinhardt clocked into the restricted boiler alley at 22:25 without authorization.',
    detailText:
      'Watch-clock punch places Otto away from his main desk between 22:25 and 22:45—meeting his brother-in-law privately near the coal chute while the Irrigation Room sat unguarded.',
    authenticText:
      'NIGHT WATCH CLOCK · O. REINHARDT UNSCHEDULED BOILER ENTRY 22:25–22:45 · DIRECTOR OVERRIDE KEY UNLOGGED.',
    linkedSuspects: ['otto', 'matthias'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 76, y: 11, rotation: 2.1 },
  },
  {
    id: 'ev3_damaged_key',
    title: 'Damaged Greenhouse Service Key',
    code: 'KEY-305',
    category: 'photograph',
    timestamp: '22:55 · North Gate',
    location: 'Exterior Garden & Service Entrance',
    summary: 'Sheared brass key tip lodged inside the service lock with filings on the *exterior* stone sill.',
    detailText:
      'Because brass shavings fell outside the threshold, the bolt was turned and snapped from the garden exterior at 22:55—creating a fake locked-room alibi.',
    authenticText:
      'NORTH SERVICE DOOR CYLINDER · SHEARED DUPLICATE BIT · FILING RESIDUE ON EXTERIOR STEP (22:55 LOCKOUT).',
    linkedSuspects: ['otto', 'matthias'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 8, y: 40, rotation: 1.2 },
  },
  {
    id: 'ev3_botanical_annot',
    title: 'Handwritten Botanical Annotation',
    code: 'BOT-306',
    category: 'document',
    timestamp: '21:15 · Lab',
    location: 'Restoration Laboratory',
    summary: 'Dr. Helena Weiss’s margin note ordering emergency transfer of Plate XIV away from roof drips.',
    detailText:
      'Written in pencil on specimen sheet #14: "Condensation above Folio XIV worsening—Director refuses roof budget. Moving to Lab Vault tonight regardless of board memo."',
    authenticText:
      'H. WEISS NOTE · "PLATE XIV HUMIDITY CRITICAL · TRANSFERRING TO LAB VAULT TONIGHT AT 21:30."',
    linkedSuspects: ['helena', 'isabella_falk'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 31, y: 42, rotation: -1.7 },
  },
  {
    id: 'ev3_lab_receipt',
    title: 'Restoration Laboratory Receipt',
    code: 'LAB-307',
    category: 'receipt',
    timestamp: '21:35 · Lab 01',
    location: 'Restoration Laboratory',
    summary: 'Humidity Cabinet #04 log proving Plate XIV was safely locked in the Lab 100 minutes before the fire.',
    detailText:
      'Acid-free archival deposit slip timed at 21:35 confirms Plate XIV remained undamaged in the stone Restoration Wing.',
    authenticText:
      'LAB CABINET #04 DEPOSIT · ITEM: PLATE XIV (CYPRIPEDIUM) · LOGGED: H. WEISS · 21:35.',
    linkedSuspects: ['helena'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 55, y: 43, rotation: 1.3 },
  },
  {
    id: 'ev3_ash_sample',
    title: 'Ash & Accelerant Sample (Side Stair)',
    code: 'ASH-308',
    category: 'document',
    timestamp: '22:50 · Director Wing',
    location: 'Exterior Garden & Service Entrance',
    summary: 'Linseed-oil and turpentine rag residue linking the slow-burn ignition timer to Vogel’s private cupboard.',
    detailText:
      'Chemical swipe matches boiled Baltic linseed oil stored exclusively in Director Vogel’s upper gallery cabinet—not Otto’s kerosene boiler tins.',
    authenticText:
      'CHEM LAB SWIPE #08 · BALTIC LINSEED & TURPENTINE TIMER RESIDUE · MATCHES DIRECTOR CUPBOARD STOCK.',
    linkedSuspects: ['matthias'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 76, y: 45, rotation: -1.9 },
  },
  {
    id: 'ev3_missing_inventory',
    title: 'Missing Archive Inventory Entry',
    code: 'INV-309',
    category: 'document',
    timestamp: 'Oct 03 · Vault',
    location: 'Director’s Office',
    summary: 'Detached folio ledger confirming Plates II & VII disappeared six weeks ago under Vogel’s sign-off.',
    detailText:
      'Proves the rarest orchid folios were privately extracted long before tonight—meaning the fire existed to bury an ongoing embezzlement scandal.',
    authenticText:
      'ARCHIVE INDEX SLIP · "PLATES II & VII REMOVED OCT 03 — DIRECTOR REVIEW (UNRETURNED)."',
    linkedSuspects: ['matthias', 'clara'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 16, y: 70, rotation: -1.0 },
    discoveryHint: 'Search Director Vogel’s office index or press him on Folio Boxes II and VII.',
  },
  {
    id: 'ev3_altered_insurance',
    title: 'Altered Insurance Policy Rider',
    code: 'INS-310',
    category: 'financial',
    timestamp: '9 Days Prior · Admin',
    location: 'Director’s Office',
    summary: 'Emergency fire-loss rider signed solely by Vogel tripling payout on "Complete Archive Destruction."',
    detailText:
      'Vogel bypassed the endowment board nine days before the audit to raise total archive fire indemnity from 60,000 to 185,000 Kronen.',
    authenticText:
      'VIENNA INDEMNITY RIDER #409 · FIRE PAYOUT RAISED TO 185,000 KR · SOLE SIGNATORY: M. VOGEL.',
    linkedSuspects: ['matthias'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 40, y: 71, rotation: 1.4 },
    discoveryHint: 'Inspect the lower ledger drawer in Director Vogel’s office or challenge him on finances.',
  },
  {
    id: 'ev3_appointment_card',
    title: 'After-Hours Visitor Appointment Card',
    code: 'APT-311',
    category: 'receipt',
    timestamp: '20:45 · Viewing Salon',
    location: 'Private Viewing Gallery',
    summary: 'Clara Beaumont’s private salon pass signed by Vogel for an "off-catalog plate preview."',
    detailText:
      'Explains why Art Historian Clara Beaumont lingered in the West Wing after closing—Vogel offered to let her inspect unlisted plates through his Munich broker.',
    authenticText:
      'VISITOR PASS · CLARA BEAUMONT · 20:45 PRIVATE VIEWING · NOTE: "SHOW UNLISTED SPECIMENS."',
    linkedSuspects: ['clara', 'matthias'],
    discovered: false,
    isImportant: false,
    boardPosition: { x: 63, y: 70, rotation: -1.5 },
    discoveryHint: 'Examine the Private Viewing Gallery blotter or press Clara Beaumont on her late visit.',
  },
  {
    id: 'ev3_burned_letter',
    title: 'Partially Burned Munich & Ownership Letter',
    code: 'LTR-312',
    category: 'financial',
    timestamp: 'Nov 08 · Archive Grate',
    location: 'Botanical Archive',
    summary: 'Charred broker demand threatening to expose Vogel by Monday, alongside Falk’s 1889 ownership claim.',
    detailText:
      'Fragment reads: "...audit Monday leaves no margin, Matthias. Either produce the remaining folio settlement or..." while the folded enclosure cites Isabella Falk’s reversionary deed.',
    authenticText:
      'SCORCHED LETTER · MUNICH BROKER DEMANDS MONDAY AUDIT SETTLEMENT FROM M. VOGEL · FALK DEED COPY ATTACHED.',
    linkedSuspects: ['matthias', 'isabella_falk'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 78, y: 72, rotation: 1.2 },
    discoveryHint: 'Sift the Botanical Archive iron grate or confront Vogel / Isabella Falk on ownership.',
  },
];

export const CASE003_CONTRADICTIONS: ContradictionDefinition[] = [
  {
    id: 'c3_sprinkler',
    pair: ['ev3_sprinkler_maint', 'ev3_irrigation_log'],
    title: 'Falsified Sprinkler Shutdown Report',
    suspectId: 'matthias',
    summary:
      'The 22:35 mechanical pressure chart records manual shutoff 40 minutes before the fire—exposing Vogel’s Wednesday plumber report as a cover story.',
    timelineAnchor: '22:35 · Irrigation Control Room',
    journalEntry:
      'Matthias Vogel typed a false maintenance form to cover manually cranking Valve Bank B shut at 22:35.',
  },
  {
    id: 'c3_locked_room',
    pair: ['ev3_access_ledger', 'ev3_damaged_key'],
    title: 'Exterior Locked-Room Illusion',
    suspectId: 'otto',
    summary:
      'Otto slipped into the boiler passage at 22:25, and the sheared brass shavings outside the North Gate prove the door was jammed from the exterior garden at 22:55.',
    timelineAnchor: '22:25–22:55 · Garden & Boiler Wing',
    journalEntry:
      'Otto’s unauthorized absence left the wing open, and the arsonist broke a key tip from outside at 22:55 to stage a locked room.',
  },
  {
    id: 'c3_plate_xiv',
    pair: ['ev3_botanical_annot', 'ev3_lab_receipt'],
    title: 'Plate XIV Removed Before the Blaze',
    suspectId: 'helena',
    summary:
      'Dr. Weiss secretly moved Plate XIV into the Restoration Lab at 21:35 to protect it from damp—proving her secret removal was conservation, not arson.',
    timelineAnchor: '21:35 · Restoration Laboratory',
    journalEntry:
      'Dr. Helena Weiss rescued Plate XIV 100 minutes before the fire out of distrust for Vogel’s upkeep.',
  },
  {
    id: 'c3_missing_plates',
    pair: ['ev3_burned_plates', 'ev3_missing_inventory'],
    title: 'Pre-Burn Replacement With Blank Paper',
    suspectId: 'matthias',
    summary:
      'Plates II and VII were removed six weeks earlier on Vogel’s order and replaced with blank rag filler burned in tonight’s fire.',
    timelineAnchor: 'Oct 03 -> Nov 16 · Botanical Archive',
    journalEntry:
      'The fire burned dummy filler inside Folio Boxes II and VII to erase evidence that Vogel already sold the rare plates.',
  },
  {
    id: 'c3_motive',
    pair: ['ev3_ash_sample', 'ev3_altered_insurance'],
    title: 'Linseed Accelerant & Tripled Fire Rider',
    suspectId: 'matthias',
    summary:
      'Vogel’s 185,000 Kronen fire rider aligns directly with the Baltic linseed-oil timer ash traced to his upper gallery cupboard.',
    timelineAnchor: '22:50 · Director’s Wing',
    journalEntry:
      'Director Vogel set the linseed slow-burn timer to collect an inflated insurance payout and bury his Monday audit.',
  },
];

export const CASE003_SUSPECTS: Record<SuspectId, SuspectState> = {
  helena: {
    id: 'helena',
    name: 'Dr. Helena Weiss',
    role: 'The Chief Botanist',
    age: 44,
    portraitUrl: CASE_PORTRAITS.helena,
    bio: 'Renowned orchid taxonomist who spent twelve years cataloging the Kaisergarten nineteenth-century folio collection.',
    relationshipToArtwork: 'Chief curator and preserver of the botanical plates.',
    publicPersonality: 'Crisp, scholarly, fiercely protective of delicate specimens.',
    claimedAlibi:
      'I finished humidity checks at 21:00 and worked inside the stone Restoration Lab until alarms sounded.',
    hiddenSecret:
      'Removed Plate XIV (Cypripedium Imperiale) at 21:35 into her private Lab Vault without Board permission to protect it from roof leaks.',
    privateMotive: 'Fear of being accused of stealing Plate XIV.',
    stress: 28,
    trust: 48,
    suspicion: 26,
    emotionalState: 'Tense & Protective',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Defends her lab work while hiding Plate XIV’s 21:35 removal.',
    messages: [
      {
        id: 'm3_hl_1',
        role: 'suspect',
        text: 'A century of hand-painted botanical science reduced to wet charcoal… Do not lecture me about locks, Detective—the Director let water drip onto priceless vellum for months.',
        timestamp: '23:50',
        stressAfter: 28,
        emotionalState: 'Tense & Protective',
      },
    ],
  },
  matthias: {
    id: 'matthias',
    name: 'Matthias Vogel',
    role: 'The Conservatory Director',
    age: 53,
    portraitUrl: CASE_PORTRAITS.matthias,
    bio: 'Smooth-talking Vienna administrator overseeing the Conservatory’s endowment, insurance, and staff contracts.',
    relationshipToArtwork: 'Authorized director with sole access to endowment ledgers, insurance riders, and master keys.',
    publicPersonality: 'Urbane, paternalistic, quick to blame aging pipes or careless staff.',
    claimedAlibi:
      'I hosted a brief administrative meeting upstairs and was drafting Monday’s endowment summary when smoke rose from the palm nave.',
    hiddenSecret:
      'Embezzled 180,000 Kronen, sold Plates II & VII via Munich, tripled the fire insurance nine days ago, shut Valve Bank B at 22:35, set the 22:50 linseed timer, and jammed the North Gate from outside.',
    privateMotive: 'Covering Monday’s audit via 185,000 Kronen insurance payout.',
    stress: 24,
    trust: 44,
    suspicion: 24,
    emotionalState: 'Smoothly Bureaucratic',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Blames faulty valve pressure and aging heaters for the fire.',
    messages: [
      {
        id: 'm3_mv_1',
        role: 'suspect',
        text: 'A tragic wiring fault in an old imperial glasshouse, nothing more. The endowment will rebuild—though I cannot fathom why the caretaker’s sprinkler valves gave out.',
        timestamp: '23:52',
        stressAfter: 24,
        emotionalState: 'Smoothly Bureaucratic',
      },
    ],
  },
  clara: {
    id: 'clara',
    name: 'Clara Beaumont',
    role: 'The Art Historian',
    age: 35,
    portraitUrl: CASE_PORTRAITS.clara,
    bio: 'Independent art historian specializing in nineteenth-century lithographic and botanical folios.',
    relationshipToArtwork: 'Appraised parts of the collection and met privately with brokers.',
    publicPersonality: 'Cultured, briskly persuasive, uneasy whenever private acquisition channels arise.',
    claimedAlibi:
      'I attended a short early-evening consultation in the Viewing Gallery and departed before 21:00.',
    hiddenSecret:
      'Met Vogel after hours at 20:45 regarding a back-channel offer to acquire "unlisted" botanical plates before realizing their provenance was dirty.',
    privateMotive: 'Hiding proximity to illicitly brokered plates.',
    stress: 25,
    trust: 46,
    suspicion: 28,
    emotionalState: 'Measured & Cautious',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Admits scholarly interest while concealing late viewing appointment.',
    messages: [
      {
        id: 'm3_cb_1',
        role: 'suspect',
        text: 'Plates of this caliber rarely change hands legally, Detective. I examined a few reference proofs earlier this evening and left long before any smoke.',
        timestamp: '23:54',
        stressAfter: 25,
        emotionalState: 'Measured & Cautious',
      },
    ],
  },
  otto: {
    id: 'otto',
    name: 'Otto Reinhardt',
    role: 'The Night Caretaker',
    age: 59,
    portraitUrl: CASE_PORTRAITS.otto,
    bio: 'Long-serving night watchman responsible for locking the iron glasshouse gates and checking boiler gauges.',
    relationshipToArtwork: 'Last official employee punched into the evening access clock.',
    publicPersonality: 'Weary, anxious, defensive about his patrol honesty.',
    claimedAlibi:
      'I locked every exterior latch at 22:00 and sat by the front gatehouse desk until glass panes began cracking.',
    hiddenSecret:
      'Abandoned his post from 22:25 to 22:45 in the restricted boiler passage to hand wage savings to his brother-in-law, leaving the Irrigation Room open.',
    privateMotive: 'Terrified of dismissal and pension loss for abandoning duty.',
    stress: 36,
    trust: 40,
    suspicion: 42,
    emotionalState: 'Nervously Apologetic',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Swears all doors were bolted despite boiler passage entry.',
    messages: [
      {
        id: 'm3_or_1',
        role: 'suspect',
        text: 'I turned every bolt myself, sir! On my mother’s grave those garden doors were shut tight—I do not understand how a fire starts inside a locked house.',
        timestamp: '23:56',
        stressAfter: 36,
        emotionalState: 'Nervously Apologetic',
      },
    ],
  },
  isabella_falk: {
    id: 'isabella_falk',
    name: 'Isabella Falk',
    role: 'The Private Collector',
    age: 48,
    portraitUrl: CASE_PORTRAITS.isabella_falk,
    bio: 'Viennese aristocrat and avid private collector seeking custody of family-donated archives.',
    relationshipToArtwork: 'Holds 1889 ownership reversion correspondence threatening Conservatory custody.',
    publicPersonality: 'Imperial poise, razor-sharp legal awareness, contemptuous of incompetent trustees.',
    claimedAlibi:
      'I inspected the Viewing Gallery briefly at 20:30 to discuss stewardship with the Director, then waited in my carriage outside.',
    hiddenSecret:
      'Carries the 1889 deed proving her family reclaims ownership if the Conservatory neglects or loses plates—she wanted the plates seized legally, never burned.',
    privateMotive: 'Protecting her family’s legal reversion claim.',
    stress: 21,
    trust: 42,
    suspicion: 30,
    emotionalState: 'Aristocratically Cold',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Conceals ownership deed while scorning Director Vogel.',
    messages: [
      {
        id: 'm3_if_1',
        role: 'suspect',
        text: 'If Director Vogel destroyed a single folio my grandfather entrusted to Vienna, no insurance policy in Europe will shield him from my solicitors.',
        timestamp: '23:58',
        stressAfter: 21,
        emotionalState: 'Aristocratically Cold',
      },
    ],
  },
};

export const CASE003_TIMELINE: TimelineEvent[] = [
  {
    id: 't3_1',
    time: 'Oct 03',
    title: 'Plates II & VII Secretly Removed',
    category: 'contradiction',
    suspectId: 'matthias',
    description: 'Vogel withdraws Plates II & VII for Munich sale and stuffs dummy rag paper into the boxes.',
    claimedLocation: 'All archive boxes listed complete in public catalog.',
    actualEvent: 'Blank filler paper placed inside Boxes II & VII weeks prior.',
    unlockedByContradictionId: 'c3_missing_plates',
  },
  {
    id: 't3_2',
    time: '20:45',
    title: 'Clara Beaumont’s After-Hours Salon Preview',
    category: 'official',
    suspectId: 'clara',
    description: 'Vogel invites Clara to view unlisted botanical proofs in the Private Viewing Gallery.',
    claimedLocation: 'Clara claimed routine daytime appraisal.',
    actualEvent: 'Signed evening pass confirms private broker preview.',
    unlockedByEvidenceId: 'ev3_appointment_card',
  },
  {
    id: 't3_3',
    time: '21:35',
    title: 'Dr. Weiss Rescues Plate XIV',
    category: 'contradiction',
    suspectId: 'helena',
    description: 'Dr. Helena Weiss locks Plate XIV inside Restoration Lab Cabinet #04 away from roof leaks.',
    claimedLocation: 'Helena hid taking Plate XIV to avoid blame.',
    actualEvent: 'Safe preservation log proves she moved only Plate XIV well before arson.',
    unlockedByContradictionId: 'c3_plate_xiv',
  },
  {
    id: 't3_4',
    time: '22:35',
    title: 'Valve Bank B Manually Silenced',
    category: 'contradiction',
    suspectId: 'matthias',
    description: 'While Otto slips to the boiler passage (22:25–22:45), Vogel closes Valve Bank B to 0 bar.',
    claimedLocation: 'Vogel forged a plumber form blaming Wednesday maintenance.',
    actualEvent: 'Mechanical drum chart proves 22:35 deliberate shutdown.',
    unlockedByContradictionId: 'c3_sprinkler',
  },
  {
    id: 't3_5',
    time: '22:50',
    title: 'Linseed Timer Placed & North Gate Jammed',
    category: 'contradiction',
    suspectId: 'matthias',
    description: 'Vogel ignites a slow-burn linseed rag near Archive Boxes II & VII, then snaps a duplicate key outside at 22:55.',
    claimedLocation: 'Claimed fire was an accidental heater short inside a locked room.',
    actualEvent: 'Exterior brass filings & linseed swipe expose staged arson.',
    unlockedByContradictionId: 'c3_motive',
  },
];

export const CASE003_FORGERY_TEMPLATES: CaseForgeryTemplate[] = [
  {
    evidenceId: 'ev3_sprinkler_maint',
    categoryLabel: 'Maintenance Report',
    defaultDate: 'Nov 16',
    defaultTime: '22:15',
    defaultSubject: 'Valve Shutoff Authorized by O. Reinhardt',
    origDate: 'Nov 13 (Wed)',
    origTime: '14:00',
    origSubject: 'Signed: M. Vogel (No Plumber)',
    formatLine: (date, time, subject) =>
      `MAINT REPORT #88 · VALVE BANK B · LOGGED: ${date} ${time} · ${subject}`,
  },
  {
    evidenceId: 'ev3_lab_receipt',
    categoryLabel: 'Archive Inventory Record',
    defaultDate: 'Nov 16',
    defaultTime: '22:40',
    defaultSubject: 'Plates II, VII & XIV Removed by H. Weiss',
    origDate: 'Nov 16',
    origTime: '21:35',
    origSubject: 'Plate XIV Only · H. Weiss',
    formatLine: (date, time, subject) =>
      `ARCHIVE CUSTODY SLIP · ${date} ${time} · ${subject}`,
  },
  {
    evidenceId: 'ev3_access_ledger',
    categoryLabel: 'Visitor Appointment Document',
    defaultDate: 'Nov 16',
    defaultTime: '22:35',
    defaultSubject: 'I. Falk Unescorted Wing B Pass',
    origDate: 'Nov 16',
    origTime: '20:45',
    origSubject: 'O. Reinhardt Boiler Entry 22:25',
    formatLine: (date, time, subject) =>
      `CONSERVATORY ACCESS PASS · ${date} ${time} · ${subject}`,
  },
];

export const CASE003_MOTIVES = [
  {
    id: 'm3_embezzle_ins',
    label: 'Concealing pre-sold Plates II & VII before Monday’s audit while collecting a tripled 185,000 Kronen fire insurance payout',
  },
  {
    id: 'm3_reversion_deed',
    label: 'Triggering the 1889 ownership reversion deed to seize custody away from Vienna trustees',
  },
  {
    id: 'm3_cover_plate14',
    label: 'Hiding the unauthorized removal of Plate XIV by burning the remaining folio racks',
  },
];

export const CASE003_METHODS = [
  {
    id: 'meth3_valve_linseed',
    label: 'Shut Valve Bank B at 22:35 while Otto left his post, planted a linseed-oil timer beside blank filler crates, and snapped a key outside at 22:55',
  },
  {
    id: 'meth3_boiler_short',
    label: 'Overloaded the East Wing boiler pressure line from the basement so sparks traveled up the ventilation grate',
  },
  {
    id: 'meth3_acid_lab',
    label: 'Transferred volatile Restoration Lab chemicals through the skylight vents after locking the doors from inside',
  },
];

export const CASE003_STICKY_NOTES: StickyNote[] = [
  {
    id: 'n3_1',
    text: 'Valve Bank B closed at 22:35—40 full minutes before ignition at 23:15.',
    color: 'sage',
    x: 10,
    y: 12,
    rotation: -1.8,
  },
  {
    id: 'n3_2',
    text: 'Plates II & VII burned as BLANK filler paper. Plate XIV is safe in Lab Cabinet #04!',
    color: 'rose',
    x: 34,
    y: 15,
    rotation: 1.4,
  },
  {
    id: 'n3_3',
    text: 'Brass filings fell OUTSIDE the North Gate—the locked room was faked from the garden.',
    color: 'gold',
    x: 58,
    y: 11,
    rotation: -1.0,
  },
];

export const CASE003_JOURNAL: JournalEntry[] = [
  {
    id: 'j3_init_1',
    tab: 'case_notes',
    title: 'Briefing · Smoke Under Vienna Glass',
    body: 'Kaisergarten Conservatory’s 19th-century botanical archive burned behind supposedly locked doors. Pressure gauges reveal the sprinkler mains were turned off forty minutes beforehand.',
    createdAt: '23:45',
    isAutoLogged: true,
  },
];

export function evaluateCase003Accusation(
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
    'ev3_burned_plates',
    'ev3_sprinkler_maint',
    'ev3_irrigation_log',
    'ev3_damaged_key',
    'ev3_ash_sample',
    'ev3_missing_inventory',
    'ev3_altered_insurance',
    'ev3_burned_letter',
  ]);
  const strongAuthenticCount = evidenceIds.filter((id) => keyAuthenticIds.has(id)).length;

  const isRightSuspect = accusedId === 'matthias';
  const isRightMotive = motiveId === 'm3_embezzle_ins';
  const isRightMethod = methodId === 'meth3_valve_linseed';

  const motiveLabel = CASE003_MOTIVES.find((m) => m.id === motiveId)?.label || motiveId;
  const methodLabel = CASE003_METHODS.find((m) => m.id === methodId)?.label || methodId;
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
      title: 'Ashes Unavenged in Vienna',
      subtitle: `${state.suspects[accusedId].name} was wrongly charged while Matthias Vogel collected the indemnity.`,
      rating: 'Rank C · Wrongful Charge',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: forgedUsed,
      summary: `While you pursued ${state.suspects[accusedId].name}, Director Vogel quietly filed the 185,000 Kronen indemnity claim and burned the remaining paper trail before Monday’s endowment audit.`,
      whatReallyHappened:
        'Director Matthias Vogel had secretly sold Plates II & VII weeks earlier, substituted blank filler paper, tripled the fire insurance nine days prior, cranked Valve Bank B shut at 22:35 while Otto visited the boiler alley, planted a linseed timer at 22:50, and jammed the garden gate from outside.',
      cluesMissed: missed,
      bluffReport: forgedUsed
        ? 'Forged conservatory records undermined your inquiry.'
        : 'All submitted exhibits were authentic.',
      completedAt: new Date().toISOString(),
    };
  }

  if (forgedUsed) {
    return {
      ending: 'dangerous_deception',
      title: 'Dangerous Deception at Kaisergarten',
      subtitle: 'Vogel’s embezzlement collapsed, though altered conservatory logs drew tribunal censure.',
      rating: 'Rank B · Tainted Conviction',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: true,
      summary:
        'Matthias Vogel confessed under threat of prosecution, yet the Vienna insurance tribunal flagged manipulated records inside your closing submission.',
      whatReallyHappened:
        'Matthias Vogel sold Plates II & VII ahead of the audit, tripled fire coverage, shut off Valve Bank B at 22:35, set a linseed slow-burn timer inside the Archive, and snapped a key in the exterior gate at 22:55.',
      cluesMissed: missed,
      bluffReport: 'Manipulated conservatory records were entered at the final tribunal.',
      completedAt: new Date().toISOString(),
    };
  }

  if (isRightMotive && isRightMethod && strongAuthenticCount >= 2 && contradictionCount >= 3) {
    return {
      ending: 'perfect_investigation',
      title: 'Perfect Reconstruction · Conservatory Conspiracy Exposed',
      subtitle: 'Vogel arrested, Plate XIV preserved, and the Munich brokerage ring uncovered.',
      rating: 'Rank S · Master Investigator',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: false,
      summary:
        'Connecting the 22:35 sprinkler chart, blank filler ash in Folio Boxes II & VII, and the tripled insurance rider shattered Vogel’s story—clearing Dr. Helena Weiss’s rescue of Plate XIV and halting the fraudulent payout.',
      whatReallyHappened:
        'Matthias Vogel sold Plates II & VII weeks before the fire, padded their boxes with blank rag paper, tripled fire coverage nine days early, shut Valve Bank B at 22:35 during Otto’s absence, set a linseed timer at 22:50, and broke a duplicate key outside at 22:55.',
      cluesMissed: missed,
      bluffReport: 'Pure forensic chain—zero forged evidence submitted.',
      completedAt: new Date().toISOString(),
    };
  }

  return {
    ending: 'incomplete_victory',
    title: 'Correct Culprit, Incomplete Reconstruction',
    subtitle: 'Director Vogel was detained, though several leads in the glasshouse remained unsealed.',
    rating: 'Rank A · Incomplete Case',
    score,
    accusedSuspectId: accusedId,
    motiveChosen: motiveLabel,
    methodChosen: methodLabel,
    evidenceUsedIds: evidenceIds,
    usedForgery: false,
    summary:
      'Matthias Vogel’s insurance fraud was blocked in time, yet gaps remain in proving every missing plate and how the exterior service door was jammed.',
    whatReallyHappened:
      'Matthias Vogel sold Plates II & VII before the audit, tripled the insurance rider, shut Valve Bank B at 22:35, set a linseed timer at 22:50, and jammed the North Gate from outside.',
    cluesMissed: missed,
    bluffReport: 'No forged evidence presented.',
    completedAt: new Date().toISOString(),
  };
}
