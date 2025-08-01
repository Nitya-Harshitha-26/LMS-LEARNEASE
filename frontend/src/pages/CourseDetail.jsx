import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function CourseDetail({ user }) {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await axios.get(`http://localhost:5000/api/courses`);
      const found = res.data.find((c) => c._id === id);
      setCourse(found);
    };
    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!user) {
      alert('Please log in first.');
      return;
    }

    if (user.role !== 'student') {
      alert('Only students can enroll!');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('No token found. Please log in again.');
      return;
    }

    try {
      await axios.post(
        `http://localhost:5000/api/courses/${id}/enroll`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Enrolled successfully!');
    } catch (err) {
      console.error(err);
      alert('Enrollment failed.');
    }
  };

  if (!course) return <div>Loading...</div>;

  return (
    <div>
      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <button onClick={handleEnroll}>Enroll</button>
      <br />

      <Link to={`/quiz/${id}`}>Take Quiz</Link>

      {/* ✅ Show files if any */}
      {course.content?.length > 0 && (
        <div>
          <h4>Course Files:</h4>
          <ul>
            {course.content.map((fileUrl, index) => (
              <li key={index}>
                <a
                  href={`http://localhost:5000${fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View File {index + 1}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CourseDetail;
