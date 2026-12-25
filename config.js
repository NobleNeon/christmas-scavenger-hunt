/**
 * Christmas Scavenger Hunt — Centralized Configuration
 * -----------------------------------------------------------------------------
 * Edit everything below to customize your scavenger hunt in ~2 minutes.
 *
 * HOW TO ENCODE PASSCODES (Base64):
 * Passcodes are stored Base64-encoded so answers aren't immediately readable
 * in plain sight. Matching is case-insensitive and ignores leading/trailing spaces,
 * so encode your answer in UPPERCASE (or lowercase) — either works.
 *
 *   Browser DevTools Console:
 *     btoa("MY ANSWER".trim().toLowerCase())
 *
 *   macOS / Linux Terminal:
 *     printf "my answer" | base64
 *
 *   Windows PowerShell:
 *     [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("my answer"))
 *
 * Demo passcodes currently set below (replace these before sharing!):
 *   Stage 1 Piece 1: "0:42"   -> MDo0Mg== (also accepts "00:42" -> MDA6NDI=)
 *   Stage 1 Piece 2: "1:15"   -> MToxNQ== (also accepts "01:15" -> MDE6MTU=)
 *   Stage 1 Piece 3: "0:58"   -> MDo1OA== (also accepts "00:58" -> MDA6NTg=)
 *   Stage 1 Piece 4: "1:34"   -> MTozNA== (also accepts "01:34" -> MDE6MzQ=)
 *   Stage 1 Final:   "HOLLY"  -> SE9MTFk=
 *   Stage 2:         "NOEL"   -> Tk9FTA==
 *   Stage 3:         "PINE"   -> UElORQ==
 *   Stage 4:         "SLEIGH" -> U0xFSUdI
 */

