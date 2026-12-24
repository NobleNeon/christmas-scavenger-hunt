# Christmas Scavenger Hunt

A mobile-first, interactive 4-stage Christmas scavenger hunt built with pure HTML5, CSS3, and Vanilla JavaScript — zero build step, ready to deploy directly to **GitHub Pages**.

## Project Files

- `index.html` — App layout (Intro, Stages 1–4, Final Reveal, zoom lightbox, and reset modal)
- `styles.css` — Dark-mode festive theme with sticky progress bar and mobile-friendly controls
- `config.js` — **Single place to edit all clues, titles, links, hints, and passcodes**
- `app.js` — State persistence (`localStorage`), timer, passcode checking, progressive hints, and confetti
- `assets/` — Place `maps-clue.jpg` (Stage 3 screenshot) and optional `final-gift.jpg` here

---

## Demo Passcodes (for testing)

Replace these in `config.js` before sharing the link:

| Stage | Demo Answer | Base64 Value |
| --- | --- | --- |
| 1 — Piece 1 (mini-password) | `MUG` | `TVVH` |
| 1 — Piece 2 (mini-password) | `COAT` | `Q09BVA==` |
| 1 — Piece 3 (mini-password) | `BOOK` | `Qk9PSw==` |
| 1 — Piece 4 (mini-password) | `LAMP` | `TEFNUA==` |
| 1 — Final QR Code | `HOLLY` | `SE9MTFk=` |
| 2 — Spotify Playlist | `NOEL` | `Tk9FTA==` |
| 3 — Google Maps | `PINE` | `UElORQ==` |
| 4 — YouTube Playlist | `SLEIGH` | `U0xFSUdI` |

Answers are checked **case-insensitively** with leading/trailing spaces trimmed.

---

## 1. Customizing `config.js`

Open `config.js` and update:

1. **Title & Intro Copy** — `title`, `subtitle`, `introNote`, `startButtonText`, and `footerText`.
2. **Clues & Hints** — For each stage (`1` to `4`), edit `title`, `clue`, and the `hints` array (add 1 or more progressive hints).
   - **Stage 1 Clue Chain (`pieces`):** Each piece has its own `clue`, Base64 `passcodes` (mini-password found with that piece), and optional `hints`. Entering the right mini-password unlocks the next piece's clue. Add or remove entries in `pieces` as needed — once all pieces are found, the player enters the final QR code passcode to unlock Stage 2.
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
   - **Stage 2 (Spotify):** Update `spotifyUrl` with your playlist share link (for `spotifyEmbedUrl`, replace `/playlist/` with `/embed/playlist/`). Then edit `timestampClues` with each song's `track`, exact `timestamp` (e.g. `"0:42"`), `instruction`, and optional `pickLetter` (`1` = first letter, `2` = second letter, `-1` = last letter, or `null` to skip letter extraction). Players get an optional saved scratchpad to jot down each heard word before entering the final passcode.
   - **Stage 3 (Google Maps):** Save your Street View screenshot to `assets/maps-clue.jpg` (or change `mapsImagePath`) and update `mapsUrl` with your map link.
   - **Stage 4 (YouTube):** Set `youtubeUrl` to your playlist URL. Set `youtubeEmbedUrl` to `https://www.youtube.com/embed/videoseries?list=YOUR_LIST_ID` (or leave it `""` to show just the clean `youtubeLinks` list).
5. **Final Gift Reveal:** Edit `finalReveal.locationTitle`, `finalReveal.locationDetails`, and optionally drop a photo at `assets/final-gift.jpg` (or set `imagePath: ""` to hide it).

---

## 2. Deploying to GitHub Pages

1. Push all files (`index.html`, `styles.css`, `app.js`, `config.js`, `assets/`, and `README.md`) to a GitHub repository.
2. Open the repository on GitHub and go to **Settings** → **Pages** (in the left sidebar).
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Choose your branch (e.g. `main`) and folder **`/ (root)`**, then click **Save**.
5. Wait ~1 minute and refresh the Pages settings page — GitHub will display your live URL:
   `https://<your-username>.github.io/<repo-name>/`

> **Tip:** To clear test progress on your phone, tap **Reset** in the footer and confirm.
