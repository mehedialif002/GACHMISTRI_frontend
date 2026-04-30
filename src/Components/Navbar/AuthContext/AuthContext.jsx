import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
    const token = localStorage.getItem('access_token')
    const email = localStorage.getItem('user_email')
    const firstName = localStorage.getItem('user_first_name')
    const role = localStorage.getItem('user_role')
    if (token && email) {
        return { email, firstName, role }
    }
    return null
})

    const login = (data) => {
        localStorage.setItem('access_token', data.access)
        localStorage.setItem('refresh_token', data.refresh)
        localStorage.setItem('user_email', data.email)
        localStorage.setItem('user_role', data.role)
        localStorage.setItem('user_first_name', data.first_name)
        setUser({ email: data.email, firstName: data.first_name, role: data.role })
    }

    const logout = () => {
        localStorage.clear()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)