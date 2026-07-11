import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('1gbkart_user')) } catch { return null }
  })

  const login = (role, name) => {
    const u = { name: name || (role === 'seller' ? 'RS Electronics Pvt Ltd' : 'Rahul Sharma'), role }
    setUser(u)
    localStorage.setItem('1gbkart_user', JSON.stringify(u))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('1gbkart_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
