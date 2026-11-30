import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_SVG_BYTES,
  sanitizeColor,
  sanitizeIdentifier,
  sanitizeFileStem,
  buildCustomIconNames,
  sanitizeSvgInnerMarkup,
  normalizeSvg,
} from './normalizer.ts';

test('sanitizeColor allows currentColor and hex only', () => {
  assert.equal(sanitizeColor('currentColor'), 'currentColor');
  assert.equal(sanitizeColor(' #0f0 '), '#0f0');
  assert.equal(sanitizeColor('#121212'), '#121212');
  assert.equal(sanitizeColor('#12121280'), '#12121280');
  assert.equal(sanitizeColor('red; background:url(x)'), 'currentColor');
  assert.equal(sanitizeColor(null), 'currentColor');
});

test('sanitizeIdentifier strips unsafe chars and fixes numeric prefix', () => {
  assert.equal(sanitizeIdentifier('ArrowRight'), 'ArrowRight');
  assert.equal(sanitizeIdentifier('123Badge'), 'Icon123Badge');
  assert.equal(sanitizeIdentifier('Bad; alert(1) />'), 'Badalert1');
  assert.equal(sanitizeIdentifier('!!!'), 'Icon');
});

test('sanitizeFileStem strips path separators and leading/trailing dashes', () => {
  assert.equal(sanitizeFileStem('../../etc/passwd'), 'etc-passwd');
  assert.equal(sanitizeFileStem('icon-star_01'), 'icon-star_01');
  assert.equal(sanitizeFileStem('///'), 'icon');
});

test('buildCustomIconNames generates valid PascalCase Icon name', () => {
  assert.deepEqual(buildCustomIconNames('my-custom brand!'), {
    name: 'MyCustomBrand',
    componentName: 'MyCustomBrandIcon',
  });
  assert.deepEqual(buildCustomIconNames('42-badge'), {
    name: 'Custom42Badge',
    componentName: 'Custom42BadgeIcon',
  });
});

test('sanitizeSvgInnerMarkup returns empty safely without DOMParser', () => {
  assert.equal(sanitizeSvgInnerMarkup(''), '');
  assert.equal(sanitizeSvgInnerMarkup('<path d="M0 0"/><script>alert(1)</script>'), '');
});

test('normalizeSvg rejects empty or oversized input', () => {
  assert.equal(normalizeSvg('   ').success, false);
  const oversized = `<svg>${'a'.repeat(MAX_SVG_BYTES)}</svg>`;
  const res = normalizeSvg(oversized);
  assert.equal(res.success, false);
  assert.match(res.error ?? '', /50KB/);
});
