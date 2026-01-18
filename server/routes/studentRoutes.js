const router = require('express').Router();
const studentController = require('../controllers/studentController');

// Get all students
router.get('/', studentController.getAllStudents);

// Get single student
router.get('/:id', studentController.getStudentById);

// Add new student
router.post('/', studentController.createStudent);

// Update student
router.put('/:id', studentController.updateStudent);

// Archive student
router.put('/:id/archive', studentController.archiveStudent);

module.exports = router;
