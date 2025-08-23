import { initSupabase } from '../../src/lib/auth.js'

;(async () => {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const access_token = params.get('access_token');
  const refresh_token = params.get('refresh_token');
  if (!access_token || !refresh_token) return;

   const supabase = initSupabase();

  const { data, error } = await supabase.auth.setSession({ access_token, refresh_token });
  if (error || !data.user) {
    console.error('Failed to set session', error);
    return;
  }

  const { id, email } = data.user;
  await supabase.from('profiles').upsert({ id, email });
  window.location.replace('/welcome');
})();
