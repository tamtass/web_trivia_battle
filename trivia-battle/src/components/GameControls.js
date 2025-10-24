import React from 'react';

const GameControls = ({ onStart, onReset, isPlaying }) => {
  return (
    <div className="game-controls">
      {!isPlaying ? (
        <button onClick={onStart} className="start-button">
          Start Game
        </button>
      ) : (
        <button onClick={onReset} className="reset-button">
          Reset Game
        </button>
      )}
    </div>
  );
};

export default GameControls;