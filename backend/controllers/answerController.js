const Answer = require('../models/Answer');
const Notification = require('../models/Notification');
const Question = require('../models/Question');

// POST /api/answers - Create a new answer
exports.addAnswer = async (req, res) => {
  try {
    const { content, questionId, author } = req.body;

    const answer = new Answer({
      content,
      questionId,
      author,
    });

    await answer.save();

    // Notify the question author (if not answering their own question)
    const question = await Question.findById(questionId).populate('author');
    if (question && question.author._id.toString() !== author) {
      await Notification.create({
        recipient: question.author._id,
        message: `Someone answered your question: "${question.title}"`,
      });
    }

    res.status(201).json(answer);
  } catch (err) {
    console.error('Error posting answer:', err);
    res.status(500).json({ error: 'Failed to post answer' });
  }
};

// POST /api/answers/vote/:id - Upvote or downvote
exports.voteAnswer = async (req, res) => {
  try {
    const { type, userId } = req.body; // type: 'up' or 'down'
    const answer = await Answer.findById(req.params.id);
    if (!answer) return res.status(404).json({ message: 'Answer not found' });

    // Remove any existing vote by this user
    answer.upvotes = answer.upvotes.filter(id => id.toString() !== userId);
    answer.downvotes = answer.downvotes.filter(id => id.toString() !== userId);

    // Apply new vote
    if (type === 'up') {
      answer.upvotes.push(userId);
    } else if (type === 'down') {
      answer.downvotes.push(userId);
    }

    await answer.save();
    res.json(answer);
  } catch (err) {
    console.error('Vote error:', err);
    res.status(500).json({ error: 'Voting failed' });
  }
};

// POST /api/answers/accept - Accept an answer
exports.acceptAnswer = async (req, res) => {
  try {
    const { questionId, answerId } = req.body;

    const question = await Question.findById(questionId);
    if (!question) return res.status(404).json({ message: 'Question not found' });

    const answer = await Answer.findById(answerId);
    if (!answer) return res.status(404).json({ message: 'Answer not found' });

    answer.isAccepted = true;
    await answer.save();

    res.json({ message: 'Answer marked as accepted', answer });
  } catch (err) {
    console.error('Accept answer error:', err);
    res.status(500).json({ error: 'Failed to accept answer' });
  }
};
