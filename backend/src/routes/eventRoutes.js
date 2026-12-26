const express = require('express');
const { listEvents } = require('../controllers/eventController');

const router = express.Router();
router.get('/', listEvents);

module.exports = router;
