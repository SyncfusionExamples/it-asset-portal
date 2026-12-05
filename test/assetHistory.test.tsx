import { describe, expect, it } from 'vitest';
import { ASSET_HISTORY_ROW_COUNT, generateAssetHistory } from '../src/fixtures/assetHistory';
import { ASSET_HISTORY_COLUMNS } from '../src/pages/AssetHistory';

describe('asset history fixture', () => {
  const rows = generateAssetHistory();
  it('has 100,000 rows with unique sequential ids', () => {
    expect(rows).toHaveLength(ASSET_HISTORY_ROW_COUNT);
    expect(rows[0].id).toBe(1);
    expect(rows[99_999].id).toBe(100_000);
  });
  it('is deterministic', () => {
    expect(generateAssetHistory(50)).toEqual(rows.slice(0, 50));
  });
  it('has valid values', () => {
    expect(rows.every((r) => r.date instanceof Date && !isNaN(+r.date) && r.cost >= 0)).toBe(true);
  });
});

describe('asset history columns', () => {
  it('covers every field of a row', () => {
    const fields = ASSET_HISTORY_COLUMNS.map((c) => c.field).sort();
    expect(fields).toEqual(Object.keys(generateAssetHistory(1)[0]).sort());
  });
});
