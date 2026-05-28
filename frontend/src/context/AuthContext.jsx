import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axiosInstance from '../api/axiosInstance';
import { loginStart, loginSuccess, loginFailure, logoutUser, updateUserProfile } from '../features/auth/authSlice';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const reduxUser = useSelector((state) => state.auth.user);
  const reduxIsAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  // Initialize Auth State from Token
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('mg_token');
      if (token) {
        try {
          // Fetch logged in user profile
          const res = await axiosInstance.get('/auth/me');
          dispatch(loginSuccess(res.data.user));
        } catch (err) {
          console.error("Token verification failed:", err);
          localStorage.removeItem('mg_token');
          dispatch(logoutUser());
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, [dispatch]);

  // Login Handler
  const login = useCallback(async (email, password, role) => {
    dispatch(loginStart());
    try {
      const res = await axiosInstance.post('/auth/login', { email, password, role });
      const { token, user } = res.data;
      
      localStorage.setItem('mg_token', token);
      dispatch(loginSuccess(user));
      return user;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Login failed';
      dispatch(loginFailure(errMsg));
      throw new Error(errMsg);
    }
  }, [dispatch]);

  // Logout Handler
  const logout = useCallback(async () => {
    try {
      await axiosInstance.post('/auth/logout');
    } catch (err) {
      console.error("Logout request failed:", err);
    } finally {
      localStorage.removeItem('mg_token');
      dispatch(logoutUser());
    }
  }, [dispatch]);

  // Register Handler
  const register = useCallback(async (formData) => {
    try {
      const res = await axiosInstance.post('/auth/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Registration failed';
      throw new Error(errMsg);
    }
  }, []);

  // Update User Handler
  const updateUser = useCallback((updates) => {
    dispatch(updateUserProfile(updates));
  }, [dispatch]);

  const value = {
    user: reduxUser,
    role: reduxUser?.role || null,
    isAuthenticated: reduxIsAuthenticated,
    loading,
    login,
    logout,
    register,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
