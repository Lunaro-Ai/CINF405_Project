import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from './api';
import './EntryDetail.css';

const STATUSES = ['Want to Play', 'Playing', 'Completed', 'Dropped'];

const EntryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);
  const [error, setError] = useState('');

  const [noteText, setNoteText] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewShared, setReviewShared] = useState(false);
  const [challengeDesc, setChallengeDesc] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getEntry(id);
        setEntry(data);
        if (data.review) {
          setReviewRating(data.review.rating);
          setReviewText(data.review.text || '');
          setReviewShared(data.review.shared);
        }
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, [id]);

  const changeStatus = async (newStatus) => {
    try {
      const updated = await api.updateStatus(id, newStatus);
      setEntry({ ...entry, status: updated.status });
    } catch (err) {
      alert(err.message);
    }
  };

  const addNote = async (event) => {
    event.preventDefault();
    if (!noteText.trim()) return;
    try {
      const note = await api.addNote(id, noteText);
      setEntry({ ...entry, notes: [...entry.notes, note] });
      setNoteText('');
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteNote = async (noteId) => {
    if (!confirm('Delete this note?')) return;
    try {
      await api.deleteNote(id, noteId);
      setEntry({ ...entry, notes: entry.notes.filter((n) => n.id !== noteId) });
    } catch (err) {
      alert(err.message);
    }
  };

  const startEditNote = (note) => {
    setEditingNoteId(note.id);
    setEditingText(note.text);
  };

  const cancelEditNote = () => {
    setEditingNoteId(null);
    setEditingText('');
  };

  const saveEditNote = async (noteId) => {
    if (!editingText.trim()) return;
    try {
      const updated = await api.updateNote(id, noteId, editingText);
      setEntry({
        ...entry,
        notes: entry.notes.map((n) => (n.id === noteId ? updated : n)),
      });
      setEditingNoteId(null);
      setEditingText('');
    } catch (err) {
      alert(err.message);
    }
  };

  const saveReview = async (event) => {
    event.preventDefault();
    try {
      const review = await api.saveReview(id, { rating: reviewRating, text: reviewText, shared: reviewShared });
      setEntry({ ...entry, review });
    } catch (err) {
      alert(err.message);
    }
  };

  const addChallenge = async (event) => {
    event.preventDefault();
    if (!challengeDesc.trim()) return;
    try {
      const challenge = await api.addChallenge(id, challengeDesc);
      setEntry({ ...entry, challenges: [...entry.challenges, challenge] });
      setChallengeDesc('');
    } catch (err) {
      alert(err.message);
    }
  };

  const toggleChallenge = async (challengeId) => {
    try {
      const updated = await api.toggleChallenge(id, challengeId);
      setEntry({
        ...entry,
        challenges: entry.challenges.map((c) => (c.id === challengeId ? { ...c, done: updated.done } : c)),
      });
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteChallenge = async (challengeId) => {
    if (!confirm('Delete this challenge?')) return;
    try {
      await api.deleteChallenge(id, challengeId);
      setEntry({ ...entry, challenges: entry.challenges.filter((c) => c.id !== challengeId) });
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteEntry = async () => {
    if (!confirm('Remove this game from your journal?')) return;
    try {
      await api.deleteEntry(id);
      navigate('/dashboard');
    } catch (err) {
      alert(err.message);
    }
  };

  if (error) return <p className="entry-page fg-red">{error}</p>;
  if (!entry) return <p className="entry-page entry-loading">Loading...</p>;

  return (
    <div className="entry-page">
      <Link to="/dashboard" className="entry-back">← Back</Link>

      <div className="entry-head">
        <div>
          <h1 className="entry-title">{entry.title}</h1>
          {(entry.platform || entry.release_year) && (
            <p className="entry-subtitle">
              {[entry.platform, entry.release_year].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
        <button onClick={deleteEntry} className="btn btn-danger">Remove</button>
      </div>

      <section className="entry-section">
        <h2 className="entry-section-head">Status</h2>
        <div className="entry-status-row">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => changeStatus(s)}
              className={`btn ${entry.status === s ? 'btn-primary' : ''}`}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      <section className="entry-section">
        <h2 className="entry-section-head">Notes</h2>
        <form onSubmit={addNote} className="entry-form">
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write a note..."
            maxLength={5000}
            rows={3}
            className="entry-textarea"
          />
          <button type="submit" className="btn btn-primary">Add note</button>
        </form>
        {entry.notes.length === 0 && <p className="entry-empty">// No notes yet.</p>}
        {entry.notes.map((note) => (
          <div key={note.id} className="entry-note">
            {editingNoteId === note.id ? (
              <>
                <textarea
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  maxLength={5000}
                  rows={3}
                  className="entry-textarea"
                />
                <div className="entry-note-meta">
                  <span className="entry-note-date">{new Date(note.date_written).toLocaleDateString()}</span>
                  <div className="entry-note-actions">
                    <button onClick={() => saveEditNote(note.id)} className="entry-icon-btn entry-icon-btn-save">Save</button>
                    <button onClick={cancelEditNote} className="entry-icon-btn">Cancel</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="entry-note-text">{note.text}</p>
                <div className="entry-note-meta">
                  <span className="entry-note-date">{new Date(note.date_written).toLocaleDateString()}</span>
                  <div className="entry-note-actions">
                    <button onClick={() => startEditNote(note)} className="entry-icon-btn">Edit</button>
                    <button onClick={() => deleteNote(note.id)} className="entry-icon-btn">Delete</button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </section>

      <section className="entry-section">
        <h2 className="entry-section-head">Challenges</h2>
        <form onSubmit={addChallenge} className="entry-challenge-form">
          <input
            type="text"
            value={challengeDesc}
            onChange={(e) => setChallengeDesc(e.target.value)}
            placeholder="e.g. Finish with no deaths"
            className="entry-challenge-input"
          />
          <button type="submit" className="btn btn-primary">Add</button>
        </form>
        {entry.challenges.length === 0 && <p className="entry-empty">// No challenges yet.</p>}
        {entry.challenges.map((c) => (
          <div key={c.id} className="entry-challenge">
            <button
              onClick={() => toggleChallenge(c.id)}
              className={`entry-challenge-check ${c.done ? 'done' : ''}`}
            >
              {c.done ? '✓' : ''}
            </button>
            <span className={`entry-challenge-text ${c.done ? 'done' : ''}`}>{c.description}</span>
            <button onClick={() => deleteChallenge(c.id)} className="entry-icon-btn">×</button>
          </div>
        ))}
      </section>

      <section className="entry-section">
        <h2 className="entry-section-head">Review</h2>
        {entry.status !== 'Completed' ? (
          <p className="entry-empty">// Mark the game Completed to write a review.</p>
        ) : (
          <form onSubmit={saveReview}>
            <label className="entry-review-label">Rating</label>
            <div className="entry-rating-row">
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setReviewRating(r)}
                  className={`btn ${reviewRating === r ? 'btn-primary' : ''}`}
                >
                  {r}★
                </button>
              ))}
            </div>

            <label className="entry-review-label">Review text</label>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={4}
              className="entry-textarea"
            />

            <label className="entry-review-public">
              <input type="checkbox" checked={reviewShared} onChange={(e) => setReviewShared(e.target.checked)} />
              Make public
            </label>

            <div className="entry-review-actions">
              <button type="submit" className="btn btn-primary">Save review</button>
              {entry.review && entry.review.shared && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    const url = `${window.location.origin}/reviews/${entry.review.id}`;
                    navigator.clipboard.writeText(url);
                    alert('Share link copied:\n' + url);
                  }}
                >
                  Copy share link
                </button>
              )}
            </div>
          </form>
        )}
      </section>
    </div>
  );
};

export default EntryDetail;
