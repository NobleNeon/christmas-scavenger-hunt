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
 * Passcodes currently set below:
 *   Stage 1 Piece 1: "0040" -> MDA0MA== (also "0:40", "00:40") — F.U.N. Song (N)
 *   Stage 1 Piece 2: "0140" -> MDE0MA== (also "1:40", "01:40") — HOT TO GO! (O)
 *   Stage 1 Piece 3: "0028" -> MDAyOA== (also "0:28", "00:28") — Mercury (E)
 *   Stage 1 Piece 4: "0109" -> MDEwOQ== (also "1:09", "01:09") — Affection (L)
 *   Stage 1 Final:   "HOLLY"  -> SE9MTFk= (demo)
 *   Stage 2:         "NOEL"   -> Tk9FTA==
 *   Stage 3:         "PINE"   -> UElORQ== (demo)
 *   Stage 4:         "PEANUT BUTTER" -> cGVhbnV0IGJ1dHRlcg==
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
      // Optional clue chain: shows one close-up house photo + one code box at a time.
      // Upload your real close-up photos to assets/stage1-spot-1.jpg ... (clean
      // placeholder cards show automatically until you drop them in).
      // TWIST: Set each piece's step code to the matching Stage 2 Spotify timestamp
      // (e.g. "0:42", "1:15", "0:58", "1:34") — written on the paper piece with the QR bit!
      pieces: [
        {
          id: 1,
          label: "Piece 1",
          clue: "Find the spot in this close-up photo around the house. Grab the QR piece hidden there and enter the code written on the paper to unlock the next photo.",
          imagePath: "assets/stage1-spot-1.jpg",
          imageAlt: "Close-up photo clue for Piece 1",
          inputLabel: "Code from Piece 1",
          inputPlaceholder: "Enter code",
          // "0040" (also accepts "0:40" / "00:40") — F.U.N. Song (SpongeBob SquarePants) -> N
          passcodes: ["MDA0MA==", "MDo0MA==", "MDA6NDA="],
          hints: [
            "Tap the photo to zoom in and look closely at the textures, edges, or colors.",
            "Replace this hint in config.js with a quick nudge for Piece 1's room."
          ]
        },
        {
          id: 2,
          label: "Piece 2",
          clue: "Nice find. Hold onto that piece and its code — here's your next close-up photo.",
          imagePath: "assets/stage1-spot-2.jpg",
          imageAlt: "Close-up photo clue for Piece 2",
          inputLabel: "Code from Piece 2",
          inputPlaceholder: "Enter code",
          // "0140" (also accepts "1:40" / "01:40") — HOT TO GO! (Chappell Roan) -> O
          passcodes: ["MDE0MA==", "MTo0MA==", "MDE6NDA="],
          hints: [
            "Tap the photo to zoom in and check the lighting or background angles.",
            "Replace this hint in config.js with a quick nudge for Piece 2's room."
          ]
        },
        {
          id: 3,
          label: "Piece 3",
          clue: "Two down! Track down this next close-up spot around the house.",
          imagePath: "assets/stage1-spot-3.jpg",
          imageAlt: "Close-up photo clue for Piece 3",
          inputLabel: "Code from Piece 3",
          inputPlaceholder: "Enter code",
          // "0028" (also accepts "0:28" / "00:28") — Mercury (chandol) -> E
          passcodes: ["MDAyOA==", "MDoyOA==", "MDA6Mjg="],
          hints: [
            "Think about everyday spots you walk past without really looking closely.",
            "Replace this hint in config.js with a quick nudge for Piece 3's room."
          ]
        },
        {
          id: 4,
          label: "Piece 4",
          clue: "Last piece! Find the spot in this final close-up photo and enter its code.",
          imagePath: "assets/stage1-spot-4.jpg",
          imageAlt: "Close-up photo clue for Piece 4",
          inputLabel: "Code from Piece 4",
          inputPlaceholder: "Enter code",
          // "0109" (also accepts "1:09" / "01:09") — Affection (BoyWithUke) -> L
          passcodes: ["MDEwOQ==", "MTowOQ==", "MDE6MDk="],
          hints: [
            "Replace this hint in config.js with a quick nudge for Piece 4's room."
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
      clue: "The song titles won't help you here — you'll have to listen. You already picked up four clues on those Stage 1 paper pieces. Figure out what they point to in this playlist, listen for the letter sung at each spot, and put them together in order to spell the passcode.",
      inputLabel: "Passcode from the playlist",
      inputPlaceholder: "Enter passcode",
      // Replace with your real Spotify playlist embed & share URLs.
      // Tip: In Spotify, click Share -> Copy link to playlist, then change
      // open.spotify.com/playlist/ID  to  open.spotify.com/embed/playlist/ID
      spotifyEmbedUrl:
        "https://open.spotify.com/embed/playlist/1vcKACIVfYqlT7POumS1iB?utm_source=generator&theme=0",
      spotifyUrl: "https://open.spotify.com/playlist/1vcKACIVfYqlT7POumS1iB",
      // Editable list of track scratchpad cards (add or remove to match Stage 1 pieces).
      //   track:       Which song to play (e.g. "Track 1" or song name)
      //   timestamp:   Leave "" to keep the twist hidden (he uses the Stage 1 paper codes!).
      //                Fill in e.g. "0:40" only if you want the time displayed openly.
      //   instruction: Short prompt telling him what to listen for
      //   pickLetter:  Optional scratchpad helper — 1 = 1st letter, 2 = 2nd,
      //                -1 = last letter, or null to disable letter extraction.
      timestampClues: [
        {
          track: "Track 1",
          timestamp: "",
          instruction: "Letter sung right at your spot",
          pickLetter: 1
        },
        {
          track: "Track 2",
          timestamp: "",
          instruction: "Letter sung right at your spot",
          pickLetter: 1
        },
        {
          track: "Track 3",
          timestamp: "",
          instruction: "Letter sung right at your spot",
          pickLetter: 1
        },
        {
          track: "Track 4",
          timestamp: "",
          instruction: "Letter sung right at your spot",
          pickLetter: 1
        }
      ],
      // Optional: which hint # (1-indexed) should also remind him of the Stage 1
      // codes he entered, in case he misplaced a paper piece. Set null to disable.
      showSavedCodesOnHint: 2,
      // "NOEL"
      passcodes: ["Tk9FTA=="],
      hints: [
        "Look closely at those 4-digit codes printed on your Stage 1 paper pieces. Try splitting them in the middle with a colon — what uses minutes and seconds?",
        "Those Stage 1 codes are timestamps (MM:SS) for Tracks 1–4 in order. Scrub to each time in the Spotify app and listen for the letter sung right there."
      ]
    },
    {
      id: 3,
      type: "maps",
      title: "Google Maps",
      shortLabel: "Street View",
      clue: "Tap below to drop straight into Street View on the road. Look around for the street sign or landmark nearby and enter that word as the passcode.",
      inputLabel: "Word or number from the location",
      inputPlaceholder: "Enter passcode",
      // Optional live Street View embed right inside the page (no API key needed):
      // In Google Maps Street View, click ⋮ -> Share or embed image -> Embed a map,
      // then paste ONLY the src="https://www.google.com/maps/embed?pb=..." URL below.
      mapsEmbedUrl: "",
      // Optional static screenshot (leave "" to just use Street View directly).
      mapsImagePath: "",
      mapsImageAlt: "Street View clue screenshot",
      // Official Street View panorama link — opens directly on the road!
      // Swap viewpoint=LAT,LNG (and optional heading/pitch) for your real spot.
      mapsUrl:
        "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=45.4215,-75.6972&heading=0&pitch=0&fov=80",
      mapsButtonText: "Open in Street View",
      // Demo: "PINE"
      passcodes: ["UElORQ=="],
      hints: [
        "Pan around and zoom in on the corner street signs or nearby building names.",
        "You only need the single main word (no \"Street\", \"Ave\", or punctuation)."
      ]
    },
    {
      id: 4,
      type: "image_clue",
      title: "Final Clue",
      shortLabel: "Final Clue",
      clue: "Look closely at the image below — the final passcode is hidden right inside it. Tap the image to zoom in if you need a better look, figure out what it says, and enter it below to finish.",
      inputLabel: "Final passcode",
      inputPlaceholder: "Enter final passcode",
      imagePath: "assets/final-clue.jpg",
      imageAlt: "Hidden final clue image",
      // Base64-encoded accepted answers (case-insensitive, trimmed):
      // "peanut butter" -> cGVhbnV0IGJ1dHRlcg==
      // "peanutbutter"  -> cGVhbnV0YnV0dGVy
      passcodes: ["cGVhbnV0IGJ1dHRlcg==", "cGVhbnV0YnV0dGVy"],
      hints: [
        "Don't just squint at the image — try filtering out the cyan and green noise.",
        "Turn on a red color filter (for example, your phone's Accessibility → Color Filters, or hold a red tint over the screen) to read the two hidden words."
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
