const express = require('express');
const { addAnswer, voteAnswer, acceptAnswer } = require('../controllers/answerController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth, addAnswer);
router.post('/vote/:id', auth, voteAnswer);
router.post('/accept', auth, acceptAnswer);

module.exports = router;
