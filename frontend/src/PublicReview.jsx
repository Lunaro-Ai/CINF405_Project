import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from './api';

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
      <main style={{ padding: '40px', textAlign: 'center' }}>
        <h1 className="cyberpunk-font fg-red">Review not available</h1>
        <p style={{ color: '#888' }}>{error}</p>
      </main>
    );
  }

  if (!review) {
    return <p style={{ padding: '40px', textAlign: 'center', color: '#666' }}>Loading...</p>;
  }

  return (
    <main style={{ padding: '40px 20px', maxWidth: '720px', margin: '0 auto' }}>
      <header style={{ marginBottom: '32px' }}>
        <p className="fg-cyan" style={{ letterSpacing: '0.2em', fontSize: '0.8rem', margin: 0 }}>
          GAME JOURNAL // PUBLIC REVIEW
        </p>
        <h1 className="cyberpunk-font fg-green" style={{ margin: '8px 0 0' }}>
          {review.title}
        </h1>
        {(review.platform || review.release_year) && (
          <p style={{ color: '#888', margin: '4px 0 0' }}>
            {[review.platform, review.release_year].filter(Boolean).join(' · ')}
          </p>
        )}
      </header>

      <div className="cyber-tile ac-green" style={{ padding: '24px' }}>
        <div style={{ marginBottom: '16px' }}>
          {[1, 2, 3, 4, 5].map((r) => (
            <span
              key={r}
              style={{ color: r <= review.rating ? '#446d44' : '#222', fontSize: '1.6rem', marginRight: '4px' }}
            >
              ★
            </span>
          ))}
        </div>
        <p style={{ whiteSpace: 'pre-wrap', margin: 0, color: '#d6ffd6', lineHeight: 1.6 }}>
          {review.text || <em style={{ color: '#666' }}>No written review.</em>}
        </p>
        <hr style={{ border: 'none', borderTop: '1px solid #222', margin: '20px 0 12px' }} />
        <p style={{ color: '#666', fontSize: '0.8rem', margin: 0 }}>
          Reviewed by {review.author} · {new Date(review.date_written).toLocaleDateString()}
        </p>
      </div>
    </main>
  );
};

export default PublicReview;
