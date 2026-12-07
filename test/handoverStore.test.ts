import { describe, it, expect, beforeEach } from 'vitest';
import * as store from '../src/handoverStore';

const { handovers, addHandover } = store;

const make = (asset: string) => ({ asset, from: 'a', to: 'b', date: '2025-01-01', notes: '' });

describe('handoverStore (characterization)', () => {
  beforeEach(() => {
    handovers.length = 0;
  });

  it('starts empty', () => {
    expect(Array.isArray(handovers)).toBe(true);
    expect(handovers).toHaveLength(0);
  });

  it('appends and returns the same object', () => {
    const h = make('A1');
    expect(addHandover(h)).toBe(h);
    expect(handovers).toHaveLength(1);
    expect(handovers[0]).toBe(h);
  });

  it('keeps insertion order, including duplicates', () => {
    const a = make('A1');
    const b = make('A2');
    addHandover(a);
    addHandover(b);
    addHandover(a);
    expect(handovers).toEqual([a, b, a]);
  });

  it('exposes one shared array reference', () => {
    expect(store.handovers).toBe(handovers);
    addHandover(make('A1'));
    expect(store.handovers).toBe(handovers);
  });

  it('does not validate, copy or modify its input', () => {
    const odd = { weird: true } as any;
    const snapshot = JSON.stringify(odd);
    expect(addHandover(odd)).toBe(odd);
    expect(JSON.stringify(odd)).toBe(snapshot);
    expect(handovers[0]).toBe(odd);
  });
});
