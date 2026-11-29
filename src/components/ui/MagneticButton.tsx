import React, { useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/webgl';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost';
  ariaLabel?: string;
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  variant = 'primary',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-8, Math.min(8, relX * 0.18)),
      y: Math.max(-6, Math.min(6, relY * 0.18)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 rounded-xl font-medium text-sm tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-[#00A3FF] text-[#050608] font-semibold px-6 py-3.5 hover:bg-[#33b6ff] shadow-[0_0_28px_-6px_rgba(0,163,255,0.65)]',
    secondary:
      'bg-[#0e131e]/90 text-slate-100 border border-white/14 px-6 py-3.5 hover:border-[#00A3FF]/60 hover:bg-[#131a29]',
    ghost:
      'text-slate-300 hover:text-white px-4 py-2.5 border border-transparent hover:border-white/10',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={onClick}
          className={combinedClassName}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onClick={onClick}
          disabled={disabled}
          className={combinedClassName}
        >
          {children}
        </button>
      )}
    </div>
  );
}
