import { createClient } from '@supabase/supabase-js'
import { VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY } from './env'

let client

export function initSupabase() {
  if (!client) {
    const supabaseUrl = VITE_SUPABASE_URL
    const supabaseAnonKey = VITE_SUPABASE_ANON_KEY
    client = createClient(supabaseUrl, supabaseAnonKey)
  }
  return client
}

const supabase = initSupabase()

export default supabase

export async function getSession(supabase) {
  const { data } = await supabase.auth.getSession()
  return data.session
}

export function onAuthChange(supabase, cb) {
  return supabase.auth.onAuthStateChange((_event, session) => cb(session))
}

export async function signOut(supabase) {
  await supabase.auth.signOut()
}

export async function renderNavbarAuthState(supabase) {
  const slot = document.querySelector('[data-auth-slot]')
  if (!slot) return
  const session = await getSession(supabase)
  if (!session) {
    slot.innerHTML = '<a href="/login" class="text-gray-700 hover:text-blue-600">Sign in</a>'
    return
  }
  const email = session.user.email || ''
  const displayEmail = email.replace(/@.+/, '@…')
  slot.innerHTML = `
      <div class="relative inline-block text-left">
        <button type="button" class="text-gray-700 hover:text-blue-600" data-auth-user>${displayEmail}</button>
        <div class="hidden absolute right-0 mt-1 w-32 bg-white border rounded shadow text-sm" data-auth-menu>
          <a href="#" data-signout class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Sign out</a>
        </div>
      </div>`
  const btn = slot.querySelector('[data-auth-user]')
  const menu = slot.querySelector('[data-auth-menu]')
  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden')
  })
  slot.querySelector('[data-signout]').addEventListener('click', async (e) => {
    e.preventDefault()
    await signOut(supabase)
  })
}
