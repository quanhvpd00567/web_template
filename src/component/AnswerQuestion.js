import React, { useState } from 'react';

const AnswerQuestion = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const sampleAnswers = {
    'What is the capital of France?': 'Paris',
    'How many planets are in our solar system?': '8',
    'What is the formula for water?': 'H2O',
  };

  const handleGetAnswer = () => {
    if (!question) return;
    setIsLoading(true);
    setError('');
    // Simulate an API call
    setTimeout(() => {
      const foundAnswer = sampleAnswers[question];
      if (foundAnswer) {
        setAnswer(foundAnswer);
      } else {
        setAnswer('');
        setError('Sorry, I do not have an answer for that question.');
      }
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="answer-question-container">
      <h2>Answer Question</h2>
      <label htmlFor="question-input">Ask a question:</label>
      <input
        id="question-input"
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="e.g., What is the capital of France?"
        disabled={isLoading}
      />
      <button onClick={handleGetAnswer} disabled={isLoading}>
        {isLoading ? 'Getting Answer...' : 'Get Answer'}
      </button>
      <div>
        {isLoading && <p>Loading...</p>}
        {answer && <p>Answer: {answer}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!isLoading && !answer && !error && <p>Your answer will appear here.</p>}
      </div>
    </div>
  );
};

export default AnswerQuestion;