import test from 'node:test';
import assert from 'node:assert/strict';
import { SKILLS } from '../data/portfolioData';
import {
  buildMailtoHref,
  computeCardTilt,
  computeScrollSectionProgress,
  filterSkillsByCategory,
  validateContactForm,
} from './portfolioLogic';

test('filterSkillsByCategory returns all skills for All and filtered subset per category', () => {
  const all = filterSkillsByCategory(SKILLS, 'All');
  assert.equal(all.length, SKILLS.length);

  const frontend = filterSkillsByCategory(SKILLS, 'Frontend');
  assert.ok(frontend.length > 0);
  assert.ok(frontend.every((item) => item.category === 'Frontend'));

  const motion = filterSkillsByCategory(SKILLS, '3D & Motion');
  assert.ok(motion.some((item) => item.id === 'threejs'));
  assert.ok(motion.every((item) => item.category === '3D & Motion'));
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const invalidEmailResult = validateContactForm({
    name: 'Alex Rivera',
    email: 'not-an-email',
    subject: 'MNGO AI',
    message: 'Would love to connect about your work.',
  });
  assert.equal(invalidEmailResult.isValid, false);
  assert.ok(invalidEmailResult.errors.email);
  assert.equal(invalidEmailResult.errors.name, undefined);

  const validResult = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@example.com',
    subject: 'Engineering Role',
    message: 'Hi Kartikey, impressed by your 3D portfolio and MNGO AI architecture.',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoHref produces encoded mailto link targeting Kartikey email', () => {
  const href = buildMailtoHref('dixitkartikey172@gmail.com', {
    name: 'Maya Lin',
    email: 'maya@studio.dev',
    subject: 'MNGO AI Architecture',
    message: 'Interested in collaborating on an interactive product.',
  });

  assert.ok(href.startsWith('mailto:dixitkartikey172@gmail.com?subject='));
  assert.ok(href.includes('MNGO%20AI%20Architecture'));
  assert.ok(href.includes('Maya%20Lin'));
});

test('computeCardTilt maps pointer coordinates to bounded tilt angles and glow positions', () => {
  const rect = { left: 100, top: 200, width: 400, height: 200 };

  const center = computeCardTilt(300, 300, rect, 10);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  const topLeft = computeCardTilt(100, 200, rect, 10);
  assert.equal(topLeft.rotateX, 10);
  assert.equal(topLeft.rotateY, -10);
  assert.equal(topLeft.glowX, 0);
  assert.equal(topLeft.glowY, 0);

  const outOfBounds = computeCardTilt(900, 900, rect, 8);
  assert.equal(outOfBounds.rotateX, -8);
  assert.equal(outOfBounds.rotateY, 8);
  assert.equal(outOfBounds.glowX, 100);
  assert.equal(outOfBounds.glowY, 100);
});

test('computeScrollSectionProgress resolves active section index and clamped progress', () => {
  const sectionTops = [0, 900, 1800, 2700, 3600, 4500];

  const hero = computeScrollSectionProgress(0, sectionTops, 4500, 900);
  assert.equal(hero.activeIndex, 0);
  assert.equal(hero.progress, 0);

  const projects = computeScrollSectionProgress(2600, sectionTops, 4500, 900);
  assert.equal(projects.activeIndex, 3);
  assert.ok(projects.progress > 0.5 && projects.progress < 0.65);

  const bottom = computeScrollSectionProgress(5000, sectionTops, 4500, 900);
  assert.equal(bottom.activeIndex, 5);
  assert.equal(bottom.progress, 1);
});
