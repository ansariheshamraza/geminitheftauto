# 🏎️ Gemini X GamerZ — Gemini Theft Auto

A 3D browser-based open-circuit racing game built with **Three.js** in a single self-contained HTML file, inspired by *Grand Theft Auto 6 (GTA 6)*.

> **Built by [Hesham Raza](https://github.com/ansariheshamraza)** — 17-year-old science student at Mithibai College, Mumbai, UI/UX designer, and **Google Gemini Student Ambassador**. Created using **Gemini** as a showcase project to test **Gemini Hydrogen** capabilities.

---

## ✨ Features

- **5 Playable Characters** (with articulated 3D rigs, walk/idle animations, and custom accessories):
  1. **Techno Gamerz** *(Starter — Free)* — Yellow hoodie, `TG` gold shield logo & face texture
  2. **F1 Champion Driver** *(100 🪙)* — Fireproof racing suit & visor helmet
  3. **Habibi Dubai** *(200 🪙)* — Crisp white thobe, pink checkered ghutra, black agal, beard & glasses
  4. **MrBeast** *(300 🪙)* — Blue hoodie, MrBeast panther logo & face texture
  5. **iShowSpeed** *(500 🪙)* — Black leather jacket, gold chain, voluminous afro & face texture
- **5 Vehicles & Mounts**:
  1. **Nano City Compact** *(Starter — Free)*
  2. **Velocity Superbike** *(60 ⭐)*
  3. **Metro Transport Bus** *(120 ⭐)*
  4. **Desert Camel** *(230 ⭐)* — 3D dromedary with customizable paint-colored saddle
  5. **Formula One F1 GP** *(500 ⭐)*
- **5 Themed Circuits**: Metro City Loop *(Free)*, Ocean Bridge *(20 🪙)*, Desert Canyon *(80 🪙)*, Alpine Mountain *(140 🪙)*, and Velocity Dragway *(250 🪙)*.
- **Visual 3D Showroom & Shop**: Live rotating 3D turntable preview for both vehicles and characters, paint color customization, and 3-stage speed tuning upgrades.
- **Smart AI Rivals with Country Badges**: Floating country flag + name tags above every AI bot and a gold `(YOU)` + country badge above your vehicle.
- **Dual Global Top 100 Leaderboards & Referral System**: Powered by Google Apps Script + Google Sheets, with Racers & Referrers tabs, custom country entry, and `?ref=` invite links.
- **Anti-Cheat & Security Hardening**: Signed `localStorage` state (`computeSaveSignature`), validated transactions, spline progress checkpoint gates, stale-timer cleanup, and server-side rate limiting, score-delta caps, and formula-injection protection.
- **Support Developer Page**: Developer bio, clickable social links, ₹10 / ₹50 / ₹100 UPI donation QR codes, and post-payment WhatsApp contact reveal.

---

## 📁 Folder Structure

```text
GTA/
├── index.html          # Self-contained 3D game (HTML + CSS + Three.js + embedded assets)
├── vercel.json         # Vercel security headers configuration
├── .gitignore          # Git ignore rules
├── README.md           # Project documentation
├── MASTER_PROMPT.md    # Complete master prompt to recreate/extend the game
├── assets/             # Raw character face/logo images & UPI QR codes
│   ├── mrbeast-face.png
│   ├── MrBeast-Logo.jpg
│   ├── speed_face.jpg
│   ├── techno face.png
│   ├── techno logo.png
│   ├── UPI QR CODE 10 Rupees.jpg
│   ├── UPI QR CODE 50 Rupees.jpg
│   └── UPI QR CODE 100 Rupees.jpg
```

---

## 🛠️ How It Was Made

1. **Core 3D Engine & Physics**: Built from scratch with **Three.js (r128)** using procedural geometry, `CatmullRomCurve3` closed-loop tracks, custom collision detection, and responsive keyboard + touch/mobile landscape controls.
2. **Iterative Development with Gemini**: Designed and refined through prompt-driven engineering in Google Antigravity using **Gemini Hydrogen** — progressively adding the 3D Showroom, articulated human rigs, custom character textures (embedded as base64 data URIs for zero-CORS `file://` and static hosting compatibility), the Desert Camel mount, anti-cheat protections, and the Support Developer hub.
3. **Serverless Leaderboard**: Connected to a lightweight Google Apps Script Web App (`backend/app script.txt`) backed by Google Sheets with `LockService` concurrency control and `CacheService` rate limiting.

---


## 👨‍💻 Developer & Socials

- **Name:** Hesham Raza (17 y/o, Mumbai, India — Google Gemini Student Ambassador)
- **LinkedIn:** [linkedin.com/in/ansariheshamraza](https://www.linkedin.com/in/ansariheshamraza)
- **GitHub:** [github.com/ansariheshamraza](https://github.com/ansariheshamraza)
- **Instagram:** [instagram.com/ansariheshamraza](https://www.instagram.com/ansariheshamraza)
