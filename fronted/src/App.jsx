import { useState } from "react";
import "./App.css";
import QuizPage from "./component/QuizPage/QuizPage.jsx";
import ResultPage from "./component/ResultPage/ResultPage.jsx";

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [resultData, setResultData] = useState(null);

  return (
    <div className="container">
      {submitted ? (
        <ResultPage result={resultData} />
      ) : (
        <QuizPage setSubmitted={setSubmitted} setResultData={setResultData} />
      )}
    </div>
  );
}

export default App;
