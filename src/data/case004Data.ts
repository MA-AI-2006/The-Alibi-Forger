import {
  CaseForgeryTemplate,
  CaseOutcome,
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
import { CASE_PORTRAITS } from '../utils/portraitPlates';

export const CASE004_COVER_IMAGE = '/assets/aistudio/image_8f08a84f.png';

export const CASE004_LOCATIONS: LocationDef[] = [
  {
    id: 'loc4_reception',
    name: 'Banque Mercier Reception',
    code: 'HALL 01 · ZURICH',
    subtitle: 'Marble banking hall guarded by brass grilles and estate courier bells',
    atmosphere:
      'Rain beats against tall arched windows; messengers await instructions while the Mercier engraving estate remains frozen.',
    lightingMood: 'Cold Alpine daylight across dark green marble counters',
    hotspots: [
      {
        id: 'hs4_courier_slip',
        label: 'Inspect Estate Courier Sign-In Sheet',
        detail:
          'A special night courier signed for "Bank Director Delivery" on Nov 04—the same evening Will B suddenly surfaced inside the vault.',
        clueNote: 'Will B arrived via an internal bank courier, not from the engraver’s home.',
      },
      {
        id: 'hs4_deposit_copy',
        label: 'Check Clerk’s Signature Reference Desk',
        detail:
          'A carbon teller slip bearing witness Heinrich Frei’s signature shows identical spacing—later traced onto Will B’s witness line.',
        clueNote: 'Witness signature on Will B matches an archived bank deposit slip.',
        unlocksEvidenceId: 'ev4_altered_sig',
      },
    ],
  },
  {
    id: 'loc4_private_banking',
    name: 'Private Banking Office',
    code: 'SUITE 02 · ESCROW',
    subtitle: 'Discreet teak consultation room handling offshore trust holdings',
    atmosphere:
      'Numbered bearer folders line brass-trimmed shelves. An unfiled wire transfer order bears Bank Director Margot Mercier’s personal seal.',
    lightingMood: 'Warm shaded desk lamp gleaming over numbered Zurich ledgers',
    hotspots: [
      {
        id: 'hs4_trust_ledger',
        label: 'Inspect "Rheinhold Trust Ltd." Folder',
        detail:
          'Shares in Rheinhold Trust Ltd.—beneficiary of Will B—route through a Basel fiduciary agent directly tied to Margot Mercier’s emergency bond pool.',
        clueNote: 'Will B enriches Margot Mercier’s own hidden holding trust.',
      },
      {
        id: 'hs4_loan_pledge',
        label: 'Examine Pre-Death Collateral Pledge',
        detail:
          'Confirms Margot secretly pledged Conrad Mercier’s entire engraving estate against an 850,000 CHF deficit four days before his death.',
        clueNote: 'If Foundation Will A stands, Margot faces immediate criminal audit.',
      },
    ],
  },
  {
    id: 'loc4_vault',
    name: 'Secure Document Vault',
    code: 'VAULT 07 · STEEL',
    subtitle: 'Riveted nineteenth-century steel strongroom guarding both disputed wills',
    atmosphere:
      'Gold bullion bars share green marble tables with iron magnifying lenses, wax loupes, and two sealed codicils waiting verification.',
    lightingMood: 'Dramatic vault sconce casting golden reflections off brass locks',
    hotspots: [
      {
        id: 'hs4_seal_loupe',
        label: 'Inspect Wax Seals Under Vault Loupe',
        detail:
          'Both wills show Conrad’s 1884 seal—yet Will B’s wax impression lacks crisp micro-lines and exhibits tiny casting air bubbles along the rim.',
        clueNote: 'Will B’s wax seal was re-cast from a damaged matrix rather than struck live.',
        unlocksEvidenceId: 'ev4_broken_stamp',
      },
      {
        id: 'hs4_vault_log',
        label: 'Read Dual-Key Vault Entry Log',
        detail:
          'Vault 07 opened late Nov 04 under Director override alone—Solicitor Vivienne Roche never co-signed the deposit of Will B.',
        clueNote: 'Margot bypassed dual-custody protocol when placing Will B into Vault 07.',
      },
    ],
  },
  {
    id: 'loc4_workshop',
    name: 'Engraving Workshop',
    code: 'ATELIER · RUE DU LAC',
    subtitle: 'Conrad Mercier’s burin benches, copper plates, and hot-press drying racks',
    atmosphere:
      'Ink-darkened floorboards, iron presses, and stacked rag paper. Beneath the master’s bench, a recessed panel guards hidden proofs.',
    lightingMood: 'Focused jewelers’ lamps hanging low over copper burins',
    hotspots: [
      {
        id: 'hs4_under_desk',
        label: 'Probe Beneath Master Engraving Desk',
        detail:
          'Latched under the oak drawer sits Conrad’s private memorandum: "Margot has pledged my collection without consent. Expose Banque Mercier’s forged liquidity bonds—leave all to the Foundation."',
        clueNote: 'Proves Conrad knew of Margot’s illegal pledge and forbade helping the bank.',
        unlocksEvidenceId: 'ev4_hidden_desk_doc',
      },
      {
        id: 'hs4_paper_rack',
        label: 'Inspect Rag Paper Shelf & Offcuts',
        detail:
          'Conrad’s genuine 1898 Zürich-Bütten stack ends cleanly; a missing 1924 trial batch from the apprentice drawer was signed out to a bank courier, not Lucien.',
        clueNote: 'Exonerates Lucien from stealing genuine workshop parchment.',
        unlocksEvidenceId: 'ev4_workshop_paper',
      },
    ],
  },
  {
    id: 'loc4_solicitor',
    name: 'Solicitor’s Archive',
    code: 'CHAMBER 04 · LEGAL',
    subtitle: 'Vivienne Roche’s oak filing cabinets stacked with ribbon-tied testaments',
    atmosphere:
      'Parchment drafts smell of dried lavender and legal dust. Appointment ledgers reveal conflicting November schedules.',
    lightingMood: 'Muted gray skylight over neat mahogany boxes',
    hotspots: [
      {
        id: 'hs4_bern_alibi',
        label: 'Check Nov 04 Railway & Court Ledger',
        detail:
          'Solicitor Roche was in Bern on Nov 04 when Will B was supposedly witnessed in Zurich—she accepted Margot’s verbal assurance without verifying the witness.',
        clueNote: 'Proves Will B’s witness line was fabricated during Roche’s absence.',
      },
      {
        id: 'hs4_draft_notes',
        label: 'Compare Two Instruction Memos',
        detail:
          'The Oct 28 draft matches Conrad’s personal shaky hand; the Nov 04 instruction was typed on Banque Mercier’s own typewriter ribbon.',
        clueNote: 'Second instruction originated inside the bank, not the atelier.',
      },
    ],
  },
  {
    id: 'loc4_reading_room',
    name: 'Private Estate Reading Room',
    code: 'SALON · RESIDENCE',
    subtitle: 'Quiet library where Conrad Mercier spent his final evenings',
    atmosphere:
      'Unopened correspondence sits beside a brass seal dealer’s catalog and family letters tucked inside an ivory writing slope.',
    lightingMood: 'Candlelit amber glow over velvet upholstery',
    hotspots: [
      {
        id: 'hs4_heiress_letters',
        label: 'Open Ivory Writing Slope',
        detail:
          'Concealed letters between Conrad and Isabelle Laurent reveal bitter estrangement over pawned proofs—confirming he cut her out unless she returned them.',
        clueNote: 'Explains Isabelle’s secret correspondence without implicating her in Will B.',
        unlocksEvidenceId: 'ev4_corresp_frag',
      },
      {
        id: 'hs4_keller_catalogue',
        label: 'Inspect Antique Seal Dealer Catalogue',
        detail:
          'Dealer August Keller annotated a rare 19th-century Venetian cinnabar-wax batch sold privately to client "M.M." under strict cash secrecy.',
        clueNote: 'Links rare Venetian wax directly to initials M.M. (Margot Mercier).',
        unlocksEvidenceId: 'ev4_seal_catalogue',
      },
    ],
  },
  {
    id: 'loc4_director_office',
    name: 'Bank Director’s Office',
    code: 'SUITE 01 · EXECUTIVE',
    subtitle: 'Margot Mercier’s fortified corner office overlooking the Limmat',
    atmosphere:
      'Polished walnut desk with twin crystal inkwells, an encrypted Basel ledger, and faint red shellac flakes inside the waste tray.',
    lightingMood: 'Crisp winter reflections mixed with emerald banker-lamp glow',
    hotspots: [
      {
        id: 'hs4_typewriter',
        label: 'Inspect Executive Typewriter Ribbon',
        detail:
          'A slight chipped "e" key on Margot’s office typewriter matches the exact broken serif appearing on the Nov 04 solicitor instruction memo.',
        clueNote: 'Physical type defect ties Will B’s instruction directly to Margot’s desk.',
      },
      {
        id: 'hs4_wax_flakes',
        label: 'Check Brass Ashtray & Waste Tray',
        detail:
          'Microscopic cinnabar-wax trimmings mixed with tea-stain cotton residue confirm someone practiced hot wax casting here.',
        clueNote: 'Margot cast the fraudulent wax impression right inside her office.',
      },
    ],
  },
];

export const CASE004_DOC_DIMENSIONS: DocumentAuthDimension[] = [
  {
    id: 'dim_ink',
    label: '01 · Ink & Handwriting',
    subtitle: 'Microscopic stroke tremor & iron-gall oxidation',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Authentic aged iron-gall ink showing natural age-74 wrist tremor across downstrokes ("C. Mercier") matching Conrad’s personal diaries.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Modern chemically darkened dye ink; unnatural uniform pressure with zero tremor—traced via pantograph or burin transfer from an old signature.',
    verdictSummary: 'ANOMALY: Will B’s signature lacks genuine tremor and uses accelerated dye ink.',
    anomalyDetected: true,
  },
  {
    id: 'dim_paper',
    label: '02 · Paper Texture',
    subtitle: 'Cotton fiber length & surface sizing',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Heavy 1898 hand-laid flax & linen rag fibers with natural deckle grain consistent with Conrad’s longtime workshop stock.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Machine-calendered 1924 wood-pulp blend soaked lightly in diluted black tea to mimic nineteenth-century yellowing.',
    verdictSummary: 'ANOMALY: Will B is artificially stained 1924 stock disguised as old archive paper.',
    anomalyDetected: true,
  },
  {
    id: 'dim_watermark',
    label: '03 · Watermarks',
    subtitle: 'Raking transmitted light through sheet matrix',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Clear mould-made watermark reading "ZÜRICH-BÜTTEN 1898" matching Conrad Mercier’s locked workshop stationery.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Faint commercial watermark "HELVETIA BOND 1924" shaved down near the margin—matching sheets issued to Banque Mercier’s courier office.',
    verdictSummary: 'ANOMALY: Watermark proves Will B postdates Conrad’s genuine paper cache.',
    anomalyDetected: true,
  },
  {
    id: 'dim_seals',
    label: '04 · Wax Seal Impressions',
    subtitle: 'Cinnabar-shellac fracture lines & rim relief',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Razor-sharp intaglio ridges from Conrad’s 1884 die, carrying the crisp diagonal nick at 4 o’clock pressed directly into hot wax.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Carries the same 1884 crest AND 4 o’clock nick—but blurred micro-edges and two air pinholes prove it was re-cast using putty from a broken die!',
    verdictSummary:
      'CRITICAL BREAKTHROUGH: Both seals share Conrad’s die, but Will B is a secondary putty-mold recast!',
    anomalyDetected: true,
    unlocksEvidenceId: 'ev4_broken_stamp',
  },
  {
    id: 'dim_engraving',
    label: '05 · Engraving Patterns',
    subtitle: 'Border flourishes & burin cross-hatching',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Hand-inked personal crest header pulled directly from Conrad’s studio proof press—fine burin taper with zero plate chatter.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Header border was photo-etched onto zinc rather than hand-cut by a master engraver—exonerating Apprentice Lucien Moreau’s hand!',
    verdictSummary:
      'ANOMALY: Will B’s header was mechanically copied—not cut by a trained master engraver like Lucien.',
    anomalyDetected: true,
  },
  {
    id: 'dim_dates',
    label: '06 · Document Dates',
    subtitle: 'Chronology vs solicitor & bank travel logs',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Executed Oct 28 in Zurich while Conrad, Solicitor Roche, and two studio witnesses were demonstrably present together.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Dated Nov 04 in Zurich—yet Solicitor Roche’s rail stub proves she spent all of Nov 04 in Bern, and Conrad was bedridden under sedation.',
    verdictSummary: 'ANOMALY: Nov 04 execution date is physically impossible given travel & medical logs.',
    anomalyDetected: true,
  },
  {
    id: 'dim_signatures',
    label: '07 · Signature Consistency',
    subtitle: 'Witness overlay & spacing calibration',
    willALabel: 'Will A · Foundation (Oct 28)',
    willAFinding:
      'Two independent witness signatures show natural baseline drift and spontaneous ink pooling.',
    willBLabel: 'Will B · Rheinhold Trust (Nov 04)',
    willBFinding:
      'Witness "Heinrich Frei" overlays 100% identically—millimeter for millimeter—onto a 1923 Banque Mercier teller deposit slip!',
    verdictSummary:
      'FORGERY PROVEN: Will B’s witness signature was traced verbatim from a Banque Mercier deposit slip.',
    anomalyDetected: true,
    unlocksEvidenceId: 'ev4_altered_sig',
  },
];

export const CASE004_EVIDENCE: EvidenceItem[] = [
  {
    id: 'ev4_will_a',
    title: 'First Disputed Will (Foundation Codicil)',
    code: 'WIL-401',
    category: 'document',
    timestamp: 'Oct 28 · Vault 07',
    location: 'Secure Document Vault',
    summary: 'Leaves Conrad Mercier’s collection & atelier to the public Mercier Alpine Graphic Foundation.',
    detailText:
      'Handwritten on 1898 cotton-rag parchment, sealed with Conrad’s crisp 1884 signet, dated Oct 28 and witnessed in person at Solicitor Roche’s Zurich chamber.',
    authenticText:
      'TESTAMENT A (OCT 28) · ESTATE & PLATES TO MERCIER GRAPHIC FOUNDATION · WATERMARK: ZÜRICH-BÜTTEN 1898.',
    linkedSuspects: ['vivienne_roche', 'lucien', 'margot'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 4, y: 6, rotation: -1.5 },
  },
  {
    id: 'ev4_will_b',
    title: 'Second Disputed Will (Rheinhold Trust)',
    code: 'WIL-402',
    category: 'document',
    timestamp: 'Nov 04 · Vault 07',
    location: 'Secure Document Vault',
    summary: 'Transfers everything to "Rheinhold Trust Ltd.", surfaced inside Vault 07 hours after Conrad’s death.',
    detailText:
      'Dated Nov 04 and sealed with Conrad’s 1884 crest—yet typed instructions arrived via bank courier while Solicitor Roche was away in Bern.',
    authenticText:
      'TESTAMENT B (NOV 04) · ALL ASSETS TO RHEINHOLD TRUST LTD. · DEPOSITED BY DIRECTOR OVERRIDE.',
    linkedSuspects: ['margot', 'vivienne_roche'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 26, y: 6, rotation: 1.6 },
  },
  {
    id: 'ev4_wax_seals',
    title: 'Comparative Wax Seal Impressions',
    code: 'SEL-403',
    category: 'photograph',
    timestamp: 'Vault Loupe · 10x',
    location: 'Secure Document Vault',
    summary: 'Both wills carry Conrad’s 1884 seal—yet Will B’s impression shows casting bubbles and blunted relief.',
    detailText:
      'High-magnification raking light confirms Will A was stamped directly with hot metal, whereas Will B was poured from a putty impression of the broken stamp.',
    authenticText:
      'SEAL COMPARE · WILL A: SHARP INTAGLIO · WILL B: AIR PINHOLES + ROUNDED RIDGES (SECONDARY CAST).',
    linkedSuspects: ['august', 'margot'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 48, y: 8, rotation: -1.1 },
  },
  {
    id: 'ev4_watermark_sample',
    title: 'Document Watermark & Paper Sample',
    code: 'WTM-404',
    category: 'document',
    timestamp: 'Lab Test · Vault',
    location: 'Secure Document Vault',
    summary: 'Will A uses genuine 1898 Zürich-Bütten rag; Will B uses tea-stained 1924 commercial Helvetia Bond.',
    detailText:
      'Transmitted illumination exposes "HELVETIA BOND 1924" shaved along Will B’s lower edge—stock exclusively ordered by Banque Mercier’s executive floor.',
    authenticText:
      'WATERMARK ASSAY · WILL A: ZÜRICH-BÜTTEN 1898 · WILL B: HELVETIA BOND 1924 (TEA-STAINED).',
    linkedSuspects: ['margot', 'lucien'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 70, y: 7, rotation: 2.0 },
  },
  {
    id: 'ev4_unfinished_plate',
    title: 'Unfinished Copper Engraving Plate #00',
    code: 'PLT-405',
    category: 'photograph',
    timestamp: 'Nov 02 · Atelier',
    location: 'Engraving Workshop',
    summary: 'Secret copper plate held by Apprentice Lucien—engraving forged Banque Mercier security bond serials.',
    detailText:
      'At first glance suspicious, loupe inspection proves Plate #00 is NOT a legal will plate: it is an evidentiary engraving Conrad ordered Lucien to cut exposing forged bank bonds!',
    authenticText:
      'PLATE #00 (UNLISTED) · CONTAINS COMPARISON PROOF OF COUNTERFEIT BANQUE MERCIER BONDS — NOT A WILL.',
    linkedSuspects: ['lucien', 'margot'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 6, y: 37, rotation: 1.4 },
  },
  {
    id: 'ev4_workshop_inv',
    title: 'Old Workshop Inventory Ledger',
    code: 'INV-406',
    category: 'log',
    timestamp: 'Oct 15 · Atelier',
    location: 'Engraving Workshop',
    summary: 'Lists every legal die and paper batch—proving Plate #00 was omitted deliberately by Conrad’s own hand.',
    detailText:
      'Conrad’s margin key explains: "Plate #00 omitted from public inventory for apprentice Lucien’s protection during bank audit."',
    authenticText:
      'WORKSHOP LEDGER · PLATE #00 EXCLUDED BY MASTER CONRAD · 1898 PAPER STACK ACCOUNTED FOR IN FULL.',
    linkedSuspects: ['lucien'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 28, y: 39, rotation: -1.6 },
  },
  {
    id: 'ev4_bank_tx',
    title: 'Private Banking Transaction Record',
    code: 'BNK-407',
    category: 'financial',
    timestamp: 'Nov 01 · Escrow',
    location: 'Private Banking Office',
    summary: 'Margot Mercier pledged Conrad’s engraving collection against an unauthorized 850,000 CHF bank deficit.',
    detailText:
      'Signed solely by Director Margot Mercier four days before Conrad died—routing the concealed collateral under "Rheinhold Trust Ltd."',
    authenticText:
      'ESCROW PLEDGE #991 · 850,000 CHF LIQUIDITY BRIDGE · COLLATERAL: MERCIER ESTATE · AUTH: M. MERCIER.',
    linkedSuspects: ['margot'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 50, y: 40, rotation: 1.1 },
  },
  {
    id: 'ev4_solicitor_ledger',
    title: 'Solicitor’s Appointment Ledger',
    code: 'SOL-408',
    category: 'log',
    timestamp: 'Oct 28 & Nov 04',
    location: 'Solicitor’s Archive',
    summary: 'Confirms Solicitor Roche witnessed Will A on Oct 28, but spent all of Nov 04 away in Bern.',
    detailText:
      'Roche received a typed Nov 04 instruction memo from the bank without realizing she could not lawfully attest a document signed in her absence.',
    authenticText:
      'SOLICITOR DIARY · OCT 28: ZURICH (WILL A WITNESSED) · NOV 04: BERN COURT HEARING ALL DAY.',
    linkedSuspects: ['vivienne_roche', 'margot'],
    discovered: true,
    isImportant: false,
    boardPosition: { x: 72, y: 39, rotation: -1.8 },
  },
  {
    id: 'ev4_inheritance_note',
    title: 'Handwritten Inheritance Instruction Note',
    code: 'NTE-409',
    category: 'document',
    timestamp: 'Oct 27 · Residence',
    location: 'Private Estate Reading Room',
    summary: 'Conrad’s personal note instructing Roche to shield his collection inside a public foundation forever.',
    detailText:
      'Expressly warns: "On no account let Banque Mercier pledge or liquidate a single copper plate after my death."',
    authenticText:
      'CONRAD TO ROCHE (OCT 27): "MUST PASS TO PUBLIC FOUNDATION — NEVER TO BANK TRUSTEES."',
    linkedSuspects: ['vivienne_roche', 'margot'],
    discovered: true,
    isImportant: true,
    boardPosition: { x: 8, y: 67, rotation: -0.9 },
  },
  {
    id: 'ev4_broken_stamp',
    title: 'Broken 1884 Sealing Stamp & Putty Trace',
    code: 'STM-410',
    category: 'photograph',
    timestamp: 'Oct 30 · Vault 07',
    location: 'Secure Document Vault',
    summary: 'Conrad’s cracked 1884 brass signet shows fresh silicone-putty mold traces matching Will B’s recast wax.',
    detailText:
      'Because the original handle fractured on Oct 30, whoever sealed Will B on Nov 04 pressed warm Venetian wax into a putty cast taken off the fractured die.',
    authenticText:
      'BROKEN DIE #1884 · PUTTY RESIDUE IN CREVICES · DIRECTLY MATCHES WILL B RE-CAST AIR BUBBLES.',
    linkedSuspects: ['august', 'margot'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 27, y: 70, rotation: 1.3 },
    discoveryHint: 'Inspect Wax Seals in Vault 07 or compare Dimension 04 in the Document Lab.',
  },
  {
    id: 'ev4_corresp_frag',
    title: 'Concealed Heiress Correspondence',
    code: 'COR-411',
    category: 'document',
    timestamp: 'Oct 19 · Residence',
    location: 'Private Estate Reading Room',
    summary: 'Letters proving Isabelle Laurent pawned family plates years ago—explaining why she hid her mail.',
    detailText:
      'Conrad forgave Isabelle personally yet refused to leave the master collection to her—confirming she had grievance against Will A, yet zero link to Rheinhold Trust.',
    authenticText:
      'CONRAD TO ISABELLE: "UNTIL THE PAWNED PROOFS RETURN, MY COLLECTION BELONGS TO THE FOUNDATION."',
    linkedSuspects: ['isabelle_laurent'],
    discovered: false,
    isImportant: false,
    boardPosition: { x: 46, y: 72, rotation: -1.4 },
    discoveryHint: 'Open the ivory writing slope in the Reading Room or press Isabelle Laurent.',
  },
  {
    id: 'ev4_seal_catalogue',
    title: 'Historical Seal & Wax Sale Catalogue',
    code: 'CAT-412',
    category: 'financial',
    timestamp: 'Nov 02 · Keller',
    location: 'Private Estate Reading Room',
    summary: 'Dealer August Keller’s annotated ledger logging rare 19th-century Venetian wax sold to "M.M." in cash.',
    detailText:
      'Cash receipt for antique cinnabar-shellac sticks + impression putty sold Nov 02 to initials "M.M."—accompanied by Keller’s anxious margin note.',
    authenticText:
      'KELLER RARE SEALS · NOV 02 CASH SALE: 19C VENETIAN WAX + CASTING PUTTY TO CLIENT "M.M.".',
    linkedSuspects: ['august', 'margot'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 65, y: 69, rotation: 1.5 },
    discoveryHint: 'Examine the dealer catalog in the Reading Room or press August Keller on his cash sales.',
  },
  {
    id: 'ev4_altered_sig',
    title: 'Altered Witness Signature Overlay',
    code: 'SIG-413',
    category: 'document',
    timestamp: 'Nov 04 · Reception',
    location: 'Banque Mercier Reception',
    summary: '100% identical stroke overlay proves witness "Heinrich Frei" was traced from a 1923 deposit slip.',
    detailText:
      'Mathematically impossible for two human signatures to match down to 0.1 mm—exposing Will B’s witness line as a desk trace done inside Banque Mercier.',
    authenticText:
      'OVERPRINT ASSAY · WITNESS "H. FREI" ON WILL B MATCHES 1923 BANK TELLER SLIP #442 IDENTICALLY.',
    linkedSuspects: ['margot', 'vivienne_roche'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 80, y: 68, rotation: -1.2 },
    discoveryHint: 'Check the Reception reference desk or compare Dimension 07 in the Document Lab.',
  },
  {
    id: 'ev4_workshop_paper',
    title: 'Workshop Paper Stock Micro-Sample',
    code: 'PAP-414',
    category: 'document',
    timestamp: 'Nov 03 · Atelier',
    location: 'Engraving Workshop',
    summary: 'Proves the 1924 paper sheet used for Will B was dispatched to Bank Suite 01, clearing Lucien’s bench.',
    detailText:
      'Microscopic fiber match proves Will B’s paper was never cut from Conrad’s 1898 studio rag rack, but pulled from Banque Mercier’s executive correspondence folder.',
    authenticText:
      'PAPER STOCK TRACE · 1924 HELVETIA BOND ASSIGNED TO EXECUTIVE SUITE 01 (M. MERCIER) — NOT ATELIER.',
    linkedSuspects: ['lucien', 'margot'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 16, y: 80, rotation: 1.1 },
    discoveryHint: 'Inspect the Engraving Workshop paper shelf or question Lucien about workshop stock.',
  },
  {
    id: 'ev4_hidden_desk_doc',
    title: 'Hidden Document Beneath Engraving Desk',
    code: 'HID-415',
    category: 'document',
    timestamp: 'Nov 02 · Atelier',
    location: 'Engraving Workshop',
    summary: 'Conrad’s concealed memorandum warning that Margot illegally pledged his estate against bank bond losses.',
    detailText:
      'Hidden inside a secret compartment under Conrad’s bench: explains WHY Conrad commissioned Plate #00 and why Margot desperately needed Will B to silence the Foundation audit.',
    authenticText:
      'CONRAD SECRET MEMO (NOV 02): "MARGOT PLEDGED MY ESTATE TO COVER MERCIER DEFICIT · MUST GUARD WILL A."',
    linkedSuspects: ['margot', 'lucien'],
    discovered: false,
    isImportant: true,
    boardPosition: { x: 52, y: 81, rotation: -1.3 },
    discoveryHint: 'Probe beneath the master desk in the Engraving Workshop or earn Lucien’s trust.',
  },
];

export const CASE004_CONTRADICTIONS: ContradictionDefinition[] = [
  {
    id: 'c4_paper_fraud',
    pair: ['ev4_will_b', 'ev4_watermark_sample'],
    title: 'Tea-Stained 1924 Paper Behind Disputed Will B',
    suspectId: 'margot',
    summary:
      'Will B claims nineteenth-century workshop origin, yet watermark testing proves it is tea-stained 1924 Helvetia Bond from the executive bank floor.',
    timelineAnchor: 'Nov 04 · Vault 07',
    journalEntry:
      'Will B (Rheinhold Trust) is written on artificially aged 1924 bank stationery, proving it fraudulent.',
  },
  {
    id: 'c4_seal_recast',
    pair: ['ev4_wax_seals', 'ev4_broken_stamp'],
    title: 'Putty Re-Cast From Broken 1884 Signet',
    suspectId: 'margot',
    summary:
      'Will B’s authentic-looking crest carries air pinholes and putty traces from Conrad’s fractured 1884 stamp—not a genuine live strike.',
    timelineAnchor: 'Nov 02–04 · Sealing Bench',
    journalEntry:
      'Both wills bear the same crest because Will B’s seal was re-cast via putty off the broken 1884 die.',
  },
  {
    id: 'c4_bank_motive',
    pair: ['ev4_bank_tx', 'ev4_hidden_desk_doc'],
    title: '850,000 CHF Illegal Pledge Exposed by Conrad',
    suspectId: 'margot',
    summary:
      'Conrad’s hidden desk memo proves he discovered Margot’s 850,000 CHF unauthorized pledge and refused to rescue Banque Mercier—giving Margot direct motive to forge Will B.',
    timelineAnchor: 'Nov 01–02 · Suite 02 & Atelier',
    journalEntry:
      'Margot forged Will B to hand the collection to Rheinhold Trust Ltd. before the Foundation Will exposed her 850,000 CHF deficit pledge.',
  },
  {
    id: 'c4_wax_sale',
    pair: ['ev4_seal_catalogue', 'ev4_workshop_paper'],
    title: 'Venetian Wax & Bank Paper Traced to Suite 01',
    suspectId: 'august',
    summary:
      'August Keller sold rare antique wax and putty to client "M.M." on Nov 02, pairing directly with the 1924 paper traced to Margot’s executive suite.',
    timelineAnchor: 'Nov 02–03 · Zurich',
    journalEntry:
      'Client "M.M." in Keller’s secret cash ledger is Margot Mercier, who paired antique wax with bank paper.',
  },
  {
    id: 'c4_witness_fraud',
    pair: ['ev4_solicitor_ledger', 'ev4_altered_sig'],
    title: 'Impossible Nov 04 Execution & Traced Witness',
    suspectId: 'vivienne_roche',
    summary:
      'Solicitor Roche was in Bern all of Nov 04, and Will B’s witness line traces 100% identically over a 1923 Banque Mercier deposit slip.',
    timelineAnchor: 'Nov 04 · Bern / Zurich',
    journalEntry:
      'Will B was never lawfully witnessed—its witness signature was traced from an old bank slip while Roche was out of town.',
  },
  {
    id: 'c4_plate_alibi',
    pair: ['ev4_unfinished_plate', 'ev4_workshop_inv'],
    title: 'Apprentice Plate #00 Clears Lucien Moreau',
    suspectId: 'lucien',
    summary:
      'Lucien’s unlisted copper plate exposes counterfeit Banque Mercier liquidity bonds per Conrad’s own order—clearing him of forging the will.',
    timelineAnchor: 'Oct 15 – Nov 02 · Atelier',
    journalEntry:
      'Lucien hid Plate #00 to protect Conrad’s anti-counterfeit investigation against the bank, not to forge Will B.',
  },
];

export const CASE004_SUSPECTS: Record<SuspectId, SuspectState> = {
  margot: {
    id: 'margot',
    name: 'Margot Mercier',
    role: 'The Bank Director',
    age: 46,
    portraitUrl: CASE_PORTRAITS.margot,
    bio: 'Formidable managing director of Banque Mercier overseeing Zurich private trusts and the Mercier estate escrow.',
    relationshipToArtwork: 'Authorized custodian of Vault 07 and bank credit lines secured by the estate.',
    publicPersonality: 'Ice-calm institutional rigor, speaks with clipped banking finality.',
    claimedAlibi:
      'I froze both disputed wills inside Vault 07 purely for neutral fiduciary protection until a court rules.',
    hiddenSecret:
      'Authorized an illegal 850,000 CHF pledge against the collection, bought Venetian wax from Keller ("M.M."), recast the 1884 seal, traced a witness signature, and fabricated Will B naming her proxy Rheinhold Trust Ltd.',
    privateMotive: 'Preventing audit exposure and prison over her 850,000 CHF bank pledge.',
    stress: 20,
    trust: 40,
    suspicion: 22,
    emotionalState: 'Coolly Imperious',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Presents herself as a neutral guardian of Vault 07.',
    messages: [
      {
        id: 'm4_mg_1',
        role: 'suspect',
        text: 'Banque Mercier does not gamble on sentiment, Inspector. Two documents bear Master Conrad’s wax crest; until provenance is settled mathematically, not a franc leaves Vault Seven.',
        timestamp: '10:15',
        stressAfter: 20,
        emotionalState: 'Coolly Imperious',
      },
    ],
  },
  lucien: {
    id: 'lucien',
    name: 'Lucien Moreau',
    role: 'The Master Engraver’s Apprentice',
    age: 27,
    portraitUrl: CASE_PORTRAITS.lucien,
    bio: 'Devoted senior apprentice trained for eight years directly under Master Conrad Mercier.',
    relationshipToArtwork: 'Closest craftsman to Conrad’s workshop tools, burins, and 1884 seal die.',
    publicPersonality: 'Earnest, intense, ink-stained hands, protective of his master’s memory.',
    claimedAlibi:
      'I locked the atelier on Nov 03 and never touched either will or cast any wax impression.',
    hiddenSecret:
      'Possesses an unlisted copper plate (#00) commissioned secretly by Conrad to document forged bank liquidity bonds—terrified the police will assume he cut Will B.',
    privateMotive: 'Protecting Conrad’s hidden anti-fraud mission and clearing his own name.',
    stress: 38,
    trust: 44,
    suspicion: 45,
    emotionalState: 'Anxiously Guarded',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Hides unlisted Plate #00 while insisting he never forged a will.',
    messages: [
      {
        id: 'm4_lc_1',
        role: 'suspect',
        text: 'Master Conrad trusted his collection to the public Foundation—I swear it. Look at the burin cuts on that second document if you know anything about engraving; it is mechanical rubbish.',
        timestamp: '10:17',
        stressAfter: 38,
        emotionalState: 'Anxiously Guarded',
      },
    ],
  },
  vivienne_roche: {
    id: 'vivienne_roche',
    name: 'Vivienne Roche',
    role: 'The Family Solicitor',
    age: 54,
    portraitUrl: CASE_PORTRAITS.vivienne_roche,
    bio: 'Senior Zurich probate counsel who drafted Conrad Mercier’s estates for twenty years.',
    relationshipToArtwork: 'Drafted Will A and provisionally filed conflicting Nov 04 instructions.',
    publicPersonality: 'Precise, formal, acutely sensitive to professional negligence accusations.',
    claimedAlibi:
      'I received proper testamentary amendments from the estate and placed both documents under bank lock according to statute.',
    hiddenSecret:
      'Was absent in Bern on Nov 04 and negligently accepted Margot’s typed instruction memo and pre-signed Will B into escrow without examining the witness in person.',
    privateMotive: 'Concealing legal malpractice and blind deference to Banque Mercier.',
    stress: 28,
    trust: 46,
    suspicion: 28,
    emotionalState: 'Formally Evasive',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Hides her Nov 04 absence in Bern when Will B was filed.',
    messages: [
      {
        id: 'm4_vr_1',
        role: 'suspect',
        text: 'Probate law leaves no room for improvisation, Detective. Two competing instruments reached my desk with intact seals—naturally the bank had to freeze disbursement.',
        timestamp: '10:19',
        stressAfter: 28,
        emotionalState: 'Formally Evasive',
      },
    ],
  },
  august: {
    id: 'august',
    name: 'August Keller',
    role: 'The Antique Seal Dealer',
    age: 63,
    portraitUrl: CASE_PORTRAITS.august,
    bio: 'Specialist authenticator of historic European wax seals, signets, and shellac pigments.',
    relationshipToArtwork: 'Sold Conrad’s antique Venetian sealing wax decades ago—and supplied a fresh cash order Nov 02.',
    publicPersonality: 'Pedantic, theatrical, terrified of losing guild certification.',
    claimedAlibi:
      'I only examined the seals professionally after Conrad passed and offered neutral historical notes.',
    hiddenSecret:
      'Sold rare 19th-century Venetian cinnabar-wax and putty molding compound on Nov 02 for cash to client "M.M." without filing a provenance receipt.',
    privateMotive: 'Preserving his antiquities dealer license and wealthy clientele.',
    stress: 31,
    trust: 42,
    suspicion: 34,
    emotionalState: 'Nervously Pedantic',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Discusses wax chemistry broadly while hiding his Nov 02 cash sale.',
    messages: [
      {
        id: 'm4_ak_1',
        role: 'suspect',
        text: 'True nineteenth-century cinnabar shellac is practically extinct on the open market, Detective. You cannot simply walk into a stationer and buy Conrad Mercier’s wax blend.',
        timestamp: '10:21',
        stressAfter: 31,
        emotionalState: 'Nervously Pedantic',
      },
    ],
  },
  isabelle_laurent: {
    id: 'isabelle_laurent',
    name: 'Isabelle Laurent',
    role: 'The Estranged Heiress',
    age: 34,
    portraitUrl: CASE_PORTRAITS.isabelle_laurent,
    bio: 'Distant grand-niece of Conrad Mercier who expected an estate stipend until past family disputes.',
    relationshipToArtwork: 'Estranged relative omitted from both wills unless she returned pawned proofs.',
    publicPersonality: 'Elegant, proud, prickly when her personal finances are probed.',
    claimedAlibi:
      'I had no business inside the bank vaults and only learned of two competing wills this morning.',
    hiddenSecret:
      'Concealed stern Oct 19 letters where Conrad cut her out over pawned family engravings—though she had zero hand in forging Will B for Rheinhold Trust.',
    privateMotive: 'Hiding estrangement letters to preserve social standing and claim leverage.',
    stress: 26,
    trust: 43,
    suspicion: 29,
    emotionalState: 'Proudly Guarded',
    revealedFactIds: [],
    contradictionsExposed: [],
    conversationSummary: 'Conceals Oct 19 letters while resenting both Foundation & Trust.',
    messages: [
      {
        id: 'm4_il_1',
        role: 'suspect',
        text: 'Conrad made promises to family long before foundations and offshore trusts existed. Do not confuse my anger at being cut out with forgery—I would never invent a Zurich shell trust.',
        timestamp: '10:23',
        stressAfter: 26,
        emotionalState: 'Proudly Guarded',
      },
    ],
  },
};

export const CASE004_TIMELINE: TimelineEvent[] = [
  {
    id: 't4_1',
    time: 'Oct 28',
    title: 'Genuine Foundation Will (Will A) Executed',
    category: 'official',
    suspectId: 'vivienne_roche',
    description: 'Conrad executes Will A on 1898 cotton-rag parchment before Solicitor Roche, naming the public Foundation.',
    claimedLocation: 'Witnessed properly in Zurich.',
    actualEvent: 'Confirmed authentic across ink tremor, 1898 watermark, and crisp live seal.',
  },
  {
    id: 't4_2',
    time: 'Nov 01',
    title: 'Margot Authorizes 850,000 CHF Collateral Pledge',
    category: 'contradiction',
    suspectId: 'margot',
    description: 'Bank Director Margot Mercier pledges the estate against an illicit deficit before Conrad’s death.',
    claimedLocation: 'Margot claimed purely neutral escrow custody.',
    actualEvent: 'Private banking ledger confirms Margot pledged Conrad’s estate without authority.',
    unlockedByContradictionId: 'c4_bank_motive',
  },
  {
    id: 't4_3',
    time: 'Nov 02',
    title: 'Venetian Wax Sale & Conrad’s Secret Memo',
    category: 'contradiction',
    suspectId: 'august',
    description: 'Conrad hides a memo naming Margot’s bank pledge beside Lucien’s Plate #00 while "M.M." buys Venetian wax & putty from Keller.',
    claimedLocation: 'Keller denied unusual cash sales.',
    actualEvent: 'Keller catalog entry & Conrad’s hidden desk document connect both threads.',
    unlockedByContradictionId: 'c4_wax_sale',
  },
  {
    id: 't4_4',
    time: 'Nov 04',
    title: 'Will B Fabricated & Traced During Roche’s Absence',
    category: 'contradiction',
    suspectId: 'margot',
    description: 'While Solicitor Roche spends the day in Bern, Margot casts Will B’s seal from putty, traces witness H. Frei from a 1923 deposit slip, and locks Will B in Vault 07.',
    claimedLocation: 'Presented as Conrad’s deathbed codicil.',
    actualEvent: '1924 paper, recast seal bubbles, and traced deposit-slip signature prove forgery.',
    unlockedByContradictionId: 'c4_witness_fraud',
  },
];

export const CASE004_FORGERY_TEMPLATES: CaseForgeryTemplate[] = [
  {
    evidenceId: 'ev4_will_b',
    categoryLabel: 'Document Timestamp',
    defaultDate: 'Oct 29',
    defaultTime: '16:15',
    defaultSubject: 'Testament B Executed Pre-Stroke in Zurich',
    origDate: 'Nov 04',
    origTime: '19:40',
    origSubject: 'Rheinhold Trust Transfer',
    formatLine: (date, time, subject) =>
      `CODICIL METADATA · DATED: ${date} ${time} · ${subject}`,
  },
  {
    evidenceId: 'ev4_solicitor_ledger',
    categoryLabel: 'Signature & Witness Record',
    defaultDate: 'Nov 04',
    defaultTime: '17:00',
    defaultSubject: 'Co-Witnessed by V. Roche & L. Moreau',
    origDate: 'Nov 04',
    origTime: 'All Day',
    origSubject: 'V. Roche Absent in Bern',
    formatLine: (date, time, subject) =>
      `ATTESTATION LEDGER · ${date} ${time} · SIGNATORIES: ${subject}`,
  },
  {
    evidenceId: 'ev4_wax_seals',
    categoryLabel: 'Wax Seal Comparison',
    defaultDate: 'Nov 04',
    defaultTime: 'Lab 10x',
    defaultSubject: 'Putty Cast Traced to L. Moreau Bench',
    origDate: 'Vault 07',
    origTime: '10x Loupe',
    origSubject: 'Will B Secondary Cast Bubbles',
    formatLine: (date, time, subject) =>
      `WAX SEAL ASSAY (${date} · ${time}) · FINDING: ${subject}`,
  },
  {
    evidenceId: 'ev4_unfinished_plate',
    categoryLabel: 'Engraving Pattern Proof',
    defaultDate: 'Nov 03',
    defaultTime: 'Atelier',
    defaultSubject: 'Plate #00 Cut for Will B Header Forgery',
    origDate: 'Nov 02',
    origTime: 'Atelier',
    origSubject: 'Counterfeit Bond Comparison Plate',
    formatLine: (date, time, subject) =>
      `COPPER PLATE #00 AUDIT · ${date} (${time}) · ${subject}`,
  },
  {
    evidenceId: 'ev4_workshop_inv',
    categoryLabel: 'Historical Document Record',
    defaultDate: 'Nov 02',
    defaultTime: 'Suite 01',
    defaultSubject: '1898 Rag Paper Issued to I. Laurent',
    origDate: 'Oct 15',
    origTime: 'Atelier',
    origSubject: '1898 Stack Complete · Plate #00 Omitted',
    formatLine: (date, time, subject) =>
      `HISTORICAL ARCHIVE RECORD · ${date} (${time}) · ${subject}`,
  },
];

export const CASE004_GENUINE_WILL_OPTIONS = [
  {
    id: 'will_a_foundation',
    label: 'Will A (Oct 28) — Leaves the estate & plates to the Mercier Alpine Graphic Foundation',
  },
  {
    id: 'will_b_trust',
    label: 'Will B (Nov 04) — Transfers the estate & plates to Rheinhold Trust Ltd.',
  },
];

export const CASE004_MOTIVES = [
  {
    id: 'm4_cover_pledge',
    label: 'Hiding an unauthorized 850,000 CHF pre-death collateral pledge against Conrad’s estate by diverting it to Rheinhold Trust Ltd.',
  },
  {
    id: 'm4_apprentice_greed',
    label: 'Seizing master copper plates to sell counterfeit bond dies across Europe',
  },
  {
    id: 'm4_heiress_revenge',
    label: 'Reclaiming family inheritance after being cut out over pawned proofs',
  },
];

export const CASE004_METHODS = [
  {
    id: 'meth4_putty_trace',
    label: 'Re-cast the broken 1884 seal with Keller’s Venetian wax & putty, forged Will B on 1924 bank bond paper, and traced a 1923 deposit-slip witness while Roche was in Bern',
  },
  {
    id: 'meth4_apprentice_press',
    label: 'Cut a fresh counterfeit brass signet on Plate #00 and pressed Will B onto stolen 1898 workshop parchment',
  },
  {
    id: 'meth4_solicitor_swap',
    label: 'Bribed Solicitor Roche to unstitch Will A’s authentic wax ribbon and sew it onto an altered trust codicil',
  },
];

export const CASE004_STICKY_NOTES: StickyNote[] = [
  {
    id: 'n4_1',
    text: 'Do NOT assume Apprentice Lucien is guilty just because he hides Plate #00—check the Document Lab!',
    color: 'gold',
    x: 10,
    y: 12,
    rotation: -1.6,
  },
  {
    id: 'n4_2',
    text: 'Compare ALL 7 forensic dimensions between Will A & Will B in the Document Lab tab.',
    color: 'rose',
    x: 34,
    y: 16,
    rotation: 1.5,
  },
  {
    id: 'n4_3',
    text: 'Who is client "M.M." in August Keller’s Venetian wax ledger?',
    color: 'ivory',
    x: 58,
    y: 10,
    rotation: -1.2,
  },
];

export const CASE004_JOURNAL: JournalEntry[] = [
  {
    id: 'j4_init_1',
    tab: 'case_notes',
    title: 'Briefing · Two Contradictory Wills at Banque Mercier',
    body: 'Master Engraver Conrad Mercier has died unexpectedly, leaving two mutually exclusive wills—each bearing his own workshop’s 1884 seal. Use the Document Authentication Lab and Workshop files before naming both the genuine will and the forger.',
    createdAt: '10:10',
    isAutoLogged: true,
  },
];

export function evaluateCase004Accusation(
  state: GameState,
  accusedId: SuspectId,
  motiveId: string,
  methodId: string,
  evidenceIds: string[],
  genuineWillId = 'will_a_foundation'
): CaseOutcome {
  const discoveredCount = state.evidence.filter((e) => e.discovered).length;
  const contradictionCount = state.discoveredContradictionIds.length;
  const authCount = state.authenticatedDimensions?.length || 0;
  const forgedUsed = evidenceIds.some((id) => state.forgedEvidence.some((f) => f.id === id));

  const keyAuthenticIds = new Set([
    'ev4_will_a',
    'ev4_will_b',
    'ev4_wax_seals',
    'ev4_watermark_sample',
    'ev4_bank_tx',
    'ev4_broken_stamp',
    'ev4_seal_catalogue',
    'ev4_altered_sig',
    'ev4_hidden_desk_doc',
  ]);
  const strongAuthenticCount = evidenceIds.filter((id) => keyAuthenticIds.has(id)).length;

  const isRightSuspect = accusedId === 'margot';
  const isRightWill = genuineWillId === 'will_a_foundation';
  const isRightMotive = motiveId === 'm4_cover_pledge';
  const isRightMethod = methodId === 'meth4_putty_trace';

  const motiveLabel = CASE004_MOTIVES.find((m) => m.id === motiveId)?.label || motiveId;
  const methodLabel = CASE004_METHODS.find((m) => m.id === methodId)?.label || methodId;
  const willLabel =
    CASE004_GENUINE_WILL_OPTIONS.find((w) => w.id === genuineWillId)?.label || genuineWillId;
  const missed = state.evidence.filter((e) => !e.discovered).map((e) => `${e.title} (${e.code})`);

  let score =
    (isRightSuspect ? 30 : 6) +
    (isRightWill ? 16 : 0) +
    (isRightMotive ? 12 : 0) +
    (isRightMethod ? 12 : 0) +
    Math.min(12, discoveredCount * 0.8) +
    Math.min(10, contradictionCount * 1.7) +
    Math.min(8, authCount * 1.2) -
    (forgedUsed ? 20 : 0);
  score = Math.max(8, Math.min(100, Math.round(score)));

  // Outcome 3: Partial Truth (identified fraudulent Will B / genuine Will A, but accused wrong person)
  if (!isRightSuspect && isRightWill) {
    return {
      ending: 'partial_truth',
      title: 'Partial Truth · Wrongful Forger Named',
      subtitle: 'You upheld Will A for the Foundation, yet the true architect inside Suite 01 escaped.',
      rating: 'Rank C+ · Partial Truth',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      genuineWillChosen: willLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: forgedUsed,
      summary: `Your forensic comparison correctly identified Will B as fraudulent and protected Will A for the Foundation—but by accusing ${state.suspects[accusedId].name}, you missed Bank Director Margot Mercier’s 850,000 CHF collateral pledge and putty-cast forgery.`,
      whatReallyHappened:
        'Bank Director Margot Mercier secretly pledged Conrad’s estate for 850,000 CHF on Nov 01. When Conrad uncovered it (Hidden Desk Memo & Plate #00), Margot bought antique Venetian wax and putty from August Keller ("M.M."), recast the fractured 1884 seal onto 1924 bank bond paper, and traced a 1923 deposit-slip signature while Solicitor Roche was in Bern.',
      cluesMissed: missed,
      bluffReport: forgedUsed
        ? 'Forged exhibits flagged by Zurich probate court.'
        : 'Document authenticity upheld for Will A, though criminal attribution missed.',
      completedAt: new Date().toISOString(),
    };
  }

  // Outcome 4: Failed investigation (wrong culprit & wrong will)
  if (!isRightSuspect) {
    return {
      ending: 'wrongful_accusation',
      title: 'Failed Investigation at Banque Mercier',
      subtitle: 'The fraudulent Rheinhold Trust stood unchallenged while an innocent party fell.',
      rating: 'Rank D · Estate Compromised',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      genuineWillChosen: willLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: forgedUsed,
      summary: `You accused ${state.suspects[accusedId].name} and failed to overturn Will B. Within forty-eight hours, Rheinhold Trust Ltd. liquidated the Mercier Engraving Collection to bury Banque Mercier’s illicit 850,000 CHF deficit.`,
      whatReallyHappened:
        'Will A (Foundation) was genuine. Bank Director Margot Mercier forged Will B using 1924 tea-stained bank paper, putty-cast wax off the broken 1884 seal using August Keller’s Venetian wax ("M.M."), and a traced witness signature from a 1923 deposit slip.',
      cluesMissed: missed,
      bluffReport: forgedUsed
        ? 'Fabricated documents collapsed under Zurich banking review.'
        : 'Insufficient forensic distinction between Will A and Will B.',
      completedAt: new Date().toISOString(),
    };
  }

  if (forgedUsed) {
    return {
      ending: 'dangerous_deception',
      title: 'Dangerous Deception in Vault Seven',
      subtitle: 'Margot Mercier fell, yet your own fabricated exhibits sparked a Zurich judicial inquiry.',
      rating: 'Rank B · Tainted Verdict',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      genuineWillChosen: willLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: true,
      summary:
        'Facing arrest over the 850,000 CHF pledge, Margot Mercier admitted fabricating Will B—yet fighting forgery with forgery left Swiss probate judges censuring your closing dossier.',
      whatReallyHappened:
        'Margot Mercier created Will B on 1924 bank bond paper, cast a secondary wax seal using putty from the broken 1884 stamp and Keller’s Venetian wax, and traced a witness signature from a 1923 deposit slip to protect her illegal loan.',
      cluesMissed: missed,
      bluffReport: 'Forged documents detected by Zurich probate examiners.',
      completedAt: new Date().toISOString(),
    };
  }

  // Outcome 1: Perfect Investigation
  if (
    isRightWill &&
    isRightMotive &&
    isRightMethod &&
    strongAuthenticCount >= 2 &&
    contradictionCount >= 4 &&
    authCount >= 5
  ) {
    return {
      ending: 'perfect_investigation',
      title: 'Master Deduction · The Counterfeiter’s Will Unmasked',
      subtitle: 'Will A upheld, Lucien cleared, and Margot Mercier’s 850,000 CHF fraud dismantled.',
      rating: 'Rank S · Master Investigator',
      score,
      accusedSuspectId: accusedId,
      motiveChosen: motiveLabel,
      methodChosen: methodLabel,
      genuineWillChosen: willLabel,
      evidenceUsedIds: evidenceIds,
      usedForgery: false,
      summary:
        'Through exhaustive Document Lab calibration—matching 1924 Helvetia watermarks, putty-cast seal pinholes, traced deposit-slip spacing, and Conrad’s hidden desk memorandum—you proved Will A genuine, cleared Apprentice Lucien’s anti-fraud plate, and exposed Bank Director Margot Mercier’s 850,000 CHF scheme before the Zurich court.',
      whatReallyHappened:
        'Master Conrad executed genuine Will A on Oct 28 leaving his studio to the Foundation. On Nov 01 Margot Mercier pledged the estate illegally for 850,000 CHF. Discovering her fraud, Conrad hid a warning memo under his desk and had Lucien engrave Plate #00. Margot then bought Venetian wax and putty from Keller ("M.M."), recast the fractured 1884 stamp onto 1924 bank paper, and forged Will B while Solicitor Roche was in Bern.',
      cluesMissed: missed,
      bluffReport: 'Every watermark, seal cast, and ledger authenticated cleanly without forgery.',
      completedAt: new Date().toISOString(),
    };
  }

  // Outcome 2: Correct Culprit but incomplete document history
  return {
    ending: 'incomplete_victory',
    title: 'Correct Culprit, Unfinished Document History',
    subtitle: 'You named Margot Mercier, though the full seal, paper, and motive chain was incomplete.',
    rating: 'Rank A · Incomplete History',
    score,
    accusedSuspectId: accusedId,
    motiveChosen: motiveLabel,
    methodChosen: methodLabel,
    genuineWillChosen: willLabel,
    evidenceUsedIds: evidenceIds,
    usedForgery: false,
    summary:
      'Margot Mercier was arrested for tampering with Vault 07 escrow, yet gaps in Document Lab authentication or workshop threads left several legal questions open for Zurich probate appeals.',
    whatReallyHappened:
      'Margot Mercier fabricated Will B on tea-stained 1924 paper, recast the broken 1884 seal using Keller’s Venetian wax and putty, and traced a witness signature from a 1923 deposit slip to cover an 850,000 CHF collateral pledge.',
    cluesMissed: missed,
    bluffReport: 'No forged evidence used.',
    completedAt: new Date().toISOString(),
  };
}
