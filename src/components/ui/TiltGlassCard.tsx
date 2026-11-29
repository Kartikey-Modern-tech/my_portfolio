import React, { useRef, useState } from 'react';
import { computeCardTilt } from '../../utils/portfolioLogic';
import { prefersReducedMotion } from '../../utils/webgl';

interface TiltGlassCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'blue' | 'purple';
  maxTilt?: number;
}

export default function TiltGlassCard({
  children,
  className = '',
  accent = 'blue',
  maxTilt = 6,
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setTilt(computeCardTilt(event.clientX, event.clientY, rect, maxTilt));
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const spotlightColor =
    accent === 'purple' ? 'rgba(139, 92, 246, 0.16)' : 'rgba(0, 163, 255, 0.16)';

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative h-full rounded-2xl glass-panel overflow-hidden transition-[border-color,transform] duration-200 ease-out ${
          hovered
            ? accent === 'purple'
              ? 'border-[#8B5CF6]/45'
              : 'border-[#00A3FF]/45'
            : ''
        } ${className}`}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dynamic cursor-tracked specular hover lighting */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(520px circle at ${tilt.glowX}% ${tilt.glowY}%, ${spotlightColor}, transparent 60%)`,
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
