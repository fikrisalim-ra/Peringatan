const CONFIG = {
  videoSrc: 'assets/rickroll.mp4',
  lyricMode: 'auto', // 'auto' | 'full' | 'chorus'
  autoFullscreen: true,
  reenterFullscreenOnTrollClick: true,
  confirmBeforeLeave: true,
  trollRightClick: true,
  dodgeGraceMs: 450,

  runawayTexts: [
    '❌ Tutup Halaman',
    'Eits, gak kena 😜',
    'Kejar dong wkwk 🏃',
    'Dikit lagi tuh!',
    'Cie masih nyoba ngeklik',
    'Skill issue aim-nya 💀',
    'Udah joget aja bre 🕺',
    'Mouse-nya licin ya?',
    'Gak bakal bisa tutup 😈',
    'Nyerah aja udah terlanjur',
    'Wkwk tangannya gemeter',
    'Never gonna let you close 🎵',
  ],

  ranks: [
    { seconds: 0, badge: '🎯 Korban Baru', toast: null },
    { seconds: 5, badge: '💀 Kena Mental', toast: '5 detik berlalu... udah sadar kena Rickroll belum? 💀' },
    { seconds: 15, badge: '👀 Masih Nonton Nih?', toast: 'Udah 15 detik masih betah aja nih nontonin Rick 👀' },
    { seconds: 30, badge: '🕺 Ikut Goyang', toast: '30 detik! Ngaku deh, kakinya udah mulai manggut-manggut kan? 🕺' },
    { seconds: 60, badge: '🌟 Fans Berat Rick', toast: '1 MENIT PENUH! Fix kamu fans berat Rick Astley 🌟' },
    { seconds: 120, badge: '👑 Legenda Tongkrongan', toast: '2 MENIT! Selamat, kamu resmi jadi Legenda Korban Rickroll 👑' },
    { seconds: 210, badge: '🏆 Tamat Satu Lagu', toast: 'GOKIL! Nonton sampai satu lagu kelar, respect abis 🏆' },
  ],

  tabTitles: [
    '🎵 Never Gonna Give You Up',
    '🕺 Kena Rickroll Wkwk!',
    '😜 Gak Bisa Kabur Bre',
    '🔥 Joget Dulu Bosku',
  ],
};

