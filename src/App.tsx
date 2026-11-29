import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import UniverseCanvas from './components/three/UniverseCanvas';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/ui/CustomCursor';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import EducationSection from './components/sections/EducationSection';
import ContactSection from './components/sections/ContactSection';
import { computeScrollSectionProgress } from './utils/portfolioLogic';

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'education', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [contactSubject, setContactSubject] = useState<string>('');

  // Mutable refs shared with the 3D scene so scroll & cursor updates never trigger Canvas re-renders
  const scrollProgressRef = useRef<number>(0);
  const activeSectionRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const accentModeRef = useRef<'blue' | 'purple'>('blue');

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDiscussProject = useCallback(
    (projectTitle: string) => {
      setContactSubject(`Inquiry regarding ${projectTitle}`);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  const handleSkillAccentChange = useCallback((accent: 'blue' | 'purple') => {
    accentModeRef.current = accent;
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const sectionTops = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.offsetTop : 0;
      });
      const totalScrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const { activeIndex, progress } = computeScrollSectionProgress(
        window.scrollY,
        sectionTops,
        totalScrollable,
        window.innerHeight
      );

      scrollProgressRef.current = progress;
      activeSectionRef.current = activeIndex;

      const nextId = SECTION_IDS[activeIndex] ?? 'hero';
      setActiveSection((prev) => (prev === nextId ? prev : nextId));
      document.body.dataset.activeSection = nextId;
    };

    const handlePointerMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050608] text-slate-100">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#00A3FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050608]"
        >
          Skip to main content
        </a>

        {/* Lazy-loaded unified 3D WebGL Digital Universe */}
        <UniverseCanvas
          scrollProgressRef={scrollProgressRef}
          activeSectionRef={activeSectionRef}
          pointerRef={pointerRef}
          accentModeRef={accentModeRef}
        />

        {/* Desktop ambient precision cursor */}
        <CustomCursor />

        {/* Fixed 3-zone Top Bar Navigation */}
        <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

        {/* Storytelling 6-Section Portfolio Flow */}
        <main id="main-content" className="relative z-10">
          <HeroSection
            onExploreProjects={() => navigateToSection('projects')}
            onConnect={() => navigateToSection('contact')}
            onScrollDown={() => navigateToSection('about')}
          />

          <AboutSection />

          <SkillsSection onSkillAccentChange={handleSkillAccentChange} />

          <ProjectsSection
            onDiscussProject={handleDiscussProject}
            onInspect3DScene={() => navigateToSection('hero')}
          />

          <EducationSection />

          <ContactSection prefilledSubject={contactSubject} />
        </main>

        <Footer onNavigate={navigateToSection} />
      </div>
    </MotionConfig>
  );
}
