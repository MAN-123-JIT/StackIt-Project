import React from 'react';
import { Link } from 'react-router-dom';

const QuestionCard = ({ question }) => {
  return (
    <div className="border p-4 rounded shadow-sm bg-white hover:shadow-md transition">
      <Link to={`/question/${question._id}`}>
        <h3 className="text-xl font-semibold text-blue-700 hover:underline">{question.title}</h3>
      </Link>

      <div className="mt-2 text-gray-700 text-sm" dangerouslySetInnerHTML={{ __html: question.description.slice(0, 150) + '...' }} />

      <div className="mt-3 flex gap-2 flex-wrap">
        {question.tags.map((tag) => (
          <span key={tag} className="bg-gray-200 text-sm px-2 py-1 rounded">
            #{tag}
          </span>
        ))}
      </div>

      <div className="text-sm text-gray-500 mt-2 flex gap-4">
        <span>Answers: {question.answers.length}</span>
        <span>Votes: {question.answers.reduce((sum, a) => sum + a.upvotes.length - a.downvotes.length, 0)}</span>
      </div>
    </div>
  );
};

export default QuestionCard;
