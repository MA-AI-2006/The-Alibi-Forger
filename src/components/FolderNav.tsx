import React from 'react';
import {
  BookOpen,
  Clock,
  FileText,
  FolderOpen,
  LayoutGrid,
  MessageSquareQuote,
  Scissors,
  Users,
} from 'lucide-react';
import { NavSection } from '../types/game';

interface FolderNavProps {
  activeSection: NavSection;
  onSelect: (section: NavSection) => void;
  forgedCount: number;
  contradictionsCount: number;
  discoveredCount: number;
  totalEvidence: number;
}

const NAV_ITEMS: {
  id: NavSection;
  index: string;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'case_file', index: '01', label: 'Case File', icon: FolderOpen },
  { id: 'evidence_board', index: '02', label: 'Evidence Board', icon: LayoutGrid },
  { id: 'suspects', index: '03', label: 'Suspects', icon: Users },
  { id: 'interrogation', index: '04', label: 'Interrogation Room', icon: MessageSquareQuote },
  { id: 'forgery_desk', index: '05', label: 'Forgery Desk', icon: Scissors },
  { id: 'timeline', index: '06', label: 'Case Timeline', icon: Clock },
  { id: 'journal', index: '07', label: 'Detective Journal', icon: BookOpen },
];

export const FolderNav: React.FC<FolderNavProps> = ({
  activeSection,
  onSelect,
  forgedCount,
  contradictionsCount,
  discoveredCount,
  totalEvidence,
}) => {
  return (
    <>
      {/* Desktop Slim Folder-Tab Rail */}
      <aside
        aria-label="Investigation Folders"
        className="hidden lg:flex flex-col w-60 shrink-0 bg-[#E9DEC9] border-r border-[#302622]/15 py-5 px-3 justify-between"
      >
        <div>
          <p className="px-3 pb-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#45413D]/80 border-b border-[#302622]/10">
            Investigation Index
          </p>

          <nav className="mt-3 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 text-left transition-all duration-150 border cursor-pointer ${
                    isActive
                      ? 'bg-[#FAF6ED] text-[#302622] border-[#302622]/20 paper-shadow translate-x-1'
                      : 'bg-transparent text-[#45413D] border-transparent hover:bg-[#FAF6ED]/55 hover:text-[#302622]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'text-[#713B46] font-semibold' : 'text-[#45413D]/60'
                      }`}
                    >
                      {item.index}
                    </span>
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#713B46]' : 'text-[#45413D]/70'
                      }`}
                    />
                    <span className="text-[13px] font-medium truncate whitespace-nowrap">
                      {item.label}
                    </span>
                  </span>

                  {item.id === 'evidence_board' && (
                    <span className="text-[10px] font-mono text-[#45413D]/75 tabular-nums">
                      {discoveredCount}/{totalEvidence}
                    </span>
                  )}
                  {item.id === 'forgery_desk' && forgedCount > 0 && (
                    <span className="text-[10px] font-mono text-[#713B46] tabular-nums">
                      {forgedCount}
                    </span>
                  )}
                  {item.id === 'timeline' && contradictionsCount > 0 && (
                    <span className="text-[10px] font-mono text-[#713B46] tabular-nums">
                      {contradictionsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mx-2 p-3.5 bg-[#FAF6ED]/80 border border-[#302622]/10 text-[11px] text-[#45413D]">
          <div className="flex items-center gap-2 font-serif font-semibold text-[#302622]">
            <FileText className="w-3.5 h-3.5 text-[#713B46]" />
            <span>Étoile Retainer</span>
          </div>
          <p className="mt-1.5 leading-relaxed">
            Connect clues with red string on the Evidence Board to expose contradictions before
            confronting suspects.
          </p>
        </div>
      </aside>

      {/* Mobile & Tablet Horizontal Scrollable Folder Tabs */}
      <nav
        aria-label="Investigation Folders Mobile"
        className="lg:hidden flex items-center gap-1.5 overflow-x-auto bg-[#E9DEC9] border-b border-[#302622]/15 px-3 py-2 shrink-0"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#FAF6ED] text-[#302622] border-[#302622]/25'
                  : 'bg-transparent text-[#45413D] border-transparent hover:bg-[#FAF6ED]/50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#713B46]' : 'text-[#45413D]'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
