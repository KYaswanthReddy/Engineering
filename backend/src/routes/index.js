const express = require('express');
const { getHealth } = require('../controllers/healthController');
const overviewRoutes = require('./overviewRoutes');
const platformRoutes = require('./platformRoutes');
const eventRoutes = require('./eventRoutes');
const consoleRoutes = require('./consoleRoutes');

const router = express.Router();

router.get('/health', getHealth);
router.use('/overview', overviewRoutes);
router.use('/platforms', platformRoutes);
router.use('/events', eventRoutes);
router.use('/console', consoleRoutes);

module.exports = router;
