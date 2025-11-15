const pool = require('../db');

exports.createAppointment = async (req, res) => {
  const { record_type, appointment_date, appointment_time, notes } = req.body;
  const user_id = req.user.id;
  try {
    const [result] = await pool.query(
      'INSERT INTO appointments (user_id, record_type, appointment_date, appointment_time, notes) VALUES (?, ?, ?, ?, ?)',
      [user_id, record_type, appointment_date, appointment_time, notes]
    );
    req.io.to('admin').emit('new_appointment', { id: result.insertId, user_id, appointment_date });
    res.json({ id: result.insertId });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  try {
    await pool.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
    req.io.emit('appointment_updated', { id, status });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getAppointments = async (req, res) => {
  const uid = req.user.id;
  try {
    const [rows] = await pool.query('SELECT * FROM appointments WHERE user_id = ? ORDER BY created_at DESC', [uid]);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
