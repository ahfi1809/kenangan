/* ============================================================
   script.js — Our Sweet Memories
   ============================================================ */

/* ── FLOATING HEARTS ── */
(function spawnHearts() {
  const EMOJIS = ['💕','💖','💗','💓','🌸','✨','🍓','💌','🦋','💫','🌷','💝'];
  const bg = document.getElementById('heartsBg');
  for (let i = 0; i < 24; i++) {
    const el = document.createElement('span');
    el.className = 'heart-particle';
    el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    el.style.left             = Math.random() * 100 + 'vw';
    el.style.fontSize         = (1 + Math.random() * 1.2) + 'rem';
    el.style.animationDuration= (7 + Math.random() * 9)   + 's';
    el.style.animationDelay   = (Math.random() * 10)       + 's';
    bg.appendChild(el);
  }
})();


/* ── LIGHTBOX ── */
function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});


/* ── COUNTDOWN ── */
var startDateInput = document.getElementById('startDate');

// Default: 1 year ago
var defaultStart = new Date();
defaultStart.setFullYear(defaultStart.getFullYear() - 1);
startDateInput.value = defaultStart.toISOString().split('T')[0];

function updateCountdown() {
  var start = new Date(startDateInput.value);
  if (isNaN(start)) return;
  var diff = Date.now() - start.getTime();
  if (diff < 0) diff = 0;

  var totalSecs  = Math.floor(diff / 1000);
  var totalMins  = Math.floor(totalSecs  / 60);
  var totalHours = Math.floor(totalMins  / 60);
  var totalDays  = Math.floor(totalHours / 24);
  var totalMonths= Math.floor(totalDays  / 30.44);
  var years      = Math.floor(totalMonths / 12);

  document.getElementById('cdYears').textContent  = years;
  document.getElementById('cdMonths').textContent = totalMonths % 12;
  document.getElementById('cdDays').textContent   = Math.floor(totalDays % 30.44);
  document.getElementById('cdHours').textContent  = totalHours % 24;
  document.getElementById('cdMins').textContent   = totalMins  % 60;
  document.getElementById('cdSecs').textContent   = totalSecs  % 60;
}

startDateInput.addEventListener('change', updateCountdown);
setInterval(updateCountdown, 1000);
updateCountdown();


/* ── LOVE METER ── */
function calcLove() {
  var editables = document.querySelectorAll('.editable');
  var n1 = (editables[0] ? editables[0].textContent.trim() : '') || 'A';
  var n2 = (editables[1] ? editables[1].textContent.trim() : '') || 'B';

  var combined = (n1 + n2).toLowerCase().replace(/\s/g, '');
  var score = 0;
  for (var i = 0; i < combined.length; i++) {
    score = (score * 31 + combined.charCodeAt(i)) % 101;
  }
  score = Math.max(70, score); // always high 💖

  var bar     = document.getElementById('meterBar');
  var pct     = document.getElementById('meterPct');
  var msg     = document.getElementById('meterMsg');
  var nameEl  = document.getElementById('meterNames');

  nameEl.textContent = n1 + ' ❤️ ' + n2;
  bar.style.width    = score + '%';
  pct.textContent    = score + '%';

  if      (score >= 95) msg.textContent = '💖 Kalian sempurna banget!';
  else if (score >= 85) msg.textContent = '🌸 Sangat cocok satu sama lain!';
  else                  msg.textContent = '💕 Cinta kalian sangat kuat!';

  // Confetti burst
  for (var b = 0; b < 14; b++) burstEmoji();
}

function burstEmoji() {
  var EMOJIS = ['💕','💖','🌸','✨','🍓','💌','🦋','💫','🌷','💝'];
  var el = document.createElement('span');
  el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  el.style.cssText =
    'position:fixed;pointer-events:none;z-index:9999;' +
    'font-size:' + (1.2 + Math.random() * 1.2) + 'rem;' +
    'left:'      + (10  + Math.random() * 80)   + 'vw;' +
    'top:'       + (20  + Math.random() * 60)   + 'vh;' +
    'animation:floatUp ' + (1.5 + Math.random()) + 's ease forwards;';
  document.body.appendChild(el);
  setTimeout(function() { el.remove(); }, 2500);
}


/* ── BUCKET LIST ── */
var wishes = [
  { text: 'Pergi ke pantai berdua 🏖️',      done: false },
  { text: 'Nonton bintang bareng 🌟',         done: false },
  { text: 'Masak bareng di rumah 🍳',          done: true  },
  { text: 'Road trip ke kota baru 🚗',         done: false },
  { text: 'Foto prewed 📸',                    done: false },
];

function renderWishes() {
  var ul = document.getElementById('wishList');
  ul.innerHTML = '';
  wishes.forEach(function(w, i) {
    var li = document.createElement('li');
    if (w.done) li.classList.add('done');
    li.innerHTML =
      '<span class="wish-icon" onclick="toggleWish(' + i + ')">' +
        (w.done ? '✅' : '🔲') +
      '</span>' +
      '<span onclick="toggleWish(' + i + ')" style="cursor:pointer;flex:1">' +
        escapeHtml(w.text) +
      '</span>' +
      '<button class="del-btn" onclick="delWish(' + i + ')">🗑️</button>';
    ul.appendChild(li);
  });
}

function toggleWish(i) {
  wishes[i].done = !wishes[i].done;
  renderWishes();
}

function delWish(i) {
  wishes.splice(i, 1);
  renderWishes();
}

function addWish() {
  var inp = document.getElementById('wishInput');
  var val = inp.value.trim();
  if (!val) return;
  wishes.push({ text: val, done: false });
  inp.value = '';
  renderWishes();
}

document.getElementById('wishInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addWish();
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

renderWishes();