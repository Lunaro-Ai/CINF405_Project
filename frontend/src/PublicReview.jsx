import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from './api';
import './PublicReview.css';

const PublicReview = () => {
  const { id } = useParams();
  const [review, setReview] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getPublicReview(id);
        setReview(data);
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, [id]);

  if (error) {
    return (
      <main className="public-review-error">
        <h1 className="cyberpunk-font fg-red cyber-glitch-4">Review not available</h1>
        <p className="cyber-glitch-4 public-review-error-msg">{error}</p>
        <Link to="/dashboard" className="cyber-button-small bg-green fg-black public-review-back-link">
          Back to Journal
          <span className="glitchtext">go_home()</span>
          <span className="tag">R01</span>
        </Link>
      </main>
    );
  }

  if (!review) {
    return <p className="public-review-loading cyber-glitch-3">Loading...</p>;
  }

  return (
    <main className="public-review-page">
      <div className="cyber-banner-short bg-cyan fg-black public-review-banner">
        GAME JOURNAL // PUBLIC REVIEW
      </div>

      <header className="public-review-header">
        <h1 className="cyberpunk-font fg-green cyber-glitch-4 public-review-title">
          <span className="c">&lt;</span>{review.title}<span className="c">/&gt;</span>
        </h1>
        {(review.platform || review.release_year) && (
          <p className="cyber-att-2 fg-cyan public-review-meta">
            {[review.platform, review.release_year].filter(Boolean).join(' · ')}
          </p>
        )}
      </header>

      <div className="cyber-razor-top ac-cyan"></div>
      <div className="cyber-tile ac-green public-review-tile">
        <h3 className="cyber-h fg-cyan public-review-section-head">Rating</h3>
        <div className="public-review-stars">
          {[1, 2, 3, 4, 5].map((r) => (
            <span key={r} className={`public-review-star ${r <= review.rating ? 'filled' : ''}`}>★</span>
          ))}
        </div>

        <h3 className="cyber-h fg-cyan public-review-section-head">Review</h3>
        <p className="public-review-text">
          {review.text || <em className="entry-empty">No written review.</em>}
        </p>

        <hr className="public-review-divider" />

        <p className="cyberpunk-font public-review-byline">
          <span className="c">author:</span> <span className="p">{review.author}</span>
          {' '}<span className="c">date:</span> <span className="p">{new Date(review.date_written).toLocaleDateString()}</span>
        </p>
      </div>
      <div className="cyber-razor-bottom ac-cyan"></div>

      <div className="public-review-back-wrap">
        <Link to="/dashboard" className="cyber-button-small bg-green fg-black public-review-back-link">
          Back to Journal
          <span className="glitchtext">go_home()</span>
          <span className="tag">R01</span>
        </Link>
      </div>
    </main>
  );
};

export default PublicReview;
