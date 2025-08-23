const path = require('path');
const fs = require('fs');

const { SUPABASE_URL = '', SUPABASE_ANON_KEY = '' } = process.env;

const content = `window.SUPABASE_URL = ${JSON.stringify(SUPABASE_URL)};\nwindow.SUPABASE_ANON_KEY = ${JSON.stringify(SUPABASE_ANON_KEY)};\n`;

const outputDir = path.join('public', 'assets', 'js');
fs.mkdirSync(outputDir, { recursive: true });

const outputFile = path.join(outputDir, 'supabase-env.js');
fs.writeFileSync(outputFile, content);
