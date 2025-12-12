const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');
const validateSession = require('../middleware/validateSession');

router.get('/', sessionController.getAllSessions);
router.get('/:id', sessionController.getSessionById);
router.post('/', validateSession, sessionController.createSession);
router.delete('/:id', sessionController.deleteSession);

module.exports = router;