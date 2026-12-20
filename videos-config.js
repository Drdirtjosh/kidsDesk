// ============================================================================
// kidsDesk Walkthroughs & Commercials — Editable Master Script & Video Config
// ----------------------------------------------------------------------------
// 100% REAL kidsDesk APP • Fluent Unhyphenated "Orbee" Prosody • 50Hz Waveform Expressions
//
// HOW TO EDIT ANY VIDEO:
//   1. Every video has a clear `id` (e.g. "wt-00-opening-walkthrough"),
//      `numberLabel`, `title`, `chapters` (which real app chapters 0..6 run),
//      `orbColor` ("ocean" blue default), and `beats` (`lineIndex` 0..12).
//   2. Edit `voiceLine` or `caption` on any beat to update the exact words
//      Orbie speaks in one undivided, fluent breath while guiding the real app!
// ============================================================================

window.KIDSDESK_VIDEOS_CONFIG = [
  // ==========================================================================
  // 90-SECOND COMPLETE OPENING WALKTHROUGH (ALL 7 REAL PARTS, 13 FLUENT BEATS)
  // ==========================================================================
  {
    id: "wt-00-opening-walkthrough",
    numberLabel: "90s OPENING WALKTHROUGH",
    category: "walkthrough",
    title: "Welcome to kidsDesk — Complete 90-Second Guided Walkthrough",
    targetAudience: "Kids & Families — Full 90s Real-App Tour (With All New Features)",
    summary: "Starts with 'Hi, welcome to kidsDesk!' and smoothly tours your entire real app in ~90 seconds: always-listening voice, brass magnifying glass, Draw Orbie, Paint star & Undo, Kids Library bookcase & 2-page reader, Create a Book & unfolding Sunday Comic, Math, Lesson Packs & 3x3=9 Solar Calculator, cubby hacky sack (Orbie's Math fractions & video breaks), 3D voice gameBox, and Parent Controls (Pack My Desk offline & Bedtime Mode).",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [0, 1, 2, 3, 4, 5, 6],
    maxSeconds: 95,
    beats: [
      {
        lineIndex: 0,
        label: "1. Welcome & Always-Listening Desk",
        caption: "Hi, welcome to kidsDesk! I'm Orbie, and whenever I'm not talking I'm already listening, or slide the magnifying glass over any item to jump right in.",
        voiceLine: "Hi, welcome to kidsDesk! I'm Orbie, and whenever I'm not talking I'm already listening, or slide the magnifying glass over any item to jump right in."
      },
      {
        lineIndex: 1,
        label: "2. Draw Orbie & Family Voices",
        caption: "In Draw Orbie, pick face parts, stickers, and glow colors, or build a parent or grandparent's voice.",
        voiceLine: "In Draw Orbie, pick face parts, stickers, and glow colors, or build a parent or grandparent's voice."
      },
      {
        lineIndex: 2,
        label: "3. Crayons to Paint & Coloring Pages",
        caption: "Slide the magnifying glass to your crayons to open Paint, tap palette colors, or trace any photo into a coloring page.",
        voiceLine: "Slide the magnifying glass to your crayons to open Paint, tap palette colors, or trace any photo into a coloring page."
      },
      {
        lineIndex: 3,
        label: "4. Voice Star Drawing & Undo",
        caption: "Ask me by voice to switch colors, draw a star right on your page like this, or undo in one tap.",
        voiceLine: "Ask me by voice to switch colors, draw a star right on your page like this, or undo in one tap."
      },
      {
        lineIndex: 4,
        label: "5. Kids Library Bookcase",
        caption: "Move the magnifying glass over Kids Library to zoom into the paint-splattered bookcase of Doctor Dirt books and illustrated tales.",
        voiceLine: "Move the magnifying glass over Kids Library to zoom into the paint-splattered bookcase of Doctor Dirt books and illustrated tales."
      },
      {
        lineIndex: 5,
        label: "6. 3D Book Pullout & 2-Page Reader",
        caption: "Pull any book off the shelf, open two full pages, and tap Read to listen and follow along out loud.",
        voiceLine: "Pull any book off the shelf, open two full pages, and tap Read to listen and follow along out loud."
      },
      {
        lineIndex: 6,
        label: "7. Make Storybooks & Coloring Books",
        caption: "Bring the magnifying glass to the open book to make storybooks and coloring books by voice that save onto your shelf.",
        voiceLine: "Bring the magnifying glass to the open book to make storybooks and coloring books by voice that save onto your shelf."
      },
      {
        lineIndex: 7,
        label: "8. Unfolding 6-Panel Sunday Comic",
        caption: "You can also make Sunday comic strips that unfold on the table and pan from box to box as I read.",
        voiceLine: "You can also make Sunday comic strips that unfold on the table and pan from box to box as I read."
      },
      {
        lineIndex: 8,
        label: "9. Math, Reading, Packs & Curiosity",
        caption: "Slide onto the calculator for Math, Reading, and Lesson Packs, where solving quick questions unlocks deep curiosity answers on any topic.",
        voiceLine: "Slide onto the calculator for Math, Reading, and Lesson Packs, where solving quick questions unlocks deep curiosity answers on any topic."
      },
      {
        lineIndex: 9,
        label: "10. 3x3=9 Solar Block Calculator",
        caption: "Next door on the Solar Calculator, keys speak right away and show three groups of three beside the nine.",
        voiceLine: "Next door on the Solar Calculator, keys speak right away and show three groups of three beside the nine."
      },
      {
        lineIndex: 10,
        label: "11. Hacky Sack: Orbie's Math & Fractions",
        caption: "Down in your cubby, slide over the hacky sack for Orbie's Math to slice fraction pies by hand and unlock cartoon video breaks.",
        voiceLine: "Down in your cubby, slide over the hacky sack for Orbie's Math to slice fraction pies by hand and unlock cartoon video breaks."
      },
      {
        lineIndex: 11,
        label: "12. 3D Voice gameBox Arcade",
        caption: "Right beside it, open gameBox to play 3D voice-controlled learning games and classic arcade cabinets.",
        voiceLine: "Right beside it, open gameBox to play 3D voice-controlled learning games and classic arcade cabinets."
      },
      {
        lineIndex: 12,
        label: "13. Parent Controls, Offline Pack & Bedtime",
        caption: "And in Parent Controls, pack lessons for offline trips, speak through me at bedtime, or pick which games appear. Have fun!",
        voiceLine: "And in Parent Controls, pack lessons for offline trips, speak through me at bedtime, or pick which games appear. Have fun!"
      }
    ]
  },

  // ==========================================================================
  // SECTION 01: DESK, ALWAYS-LISTENING & DRAW ORBIE
  // ==========================================================================
  {
    id: "wt-01-desk-and-draw-orbie",
    numberLabel: "WALKTHROUGH 01",
    category: "walkthrough",
    title: "Welcome Desk, Always-Listening Voice & Draw Orbie",
    targetAudience: "Section 1 — Desk Navigation & Character Customization",
    summary: "Glides the brass magnifying glass across your desk items and opens Draw Orbie live to pick mouths, two-eye presets, stickers, glow colors, and family voices.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [0],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 0,
        label: "1. Welcome & Magnifying Glass",
        caption: "Hi, welcome to kidsDesk! I'm Orbie, and whenever I'm not talking I'm already listening, or slide the magnifying glass over any item to jump right in.",
        voiceLine: "Hi, welcome to kidsDesk! I'm Orbie, and whenever I'm not talking I'm already listening, or slide the magnifying glass over any item to jump right in."
      },
      {
        lineIndex: 1,
        label: "2. Draw Orbie & Family Voices",
        caption: "In Draw Orbie, pick face parts, stickers, and glow colors, or build a parent or grandparent's voice.",
        voiceLine: "In Draw Orbie, pick face parts, stickers, and glow colors, or build a parent or grandparent's voice."
      }
    ]
  },

  // ==========================================================================
  // SECTION 02: PAINT STUDIO & PHOTO COLORING PAGES
  // ==========================================================================
  {
    id: "wt-02-paint-studio",
    numberLabel: "WALKTHROUGH 02",
    category: "walkthrough",
    title: "Paint Studio, Photo Coloring Pages & Voice Drawing",
    targetAudience: "Section 2 — Crayons, Coloring Pages & Voice Shapes",
    summary: "Slides the magnifying glass onto Crayons to launch Paint, switches palette colors, opens Make Coloring Page, draws a star by voice, and taps Undo.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [1],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 2,
        label: "1. Paint & Photo Coloring Pages",
        caption: "Slide the magnifying glass to your crayons to open Paint, tap palette colors, or trace any photo into a coloring page.",
        voiceLine: "Slide the magnifying glass to your crayons to open Paint, tap palette colors, or trace any photo into a coloring page."
      },
      {
        lineIndex: 3,
        label: "2. Voice Star & Undo",
        caption: "Ask me by voice to switch colors, draw a star right on your page like this, or undo in one tap.",
        voiceLine: "Ask me by voice to switch colors, draw a star right on your page like this, or undo in one tap."
      }
    ]
  },

  // ==========================================================================
  // SECTION 03: KIDS LIBRARY & 2-PAGE READ-ALOUD
  // ==========================================================================
  {
    id: "wt-03-kids-library",
    numberLabel: "WALKTHROUGH 03",
    category: "walkthrough",
    title: "Kids Library Bookcase, Dr. Dirt Books & 2-Page Read-Aloud",
    targetAudience: "Section 3 — Bookcase Zoom, 3D Book Pullout & Read-Aloud",
    summary: "Zooms into the paint-splattered Kids Library bookcase, scrolls through Dr. Dirt and illustrated tales, pulls The Bird of Paradise off the shelf in 3D, and opens its 2-page spread.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [2],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 4,
        label: "1. Paint-Splattered Bookcase",
        caption: "Move the magnifying glass over Kids Library to zoom into the paint-splattered bookcase of Doctor Dirt books and illustrated tales.",
        voiceLine: "Move the magnifying glass over Kids Library to zoom into the paint-splattered bookcase of Doctor Dirt books and illustrated tales."
      },
      {
        lineIndex: 5,
        label: "2. 3D Pullout & 2-Page Spread",
        caption: "Pull any book off the shelf, open two full pages, and tap Read to listen and follow along out loud.",
        voiceLine: "Pull any book off the shelf, open two full pages, and tap Read to listen and follow along out loud."
      }
    ]
  },

  // ==========================================================================
  // SECTION 04: CREATE A BOOK & UNFOLDING SUNDAY COMIC
  // ==========================================================================
  {
    id: "wt-04-create-book-and-comic",
    numberLabel: "WALKTHROUGH 04",
    category: "walkthrough",
    title: "Make Storybooks, Coloring Books & Unfolding Sunday Comics",
    targetAudience: "Section 4 — Voice Book Maker & Panning Sunday Comics",
    summary: "Opens Create a Book across Picture, Coloring, and Blank Draw pages, then unfolds a 6-panel Sunday Comic strip on the desk and pans box-to-box.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [3],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 6,
        label: "1. Voice Storybook & Coloring Maker",
        caption: "Bring the magnifying glass to the open book to make storybooks and coloring books by voice that save onto your shelf.",
        voiceLine: "Bring the magnifying glass to the open book to make storybooks and coloring books by voice that save onto your shelf."
      },
      {
        lineIndex: 7,
        label: "2. Unfolding Sunday Comic Strip",
        caption: "You can also make Sunday comic strips that unfold on the table and pan from box to box as I read.",
        voiceLine: "You can also make Sunday comic strips that unfold on the table and pan from box to box as I read."
      }
    ]
  },

  // ==========================================================================
  // SECTION 05: MATH, LESSON PACKS, CURIOSITY & 3D SOLAR CALCULATOR
  // ==========================================================================
  {
    id: "wt-05-math-packs-calculator",
    numberLabel: "WALKTHROUGH 05",
    category: "walkthrough",
    title: "Math, Reading, Lesson Packs, Curiosity & Solar Calculator",
    targetAudience: "Section 5 — Earn-Your-Answer Curiosity, Packs & 3x3=9 Blocks",
    summary: "Opens Math, Reading, and Lesson Packs where quick questions unlock curiosity answers, then demonstrates 3 x 3 = 9 on the speaking 3D-block Solar Calculator.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [4],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 8,
        label: "1. Math, Reading, Packs & Curiosity",
        caption: "Slide onto the calculator for Math, Reading, and Lesson Packs, where solving quick questions unlocks deep curiosity answers on any topic.",
        voiceLine: "Slide onto the calculator for Math, Reading, and Lesson Packs, where solving quick questions unlocks deep curiosity answers on any topic."
      },
      {
        lineIndex: 9,
        label: "2. 3x3=9 Solar Calculator",
        caption: "Next door on the Solar Calculator, keys speak right away and show three groups of three beside the nine.",
        voiceLine: "Next door on the Solar Calculator, keys speak right away and show three groups of three beside the nine."
      }
    ]
  },

  // ==========================================================================
  // SECTION 06: CUBBY HACKY SACK (ORBIE'S MATH & SHOW) + 3D VOICE gameBox
  // ==========================================================================
  {
    id: "wt-06-orbies-math-and-gamebox",
    numberLabel: "WALKTHROUGH 06",
    category: "walkthrough",
    title: "Orbie's Math Pie-Slice Fractions, Cartoon Breaks & 3D gameBox",
    targetAudience: "Section 6 — Hacky Sack Fraction Slicing & 3D Voice Arcade",
    summary: "Slides into the cubby hacky sack to open Orbie's Math and the Pie-Slice Fraction Workshop, then launches the 3D voice-controlled gameBox right next door.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [5],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 10,
        label: "1. Hacky Sack: Orbie's Math & Fractions",
        caption: "Down in your cubby, slide over the hacky sack for Orbie's Math to slice fraction pies by hand and unlock cartoon video breaks.",
        voiceLine: "Down in your cubby, slide over the hacky sack for Orbie's Math to slice fraction pies by hand and unlock cartoon video breaks."
      },
      {
        lineIndex: 11,
        label: "2. 3D Voice gameBox",
        caption: "Right beside it, open gameBox to play 3D voice-controlled learning games and classic arcade cabinets.",
        voiceLine: "Right beside it, open gameBox to play 3D voice-controlled learning games and classic arcade cabinets."
      }
    ]
  },

  // ==========================================================================
  // SECTION 07: PARENT DESK CONTROLS, PACK MY DESK OFFLINE & BEDTIME MODE
  // ==========================================================================
  {
    id: "wt-07-parent-controls-offline-bedtime",
    numberLabel: "WALKTHROUGH 07",
    category: "walkthrough",
    title: "Parent Desk Controls, Pack My Desk Offline & Bedtime Mode",
    targetAudience: "Section 7 — Offline Travel Packs, Bedtime Voice & Game Guardrails",
    summary: "Opens the full-width Parent Desk Controls to highlight Pack My Desk offline downloads, Earn-Your-Answer ladder, Speak Through Orbie & Bedtime Mode, and allowed game cartridges.",
    orbColor: "ocean",
    heroName: "Leo",
    chapters: [6],
    maxSeconds: null,
    beats: [
      {
        lineIndex: 12,
        label: "1. Parent Controls, Offline Pack & Bedtime",
        caption: "And in Parent Controls, pack lessons for offline trips, speak through me at bedtime, or pick which games appear. Have fun!",
        voiceLine: "And in Parent Controls, pack lessons for offline trips, speak through me at bedtime, or pick which games appear. Have fun!"
      }
    ]
  }
];
