import { createContext, useContext } from 'react'

export const CafeContext = createContext(null)

export function useCafe() {
  const ctx = useContext(CafeContext)
  if (!ctx) {
    throw new Error('useCafe must be used inside CafeProvider')
  }
  return ctx
}
