import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    } else {
      fetchUsers();
      fetchCourses();
    }
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/users/', {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const { data } = await axios.get('/api/courses', {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      setCourses(data);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Admin Dashboard</h2>

      <section style={styles.section}>
        <h3 style={styles.subheading}>👥 Users</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td style={styles.td}>{u.name}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={styles.section}>
        <h3 style={styles.subheading}>📚 Courses</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Teacher</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c._id}>
                <td style={styles.td}>{c.title}</td>
                <td style={styles.td}>{c.description}</td>
                <td style={styles.td}>{c.teacher?.name || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1rem',
    borderBottom: '2px solid #007bff',
    paddingBottom: '0.5rem',
  },
  subheading: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
    color: '#333',
  },
  section: {
    marginTop: '2rem',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    boxShadow: '0 0 5px rgba(0,0,0,0.1)',
  },
  th: {
    background: '#007bff',
    color: '#fff',
    padding: '0.75rem',
    textAlign: 'left',
    border: '1px solid #ccc',
  },
  td: {
    padding: '0.75rem',
    border: '1px solid #ccc',
    background: '#fafafa',
  },
};

export default AdminDashboard;
