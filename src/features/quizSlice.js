import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  questions: [
    {
      question: 'What is React?',
      options: ['Library', 'Framework', 'Language', 'Database'],
      answer: 'Library',
    },
    {
      question: 'Who created React?',
      options: ['Google', 'Facebook', 'Microsoft', 'Apple'],
      answer: 'Facebook',
    },
    {
      question: 'Which hook is used for state management?',
      options: ['useState', 'useEffect', 'useRef', 'useMemo'],
      answer: 'useState',
    },
    {
      question: 'Which hook is used for side effects in React?',
      options: ['useEffect', 'useCallback', 'useContext', 'useReducer'],
      answer: 'useEffect',
    },
    {
      question: 'JSX stands for?',
      options: [
        'JavaScript XML',
        'Java Syntax Extension',
        'JSON XML',
        'Java Syntax Xpression',
      ],
      answer: 'JavaScript XML',
    },
    {
      question: 'What is Redux used for?',
      options: [
        'State management',
        'Styling components',
        'Routing',
        'Building backend APIs',
      ],
      answer: 'State management',
    },
    {
      question: 'Which method is used to create a Redux store?',
      options: [
        'createStore',
        'makeStore',
        'useStore',
        'generateStore',
      ],
      answer: 'createStore',
    },
    {
      question: 'In React, what is a component?',
      options: [
        'A reusable piece of UI',
        'A data model',
        'A CSS file',
        'A function only for routing',
      ],
      answer: 'A reusable piece of UI',
    },
    {
      question: 'What does useSelector do in React-Redux?',
      options: [
        'Selects data from the Redux store',
        'Dispatches an action',
        'Creates a reducer',
        'Defines an initial state',
      ],
      answer: 'Selects data from the Redux store',
    },
    {
      question: 'Which command is used to create a new React app?',
      options: [
        'npx create-react-app appname',
        'npm new react-app',
        'npm run react-app',
        'react-create-app appname',
      ],
      answer: 'npx create-react-app appname',
    },
  ],

  currentQuestion: 0,
  score: 0,
  showScore: false,
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    nextQuestion: (state, action) => {
      const isCorrect = action.payload === state.questions[state.currentQuestion].answer;
      if (isCorrect) state.score += 1;

      if (state.currentQuestion < state.questions.length - 1) {
        state.currentQuestion += 1;
      } else {
        state.showScore = true;
      }
    },
    resetQuiz: (state) => {
      state.currentQuestion = 0;
      state.score = 0;
      state.showScore = false;
    },
  },
});

export const { nextQuestion, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
