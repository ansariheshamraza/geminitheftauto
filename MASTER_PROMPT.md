# Master Prompt — Gemini X GamerZ: Gemini Theft Auto

Use this prompt to recreate or extend the complete **Gemini Theft Auto** 3D racing game in a single self-contained HTML file (`gta.html`) with a Google Apps Script leaderboard backend (`backend/app script.txt`).

---

## Prompt

> Build a complete, single-file 3D browser racing game (`gta.html`) using **Three.js (r128 CDN)**, inspired by *Grand Theft Auto 6 (GTA 6)*, branded at the top of the home screen as **Gemini X GamerZ — Gemini Theft Auto**.
>
> ### 1. Core Gameplay, Physics & Tracks
> - **On-Foot + Vehicle Gameplay:** The player spawns on foot in an articulated 3D human character rig, walks to their selected vehicle, and presses **Drive** (`F` or on-screen Action button) to board and start the race. Players can also exit/re-enter their vehicle during the race.
> - **5 Closed-Loop Themed Circuits (`MAPS_DATA`):**
>   1. *Metro City Loop* (`0` coins)
>   2. *Ocean Bridge* (`20` coins)
>   3. *Desert Canyon* (`80` coins)
>   4. *Alpine Mountain* (`140` coins)
>   5. *Velocity Dragway* (`250` coins)
> - **Smart AI Rivals (1–4 Opponents, Easy & Hard):** AI bots walk to their vehicles on race start, follow spline waypoints, dodge barriers, collect track coins, and have floating `THREE.Sprite` country tags (`<flag> <Country Name>`) above them. Display a gold `(YOU) <flag> <Country>` floating badge above the player's vehicle/character.
> - **Controls & HUD:** Desktop keyboard (`WASD` / `Arrow` keys, `F` action) + responsive mobile touch controls (joystick/D-pad, steering wheel, gas/brake), live minimap, vehicle dashboard badge, position indicator, and Web Audio procedural sound effects.
>
> ### 2. Vehicles & Mounts (`VEHICLES_DATA`)
> Build 5 distinct 3D models in `buildVehicleMesh(...)` (with customizable paint colors from `COLORS_DATA` and 3-stage speed upgrades from `UPGRADES_DATA`):
> 1. *Nano City Compact* (`0` ⭐)
> 2. *Velocity Superbike* (`60` ⭐)
> 3. *Metro Transport Bus* (`120` ⭐)
> 4. *Desert Camel* (`230` ⭐) — 3D dromedary camel with hump, curved neck, head, ears, hooves, and a gold-trimmed saddle & bridle colored by the player's selected paint.
> 5. *Formula One F1 GP* (`500` ⭐)
>
> ### 3. Playable Characters (`CHARACTERS_DATA`)
> Build an articulated human rig (`buildArticulatedHuman` + `animateHumanoidRig`) with jointed arms, legs, torso, and head, supporting embedded base64 `faceTexture` planes (with per-character `faceCrop`) and transparent `chestLogoTexture` decals (for `file://` compatibility):
> 1. *Techno Gamerz* (`0` 🪙, starter) — Yellow hoodie, embedded face texture, and gold `TG` shield logo on chest (outer black background stripped via corner flood-fill).
> 2. *F1 Champion Driver* (`100` 🪙) — Red racing suit and visor helmet.
> 3. *Habibi Dubai* (`200` 🪙) — Crisp white thobe with lower robe skirt, procedurally generated pink-and-white checkered ghutra with black double-ring agal, 3D beard/mustache, and thin-rimmed round glasses (no photo on face).
> 4. *MrBeast* (`300` 🪙) — Blue pullover hoodie with hood collar/drawstrings, embedded face texture, and white-stripped MrBeast panther chest logo.
> 5. *iShowSpeed* (`500` 🪙) — Black leather jacket, gold chain & cyan-gem pendant, gold earrings, voluminous curly afro (positioned on top/back so it frames the face), and embedded face texture.
>
> ### 4. Visual 3D Showroom & Shop (`renderShop()`)
> - Include a live rotating 3D showroom turntable (`showroomRenderer`) with tabs for **5 Vehicles**, **Characters**, **Paint Colors**, and **Speed Tuning**.
> - Support previewing both vehicles (`updateShowroomModel`) and animated characters (`updateShowroomCharacter`) with dynamic stat bars (`SPEED`/`HANDLING` for vehicles, `RUN SPD`/`STYLE` for characters).
>
> ### 5. Profile, Custom Country, Referral & Dual Leaderboards
> - **Profile Onboarding:** Racer Name + Country selector with a `🌐 Other (Enter Country)` option that reveals a custom country text input.
> - **Economy & Security:** Set `DEV_UNLOCK_ALL = false` and default `coins: 0, points: 0`. Sign `localStorage` saves with `computeSaveSignature` (covering `playerId`, `coins`, `points`, `referrals`, `referredBy`, `completedRaces`, `unlockedMaps`, `unlockedVehicles`, `unlockedCharacters`, `unlockedColors`, `selectedCharacter`, `selectedVehicle`, `speedLevel`). Validate `executePurchase` costs, clear stale race-finish timers on restart/exit, and enforce ordered spline progress gates (`halfwayReached` + `checkpointReached`) to prevent track-cutting.
> - **Global Top 100 Leaderboards & Referrals:** Dual tabs (*Top 100 Racers* & *Top 100 Referrers*), `?ref=` invite link attribution, and XSS-safe HTML escaping.
> - **Google Apps Script Backend (`backend/app script.txt`):** `doGet`/`doPost` with `LockService`, `playerId` regex validation, 15s `CacheService` rate limiting per player, per-submission point/coin delta caps (`60` pts / `40` coins), and spreadsheet formula-injection sanitization.
>
> ### 6. Support Developer Page (`screen-support`)
> - Add a **Support Developer** button on the home screen opening a dedicated page featuring:
>   - Developer bio: **Hesham Raza** (17 y/o science student at Mithibai College, Mumbai, India; Google Gemini Student Ambassador; built *Gemini Theft Auto* using Gemini to test Gemini Hydrogen capabilities; founder of *RachnaX AI* & co-lead of *Kisaan App*).
>   - Clickable social profile pills with SVG icons for **LinkedIn**, **GitHub**, and **Instagram** (username `ansariheshamraza`).
>   - Selectable **₹10 / ₹50 / ₹100** UPI QR code buttons with styled active state and an **Active QR indicator** pill + corner badge.
>   - A **"I've Scanned / Paid — Show Contact Info"** button that reveals WhatsApp **`+91 81049 40907`** with direct chat and copy buttons.
