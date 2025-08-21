import { Navigate, useNavigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const { initSupabase } = window.AppAuth || {}
    if (!initSupabase) {
      setChecking(false)
      return
    }
    try {
      const supabase = initSupabase()
      supabase.auth.getSession().then(({ data }) => {
        setSession(data.session)
        setChecking(false)
      })
    } catch (error) {
      setChecking(false)
      navigate('/login')
    }
  }, [navigate])

  if (checking) return null

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return children
}