const FULL_LYRICS = [
  { t: 0, text: '🎵 [Intro gendang legendaris dimulai...]' },
  { t: 8, text: '🕺 Udah telat buat nutup tab, nikmatin aja!' },
  { t: 18.5, text: "We're no strangers to love" },
  { t: 22.5, text: 'You know the rules and so do I' },
  { t: 27.0, text: "A full commitment's what I'm thinking of" },
  { t: 31.0, text: "You wouldn't get this from any other guy" },
  { t: 35.0, text: "I just wanna tell you how I'm feeling" },
  { t: 40.0, text: 'Gotta make you understand' },
  { t: 43.0, text: 'Never gonna give you up 🔥' },
  { t: 45.3, text: 'Never gonna let you down' },
  { t: 47.5, text: 'Never gonna run around and desert you' },
  { t: 51.5, text: 'Never gonna make you cry' },
  { t: 53.8, text: 'Never gonna say goodbye' },
  { t: 56.0, text: 'Never gonna tell a lie and hurt you' },
  { t: 60.5, text: "We've known each other for so long" },
  { t: 64.8, text: "Your heart's been aching, but you're too shy to say it" },
  { t: 69.0, text: "Inside, we both know what's been going on" },
  { t: 73.2, text: "We know the game and we're gonna play it" },
  { t: 77.2, text: "And if you ask me how I'm feeling" },
  { t: 82.0, text: "Don't tell me you're too blind to see" },
  { t: 85.2, text: 'Never gonna give you up 🕺' },
  { t: 87.5, text: 'Never gonna let you down' },
  { t: 89.6, text: 'Never gonna run around and desert you' },
  { t: 93.6, text: 'Never gonna make you cry' },
  { t: 96.0, text: 'Never gonna say goodbye' },
  { t: 98.0, text: 'Never gonna tell a lie and hurt you' },
  { t: 102.2, text: 'Never gonna give you up 🔥' },
  { t: 104.3, text: 'Never gonna let you down' },
  { t: 106.5, text: 'Never gonna run around and desert you' },
  { t: 110.5, text: 'Never gonna make you cry' },
  { t: 112.8, text: 'Never gonna say goodbye' },
  { t: 115.0, text: 'Never gonna tell a lie and hurt you' },
  { t: 119.5, text: '(Ooh, give you up) 🕺' },
  { t: 124.0, text: '(Ooh, give you up) 🕺' },
  { t: 128.0, text: 'Never gonna give, never gonna give (Give you up)' },
  { t: 132.5, text: 'Never gonna give, never gonna give (Give you up)' },
  { t: 136.5, text: "We've known each other for so long" },
  { t: 140.8, text: "Your heart's been aching, but you're too shy to say it" },
  { t: 145.0, text: "Inside, we both know what's been going on" },
  { t: 149.2, text: "We know the game and we're gonna play it" },
  { t: 153.2, text: "I just wanna tell you how I'm feeling" },
  { t: 158.0, text: 'Gotta make you understand' },
  { t: 161.2, text: 'Never gonna give you up 🔥' },
  { t: 163.5, text: 'Never gonna let you down' },
  { t: 165.5, text: 'Never gonna run around and desert you' },
  { t: 169.5, text: 'Never gonna make you cry' },
  { t: 171.8, text: 'Never gonna say goodbye' },
  { t: 174.0, text: 'Never gonna tell a lie and hurt you' },
  { t: 178.2, text: 'Never gonna give you up 🕺' },
  { t: 180.5, text: 'Never gonna let you down' },
  { t: 182.5, text: 'Never gonna run around and desert you' },
  { t: 186.5, text: 'Never gonna make you cry' },
  { t: 188.8, text: 'Never gonna say goodbye' },
  { t: 191.0, text: 'Never gonna tell a lie and hurt you' },
  { t: 195.2, text: 'Never gonna give you up 🔥' },
  { t: 197.5, text: 'Never gonna let you down' },
  { t: 199.5, text: 'Never gonna run around and desert you' },
  { t: 203.5, text: 'Never gonna make you cry' },
  { t: 205.8, text: 'Never gonna say goodbye' },
  { t: 208.0, text: 'Never gonna tell a lie and hurt you' },
];

const CHORUS_LYRICS = [
  'Never gonna give you up 🔥',
  'Never gonna let you down 🕺',
  'Never gonna run around and desert you',
  'Never gonna make you cry 😭',
  'Never gonna say goodbye 👋',
  'Never gonna tell a lie and hurt you 😈',
  "We're no strangers to love 🎵",
  'You know the rules and so do I 😎',
];

const video = document.getElementById('rick-video');
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');

const gateConfirmBtn = document.getElementById('gate-confirm-btn');
const gateBackBtn = document.getElementById('gate-back-btn');

const timerValueEl = document.getElementById('timer-value');
const rankBadgeEl = document.getElementById('rank-badge');
const dodgeCounterEl = document.getElementById('dodge-counter');
const toastStackEl = document.getElementById('toast-stack');

const fakeMuteBtn = document.getElementById('fake-mute-btn');
const muteIconEl = document.getElementById('mute-icon');
const muteLabelEl = document.getElementById('mute-label');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const copyLinkBtn = document.getElementById('copy-link-btn');

const lyricCurrentEl = document.getElementById('lyric-current');
const lyricNextEl = document.getElementById('lyric-next');
const progressFillEl = document.getElementById('progress-fill');

const runawayBtn = document.getElementById('runaway-btn');

const state = {
  revealed: false,
  startedAt: 0,
  hasInteracted: false,
  fullscreenEnteredOnce: false,
  wasFullscreen: false,
  dodgeCount: 0,
  lastDodgeAt: 0,
  muteAttempts: 0,
  currentRankIndex: 0,
  lastLyricText: '',
  tabTitleIndex: 0,
  loopsStarted: false,
};

