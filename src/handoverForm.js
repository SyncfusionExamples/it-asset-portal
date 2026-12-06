export const emptyForm = { asset: '', from: '', to: '', date: '', notes: '' };

export function validate(form, assetNames) {
  const errors = {};
  if (!form.asset.trim()) errors.asset = 'Asset is required';
  if (!form.from.trim()) errors.from = 'From is required';
  if (form.asset.trim() && assetNames && !assetNames.includes(form.asset.trim())) {
    errors.asset = `Asset '${form.asset.trim()}' is not recognised`;
  }
  if (!form.to.trim()) errors.to = 'To is required';
  if (!form.date) errors.date = 'Date is required';
  if (form.from.trim() && form.from.trim().toLowerCase() === form.to.trim().toLowerCase()) errors.to = 'To must differ from From';
  return errors;
}
