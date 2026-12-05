import { useSearchParams } from 'react-router-dom';
import { assets } from './assetsData.js';
import { isWarrantyExpiringSoon } from './warranty.js';

export default function Assets() {
  const [params, setParams] = useSearchParams();
  const active = params.get('filter') === 'warranty-expiring';
  const rows = active ? assets.filter((a) => isWarrantyExpiringSoon(a.warrantyEnd)) : assets;

  const toggle = () => setParams(active ? {} : { filter: 'warranty-expiring' });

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
            <tr key={a.id}><td>{a.name}</td><td>{a.type}</td><td>{a.warrantyEnd ?? ''}</td></tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
