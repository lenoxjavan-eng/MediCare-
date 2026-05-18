import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('medicare_user')) || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const nextUser = {
      name: email.split('@')[0],
      email,
      token: 'medicare-token',
    };
    localStorage.setItem('medicare_user', JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  };

  const signup = (name, email, password) => {
    const nextUser = { name, email, token: 'medicare-token' };
    localStorage.setItem('medicare_user', JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => {
    localStorage.removeItem('medicare_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthProvider;
