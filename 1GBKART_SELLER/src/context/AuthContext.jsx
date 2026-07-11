import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const MOCK_SELLER = {
  name: 'RS Electronics Pvt Ltd',
  email: 'seller@1gbkart.com',
  phone: '9876543210',
  gst: '27AADCB2230M1ZR',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('seller_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const login = (email, password) => {
    // Mock auth — accept any credentials in dev
    const seller = { ...MOCK_SELLER, email }
    setUser(seller)
    localStorage.setItem('seller_user', JSON.stringify(seller))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('seller_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
