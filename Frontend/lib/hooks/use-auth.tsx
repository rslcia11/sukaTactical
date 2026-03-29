'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import type { User, AuthState, Address } from '@/types'

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  updateAddress: (id: string, data: Partial<Address>) => void
  deleteAddress: (id: string) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

// Mock user data
const mockUser: User = {
  id: 'user-1',
  email: 'demo@sukatactical.com',
  firstName: 'Carlos',
  lastName: 'Mendoza',
  phone: '+52 55 1234 5678',
  addresses: [
    {
      id: 'addr-1',
      label: 'Casa',
      firstName: 'Carlos',
      lastName: 'Mendoza',
      address1: 'Av. Principal 123',
      city: 'Ciudad de México',
      state: 'CDMX',
      postalCode: '06600',
      country: 'México',
      phone: '+52 55 1234 5678',
      isDefault: true,
    },
    {
      id: 'addr-2',
      label: 'Oficina',
      firstName: 'Carlos',
      lastName: 'Mendoza',
      company: 'SUKA Tactical',
      address1: 'Calle Comercial 456',
      address2: 'Piso 3',
      city: 'Ciudad de México',
      state: 'CDMX',
      postalCode: '06700',
      country: 'México',
      phone: '+52 55 8765 4321',
      isDefault: false,
    },
  ],
  createdAt: '2024-01-01T00:00:00Z',
  role: 'customer',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  })

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true }))
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))
    
    // Mock authentication - accept any password for demo
    if (email) {
      setState({
        user: { ...mockUser, email },
        isAuthenticated: true,
        isLoading: false,
      })
      return true
    }
    
    setState((prev) => ({ ...prev, isLoading: false }))
    return false
  }, [])

  const register = useCallback(
    async (email: string, _password: string, firstName: string, lastName: string): Promise<boolean> => {
      setState((prev) => ({ ...prev, isLoading: true }))
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800))
      
      const newUser: User = {
        ...mockUser,
        id: `user-${Date.now()}`,
        email,
        firstName,
        lastName,
        addresses: [],
        createdAt: new Date().toISOString(),
      }
      
      setState({
        user: newUser,
        isAuthenticated: true,
        isLoading: false,
      })
      
      return true
    },
    []
  )

  const logout = useCallback(() => {
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    })
  }, [])

  const updateProfile = useCallback((data: Partial<User>) => {
    setState((prev) => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...data } : null,
    }))
  }, [])

  const addAddress = useCallback((address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}`,
    }
    
    setState((prev) => ({
      ...prev,
      user: prev.user
        ? {
            ...prev.user,
            addresses: [...prev.user.addresses, newAddress],
          }
        : null,
    }))
  }, [])

  const updateAddress = useCallback((id: string, data: Partial<Address>) => {
    setState((prev) => ({
      ...prev,
      user: prev.user
        ? {
            ...prev.user,
            addresses: prev.user.addresses.map((addr) =>
              addr.id === id ? { ...addr, ...data } : addr
            ),
          }
        : null,
    }))
  }, [])

  const deleteAddress = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      user: prev.user
        ? {
            ...prev.user,
            addresses: prev.user.addresses.filter((addr) => addr.id !== id),
          }
        : null,
    }))
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      login,
      register,
      logout,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
    }),
    [state, login, register, logout, updateProfile, addAddress, updateAddress, deleteAddress]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
