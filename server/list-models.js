require('dotenv').config();
const https = require('https');

function listAllModels() {
  const key = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
  
  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      console.log("Available Models:", JSON.stringify(JSON.parse(data), null, 2));
    });
  }).on('error', (e) => {
    console.error("Error:", e);
  });
}

listAllModels();
