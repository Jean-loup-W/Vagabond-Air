let clickCount = 0;
let isUnlocked = false;
let animationId = null;

let screen = document.getElementById('dvd-screen');
let emoji = document.getElementById('dvd-emoji');

function getDVDOverlay() {
  if (screen && !document.body.contains(screen)) {
    screen = null;
    emoji = null;
  }

  if (!screen) {
    screen = document.createElement('div');
    screen.id = 'dvd-screen';
    screen.style.cssText = 'display: none; position: fixed; inset: 0; width: 100vw; height: 100vh; background: transparent; z-index: 9999; overflow: hidden; pointer-events: none;';
    document.body.appendChild(screen);
  }

  if (!emoji || !screen.contains(emoji)) {
    emoji = document.createElement('div');
    emoji.id = 'dvd-emoji';
    emoji.textContent = '💿';
    emoji.style.cssText = 'position: absolute; font-size: 45px; line-height: 1; user-select: none; -webkit-user-select: none; pointer-events: none;';
    screen.appendChild(emoji);
  }

  return { screen, emoji };
}

// --- FONCTION SONORE ---
function playTingSound(step) {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = 400 + (step * 80); 

    const volume = step / 10;
    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3);
  } catch (e) {
    // Silencieux si non supporté
  }
}

// --- GESTION DU CLIC ET TRANSFORMATION ---
document.addEventListener('click', (event) => {
    const target = event.target;
    const logo = target instanceof Element
      ? target.closest('#logo-vaga, .logo-accueil')
      : null;

    if (!logo || isUnlocked) return;
    clickCount++;
    playTingSound(clickCount);

    logo.style.transition = 'transform 0.2s ease';
    const newScale = 1 - (clickCount * 0.07);
    logo.style.transform = `scale(${Math.max(0, newScale)})`;

    if (clickCount === 10) {
      isUnlocked = true;
      
      const rect = logo.getBoundingClientRect();
      logo.style.visibility = 'hidden'; 

      const startX = rect.left + (rect.width / 2) - 20;
      const startY = rect.top + (rect.height / 2) - 20;

      const overlay = getDVDOverlay();
      startDVDMode(startX, startY, overlay.screen, overlay.emoji);
    }
});

function startDVDMode(startX, startY, screen, emoji) {
  screen.style.position = 'fixed';
  screen.style.inset = '0';
  screen.style.width = '100vw';
  screen.style.height = '100vh';
  screen.style.zIndex = '2147483646';
  screen.style.display = 'block';

  emoji.style.position = 'absolute';
  emoji.style.zIndex = '1';
  emoji.style.display = 'block';

  let x = startX;
  let y = startY;

  // 1. DIRECTION INITIALE TOTALE ET ÉCHELONNÉE
  // Choisit un sens aléatoire (gauche/droite et haut/bas)
  const dirX = Math.random() < 0.5 ? 1 : -1;
  const dirY = Math.random() < 0.5 ? 1 : -1;
  
  // Vitesse de départ aléatoire entre 2 et 4.5
  let speedX = (2 + Math.random() * 2.5) * dirX;
  let speedY = (2 + Math.random() * 2.5) * dirY;

  function animate() {
    const maxX = Math.max(0, window.innerWidth - emoji.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - emoji.offsetHeight);

    x += speedX;
    y += speedY;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    // 2. REBONDS ALEATOIRES ET DYNAMIQUES
    // Rebond horizontal
    if (x <= 0 || x >= maxX) {
      speedX *= -1; // Inverse le sens horizontal
      // Recalcule speedY avec une forte variation aléatoire
      const randomFactor = (Math.random() - 0.5) * 3; 
      speedY += randomFactor;
    }

    // Rebond vertical
    if (y <= 0 || y >= maxY) {
      speedY *= -1; // Inverse le sens vertical
      // Recalcule speedX avec une forte variation aléatoire
      const randomFactor = (Math.random() - 0.5) * 3; 
      speedX += randomFactor;
    }

    // --- RÉGULATEUR DE VITESSE (Garde le chaos sous contrôle) ---
    const maxSpeed = 5;
    const minSpeed = 1.8;

    if (Math.abs(speedX) > maxSpeed) speedX = Math.sign(speedX) * maxSpeed;
    if (Math.abs(speedX) < minSpeed) speedX = Math.sign(speedX) * minSpeed;

    if (Math.abs(speedY) > maxSpeed) speedY = Math.sign(speedY) * maxSpeed;
    if (Math.abs(speedY) < minSpeed) speedY = Math.sign(speedY) * minSpeed;

    emoji.style.left = x + 'px';
    emoji.style.top = y + 'px';

    animationId = requestAnimationFrame(animate);
  }

  animate();
}