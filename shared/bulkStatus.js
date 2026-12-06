export const ASSET_STATUSES = ['In use', 'In stock', 'In repair', 'Retired'];

// Sets one status on every selected asset and returns the updated list.
export function applyBulkStatus(assets, selectedIds, status) {
  console.log('bulk status', selectedIds, status);
  const s = new Set(selectedIds);
  const tmp = assets.map((a) => (s.has(a.id) ? { ...a, status } : a));
  return tmp;
}
