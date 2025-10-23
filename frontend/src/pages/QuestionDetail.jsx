import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import RichTextEditor from '../components/RichTextEditor';

const QuestionDetail = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [answerContent, setAnswerContent] = useState('');
  const [refresh, setRefresh] = useState(false);

  const username = localStorage.getItem('username');

  useEffect(() => {
    const fetchQuestion = async () => {
      const res = await API.get(`/questions/${id}`);
      setQuestion(res.data);
    };
    fetchQuestion();
  }, [id, refresh]);

  const postAnswer = async () => {
    try {
      await API.post('/answers', { question: id, content: answerContent });
      setAnswerContent('');
      setRefresh(!refresh);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to post answer');
    }
  };

  const vote = async (answerId, type) => {
    try {
      await API.post(`/answers/vote/${answerId}`, { type });
      setRefresh(!refresh);
    } catch (err) {
      alert('Vote failed');
    }
  };

  const accept = async (answerId) => {
    try {
      await API.post('/answers/accept', { question: id, answerId });
      setRefresh(!refresh);
    } catch (err) {
      alert('Accept failed');
    }
  };

  if (!question) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold">{question.title}</h2>
      <div
        className="my-4 border p-4 rounded"
        dangerouslySetInnerHTML={{ __html: question.description }}
      />
      <div className="mb-4 flex gap-2">
        {question.tags.map((tag) => (
          <span key={tag} className="bg-gray-200 px-2 py-1 rounded text-sm">
            #{tag}
          </span>
        ))}
      </div>

      <hr className="my-4" />

      <h3 className="text-xl font-semibold mb-2">Answers</h3>
      {question.answers.map((ans) => (
        <div key={ans._id} className="border p-4 mb-4 rounded bg-white shadow">
          <div dangerouslySetInnerHTML={{ __html: ans.content }} className="mb-2" />
          <p className="text-sm text-gray-600">By {ans.author.username}</p>

          <div className="mt-2 flex items-center gap-2">
            <button
              onClick={() => vote(ans._id, 'up')}
              className="text-green-600 px-2 py-1 border rounded"
            >
              ▲ Upvote ({ans.upvotes.length})
            </button>
            <button
              onClick={() => vote(ans._id, 'down')}
              className="text-red-600 px-2 py-1 border rounded"
            >
              ▼ Downvote ({ans.downvotes.length})
            </button>
            {question.author.username === username && (
              <button
                onClick={() => accept(ans._id)}
                className={`px-2 py-1 border rounded ${
                  ans.isAccepted ? 'bg-green-500 text-white' : 'bg-gray-200'
                }`}
              >
                {ans.isAccepted ? 'Accepted ✓' : 'Accept'}
              </button>
            )}
          </div>
        </div>
      ))}

      {username ? (
        <>
          <h3 className="text-xl font-semibold mt-8 mb-2">Your Answer</h3>
          <RichTextEditor value={answerContent} onChange={setAnswerContent} />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
            onClick={postAnswer}
          >
            Submit Answer
          </button>
        </>
      ) : (
        <p className="text-gray-600 mt-4">Log in to post an answer.</p>
      )}
    </div>
  );
};

export default QuestionDetail;
