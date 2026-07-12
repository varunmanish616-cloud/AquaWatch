import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Set default authorization header if token exists
  const setAuthHeader = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  useEffect(() => {
    // Check if user credentials exist in localStorage
    const savedUser = localStorage.getItem('aquawatch_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setAuthHeader(parsed.token);
      } catch (err) {
        localStorage.removeItem('aquawatch_user');
      }
    }
    setLoading(false);
  }, []);

  // Register Citizen or Officer
  const register = async (name, email, password, role) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/auth/register', { name, email, password, role });
      const userData = res.data.data;
      
      setUser(userData);
      setAuthHeader(userData.token);
      localStorage.setItem('aquawatch_user', JSON.stringify(userData));
      setLoading(false);
      return userData;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Registration failed';
      setError(errMsg);
      setLoading(false);
      throw new Error(errMsg);
    }
  };

  // Login
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      const userData = res.data.data;
      
      setUser(userData);
      setAuthHeader(userData.token);
      localStorage.setItem('aquawatch_user', JSON.stringify(userData));
      setLoading(false);
      return userData;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Login failed';
      setError(errMsg);
      setLoading(false);
      throw new Error(errMsg);
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setAuthHeader(null);
    localStorage.removeItem('aquawatch_user');
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!user,
    isCitizen: user?.role === 'citizen',
    isOfficer: user?.role === 'officer',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
