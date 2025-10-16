import React, { useState } from 'react';

const AnswerQuestion = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetAnswer = () => {
    if (!question) return;
    setIsLoading(true);
    // Simulate an API call
    setTimeout(() => {
      setAnswer(`The answer to "${question}" is "42".`);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="answer-question-container">
      <h2>Answer Question</h2>
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question..."
        disabled={isLoading}
      />
      <button onClick={handleGetAnswer} disabled={isLoading}>
        {isLoading ? 'Getting Answer...' : 'Get Answer'}
      </button>
      <div>
        {isLoading ? <p>Loading...</p> : <p>{answer || 'Your answer will appear here.'}</p>}
      </div>
    </div>
  );
};

export default AnswerQuestion;