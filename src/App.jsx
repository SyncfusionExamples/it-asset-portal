import { useState, useEffect } from 'react';
import Dashboard from './Dashboard.jsx';
import Assets from './Assets.jsx';

export default function App() {
  const [search, setSearch] = useState(window.location.search);
  useEffect(() => {
    const onPop = () => setSearch(window.location.search);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navigate = (url) => {
    window.history.pushState({}, '', url);
    setSearch(window.location.search);
  };
  const view = new URLSearchParams(search).get('view') === 'assets' ? 'assets' : 'dashboard';
  const filter = new URLSearchParams(search).get('filter');
  return (
    <div>
      <nav>
        <button onClick={() => navigate('/')}>Dashboard</button>
        <button onClick={() => navigate('/?view=assets')}>Assets</button>
      </nav>
      {view === 'assets'
        ? <Assets warrantyExpiring={filter === 'warranty_expiring'} navigate={navigate} />
        : <Dashboard navigate={navigate} />}
    </div>
  );
}
