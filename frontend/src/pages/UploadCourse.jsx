import { useState, useEffect } from 'react';
import axios from 'axios';

function UploadContent() {
  const [file, setFile] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setMessage('Not authenticated.');
          return;
        }

        const { data } = await axios.get(
          'http://localhost:5000/api/courses/my-courses',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setCourses(data);
      } catch (err) {
        console.error('Failed to fetch courses:', err);
        setMessage('Error fetching courses.');
      }
    };

    fetchCourses();
  }, []);

  const uploadHandler = async (e) => {
    e.preventDefault();

    if (!file) {
      alert('Please select a file.');
      return;
    }

    if (!selectedCourse) {
      alert('Please select a course.');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);

      const uploadRes = await axios.post(
        'http://localhost:5000/api/upload',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      const fileUrl = uploadRes.data.filePath;

      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in.');
        return;
      }

      await axios.put(
        `http://localhost:5000/api/courses/${selectedCourse}/add-content`,
        { fileUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage('✅ File uploaded & added to course!');
      setFile(null);
      setSelectedCourse('');
    } catch (err) {
      console.error('Upload failed:', err);
      setMessage('❌ Upload failed. Please try again.');
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Upload Content</h2>

      {message && <p className="mb-4 text-sm">{message}</p>}

      <form onSubmit={uploadHandler} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Select course:</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-4 py-2"
          >
            <option value="">-- Select Course --</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <input
          type="file"
          accept=".pdf,video/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
          className="w-full border border-gray-300 rounded px-4 py-2"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Upload
        </button>
      </form>
    </div>
  );
}

export default UploadContent;
