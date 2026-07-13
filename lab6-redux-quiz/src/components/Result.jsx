import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  resetQuiz,
} from "../features/quiz/quizSlice";

function Result() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { questions, selectedAnswers } = useSelector(
    (state) => state.quiz
  );

  const score = questions.reduce((total, question) => {
    const userAnswer = selectedAnswers[question.id];

    if (userAnswer === question.correctAnswer) {
      return total + 1;
    }

    return total;
  }, 0);

  const handleTryAgain = () => {
    dispatch(resetQuiz());
    navigate("/quiz");
  };

  return (
    <main className="container">
      <header className="page-title">
        <h1>Quiz Result</h1>
      </header>

      <section className="score-box">
        <h2>
          Your score: {score}/{questions.length}
        </h2>
      </section>

      <section>
        {questions.map((question) => {
          const userAnswer = selectedAnswers[question.id];

          const isCorrect =
            userAnswer === question.correctAnswer;

          return (
            <article
              key={question.id}
              className={
                isCorrect
                  ? "result-card correct"
                  : "result-card incorrect"
              }
            >
              <h3>
                Q{question.id}. {question.question}
              </h3>

              <div className="result-options">
                {question.options.map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      checked={userAnswer === option}
                      readOnly
                    />

                    {option}
                  </label>
                ))}
              </div>

              <p>
                Your answer:{" "}
                <strong>
                  {userAnswer || "Not answered"}
                </strong>
              </p>

              <p>
                Right answer is:{" "}
                <strong>{question.correctAnswer}</strong>
              </p>

              <p>
                Result:{" "}
                <strong>
                  {isCorrect ? "Correct" : "Incorrect"}
                </strong>
              </p>
            </article>
          );
        })}
      </section>

      <button className="try-again" onClick={handleTryAgain}>
        Try Again
      </button>
    </main>
  );
}

export default Result;