const express     = require('express');
const router      = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getAllGrades,
  getGradesByStudent,
  createGrade,
  updateGrade,
  deleteGrade
} = require('../controllers/grades.controller');

router.get('/',            protect, getAllGrades);
router.get('/student/:id', protect, getGradesByStudent);
router.post('/',           protect, createGrade);
router.put('/:id',         protect, updateGrade);
router.delete('/:id',      protect, deleteGrade);

module.exports = router;