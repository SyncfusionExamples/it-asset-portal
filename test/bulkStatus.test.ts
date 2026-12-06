import { describe, expect, it } from 'vitest';
import { applyBulkStatus } from '../shared/bulkStatus.js';

const assets = [
  { id: 1, status: 'In use' },
  { id: 2, status: 'In stock' },
];

describe('applyBulkStatus', () => {
  it('updates only selected assets', () => {
    expect(applyBulkStatus(assets, [2], 'Retired')).toEqual([
      { id: 1, status: 'In use' },
      { id: 2, status: 'Retired' },
    ]);
  });

  it('does not mutate the input', () => {
    applyBulkStatus(assets, [1], 'Retired');
    expect(assets[0].status).toBe('In use');
  });

  it('handles empty selection and empty assets', () => {
    expect(applyBulkStatus(assets, [], 'Retired')).toEqual(assets);
    expect(applyBulkStatus([], [1], 'Retired')).toEqual([]);
  });

  it('rejects an invalid status', () => {
    expect(() => applyBulkStatus(assets, [1], 'Lost')).toThrow(RangeError);
  });

  it('rejects non-array arguments', () => {
    expect(() => applyBulkStatus(null, [1], 'Retired')).toThrow(TypeError);
    expect(() => applyBulkStatus(assets, null, 'Retired')).toThrow(TypeError);
  });
});
