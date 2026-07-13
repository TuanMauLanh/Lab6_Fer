import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  goToQuestion,
  submitQuiz,
} from "../features/quiz/quizSlice";

function QuizReview() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { questions, selectedAnswers } = useSelector(
    (state) => state.quiz
  );

  const handleGoToQuestion = (index) => {
    dispatch(goToQuestion(index));
    navigate("/quiz");
  };

  const handleSubmit = () => {
    dispatch(submitQuiz());
    navigate("/result");
  };

  return (
    <main className="container">
      <header className="page-title">
        <h1>Quiz Review</h1>
      </header>

      <section className="review-grid">
        {questions.map((question, index) => {
          const isAnswered =
            selectedAnswers[question.id] !== undefined;

          return (
            <button
              key={question.id}
              className={
                isAnswered
                  ? "review-item answered"
                  : "review-item unanswered"
              }
              onClick={() => handleGoToQuestion(index)}
            >
              <strong>Question No {question.id}</strong>

              <span>
                {isAnswered ? "Answered" : "Not Answered"}
              </span>
            </button>
          );
        })}
      </section>

      <div className="bottom-buttons">
        <button onClick={() => navigate("/quiz")}>Quiz</button>

        <button onClick={() => navigate("/review")}>
          Quiz Review
        </button>

        <button onClick={handleSubmit}>Submit</button>
      </div>
    </main>
  );
}

export default QuizReview;