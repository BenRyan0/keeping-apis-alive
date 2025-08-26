const express = require("express");
const axios = require("axios");

const app = express();

// Use environment port if available, otherwise default to 3000
const port = process.env.PORT || 3000;

const endpoints = [
  "https://talli-backend.onrender.com",
  "https://farm-future-backend.onrender.com",
  "https://harvestify-api.onrender.com",
];

const intervalMinutes = 10;
const intervalSeconds = intervalMinutes * 60;

let countdown = intervalSeconds;

// Helper: ping one endpoint until status 200
async function pingUntil200(url) {
  let success = false;
  while (!success) {
    try {
      const res = await axios.get(url);
      if (res.status === 200) {
        console.log(`✅ ${url} responded with status 200`);
        success = true;
      } else {
        console.error(`⚠️ ${url} responded with status ${res.status}, retrying...`);
        await new Promise((resolve) => setTimeout(resolve, 3000)); // wait before retry
      }
    } catch (err) {
      console.error(`❌ Error pinging ${url}: ${err.message}. Retrying...`);
      await new Promise((resolve) => setTimeout(resolve, 3000)); // wait before retry
    }
  }
}

async function pingEndpoints() {
  console.log(`\n[${new Date().toISOString()}] Pinging endpoints...`);

  for (const url of endpoints) {
    await pingUntil200(url); // wait for success before next one
  }

  countdown = intervalSeconds; // reset countdown
  console.log(`\n⏳ All endpoints successful. Waiting ${intervalMinutes} minutes before next ping...`);
}

// Run immediately
pingEndpoints();

// Countdown + repeat
setInterval(() => {
  if (countdown > 0) {
    const minutes = Math.floor(countdown / 60);
    const seconds = countdown % 60;
    process.stdout.write(
      `\r⏳ Next ping in ${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")} `
    );
    countdown--;
  } else {
    pingEndpoints();
  }
}, 1000);

// Simple route to confirm server is alive
app.get("/", (req, res) => {
  res.send("KeepAlive server is running ✅");
});

// Start server
app.listen(port, () => {
  console.log(`\n🚀 Server is running on port ${port}`);
});
