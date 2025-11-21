import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { resetQuiz } from "../features/quizSlice";
import { question } from "../features/question";

const Result = () => {
  const { score } = useSelector((state) => state.quiz);
  const dispatch = useDispatch();

  return (
    <div>
      <h2> Quiz Finished!</h2>
      <h3>Your Score: {score} / {question.length}</h3>
      <button
        onClick={() => dispatch(resetQuiz())}
        style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
