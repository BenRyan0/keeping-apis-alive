// keepAlive.js
const axios = require("axios");

const endpoints = [
  "https://talli-backend.onrender.com",
  "https://farm-future-backend.onrender.com",
  "https://harvestify-api.onrender.com",
];

// Interval in minutes
const intervalMinutes = 10;

async function pingEndpoints() {
  console.log(`[${new Date().toISOString()}] Pinging endpoints...`);
  for (const url of endpoints) {
    try {
      const res = await axios.get(url);
      console.log(`✅ ${url} responded with status ${res.status}`);
    } catch (err) {
      console.error(`❌ Error pinging ${url}:`, err.message);
    }
  }
}

// Run immediately, then every interval
pingEndpoints();
setInterval(pingEndpoints, intervalMinutes * 60 * 1000);