// Reveal & playback
function revealRickroll({ fromInteraction = false, toastMessage = 'Selamat! Kamu resmi kena Rickroll 🕺🔥' } = {}) {
  if (state.revealed) return;
  state.revealed = true;
  state.startedAt = performance.now();

  document.body.classList.add('rickroll-active');
  resizeCanvas();

  if (fromInteraction) {
    state.hasInteracted = true;
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {});

    if (CONFIG.autoFullscreen && !isFullscreen()) {
      requestAppFullscreen();
    }
  }

  startLoops();
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 95);
  showToast(toastMessage);
}

async function attemptDirectUnmutedAutoplay() {
  video.volume = 1;
  video.muted = false;

  try {
    await video.play();
    revealRickroll({
      fromInteraction: false,
      toastMessage: 'Selamat! Kamu resmi kena Rickroll 🕺🔥',
    });
  } catch (_) {
    // Browser memblokir autoplay bersuara -> tahan video di 0:00 di balik layar peringatan
    video.pause();
    try {
      video.currentTime = 0;
    } catch (_) {}
  }
}

gateConfirmBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  revealRickroll({
    fromInteraction: true,
    toastMessage: 'Kena tipu wkwk! Selamat menikmati Rickroll 🕺🔥',
  });
});

gateBackBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  revealRickroll({
    fromInteraction: true,
    toastMessage: 'Mau kabur ke mana bos? Tetep kena Rickroll 😈🕺',
  });
});

document.addEventListener('keydown', (e) => {
  if (!state.revealed && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    revealRickroll({
      fromInteraction: true,
      toastMessage: 'Kena tipu wkwk! Selamat menikmati Rickroll 🕺🔥',
    });
    return;
  }

  if (state.revealed && e.key !== 'Escape') {
    handleActiveInteraction(e);
  }
});

video.addEventListener('pause', () => {
  if (state.revealed && state.hasInteracted && !document.hidden) {
    video.play().catch(() => {});
  }
});

// Fullscreen
function isFullscreen() {
  return Boolean(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.msFullscreenElement
  );
}

function requestAppFullscreen() {
  const el = document.documentElement;
  const fn =
    el.requestFullscreen ||
    el.webkitRequestFullscreen ||
    el.msRequestFullscreen;

  if (typeof fn === 'function' && !isFullscreen()) {
    try {
      const result = fn.call(el);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch (_) {}
  }
}

document.addEventListener('fullscreenchange', () => {
  if (isFullscreen()) {
    state.wasFullscreen = true;
    state.fullscreenEnteredOnce = true;
  } else if (state.revealed && state.wasFullscreen) {
    showToast('Wih keluar fullscreen, panik ya? 👀');
  }
});

function handleActiveInteraction(e) {
  if (!state.revealed) return;

  const isCopyBtn = e.target && e.target.closest && e.target.closest('#copy-link-btn');
  state.hasInteracted = true;

  if (video.muted || video.paused) {
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {});
  }

  if (CONFIG.autoFullscreen && !isCopyBtn && !state.fullscreenEnteredOnce && !isFullscreen()) {
    requestAppFullscreen();
  }
}

document.addEventListener('pointerdown', handleActiveInteraction);
document.addEventListener('click', handleActiveInteraction);

video.addEventListener('click', (e) => {
  if (!state.revealed) return;
  burstConfetti(e.clientX, e.clientY, 28);
  if (CONFIG.reenterFullscreenOnTrollClick && !isFullscreen()) {
    requestAppFullscreen();
  }
});

// Runaway button
function getSafeButtonBounds() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const rect = runawayBtn.getBoundingClientRect();
  const halfW = (rect.width || 160) / 2;
  const halfH = (rect.height || 46) / 2;

  const padX = Math.max(halfW + 16, 24);
  const topSafe = vw <= 640 ? 150 : 105;
  const bottomSafe = 155;

  const minX = padX;
  const maxX = Math.max(minX, vw - padX);
  const minY = Math.min(topSafe + halfH, vh * 0.35);
  const maxY = Math.max(minY, vh - bottomSafe - halfH);

  return { minX, maxX, minY, maxY };
}

