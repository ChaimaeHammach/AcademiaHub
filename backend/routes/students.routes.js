const express    = require('express');
const router     = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/students.controller');

// Routes protégées par JWT
router.get('/',      protect, getAllStudents);
router.get('/:id',   protect, getStudentById);
router.post('/',     protect, createStudent);
router.put('/:id',   protect, updateStudent);
router.delete('/:id',protect, deleteStudent);

module.exports = router;