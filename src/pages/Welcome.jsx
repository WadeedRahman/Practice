import { useEffect, useState } from 'react'
import supabase from '../lib/auth'

export default function Welcome() {
  const [email, setEmail] = useState('')

  useEffect(() => {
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
