import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onConnect: () => void;
  onScrollDown: () => void;
}

export default function HeroSection({
  onExploreProjects,
  onConnect,
  onScrollDown,
}: HeroSectionProps) {
  const nameWords = PROFILE.displayName.split(' ');

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative z-10 flex min-h-screen items-start pt-28 pb-16 lg:items-center lg:pt-28"
    >
      {/* Subtle contrast veil on narrow viewports so mobile hero text always exceeds WCAG AA */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[62vh] bg-gradient-to-b from-[#050608]/88 via-[#050608]/55 to-transparent lg:hidden"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left editorial column; right column intentionally stays clear for the live 3D sculpture */}
          <div className="lg:col-span-7 space-y-7">
            {/* Animated Name Reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0.01, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-sm sm:text-base font-medium tracking-[0.28em] text-[#00A3FF]"
              >
                {nameWords.map((word, index) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0.01, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block mr-3 last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.p>
            </div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-tight leading-[1.06] text-white max-w-2xl"
            >
              {PROFILE.headline}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0.01, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-xl"
            >
              {PROFILE.subtitle}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0.01, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton variant="primary" onClick={onExploreProjects}>
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton variant="secondary" onClick={onConnect}>
                <Mail className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </motion.div>

            {/* Subtle interaction hint & quick scroll cue */}
            <motion.div
              initial={{ opacity: 0.01 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pt-8 flex flex-wrap items-center gap-6 text-xs text-slate-400"
            >
              <button
                type="button"
                onClick={onScrollDown}
                className="group inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/14 group-hover:border-[#00A3FF]/60 transition-colors">
                  <ArrowDown className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
                </span>
                <span>Scroll to explore</span>
              </button>
              <span aria-hidden="true" className="hidden sm:inline text-slate-600">
                &middot;
              </span>
              <span className="hidden sm:inline text-slate-400">
                Move cursor to shift 3D perspective
              </span>
            </motion.div>
          </div>

          {/* Right column preserves clear line of sight to the 3D glass sphere & orbital rings */}
          <div className="hidden lg:block lg:col-span-5 min-h-[420px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
