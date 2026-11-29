import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from '../../data/portfolioData';
import { filterSkillsByCategory } from '../../utils/portfolioLogic';

interface SkillsSectionProps {
  onSkillAccentChange?: (accent: 'blue' | 'purple') => void;
}

export default function SkillsSection({ onSkillAccentChange }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  const visibleSkills = useMemo(
    () => filterSkillsByCategory(SKILLS, selectedCategory),
    [selectedCategory]
  );

  const activeSkill: SkillItem =
    visibleSkills.find((s) => s.id === selectedSkillId) ?? visibleSkills[0] ?? SKILLS[0];

  const handleCategoryChange = (category: SkillCategory) => {
    setSelectedCategory(category);
    const nextList = filterSkillsByCategory(SKILLS, category);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedSkillId)) {
      setSelectedSkillId(nextList[0].id);
      onSkillAccentChange?.(nextList[0].accent);
    }
  };

  const handleSkillSelect = (skill: SkillItem) => {
    setSelectedSkillId(skill.id);
    onSkillAccentChange?.(skill.accent);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Interactive Segmented Category Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-[#00A3FF]">
              02. Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
            >
              Interactive Technology Constellation
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter skills by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0b0e14]/90 p-1.5 w-fit"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#00A3FF] text-[#050608] font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 3D Glass Tile / Technology Orb Grid + Focused Architecture Inspector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Interactive 3D Technology Orb Tiles */}
          <div
            data-testid="skills-grid"
            className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4"
          >
            {visibleSkills.map((skill, idx) => {
              const isSelected = activeSkill.id === skill.id;
              const accentHex = skill.accent === 'purple' ? '#8B5CF6' : '#00A3FF';

              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.3),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleSkillSelect(skill)}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col items-start gap-4 rounded-2xl p-5 text-left transition-all duration-200 cursor-pointer glass-panel-subtle hover:-translate-y-1 ${
                    isSelected
                      ? skill.accent === 'purple'
                        ? 'border-[#8B5CF6]/70 shadow-[0_0_32px_-10px_rgba(139,92,246,0.55)]'
                        : 'border-[#00A3FF]/70 shadow-[0_0_32px_-10px_rgba(0,163,255,0.55)]'
                      : 'hover:border-white/20'
                  }`}
                >
                  {/* Floating Optical 3D Technology Orb */}
                  <div className="flex w-full items-center justify-between">
                    <div
                      className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 font-mono text-sm font-semibold text-white transition-transform duration-200 group-hover:scale-105"
                      style={{
                        background:
                          skill.accent === 'purple'
                            ? 'radial-gradient(circle at 32% 28%, rgba(196,181,253,0.45) 0%, rgba(139,92,246,0.32) 45%, rgba(11,14,20,0.95) 85%)'
                            : 'radial-gradient(circle at 32% 28%, rgba(125,211,252,0.5) 0%, rgba(0,163,255,0.32) 45%, rgba(11,14,20,0.95) 85%)',
                        boxShadow: isSelected
                          ? `0 0 24px -4px ${accentHex}`
                          : 'inset 0 1px 2px rgba(255,255,255,0.28)',
                      }}
                      aria-hidden="true"
                    >
                      {skill.monogram}
                    </div>

                    <span className="font-mono text-[11px] text-slate-500">
                      {skill.category}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-white">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-snug">{skill.role}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Focused Skill Architecture Detail Panel */}
          <aside
            aria-live="polite"
            data-testid="skill-inspector"
            className="lg:col-span-4 rounded-2xl glass-panel p-7 sm:p-8 space-y-6 lg:sticky lg:top-28"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
              <div className="space-y-1">
                <p className="font-mono text-xs text-slate-400">
                  {activeSkill.category} <span aria-hidden="true">/</span> Selected Skill
                </p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {activeSkill.name}
                </h3>
              </div>

              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 font-mono text-sm font-semibold text-white shrink-0"
                style={{
                  background:
                    activeSkill.accent === 'purple'
                      ? 'radial-gradient(circle at 32% 28%, rgba(196,181,253,0.55) 0%, rgba(139,92,246,0.36) 50%, rgba(11,14,20,0.95) 88%)'
                      : 'radial-gradient(circle at 32% 28%, rgba(125,211,252,0.55) 0%, rgba(0,163,255,0.36) 50%, rgba(11,14,20,0.95) 88%)',
                }}
                aria-hidden="true"
              >
                {activeSkill.monogram}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wide text-[#00A3FF]">
                {activeSkill.role}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeSkill.description}
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-5 flex items-center justify-between text-xs text-slate-400">
              <span>Showing {visibleSkills.length} technologies</span>
              <span className="font-mono tabular-nums text-slate-300">
                {selectedCategory}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
