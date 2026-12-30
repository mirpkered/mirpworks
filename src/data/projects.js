export const projects = [
  {
    slug: "word-search-adventure",
    name: "Word Search Adventure",
    status: "Active Development",
    type: "Game",
    featured: true,
    overview: "A mobile-first word-search game with 260 authored levels across 13 regions. Play themed Free Play puzzles or the daily challenge, uncover hidden Secrets, and earn golden Keepsakes as you explore.",
    systems: ["13 authored regions and 260 Adventure levels","Free Play with exact-topic search and five difficulties","Daily Challenge, achievements, and statistics","Regional Secrets, golden Keepsakes, and persistent hints"],
    principles: ["Readability before decoration", "Design for long play sessions", "Accessibility is a feature"],
    links: [
      { label: "Play Game", href: "https://wordsearchadventure.onrender.com/" },
      { label: "itch.io", href: "https://mirpkered.itch.io/word-search-adventure" }
    ],
    screenshots: [
      { src: "/assets/word-search-adventure-menu.jpg", alt: "Word Search Adventure main menu with Free Play, Adventure, Daily, Customize, Achievements, Statistics, and Settings.", width: 590, height: 1280 },
      { src: "/assets/word-search-adventure-gameplay.jpg", alt: "Word Search Adventure free-play puzzle with a letter grid, word list, timer, and found-word highlight.", width: 590, height: 1280 },
      { src: "/assets/word-search-adventure-adventure-map.jpg", alt: "Word Search Adventure Adventure mode level map, showing a path through a colorful park with numbered levels.", width: 590, height: 1280 }
    ]
  },
  {
    slug: "lets-go-shall-we",
    name: "Let’s Go, Shall We?",
    status: "Active Development",
    type: "Game",
    featured: false,
    overview: "A mobile-first, choice-driven text RPG built for short adventures. Explore 914 encounters, weigh the risks of each choice, and carry meaningful Gear and Relic rewards into future runs through a persistent bank.",
    systems: ["Short, replayable runs and touch-friendly choices","Consequences shaped by character state and previous choices","Persistent Gear, Relics, Knowledge, and a five-entry bank","Fair, foreshadowed risk and environmental storytelling"],
    principles: ["Readability before decoration", "Accessibility is a feature", "Environmental storytelling should enhance interaction"],
    links: [
      { label: "Playtest on itch.io", href: "https://mirpkered.itch.io/lets-go-shall-we" },
      { label: "Play Direct Build", href: "https://mirpkered.github.io/lets-go-shall-we/" }
    ]
  },
  {
    slug: "why-is-there-a-hole-in-the-middle-of-town",
    name: "Why Is There a Hole in the Middle of Town?",
    status: "On Hold — Public Build Available",
    type: "Game",
    featured: false,
    overview: "A turn-based dungeon crawler about a mysterious hole in town. Prepare with merchants and quests, explore three playable procedural floors, and decide when to return with your loot. The public build is available; development is paused.",
    artwork: {
      src: "/assets/why-is-there-a-hole-in-the-middle-of-town.png",
      webp: "/assets/why-is-there-a-hole-in-the-middle-of-town-480.webp 480w, /assets/why-is-there-a-hole-in-the-middle-of-town-960.webp 960w",
      alt: "Official game artwork showing a deep hole at the center of a colorful town, with a goose and an adventurer nearby.",
      width: 1254,
      height: 1254
    },
    developmentNote: "Development is on hold. The existing public build remains playable through Floor 3.",
    links: [{ label: "Play Current Build", href: "https://mirpkered.github.io/why-is-there-a-hole-in-the-middle-of-town/" }],
    systems: [
      "Turn-based, single-player exploration through procedurally evolving dungeons",
      "Persistent automapping of discovered spaces",
      "Town bulletin-board quests, merchants, and strange NPC encounters",
      "Ridiculous equipment, buying, selling, and barter",
      "Hand-drawn absurd enemies, with colored and original-ink sprite modes",
      "Events, landmarks, hazards, and bizarre dungeon rooms",
      "Risk-based return trips and persistent local saves"
    ],
    principles: [
      "Readability before decoration",
      "Accessibility is a feature",
      "Theme the surfaces, never rearrange the gameplay",
      "Environmental storytelling should enhance interaction"
    ]
  },
  {
    slug: "winkbound",
    name: "Winkbound",
    status: "On Hold",
    type: "Game",
    featured: true,
    overview: "A physics-based tabletop game concept about flicking winks with a squidger and scoring by where they land. The concept explores tactical shot placement and varied tabletop challenges; development is on hold.",
    systemsHeading: "Concept focus",
    systemsTitle: "Design direction",
    systems: ["Core gameplay exploration", "Interaction design", "World and tone"],
    principles: ["Theme the surfaces, never rearrange the gameplay", "Test before polishing", "Cohesion over ornamentation"]
  },
  {
    slug: "stillwater",
    name: "Stillwater Camp Mystery",
    status: "On Hold",
    type: "Game",
    featured: false,
    overview: "A mystery-game concept on hold, centered on environmental storytelling and guiding players toward discoveries.",
    systemsHeading: "Concept focus",
    systemsTitle: "Design direction",
    systems: ["Mystery structure", "Environmental storytelling", "Player guidance"],
    principles: ["Environmental storytelling should enhance interaction", "Readability before decoration", "Test before polishing"]
  },
  {
    slug: "slabberjaws",
    name: "Slabberjaws",
    status: "On Hold",
    type: "Application",
    featured: false,
    overview: "A card-collection and grading tracker with tools for recording slabs, organizing entries, and reviewing scan or photo-assisted details. Development is on hold; the existing app remains available.",
    developmentNote: "Development is on hold. The existing app link remains available.",
    systemsHeading: "Existing app features",
    systemsTitle: "Collection workflow",
    systems: ["Graded-card collection and manual entry","Supported certification lookup and QR evidence review","Scan and photo-assisted entry with editable fields","Local, temporary slab photos rather than permanent photo storage"],
    principles: ["Mobile-first whenever practical", "Accessibility is a feature", "Readability before decoration"],
    links: [{ label: "Open App", href: "https://mirpkered.github.io/slabberjaws/" }]
  },
  {
    slug: "trivia-generator",
    name: "Trivia Generator",
    status: "Production / Active Development",
    type: "Application",
    featured: true,
    overview: "A host-friendly trivia toolkit for building and running games from text and image question banks. Use single questions, sprints, or scored Host sessions, and manage categories, duplicates, and guarded bank publishing in Admin.",
    systems: ["Text, image, and mixed question sessions","Host scoring, team management, and session recovery","Sprint and QuickFire formats","Admin tools for categories, duplicate review, and guarded publishing"],
    principles: ["Test before polishing", "Readability before decoration", "Long-term maintainability"],
    links: [{ label: "Open App", href: "https://trivia-generator.onrender.com" }],
    screenshots: [
      { src: "/assets/trivia-generator-setup.jpg", alt: "Trivia Generator setup screen with the master question bank, category selection, and game configuration.", width: 590, height: 1280 },
      { src: "/assets/trivia-generator-text-game.jpg", alt: "Trivia Generator text-question game showing a question, answer, and game controls.", width: 590, height: 1280 },
      { src: "/assets/trivia-generator-image-game.jpg", alt: "Trivia Generator image-question game showing a flag-identification question and answer.", width: 590, height: 1280 }
    ]
  },
  {
    slug: "zombie-swarm",
    name: "Zombie Swarm",
    status: "On Hold",
    developmentNote: "Development is on hold. The existing itch.io page remains available.",
    type: "Game",
    featured: false,
    overview: "A dark-comedy, isometric action-tactics game concept about becoming the outbreak. Control a zombie commander, convert humans into followers and specialists, and grow the swarm through missions. Development is on hold.",
    engine: "Unity",
    presentation: "Fixed elevated isometric / 2.5D",
    visualDirection: "Retro pixel art",
    tone: "Dark comedy",
    gameplay: ["Commander Zombie", "Basic Zombies", "Civilians", "Specialist characters"],
    links: [{ label: "View on itch.io", href: "https://mirpkered.itch.io/zombie-swarm" }]
  },
  {
    slug: "arrow-adventure",
    name: "Arrow Adventure",
    status: "In Testing — Playable Now",
    statusStyle: "testing",
    pageTitle: "Arrow Adventure — In Testing | Mirpworks",
    metaDescription: "Arrow Adventure is a mobile-first puzzle game in public testing. Play its curated campaign and share feedback with Mirpworks.",
    canonicalUrl: "https://mirpworks.com/projects/arrow-adventure/",
    type: "Game",
    featured: false,
    overview: "A mobile-first, ad-free puzzle game about untangling winding arrow paths in the right order. First Flight has 20 curated levels, with black holes, countdown blockers, and linked portals appearing in later puzzles. Separate prelaunch labs explore new board designs.",
    logo: {
      src: "/assets/arrow-adventure-logo.webp",
      alt: "Official Arrow Adventure logo over a bright winding path and mountain landscape.",
      width: 1254,
      height: 1254,
      layout: "square"
    },
    systemsHeading: "Current gameplay",
    systemsTitle: "Playable campaign features",
    systems: [
      "Twenty curated First Flight campaign levels",
      "Winding arrow paths cleared in an order that lets each arrow exit safely",
      "Three hearts and clear collision feedback",
      "Selected later campaign levels feature black holes, countdown blockers, and a linked portal pair",
      "Mobile-friendly controls, pinch-to-zoom, and board panning",
      "Light, dark, and automatic appearance settings",
      "Advertisement-free gameplay"
    ],
    principles: ["Mobile-first whenever practical", "Readability before decoration", "Accessibility is a feature", "Test before polishing"],
    links: [{ label: "Playtest Game", href: "https://mirpkered.github.io/arrow-adventure/", hideArrow: true }],
    feedbackLink: {
      label: "Send Feedback",
      href: "mailto:contact@mirpworks.com?subject=Arrow%20Adventure%20%E2%80%94%20Playtest%20Feedback&body=I%27d%20like%20to%20share%20feedback%20about%3A%0A%0AGameplay%3A%0ADifficulty%3A%0AControls%3A%0AMobile%20compatibility%3A%0ABugs%3A%0ASuggestions%3A"
    },
    developmentNote: "Arrow Adventure is in public testing. Puzzle layouts, difficulty, mechanics, and presentation continue to evolve through playtesting; this is not a final release.",
    hidePlaceholder: true
  },
  {
    slug: "maze-adventure",
    name: "Maze Adventure",
    status: "In Testing — Playable Now",
    statusStyle: "testing",
    pageTitle: "Maze Adventure — In Testing | Mirpworks",
    metaDescription: "Maze Adventure is a mobile-first maze puzzle game in public testing, with four classic Free Play difficulties and shaped mazes.",
    canonicalUrl: "https://mirpworks.com/projects/maze-adventure/",
    type: "Game",
    featured: false,
    overview: "A paper-inspired maze puzzle game with continuous steering and a permanent pencil trail. Choose from four Classic sizes or nine Shaped silhouettes, retrace dead ends, and play from the browser or an installed iPhone Home Screen app.",
    logo: {
      src: "/assets/maze-adventure-logo.svg",
      alt: "Official Maze Adventure logo with a small maze illustration and pencil-and-paper styling.",
      width: 920,
      height: 280,
      layout: "wide"
    },
    systemsHeading: "Current gameplay",
    systemsTitle: "Playable Free Play features",
    systems: [
      "Classic Mazes: Easy (7×7), Medium (10×10), Hard (15×15), and Expert (20×20), with no unlocks",
      "Shaped Mazes: nine playable silhouettes",
      "Continuous touch steering, with mouse, pen, and arrow-key controls",
      "Wall-aware navigation, permanent pencil marks, and retracing through dead ends",
      "Elapsed timer pauses when the page is hidden or unfocused",
      "Two journal themes: Traveler’s Map and Camp at Dusk",
      "Installable from iPhone Safari with offline app-shell support"
    ],
    principles: ["Mobile-first whenever practical", "Readability before decoration", "Accessibility is a feature", "Theme the surfaces, never rearrange the gameplay", "Test before polishing"],
    links: [{ label: "Playtest Game", href: "https://mirpkered.github.io/maze-adventure/", hideArrow: true }],
    feedbackLink: {
      label: "Send Feedback",
      href: "mailto:contact@mirpworks.com?subject=Maze%20Adventure%20%E2%80%94%20Playtest%20Feedback&body=I%27d%20like%20to%20share%20feedback%20about%3A%0A%0AGameplay%3A%0ADifficulty%3A%0AControls%3A%0AMobile%20compatibility%3A%0ABugs%3A%0ASuggestions%3A"
    },
    developmentNote: "Maze Adventure is in public testing. Maze generation, tracing controls, visual themes, and future gameplay modes continue to evolve. Adventure and story levels are not playable yet.",
    hidePlaceholder: true
  }
];
