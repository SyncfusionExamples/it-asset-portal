import { describe, expect, it } from 'vitest';
import { isWarrantyExpiringSoon } from '../src/warranty.js';

const ref = new Date(2024, 5, 15, 12, 0, 0);

describe('warranty expiring filter predicate', () => {
  it('includes today and day 30', () => {
    expect(isWarrantyExpiringSoon('2024-06-15', ref)).toBe(true);
    expect(isWarrantyExpiringSoon('2024-07-15', ref)).toBe(true);
  });
  it('excludes expired, out-of-window and missing dates', () => {
    expect(isWarrantyExpiringSoon('2024-06-14', ref)).toBe(false);
    expect(isWarrantyExpiringSoon('2024-07-16', ref)).toBe(false);
    expect(isWarrantyExpiringSoon(null, ref)).toBe(false);
  });
});
