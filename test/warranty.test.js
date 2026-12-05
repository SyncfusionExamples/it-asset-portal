import { WARRANTY_WINDOW_DAYS, isWarrantyExpiring } from '../shared/warranty.js';

const today = '2025-03-01';
describe('isWarrantyExpiring', () => {
  it.each([
    ['today', '2025-03-01', true],
    [`boundary day (today + ${WARRANTY_WINDOW_DAYS})`, '2025-03-31', true],
    [`day after boundary (today + ${WARRANTY_WINDOW_DAYS + 1})`, '2025-04-01', false],
    ['yesterday', '2025-02-28', false],
    ['null', null, false],
    ['undefined', undefined, false],
  ])('%s', (_, date, expected) => {
    expect(isWarrantyExpiring(date, today)).toBe(expected);
  });
});
