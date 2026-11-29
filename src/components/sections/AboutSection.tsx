import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../../data/portfolioData';
import TiltGlassCard from '../ui/TiltGlassCard';

export default function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 scroll-mt-24 py-24 lg:py-32"
    >
      {/* Subtle animated architectural backdrop field */}
      <div
        className="pointer-events-none absolute inset-x-0 top-12 bottom-12 architectural-grid opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl space-y-3"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-[#00A3FF]">01. About</p>
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
          >
            Engineering Clarity With Creative Depth
          </h2>
        </motion.div>

        {/* Floating 3D Glass Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltGlassCard accent="blue" maxTilt={4.5}>
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Visual architectural studio panel */}
              <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                {!imageError ? (
                  <img
                    src={PROFILE.aboutImage}
                    alt={PROFILE.aboutImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b1324] via-[#070a12] to-[#120d24] p-8">
                    <span className="font-display text-2xl font-semibold text-white/80">
                      {PROFILE.name}
                    </span>
                  </div>
                )}

                {/* Measured scrim ensuring crisp contrast */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#050608]/92 via-[#050608]/35 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 space-y-1.5">
                  <p className="font-display text-2xl font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="text-sm text-slate-300">
                    {PROFILE.role} <span aria-hidden="true">&middot;</span> Creative Thinker{' '}
                    <span aria-hidden="true">&middot;</span> Tech Enthusiast
                  </p>
                </div>
              </div>

              {/* Narrative & Engineering Principles */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
                <div className="space-y-5">
                  <p className="font-display text-xl sm:text-2xl font-medium leading-snug text-white">
                    {PROFILE.aboutLead}
                  </p>
                  <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                    {PROFILE.aboutBody}
                  </p>
                </div>

                {/* Hairline divider + three unboxed architectural pillars */}
                <div className="border-t border-white/[0.08] pt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
                  {PROFILE.principles.map((item) => (
                    <div key={item.index} className="space-y-2">
                      <p className="font-mono text-xs text-[#00A3FF] tabular-nums">
                        {item.index}
                      </p>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TiltGlassCard>
        </motion.div>
      </div>
    </section>
  );
}
