import { useEffect, useState } from 'react';

export default function Dashboard({ navigate }) {
  const [kpis, setKpis] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch('/api/dashboard/kpis').then((r) => r.json()).then(setKpis).catch(() => setError(true));
  }, []);
  if (error) return <p role="alert">Could not load dashboard.</p>;
  if (!kpis) return <p>Loading…</p>;
  return (
    <section>
      <h1>Dashboard</h1>
      <div className="tiles">
        <div className="tile"><h2>Total assets</h2><p>{kpis.totalAssets}</p></div>
        <div className="tile"><h2>Active assets</h2><p>{kpis.activeAssets}</p></div>
        <button className="tile" onClick={() => navigate('/?view=assets&filter=warranty_expiring')}>
          <h2>Warranty expiring</h2><p data-testid="warranty-count">{kpis.warrantyExpiring}</p>
        </button>
      </div>
    </section>
  );
}
