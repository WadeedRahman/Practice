const fs = require('fs');

const { SUPABASE_URL = '', SUPABASE_ANON_KEY = '' } = process.env;

const content = `window.SUPABASE_URL = ${JSON.stringify(SUPABASE_URL)};\nwindow.SUPABASE_ANON_KEY = ${JSON.stringify(SUPABASE_ANON_KEY)};\n`;

fs.writeFileSync('public/assets/js/supabase-env.js', content);
