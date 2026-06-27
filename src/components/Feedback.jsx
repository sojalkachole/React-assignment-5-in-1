import React, { useState } from "react";

function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [count, setCount] = useState(0);

  const handleFeedback = (type) => {
    setFeedback(type);
    setCount(count + 1);
  };

  const getMessage = () => {
    if (feedback === "Good") {
      return "Thank you for your positive feedback!";
    } else if (feedback === "Average") {
      return "We'll try to improve.";
    } else if (feedback === "Poor") {
      return "Sorry for the inconvenience.";
    }
    return "";
  };

  return (
    <>
    <div className='container project '>
    <div style={{ textAlign: "left", marginTop: "50px" }}>
      <h2>Feedback Collector</h2>

      <button onClick={() => handleFeedback("Good")}>
        😊 Good
      </button>

      <button
        onClick={() => handleFeedback("Average")}
        style={{ marginLeft: "10px" }}
      >
        😐 Average
      </button>

      <button
        onClick={() => handleFeedback("Poor")}
        style={{ marginLeft: "10px" }}
      >
        😞 Poor
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Selected Feedback: {feedback}</h3>
        <h3>Total Feedback Given: {count}</h3>

        {feedback && (
          <p>
            <strong>{getMessage()}</strong>
          </p>
        )}
      </div>
    </div>
    </div>
    </>
  );
}

export default Feedback;