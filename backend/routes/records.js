const express = require('express');
const { createRecord, getRecords } = require('../controllers/recordController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth('admin'), createRecord);
router.get('/', auth(), getRecords);

module.exports = router;
