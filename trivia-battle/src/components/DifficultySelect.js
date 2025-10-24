import React from 'react';

const DifficultySelect = ({ selectedDifficulty, onSelect }) => {
  const difficulties = ['easy', 'medium', 'hard'];

  return (
    <div className="difficulty-select">
      <label htmlFor="difficulty">Select Difficulty:</label>
      <select
        id="difficulty"
        value={selectedDifficulty}
        onChange={(e) => onSelect(e.target.value)}
      >
        <option value="">Any Difficulty</option>
        {difficulties.map((difficulty) => (
          <option key={difficulty} value={difficulty}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DifficultySelect;