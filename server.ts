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

const CANONICAL_SUSPECT_DOSSIERS: Record<
  string,
  {
    name: string;
    role: string;
    voiceStyle: string;
    publicAlibi: string;
    hiddenSecret: string;
    trueInvolvement: string;
    relationships: string;
    unlockableEvidenceIds: { id: string; triggerHint: string }[];
  }
> = {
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
      'He manually looped Cameras 04 & 07 using Badge #ES-01 from 21:40 to 21:52 while hurrying to Sub-Basement Vault 2 after a false critical humidity override fired from Restoration Terminal 02 at 21:38. Earlier that week, he also took a €15,000 "discretion fee" from Celeste’s agent believing it only covered an unlogged late viewing.',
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

      if (
        typeof suspectId !== 'string' ||
        !CANONICAL_SUSPECT_DOSSIERS[suspectId] ||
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

      const dossier = CANONICAL_SUSPECT_DOSSIERS[suspectId];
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

      const systemInstruction = `You are roleplaying ${dossier.name} (${dossier.role}) in "The Alibi Forger", an atmospheric 1920s-meets-modern Parisian art gallery heist mystery at The Étoile Gallery (Night of Oct 18, painting "The Last Light" by Henri Delacroix stolen).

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
