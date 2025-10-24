import React, { useState, useEffect } from 'react';
import { fetchQuestions, fetchCategories } from './services/triviaService';
import QuestionCard from './components/QuestionCard';
import CategorySelect from './components/CategorySelect';
import DifficultySelect from './components/DifficultySelect';
import ScoreDisplay from './components/ScoreDisplay';
import GameControls from './components/GameControls';
import LeaderBoard from './components/LeaderBoard';
import './App.css';

function App() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);
  const [leaderboardScores, setLeaderboardScores] = useState([]);

  // Fetch categories when component mounts
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const fetchedCategories = await fetchCategories();
        setCategories(fetchedCategories);
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    };
    loadCategories();

    // Load leaderboard scores from localStorage
    const savedScores = localStorage.getItem('triviaLeaderboard');
    if (savedScores) {
      setLeaderboardScores(JSON.parse(savedScores));
    }
  }, []);

  const startGame = async () => {
    try {
      const newQuestions = await fetchQuestions(10, selectedCategory, selectedDifficulty);
      setQuestions(newQuestions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setIsPlaying(true);
      setGameOver(false);
    } catch (error) {
      console.error('Failed to start game:', error);
    }
  };

  const handleAnswerSelect = (isCorrect, questionType) => {
    if (isCorrect) {
      // Award 2 points for multiple choice (4 options) and 1 point for true/false
      const pointsToAdd = questionType === 'boolean' ? 1 : 2;
      setScore(score + pointsToAdd);
    } else {
      // Subtract 1 point for incorrect answers
      setScore(score - 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setGameOver(true);
      setShowNameInput(true);
    }
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim()) {
      const newScore = { name: playerName.trim(), score: score };
      const newScores = [...leaderboardScores, newScore]
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
      
      setLeaderboardScores(newScores);
      localStorage.setItem('triviaLeaderboard', JSON.stringify(newScores));
      setShowNameInput(false);
      setPlayerName('');
    }
  };

  const resetGame = () => {
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsPlaying(false);
    setGameOver(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Trivia Battle</h1>
      </header>

      <main className="game-container">
        {!isPlaying ? (
          <div className="game-setup">
            <CategorySelect
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <DifficultySelect
              selectedDifficulty={selectedDifficulty}
              onSelect={setSelectedDifficulty}
            />
            <GameControls
              onStart={startGame}
              onReset={resetGame}
              isPlaying={isPlaying}
            />
          </div>
        ) : gameOver ? (
          <div className="game-over">
            <h2>Game Over!</h2>
            <ScoreDisplay score={score} />
            {showNameInput ? (
              <form onSubmit={handleNameSubmit} className="name-input-container">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  maxLength={20}
                  required
                />
                <button type="submit">Submit Score</button>
              </form>
            ) : (
              <GameControls
                onStart={startGame}
                onReset={resetGame}
                isPlaying={isPlaying}
              />
            )}
          </div>
        ) : (
          <div className="game-play">
            <ScoreDisplay score={score} />
            <QuestionCard
              question={questions[currentQuestionIndex]}
              onAnswerSelect={handleAnswerSelect}
              onNextQuestion={handleNextQuestion}
            />
          </div>
        )}
      </main>
      <LeaderBoard scores={leaderboardScores} />
    </div>
  );
}

export default App;
