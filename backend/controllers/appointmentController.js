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
    
    // Get appointment details for notification
    const [appointments] = await pool.query('SELECT * FROM appointments WHERE id = ?', [id]);
    const appointment = appointments[0];
    
    // Notify the specific user about status update
    req.io.to(`user_${appointment.user_id}`).emit('appointment_status_updated', { 
      id, 
      status,
      appointment_date: appointment.appointment_date,
      record_type: appointment.record_type
    });
    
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

// NEW: Get all appointments for admin
exports.getAllAppointments = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT a.*, u.name as user_name, u.email as user_email 
      FROM appointments a 
      JOIN users u ON a.user_id = u.id 
      ORDER BY a.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
};