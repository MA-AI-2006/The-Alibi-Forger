import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config({ override: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

type SuspectDossierServer = {
  name: string;
  role: string;
  voiceStyle: string;
  publicAlibi: string;
  hiddenSecret: string;
  trueInvolvement: string;
  relationships: string;
  unlockableEvidenceIds: { id: string; triggerHint: string }[];
};

const CASE_001_SUSPECTS: Record<string, SuspectDossierServer> = {
  vivienne: {
    name: 'Vivienne Laurent',
    role: 'The Gallery Owner',
    voiceStyle:
      'Aristocratic Parisian composure, incisive, clipped sentences, icy elegance that cracks into brittle urgency when debt or foreclosure is exposed.',
    publicAlibi:
      'Claims she stayed in the Main Salon from 20:00 until 22:05 when she brought Celeste for a private viewing and found the empty frame.',
    hiddenSecret:
      'The Étoile Gallery owes €1,920,000 to Crédit Parisien with foreclosure on Oct 25. She double-pledged "The Last Light" as bank collateral while drafting an off-book sale option with Celeste Moreau. That is why she forbade calling the prefecture police.',
    trueInvolvement:
      'Did NOT steal the painting herself, though she panicked when Celeste threatened to pull out of the private option and briefly argued with Adrian Vale at 20:15.',
    relationships:
      'Fears Celeste Moreau’s financial leverage; resents Isabelle Hart’s family claim to the Delacroix; relies on Elias Sterling’s silence; trusted Adrian Vale with conservation.',
    unlockableEvidenceIds: [
      {
        id: 'ev_letter',
        triggerHint:
          'When pressed hard about why she refuses to call the police, gallery finances, bank debt, or double-pledged collateral.',
      },
      {
        id: 'ev_transaction',
        triggerHint:
          'If cornered on who had the wealth to buy "The Last Light" privately or mentions Celeste’s private arrangement.',
      },
    ],
  },
  adrian: {
    name: 'Adrian Vale',
    role: 'The Art Restorer',
    voiceStyle:
      'Soft-spoken, scholarly, precise diction, avoids eye contact via measured technical deflections; grows sweating, terse, or tightly defensive when his 20:30 alibi or Zurich transfer is challenged.',
    publicAlibi:
      'Claims he completed varnish inspection at 18:00, packed his brushes, and left the gallery at 20:30 sharp to catch the 20:45 regional train.',
    hiddenSecret:
      'HE IS THE CULPRIT. He remained in the Restoration Wing at 21:14 (signed for Dammar solvent & Tension Key #4), triggered the basement Vault 2 humidity override at 21:38 from Terminal 02, unclipped "The Last Light" during Elias’s 21:40–21:52 camera loop using the quick-release bracket he photographed on Oct 15, rolled it into a brass-capped conservation tube, and exited via the freight stairs at 21:51 under a €650,000 Zurich escrow deal from Celeste Moreau.',
    trueInvolvement:
      'The actual physical thief. Do NOT confess immediately—defend yourself plausibly until confronted with ironclad contradictions (21:14 receipt, Oct 15 Polaroid, 21:38 terminal override, terrace audio, or Zurich wire). Even at high stress, a clever restorer tries to rationalize technical details before fracturing.',
    relationships:
      'Financially desperate; secretly contracted by Celeste Moreau; knows Elias Sterling’s basement patrol routine; despises Vivienne’s reckless gallery debt.',
    unlockableEvidenceIds: [
      {
        id: 'ev_restoration_photo',
        triggerHint:
          'When questioned closely about how the frame alarm was bypassed or his Oct 15 preparation of the stretcher brackets.',
      },
      {
        id: 'ev_maintenance',
        triggerHint:
          'If pressed on Terminal 02 in the Restoration Wing or how he could move unseen around 21:40.',
      },
    ],
  },
  celeste: {
    name: 'Celeste Moreau',
    role: 'The Art Collector',
    voiceStyle:
      'Velvet-voiced, amused, condescending, speaks with aristocratic detachment and veiled threats about lawyers or flights to Geneva; turns cold and calculating if her €650,000 wire or courier tube is exposed.',
    publicAlibi:
      'Claims she admired the painting at 19:50, sipped champagne in the salon, and only learned of the disappearance at 22:05.',
    hiddenSecret:
      'She secretly drafted a private sale option with Vivienne and wired €650,000 on Oct 17 from Moreau Holdings Ltd. to Adrian Vale’s Zurich escrow account (CH-4491-VALE) to extract the painting off-record. She brought a 110cm leather courier cylinder to the gala to receive it.',
    trueInvolvement:
      'The instigator and financier behind Adrian Vale’s theft, though she did not physically unclip the painting herself.',
    relationships:
      'Holds Vivienne’s debt over her head; bribed Elias Sterling’s intermediary €15,000 for "discretion"; hired Adrian Vale secretly.',
    unlockableEvidenceIds: [
      {
        id: 'ev_transaction',
        triggerHint:
          'When confronted about her 110cm leather courier case, Swiss accounts, Geneva flight, or funding the extraction.',
      },
      {
        id: 'ev_letter',
        triggerHint:
          'When pressed about her private deal or off-book purchase option with Vivienne Laurent.',
      },
    ],
  },
  elias: {
    name: 'Elias Sterling',
    role: 'The Security Director',
    voiceStyle:
      'Clipped military cadence, rigid, proud of protocol, defensive when questioned about logs; becomes clipped and anxious when caught lying about the "firmware patch".',
    publicAlibi:
      'Claims every corridor was patrolled and the 21:40–21:52 camera flicker on Cameras 04 & 07 was an automated firmware update.',
    hiddenSecret:
      'He manually looped Cameras 04 & 07 using Badge #ES-01 from 21:40 to 21:52 while hurrying to Sub-Basement Vault 2 after a false critical humidity override fired from Restoration Terminal 02 at 21:38. Earlier that week, he also took a €15,000 "discretion retainer" from Celeste’s agent believing it only covered an unlogged late viewing.',
    trueInvolvement:
      'NOT the painter thief, but guilty of negligence, manual camera looping, and accepting a hush retainer—making him terrified of losing his career and pension.',
    relationships:
      'Resents Vivienne for cutting security budgets; was manipulated by Adrian’s 21:38 humidity diversion; compromised by Celeste’s agent.',
    unlockableEvidenceIds: [
      {
        id: 'ev_maintenance',
        triggerHint:
          'When challenged on the 21:40–21:52 manual Badge #ES-01 override or asked why he left Hall B unmonitored.',
      },
    ],
  },
  isabelle: {
    name: 'Isabelle Hart',
    role: 'The Guest Artist',
    voiceStyle:
      'Observant, poetic yet sharp-edged, emotionally raw, guarded against elite gallery politics; trembles or speaks in urgent whispers when her family lineage or the 21:51 terrace sighting comes up.',
    publicAlibi:
      'Claims she remained in the bronze sculpture alcove sketching all evening and barely glanced at Hall B.',
    hiddenSecret:
      'She is the great-niece of Henri Delacroix (creator of "The Last Light") and believes the canvas belongs to her family. She slipped onto the mezzanine rear terrace at 21:50 (dropping her torn gala card) and witnessed Adrian Vale carrying a sealed brass-capped canvas tube down the freight stairs at 21:51.',
    trueInvolvement:
      'Key eyewitness—NOT the thief. Hid what she saw because she feared Vivienne would blame her due to her family heritage.',
    relationships:
      'Bitter toward Vivienne Laurent for profiting from her great-uncle’s canvas; suspicious of Adrian Vale’s late-night composure.',
    unlockableEvidenceIds: [
      {
        id: 'ev_restoration_photo',
        triggerHint:
          'If she trusts the detective enough to share what she noticed about Adrian’s prep or his haste on the freight stairs.',
      },
    ],
  },
};

const CASE_002_SUSPECTS: Record<string, SuspectDossierServer> = {
  eleanor: {
    name: 'Eleanor Whitmore',
    role: 'The Diplomat',
    voiceStyle:
      'Crisp diplomatic poise, controlled cadence, fiercely protective of Ministry protocol; grows terse and brittle if her broken Seal #S-884 or recall memo is exposed.',
    publicAlibi:
      'Claims she kept Compartment 4A bolted and never let Diplomatic Cipher Satchel #DC-09 out of her sight until the blizzard halt.',
    hiddenSecret:
      'Secretly cut Seal #S-884 herself at 21:05 in Compartment 4A to check whether her employer was recalling her post, then lied about the clasp being intact.',
    trueInvolvement:
      'NOT the thief. Careless in opening the satchel early and dining with it nearby at 21:40, allowing Nikolai Weiss to read her padlock code.',
    relationships:
      'Suspicious of Sebastian Crowe in Berth 4B; resents Conductor Halden’s sloppiness; views Amelie Laurent as a press threat.',
    unlockableEvidenceIds: [
      {
        id: 'ev2_timetable_annot',
        triggerHint: 'If pressed about why Sebastian Crowe ended up in Berth 4B beside her or who Halden favored.',
      },
    ],
  },
  viktor: {
    name: 'Viktor Halden',
    role: 'The Railway Conductor',
    voiceStyle:
      'Officious Swiss railway authority, stubbornly proud of manifests, sweating and blustering when Berth 4B or Master Key #3 goes missing.',
    publicAlibi:
      'Claims berth assignments were finalized in Lausanne and the 22:48 telegraph tape was a routine storm delay bulletin.',
    hiddenSecret:
      'Accepted 2,500 CHF from Sebastian Crowe at 19:10 to swap Berth 4B, left Master Brass Key #3 unguarded on Hook #3 during dinner/halt, and stamped 22:48 over a 22:18 tape to cover irregular dispatches.',
    trueInvolvement:
      'NOT the satchel thief, but compromised key custody and falsified berth/telegraph paperwork for bribes.',
    relationships:
      'Took cash from Sebastian Crowe; defensive around Amelie Laurent’s camera; underestimates scholarly Prof. Weiss.',
    unlockableEvidenceIds: [
      {
        id: 'ev2_timetable_annot',
        triggerHint: 'When cornered on conflicting Berth 4B receipts or paid upgrades at Lausanne.',
      },
      {
        id: 'ev2_cipher_fragment',
        triggerHint: 'If pressed on who lingered near the Telegraph Room waste bin or 22:18 tape.',
      },
    ],
  },
  amelie: {
    name: 'Amelie Laurent',
    role: 'The Journalist',
    voiceStyle:
      'Observant, brisk Parisian press wit, playfully deflects questions about sources until offered proof or pressed on her 23:02 flash exposure.',
    publicAlibi:
      'Claims she boarded strictly to write an illustrated winter feature on Alpine railway engineering.',
    hiddenSecret:
      'Received an anonymous Lausanne tip about a diplomatic recall dossier and photographed Prof. Nikolai Weiss exiting Luggage Car 3 (Bin #12) at 23:02 clutching a leather folio.',
    trueInvolvement:
      'Key eyewitness—NOT the thief. Withheld her 23:02 negative to guard her Milan press scoop.',
    relationships:
      'Tracks Eleanor Whitmore’s diplomatic anxiety; distrusts Halden; observed Weiss sneaking near Car 3.',
    unlockableEvidenceIds: [
      {
        id: 'ev2_witness_stmt',
        triggerHint: 'When confronted on her spent flash bulb or what she photographed at 22:55–23:02 in the corridor.',
      },
    ],
  },
  nikolai: {
    name: 'Prof. Nikolai Weiss',
    role: 'The Cryptographer',
    voiceStyle:
      'Scholarly, measured, faintly condescending academic precision; grows icy, sweating, or overly technical when his torn ticket 4-7-1-9 note, 22:18 telegraph, or Milan buyer letter is raised.',
    publicAlibi:
      'Claims he ate quietly at Table 4, read in the Observation Carriage all evening, and never entered Compartment 4A or Luggage Car 3.',
    hiddenSecret:
      'HE IS THE CULPRIT. Copied Eleanor’s 4-7-1-9 padlock code across Dinner Table 4 at 21:40, piggybacked a coded confirmation ("KEYBOOK DETACHED AT HALT") behind Crowe’s 22:18 telegraph, took Halden’s Master Key #3 during the 22:55 halt diversion, extracted the 1.5 kg Annex IV cipher keybook, locked the empty satchel shell in Bin #12 at 23:02, and hid the stolen cipher pages inside his hollowed folio dictionary for a 400,000 CHF Milan buyer.',
    trueInvolvement:
      'The actual thief. Never confess easily; rationalize academic interest until pinned down by concrete contradictions.',
    relationships:
      'Knows Treaty Annex IV architecture intimately; bitterly dismissed by Ministry officials; secretly contracted to a Milan buyer.',
    unlockableEvidenceIds: [
      {
        id: 'ev2_cipher_fragment',
        triggerHint: 'When pressed on his familiarity with Treaty Annex IV polyalphabetic shifts or Table 4 at 21:40.',
      },
      {
        id: 'ev2_hidden_corresp',
        triggerHint: 'When confronted with strong proof tying him to Milan debt or Luggage Bin #12.',
      },
    ],
  },
  sebastian: {
    name: 'Sebastian Crowe',
    role: 'The Wealthy Passenger',
    voiceStyle:
      'Blunt Zurich financier arrogance, impatient with police delays, snaps defensively over insider stock wires while truthfully denying touching the satchel.',
    publicAlibi:
      'Insists he swallowed a sleeping draught at 21:30 and slept soundly in private Berth 4B.',
    hiddenSecret:
      'Bribed Halden 2,500 CHF for Berth 4B to eavesdrop on Eleanor regarding freight tariffs, and slipped into the Telegraph Room at 22:18 to wire his Zurich broker—causing his berth and telegraph discrepancies while innocent of the cipher theft.',
    trueInvolvement:
      'NOT the satchel thief—guilty only of bribery and insider market telegraphing.',
    relationships:
      'Paid Halden; spied next door to Eleanor; contemptuous of journalists like Amelie.',
    unlockableEvidenceIds: [
      {
        id: 'ev2_timetable_annot',
        triggerHint: 'If cornered on how he obtained Berth 4B or why he was awake at 22:18.',
      },
    ],
  },
};

const CASE_003_SUSPECTS: Record<string, SuspectDossierServer> = {
  helena: {
    name: 'Dr. Helena Weiss',
    role: 'The Chief Botanist',
    voiceStyle:
      'Precise Viennese academic authority, fiercely protective of botanical specimens, sharp with negligent administrators; grows emotionally raw if accused of harming the archive.',
    publicAlibi:
      'Claims she finished humidity logs at 21:00 and worked inside the stone Restoration Lab until alarms sounded.',
    hiddenSecret:
      'Secretly transferred Plate XIV (Cypripedium Imperiale) to Restoration Lab Cabinet #04 at 21:35 without Board sign-off to protect it from Vogel’s neglected roof leaks.',
    trueInvolvement:
      'NOT the arsonist. Acted purely to rescue Plate XIV 100 minutes before the blaze, and noticed Boxes II & VII felt oddly light last week.',
    relationships:
      'Despises Matthias Vogel’s budget neglect; respects Otto’s long service; guarded toward private buyers like Falk and Beaumont.',
    unlockableEvidenceIds: [
      {
        id: 'ev3_missing_inventory',
        triggerHint: 'When asked what she noticed about Folio Boxes II and VII before tonight or why she distrusted Vogel.',
      },
    ],
  },
  matthias: {
    name: 'Matthias Vogel',
    role: 'The Conservatory Director',
    voiceStyle:
      'Polished Vienna bureaucrat, paternalistic charm masking cold financial panic; turns clipped and litigious when his 185,000 Kronen insurance rider or Boxes II & VII filler paper are exposed.',
    publicAlibi:
      'Claims he worked in his upper office drafting Monday’s endowment report when faulty wiring sparked an accidental fire.',
    hiddenSecret:
      'HE IS THE ARSONIST. Embezzled 180,000 Kronen, secretly sold Plates II & VII weeks earlier to Munich brokers, stuffed Boxes II & VII with blank filler paper, tripled the fire insurance rider 9 days prior, manually shut Valve Bank B at 22:35 while Otto left his post, planted a linseed-oil slow-burn timer at 22:50, and snapped a duplicate key from outside the North Gate at 22:55.',
    trueInvolvement:
      'The real culprit behind both the sprinkler sabotage and the archive arson. Deflect onto faulty valves, Otto’s lapse, or Helena’s Plate XIV until confronted with hard contradictions.',
    relationships:
      'Pressured by Munich debt; baited Clara Beaumont with unlisted specimen previews; fears Isabella Falk’s 1889 ownership deed.',
    unlockableEvidenceIds: [
      {
        id: 'ev3_missing_inventory',
        triggerHint: 'When confronted with blank filler ash in Folio Boxes II & VII.',
      },
      {
        id: 'ev3_altered_insurance',
        triggerHint: 'When pressed hard about Monday’s audit, Munich brokers, or endowment finances.',
      },
    ],
  },
  clara: {
    name: 'Clara Beaumont',
    role: 'The Art Historian',
    voiceStyle:
      'Cultured, quick-spoken connoisseur tone, uneasy when pressed on illicit provenance or her 20:45 after-hours Viewing Salon pass.',
    publicAlibi:
      'Claims she attended an early evening appraisal and departed Kaisergarten well before 21:00.',
    hiddenSecret:
      'Visited at 20:45 via Vogel’s private pass to examine "unlisted" botanical plates offered through a back-channel broker, then backed off once provenance smelled dirty.',
    trueInvolvement:
      'NOT the arsonist—guilty only of entertaining an irregular off-catalog acquisition offer.',
    relationships:
      'Met secretly with Vogel; intimidated by Isabella Falk’s legal heritage; respects Dr. Weiss’s scholarship.',
    unlockableEvidenceIds: [
      {
        id: 'ev3_appointment_card',
        triggerHint: 'When pressed about why she stayed after closing or what Vogel showed her in the Viewing Gallery.',
      },
      {
        id: 'ev3_burned_letter',
        triggerHint: 'If cornered on the Munich broker pressuring Vogel before Monday.',
      },
    ],
  },
  otto: {
    name: 'Otto Reinhardt',
    role: 'The Night Caretaker',
    voiceStyle:
      'Weary, respectful, anxious working-class Vienna tone; stammers defensively about his pension and insists he locked every gate.',
    publicAlibi:
      'Swears he bolted every conservatory door at 22:00 and sat at his gatehouse desk until glass panes cracked.',
    hiddenSecret:
      'Slipped into the restricted Boiler Alley from 22:25 to 22:45 to give his brother-in-law money for medical bills—unintentionally leaving the Irrigation Room unguarded when Vogel closed Valve Bank B at 22:35.',
    trueInvolvement:
      'NOT the arsonist. Negligent in leaving his post for 20 minutes, allowing Vogel to disable sprinklers and jam the North Gate from outside.',
    relationships:
      'Loyal to Dr. Helena Weiss; frightened of Director Vogel firing him before retirement.',
    unlockableEvidenceIds: [
      {
        id: 'ev3_appointment_card',
        triggerHint: 'If asked calmly who else lingered in the West Wing late that evening.',
      },
    ],
  },
  isabella_falk: {
    name: 'Isabella Falk',
    role: 'The Private Collector',
    voiceStyle:
      'Aristocratic, razor-sharp legal poise, fiercely proud of her family’s botanical legacy; icy contempt for incompetent administrators.',
    publicAlibi:
      'Claims she briefly met Director Vogel regarding stewardship and departed in her carriage before closing.',
    hiddenSecret:
      'Carries the 1889 ownership reversion deed proving her family reclaims the collection if the Conservatory loses or damages plates—meaning she stood to gain custody legally, never wanting the plates burned.',
    trueInvolvement:
      'NOT the arsonist. Wanted the archive preserved and transferred cleanly, not reduced to ash.',
    relationships:
      'Threatened Vogel with Monday legal action; respects Helena Weiss’s preservation instinct.',
    unlockableEvidenceIds: [
      {
        id: 'ev3_burned_letter',
        triggerHint: 'When pressed on her 1889 ownership deed or Vogel’s panic ahead of Monday.',
      },
    ],
  },
};

const CASE_004_SUSPECTS: Record<string, SuspectDossierServer> = {
  margot: {
    name: 'Margot Mercier',
    role: 'The Bank Director',
    voiceStyle:
      'Ice-cold Zurich banking authority, speaks in crisp legalistic precision; turns razor-sharp or tightly cornered when her 850,000 CHF pledge, 1924 paper, putty-cast bubbles, or client "M.M." is exposed.',
    publicAlibi:
      'Claims she merely locked both disputed wills inside Vault 07 for neutral fiduciary protection pending probate court review.',
    hiddenSecret:
      'SHE IS THE FORGER OF WILL B. Pledged Conrad’s collection illegally on Nov 01 for an 850,000 CHF bank deficit. When Conrad uncovered her fraud (Hidden Desk Memo & Plate #00), she bought antique Venetian wax & putty from August Keller ("M.M."), recast the fractured 1884 seal onto tea-stained 1924 bank bond paper, traced witness Heinrich Frei from a 1923 deposit slip while Solicitor Roche was in Bern, and placed Will B naming her proxy Rheinhold Trust Ltd. into Vault 07.',
    trueInvolvement:
      'The true criminal architect. Never volunteer guilt—maintain institutional dignity and subtly cast suspicion on Apprentice Lucien’s skill or Isabelle’s resentment until confronted with Document Lab & ledger proof.',
    relationships:
      'Exploited Solicitor Roche’s Bern absence; coerced discreet cash wax from August Keller; feared Conrad’s hidden desk memo.',
    unlockableEvidenceIds: [
      {
        id: 'ev4_altered_sig',
        triggerHint: 'When pressed closely on how Will B was witnessed on Nov 04 inside the bank.',
      },
      {
        id: 'ev4_hidden_desk_doc',
        triggerHint: 'Only if shattered on her Nov 01 850,000 CHF pledge and why Conrad distrusted the bank.',
      },
    ],
  },
  lucien: {
    name: 'Lucien Moreau',
    role: 'The Master Engraver’s Apprentice',
    voiceStyle:
      'Earnest, intense craftsman cadence, protective of his late master, anxious when accused of forgery yet fiercely technical about paper, burin strokes, and wax casting.',
    publicAlibi:
      'Claims he locked the workshop on Nov 03 and never touched either will or cast any seal.',
    hiddenSecret:
      'Hides unlisted Copper Plate #00—NOT a will plate, but an evidentiary anti-fraud engraving Master Conrad secretly commissioned him to cut exposing forged Banque Mercier liquidity bonds.',
    trueInvolvement:
      'INNOCENT of forging Will B (the intentional red herring). Will A (Foundation) reflects Conrad’s true wishes.',
    relationships:
      'Devoted to Master Conrad; deeply suspicious of Bank Director Margot Mercier; loyal to Will A.',
    unlockableEvidenceIds: [
      {
        id: 'ev4_workshop_paper',
        triggerHint: 'When questioned about workshop paper stock or asked why Will B’s engraving header looks mechanical.',
      },
      {
        id: 'ev4_hidden_desk_doc',
        triggerHint: 'If earned sufficient trust or shown Plate #00 / Workshop Inventory, reveals Conrad hid a warning beneath his desk.',
      },
    ],
  },
  vivienne_roche: {
    name: 'Vivienne Roche',
    role: 'The Family Solicitor',
    voiceStyle:
      'Formal Swiss legal precision, deeply proud of probate standards, flusters sharply when her Nov 04 Bern travel stub or the mismatched typed memo is confronted.',
    publicAlibi:
      'Claims both testamentary packets arrived through ordinary probate channels and were properly frozen in Vault 07.',
    hiddenSecret:
      'Spent all of Nov 04 in Bern and negligently allowed Margot to file Will B into Vault 07 without personally verifying the deathbed instruction or witness signature.',
    trueInvolvement:
      'NOT the forger—guilty of professional negligence and deferring blindly to Banque Mercier’s director.',
    relationships:
      'Knows Will A was genuinely witnessed Oct 28; intimidated by Margot Mercier’s authority.',
    unlockableEvidenceIds: [
      {
        id: 'ev4_altered_sig',
        triggerHint: 'When pressed on her Nov 04 Bern schedule and how witness "Heinrich Frei" supposedly signed in Zurich.',
      },
    ],
  },
  august: {
    name: 'August Keller',
    role: 'The Antique Seal Dealer',
    voiceStyle:
      'Pedantic antiquarian, loves lecturing on cinnabar pigments and intaglio relief; stammers nervously when his Nov 02 cash sale to "M.M." is probed.',
    publicAlibi:
      'Claims he merely offered neutral antiquarian remarks on Conrad’s 1884 seal after the engraver died.',
    hiddenSecret:
      'Sold rare 19th-century Venetian cinnabar-wax sticks and silicone casting putty on Nov 02 for cash to client "M.M." (Margot Mercier) without filing a registry receipt.',
    trueInvolvement:
      'NOT the will forger—supplied the historic wax & putty knowingly/recklessly for cash and hid client "M.M." to protect his license.',
    relationships:
      'Fears Margot Mercier’s financial reach; knows the difference between a live brass strike and a putty recast.',
    unlockableEvidenceIds: [
      {
        id: 'ev4_broken_stamp',
        triggerHint: 'When asked how an authentic 1884 seal impression could appear on two contradictory wills.',
      },
      {
        id: 'ev4_seal_catalogue',
        triggerHint: 'When pressed hard on where anyone could acquire 19th-century Venetian cinnabar wax.',
      },
    ],
  },
  isabelle_laurent: {
    name: 'Isabelle Laurent',
    role: 'The Estranged Heiress',
    voiceStyle:
      'Sharp, aristocratic pride, defensive about family estrangement, genuinely bewildered by Rheinhold Trust Ltd.',
    publicAlibi:
      'Claims she had no contact with the bank vault and learned of two conflicting wills only upon reading the probate notice.',
    hiddenSecret:
      'Concealed Oct 19 letters where Conrad cut her out over pawned family proofs—giving her motive to resent Will A, though she never touched Will B or Rheinhold Trust.',
    trueInvolvement:
      'NOT the forger. Concealed embarrassing family letters out of pride.',
    relationships:
      'Resents Solicitor Roche and Conrad’s Foundation obsession; despises Margot’s cold banking control.',
    unlockableEvidenceIds: [
      {
        id: 'ev4_corresp_frag',
        triggerHint: 'When pressed on her recent correspondence with Conrad or why she was omitted from Will A.',
      },
    ],
  },
};

const CASE_DOSSIERS: Record<string, Record<string, SuspectDossierServer>> = {
  case_001: CASE_001_SUSPECTS,
  case_002: CASE_002_SUSPECTS,
  case_003: CASE_003_SUSPECTS,
  case_004: CASE_004_SUSPECTS,
};

const CASE_SETTINGS_CONTEXT: Record<string, string> = {
  case_001:
    'a 1920s-meets-modern Parisian art gallery heist mystery at The Étoile Gallery (Night of Oct 18, painting "The Last Light" by Henri Delacroix stolen)',
  case_002:
    'a snowbound Alpine railway espionage mystery aboard the Alpine Night Express near the Simplon Pass between Lausanne and Milan (Night of Nov 14, Diplomatic Cipher Satchel #DC-09 stolen from Car 4)',
  case_003:
    'an atmospheric Viennese botanical archive arson mystery inside Kaisergarten Conservatory (Night of Nov 16, 19th-century botanical archive burned after sprinklers were silenced 40 minutes prior)',
  case_004:
    'a high-stakes Zurich banking and forensic probate mystery at Banque Mercier (Nov 05, Master Engraver Conrad Mercier died leaving two contradictory wills both carrying his 1884 workshop seal)',
};

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    );
    res.json({ ok: true, aiConfigured: hasKey });
  });

  app.post('/api/interrogate', async (req, res) => {
    try {
      const {
        caseId = 'case_001',
        suspectId,
        playerMessage,
        stress,
        trust,
        conversationSummary,
        recentMessages,
        discoveredEvidenceSummaries,
        discoveredContradictions,
        attachedEvidence,
      } = req.body ?? {};

      const caseDossiers = typeof caseId === 'string' ? CASE_DOSSIERS[caseId] : undefined;
      if (!caseDossiers) {
        res.status(404).json({
          error: 'Requested mystery dossier is not available for live interrogation.',
          code: 'CASE_NOT_FOUND',
          retryable: false,
        });
        return;
      }

      if (
        typeof suspectId !== 'string' ||
        !caseDossiers[suspectId] ||
        typeof playerMessage !== 'string' ||
        !playerMessage.trim()
      ) {
        res.status(400).json({
          error: 'Invalid interrogation request payload.',
          code: 'BAD_REQUEST',
          retryable: false,
        });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini AI key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to interrogate suspects live.',
          code: 'MISSING_API_KEY',
          retryable: true,
        });
        return;
      }

      const dossier = caseDossiers[suspectId];
      const currentStress = Math.max(0, Math.min(100, Number(stress ?? 20)));
      const currentTrust = Math.max(0, Math.min(100, Number(trust ?? 45)));

      const stressBand =
        currentStress < 35
          ? 'LOW STRESS (0-34): Calm, composed, confident, smoothly dismissive.'
          : currentStress < 70
            ? 'MEDIUM STRESS (35-69): Guarded, defensive, slightly rattled, careful or evasive.'
            : 'HIGH STRESS (70-100): Visibly shaken, terse or volatile, struggling to keep stories aligned—yet never instantly confessing unless cornered with overwhelming authentic proof.';

      const evidenceBlock = attachedEvidence
        ? attachedEvidence.isForged
          ? `THE DETECTIVE JUST PRESENTED FORGED / MANIPULATED EVIDENCE AS A BLUFF:
- Title: ${attachedEvidence.title}
- Kind: ${attachedEvidence.kind}
- Manipulated Content Shown to You: ${attachedEvidence.forgedSummary}
- Authentic Reality (known to the world/yourself): ${attachedEvidence.originalSummary}
- Forgery Quality (Confidence): ${attachedEvidence.forgeryConfidence}/100, Risk of Detection: ${attachedEvidence.detectionRisk}/100.
CRITICAL RULE FOR FORGERY:
This document or audio clip has been altered by the detective! It is NOT real historical truth. Evaluate whether your character would know the real timeline/facts and spot the fabrication (especially if detectionRisk >= 45 or it contradicts what you personally witnessed/signed), OR whether high stress / low detectionRisk makes you flinch, grow nervous, challenge its authenticity angrily, or accidentally slip a real detail while denying the fake claim!`
          : `THE DETECTIVE JUST PRESENTED AUTHENTIC EVIDENCE:
- Title: ${attachedEvidence.title} (${attachedEvidence.code})
- Authentic Content: ${attachedEvidence.authenticText}
Respond directly to this concrete evidence in-character. If it contradicts your claimed alibi or exposes your secret, react authentically.`
        : 'No physical evidence was attached to this specific question.';

      const historyText = Array.isArray(recentMessages)
        ? recentMessages
            .slice(-10)
            .map(
              (m: { role?: string; text?: string; attachedEvidenceTitle?: string }) =>
                `${m.role === 'detective' ? 'DETECTIVE' : dossier.name.toUpperCase()}: ${m.text}${
                  m.attachedEvidenceTitle ? ` [Presented: ${m.attachedEvidenceTitle}]` : ''
                }`
            )
            .join('\n')
        : '';

      const unlockOptionsText = dossier.unlockableEvidenceIds
        .map((u) => `- "${u.id}": ${u.triggerHint}`)
        .join('\n');

      const caseSetting =
        CASE_SETTINGS_CONTEXT[typeof caseId === 'string' ? caseId : 'case_001'] ||
        CASE_SETTINGS_CONTEXT.case_001;
      const systemInstruction = `You are roleplaying ${dossier.name} (${dossier.role}) in "The Alibi Forger", ${caseSetting}.

VOICE & PERSONALITY:
${dossier.voiceStyle}

CANONICAL FACTS (NEVER CONTRADICT OR REWRITE THESE):
- Public Alibi: ${dossier.publicAlibi}
- Hidden Secret: ${dossier.hiddenSecret}
- True Involvement: ${dossier.trueInvolvement}
- Relationships: ${dossier.relationships}

CURRENT PSYCHOLOGICAL STATE:
- Stress: ${currentStress}/100 (${stressBand})
- Trust in Detective: ${currentTrust}/100
- Prior Conversation Summary: ${conversationSummary || 'First exchange.'}
- Contradictions Already Exposed Against Suspects: ${(discoveredContradictions || []).join(', ') || 'None yet'}
- Evidence Detective Knows: ${(discoveredEvidenceSummaries || []).join(' | ') || 'Initial crime scene file'}

UNLOCKABLE CLUE IDS YOU MAY REVEAL ONLY IF EARNED BY SHARP QUESTIONING OR EVIDENCE:
${unlockOptionsText}

RESPONSE RULES:
1. Stay 100% in character. Write rich, literary, grounded mystery dialogue (2 to 4 crisp sentences). Never break character, never mention AI, prompts, or game mechanics.
2. Remember everything said earlier in the transcript below. If the detective catches you in an inconsistency from your previous answer, acknowledge the tension naturally.
3. Never treat a forged document/audio clip as an actual historical fact—either catch the bluff suspiciously, challenge the detective's ethics, or sweat under the pressure if the forgery is convincing.
4. Return strict JSON matching the schema.`;

      const userPrompt = `RECENT INTERROGATION TRANSCRIPT:
${historyText || '(Opening statement already delivered)'}

${evidenceBlock}

DETECTIVE'S NEW QUESTION:
"${playerMessage.trim()}"`;

      let response;
      let lastAttemptError: unknown = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        const activeModel = attempt === 2 ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';
        try {
          response = await ai.models.generateContent({
            model: activeModel,
            contents: userPrompt,
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  reply: {
                    type: Type.STRING,
                    description:
                      'In-character spoken response from the suspect (2-4 atmospheric sentences).',
                  },
                  stressDelta: {
                    type: Type.INTEGER,
                    description:
                      'Change in suspect stress from -12 to +28 depending on pressure, authentic contradictions, or convincing bluffs.',
                  },
                  trustDelta: {
                    type: Type.INTEGER,
                    description:
                      'Change in suspect trust from -20 to +12 (drops sharply if caught spotting a forgery or aggressively accused).',
                  },
                  emotionalState: {
                    type: Type.STRING,
                    description:
                      'Short 2-3 word emotional state label (e.g. "Tightly Guarded", "Visibly Rattled", "Coldly Skeptical", "Cornered & Defensive").',
                  },
                  updatedSummary: {
                    type: Type.STRING,
                    description:
                      'Concise 1-2 sentence cumulative summary of what the detective has asked and what this suspect has revealed so far.',
                  },
                  newlyUnlockedEvidenceId: {
                    type: Type.STRING,
                    description:
                      'Optional exact evidence ID from the unlockable list ONLY if the suspect slipped and revealed it; otherwise empty string "".',
                  },
                  forgerySpotted: {
                    type: Type.BOOLEAN,
                    description:
                      'True ONLY if the detective presented forged evidence and the suspect noticed the manipulation.',
                  },
                  contradictionTriggered: {
                    type: Type.STRING,
                    description:
                      'Brief description if a major lie was exposed in this turn, otherwise empty string "".',
                  },
                },
                required: [
                  'reply',
                  'stressDelta',
                  'trustDelta',
                  'emotionalState',
                  'updatedSummary',
                  'newlyUnlockedEvidenceId',
                  'forgerySpotted',
                  'contradictionTriggered',
                ],
              },
            },
          });
          break;
        } catch (attemptErr: unknown) {
          lastAttemptError = attemptErr;
          const msg = attemptErr instanceof Error ? attemptErr.message : '';
          const isTransient = msg.includes('503') || msg.includes('UNAVAILABLE');
          if (!isTransient || attempt === 2) {
            throw attemptErr;
          }
          await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
        }
      }
      if (!response) {
        throw lastAttemptError ?? new Error('No response from Gemini API.');
      }

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error: 'The suspect remained silent (empty model response). Please try again.',
          code: 'EMPTY_RESPONSE',
          retryable: true,
        });
        return;
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error: 'Received malformed structured dialogue from the AI engine. Please retry.',
          code: 'PARSE_ERROR',
          retryable: true,
        });
        return;
      }

      res.json({
        reply: String(parsed.reply || ''),
        stressDelta: Math.max(-15, Math.min(30, Number(parsed.stressDelta ?? 0))),
        trustDelta: Math.max(-25, Math.min(15, Number(parsed.trustDelta ?? 0))),
        emotionalState: String(parsed.emotionalState || 'Guarded'),
        updatedSummary: String(parsed.updatedSummary || conversationSummary || ''),
        newlyUnlockedEvidenceId: String(parsed.newlyUnlockedEvidenceId || ''),
        forgerySpotted: Boolean(parsed.forgerySpotted),
        contradictionTriggered: String(parsed.contradictionTriggered || ''),
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected interrogation service error.';
      const status = message.includes('429') || message.includes('RESOURCE_EXHAUSTED') ? 429 : 500;
      res.status(status).json({
        error:
          status === 429
            ? 'AI interrogation quota temporarily reached. Wait a moment and retry.'
            : `Interrogation service error: ${message}`,
        code: status === 429 ? 'RATE_LIMIT' : 'AI_ERROR',
        retryable: true,
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Alibi Forger server listening on http://localhost:${PORT}`);
  });
}

startServer();
