import { useState } from 'react';
import { assets } from './assetsData.js';
import AssetTimeline from './components/AssetTimeline.jsx';
import { isWarrantyExpiringSoon } from './warranty.js';

export default function Assets() {
  const [active, setActive] = useState(false);
  const [selected, setSelected] = useState(null);
  const rows = active ? assets.filter((a) => isWarrantyExpiringSoon(a.warrantyEnd)) : assets;

  const toggle = () => setActive(!active);

  return (
    <main>
      <h1>Assets</h1>
      <label>
        <input type="checkbox" checked={active} onChange={toggle} /> Warranty expiring
      </label>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Warranty end</th></tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.id}><td><button type="button" onClick={() => setSelected(a)}>{a.name}</button></td><td>{a.type}</td><td>{a.warrantyEnd ?? ''}</td></tr>
          ))}
        </tbody>
      </table>
      {selected && (
        <dialog open aria-label={`${selected.name} details`}>
          <h2>{selected.name}</h2>
          <p>{selected.type}</p>
          <AssetTimeline assetId={selected.id} />
          <button type="button" onClick={() => setSelected(null)}>Close</button>
        </dialog>
      )}
    </main>
  );
}
