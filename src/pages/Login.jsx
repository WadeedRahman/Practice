import { useState } from "react"
import { initSupabase } from "../lib/auth"

export default function Login() {
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)
  const supabase = initSupabase()

  const getBaseUrl = () => {
    const envUrl = import.meta.env.VITE_BASE_URL
    const origin = window.location.origin
    const rawUrl = envUrl || origin
    const sanitized = rawUrl.replace(/[#/]+$/, "")

    if (import.meta.env.PROD && sanitized !== "https://www.navryt.com") {
      console.warn(
        `VITE_BASE_URL is '${rawUrl}', expected 'https://www.navryt.com'. Falling back to '${origin}'`,
      )
      return origin
    }

    return sanitized
  }

  const base_URL = getBaseUrl()
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")
    setIsError(false)

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email")

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${base_URL}/auth/callback` },
    })

    if (error) {
      setMessage(error.message)
      setIsError(true)
    } else {
      setMessage("✅ Check your email for the sign-in link.")
      setIsError(false)
    }
  }

  return (
    <main className="max-w-sm mx-auto p-6">
      <h1 className="text-xl mb-4 font-semibold">Sign in</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1 text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition"
        >
          Send magic link
        </button>
        {message && (
          <p
            className={`text-sm mt-2 ${
              isError ? "text-red-600" : "text-green-600"
            }`}
            role="status"
          >
            {message}
          </p>
        )}
      </form>
    </main>
  )
}
