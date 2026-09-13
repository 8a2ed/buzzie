// ╔══════════════════════════════════════════════════════════════╗
// ║        ✏️  YOUR PERSONAL CONFIG — edit ONLY this file       ║
// ║        Save it and refresh the page to see changes.         ║
// ╚══════════════════════════════════════════════════════════════╝

const CONFIG = {

  // ── HER NAME ─────────────────────────────────────────────────
  name: 'Aliaa',

  // ── DAYS COUNTER ─────────────────────────────────────────────
  startDate:      '2025-11-04',  // YYYY-MM-DD  ← the day you first talked
  startDateLabel: 'days of you making everything better',

  // ── MUSIC PLAYER ─────────────────────────────────────────────
  music: {
    title: 'songs you love 🎵',
    autoplay: true, // Will attempt to play when she clicks "enter the garden"
    playlist: [
      { title: 'Lovesong', artist: 'Adele', src: 'music/Lovesong.mp3' },
      { title: 'Just The Two Of Us', artist: 'Bill Withers', src: 'music/JustTheTwoOfUs.mp3' },
      { title: 'Drag Path', artist: 'Twenty One Pilots', src: 'music/DragPath.mp3' },
      { title: 'Take a Look At My Girlfriend', artist: 'Gym Class Heroes', src: 'music/TakeaLook.mp3' },
      // Add more songs here! Just drop the mp3s in the 'music' folder.
    ]
  },

  // ── ROTATING SUBTITLES ───────────────────────────────────────
  // Cycle every 3.5 s under the big name. Add / remove freely.
  subtitlePhrases: [
    'my spectacular lil princess 🐝',
    'my favorite person on earth 🌍',
    'the reason I smile first thing 🌞',
    'always on my mind 💭',
    'my lil buzzie 🍯',
    'the cutest thing I\'ve ever seen 🌸',
    'my person, always 💜',
    'you make everything better ✨',
    'the best thing in my world 🌷',
  ],

  // ── DAILY REASONS ────────────────────────────────────────────
  // One line shown per calendar day — same for both of you.
  dailyReasons: [
    "today's reason: your laugh is my favourite sound 🎵",
    "today's reason: the way you say 'buzzie' 🐝",
    "today's reason: every 2am message you've ever sent 🌙",
    "today's reason: you always know what to say (kinda) 💌",
    "today's reason: the random things you share with me ✨",
    "today's reason: your energy is contagious 🌟",
    "today's reason: you make ordinary days feel special 🌸",
    "today's reason: the way you notice small things 🌿",
    "today's reason: you are genuinely one of a kind 💜",
    "today's reason: every single conversation with you 💬",
    "today's reason: you inspire me without trying 🌷",
    "today's reason: your smile, always 🌞",
    "today's reason: you make me want to be better 🏆",
    "today's reason: the honesty you bring 🤍",
    "today's reason: you're rare — and I know it 🌺",
  ],

  // ── FLOWER BLOOM NOTES ───────────────────────────────────────
  // Float up when she taps a flower.
  flowerNotes: [
    'buzzie 🐝', 'lil princess 👑', 'spectacular ✨',
    'my favorite 💜', 'so cute 🌸', 'always you 🌷',
    'yours 💌', '< 3', 'sunshine ☀️', 'the best 🌟',
  ],

  // ── LETTER ───────────────────────────────────────────────────
  letter: {
    greeting: 'My spectacular lil princess,',
    // Each string = one paragraph. Add more objects for more paragraphs.
    paragraphs: [
      'I made you this little corner of the internet because you deserve a whole garden of your own. Every flower here bloomed because of something you did — a laugh, a message, a random 2am thought that made my whole day better.',
      'My Buzzie aka lil spectacular princess. My favorite person to annoy, adore, and text way too much. Scroll down, I saved some of our best moments for you.',
    ],
    signoff:      'yours, always',
    signoffEmoji: '🐝',
  },

  // ── GALLERY POLAROIDS ────────────────────────────────────────
  // src     = path to the image (relative to index.html)
  // pin     = emoji on the pin at the top
  // caption = handwritten label at the bottom
  // tilt    = degrees of tilt (negative = left, positive = right)
  gallery: [
    { src: 'images/gallery/msg-1.png', alt: 'A favorite moment', pin: '🌸', caption: 'ur bd',               tilt: -4 },
    { src: 'images/gallery/msg-2.jpg', alt: 'A favorite moment', pin: '🌷', caption: 'my fav n first',      tilt:  3 },
    { src: 'images/gallery/msg-3.png', alt: 'A favorite moment', pin: '🌼', caption: 'iconic',               tilt: -2 },
    { src: 'images/gallery/msg-4.jpg', alt: 'A favorite moment', pin: '🌺', caption: 'treasure (first msg)', tilt:  5 },
    { src: 'images/gallery/msg-5.jpg', alt: 'A favorite moment', pin: '🌸', caption: 'our lil thing',       tilt: -3 },
    { src: 'images/gallery/msg-6.jpg', alt: 'A favorite moment', pin: '🌷', caption: 'remember ur msg?',    tilt:  2 },
  ],

  // ── IMPORTANT DATES TIMELINE ─────────────────────────────────
  // date  = YYYY-MM-DD
  // emoji = icon in the timeline dot
  // label = description text shown below the date
  timeline: [
    { date: '2025-12-30', emoji: '🌸', label: 'the day we first talked' },
    { date: '2025-12-04', emoji: '🌷', label: 'our group beginning' },
    { date: '2026-01-01', emoji: '🐝', label: "our first dm msg" },
    { date: '2026-07-15', emoji: '💜', label: 'the day I built this for you' },
  ],

};