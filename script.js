// ============================================================
// FLOWER GARDEN
// ============================================================
const flowerColors = [
  '#FFFFFF', '#FFD6E8', '#FFE3C7', '#E3D5F5',
  '#FFF3CD', '#FFB3CC', '#F9DCC4', '#D4B8F0',
  '#FFDDD2', '#E8F4F8'
];

// Flower bloom notes — pulled from config (with fallback)
const notes = (typeof CONFIG !== 'undefined' && CONFIG.flowerNotes)
  ? CONFIG.flowerNotes
  : ['buzzie 🐝','lil princess 👑','spectacular ✨','my favorite 💜','so cute 🌸',
     'always you 🌷','yours 💌','< 3','sunshine ☀️','the best 🌟'];

/**
 * Draws a lily-style flower SVG.
 * 6 large pointed petals + stamens + pistil center.
 */
function flowerSVG(color, size) {
  const cx = size / 2, cy = size / 2;
  const rotOffset = Math.floor(Math.random() * 30);
  const h = size * 0.46, w = size * 0.11;
  const hw = w * 0.28, hh = h * 0.72;
  const stLen = size * 0.26;
  let petals = '', veins = '', stamens = '';

  for (let i = 0; i < 6; i++) {
    const angle = i * 60 + rotOffset;
    const pp = `M ${cx} ${cy} Q ${(cx-w).toFixed(2)} ${(cy-h*0.52).toFixed(2)} ${cx} ${(cy-h).toFixed(2)} Q ${(cx+w).toFixed(2)} ${(cy-h*0.52).toFixed(2)} ${cx} ${cy} Z`;
    petals += `<path d="${pp}" fill="${color}" opacity="0.94" transform="rotate(${angle} ${cx} ${cy})"/>`;
    const vp = `M ${cx} ${(cy-h*0.06).toFixed(2)} Q ${(cx-hw).toFixed(2)} ${(cy-hh*0.5).toFixed(2)} ${cx} ${(cy-hh).toFixed(2)} Q ${(cx+hw).toFixed(2)} ${(cy-hh*0.5).toFixed(2)} ${cx} ${(cy-h*0.06).toFixed(2)} Z`;
    veins += `<path d="${vp}" fill="rgba(255,255,255,0.38)" transform="rotate(${angle} ${cx} ${cy})"/>`;
  }
  for (let i = 0; i < 6; i++) {
    const a = ((i * 60 + rotOffset + 30) - 90) * Math.PI / 180;
    const x2 = (cx + Math.cos(a) * stLen).toFixed(2);
    const y2 = (cy + Math.sin(a) * stLen).toFixed(2);
    stamens += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#b07a1e" stroke-width="1.1" opacity="0.75" stroke-linecap="round"/>` +
               `<circle cx="${x2}" cy="${y2}" r="${(size*0.042).toFixed(2)}" fill="#F4A950"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="flower-head" style="overflow:visible">${petals}${veins}${stamens}<circle cx="${cx}" cy="${cy}" r="${(size*0.1).toFixed(2)}" fill="#fff8e1"/><circle cx="${cx}" cy="${cy}" r="${(size*0.055).toFixed(2)}" fill="#F4A950"/></svg>`;
}

function buildGarden() {
  const bed = document.getElementById('flowerbed');
  if (!bed) return;
  const isMobile = window.innerWidth <= 480;
  const isTablet = window.innerWidth <= 768;
  const count    = isMobile ? 7 : isTablet ? 9 : 12;
  const frag     = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const btn = document.createElement('button');
    btn.className = 'flower-btn';
    btn.setAttribute('aria-label', 'Bloom a flower');

    const maxStem    = isMobile ? 60 : isTablet ? 80 : 100;
    const stemHeight = (isMobile ? 45 : 55) + Math.random() * maxStem;
    const minSize    = isMobile ? 28 : 34;
    const size       = minSize + Math.random() * (isMobile ? 14 : 20);
    const color      = flowerColors[i % flowerColors.length];
    const note       = notes[i % notes.length];
    const stemHue    = 120 + Math.floor(Math.random() * 30);
    const stemLight  = 38  + Math.floor(Math.random() * 14);
    const stemColor  = `hsl(${stemHue}, 42%, ${stemLight}%)`;

    btn.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:0;">
        ${flowerSVG(color, size)}
        <div style="width:3.5px;height:${stemHeight}px;background:${stemColor};border-radius:2px;margin-top:-2px;"></div>
      </div>
      <span class="flower-note">${note}</span>`;

    btn.addEventListener('click', () => { btn.classList.toggle('bloomed'); spawnPetalBurst(btn); });
    frag.appendChild(btn);
  }
  bed.appendChild(frag);
}

// ============================================================
// SPARKLES IN HERO
// ============================================================
const sparkleSymbols = ['✨','⭐','💫','✦','·'];

function buildSparkles() {
  const layer = document.getElementById('sparkleLayer');
  if (!layer) return;
  const count = window.innerWidth <= 480 ? 8 : 18;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
    el.style.left = (5 + Math.random() * 90) + '%';
    el.style.top  = (5 + Math.random() * 55) + '%';
    el.style.setProperty('--dur',   (1.8 + Math.random() * 2.4) + 's');
    el.style.setProperty('--delay', (Math.random() * 3) + 's');
    el.style.fontSize = (10 + Math.random() * 10) + 'px';
    layer.appendChild(el);
  }
}

// ============================================================
// GALLERY — built from CONFIG.gallery
// ============================================================
let clotheslineObserver;

function buildGallery() {
  const clothesline = document.querySelector('.clothesline');
  if (!clothesline) return;
  if (typeof CONFIG === 'undefined' || !Array.isArray(CONFIG.gallery) || !CONFIG.gallery.length) return;

  const frag = document.createDocumentFragment();
  CONFIG.gallery.forEach(({ src, alt, pin, caption, tilt }) => {
    const div = document.createElement('div');
    div.className = 'polaroid';
    div.style.setProperty('--tilt', `${tilt}deg`);
    div.innerHTML = `<img src="${src}" alt="${alt || 'A favorite moment'}" loading="lazy"><span class="pin">${pin}</span><span class="polaroid-caption">${caption}</span>`;
    frag.appendChild(div);
  });
  clothesline.innerHTML = '';
  clothesline.appendChild(frag);

  if (clotheslineObserver) clotheslineObserver.disconnect();
  clotheslineObserver = new ResizeObserver(() => {
    requestAnimationFrame(drawClotheslines);
  });
  
  clotheslineObserver.observe(clothesline);
  clothesline.querySelectorAll('img').forEach(img => clotheslineObserver.observe(img));
  
  drawClotheslines();
}

function drawClotheslines() {
  const container = document.querySelector('.clothesline');
  if (!container) return;
  
  const polaroids = Array.from(container.querySelectorAll('.polaroid'));
  if (!polaroids.length) return;
  
  const rows = new Set();
  polaroids.forEach(p => rows.add(p.offsetTop));
  
  const existingLines = Array.from(container.querySelectorAll('.row-line'));
  const rowTops = Array.from(rows);
  
  for (let i = 0; i < Math.max(rowTops.length, existingLines.length); i++) {
    if (i < rowTops.length) {
      let line;
      if (i < existingLines.length) {
        line = existingLines[i];
      } else {
        line = document.createElement('div');
        line.className = 'row-line';
        container.prepend(line);
      }
      line.style.top = (rowTops[i] - 18) + 'px';
    } else {
      existingLines[i].remove();
    }
  }
}

// ============================================================
// AMBIENT FALLING PETALS
// ============================================================
const petalEmoji = ['🌸','🌷','🌼','💮','🌺','✿'];

function spawnPetal() {
  const layer = document.getElementById('petalLayer');
  if (!layer) return;
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = petalEmoji[Math.floor(Math.random() * petalEmoji.length)];
  petal.style.left = (Math.random() * 100) + 'vw';
  petal.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
  const dur = 8 + Math.random() * 7;
  petal.style.animationDuration = dur + 's';
  petal.style.fontSize = (12 + Math.random() * 8) + 'px';
  petal.style.opacity  = (0.5 + Math.random() * 0.5).toString();
  layer.appendChild(petal);
  setTimeout(() => petal.remove(), dur * 1000 + 200);
}

function spawnPetalBurst(originEl) {
  const rect  = originEl.getBoundingClientRect();
  const layer = document.getElementById('petalLayer');
  if (!layer) return;
  for (let i = 0; i < 7; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal burst';
    petal.textContent = petalEmoji[Math.floor(Math.random() * petalEmoji.length)];
    petal.style.left = (rect.left + rect.width / 2 + (Math.random() * 50 - 25)) + 'px';
    petal.style.top  = (rect.top  + (Math.random() * 20 - 10)) + 'px';
    petal.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    const dur = 2 + Math.random() * 2;
    petal.style.animationDuration = dur + 's';
    petal.style.fontSize = (14 + Math.random() * 8) + 'px';
    layer.appendChild(petal);
    setTimeout(() => petal.remove(), dur * 1000 + 100);
  }
}

function scheduleNextPetal() {
  const isMobile = window.innerWidth <= 480;
  const delay = isMobile ? 2400 + Math.random() * 2400 : 1200 + Math.random() * 1600;
  setTimeout(() => { spawnPetal(); scheduleNextPetal(); }, delay);
}

// ============================================================
// ENVELOPE / LETTER — content from CONFIG.letter
// ============================================================
function setupLetter() {
  const envelope = document.getElementById('envelope');
  const paper    = document.getElementById('letterPaper');
  if (!envelope || !paper) return;

  // Build letter HTML from config
  if (typeof CONFIG !== 'undefined' && CONFIG.letter) {
    const L = CONFIG.letter;
    let html = '<div class="letter-lines" aria-hidden="true"></div>';
    html += `<p class="letter-greeting">${L.greeting}</p>`;
    (L.paragraphs || []).forEach(p => { html += `<p class="letter-body">${p}</p>`; });
    html += `<p class="letter-signoff">${L.signoff}<br>${L.signoffEmoji}</p>`;
    paper.innerHTML = html;
  }

  envelope.setAttribute('tabindex', '0');
  envelope.setAttribute('role', 'button');
  envelope.setAttribute('aria-label', 'Open the letter');

  let opened = false;
  function openEnvelope() {
    if (opened) return;
    opened = true;
    envelope.classList.add('open');
    setTimeout(() => {
      paper.classList.add('show');
      const lines = paper.querySelectorAll('.letter-greeting, .letter-body, .letter-signoff');
      lines.forEach((line, i) => {
        setTimeout(() => { line.style.opacity = '1'; line.style.transform = 'translateY(0)'; }, i * 230 + 120);
      });
    }, 310);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); } });
}

// ============================================================
// SPLASH SCREEN
// ============================================================
function setupSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  function dismiss() {
    splash.classList.add('leaving');
    splash.addEventListener('transitionend', () => splash.remove(), { once: true });
    if (typeof window.startMusicIfAutoplay === 'function') window.startMusicIfAutoplay();
  }
  
  // Wait indefinitely for a click so the browser allows music to autoplay!
  const btn = document.getElementById('splashEnter');
  if (btn) btn.addEventListener('click', (e) => { e.stopPropagation(); dismiss(); });
  splash.addEventListener('click', () => { dismiss(); });
}

// ============================================================
// DAYS COUNTER — date and label from CONFIG
// ============================================================
function buildDaysCounter() {
  const el = document.getElementById('daysCounter');
  if (!el) return;
  const dateStr = (typeof CONFIG !== 'undefined' && CONFIG.startDate) ? CONFIG.startDate : '2025-01-01';
  const label   = (typeof CONFIG !== 'undefined' && CONFIG.startDateLabel) ? CONFIG.startDateLabel : 'days of you making everything better';
  const days = Math.floor((new Date() - new Date(dateStr + 'T12:00:00')) / (1000 * 60 * 60 * 24));
  if (isNaN(days) || days < 0) { el.style.display = 'none'; return; }
  el.innerHTML = `<span class="days-num">${days.toLocaleString()}</span><span class="days-label">${label}</span>`;
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function setupScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach((el) => {
    const section = el.closest('section');
    if (section) {
      const siblings = [...section.querySelectorAll('[data-reveal]')];
      el.style.transitionDelay = `${siblings.indexOf(el) * 0.13}s`;
    }
    observer.observe(el);
  });
}

// ============================================================
// BEE FOLLOWS CURSOR (desktop only)
// ============================================================
function setupBeeFollow() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const beeEl = document.getElementById('bee');
  const garden = document.getElementById('garden');
  if (!beeEl || !garden) return;
  beeEl.style.animationName = 'none';
  let curX = garden.offsetWidth * 0.10, curY = garden.offsetHeight * 0.16;
  let targetX = curX, targetY = curY, mouseIn = false;
  beeEl.style.left = curX + 'px'; beeEl.style.top = curY + 'px';
  garden.addEventListener('mousemove', (e) => {
    mouseIn = true;
    const r = garden.getBoundingClientRect();
    targetX = Math.max(16, Math.min(r.width - 70, e.clientX - r.left - 26));
    targetY = Math.max(16, Math.min(r.height * 0.40, e.clientY - r.top - 26));
  });
  garden.addEventListener('mouseleave', () => { mouseIn = false; targetX = garden.offsetWidth * 0.10; targetY = garden.offsetHeight * 0.16; });
  (function tick() {
    const speed = mouseIn ? 0.08 : 0.025;
    curX += (targetX - curX) * speed; curY += (targetY - curY) * speed;
    beeEl.style.left = curX.toFixed(1) + 'px'; beeEl.style.top = curY.toFixed(1) + 'px';
    requestAnimationFrame(tick);
  })();
}

// ============================================================
// ROTATING HERO SUBTITLE — phrases from CONFIG
// ============================================================
function setupRotatingText() {
  const el = document.getElementById('heroSub');
  if (!el) return;
  const phrases = (typeof CONFIG !== 'undefined' && Array.isArray(CONFIG.subtitlePhrases)) ? CONFIG.subtitlePhrases : [];
  if (phrases.length < 2) return;
  let idx = 0;
  setInterval(() => {
    el.style.opacity = '0'; el.style.transform = 'translateY(-8px)';
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.style.transform = 'translateY(8px)';
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }));
    }, 400);
  }, 3500);
}

// ============================================================
// TIMELINE — built entirely from CONFIG.timeline
// ============================================================
function buildTimeline() {
  const container = document.querySelector('.timeline');
  if (!container) return;
  if (typeof CONFIG === 'undefined' || !Array.isArray(CONFIG.timeline) || !CONFIG.timeline.length) return;
  const now = new Date();
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const frag = document.createDocumentFragment();
  CONFIG.timeline.forEach(({ date, emoji, label }) => {
    const d = new Date(date + 'T12:00:00');
    if (isNaN(d)) return;
    const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
    const formatted = `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
    const suffix = diff === 0 ? ' · today 🌸' : diff > 0 ? ` · ${diff.toLocaleString()} days ago` : ` · in ${Math.abs(diff)} days`;
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `<div class="timeline-dot">${emoji}</div><div class="timeline-body"><span class="timeline-date">${formatted}${suffix}</span><p class="timeline-label">${label}</p></div>`;
    frag.appendChild(item);
  });
  container.innerHTML = '';
  container.appendChild(frag);
}

