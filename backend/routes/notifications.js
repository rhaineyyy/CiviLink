const express = require('express');
const auth = require('../middleware/auth');
const pool = require('../db');
const router = express.Router();

router.get('/', auth(), async (req, res) => {
  const uid = req.user.id;
  const [rows] = await pool.query('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC', [uid]);
  res.json(rows);
});

router.post('/create', auth('admin'), async (req, res) => {
  const { user_id, title, message } = req.body;
  await pool.query('INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)', [user_id, title, message]);
  res.json({ success: true });
});

module.exports = router;
