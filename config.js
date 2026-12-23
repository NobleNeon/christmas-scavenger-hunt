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
 *   Stage 1: "HOLLY"   -> SE9MTFk=
 *   Stage 2: "NOEL"    -> Tk9FTA==
 *   Stage 3: "PINE"    -> UElORQ==
 *   Stage 4: "SLEIGH"  -> U0xFSUdI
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
      clue: "Pieces of a QR code are hidden around the house. Track them down, assemble the puzzle on a flat surface, and scan it with your camera to uncover the first passcode.",
      inputLabel: "Passcode from the QR code",
      inputPlaceholder: "Enter passcode",
      // Base64-encoded accepted answers (case-insensitive, trimmed)
      // Demo: "HOLLY"
      passcodes: ["SE9MTFk="],
      hints: [
        "There are pieces tucked near places where coats, mugs, or blankets hang out.",
        "Lay the pieces on a light, flat surface with no glare so your camera reads the QR code cleanly."
      ]
    },
    {
      id: 2,
      type: "spotify",
      title: "Spotify Playlist",
      shortLabel: "Playlist",
      clue: "Open this holiday playlist and take a close look at the track order. Read the first letter of each song title from top to bottom to spell out the next passcode.",
      inputLabel: "Passcode from the playlist",
      inputPlaceholder: "Enter passcode",
      // Replace with your real Spotify playlist embed & share URLs.
      // Tip: In Spotify, click Share -> Copy link to playlist, then change
      // open.spotify.com/playlist/ID  to  open.spotify.com/embed/playlist/ID
      spotifyEmbedUrl:
        "https://open.spotify.com/embed/playlist/37i9dQZF1DX0Yxoavh5qJV?utm_source=generator&theme=0",
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX0Yxoavh5qJV",
      // Demo: "NOEL"
      passcodes: ["Tk9FTA=="],
      hints: [
        "You don't have to listen to every track — just scan the tracklist in order.",
        "Take the first letter of each song title to form a four-letter festive word."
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
