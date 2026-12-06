const ASSET_STATUSES = ['In use', 'In stock', 'In repair', 'Retired'];

// Sets one status on every selected asset and returns the updated list.
export function applyBulkStatus(assets, selectedIds, status) {
  if (!Array.isArray(assets)) {
    throw new TypeError('assets must be an array');
  }
  if (!Array.isArray(selectedIds)) {
    throw new TypeError('selectedIds must be an array');
  }
  if (!ASSET_STATUSES.includes(status)) {
    throw new RangeError(`Invalid status: ${status}`);
  }
  const selectedIdSet = new Set(selectedIds);
  return assets.map((asset) =>
    selectedIdSet.has(asset.id) ? { ...asset, status } : asset
  );
}
