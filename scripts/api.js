// scripts/api.js
// use localhost in dev, Render in prod
const API = location.hostname.includes("localhost")
  ? "http://localhost:3000"
  : "https://trentynem06apianddatabasesbackend.onrender.com";
