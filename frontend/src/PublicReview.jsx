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
      <main className="public-review-page">
        <h1 className="public-review-title fg-red">Review not available</h1>
        <p className="public-review-error-msg">{error}</p>
        <Link to="/dashboard" className="btn btn-primary">Back to Journal</Link>
      </main>
    );
  }

  if (!review) {
    return <p className="public-review-loading">Loading...</p>;
  }

  return (
    <main className="public-review-page">
      <header className="public-review-header">
        <h1 className="public-review-title">{review.title}</h1>
        {(review.platform || review.release_year) && (
          <p className="public-review-meta">
            {[review.platform, review.release_year].filter(Boolean).join(' · ')}
          </p>
        )}
      </header>

      <div className="public-review-tile">
        <h3 className="public-review-section-head">Rating</h3>
        <div className="public-review-stars">
          {[1, 2, 3, 4, 5].map((r) => (
            <span key={r} className={`public-review-star ${r <= review.rating ? 'filled' : ''}`}>★</span>
          ))}
        </div>

        <h3 className="public-review-section-head">Review</h3>
        <p className="public-review-text">
          {review.text || <em className="public-review-empty">No written review.</em>}
        </p>

        <hr className="public-review-divider" />

        <p className="public-review-byline">
          <span className="public-review-byline-label">author:</span> {review.author}
          {' · '}
          <span className="public-review-byline-label">date:</span> {new Date(review.date_written).toLocaleDateString()}
        </p>
      </div>

      <div className="public-review-back-wrap">
        <Link to="/dashboard" className="btn btn-secondary">Back to Journal</Link>
      </div>
    </main>
  );
};

export default PublicReview;
