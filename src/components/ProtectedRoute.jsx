import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const { initSupabase } = window.AppAuth || {}
    if (!initSupabase) {
      setChecking(false)
      return
    }
    const supabase = initSupabase()
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
  }, [])

  if (checking) return null

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return children
}
