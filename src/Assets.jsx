import { useEffect, useState } from 'react';

export default function Assets() {
  const [assets, setAssets] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    setError(false);
    fetch('/api/assets').then((r) => r.json()).then(setAssets).catch(() => setError(true));
  }, []);
  return (
    <section>
      <h1>Assets</h1>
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
