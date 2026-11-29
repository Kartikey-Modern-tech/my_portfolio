import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-[#050608]/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
          <p className="text-sm text-slate-400">
            {PROFILE.role} &middot; {PROFILE.email}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('hero')}
          aria-label="Scroll back to top"
          className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-white/10 bg-[#0b0e14] px-4 text-xs font-medium text-slate-300 hover:border-[#00A3FF]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
