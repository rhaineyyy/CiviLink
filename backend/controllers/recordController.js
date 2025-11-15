const pool = require('../db');

exports.createRecord = async (req, res) => {
  const { record_type, first_name, last_name, details } = req.body;
  try {
    const [r] = await pool.query(
      'INSERT INTO records (record_type, first_name, last_name, details, issued_by, issued_at) VALUES (?, ?, ?, ?, ?, ?)',
      [record_type, first_name, last_name, details, req.user.id, new Date()]
    );
    res.json({ id: r.insertId });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getRecords = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM records ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
