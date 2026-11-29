import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { detectSoftwareWebGL, detectWebGLSupport, prefersReducedMotion } from '../../utils/webgl';

const LazyUniverseScene = lazy(() => import('./UniverseScene'));

interface UniverseCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeSectionRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  accentModeRef: React.MutableRefObject<'blue' | 'purple'>;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticUniverseFallback() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050608]"
      aria-hidden="true"
    >
      <div
        className="absolute -top-32 right-0 w-[680px] h-[680px] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(0,163,255,0.45) 0%, rgba(139,92,246,0.18) 45%, rgba(5,6,8,0) 72%)',
        }}
      />
      <div className="absolute inset-0 architectural-grid opacity-60" />
    </div>
  );
}

export default function UniverseCanvas({
  scrollProgressRef,
  activeSectionRef,
  pointerRef,
  accentModeRef,
}: UniverseCanvasProps) {
  const [canRender3D, setCanRender3D] = useState(false);
  const [isSoftwareGl, setIsSoftwareGl] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const supported = detectWebGLSupport();
    const software = detectSoftwareWebGL();
    const reduced = prefersReducedMotion();
    setCanRender3D(supported);
    setIsSoftwareGl(software);
    setReducedMotion(reduced);

    if (!supported) {
      document.body.dataset.webglState = 'fallback';
    }
  }, []);

  if (!canRender3D) {
    return <StaticUniverseFallback />;
  }

  return (
    <div
      data-testid="universe-canvas-wrapper"
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <CanvasErrorBoundary fallback={<StaticUniverseFallback />}>
        <Suspense fallback={<StaticUniverseFallback />}>
          <LazyUniverseScene
            isSoftwareGl={isSoftwareGl}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
            activeSectionRef={activeSectionRef}
            pointerRef={pointerRef}
            accentModeRef={accentModeRef}
            onReady={() => {
              document.body.dataset.webglState = 'ready';
            }}
          />
        </Suspense>
      </CanvasErrorBoundary>
      {/* Subtle architectural vignette ensuring high text contrast over 3D depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(5,6,8,0.08) 0%, rgba(5,6,8,0.58) 70%, rgba(5,6,8,0.88) 100%)',
        }}
      />
    </div>
  );
}
