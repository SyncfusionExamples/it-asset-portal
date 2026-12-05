import { Link, Route, Routes } from 'react-router-dom';
import Dashboard from './Dashboard.jsx';
import Assets from './Assets.jsx';

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Dashboard</Link> <Link to="/assets">Assets</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assets" element={<Assets />} />
      </Routes>
    </>
  );
}
