import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* ✅ Portal Name */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          LearnEase
        </Link>

        <div className="flex items-center gap-4">
          {user?.role === 'teacher' && (
            <>
              <Link className="text-gray-700 hover:text-blue-600" to="/create-course">Create Course</Link>
              <Link className="text-gray-700 hover:text-blue-600" to="/upload-course">Upload Course</Link>
              <Link className="text-gray-700 hover:text-blue-600" to="/create-quiz">Create Quiz</Link>
            </>
          )}

          {user?.role === 'student' && (
            <>
              <Link className="text-gray-700 hover:text-blue-600" to="/courses">My Courses</Link>
              <Link className="text-gray-700 hover:text-blue-600" to="/progress">My Progress</Link>
            </>
          )}

          {user?.role === 'admin' && (
            <Link className="text-gray-700 hover:text-blue-600" to="/admin">Admin Dashboard</Link>
          )}

          {!user && (
            <>
              <Link className="text-gray-700 hover:text-blue-600" to="/login">Login</Link>
              <Link className="text-gray-700 hover:text-blue-600" to="/register">Register</Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Hi, {user.name}!</span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
