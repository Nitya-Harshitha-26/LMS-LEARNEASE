import { useState, useEffect } from 'react';
import axios from 'axios';

function CreateQuiz() {
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [courses, setCourses] = useState([]);
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], correctAnswer: 0 },
  ]);

  useEffect(() => {
    const fetchCourses = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || !user.token) return;

      try {
        const res = await axios.get(
          'http://localhost:5000/api/courses/my-courses',
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch courses:', err);
        alert('Could not load courses.');
      }
    };

    fetchCourses();
  }, []);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: '', options: ['', '', '', ''], correctAnswer: 0 },
    ]);
  };

  const handleQuestionChange = (qIndex, field, value) => {
    const updated = [...questions];
    if (field === 'question') {
      updated[qIndex].question = value;
    } else {
      updated[qIndex].options[field] = value;
    }
    setQuestions(updated);
  };

  const handleCorrectAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = parseInt(value);
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.token) {
      alert('Not logged in! Please log in again.');
      return;
    }

    try {
      await axios.post(
        'http://localhost:5000/api/quizzes/create',
        { title, courseId, questions },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      alert('✅ Quiz Created!');
      window.location.href = '/';
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to create quiz');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Create Quiz</h2>
      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="block mb-1 font-medium">Select Course:</label>
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-4 py-2"
          >
            <option value="">-- Select a Course --</option>
            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Quiz Title:</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-4 py-2"
          />
        </div>

        {questions.map((q, index) => (
          <div key={index} className="border-t pt-4">
            <label className="block mb-1 font-medium">Question {index + 1}:</label>
            <input
              value={q.question}
              onChange={(e) => handleQuestionChange(index, 'question', e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-4 py-2 mb-2"
            />

            {q.options.map((opt, i) => (
              <div key={i} className="mb-2">
                <label className="block mb-1 text-sm font-medium">
                  Option {i + 1}:
                </label>
                <input
                  value={opt}
                  onChange={(e) => handleQuestionChange(index, i, e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2"
                />
              </div>
            ))}

            <label className="block mb-1 font-medium">
              Correct Option (0-3):
            </label>
            <input
              type="number"
              min="0"
              max="3"
              value={q.correctAnswer}
              onChange={(e) => handleCorrectAnswer(index, e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
          </div>
        ))}

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={addQuestion}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Add Question
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Save Quiz
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateQuiz;
