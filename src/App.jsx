import { useEffect, useState } from 'react';
import AssetHistory from './pages/AssetHistory';
import Assets from './Assets.jsx';

const viewFromHash = () => (window.location.hash === '#/assets' ? 'assets' : 'history');

export default function App() {
  const [view, setView] = useState(viewFromHash);

  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (target) => (e) => {
    e.preventDefault();
    window.history.pushState({}, '', target === 'assets' ? '#/assets' : '#/');
    setView(target);
  };

  return (
    <>
      <nav aria-label="Main">
        <a href="#/" onClick={go('history')} aria-current={view === 'history' ? 'page' : undefined}>Asset history</a>{' '}
        <a href="#/assets" onClick={go('assets')} aria-current={view === 'assets' ? 'page' : undefined}>Assets</a>
      </nav>
      {view === 'assets' ? <Assets /> : <AssetHistory />}
    </>
  );
}
