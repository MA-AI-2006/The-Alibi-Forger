import React from 'react';
import { EvidenceItem, ForgedEvidence } from '../types/game';

interface EvidenceVisualProps {
  evidence: EvidenceItem;
  compact?: boolean;
}

export const EvidenceVisual: React.FC<EvidenceVisualProps> = ({
  evidence,
  compact = false,
}) => {
  if (evidence.id === 'ev_crime_scene') {
    return (
      <div
        className={`relative overflow-hidden bg-[#241C18] border border-[#B49A6A]/40 ${
          compact ? 'h-32' : 'h-56'
        } flex items-center justify-center p-3`}
      >
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-label="Hall B empty gilt frame">
          <defs>
            <radialGradient id="hallSpot" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#B49A6A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1B1411" stopOpacity="0.95" />
            </radialGradient>
            <linearGradient id="giltFrame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8B07D" />
              <stop offset="50%" stopColor="#8F7343" />
              <stop offset="100%" stopColor="#D6C191" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#hallSpot)" />
          <line x1="0" y1="168" x2="320" y2="168" stroke="#45413D" strokeWidth="1" />
          {/* Ornate empty frame */}
          <rect x="86" y="24" width="148" height="114" fill="none" stroke="url(#giltFrame)" strokeWidth="10" />
          <rect x="93" y="31" width="134" height="100" fill="#171210" stroke="#6E5732" strokeWidth="1.5" />
          {/* Rear stretcher silhouette & brass tension clips */}
          <line x1="160" y1="31" x2="160" y2="131" stroke="#302622" strokeWidth="4" />
          <line x1="93" y1="81" x2="227" y2="81" stroke="#302622" strokeWidth="4" />
          <circle cx="103" cy="41" r="3" fill="#B49A6A" />
          <circle cx="217" cy="41" r="3" fill="#B49A6A" />
          <circle cx="103" cy="121" r="3" fill="#B49A6A" />
          <circle cx="217" cy="121" r="3" fill="#B49A6A" />
          {/* Plaque */}
          <rect x="128" y="146" width="64" height="11" fill="#B49A6A" opacity="0.85" />
          <text x="160" y="154" textAnchor="middle" fontSize="6" fill="#1F1814" fontFamily="serif">
            THE LAST LIGHT · 1894
          </text>
          {/* Velvet stanchions */}
          <path d="M 38 178 Q 160 194 282 178" fill="none" stroke="#713B46" strokeWidth="3" />
        </svg>
        <div className="absolute bottom-2 left-2.5 text-[10px] font-mono tracking-wider text-[#F3EBDD]/75">
          HALL B · NO FORCED ENTRY
        </div>
      </div>
    );
  }

  if (evidence.id === 'ev_restoration_photo') {
    return (
      <div
        className={`relative overflow-hidden bg-[#2E2621] border border-[#302622]/20 ${
          compact ? 'h-32' : 'h-56'
        } flex items-center justify-center p-3`}
      >
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-label="Restoration Polaroid">
          <rect width="320" height="200" fill="#251E1A" />
          <rect x="44" y="18" width="232" height="164" fill="#3B312B" stroke="#B49A6A" strokeOpacity="0.4" />
          <path d="M 60 140 L 145 78 L 195 104 L 260 56" fill="none" stroke="#B49A6A" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="145" cy="78" r="16" fill="none" stroke="#C99D9B" strokeWidth="2" />
          <circle cx="145" cy="78" r="4" fill="#B49A6A" />
          <rect x="122" y="106" width="46" height="14" rx="2" fill="#B49A6A" opacity="0.85" />
          <text x="145" y="116" textAnchor="middle" fontSize="7" fill="#251E1A" fontFamily="monospace">
            CLIP #4
          </text>
          <text x="60" y="168" fontSize="9" fill="#F3EBDD" opacity="0.7" fontFamily="monospace">
            OCT 15 · UV ARCHIVE · A. VALE
          </text>
        </svg>
      </div>
    );
  }

  if (evidence.id === 'ev_audio') {
    return (
      <div
        className={`relative overflow-hidden bg-[#221A17] border border-[#B49A6A]/30 ${
          compact ? 'h-32' : 'h-52'
        } flex flex-col justify-between p-3.5 text-[#F3EBDD]`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-[#B49A6A]">
          <span>COURTYARD MIC · CH-02</span>
          <span>21:51:12</span>
        </div>
        <div className="flex items-center gap-1 h-14 px-1">
          {[18, 28, 22, 65, 42, 74, 38, 86, 54, 92, 68, 44, 79, 51, 33, 88, 60, 29, 19, 14].map(
            (h, i) => (
              <div
                key={i}
                className="flex-1 bg-[#C99D9B]/80"
                style={{ height: `${h}%` }}
              />
            )
          )}
        </div>
        <div className="text-[11px] font-serif italic text-[#FAF6ED]/85 truncate">
          “Tube is sealed—stay off the stairs…”
        </div>
      </div>
    );
  }

  // Receipt, Log, Document, Financial paper aesthetic
  return (
    <div
      className={`relative overflow-hidden bg-[#FAF6ED] border border-[#302622]/20 ${
        compact ? 'h-32 p-3' : 'p-5'
      } text-[#302622] flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between border-b border-[#302622]/15 pb-1.5 text-[10px] font-mono tracking-wider text-[#45413D]">
        <span>{evidence.code}</span>
        <span>{evidence.timestamp}</span>
      </div>
      <div className="my-2 font-mono text-xs leading-relaxed text-[#302622] line-clamp-3">
        {evidence.authenticText}
      </div>
      <div className="flex items-center justify-between pt-1 border-t border-dashed border-[#302622]/20 text-[10px] text-[#713B46] font-medium">
        <span className="truncate">{evidence.location}</span>
        <span className="font-mono uppercase">Verified</span>
      </div>
    </div>
  );
};

export const ForgedBadgeVisual: React.FC<{ forged: ForgedEvidence }> = ({ forged }) => (
  <div className="bg-[#FAF6ED] border border-[#713B46]/35 p-4 text-[#302622] paper-shadow">
    <div className="flex items-center justify-between border-b border-[#302622]/15 pb-1.5 text-[11px] font-mono text-[#713B46]">
      <span>FORGED · {forged.code}</span>
      <span>Risk {forged.detectionRisk}%</span>
    </div>
    <p className="mt-2 font-serif text-base font-semibold text-[#302622]">{forged.title}</p>
    <p className="mt-1 font-mono text-xs text-[#45413D] leading-relaxed">{forged.forgedSummary}</p>
  </div>
);
