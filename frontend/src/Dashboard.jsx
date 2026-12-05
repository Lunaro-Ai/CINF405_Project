import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from './api';
import ThemeToggle from './ThemeToggle';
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
      <header className="dashboard-header">
        <h1 className="dashboard-title">Your Games</h1>
        <div className="dashboard-user-wrap">
          <span className="dashboard-user-name">{user.display_name}</span>
          <ThemeToggle />
          <button onClick={logout} className="btn btn-danger">Log out</button>
        </div>
      </header>

      <div className="dashboard-filter-row">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`btn ${filter === s ? 'btn-primary' : ''}`}
          >
            {s}
          </button>
        ))}
        <Link to="/entries/new" className="btn btn-secondary dashboard-add-link">
          + Add game
        </Link>
      </div>

      {error && <p className="fg-red dashboard-error">{error}</p>}

      {entries.length === 0 ? (
        <div className="dashboard-first-empty">
          <h2>Your journal is empty</h2>
          <p className="dashboard-first-empty-text">
            Log the first game you're playing, replaying, or want to pick up next.
          </p>
          <Link to="/entries/new" className="btn btn-primary">Add your first game</Link>
        </div>
      ) : (
        filtered.length === 0 && (
          <p className="dashboard-empty">// No games in this list yet.</p>
        )
      )}

      <div className="dashboard-grid">
        {filtered.map((entry) => (
          <Link
            key={entry.id}
            to={`/entries/${entry.id}`}
            className="dashboard-card"
          >
            <div className="dashboard-card-status">{entry.status}</div>
            <h2 className="dashboard-card-title">{entry.title}</h2>
            {entry.platform && <p className="dashboard-card-platform">{entry.platform}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