// ============================================================
// DAILY REASON — changes every calendar day, from CONFIG
// ============================================================
function buildDailyReason() {
  const el = document.getElementById('dailyReason');
  if (!el) return;
  const reasons = (typeof CONFIG !== 'undefined' && Array.isArray(CONFIG.dailyReasons)) ? CONFIG.dailyReasons : [];
  if (!reasons.length) return;
  const now = new Date();
  const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  el.textContent = reasons[day % reasons.length];
}

// ============================================================
// SCROLL CUE
// ============================================================
function setupScrollCue() {
  const cue = document.getElementById('scrollCue');
  if (!cue) return;
  cue.addEventListener('click', () => {
    const letterSection = document.getElementById('letter');
    if (letterSection) letterSection.scrollIntoView({ behavior: 'smooth' });
  });
  const observer = new IntersectionObserver(
    ([entry]) => { cue.style.opacity = entry.isIntersecting ? '1' : '0'; cue.style.pointerEvents = entry.isIntersecting ? 'auto' : 'none'; },
    { threshold: 0.3 }
  );
  const garden = document.getElementById('garden');
  if (garden) observer.observe(garden);
}

// ============================================================
// MUSIC PLAYER
// ============================================================
let currentSongIndex = 0;
let isPlaying = false;

function setupMusicPlayer() {
  const player = document.getElementById('musicPlayer');
  if (!player) return;
  
  if (typeof CONFIG === 'undefined' || !CONFIG.music || !CONFIG.music.playlist || CONFIG.music.playlist.length === 0) {
    player.classList.add('hidden');
    return;
  }

  const audio = document.getElementById('bgAudio');
  const playBtn = document.getElementById('mpPlay');
  const prevBtn = document.getElementById('mpPrev');
  const nextBtn = document.getElementById('mpNext');
  const titleEl = document.getElementById('mpTitle');
  const trackNameEl = document.getElementById('mpTrackName');
  const artistNameEl = document.getElementById('mpArtistName');
  const toggleBtn = document.getElementById('mpToggleBtn');
  const playIcon = document.getElementById('mpPlayIcon');
  const pauseIcon = document.getElementById('mpPauseIcon');

  titleEl.textContent = CONFIG.music.title || 'songs you love 🎵';

  function loadSong(index) {
    const song = CONFIG.music.playlist[index];
    audio.src = song.src;
    trackNameEl.textContent = song.title;
    artistNameEl.textContent = song.artist || '';
  }

  function playSong() {
    isPlaying = true;
    audio.play().catch(e => console.log('Autoplay blocked', e));
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  }

  function pauseSong() {
    isPlaying = false;
    audio.pause();
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  }

  playBtn.addEventListener('click', () => {
    if (isPlaying) pauseSong();
    else playSong();
  });

  prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + CONFIG.music.playlist.length) % CONFIG.music.playlist.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
  });

  nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % CONFIG.music.playlist.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
  });

  audio.addEventListener('ended', () => {
    nextBtn.click();
  });

  toggleBtn.addEventListener('click', () => {
    player.classList.toggle('minimized');
    toggleBtn.textContent = player.classList.contains('minimized') ? '+' : '—';
  });

  // Load first song immediately
  loadSong(currentSongIndex);
}

window.startMusicIfAutoplay = function() {
  if (typeof CONFIG !== 'undefined' && CONFIG.music && CONFIG.music.autoplay && CONFIG.music.playlist && CONFIG.music.playlist.length > 0) {
    const playBtn = document.getElementById('mpPlay');
    if (playBtn) playBtn.click();
  }
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  setupMusicPlayer();
  setupSplash();
  buildDaysCounter();
  buildDailyReason();
  buildGarden();
  buildSparkles();
  buildGallery();
  setupScrollReveal();
  setupLetter();
  setupScrollCue();
  setupBeeFollow();
  setupRotatingText();
  buildTimeline();
  scheduleNextPetal();
});