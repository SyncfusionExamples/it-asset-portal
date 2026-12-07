import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });

describe('no hardcoded token in src/', () => {
  it('has no token literal', () => {
    const pattern = /FAKE-DEMO-TOKEN-\d+|(token|secret|api[_-]?key)\w*\s*[:=]\s*['"][A-Za-z0-9_-]{12,}['"]/i;
    const hits = files('src').filter((f) => pattern.test(readFileSync(f, 'utf8')));
    expect(hits).toEqual([]);
  });
});
