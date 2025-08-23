import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { initSupabase } from '../lib/auth'
export default function ProtectedRoute({ children }) {
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const supabase = initSupabase()
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setSession(null)
      } else {
        setSession(data.session)
      }
      setChecking(false)
    })
  }, [])

  if (checking) {
    return <div>Loading...</div>
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return children
}