function dodgeRunawayButton(pointerX, pointerY, force = false) {
  if (!state.revealed) return;

  const now = performance.now();
  if (!force && now - state.lastDodgeAt < 170) return;
  state.lastDodgeAt = now;

  const oldRect = runawayBtn.getBoundingClientRect();
  const oldX = oldRect.left + oldRect.width / 2;
  const oldY = oldRect.top + oldRect.height / 2;

  state.dodgeCount += 1;
  const textIdx = state.dodgeCount % CONFIG.runawayTexts.length;
  runawayBtn.textContent = CONFIG.runawayTexts[textIdx === 0 ? 1 : textIdx];
  dodgeCounterEl.textContent = `Kabur gagal: ${state.dodgeCount}x`;

  const { minX, maxX, minY, maxY } = getSafeButtonBounds();
  const minPointerDist = Math.min(240, window.innerWidth * 0.38);

  let bestX = (minX + maxX) / 2;
  let bestY = (minY + maxY) / 2;
  let bestScore = -1;

  for (let i = 0; i < 16; i++) {
    const cx = minX + Math.random() * (maxX - minX);
    const cy = minY + Math.random() * (maxY - minY);
    const distPointer = Math.hypot(cx - pointerX, cy - pointerY);
    const distOld = Math.hypot(cx - oldX, cy - oldY);

    if (distPointer >= minPointerDist && distOld >= 110) {
      bestX = cx;
      bestY = cy;
      break;
    }

    const score = distPointer + distOld * 0.5;
    if (score > bestScore) {
      bestScore = score;
      bestX = cx;
      bestY = cy;
    }
  }

  runawayBtn.style.left = `${Math.round(bestX)}px`;
  runawayBtn.style.top = `${Math.round(bestY)}px`;

  runawayBtn.classList.add('dodging');
  setTimeout(() => runawayBtn.classList.remove('dodging'), 190);

  burstConfetti(oldX, oldY, 16);

  if (state.dodgeCount === 3) {
    showToast('Udah 3x gagal klik Tutup, capek nggak? 🤣');
  } else if (state.dodgeCount === 7) {
    showToast('7x meleset! Ini sih fix skill issue 💀');
  } else if (state.dodgeCount === 15) {
    showToast('15x usaha kabur... salut sih sama kegigihannya 👏😂');
  }
}

runawayBtn.addEventListener('pointerenter', (e) => {
  if (state.revealed && e.pointerType === 'mouse') {
    dodgeRunawayButton(e.clientX, e.clientY);
  }
});

document.addEventListener('pointermove', (e) => {
  if (!state.revealed || e.pointerType !== 'mouse') return;
  if (performance.now() - state.startedAt < CONFIG.dodgeGraceMs) return;

  const rect = runawayBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
  const triggerRadius = Math.max(rect.width * 0.65, 82);

  if (dist < triggerRadius) {
    dodgeRunawayButton(e.clientX, e.clientY);
  }
});

runawayBtn.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (!state.revealed) return;

  state.hasInteracted = true;
  video.muted = false;
  video.volume = 1;
  video.play().catch(() => {});

  if (CONFIG.reenterFullscreenOnTrollClick) {
    requestAppFullscreen();
  }

  const px = e.clientX || window.innerWidth / 2;
  const py = e.clientY || window.innerHeight / 2;
  dodgeRunawayButton(px, py, true);
  burstConfetti(px, py, 55);
  showToast('Wih kepencet! Tapi tetep gak bisa tutup wkwk 🎉😈');
});

