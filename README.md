# Christmas Scavenger Hunt

A mobile-first, interactive 4-stage Christmas scavenger hunt built with pure HTML5, CSS3, and Vanilla JavaScript — zero build step, ready to deploy directly to **GitHub Pages**.

## Project Files

- `index.html` — App layout (Intro, Stages 1–4, Final Reveal, zoom lightbox, and reset modal)
- `styles.css` — Dark-mode festive theme with sticky progress bar and mobile-friendly controls
- `config.js` — **Single place to edit all clues, titles, links, hints, and passcodes**
- `app.js` — State persistence (`localStorage`), timer, passcode checking, progressive hints, and confetti
- `assets/` — Place `stage1-spot-1.jpg`…`stage1-spot-4.jpg`, `maps-clue.jpg`, `final-clue.jpg`, and optional `final-gift.jpg` here
- `print-stage4-clues.html` — Optional printable generator for camouflaged Red/Cyan clue cards

---

## Demo Passcodes (for testing)

Replace these in `config.js` before sharing the link:

| Stage | Demo Answer | Base64 Value |
| --- | --- | --- |
| 1 — Piece 1 (printed code / F.U.N. Song) | `0040` *(also `0:40`, `00:40`)* | `MDA0MA==` |
| 1 — Piece 2 (printed code / HOT TO GO!) | `0140` *(also `1:40`, `01:40`)* | `MDE0MA==` |
| 1 — Piece 3 (printed code / Mercury) | `0028` *(also `0:28`, `00:28`)* | `MDAyOA==` |
| 1 — Piece 4 (printed code / Affection) | `0109` *(also `1:09`, `01:09`)* | `MDEwOQ==` |
| 1 — Final QR Code | `HOLLY` | `SE9MTFk=` |
| 2 — Spotify Playlist | `NOEL` | `Tk9FTA==` |
| 3 — Google Maps | `PINE` | `UElORQ==` |
| 4 — Final Clue *(red filter image)* | `PEANUT BUTTER` *(or `PEANUTBUTTER`)* | `cGVhbnV0IGJ1dHRlcg==` *(or `cGVhbnV0YnV0dGVy`)* |

Answers are checked **case-insensitively** with leading/trailing spaces trimmed.

---

## 1. Customizing `config.js`

Open `config.js` and update:

1. **Title & Intro Copy** — `title`, `subtitle`, `introNote`, `startButtonText`, and `footerText`.
2. **Clues & Hints** — For each stage (`1` to `4`), edit `title`, `clue`, and the `hints` array (add 1 or more progressive hints).
   - **Stage 1 → Stage 2 Twist (`pieces`):** Shows **one close-up house photo** (`assets/stage1-spot-1.jpg` … `stage1-spot-4.jpg`) and **one code box** at a time. Each printed QR piece carries a step code that doubles as a **Spotify timestamp** for Stage 2 (e.g. `0:42`). Enter those Base64-encoded timestamps in Stage 1's `pieces[].passcodes` (include both `"0:42"` and `"00:42"` for times under a minute). Once all pieces are found, he can tap **Scan QR Code** to scan the assembled QR code directly in the browser with his camera (works on iOS & Android, with a **Scan from Photo** fallback and manual passcode input). Make the QR code encode the exact Stage 1 passcode text (e.g. `HOLLY`).
3. **Passcodes (Base64 encoded)** — Encode your real answers so they aren't sitting in plain text in the source:
   - **Browser Console (F12):**
     ```js
     btoa("YOUR ANSWER".trim().toLowerCase())
     ```
   - **macOS / Linux Terminal:**
     ```bash
     printf "your answer" | base64
     ```
   - **Windows PowerShell:**
     ```powershell
     [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("your answer"))
     ```
   Paste the output into that stage's `passcodes` array (you can include multiple accepted answers if helpful).
4. **Media Links & Embeds:**
   - **Stage 2 (Spotify):** Update `spotifyUrl` with your playlist share link (for `spotifyEmbedUrl`, replace `/playlist/` with `/embed/playlist/`). In `timestampClues`, leave `timestamp: ""` so the twist stays hidden — he has to figure out that his Stage 1 paper codes are the timestamps! (If he reveals Hint 2, the app also reminds him of the Stage 1 codes he typed in case he lost a scrap of paper; set `showSavedCodesOnHint: null` to turn that off.) Set `pickLetter` to `1` (first letter), `2` (second), `-1` (last), or `null` to skip letter extraction.
   - **Stage 3 (Google Maps):** `mapsUrl` uses the official `map_action=pano` Street View link so tapping **Open in Street View** drops him straight onto the road (just swap `viewpoint=LAT,LNG` for your real coordinates). Optionally paste a Street View embed `src` URL into `mapsEmbedUrl` to show it live inside the page, or set `mapsImagePath` for a static screenshot.
   - **Stage 4 (Final Clue):** Displays `assets/final-clue.jpg` uncropped and tappable to zoom (with no built-in filter button so he has to turn on a red color filter himself). Update `imagePath` or `passcodes` in `config.js` to swap it anytime.
5. **Final Gift Reveal:** Edit `finalReveal.locationTitle`, `finalReveal.locationDetails`, and optionally drop a photo at `assets/final-gift.jpg` (or set `imagePath: ""` to hide it).

---

## 2. Deploying to GitHub Pages

1. Push all files (`index.html`, `styles.css`, `app.js`, `config.js`, `assets/`, and `README.md`) to a GitHub repository.
2. Open the repository on GitHub and go to **Settings** → **Pages** (in the left sidebar).
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Choose your branch (e.g. `main`) and folder **`/ (root)`**, then click **Save**.
5. Wait ~1 minute and refresh the Pages settings page — GitHub will display your live URL:
   `https://<your-username>.github.io/<repo-name>/`

> **Tips:**
> - To clear test progress on your phone, tap **Reset** in the footer and confirm.
> - Tap **Admin** in the footer (passcode configured via `adminPasscode` in `config.js`) to jump straight to any stage/piece or download the Stage 4 coloured clue cards as a PNG. Set `adminPasscode: ""` to hide the Admin link completely.
