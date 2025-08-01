// src/pages/AttemptQuiz.jsx

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function AttemptQuiz() {
  const { id } = useParams(); // 👈 courseId from URL
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    console.log('useEffect triggered for course ID:', id);
    const fetchQuiz = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.token;

      console.log('🔍 Requesting quiz for courseId:', id);
      const { data } = await axios.get(`/api/quizzes/course/${id}`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

console.log('API response:', data);

if (!data || data.length === 0) {
  console.error('❌ No quizzes found for course:', id);
  return; // do not call setQuiz
}

const q = data[0];
setQuiz(q);
setAnswers(new Array(q.questions.length).fill(null));  
    };

    fetchQuiz();
  }, [id]);
  if (!quiz) {
    return <p>Still loading... (quiz is null)</p>;
  }

  if (!quiz.questions) {
    console.error('Quiz loaded but questions missing:', quiz);
    return <p>Quiz loaded but no questions.</p>;
  }

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = Number(value);
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = user?.token;

    const { data } = await axios.post(
      `http://localhost:5000/api/quizzes/submit/${quiz._id}`,
      { answers },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setResult(data);
  };

  if (!quiz) return <p>Loading or no quiz found for this course.</p>;

  return (
    <div className="container">
      <h2>{quiz.title}</h2>
      {quiz.questions.map((q, i) => (
        <div key={i}>
          <p>{q.question}</p>
          {q.options.map((opt, idx) => (
            <label key={idx} style={{ display: 'block' }}>
              <input
                type="radio"
                name={`q${i}`}
                value={idx}
                checked={answers[i] === idx}
                onChange={() => handleChange(i, idx)}
              />{' '}
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit</button>

      {result && (
        <p>
          ✅ Score: {result.score} / {result.total}
        </p>
      )}
    </div>
  );
}

export default AttemptQuiz;