window.addEventListener('resize', () => {
  resizeCanvas();
  if (!state.revealed) return;

  const rect = runawayBtn.getBoundingClientRect();
  const { minX, maxX, minY, maxY } = getSafeButtonBounds();
  const cx = Math.min(maxX, Math.max(minX, rect.left + rect.width / 2));
  const cy = Math.min(maxY, Math.max(minY, rect.top + rect.height / 2));
  runawayBtn.style.left = `${Math.round(cx)}px`;
  runawayBtn.style.top = `${Math.round(cy)}px`;
});

// HUD controls
const MUTE_TAUNTS = [
  'Gabisa di-mute bre, tombolnya lagi rusak 🔊😜',
  'Malah makin kenceng nih suaranya! 🔥',
  'Udah dibilang gabisa di-mute, nikmatin aja 🕺',
  'Nice try! Volume tetep 100% bosku 😎',
];

fakeMuteBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!state.revealed) return;

  state.hasInteracted = true;
  video.muted = false;
  video.volume = 1;
  video.play().catch(() => {});

  if (CONFIG.reenterFullscreenOnTrollClick && !isFullscreen()) {
    requestAppFullscreen();
  }

  const msg = MUTE_TAUNTS[state.muteAttempts % MUTE_TAUNTS.length];
  state.muteAttempts += 1;

  muteIconEl.textContent = '🔊';
  muteLabelEl.textContent = state.muteAttempts >= 2 ? 'MAX!!' : '100%';

  fakeMuteBtn.classList.remove('shake');
  void fakeMuteBtn.offsetWidth;
  fakeMuteBtn.classList.add('shake');

  burstConfetti(e.clientX, e.clientY, 25);
  showToast(msg);
});

fullscreenBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!state.revealed) return;

  state.hasInteracted = true;

  if (isFullscreen()) {
    showToast('Udah fullscreen bre, biar makin jelas jogetnya 😎');
  } else {
    requestAppFullscreen();
    showToast('Mode Fullscreen aktif! Nikmati 4K Rickroll 🕺');
  }
});

copyLinkBtn.addEventListener('click', async (e) => {
  e.stopPropagation();
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast('Link jebakan dicopy! Gas kirim ke temenmu biar gak sendirian 😈');
    burstConfetti(e.clientX, e.clientY, 30);
  } catch (_) {
    showToast('Copy manual dari address bar aja ya, kirim ke temenmu 😈');
  }
});

if (CONFIG.trollRightClick) {
  document.addEventListener('contextmenu', (e) => {
    if (!state.revealed) return;
    e.preventDefault();
    showToast('Mau klik kanan ngapain hayo? Ketahuan 👀');
    burstConfetti(e.clientX, e.clientY, 18);
  });
}

