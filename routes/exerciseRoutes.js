const express = require('express');
const router = express.Router();
const exerciseController = require('../controllers/exerciseController');
const validateExercise = require('../middleware/validateExercise');

router.get('/', exerciseController.getAllExercises);
router.get('/:id', exerciseController.getExerciseById);
router.post('/', validateExercise, exerciseController.createExercise);
router.put('/:id', validateExercise, exerciseController.updateExercise);
router.patch('/:id', exerciseController.patchExercise);
router.delete('/:id', exerciseController.deleteExercise);

module.exports = router;