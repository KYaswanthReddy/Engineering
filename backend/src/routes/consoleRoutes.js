const express = require('express');
const { executeRequest } = require('../controllers/consoleController');

const router = express.Router();
router.post('/execute', executeRequest);

module.exports = router;
