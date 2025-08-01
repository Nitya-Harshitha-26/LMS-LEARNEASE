import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './index.css';
import './main.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateCourse from './pages/CreateCourse';
import UploadCourse from './pages/UploadCourse';
import CreateQuiz from './pages/CreateQuiz';
import Courses from './pages/Courses';
import Progress from './pages/Progress';
import AdminDashboard from './pages/AdminDashboard';
import CourseDetail from './pages/CourseDetail';
import AttemptQuiz from './pages/AttemptQuiz';
import Quiz from './pages/Quiz';
import { getUser } from './utils/auth';

function App() {
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    setUser(getUser());
  }, []);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail user={user} />} />
        <Route path="/create-course" element={<CreateCourse />} />
        <Route path="/quiz/:id" element={<Quiz user={user} />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/upload-course" element={<UploadCourse />} />
        <Route path="/create-quiz" element={<CreateQuiz />} />
        <Route path="/attempt-quiz/:id" element={<AttemptQuiz />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
