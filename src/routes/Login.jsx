import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/authContext';

function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    login(email, password);
    navigate('/');
  };

  return (
    <section className="page-section auth-section">
      <div className="auth-card">
        <h1>Sign In</h1>
        <p className="subtitle">Log in to manage appointments and access secure updates.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="loginEmail">Email address</label>
          <input
            id="loginEmail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
          <label htmlFor="loginPassword">Password</label>
          <input
            id="loginPassword"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
          />
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="primary-button">
            Sign In
          </button>
          <div className="form-footer">
            <span>Don't have an account?</span>
            <Link to="/signup">Create one now</Link>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Login;
