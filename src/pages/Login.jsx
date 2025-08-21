import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
    const navigate = useNavigate()

  useEffect(() => {
    const { initSupabase } = window.AppAuth || {}
    if (!initSupabase) return
    const supabase = initSupabase()
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate('/welcome', { replace: true })
      }
    })
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setIsError(false)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email')

    const { initSupabase } = window.AppAuth || {}
    if (!initSupabase) {
      setMessage('Authentication not initialized')
      setIsError(true)
      return
    }

    const supabase = initSupabase()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback.html` }
    })

    if (error) {
      setMessage(error.message)
      setIsError(true)
    } else {
      setMessage('Check your email for the sign-in link.')
      setIsError(false)
    }
  }

  return (
    <main className="max-w-sm mx-auto p-6">
      <h1 className="text-xl mb-4">Sign in</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1">Email</label>
          <input id="email" name="email" type="email" required className="w-full border px-3 py-2 rounded" />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send magic link</button>
        {message && (
          <p className={`text-sm mt-2 ${isError ? 'text-red-600' : 'text-green-600'}`} role="status">{message}</p>
        )}
      </form>
    </main>
  )
}
