import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolioData';
import TiltGlassCard from '../ui/TiltGlassCard';
import MagneticButton from '../ui/MagneticButton';

interface ProjectsSectionProps {
  onDiscussProject: (projectTitle: string) => void;
  onInspect3DScene: () => void;
}

export default function ProjectsSection({
  onDiscussProject,
  onInspect3DScene,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const handlePrimaryAction = (project: ProjectItem) => {
    setSelectedProject(null);
    if (project.actionType === 'contact') {
      onDiscussProject(project.title);
    } else {
      onInspect3DScene();
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl space-y-3"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-[#00A3FF]">
            03. Selected Work
          </p>
          <h2
            id="projects-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
          >
            Featured Projects
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Interactive full-stack and spatial engineering work crafted with clarity,
            maintainable architecture, and responsive performance.
          </p>
        </motion.div>

        {/* Futuristic 3D Tilt Project Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-stretch">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <TiltGlassCard accent={project.accent} maxTilt={5.5}>
                <div className="flex h-full flex-col">
                  {/* Project 16:9 Architectural Showcase Media */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#080b12]">
                    {!failedImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b1526] via-[#070a12] to-[#170f2e] p-6">
                        <span className="font-display text-2xl font-semibold text-white/85">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c12]/80 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between gap-7 p-6 sm:p-8">
                    <div className="space-y-3.5">
                      <p className="text-xs font-medium text-slate-400">{project.category}</p>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-6">
                      {/* Clean unboxed technology stack metadata */}
                      <div className="border-t border-white/[0.08] pt-4 text-xs text-slate-400 leading-relaxed">
                        {project.stack.map((tech, techIdx) => (
                          <span key={tech}>
                            <span className="text-slate-300">{tech}</span>
                            {techIdx < project.stack.length - 1 && (
                              <span aria-hidden="true" className="mx-2 text-slate-600">
                                &middot;
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      {/* Working Actions */}
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:border-[#00A3FF]/60 hover:bg-[#00A3FF]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Layers className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                          <span>Inspect Architecture</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handlePrimaryAction(project)}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{project.primaryActionLabel}</span>
                          <ArrowUpRight className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltGlassCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl glass-panel p-6 sm:p-8 space-y-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#00A3FF]">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="font-display text-sm font-semibold text-white">
                  Architecture Overview
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.architectureOverview}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A3FF] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                <span className="font-medium text-white mr-2">Core Stack:</span>
                {selectedProject.stack.join(' · ')}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[42px] rounded-xl border border-white/12 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
              <MagneticButton
                variant="primary"
                onClick={() => handlePrimaryAction(selectedProject)}
              >
                <span>{selectedProject.primaryActionLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
