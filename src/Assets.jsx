import { useEffect, useState } from 'react';

export default function Assets({ warrantyExpiring, navigate }) {
  const [assets, setAssets] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    setError(false);
    const q = warrantyExpiring ? '?filter=warranty_expiring' : '';
    fetch(`/api/assets${q}`).then((r) => r.json()).then(setAssets).catch(() => setError(true));
  }, [warrantyExpiring]);
  const toggle = () => navigate(warrantyExpiring ? '/?view=assets' : '/?view=assets&filter=warranty_expiring');
  return (
    <section>
      <h1>Assets</h1>
      <button aria-pressed={warrantyExpiring} onClick={toggle}>Warranty expiring</button>
      {error && <p role="alert">Could not load assets.</p>}
      <table>
        <thead><tr><th>Name</th><th>Type</th><th>Status</th><th>Warranty end</th></tr></thead>
        <tbody>
          {(assets || []).map((a) => (
            <tr key={a.id}><td>{a.name}</td><td>{a.type}</td><td>{a.status}</td><td>{a.warrantyEndDate || '—'}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
