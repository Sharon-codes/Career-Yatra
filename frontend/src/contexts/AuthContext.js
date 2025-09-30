import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockAuth } from '../supabase';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial user from localStorage
    const currentUser = mockAuth.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const signUp = async (email, password, userData) => {
    try {
      // Check if user already exists
      const users = mockAuth.getAllUsers();
      const existingUser = users.find(u => u.email === email);
      
      if (existingUser) {
        return { data: null, error: { message: 'User already exists with this email' } };
      }

      // Create new user
      const newUser = {
        id: mockAuth.generateId(),
        email,
        user_metadata: userData,
        created_at: new Date().toISOString(),
        user_type: userData.user_type || 'student'
      };

      // Save user
      mockAuth.saveUser(newUser);
      mockAuth.setCurrentUser(newUser);
      setUser(newUser);

      return { data: { user: newUser }, error: null };
    } catch (error) {
      return { data: null, error: { message: 'Registration failed' } };
    }
  };

  const signIn = async (email, password) => {
    try {
      // Find user by email
      const users = mockAuth.getAllUsers();
      const user = users.find(u => u.email === email);
      
      if (!user) {
        return { data: null, error: { message: 'User not found' } };
      }

      // Set current user
      mockAuth.setCurrentUser(user);
      setUser(user);

      return { data: { user }, error: null };
    } catch (error) {
      return { data: null, error: { message: 'Login failed' } };
    }
  };

  const signOut = async () => {
    try {
      mockAuth.removeCurrentUser();
      setUser(null);
      return { error: null };
    } catch (error) {
      return { error: { message: 'Logout failed' } };
    }
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
