import React, { useState, useEffect } from 'react';
import { decodeHTML } from '../services/triviaService';

const QuestionCard = ({ question, onAnswerSelect, onNextQuestion }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [shuffledAnswers, setShuffledAnswers] = useState([]);

  useEffect(() => {
    if (question) {
      const answers = [
        ...question.incorrect_answers,
        question.correct_answer
      ].sort(() => Math.random() - 0.5);
      setShuffledAnswers(answers);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  }, [question]);

  if (!question) return null;

  const handleAnswerClick = (answer) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answer);
    setIsAnswered(true);
    onAnswerSelect(answer === question.correct_answer, question.type);
  };

  const getAnswerClass = (answer) => {
    if (!isAnswered) return 'answer-button';
    if (answer === question.correct_answer) return 'answer-button correct';
    if (answer === selectedAnswer) return 'answer-button incorrect';
    return 'answer-button';
  };

  return (
    <div className="question-card">
      <h2>{decodeHTML(question.question)}</h2>
      <div className="answers">
        {shuffledAnswers.map((answer, index) => (
          <button
            key={`answer-${index}`}
            onClick={() => handleAnswerClick(answer)}
            className={getAnswerClass(answer)}
            disabled={isAnswered}
            style={{ gridArea: `answer-${index + 1}` }}
          >
            {decodeHTML(answer)}
          </button>
        ))}
      </div>
      <div className="question-meta">
        <span className="category">Category: {question.category}</span>
        <span className="difficulty">Difficulty: {question.difficulty}</span>
        <span className="points">Points: {question.type === 'boolean' ? '±1' : '+2/-1'}</span>
      </div>
      {isAnswered && (
        <button 
          className="next-button"
          onClick={() => {
            setSelectedAnswer(null);
            setIsAnswered(false);
            onNextQuestion();
          }}
        >
          Next Question
        </button>
      )}
    </div>
  );
};

export default QuestionCard;