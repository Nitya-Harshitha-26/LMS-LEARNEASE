import { useState, useEffect } from 'react';
import axios from 'axios';

function Progress() {
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    const fetchProgress = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      const { data } = await axios.get(`/api/progress/${user._id}`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      setProgress(data);
    };
    fetchProgress();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6">My Progress</h2>

        {progress.length === 0 ? (
          <p className="text-gray-600">No progress yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left border-b">Course</th>
                  <th className="py-3 px-4 text-left border-b">Quiz</th>
                  <th className="py-3 px-4 text-left border-b">Score</th>
                  <th className="py-3 px-4 text-left border-b">Status</th>
                </tr>
              </thead>
              <tbody>
                {progress.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">
                      {p.course ? p.course.title : 'N/A'}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {p.quiz ? p.quiz.title : 'N/A'}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {p.score !== undefined ? p.score : '-'}
                    </td>
                    <td className="py-2 px-4 border-b capitalize">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Progress;
