import { useState } from 'react'
import api from '../api/api'
import type { User } from '../types'

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })

  const login = async (username: string, password: string) => {
    const res = await api.post<User>('/api/login', { username, password })
    localStorage.setItem('user', JSON.stringify(res.data))
    setUser(res.data)
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return { user, login, logout }
}