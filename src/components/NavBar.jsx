diff --git a/src/components/NavBar.jsx b/src/components/NavBar.jsx
index 20cffdadfd0191d48bc53417c8e44332f12fe2d1..503e17c81e5c21884dd0ffde31fe947edf77670f 100644
--- a/src/components/NavBar.jsx
+++ b/src/components/NavBar.jsx
@@ -1,24 +1,27 @@
-import { useEffect } from 'react'
-+
-export default function NavBar() {
-+  useEffect(() => {
-+    const { initSupabase, renderNavbarAuthState, onAuthChange } = window.AppAuth || {}
-+    if (!initSupabase) return
-+    const supabase = initSupabase()
-+    renderNavbarAuthState(supabase)
-+    onAuthChange(supabase, () => renderNavbarAuthState(supabase))
-+  }, [])
-+
-   return (
-     <div className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
-       <div className="max-w-5xl mx-auto px-5 py-3 flex items-center gap-4">
-         <a href="/" className="text-lg font-bold text-gray-900">Navryt</a>
-         <div className="flex items-center gap-3 text-sm">
-           <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
-           <a href="/about" className="text-gray-700 hover:text-blue-600">About</a>
-         </div>
-+        <span className="ml-auto text-sm" data-auth-slot></span>
-       </div>
-     </div>
-   )
- }
+import { useEffect } from 'react';
+
+const NavBar = () => {
+  useEffect(() => {
+    const { initSupabase, renderNavbarAuthState, onAuthChange } = window.AppAuth || {};
+    if (!initSupabase) return;
+    const supabase = initSupabase();
+    renderNavbarAuthState(supabase);
+    onAuthChange(supabase, () => renderNavbarAuthState(supabase));
+  }, []);
+
+  return (
+    <div className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
+      <div className="max-w-5xl mx-auto px-5 py-3 flex items-center gap-4">
+        <a href="/" className="text-lg font-bold text-gray-900">Navryt</a>
+        <div className="flex items-center gap-3 text-sm">
+          <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
+          <a href="/about" className="text-gray-700 hover:text-blue-600">About</a>
+        </div>
+        <span className="ml-auto text-sm" data-auth-slot></span>
+      </div>
+    </div>
+  );
+};
+
+export default NavBar;
+
