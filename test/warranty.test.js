import { isWarrantyExpiring } from '../shared/warranty.js';

const today = '2025-03-01';
describe('isWarrantyExpiring', () => {
  it.each([
    ['today', '2025-03-01', true],
    ['today + 30', '2025-03-31', true],
    ['today + 31', '2025-04-01', false],
    ['yesterday', '2025-02-28', false],
    ['null', null, false],
    ['undefined', undefined, false],
  ])('%s', (_, date, expected) => {
    expect(isWarrantyExpiring(date, today)).toBe(expected);
  });
});