if (CONFIG.confirmBeforeLeave) {
  window.addEventListener('beforeunload', (e) => {
    if (state.revealed && state.hasInteracted) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
}

// Timer, rank, lyrics & tab title
function formatTimer(ms) {
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSec = Math.floor(totalTenths / 10);
  const secs = totalSec % 60;
  const mins = Math.floor(totalSec / 60);

  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

function updateTimerAndRank() {
  const elapsedMs = performance.now() - state.startedAt;
  const elapsedSec = elapsedMs / 1000;

  timerValueEl.textContent = formatTimer(elapsedMs);

  let targetRankIdx = 0;
  for (let i = 0; i < CONFIG.ranks.length; i++) {
    if (elapsedSec >= CONFIG.ranks[i].seconds) {
      targetRankIdx = i;
    }
  }

  if (targetRankIdx !== state.currentRankIndex) {
    state.currentRankIndex = targetRankIdx;
    const rank = CONFIG.ranks[targetRankIdx];
    rankBadgeEl.textContent = rank.badge;

    if (rank.toast) {
      showToast(rank.toast);
      burstConfetti(window.innerWidth / 2, 120, 45);
    }
  }
}

function updateLyrics() {
  const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
  const useFullTimeline =
    CONFIG.lyricMode === 'full' ||
    (CONFIG.lyricMode === 'auto' && duration >= 120);

  let currentText = '';
  let nextText = '';

  if (useFullTimeline) {
    const t = video.currentTime || 0;
    let idx = 0;
    for (let i = 0; i < FULL_LYRICS.length; i++) {
      if (t >= FULL_LYRICS[i].t) idx = i;
      else break;
    }
    currentText = FULL_LYRICS[idx].text;
    nextText = FULL_LYRICS[(idx + 1) % FULL_LYRICS.length].text;
  } else {
    const timeSource = duration > 0
      ? video.currentTime
      : (performance.now() - state.startedAt) / 1000;
    const idx = Math.floor(timeSource / 2.124) % CHORUS_LYRICS.length;
    currentText = CHORUS_LYRICS[idx];
    nextText = CHORUS_LYRICS[(idx + 1) % CHORUS_LYRICS.length];
  }

  if (currentText !== state.lastLyricText) {
    state.lastLyricText = currentText;
    lyricCurrentEl.textContent = currentText;
    lyricNextEl.textContent = nextText;

    lyricCurrentEl.classList.remove('lyric-pop');
    void lyricCurrentEl.offsetWidth;
    lyricCurrentEl.classList.add('lyric-pop');
  }

  if (duration > 0) {
    const pct = Math.min(100, (video.currentTime / duration) * 100);
    progressFillEl.style.width = `${pct.toFixed(1)}%`;
  } else {
    const fakePct = (((performance.now() - state.startedAt) / 1000) % 20) * 5;
    progressFillEl.style.width = `${fakePct.toFixed(1)}%`;
  }
}

function startLoops() {
  if (state.loopsStarted) return;
  state.loopsStarted = true;

  updateTimerAndRank();
  updateLyrics();

  setInterval(() => {
    updateTimerAndRank();
    updateLyrics();
  }, 100);

  setInterval(() => {
    const sec = Math.floor((performance.now() - state.startedAt) / 1000);
    const title = CONFIG.tabTitles[state.tabTitleIndex % CONFIG.tabTitles.length];
    document.title = `${title} (${sec}d)`;
    state.tabTitleIndex += 1;
  }, 2200);
}

// Toast
function showToast(message) {
  while (toastStackEl.children.length >= 3) {
    toastStackEl.firstElementChild.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastStackEl.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3200);
}

// Confetti canvas
const CONFETTI_COLORS = ['#ff2e63', '#08f7fe', '#ffd166', '#9d4edd', '#06d6a0', '#ffffff'];
const PARTY_EMOJIS = ['🎵', '🕺', '🔥', '😜'];
const particles = [];
let confettiLoopRunning = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = Math.floor(window.innerWidth * dpr);
  confettiCanvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function burstConfetti(x, y, count = 40) {
  const allowed = Math.max(0, 260 - particles.length);
  const spawn = Math.min(count, allowed);

  for (let i = 0; i < spawn; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8.5;
    const isEmoji = Math.random() < 0.14;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.5,
      size: isEmoji ? 16 + Math.random() * 8 : 6 + Math.random() * 7,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      life: 1,
      decay: 0.012 + Math.random() * 0.012,
      emoji: isEmoji ? PARTY_EMOJIS[Math.floor(Math.random() * PARTY_EMOJIS.length)] : null,
    });
  }

  if (!confettiLoopRunning && particles.length > 0) {
    confettiLoopRunning = true;
    requestAnimationFrame(renderConfetti);
  }
}

function renderConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.24;
    p.vx *= 0.99;
    p.rotation += p.vr;
    p.life -= p.decay;

    if (p.life <= 0 || p.y > window.innerHeight + 40) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    if (p.emoji) {
      ctx.font = `${Math.round(p.size)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.emoji, 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
    }

    ctx.restore();
  }

  if (particles.length > 0) {
    requestAnimationFrame(renderConfetti);
  } else {
    confettiLoopRunning = false;
  }
}

function init() {
  resizeCanvas();

  if (CONFIG.videoSrc && video.getAttribute('src') !== CONFIG.videoSrc) {
    video.src = CONFIG.videoSrc;
  }

  attemptDirectUnmutedAutoplay();
}

init();
