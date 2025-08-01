import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Courses({ user }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    };
    fetchCourses();
  }, []);

  return (
    <div>
      <h2>All Courses</h2>

      {/* ✅ If teacher, show Create and Upload links */}
      {user?.role === 'teacher' && (
        <div style={{ marginBottom: '1rem' }}>
          <Link to="/create-course">Create New Course</Link> |{' '}
          <Link to="/upload-content">Upload Content</Link>
        </div>
      )}

      {courses.map((course) => (
        <div key={course._id} style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>Teacher: {course.teacher?.name}</p>
          <Link to={`/courses/${course._id}`}>View Details</Link>

          {/* ✅ Show uploaded files */}
          {course.content?.length > 0 && (
            <div>
              <h4>Files:</h4>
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
      ))}
    </div>
  );
}

export default Courses;
