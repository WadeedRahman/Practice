diff --git a//dev/null b/assets/js/auth.js
index 0000000000000000000000000000000000000000..923cbc86f287d4ab0c6740e76ee7104bbec6d707 100644
--- a//dev/null
+++ b/assets/js/auth.js
@@ -0,0 +1,60 @@
+(function(){
+  function initSupabase() {
+    const url = window.SUPABASE_URL;
+    const key = window.SUPABASE_ANON_KEY;
+    if (!url || !key) {
+      throw new Error('Supabase environment variables not set');
+    }
+    const { createClient } = window.supabase;
+    return createClient(url, key);
+  }
+
+  async function getSession(supabase) {
+    const { data } = await supabase.auth.getSession();
+    return data.session;
+  }
+
+  function onAuthChange(supabase, cb) {
+    return supabase.auth.onAuthStateChange((_event, session) => cb(session));
+  }
+
+  async function signOut(supabase) {
+    await supabase.auth.signOut();
+  }
+
+  async function renderNavbarAuthState(supabase) {
+    const slot = document.querySelector('[data-auth-slot]');
+    if (!slot) return;
+    const session = await getSession(supabase);
+    if (!session) {
+      slot.innerHTML = '<a href="/login.html" class="text-gray-700 hover:text-blue-600">Sign in</a>';
+      return;
+    }
+    const email = session.user.email || '';
+    const displayEmail = email.replace(/@.+/, '@…');
+    slot.innerHTML = `
+      <div class="relative inline-block text-left">
+        <button type="button" class="text-gray-700 hover:text-blue-600" data-auth-user>${displayEmail}</button>
+        <div class="hidden absolute right-0 mt-1 w-32 bg-white border rounded shadow text-sm" data-auth-menu>
+          <a href="#" data-signout class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Sign out</a>
+        </div>
+      </div>`;
+    const btn = slot.querySelector('[data-auth-user]');
+    const menu = slot.querySelector('[data-auth-menu]');
+    btn.addEventListener('click', () => {
+      menu.classList.toggle('hidden');
+    });
+    slot.querySelector('[data-signout]').addEventListener('click', async (e) => {
+      e.preventDefault();
+      await signOut(supabase);
+    });
+  }
+
+  window.AppAuth = {
+    initSupabase,
+    getSession,
+    onAuthChange,
+    signOut,
+    renderNavbarAuthState
+  };
+})();
