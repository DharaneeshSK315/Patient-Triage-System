import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const login = (email, password, role) => {
    // Simple mock login
    return new Promise((resolve) => {
      setTimeout(() => {
        const userData = { email, role, name: role === 'doctor' ? 'Dr. Smith' : 'Admin Sarah' };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        if (role === 'doctor') {
          navigate('/doctor/dashboard');
        } else {
          navigate('/admin/dashboard');
        }
        resolve(true);
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
