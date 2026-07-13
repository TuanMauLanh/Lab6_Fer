import { Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Quiz from "./components/Quiz";
import QuizReview from "./components/QuizReview";
import Result from "./components/Result";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/quiz" />} />

        <Route path="/quiz" element={<Quiz />} />

        <Route path="/review" element={<QuizReview />} />

        <Route path="/result" element={<Result />} />

        <Route path="*" element={<Navigate to="/quiz" />} />
      </Routes>
    </>
  );
}

export default App;