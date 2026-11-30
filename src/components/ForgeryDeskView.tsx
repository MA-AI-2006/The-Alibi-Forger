import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileWarning,
  MessageSquareQuote,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Stamp,
  Trash2,
  Volume2,
} from 'lucide-react';
import { AUDIO_SEGMENTS } from '../data/mysteryData';
import { PLAYABLE_CASES } from '../data/caseRegistry';
import { ForgedEvidence, GameState, NavSection } from '../types/game';
import { soundEngine } from '../audio/soundEngine';
import { ForgedBadgeVisual } from './EvidenceVisual';

interface ForgeryDeskViewProps {
  gameState: GameState;
  onSaveForged: (forged: ForgedEvidence) => void;
  onDeleteForged: (id: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const ForgeryDeskView: React.FC<ForgeryDeskViewProps> = ({
  gameState,
  onSaveForged,
  onDeleteForged,
  onNavigate,
}) => {
  const engine = PLAYABLE_CASES[gameState.caseId] || PLAYABLE_CASES.case_001;
  const templates = engine.forgeryTemplates;
  const isCustomMultiCase = Boolean(templates && templates.length > 0);

  const [activeTool, setActiveTool] = useState<'receipt' | 'audio'>('receipt');

  // Case 001 Receipt / Log Editor state
  const [selectedDocId, setSelectedDocId] = useState<'ev_receipt' | 'ev_security_log'>(
    'ev_receipt'
  );
  const [forgedDate, setForgedDate] = useState(
    templates?.[0]?.defaultDate || 'Oct 18'
  );
  const [forgedTime, setForgedTime] = useState(
    templates?.[0]?.defaultTime || '21:46'
  );
  const [forgedPerson, setForgedPerson] = useState(
    templates?.[0]?.defaultSubject || 'A. Vale'
  );
  const [selectedTemplateIdx, setSelectedTemplateIdx] = useState(0);
  const [receiptSavedBanner, setReceiptSavedBanner] = useState<string | null>(null);

  // Sync defaults when switching cases or templates
  useEffect(() => {
    if (templates && templates.length > 0) {
      const tpl = templates[0];
      setSelectedTemplateIdx(0);
      setForgedDate(tpl.defaultDate);
      setForgedTime(tpl.defaultTime);
      setForgedPerson(tpl.defaultSubject);
      setReceiptSavedBanner(null);
      setActiveTool('receipt');
    } else {
      setForgedDate('Oct 18');
      setForgedTime('21:46');
      setForgedPerson('A. Vale');
    }
  }, [gameState.caseId, templates]);

  // Tool B (Case 001): Audio Splicing Studio state
  const [segmentOrder, setSegmentOrder] = useState<string[]>(
    AUDIO_SEGMENTS.map((s) => s.id)
  );
  const [cutSegments, setCutSegments] = useState<string[]>([]);
  const [selectedSegId, setSelectedSegId] = useState<string>(AUDIO_SEGMENTS[2].id);
  const [playingSegIdx, setPlayingSegIdx] = useState<number | null>(null);
  const [audioSavedBanner, setAudioSavedBanner] = useState<string | null>(null);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopAudioRef.current?.();
    };
  }, []);

  // Multi-Case (002/003/004) Document Manipulation Forge
  if (isCustomMultiCase && templates) {
    const activeTpl = templates[selectedTemplateIdx] || templates[0];
    const baseDoc =
      gameState.evidence.find((e) => e.id === activeTpl.evidenceId) ||
      gameState.evidence[0];

    const timeChanged = forgedTime.trim() !== activeTpl.origTime;
    const dateChanged = forgedDate.trim() !== activeTpl.origDate;
    const subjChanged = forgedPerson.trim() !== activeTpl.origSubject;

    const risk = Math.min(
      95,
      18 + (timeChanged ? 15 : 0) + (dateChanged ? 24 : 0) + (subjChanged ? 28 : 0)
    );
    const confidence = Math.max(25, 96 - risk);
    const forgedSummary = activeTpl.formatLine(forgedDate, forgedTime, forgedPerson);

    const handleSaveCustomForgery = () => {
      soundEngine.playSfx('stamp');
      onSaveForged({
        id: `forged_doc_${Date.now()}`,
        baseEvidenceId: baseDoc.id,
        kind: 'document',
        title: `Altered ${activeTpl.categoryLabel} (${forgedTime})`,
        code: `FRG-${gameState.forgedEvidence.length + 1}`,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        originalSummary: baseDoc.authenticText,
        forgedSummary,
        forgedDate,
        forgedTimestamp: forgedTime,
        forgedTargetName: forgedPerson,
        forgeryConfidence: confidence,
        detectionRisk: risk,
        timesPresented: 0,
      });
      setReceiptSavedBanner(
        `Forged ${activeTpl.categoryLabel.toLowerCase()} stamped and saved to your Interrogation inventory.`
      );
    };

    return (
      <div className="space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
              {engine.summary.caseNumber} · Forensic Manipulation Workbench
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
              The Forgery Desk
            </h1>
            <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
              Fabricate altered records, timestamps, or forensic comparisons tailored to{' '}
              <strong>{engine.summary.title}</strong>. Sharp suspects can spot clumsy forgeries and
              turn hostile.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-5 bg-[#FAF6ED] border border-[#302622]/20 p-6 paper-shadow space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                Step 01 · Select Target Document Class
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2">
                {templates.map((tpl, idx) => {
                  const doc = gameState.evidence.find((e) => e.id === tpl.evidenceId);
                  const active = idx === selectedTemplateIdx;
                  return (
                    <button
                      key={tpl.evidenceId + idx}
                      type="button"
                      onClick={() => {
                        setSelectedTemplateIdx(idx);
                        setForgedDate(tpl.defaultDate);
                        setForgedTime(tpl.defaultTime);
                        setForgedPerson(tpl.defaultSubject);
                        setReceiptSavedBanner(null);
                      }}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                          : 'bg-[#F3EBDD]/60 text-[#302622] border-[#302622]/15'
                      }`}
                    >
                      <p className="font-mono text-[10px] opacity-80">
                        {tpl.categoryLabel} · {doc?.code || 'DOC'}
                      </p>
                      <p className="font-serif text-sm font-semibold mt-0.5">
                        {doc?.title || tpl.categoryLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#302622]/10">
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                Step 02 · Modify Forensic Fields
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[#45413D] mb-1">Displayed Date</label>
                  <input
                    type="text"
                    value={forgedDate}
                    onChange={(e) => setForgedDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 font-mono text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#45413D] mb-1">
                    Timestamp / Calibration
                  </label>
                  <input
                    type="text"
                    value={forgedTime}
                    onChange={(e) => setForgedTime(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 font-mono text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-[#45413D] mb-1">
                  Attributed Party / Finding
                </label>
                <input
                  type="text"
                  value={forgedPerson}
                  onChange={(e) => setForgedPerson(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 font-mono text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#302622]/10 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Forgery Confidence</span>
                  <span className="font-mono text-[#302622] tabular-nums">{confidence}%</span>
                </div>
                <div className="h-2 bg-[#302622]/10">
                  <div className="h-full bg-[#A6AC91] transition-all" style={{ width: `${confidence}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Risk of Detection</span>
                  <span className="font-mono text-[#713B46] tabular-nums">{risk}%</span>
                </div>
                <div className="h-2 bg-[#302622]/10">
                  <div className="h-full bg-[#713B46] transition-all" style={{ width: `${risk}%` }} />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveCustomForgery}
              className="w-full py-3 px-4 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Stamp className="w-4 h-4" />
              <span>Stamp & Save Forged Evidence</span>
            </button>

            {receiptSavedBanner && (
              <p className="text-xs text-[#713B46] font-medium flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>{receiptSavedBanner}</span>
              </p>
            )}
          </div>

          <div className="lg:col-span-7 bg-[#241C18] p-6 border border-[#302622] paper-shadow text-[#FAF6ED] space-y-5">
            <div className="flex items-center justify-between border-b border-[#FAF6ED]/15 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#B49A6A]">
                Side-by-Side Comparison · {activeTpl.categoryLabel}
              </span>
              <span className="text-[11px] font-mono text-[#C99D9B]">
                Original Truth Remains Protected
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#FAF6ED] text-[#302622] p-5 border border-[#B49A6A]/40">
                <div className="flex items-center justify-between border-b border-[#302622]/15 pb-2 text-[10px] font-mono text-[#45413D]">
                  <span>AUTHENTIC RECORD</span>
                  <span>{baseDoc.code}</span>
                </div>
                <p className="mt-3 font-serif text-base font-semibold">{baseDoc.title}</p>
                <div className="mt-3 p-3 bg-[#F3EBDD] border border-[#302622]/15 font-mono text-xs leading-relaxed">
                  {baseDoc.authenticText}
                </div>
                <p className="mt-3 text-[11px] text-[#45413D]">
                  Authentic anchor: <strong>{activeTpl.origDate} · {activeTpl.origTime}</strong>
                </p>
              </div>

              <div className="bg-[#FAF6ED] text-[#302622] p-5 border-2 border-[#713B46] relative">
                <div className="flex items-center justify-between border-b border-[#713B46]/25 pb-2 text-[10px] font-mono text-[#713B46]">
                  <span>FORGED FABRICATION</span>
                  <span>RISK {risk}%</span>
                </div>
                <p className="mt-3 font-serif text-base font-semibold">{activeTpl.categoryLabel}</p>
                <div className="mt-3 p-3 bg-[#F5E4E3]/60 border border-[#713B46]/35 font-mono text-xs leading-relaxed text-[#302622]">
                  {forgedSummary}
                </div>
                <p className="mt-3 text-[11px] text-[#713B46]">
                  Altered anchor: <strong>{forgedDate} · {forgedTime}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Forged Vault */}
        <section className="bg-[#FAF6ED] border border-[#302622]/15 p-6 paper-shadow">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#302622]/10 pb-3">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#302622]">
                Forged Exhibits Vault ({gameState.forgedEvidence.length})
              </h2>
              <p className="text-xs text-[#45413D]">
                Present these fabrications inside the Interrogation Room to test suspect composure.
              </p>
            </div>
            {gameState.forgedEvidence.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('interrogation')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#302622] text-[#FAF6ED] text-xs font-medium cursor-pointer"
              >
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>Take to Interrogation Room</span>
              </button>
            )}
          </div>

          {gameState.forgedEvidence.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#45413D] flex flex-col items-center gap-2">
              <FileWarning className="w-6 h-6 text-[#B49A6A]" />
              <p>No forged exhibits created yet. Stamp a fabrication above to test bluffs.</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gameState.forgedEvidence.map((forged) => (
                <div key={forged.id} className="relative">
                  <ForgedBadgeVisual forged={forged} />
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#45413D] px-1">
                    <span>
                      Confidence {forged.forgeryConfidence}% · Used {forged.timesPresented}x
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteForged(forged.id)}
                      className="inline-flex items-center gap-1 text-[#713B46] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Destroy</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // Case 001 Original Receipt + Audio Splicing Desk (Preserved 100%)
  const baseDoc = gameState.evidence.find((e) => e.id === selectedDocId)!;

  const origTime = selectedDocId === 'ev_receipt' ? '21:14' : '21:40';
  const origDate = 'Oct 18';
  const origPerson = selectedDocId === 'ev_receipt' ? 'A. Vale' : 'Badge #ES-01 (E. Sterling)';

  const personChanged = forgedPerson.trim() !== origPerson && forgedPerson.trim() !== 'A. Vale';
  const dateChanged = forgedDate.trim() !== origDate;
  const timeChanged = forgedTime.trim() !== origTime;

  const receiptRisk = Math.min(
    95,
    18 + (timeChanged ? 14 : 0) + (dateChanged ? 28 : 0) + (personChanged ? 32 : 0)
  );
  const receiptConfidence = Math.max(25, 96 - receiptRisk);

  const forgedDocText =
    selectedDocId === 'ev_receipt'
      ? `SIGNED: ${forgedPerson || 'A. Vale'} · ITEM: Dammar Varnish + Tension Key #4 · DATE: ${forgedDate} · TIME: ${forgedTime}`
      : `CAM-04 / CAM-07: MANUAL LOOP · AUTH: ${forgedPerson || 'BADGE #ES-01'} · DATE: ${forgedDate} · TIME: ${forgedTime}`;

  const handleSaveReceiptForgery = () => {
    soundEngine.playSfx('stamp');
    const id = `forged_doc_${Date.now()}`;
    onSaveForged({
      id,
      baseEvidenceId: selectedDocId,
      kind: 'receipt',
      title: `Altered ${baseDoc.title} (${forgedTime})`,
      code: `FRG-${gameState.forgedEvidence.length + 1}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      originalSummary: baseDoc.authenticText,
      forgedSummary: forgedDocText,
      forgedDate,
      forgedTimestamp: forgedTime,
      forgedTargetName: forgedPerson,
      forgeryConfidence: receiptConfidence,
      detectionRisk: receiptRisk,
      timesPresented: 0,
    });
    setReceiptSavedBanner(`Forged exhibit stamped and saved to your Interrogation inventory.`);
  };

  const activeSegments = segmentOrder
    .filter((id) => !cutSegments.includes(id))
    .map((id) => AUDIO_SEGMENTS.find((s) => s.id === id)!)
    .filter(Boolean);

  const isAudioModified =
    cutSegments.length > 0 ||
    segmentOrder.join(',') !== AUDIO_SEGMENTS.map((s) => s.id).join(',');

  const audioRisk = Math.min(
    90,
    15 + cutSegments.length * 16 + (segmentOrder.join(',') !== AUDIO_SEGMENTS.map((s) => s.id).join(',') ? 22 : 0)
  );
  const audioConfidence = Math.max(30, 94 - audioRisk);

  const splicedTranscript = activeSegments.map((s) => s.transcript).join(' → ');

  const handlePlayTape = (original: boolean) => {
    stopAudioRef.current?.();
    if (playingSegIdx !== null) {
      setPlayingSegIdx(null);
      return;
    }
    const list = original ? AUDIO_SEGMENTS : activeSegments;
    stopAudioRef.current = soundEngine.playAudioTapeSequence(list, (idx) => {
      setPlayingSegIdx(idx);
    });
  };

  const handleMoveSegment = (id: string, dir: -1 | 1) => {
    soundEngine.playSfx('splice');
    setSegmentOrder((prev) => {
      const idx = prev.indexOf(id);
      if (idx < 0) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const handleToggleCut = (id: string) => {
    soundEngine.playSfx('splice');
    setCutSegments((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < AUDIO_SEGMENTS.length - 1
          ? [...prev, id]
          : prev
    );
  };

  const handleSaveAudioForgery = () => {
    if (!isAudioModified) return;
    soundEngine.playSfx('stamp');
    const id = `forged_aud_${Date.now()}`;
    onSaveForged({
      id,
      baseEvidenceId: 'ev_audio',
      kind: 'audio',
      title: `Spliced Courtyard Tape (${activeSegments.length} clips)`,
      code: `FRG-${gameState.forgedEvidence.length + 1}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      originalSummary:
        'Full 14s capture: Rain → Freight Latch (21:51) → Adrian Whisper → Isabelle Gasp',
      forgedSummary: `Spliced ${activeSegments.length}-clip sequence: ${splicedTranscript}`,
      audioSegmentOrder: [...segmentOrder],
      audioCutSegments: [...cutSegments],
      audioTranscript: splicedTranscript,
      forgeryConfidence: audioConfidence,
      detectionRisk: audioRisk,
      timesPresented: 0,
    });
    setAudioSavedBanner('Spliced audio reel mastered and added to your Interrogation inventory.');
  };

  return (
    <div className="space-y-7">
      {/* Header & Tool Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#302622]/15 pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#713B46]">
            Forensic Manipulation Workbench · High Risk / High Reward
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#302622]">
            The Forgery Desk
          </h1>
          <p className="mt-1.5 text-sm text-[#45413D] max-w-2xl">
            Alter authentic timestamps or splice surveillance audio to rattle suspects during
            interrogation. Beware: sharp suspects spot clumsy fabrications, and tribunal panels
            judge tainted evidence harshly.
          </p>
        </div>

        <div className="flex items-center p-1 bg-[#E9DEC9] border border-[#302622]/15 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTool('receipt')}
            className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTool === 'receipt' ? 'bg-[#FAF6ED] text-[#302622]' : 'text-[#45413D]'
            }`}
          >
            Receipt Timestamp Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('audio')}
            className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTool === 'audio' ? 'bg-[#FAF6ED] text-[#302622]' : 'text-[#45413D]'
            }`}
          >
            Audio Splicing Studio
          </button>
        </div>
      </div>

      {activeTool === 'receipt' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Forensic Controls */}
          <div className="lg:col-span-5 bg-[#FAF6ED] border border-[#302622]/20 p-6 paper-shadow space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                Step 01 · Select Source Document
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2">
                {(['ev_receipt', 'ev_security_log'] as const).map((docId) => {
                  const doc = gameState.evidence.find((e) => e.id === docId)!;
                  const active = selectedDocId === docId;
                  return (
                    <button
                      key={docId}
                      type="button"
                      onClick={() => {
                        setSelectedDocId(docId);
                        setForgedTime(docId === 'ev_receipt' ? '21:46' : '21:35');
                        setForgedPerson(
                          docId === 'ev_receipt' ? 'A. Vale' : 'Badge #ES-01 (E. Sterling)'
                        );
                        setReceiptSavedBanner(null);
                      }}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#302622] text-[#FAF6ED] border-[#302622]'
                          : 'bg-[#F3EBDD]/60 text-[#302622] border-[#302622]/15'
                      }`}
                    >
                      <p className="font-mono text-[10px] opacity-80">{doc.code}</p>
                      <p className="font-serif text-sm font-semibold mt-0.5">{doc.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#302622]/10">
              <p className="text-xs font-mono uppercase tracking-wider text-[#713B46]">
                Step 02 · Alter Ledger Fields
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[#45413D] mb-1">Displayed Date</label>
                  <input
                    type="text"
                    value={forgedDate}
                    onChange={(e) => setForgedDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 font-mono text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#45413D] mb-1">Displayed Time</label>
                  <input
                    type="text"
                    value={forgedTime}
                    onChange={(e) => setForgedTime(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 font-mono text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-[#45413D] mb-1">
                  Signatory / Badge Attribution
                </label>
                <input
                  type="text"
                  value={forgedPerson}
                  onChange={(e) => setForgedPerson(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 font-mono text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
                />
              </div>
            </div>

            {/* Confidence & Detection Risk */}
            <div className="pt-3 border-t border-[#302622]/10 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Forgery Confidence</span>
                  <span className="font-mono text-[#302622] tabular-nums">
                    {receiptConfidence}%
                  </span>
                </div>
                <div className="h-2 bg-[#302622]/10">
                  <div
                    className="h-full bg-[#A6AC91] transition-all"
                    style={{ width: `${receiptConfidence}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Risk of Detection</span>
                  <span className="font-mono text-[#713B46] tabular-nums">{receiptRisk}%</span>
                </div>
                <div className="h-2 bg-[#302622]/10">
                  <div
                    className="h-full bg-[#713B46] transition-all"
                    style={{ width: `${receiptRisk}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveReceiptForgery}
              className="w-full py-3 px-4 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Stamp className="w-4 h-4" />
              <span>Stamp & Save Forged Evidence</span>
            </button>

            {receiptSavedBanner && (
              <p className="text-xs text-[#713B46] font-medium flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>{receiptSavedBanner}</span>
              </p>
            )}
          </div>

          {/* Right: Side-by-Side Original vs Forged Preview */}
          <div className="lg:col-span-7 bg-[#241C18] p-6 border border-[#302622] paper-shadow text-[#FAF6ED] space-y-5">
            <div className="flex items-center justify-between border-b border-[#FAF6ED]/15 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#B49A6A]">
                Side-by-Side Comparison · {baseDoc.title}
              </span>
              <span className="text-[11px] font-mono text-[#C99D9B]">
                Original Truth Remains Protected
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Original */}
              <div className="bg-[#FAF6ED] text-[#302622] p-5 border border-[#B49A6A]/40">
                <div className="flex items-center justify-between border-b border-[#302622]/15 pb-2 text-[10px] font-mono text-[#45413D]">
                  <span>AUTHENTIC EXHIBIT</span>
                  <span>{baseDoc.code}</span>
                </div>
                <p className="mt-3 font-serif text-base font-semibold">{baseDoc.title}</p>
                <div className="mt-3 p-3 bg-[#F3EBDD] border border-[#302622]/15 font-mono text-xs leading-relaxed">
                  {baseDoc.authenticText}
                </div>
                <p className="mt-3 text-[11px] text-[#45413D]">
                  Recorded timestamp: <strong>{origDate} · {origTime}</strong>
                </p>
              </div>

              {/* Forged Preview */}
              <div className="bg-[#FAF6ED] text-[#302622] p-5 border-2 border-[#713B46] relative">
                <div className="flex items-center justify-between border-b border-[#713B46]/25 pb-2 text-[10px] font-mono text-[#713B46]">
                  <span>FORGED FABRICATION</span>
                  <span>RISK {receiptRisk}%</span>
                </div>
                <p className="mt-3 font-serif text-base font-semibold">{baseDoc.title}</p>
                <div className="mt-3 p-3 bg-[#F5E4E3]/60 border border-[#713B46]/35 font-mono text-xs leading-relaxed text-[#302622]">
                  {forgedDocText}
                </div>
                <p className="mt-3 text-[11px] text-[#713B46]">
                  Altered timestamp: <strong>{forgedDate} · {forgedTime}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Tool B: Audio Splicing Studio */
        <div className="bg-[#221A17] text-[#FAF6ED] border border-[#302622] p-6 md:p-7 paper-shadow space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#FAF6ED]/15 pb-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#B49A6A]">
                Reel AUD-04 · Courtyard Terrace Mic (21:51)
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold">Audio Splicing Studio</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePlayTape(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#FAF6ED]/25 bg-[#FAF6ED]/10 hover:bg-[#FAF6ED]/20 text-xs cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#B49A6A]" />
                <span>Preview Original</span>
              </button>
              <button
                type="button"
                onClick={() => handlePlayTape(false)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#713B46] hover:bg-[#824652] text-xs font-medium cursor-pointer"
              >
                {playingSegIdx !== null ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Stop Playback</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Spliced Cut</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSegmentOrder(AUDIO_SEGMENTS.map((s) => s.id));
                  setCutSegments([]);
                  setAudioSavedBanner(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#FAF6ED]/20 text-xs text-[#F3EBDD]/80 hover:text-[#FAF6ED] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Tape</span>
              </button>
            </div>
          </div>

          {/* Interactive Waveform Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {segmentOrder.map((segId) => {
              const seg = AUDIO_SEGMENTS.find((s) => s.id === segId)!;
              const isCut = cutSegments.includes(seg.id);
              const isSelected = selectedSegId === seg.id;
              const activeIndex = activeSegments.findIndex((s) => s.id === seg.id);
              const isPlayingThis = playingSegIdx !== null && playingSegIdx === activeIndex;

              return (
                <div
                  key={seg.id}
                  onClick={() => setSelectedSegId(seg.id)}
                  className={`p-4 border transition-all cursor-pointer ${
                    isPlayingThis
                      ? 'border-[#B49A6A] bg-[#3A2C25]'
                      : isCut
                        ? 'border-[#FAF6ED]/10 bg-[#18120F]/60 opacity-50'
                        : isSelected
                          ? 'border-[#C99D9B] bg-[#2D221D]'
                          : 'border-[#FAF6ED]/15 bg-[#2A201B]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#B49A6A]">
                    <span>{seg.timeRange}</span>
                    <span>{isCut ? 'CUT OUT' : `${seg.durationSec}s`}</span>
                  </div>
                  <p className="mt-1 font-serif text-sm font-semibold">{seg.label}</p>

                  {/* Waveform bars */}
                  <div className="my-3 h-14 flex items-center gap-1 px-1 bg-[#18120F] border border-[#FAF6ED]/10">
                    {seg.waveformPeaks.map((peak, idx) => (
                      <div
                        key={idx}
                        className={`flex-1 transition-all ${
                          isCut
                            ? 'bg-[#45413D]/40'
                            : isPlayingThis
                              ? 'bg-[#B49A6A]'
                              : 'bg-[#C99D9B]/80'
                        }`}
                        style={{ height: `${peak}%` }}
                      />
                    ))}
                  </div>

                  <p className="text-[11px] text-[#F3EBDD]/80 leading-relaxed min-h-[38px]">
                    {seg.transcript}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-[#FAF6ED]/10 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveSegment(seg.id, -1);
                        }}
                        aria-label="Move clip earlier"
                        className="p-1.5 border border-[#FAF6ED]/20 hover:bg-[#FAF6ED]/10 cursor-pointer"
                      >
                        <ArrowLeft className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveSegment(seg.id, 1);
                        }}
                        aria-label="Move clip later"
                        className="p-1.5 border border-[#FAF6ED]/20 hover:bg-[#FAF6ED]/10 cursor-pointer"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleCut(seg.id);
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] border cursor-pointer ${
                        isCut
                          ? 'border-[#A6AC91] text-[#A6AC91]'
                          : 'border-[#C99D9B]/50 text-[#C99D9B] hover:bg-[#713B46]/30'
                      }`}
                    >
                      <Scissors className="w-3 h-3" />
                      <span>{isCut ? 'Restore' : 'Cut Clip'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Spliced Output Preview & Save */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-[#FAF6ED]/15 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-mono text-[#B49A6A]">
                RESULTING SPLICED TRANSCRIPT · CONFIDENCE {audioConfidence}% · DETECTION RISK{' '}
                {audioRisk}%
              </p>
              <p className="p-3.5 bg-[#18120F] border border-[#FAF6ED]/15 font-mono text-xs text-[#F3EBDD]/90 leading-relaxed">
                {splicedTranscript}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2">
              <button
                type="button"
                disabled={!isAudioModified}
                onClick={handleSaveAudioForgery}
                className="w-full py-3 px-4 bg-[#713B46] hover:bg-[#824652] disabled:bg-[#45413D]/40 disabled:text-[#FAF6ED]/40 text-[#FAF6ED] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Stamp className="w-4 h-4" />
                <span>
                  {isAudioModified
                    ? 'Save Spliced Recording'
                    : 'Cut or Reorder Clips to Forge'}
                </span>
              </button>
              {audioSavedBanner && (
                <p className="text-xs text-[#A6AC91] flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{audioSavedBanner}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Forged Evidence Inventory */}
      <section className="bg-[#FAF6ED] border border-[#302622]/15 p-6 paper-shadow">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#302622]/10 pb-3">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#302622]">
              Forged Exhibits Vault ({gameState.forgedEvidence.length})
            </h2>
            <p className="text-xs text-[#45413D]">
              Present these fabrications inside the Interrogation Room to test suspect composure.
            </p>
          </div>
          {gameState.forgedEvidence.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('interrogation')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#302622] text-[#FAF6ED] text-xs font-medium cursor-pointer"
            >
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>Take to Interrogation Room</span>
            </button>
          )}
        </div>

        {gameState.forgedEvidence.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#45413D] flex flex-col items-center gap-2">
            <FileWarning className="w-6 h-6 text-[#B49A6A]" />
            <p>No forged exhibits created yet. Use either tool above to fabricate a bluff.</p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gameState.forgedEvidence.map((forged) => (
              <div key={forged.id} className="relative">
                <ForgedBadgeVisual forged={forged} />
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#45413D] px-1">
                  <span>
                    Confidence {forged.forgeryConfidence}% · Used {forged.timesPresented}x
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteForged(forged.id)}
                    className="inline-flex items-center gap-1 text-[#713B46] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Destroy</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
