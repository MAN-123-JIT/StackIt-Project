const Question = require('../models/Question');

exports.createQuestion = async (req, res) => {
  try {
    const question = await Question.create({ ...req.body, author: req.user.id });
    res.status(201).json(question);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find().populate('author');
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id).populate('author').populate({
      path: 'answers',
      populate: { path: 'author' }
    });
    res.json(question);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};