const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/rbacAuth');
const { createDocket, advanceDocketStage } = require('../controllers/requestController');

router.post('/', verifyToken, requireRole('CITIZEN'), createDocket);
router.patch('/:id/advance', verifyToken, requireRole('AGENT', 'ADMIN'), advanceDocketStage);

module.exports = router;