
import { createSlice } from "@reduxjs/toolkit";
import questions from "../../data/questions";




const initialState = {
    questions: questions    ,
    currentQuestionIndex: 0,
    selectedAnswers: {},
    isSubmitted: false,
};
 const quizSlice = createSlice({
  name: "quiz",

  initialState,

  reducers: {
    selectAnswer: (state, action) => {
      const { questionId, answer } = action.payload;

      state.selectedAnswers[questionId] = answer;
    },

    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1;
      }
    },

    previousQuestion: (state) => {
      if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex -= 1;
      }
    },

    firstQuestion: (state) => {
      state.currentQuestionIndex = 0;
    },

    lastQuestion: (state) => {
      state.currentQuestionIndex = state.questions.length - 1;
    },

    goToQuestion: (state, action) => {
      state.currentQuestionIndex = action.payload;
    },

    submitQuiz: (state) => {
      state.isSubmitted = true;
    },

    resetQuiz: (state) => {
      state.currentQuestionIndex = 0;
      state.selectedAnswers = {};
      state.isSubmitted = false;
    },
  },
});

export const {
  selectAnswer,
  nextQuestion,
  previousQuestion,
  firstQuestion,
  lastQuestion,
  goToQuestion,
  submitQuiz,
  resetQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;