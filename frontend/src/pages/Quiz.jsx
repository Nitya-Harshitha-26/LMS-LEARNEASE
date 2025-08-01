// ✅ frontend/pages/Quiz.jsx

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function Quiz({ user }) {
  const { id } = useParams(); // courseId
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      if (!user) {
        alert('You must be logged in to view this quiz.');
        return;
      }

      try {
        const res = await axios.get(
          `http://localhost:5000/api/quizzes/course/${id}`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );

        if (res.data.length === 0) {
          alert('No quiz found for this course.');
        } else {
          setQuiz(res.data[0]); // Assume one quiz per course
        }
      } catch (err) {
        console.error('Failed to fetch quiz:', err);
        alert('Could not load quiz.');
      }
    };

    fetchQuiz();
  }, [id, user]);

  if (!quiz) return <div>Loading quiz...</div>;

  return (
    <div>
      <h2>Quiz: {quiz.title}</h2>
      <p>This quiz has {quiz.questions.length} questions.</p>
      <Link to={`/attempt-quiz/${id}`}>
        <button>Start Quiz</button>
      </Link>
    </div>
  );
}

export default Quiz;
