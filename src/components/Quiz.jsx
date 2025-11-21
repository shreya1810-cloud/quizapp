import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { nextQuestion, resetQuiz } from '../features/quizSlice';
import '../App.css'; // ✅ Add this

const Quiz = () => {
  const dispatch = useDispatch();
  const { questions, currentQuestion, showScore, score } = useSelector((state) => state.quiz);

  const question = questions[currentQuestion];

  const handleAnswer = (option) => {
    dispatch(nextQuestion(option));
  };

  return (
    <div className="quiz-container">
      <h1>React Quiz App</h1>

      {showScore ? (
        <div>
          <p className="score-section">
            Your Score: {score} / {questions.length}
          </p>
          <button className="restart-btn" onClick={() => dispatch(resetQuiz())}>
            Restart Quiz
          </button>
        </div>
      ) : (
        <div>
          <h3>
            Question {currentQuestion + 1} of {questions.length}
          </h3>
          <p>{question.question}</p>

          {question.options.map((option, i) => (
            <button
              key={i}
              className="option-btn"
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Quiz;
