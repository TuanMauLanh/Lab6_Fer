import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  firstQuestion,
  lastQuestion,
  nextQuestion,
  previousQuestion,
  selectAnswer,
  submitQuiz,
} from "../features/quiz/quizSlice";

function Quiz() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    questions,
    currentQuestionIndex,
    selectedAnswers,
  } = useSelector((state) => state.quiz);

  const currentQuestion = questions[currentQuestionIndex];

  const selectedAnswer = selectedAnswers[currentQuestion.id];

  const handleSelectAnswer = (answer) => {
    dispatch(
      selectAnswer({
        questionId: currentQuestion.id,
        answer: answer,
      })
    );
  };

  const handleSubmit = () => {
    dispatch(submitQuiz());
    navigate("/result");
  };

  return (
    <main className="container">
      <header className="page-title">
        <h1>JavaScript Quiz</h1>
      </header>

      <section className="quiz-card">
        <h3>
          Q.{currentQuestion.id} {currentQuestion.question}
        </h3>

        <div className="options-grid">
          {currentQuestion.options.map((option) => (
            <label
              key={option}
              className={
                selectedAnswer === option
                  ? "option selected"
                  : "option"
              }
            >
              <input
                type="radio"
                name={`question-${currentQuestion.id}`}
                value={option}
                checked={selectedAnswer === option}
                onChange={() => handleSelectAnswer(option)}
              />

              <span>{option}</span>
            </label>
          ))}
        </div>

        <div className="navigation-buttons">
          <button
            onClick={() => dispatch(firstQuestion())}
            disabled={currentQuestionIndex === 0}
          >
            First
          </button>

          <button
            onClick={() => dispatch(previousQuestion())}
            disabled={currentQuestionIndex === 0}
          >
            Prev
          </button>

          <button
            onClick={() => dispatch(nextQuestion())}
            disabled={currentQuestionIndex === questions.length - 1}
          >
            Next
          </button>

          <button
            onClick={() => dispatch(lastQuestion())}
            disabled={currentQuestionIndex === questions.length - 1}
          >
            Last
          </button>
        </div>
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

export default Quiz;