const express = require('express');
const { createQuestion, getAllQuestions, getQuestionById } = require('../controllers/questionController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getAllQuestions);
router.get('/:id', getQuestionById);
router.post('/', auth, createQuestion);

module.exports = router;
