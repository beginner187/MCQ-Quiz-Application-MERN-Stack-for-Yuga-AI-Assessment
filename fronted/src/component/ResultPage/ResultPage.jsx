import React from "react";
import "./ResultPage.css";

function ResultPage({ result }) {
  return (
    <div className="result-container">
      <div className="result-header">
        <h1>Your Quiz Result</h1>
        <h2 className="score">
          Score: {result.score} / {result.total}
        </h2>
      </div>

      <div className="review-section">
        <h3 className="review-title">Answer Review</h3>

        {result.review.map((item, index) => (
          <div key={index} className="review-card">
            <p className="question-text">
              <strong>Q{index + 1}:</strong> {item.question}
            </p>

            <p className="answer">
              <strong>Your Answer: </strong> {item.selected}
            </p>

            <p className="answer correct-answer">
              <strong>Correct Answer: </strong> {item.correct}
            </p>

            {item.isCorrect ? (
              <p className="status correct">✔ Correct</p>
            ) : (
              <>
                <p className="status wrong">✖ Wrong</p>

                <p className="explanation">
                  <strong>Explanation:</strong> {item.explanation}
                </p>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultPage;
