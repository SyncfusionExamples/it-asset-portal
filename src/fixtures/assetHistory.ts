export interface AssetHistoryRow {
  id: number;
  assetTag: string;
  assetName: string;
  action: string;
  performedBy: string;
  location: string;
  status: string;
  date: Date;
  cost: number;
}

export const ASSET_HISTORY_ROW_COUNT = 100_000;

const NAMES = ['Dell Latitude 7440', 'MacBook Pro 14', 'ThinkPad X1 Carbon', 'HP EliteDisplay E243', 'Cisco Catalyst 9200', 'iPhone 15', 'Logitech MX Keys', 'Lenovo ThinkCentre M70'];
const ACTIONS = ['Assigned', 'Returned', 'Repaired', 'Updated', 'Retired', 'Purchased'];
const USERS = ['A. Smith', 'B. Jones', 'C. Patel', 'D. Garcia', 'E. Müller', 'F. Chen', 'G. Okafor', 'H. Rossi'];
const LOCATIONS = ['London', 'New York', 'Berlin', 'Tokyo', 'Sydney', 'Toronto'];
const STATUSES = ['In use', 'In stock', 'In repair', 'Retired'];
const START = Date.UTC(2020, 0, 1);

/** Deterministic generator so the fixture is identical on every run. */
export function generateAssetHistory(count: number = ASSET_HISTORY_ROW_COUNT): AssetHistoryRow[] {
  const rows: AssetHistoryRow[] = new Array(count);
  let seed = 12345;
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
  for (let i = 0; i < count; i++) {
    const r = next();
    rows[i] = {
      id: i + 1,
      assetTag: `AST-${String(r % 20000).padStart(5, '0')}`,
      assetName: NAMES[r % NAMES.length],
      action: ACTIONS[(r >> 3) % ACTIONS.length],
      performedBy: USERS[(r >> 5) % USERS.length],
      location: LOCATIONS[(r >> 7) % LOCATIONS.length],
      status: STATUSES[(r >> 9) % STATUSES.length],
      date: new Date(START + i * 15 * 60 * 1000),
      cost: ((r >> 11) % 250000) / 100,
    };
  }
  return rows;
}
