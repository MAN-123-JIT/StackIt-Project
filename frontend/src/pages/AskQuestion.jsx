import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RichTextEditor from '../components/RichTextEditor';
import TagInput from '../components/TagInput';
import API from '../api';

const AskQuestion = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/questions', { title, description, tags });
      alert('Question posted');
      navigate(`/question/${res.data._id}`);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to post question');
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Ask a Question</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <RichTextEditor value={description} onChange={setDescription} />
        <TagInput selectedTags={tags} setSelectedTags={setTags} />
        <button className="bg-green-600 text-white px-4 py-2 rounded" type="submit">
          Submit Question
        </button>
      </form>
    </div>
  );
};

export default AskQuestion;
