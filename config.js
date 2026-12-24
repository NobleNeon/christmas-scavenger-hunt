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
 *   Stage 1 Piece 1: "MUG"   -> TVVH
 *   Stage 1 Piece 2: "COAT"  -> Q09BVA==
 *   Stage 1 Piece 3: "BOOK"  -> Qk9PSw==
 *   Stage 1 Piece 4: "LAMP"  -> TEFNUA==
 *   Stage 1 Final:   "HOLLY" -> SE9MTFk=
 *   Stage 2:         "NOEL"  -> Tk9FTA==
 *   Stage 3:         "PINE"  -> UElORQ==
 *   Stage 4:         "SLEIGH"-> U0xFSUdI
 */

const HUNT_CONFIG = {
  // General app metadata & intro screen copy
  title: "Christmas Scavenger Hunt",
  subtitle: "Four quick clues between you and your gift.",
  introNote:
    "Set aside about 30–60 minutes. Everything runs right here on your phone with everyday apps — Spotify, Google Maps, and YouTube. Your progress saves automatically, so you can close the tab anytime and pick up where you left off.",
  startButtonText: "Start Hunt",
  footerText: "Made for Christmas Day",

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
      clue: "All pieces found! Put the QR code puzzle together on a flat surface, scan it with your phone camera, and enter the passcode below to unlock Stage 2.",
      inputLabel: "Passcode from the QR code",
      inputPlaceholder: "Enter QR passcode",
      // Optional clue chain: each piece reveals a mini-password to unlock the next clue.
      // Add or remove pieces as needed, or set pieces: [] to skip straight to the QR passcode.
      pieces: [
        {
          id: 1,
          label: "Piece 1",
          clue: "Start where your mornings begin — check near the mugs or the coffee maker for the first QR piece and its mini-password.",
          inputLabel: "Mini-password from Piece 1",
          inputPlaceholder: "Enter mini-password",
          // Demo: "MUG"
          passcodes: ["TVVH"],
          hints: [
            "Open the cabinet right above the kettle or coffee maker.",
            "Look behind the mug you use most often."
          ]
        },
        {
          id: 2,
          label: "Piece 2",
          clue: "Nice find. Next piece: look where everyone drops their jackets, scarves, or keys on the way in.",
          inputLabel: "Mini-password from Piece 2",
          inputPlaceholder: "Enter mini-password",
          // Demo: "COAT"
          passcodes: ["Q09BVA=="],
          hints: [
            "Check near the front entryway closet or coat hooks.",
            "Try peeking inside a winter coat pocket or behind the hooks."
          ]
        },
        {
          id: 3,
          label: "Piece 3",
          clue: "Two down! Your next piece is tucked somewhere quiet, surrounded by pages and spines.",
          inputLabel: "Mini-password from Piece 3",
          inputPlaceholder: "Enter mini-password",
          // Demo: "BOOK"
          passcodes: ["Qk9PSw=="],
          hints: [
            "Head over to the bookshelf or nightstand stack.",
            "Check between the larger hardcovers on the middle shelf."
          ]
        },
        {
          id: 4,
          label: "Piece 4",
          clue: "Last piece! Look close to the softest light in the living room — right near a lamp or side table.",
          inputLabel: "Mini-password from Piece 4",
          inputPlaceholder: "Enter mini-password",
          // Demo: "LAMP"
          passcodes: ["TEFNUA=="],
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
      clue: "This one takes a listen — you can't solve it from the song titles. Open the playlist, jump to each timestamp below, and catch the word sung right at that mark. Pull the requested letter from each word in order to spell the passcode.",
      inputLabel: "Passcode from the lyrics",
      inputPlaceholder: "Enter passcode",
      // Replace with your real Spotify playlist embed & share URLs.
      // Tip: In Spotify, click Share -> Copy link to playlist, then change
      // open.spotify.com/playlist/ID  to  open.spotify.com/embed/playlist/ID
      spotifyEmbedUrl:
        "https://open.spotify.com/embed/playlist/37i9dQZF1DX0Yxoavh5qJV?utm_source=generator&theme=0",
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX0Yxoavh5qJV",
      // Editable list of lyric timestamps (add or remove as many as you like).
      //   track:       Which song to play (e.g. "Track 1" or song name)
      //   timestamp:   Exact time to scrub to (e.g. "0:42")
      //   instruction: Short prompt telling him which word/letter to grab
      //   pickLetter:  Optional scratchpad helper — 1 = 1st letter, 2 = 2nd,
      //                -1 = last letter, or null to disable letter extraction.
      //   (Note: replace these demo timestamps with your real playlist marks!)
      timestampClues: [
        {
          track: "Track 1",
          timestamp: "0:42",
          instruction: "1st letter of the word sung right here",
          pickLetter: 1
        },
        {
          track: "Track 2",
          timestamp: "1:15",
          instruction: "1st letter of the word sung right here",
          pickLetter: 1
        },
        {
          track: "Track 3",
          timestamp: "0:58",
          instruction: "1st letter of the word sung right here",
          pickLetter: 1
        },
        {
          track: "Track 4",
          timestamp: "1:34",
          instruction: "1st letter of the word sung right here",
          pickLetter: 1
        }
      ],
      // Demo: "NOEL"
      passcodes: ["Tk9FTA=="],
      hints: [
        "Open the song in the Spotify app so you can scrub precisely and watch the synced lyrics roll by.",
        "Jot each heard word in the optional scratchpad boxes above — your pulled letters will line up in order."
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
      type: "youtube",
      title: "YouTube Playlist",
      shortLabel: "Videos",
      clue: "One last stop before the gift. Open the playlist below and watch for the hidden word pieced together across the video titles or timestamps. Enter the final passcode to reveal the hiding spot.",
      inputLabel: "Final passcode",
      inputPlaceholder: "Enter final passcode",
      // Replace LIST_ID with your YouTube playlist ID.
      // Leave youtubeEmbedUrl as "" to hide the iframe and rely on the link list.
      youtubeEmbedUrl: "",
      youtubeUrl: "https://www.youtube.com/playlist?list=PL_REPLACE_WITH_YOUR_LIST_ID",
      // Optional clean list of individual video links (shown below the embed if present)
      youtubeLinks: [
        {
          label: "Video 1 — Check the title",
          url: "https://www.youtube.com"
        },
        {
          label: "Video 2 — Pause at 0:15",
          url: "https://www.youtube.com"
        },
        {
          label: "Video 3 — Look in the description",
          url: "https://www.youtube.com"
        }
      ],
      // Demo: "SLEIGH"
      passcodes: ["U0xFSUdI"],
      hints: [
        "Check the pinned clue or first few seconds of each clip before scrubbing ahead.",
        "Combine the letters in playlist order for the final six-letter word."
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
