export const WARRANTY_WINDOW_DAYS = 30;
const DAY = 86400000;

// Dates are 'YYYY-MM-DD' strings compared as UTC calendar days.
const toDay = (date) => Math.floor(Date.parse(`${date}T00:00:00Z`) / DAY);

export function isWarrantyExpiring(warrantyEndDate, today = new Date().toISOString().slice(0, 10)) {
  if (!warrantyEndDate) return false;
  const diff = toDay(warrantyEndDate) - toDay(today);
  return diff >= 0 && diff <= WARRANTY_WINDOW_DAYS;
}
