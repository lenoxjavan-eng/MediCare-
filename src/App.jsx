import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './routes/Home';
import Appointment from './routes/Appointment';
import Departments from './routes/Departments';
import Contact from './routes/Contact';
import Problems from './routes/Problems';
import Login from './routes/Login';
import Signup from './routes/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './services/authContext';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}> 
        <Route index element={<Home />} />
        <Route path="appointment" element={<ProtectedRoute user={user}><Appointment /></ProtectedRoute>} />
        <Route path="departments" element={<Departments />} />
        <Route path="contact" element={<Contact />} />
        <Route path="problems" element={<Problems />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
