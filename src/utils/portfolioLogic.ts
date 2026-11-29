import type { SkillCategory, SkillItem } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface CardTiltResult {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
}

export interface ScrollSectionState {
  activeIndex: number;
  progress: number;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Filter skills cleanly by category while preserving order.
 */
export function filterSkillsByCategory(
  skills: readonly SkillItem[],
  category: SkillCategory
): SkillItem[] {
  if (category === 'All') {
    return [...skills];
  }
  return skills.filter((skill) => skill.category === category);
}

/**
 * Validate contact form inputs without bypassing empty or malformed required fields.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 2) {
    errors.subject = 'Please add a short topic or subject.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Build an RFC-compliant mailto URI so visitors can also dispatch their message in their email client.
 */
export function buildMailtoHref(recipientEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(`[Portfolio] ${input.subject.trim()}`);
  const bodyLines = [
    `Hi Kartikey,`,
    '',
    input.message.trim(),
    '',
    `— ${input.name.trim()} (${input.email.trim()})`,
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

/**
 * Compute bounded 3D card tilt angles and normalized radial spotlight coordinates (0..100%).
 */
export function computeCardTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDeg = 8
): CardTiltResult {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 };
  }

  const clampedNormX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  const clampedNormY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

  const centeredX = (clampedNormX - 0.5) * 2; // -1..1
  const centeredY = (clampedNormY - 0.5) * 2; // -1..1

  return {
    rotateX: Number((-centeredY * maxTiltDeg).toFixed(2)),
    rotateY: Number((centeredX * maxTiltDeg).toFixed(2)),
    glowX: Number((clampedNormX * 100).toFixed(1)),
    glowY: Number((clampedNormY * 100).toFixed(1)),
  };
}

/**
 * Compute active section index and overall normalized scroll progress (0..1) for 3D choreography.
 */
export function computeScrollSectionProgress(
  scrollY: number,
  sectionTops: readonly number[],
  totalScrollableHeight: number,
  viewportHeight: number
): ScrollSectionState {
  const progress =
    totalScrollableHeight > 0
      ? Math.max(0, Math.min(1, scrollY / totalScrollableHeight))
      : 0;

  if (sectionTops.length === 0) {
    return { activeIndex: 0, progress };
  }

  const probeY = scrollY + viewportHeight * 0.35;
  let activeIndex = 0;
  for (let i = 0; i < sectionTops.length; i += 1) {
    if (probeY >= sectionTops[i]) {
      activeIndex = i;
    }
  }

  return { activeIndex, progress };
}
