import { useEffect, useState } from 'react';
import AssetHistory from './pages/AssetHistory';
import Assets from './Assets.jsx';
import Handover from './pages/Handover.jsx';
import QuickHandover from './pages/QuickHandover.jsx';

const hashes = { assets: '#/assets', handover: '#/handover', 'quick-handover': '#/quick-handover' };
const viewFromHash = () => Object.keys(hashes).find((v) => hashes[v] === window.location.hash) ?? 'history';

export default function App() {
  const [view, setView] = useState(viewFromHash);

  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (target) => (e) => {
    e.preventDefault();
    window.history.pushState({}, '', hashes[target] ?? '#/');
    setView(target);
  };

  return (
    <>
      <nav aria-label="Main">
        <a href="#/" onClick={go('history')} aria-current={view === 'history' ? 'page' : undefined}>Asset history</a>{' '}
        <a href="#/assets" onClick={go('assets')} aria-current={view === 'assets' ? 'page' : undefined}>Assets</a>{' '}
        <a href="#/handover" onClick={go('handover')} aria-current={view === 'handover' ? 'page' : undefined}>Handover</a>{' '}
        <a href="#/quick-handover" onClick={go('quick-handover')} aria-current={view === 'quick-handover' ? 'page' : undefined}>Quick handover</a>
      </nav>
      {view === 'assets' && <Assets />}
      {view === 'handover' && <Handover />}
      {view === 'quick-handover' && <QuickHandover />}
      {view !== 'assets' && view !== 'handover' && view !== 'quick-handover' && <AssetHistory />}
    </>
  );
}
