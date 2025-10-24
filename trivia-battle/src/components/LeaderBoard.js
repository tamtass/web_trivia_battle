import React from 'react';

const LeaderBoard = ({ scores }) => {
  // Fill with dashes if less than 5 scores
  const topScores = [...scores]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  while (topScores.length < 5) {
    topScores.push({ name: '-', score: '-' });
  }

  return (
    <div className="leaderboard">
      <h3>Top Scores</h3>
      <div className="leaderboard-scores">
        {topScores.map((entry, index) => (
          <div key={index} className="leaderboard-entry">
            <span className="player-name">{entry.name}</span>
            <span className="player-score">{entry.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderBoard;