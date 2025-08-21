(async () => {
  if (!window.location.hash.includes('access_token') && !window.location.hash.includes('code')) return;
  const { initSupabase } = window.AppAuth;
  const supabase = initSupabase();
  await supabase.auth.exchangeCodeForSession(window.location.href);
  const { data } = await supabase.auth.getSession();
  if (data.session) {
    const { id, email } = data.session.user;
    await supabase.from('profiles').upsert({ id, email });
    window.location.replace('/welcome');
  }
})();