const HUNT_CONFIG = {
  // General app metadata & intro screen copy
  title: "Christmas Scavenger Hunt",
  subtitle: "Four quick clues between you and your gift.",
  introNote:
    "Set aside about 45–60 minutes. Everything runs right here on your phone with everyday apps — Spotify, Google Maps, and a quick hunt around the house. Your progress saves automatically, so you can close the tab anytime and pick up where you left off.",
  startButtonText: "Start Hunt",
  footerText: "Made for Christmas Day",

  // Optional Admin Panel passcode (Base64-encoded; set to "" to hide the Admin link).
  // Current passcode: "4269" -> "NDI2OQ=="
  adminPasscode: "NDI2OQ==",

  // Optional casual messages shown when an answer is wrong
  wrongAnswerMessages: [
    "Nope, try again.",
    "Not quite — double-check the clue.",
    "Close, maybe? Give it another shot.",
    "Hmm, that's not it. Check spelling and try again."
  ],

  // ---------------------------------------------------------------------------
  // The 4 Stages
  // ---------------------------------------------------------------------------
  stages: [
    {
      id: 1,
      type: "qr",
      title: "QR Code Jigsaw",
      shortLabel: "QR Puzzle",
      clue: "All pieces found! Put the QR code puzzle together on a flat surface, then scan it right here with your camera (or type the passcode manually) to unlock Stage 2.",
      inputLabel: "Passcode from the QR code",
      inputPlaceholder: "Enter QR passcode",
      // Optional clue chain: each printed piece has a step code that unlocks the next clue.
      // TWIST: Set each piece's step code to the matching Stage 2 Spotify timestamp
      // (e.g. "0:42", "1:15", "0:58", "1:34") — keep the wording generic so he figures
      // out later that they're timestamps!
      pieces: [
        {
          id: 1,
          label: "Piece 1",
          clue: "Start where your mornings begin — check near the mugs or the coffee maker for the first QR piece and the code written on it.",
          inputLabel: "Code from Piece 1",
          inputPlaceholder: "Enter code",
          // Demo: "0:42" or "00:42"
          passcodes: ["MDo0Mg==", "MDA6NDI="],
          hints: [
            "Open the cabinet right above the kettle or coffee maker.",
            "Look behind the mug you use most often."
          ]
        },
        {
          id: 2,
          label: "Piece 2",
          clue: "Nice find. Hold onto that piece and its code — next, look where everyone drops their jackets, scarves, or keys on the way in.",
          inputLabel: "Code from Piece 2",
          inputPlaceholder: "Enter code",
          // Demo: "1:15" or "01:15"
          passcodes: ["MToxNQ==", "MDE6MTU="],
          hints: [
            "Check near the front entryway closet or coat hooks.",
            "Try peeking inside a winter coat pocket or behind the hooks."
          ]
        },
        {
          id: 3,
          label: "Piece 3",
          clue: "Two down! Your next piece is tucked somewhere quiet, surrounded by pages and spines.",
          inputLabel: "Code from Piece 3",
          inputPlaceholder: "Enter code",
          // Demo: "0:58" or "00:58"
          passcodes: ["MDo1OA==", "MDA6NTg="],
          hints: [
            "Head over to the bookshelf or nightstand stack.",
            "Check between the larger hardcovers on the middle shelf."
          ]
        },
        {
          id: 4,
          label: "Piece 4",
          clue: "Last piece! Look close to the softest light in the living room — right near a lamp or side table.",
          inputLabel: "Code from Piece 4",
          inputPlaceholder: "Enter code",
          // Demo: "1:34" or "01:34"
          passcodes: ["MTozNA==", "MDE6MzQ="],
          hints: [
            "Check underneath the lamp base or inside the side-table drawer."
          ]
        }
      ],
      // Base64-encoded accepted answers for the assembled QR code (case-insensitive, trimmed)
      // Demo: "HOLLY"
      passcodes: ["SE9MTFk="],
      hints: [
        "Lay the pieces on a light, flat surface with no glare so your camera reads the QR code cleanly.",
        "If your camera won't scan right away, step back slightly and line up the three corner squares."
      ]
    },
    {
      id: 2,
      type: "spotify",
      title: "Spotify Playlist",
      shortLabel: "Playlist",
      clue: "The song titles won't help you here — you'll have to listen. You already picked up four clues on those Stage 1 paper pieces. Figure out what they point to in this playlist, catch the word sung at each spot, and pull the requested letter in order to spell the passcode.",
      inputLabel: "Passcode from the playlist",
      inputPlaceholder: "Enter passcode",
      // Replace with your real Spotify playlist embed & share URLs.
      // Tip: In Spotify, click Share -> Copy link to playlist, then change
      // open.spotify.com/playlist/ID  to  open.spotify.com/embed/playlist/ID
      spotifyEmbedUrl:
        "https://open.spotify.com/embed/playlist/37i9dQZF1DX0Yxoavh5qJV?utm_source=generator&theme=0",
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX0Yxoavh5qJV",
      // Editable list of track scratchpad cards (add or remove to match Stage 1 pieces).
      //   track:       Which song to play (e.g. "Track 1" or song name)
      //   timestamp:   Leave "" to keep the twist hidden (he uses the Stage 1 paper codes!).
      //                Fill in e.g. "0:42" only if you want the time displayed openly.
      //   instruction: Short prompt telling him which word/letter to grab
      //   pickLetter:  Optional scratchpad helper — 1 = 1st letter, 2 = 2nd,
      //                -1 = last letter, or null to disable letter extraction.
      timestampClues: [
        {
          track: "Track 1",
          timestamp: "",
          instruction: "1st letter of the word sung at your spot",
          pickLetter: 1
        },
        {
          track: "Track 2",
          timestamp: "",
          instruction: "1st letter of the word sung at your spot",
          pickLetter: 1
        },
        {
          track: "Track 3",
          timestamp: "",
          instruction: "1st letter of the word sung at your spot",
          pickLetter: 1
        },
        {
          track: "Track 4",
          timestamp: "",
          instruction: "1st letter of the word sung at your spot",
          pickLetter: 1
        }
      ],
      // Optional: which hint # (1-indexed) should also remind him of the Stage 1
      // codes he entered, in case he misplaced a paper piece. Set null to disable.
      showSavedCodesOnHint: 2,
      // Demo: "NOEL"
      passcodes: ["Tk9FTA=="],
      hints: [
        "Look closely at the format of the codes printed on your Stage 1 paper pieces (X:XX). Think about what uses minutes and seconds.",
        "Those Stage 1 codes are timestamps for Tracks 1–4 in order. Scrub to each time in the Spotify app (with synced lyrics on) and grab the word sung right there."
      ]
    },
    {
      id: 3,
      type: "maps",
      title: "Google Maps",
      shortLabel: "Street View",
      clue: "Recognize this spot? Tap the image to zoom in, or jump into Google Maps to look around. Find the name of the street sign or landmark nearby and enter that word as the passcode.",
      inputLabel: "Word or number from the location",
      inputPlaceholder: "Enter passcode",
      // Upload your screenshot to assets/maps-clue.jpg (a clean placeholder card
      // displays automatically if the file isn't uploaded yet).
      mapsImagePath: "assets/maps-clue.jpg",
      mapsImageAlt: "Street View clue screenshot",
      mapsUrl: "https://maps.google.com/?q=45.4215,-75.6972",
      // Demo: "PINE"
      passcodes: ["UElORQ=="],
      hints: [
        "Pay attention to the building colors and corner street signs — they narrow down the block quickly.",
        "You only need the single main word (no \"Street\", \"Ave\", or punctuation)."
      ]
    },
    {
      id: 4,
      type: "cipher_vault",
      title: "The Hidden Lock",
      shortLabel: "Final Lock",
      clue: "One last hunt around the house. Each close-up photo below matches a hidden spot with a printed clue card. Use the Color Light tool in a dim room to uncover the letter hidden on each card, enter all six below, then spin the Letter Shifter with the right key to unlock the final passcode.",
      inputLabel: "Final passcode",
      inputPlaceholder: "Enter final passcode",
      // Upload your close-up/weird-angle photos to assets/final-spot-1.jpg ...
      // (Clean placeholder cards display automatically until you upload them.)
      // Use print-stage4-clues.html to generate matching camouflaged color-filter cards!
      //
      // Demo card letters (for final passcode "SLEIGH" shifted forward by +6):
      //   Stage 1 Piece 1 code = "0:42" -> 0 + 4 + 2 = 6 (shift key!)
      //   Encrypted cards: Y, R, K, O, M, N  --shift back 6-->  S, L, E, I, G, H
      photoClues: [
        {
          id: 1,
          label: "Spot 1",
          hint: "Photo clue",
          imagePath: "assets/final-spot-1.jpg"
        },
        {
          id: 2,
          label: "Spot 2",
          hint: "Photo clue",
          imagePath: "assets/final-spot-2.jpg"
        },
        {
          id: 3,
          label: "Spot 3",
          hint: "Photo clue",
          imagePath: "assets/final-spot-3.jpg"
        },
        {
          id: 4,
          label: "Spot 4",
          hint: "Photo clue",
          imagePath: "assets/final-spot-4.jpg"
        },
        {
          id: 5,
          label: "Spot 5",
          hint: "Photo clue",
          imagePath: "assets/final-spot-5.jpg"
        },
        {
          id: 6,
          label: "Spot 6",
          hint: "Photo clue",
          imagePath: "assets/final-spot-6.jpg"
        }
      ],
      // Optional: which hint # (1-indexed) should show his saved Stage 1 Piece 1 code
      // as a callback reminder (set null to disable).
      showSavedCodesOnHint: 3,
      savedCodesMode: "piece1",
      // Demo: "SLEIGH"
      passcodes: ["U0xFSUdI"],
      hints: [
        "Turn screen brightness to max and dim the room lights: cyan/blue hidden ink turns dark under the Red light, and red/magenta ink turns dark under the Cyan light.",
        "The letters look like gibberish because each one was shifted forward in the alphabet. Your shift key comes from Stage 1 — look back at Piece 1's code (X:XX).",
        "Add the digits of your Stage 1 Piece 1 code together (for example, 0:42 → 0 + 4 + 2 = 6), then set the Letter Shifter to shift back by that number."
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // Final Gift Reveal Screen
  // ---------------------------------------------------------------------------
  finalReveal: {
    heading: "Merry Christmas!",
    subheading: "You solved every clue.",
    locationLabel: "Final Gift Location",
    locationTitle: "Hall Closet — Top Shelf",
    locationDetails:
      "Look behind the extra winter blankets on the top left shelf. There's a dark green bag tucked in the corner with your name on it.",
    // Optional photo of the hiding spot or gift teaser.
    // Put an image at assets/final-gift.jpg to show it, or leave empty "" to hide.
    imagePath: "assets/final-gift.jpg",
    imageAlt: "Final gift hiding spot"
  }
};
