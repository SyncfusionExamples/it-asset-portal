const DAY = 24 * 60 * 60 * 1000;

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function isWarrantyExpiringSoon(warrantyEndDate, referenceDate = new Date()) {
  if (warrantyEndDate == null || warrantyEndDate === '') return false;
  let end;
  if (typeof warrantyEndDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(warrantyEndDate)) {
    const [y, m, d] = warrantyEndDate.split('-').map(Number);
    end = new Date(y, m - 1, d);
  } else {
    end = new Date(warrantyEndDate);
  }
  if (Number.isNaN(end.getTime())) return false;
  const today = startOfDay(referenceDate);
  const last = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30, 23, 59, 59, 999);
  return end >= today && end <= last;
}
