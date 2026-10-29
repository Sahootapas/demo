const celebrateButton = document.getElementById('celebrateButton');
const againButton = document.getElementById('againButton');
const toast = document.getElementById('toast');
const soundButton = document.getElementById('soundButton');
const soundLabel = document.getElementById('soundLabel');
const soundIcon = document.getElementById('soundIcon');

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function launchConfetti(amount = 110) {
  const colors = ['#f17ca4', '#d9a5ed', '#ffd166', '#a9d9ce', '#fff'];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 260}px`);
    piece.style.animationDuration = `${3 + Math.random() * 3}s`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
  }
}

function floatHearts(amount = 18) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = ['♥', '♡', '✦'][Math.floor(Math.random() * 3)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    heart.style.animationDuration = `${3 + Math.random() * 2}s`;
    heart.style.animationDelay = `${Math.random() * 1.2}s`;
    document.body.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
}

function celebrate() {
  launchConfetti();
  floatHearts();
  showToast('Your wish is on its way, Liki! ✨');
  document.getElementById('surprise').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

celebrateButton.addEventListener('click', celebrate);
againButton.addEventListener('click', () => {
  launchConfetti(150);
  floatHearts(26);
  showToast('More birthday magic for you! 💖');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// This button is intentionally a playful surprise rather than autoplaying audio.
// Browsers block unexpected audio, and this page works beautifully without music.
soundButton.addEventListener('click', () => {
  soundButton.setAttribute('aria-pressed', 'true');
  soundIcon.textContent = '✨';
  soundLabel.textContent = 'Surprise activated!';
  launchConfetti(55);
  floatHearts(12);
  showToast('A little sparkle, just for you ✨');
  setTimeout(() => {
    soundButton.setAttribute('aria-pressed', 'false');
    soundIcon.textContent = '♫';
    soundLabel.textContent = 'A little surprise';
  }, 3000);
});

// A few gentle sparkles in the background.
const sparkleLayer = document.querySelector('.sparkle-layer');
for (let i = 0; i < 22; i++) {
  const sparkle = document.createElement('span');
  sparkle.textContent = i % 2 ? '✦' : '·';
  sparkle.style.position = 'fixed';
  sparkle.style.left = `${Math.random() * 100}vw`;
  sparkle.style.top = `${Math.random() * 100}vh`;
  sparkle.style.color = '#e8b6ce';
  sparkle.style.opacity = `${0.15 + Math.random() * 0.4}`;
  sparkle.style.fontSize = `${8 + Math.random() * 13}px`;
  sparkle.style.pointerEvents = 'none';
  sparkleLayer.appendChild(sparkle);
}
