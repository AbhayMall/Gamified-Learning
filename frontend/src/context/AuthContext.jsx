// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/auth'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      // Verify token and get user data
      const verifyToken = async () => {
        try {
          const userData = await authService.getCurrentUser()
          setUser(userData)
        } catch (error) {
          console.error('Token verification failed:', error)
          logout()
        } finally {
          setLoading(false)
        }
      }
      verifyToken()
    } else {
      setLoading(false)
    }
  }, [token])

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials)
      const { token, ...userData } = response.data
      
      setToken(token)
      setUser(userData)
      localStorage.setItem('token', token)
      
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const register = async (userData) => {
    try {
      const response = await authService.register(userData)
      const { token, ...user } = response.data
      
      setToken(token)
      setUser(user)
      localStorage.setItem('token', token)
      
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
  }
  // Update src/context/AuthContext.jsx
const verifyToken = async () => {
  try {
    const userData = await authService.getCurrentUser(); // This should call /api/auth/me
    setUser(userData.data); // Make sure you're accessing .data
  } catch (error) {
    console.error('Token verification failed:', error);
    logout();
  } finally {
    setLoading(false);
  }
}

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}