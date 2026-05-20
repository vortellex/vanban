const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', '.env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ backend/.env created from backend/.env.example');
} else if (!fs.existsSync(envExamplePath)) {
  console.warn('⚠️ backend/.env.example not found; please create backend/.env manually.');
}
