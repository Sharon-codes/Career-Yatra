// Mock authentication system - no Supabase needed
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'

// Mock user data storage
const MOCK_USERS_KEY = 'campus_placement_users'
const CURRENT_USER_KEY = 'campus_placement_current_user'

// Mock authentication functions
export const mockAuth = {
  // Get current user from localStorage
  getCurrentUser: () => {
    try {
      const user = localStorage.getItem(CURRENT_USER_KEY)
      return user ? JSON.parse(user) : null
    } catch {
      return null
    }
  },

  // Set current user in localStorage
  setCurrentUser: (user) => {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  },

  // Remove current user from localStorage
  removeCurrentUser: () => {
    localStorage.removeItem(CURRENT_USER_KEY)
  },

  // Get all users from localStorage
  getAllUsers: () => {
    try {
      const users = localStorage.getItem(MOCK_USERS_KEY)
      return users ? JSON.parse(users) : []
    } catch {
      return []
    }
  },

  // Save user to localStorage
  saveUser: (user) => {
    const users = mockAuth.getAllUsers()
    const existingIndex = users.findIndex(u => u.id === user.id)
    
    if (existingIndex >= 0) {
      users[existingIndex] = user
    } else {
      users.push(user)
    }
    
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
  },

  // Generate unique ID
  generateId: () => {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  }
}