import React, { useEffect, useState } from "react";
import "./QuizPage.css";

function QuizPage({ setSubmitted, setResultData }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600); // 10-minute timer

  // Fetch questions from backend
  const loadQuestions = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/questions/list-ques");
      const data = await res.json();

      if (data.status) {
        setQuestions(data.data);
      }
    } catch (err) {
      console.log("Error fetching questions:", err);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  // Timer logic
  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswerSelect = (qIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSubmit = () => {
    let score = 0;
    let review = [];

    questions.forEach((q, idx) => {
      const userAns = answers[idx];
      const correct = q.correctOption;

      if (userAns === correct) score++;

      review.push({
        question: q.text,
        selected: userAns !== undefined ? q.options[userAns] : "Not Answered",
        correct: q.options[correct],
        isCorrect: userAns === correct,
        explanation: q.explanation,
      });
    });

    setResultData({ score, total: questions.length, review });
    setSubmitted(true);
  };

  return (
    <div className="quiz-container">
      <h1>MCQ Quiz for Yuga AI Candidates</h1>
      <p>Please complete the quiz before the timer runs out.</p>

      <div className="timer">Time Left: {formatTime(timeLeft)}</div>

      <div className="questions">
        {questions.map((q, index) => (
          <div key={index} className="question-card">
            <h2>
              Q{index + 1}. {q.text}
            </h2>

            <div className="options">
              {q.options.map((opt, optIndex) => (
                <label key={optIndex} className="option">
                  <input
                    type="radio"
                    name={`q-${index}`}
                    value={optIndex}
                    checked={answers[index] === optIndex}
                    onChange={() => handleAnswerSelect(index, optIndex)}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {questions.length > 0 && (
        <button className="submit-btn" onClick={handleSubmit}>
          Submit Quiz
        </button>
      )}
    </div>
  );
}

export default QuizPage;
