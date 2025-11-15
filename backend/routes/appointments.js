const express = require('express');
const { createAppointment, updateStatus, getAppointments } = require('../controllers/appointmentController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth(), createAppointment);
router.patch('/:id/status', auth('admin'), updateStatus);
router.get('/', auth(), getAppointments);

module.exports = router;
