import { Router } from 'express';
import pool from '../db/db.js';

const router = Router();

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.id, r.rating, r.text, r.date_written,
              g.title, g.platform, g.release_year,
              u.email AS author
       FROM reviews r
       JOIN game_entries e ON e.id = r.entry_id
       JOIN games g ON g.id = e.game_id
       JOIN users u ON u.id = r.user_id
       WHERE r.id = $1 AND r.shared = true`, 
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

export default router;
