import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const atLeast = (v: string, min: string) => {
  const a = v.split('.').map(Number);
  const b = min.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return true;
};
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));

describe('lodash advisories (GHSA-35jh-r3h4-6jhm and others, fixed in 4.18.0)', () => {
  it('package.json does not pin a vulnerable lodash', () => {
    const range = read('package.json').dependencies.lodash.replace(/^[\^~]/, '');
    expect(atLeast(range, '4.18.0')).toBe(true);
  });
  it('lock file resolves lodash to a fixed version', () => {
    const v = read('package-lock.json').packages['node_modules/lodash'].version;
    expect(atLeast(v, '4.18.0')).toBe(true);
  });
});
