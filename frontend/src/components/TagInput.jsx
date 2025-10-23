import React, { useState } from 'react';

const availableTags = ['React', 'Node', 'JWT', 'MongoDB', 'Express', 'CSS', 'JavaScript'];

const TagInput = ({ selectedTags, setSelectedTags }) => {
  const [input, setInput] = useState('');

  const handleAddTag = () => {
    if (input && !selectedTags.includes(input)) {
      setSelectedTags([...selectedTags, input]);
      setInput('');
    }
  };

  const handleRemoveTag = (tag) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  return (
    <div>
      <div className="flex gap-2 mb-2 flex-wrap">
        {selectedTags.map((tag) => (
          <span key={tag} className="bg-blue-100 px-2 py-1 rounded text-sm">
            {tag}
            <button className="ml-1 text-red-500" onClick={() => handleRemoveTag(tag)}>x</button>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          className="border p-2 w-full"
          placeholder="Add a tag"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          list="tags-list"
        />
        <button className="bg-blue-600 text-white px-3 py-2 rounded" onClick={handleAddTag}>
          Add
        </button>
        <datalist id="tags-list">
          {availableTags.map((tag) => (
            <option key={tag} value={tag} />
          ))}
        </datalist>
      </div>
    </div>
  );
};

export default TagInput;
