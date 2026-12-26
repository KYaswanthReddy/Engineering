const express = require('express');
const {
  listPlatforms,
  getPlatform,
  createPlatform,
  togglePlatform,
  updatePlatform,
  rotateKey,
  pingPlatform,
  deletePlatform
} = require('../controllers/platformController');

const router = express.Router();

router.get('/', listPlatforms);
router.post('/', createPlatform);
router.get('/:id', getPlatform);
router.patch('/:id', updatePlatform);
router.patch('/:id/toggle', togglePlatform);
router.post('/:id/rotate-key', rotateKey);
router.post('/:id/ping', pingPlatform);
router.delete('/:id', deletePlatform);

module.exports = router;
