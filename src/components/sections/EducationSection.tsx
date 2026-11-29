import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION_MILESTONES } from '../../data/portfolioData';
import { prefersReducedMotion } from '../../utils/webgl';
import TiltGlassCard from '../ui/TiltGlassCard';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineProgressRef = useRef<HTMLDivElement>(null);
  const [activeMilestoneId, setActiveMilestoneId] = useState(EDUCATION_MILESTONES[0].id);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (spineProgressRef.current) {
        gsap.fromTo(
          spineProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.timeline-milestone').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.25, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="relative z-10 scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.2em] text-[#00A3FF]">
            04. Education &amp; Path
          </p>
          <h2
            id="education-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
          >
            Engineering Progression Timeline
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            A structured evolution from core computer science principles to full-stack
            architecture, applied AI, and interactive 3D web engineering.
          </p>
        </div>

        {/* 3D Depth Vertical Timeline */}
        <div className="relative">
          {/* Central Luminous Spine (desktop center, mobile left rail) */}
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-white/10 lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          >
            <div
              ref={spineProgressRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#00A3FF] via-[#8B5CF6] to-[#00A3FF]"
            />
          </div>

          <ol className="space-y-10 lg:space-y-14">
            {EDUCATION_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = activeMilestoneId === milestone.id;

              return (
                <li
                  key={milestone.id}
                  className={`timeline-milestone relative pl-12 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-14 items-center`}
                >
                  {/* Milestone Node Marker on Spine */}
                  <button
                    type="button"
                    onClick={() => setActiveMilestoneId(milestone.id)}
                    aria-label={`Focus milestone ${milestone.index}: ${milestone.title}`}
                    aria-pressed={isActive}
                    className={`absolute left-4 top-7 -translate-x-1/2 lg:left-1/2 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? milestone.accent === 'purple'
                          ? 'border-[#8B5CF6] bg-[#1b1334] shadow-[0_0_20px_rgba(139,92,246,0.75)]'
                          : 'border-[#00A3FF] bg-[#0a1d2e] shadow-[0_0_20px_rgba(0,163,255,0.75)]'
                        : 'border-white/25 bg-[#0b0e14] hover:border-[#00A3FF]/70'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        milestone.accent === 'purple' ? 'bg-[#8B5CF6]' : 'bg-[#00A3FF]'
                      }`}
                    />
                  </button>

                  {/* Left or Right Placement */}
                  <div
                    className={
                      isLeft
                        ? 'lg:col-start-1'
                        : 'lg:col-start-2'
                    }
                  >
                    <div
                      onClick={() => setActiveMilestoneId(milestone.id)}
                      className="cursor-pointer"
                    >
                      <TiltGlassCard
                        accent={milestone.accent}
                        maxTilt={4}
                        className={
                          isActive
                            ? milestone.accent === 'purple'
                              ? 'border-[#8B5CF6]/55'
                              : 'border-[#00A3FF]/55'
                            : ''
                        }
                      >
                        <div className="p-6 sm:p-8 space-y-4">
                          <div className="flex items-center justify-between gap-4 text-xs">
                            <span
                              className={`font-mono tabular-nums ${
                                milestone.accent === 'purple'
                                  ? 'text-[#a78bfa]'
                                  : 'text-[#00A3FF]'
                              }`}
                            >
                              {milestone.index} <span aria-hidden="true">/</span> {milestone.phase}
                            </span>
                            <span className="text-slate-500">{milestone.focus.split(' · ')[0]}</span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                            {milestone.title}
                          </h3>

                          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            {milestone.description}
                          </p>

                          <div className="border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                            {milestone.coreTopics.map((topic, tIdx) => (
                              <span key={topic}>
                                <span className="text-slate-300">{topic}</span>
                                {tIdx < milestone.coreTopics.length - 1 && (
                                  <span aria-hidden="true" className="mx-2 text-slate-600">
                                    &middot;
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </TiltGlassCard>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
