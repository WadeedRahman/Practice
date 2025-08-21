import { useEffect, useState } from 'react'

export default function Welcome() {
  const [email, setEmail] = useState('')

  useEffect(() => {
    const { initSupabase } = window.AppAuth || {}
    if (!initSupabase) return
    const supabase = initSupabase()
    supabase.auth.getSession().then(({ data }) => {
      const userEmail = data.session?.user?.email
      if (userEmail) {
        setEmail(userEmail)
      }
    })
  }, [])

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <h1 className="text-xl">Welcome{email ? `, ${email}` : ''}</h1>
    </div>
  )
}
