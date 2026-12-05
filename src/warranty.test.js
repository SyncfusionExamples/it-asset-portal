import { isWarrantyExpiringSoon } from './warranty.js';

const ref = new Date(2024, 5, 15, 12, 0, 0);

describe('isWarrantyExpiringSoon', () => {
  it('excludes yesterday', () => expect(isWarrantyExpiringSoon('2024-06-14', ref)).toBe(false));
  it('includes today', () => expect(isWarrantyExpiringSoon('2024-06-15', ref)).toBe(true));
  it('includes day 30', () => expect(isWarrantyExpiringSoon('2024-07-15', ref)).toBe(true));
  it('excludes day 31', () => expect(isWarrantyExpiringSoon('2024-07-16', ref)).toBe(false));
  it('excludes null, empty and invalid', () => {
    expect(isWarrantyExpiringSoon(null, ref)).toBe(false);
    expect(isWarrantyExpiringSoon('', ref)).toBe(false);
    expect(isWarrantyExpiringSoon('nope', ref)).toBe(false);
  });
});
