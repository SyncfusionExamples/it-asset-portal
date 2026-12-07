import { useNavigate } from 'react-router-dom';
import { assets } from './assetsData.js';
import { isWarrantyExpiringSoon } from './warranty.js';

interface TileProps {
  label: string;
  value: number;
  onSelect?: () => void;
}

function Tile({ label, value, onSelect }: TileProps) {
  const content = (
    <>
      <div>{label}</div>
      <strong>{value}</strong>
    </>
  );
  return onSelect ? (
    <button type="button" className="tile" onClick={onSelect}>{content}</button>
  ) : (
    <div className="tile">{content}</div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const expiring = assets.filter((a) => isWarrantyExpiringSoon(a.warrantyEnd)).length;
  return (
    <main>
      <h1>Dashboard</h1>
      <Tile label="Total assets" value={assets.length} />
      <Tile
        label="Warranty expiring"
        value={expiring}
        onSelect={() => navigate('/assets?filter=warranty-expiring')}
      />
    </main>
  );
}
