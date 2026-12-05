import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from './api';
import './Dashboard.css';

const Dashboard = () => {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getEntries();
        setEntries(data);
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const statuses = ['All', 'Want to Play', 'Playing', 'Completed', 'Dropped'];
  const filtered = filter === 'All' ? entries : entries.filter((e) => e.status === filter);

  return (
    <div className="dashboard-page">
      <div className="cyber-banner-short bg-cyan fg-black dashboard-banner">
        GAME JOURNAL // DASHBOARD
      </div>

      <header className="dashboard-header">
        <h1 className="cyberpunk-font fg-green dashboard-title">
          <span className="c">&lt;</span>Game Journal<span className="c">/&gt;</span>
        </h1>
        <div className="dashboard-user-wrap">
          <span className="fg-cyan dashboard-user-name">{user.display_name}</span>
          <button onClick={logout} className="cyber-button-small bg-red fg-black">
            Log out
            <span className="glitchtext">logout()</span>
            <span className="tag">R99</span>
          </button>
        </div>
      </header>

      <div className="cyber-razor-top ac-cyan dashboard-divider"></div>

      <div className="dashboard-filter-row">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`cyber-button-small ${filter === s ? 'bg-green fg-black' : 'fg-green'}`}
          >
            {s}
          </button>
        ))}
        <Link to="/entries/new" className="cyber-button-small bg-cyan fg-black dashboard-add-link">
          + Add game
          <span className="glitchtext">new_entry()</span>
          <span className="tag">R00</span>
        </Link>
      </div>

      {error && <p className="fg-red cyber-glitch-4 dashboard-error">{error}</p>}

      {filtered.length === 0 && (
        <p className="cyberpunk-font dashboard-empty">
          <span className="c">//</span> No games in this list yet.
        </p>
      )}

      <div className="dashboard-grid">
        {filtered.map((entry) => (
          <Link
            key={entry.id}
            to={`/entries/${entry.id}`}
            className="cyber-tile ac-green dashboard-card"
          >
            <div className="fg-cyan dashboard-card-status">{entry.status}</div>
            <h2 className="cyberpunk-font fg-green dashboard-card-title">{entry.title}</h2>
            {entry.platform && <p className="cyber-att-2 dashboard-card-platform">{entry.platform}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
