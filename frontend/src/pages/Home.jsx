import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

const Home = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await API.get("/questions");
      setQuestions(res.data);
    };
    fetchData();
  }, []);

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">All Questions</h1>
        <Link to="/ask" className="bg-blue-600 text-white px-4 py-2 rounded">
          Ask Question
        </Link>
      </div>
      {questions.map((q) => (
        <div key={q._id} className="border p-4 mb-4 rounded shadow">
          <Link to={`/question/${q._id}`}>
            <h2 className="text-lg font-semibold">{q.title}</h2>
          </Link>
          <p className="text-sm text-gray-600">By {q.author.username}</p>
          <div className="mt-2 flex gap-2">
            {q.tags.map((tag) => (
              <span key={tag} className="bg-gray-200 px-2 py-1 text-xs rounded">
                #{tag}
              </span>
            ))}
          </div>
          {questions.map((q) => (
            <QuestionCard key={q._id} question={q} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Home;
