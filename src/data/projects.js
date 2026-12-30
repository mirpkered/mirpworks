export const projects = [
  {
    slug: "word-search-adventure",
    name: "Word Search Adventure",
    status: "Active Development",
    type: "Game",
    featured: true,
    overview: "A word-search game in active development, shaped around an approachable and readable play experience.",
    systems: ["Core play experience", "Interface and readability", "Progression structure"],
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
    overview: "A mobile-first, bite-sized, choice-driven text RPG inspired by classic DOS-era interactive fiction.",
    systems: ["Short, replayable runs and compact play sessions", "Touch-friendly 2×2 choice-button interaction", "Fair, foreshadowed risk without arbitrary instant-death traps", "Narrative continuity, environmental storytelling, and persistent Gear and Relic rewards across runs"],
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
    overview: "There is a hole in the middle of town. Nobody knows why. Prepare in town, take a questionable job, descend into a dangerously absurd dungeon, and decide how much deeper to go before trying to get back.",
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
    overview: "A game concept currently on hold.",
    systems: ["Core gameplay exploration", "Interaction design", "World and tone"],
    principles: ["Theme the surfaces, never rearrange the gameplay", "Test before polishing", "Cohesion over ornamentation"]
  },
  {
    slug: "stillwater",
    name: "Stillwater Camp Mystery",
    status: "On Hold",
    type: "Game",
    featured: false,
    overview: "A mystery game concept on hold, with environmental storytelling at its core.",
    systems: ["Mystery structure", "Environmental storytelling", "Player guidance"],
    principles: ["Environmental storytelling should enhance interaction", "Readability before decoration", "Test before polishing"]
  },
  {
    slug: "slabberjaws",
    name: "Slabberjaws",
    status: "On Hold",
    type: "Application",
    featured: false,
    overview: "An application project focused on a clear, maintainable user experience.",
    developmentNote: "Development is on hold. The existing app link remains available.",
    systems: ["Application workflow", "Responsive interface", "Maintainable foundations"],
    principles: ["Mobile-first whenever practical", "Accessibility is a feature", "Readability before decoration"],
    links: [{ label: "Open App", href: "https://mirpkered.github.io/slabberjaws/" }]
  },
  {
    slug: "trivia-generator",
    name: "Trivia Generator",
    status: "Production / Active Development",
    type: "Application",
    featured: true,
    overview: "A production application under active development for creating and working with trivia content.",
    systems: ["Content workflow", "Production tooling", "Usable output"],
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
    overview: "A dark-comedy Unity game with a fixed elevated isometric / 2.5D view and retro pixel art. Gameplay involves a Commander Zombie, Basic Zombies, Civilians, and specialist characters.",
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
    overview: "A mobile-first puzzle game where players clear winding arrow paths in a safe sequence, studying each board and removing arrows with an open route.",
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
    overview: "A mobile-first maze puzzle game inspired by printed puzzle books. Explore classic and shaped mazes through continuous steering, permanent pencil tracing, and an approachable paper-inspired presentation.",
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
