const router = require('express').Router();
const sessionController = require('../controllers/sessionController');

// Add session to student
router.post('/:studentId', sessionController.createSession);

// Get sessions for a student
router.get('/student/:studentId', sessionController.getStudentSessions);

module.exports = router;
