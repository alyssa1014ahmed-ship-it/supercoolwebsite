const darkModeButton = document.getElementById('darkModeButton');
const musicButton = document.getElementById('musicButton');
const classicalMusic = document.getElementById('classicalMusic');

// Music toggle function
function toggleMusic() {
  if (!classicalMusic) return;
  if (classicalMusic.paused) {
    classicalMusic.play();
    if (musicButton) musicButton.textContent = '🎵 Music: ON';
  } else {
    classicalMusic.pause();
    if (musicButton) musicButton.textContent = '🔇 Music: OFF';
  }
}

// Dark mode toggle function
function toggleDarkMode() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  if (darkModeButton) {
    darkModeButton.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  }
}

// Create twinkling stars
function createStars() {
  const starCount = 100;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'stars';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (2 + Math.random() * 2) + 's';
    document.body.appendChild(star);
  }
}

// Button event listeners
if (musicButton) {
  musicButton.addEventListener('click', toggleMusic);
}
if (darkModeButton) {
  darkModeButton.addEventListener('click', toggleDarkMode);
}

// Start creating stars when page loads
window.addEventListener('load', createStars);
window.addEventListener('mousemove', handleMouseSparkle);
document.body.addEventListener('dblclick', createRandomNote);

// Auto-play music and initialize eggs when page loads
window.addEventListener('load', () => {
  if (classicalMusic) {
    classicalMusic.play();
  }
  initializeEasterEggs();
  startSwarmCycle();
});

// ===== MOUSE SPARKLE TRAIL =====
let lastSparkleTime = 0;

function handleMouseSparkle(event) {
  const now = performance.now();
  if (now - lastSparkleTime < 40) return;
  lastSparkleTime = now;
  createMouseSparkle(event.clientX, event.clientY);
}

function createMouseSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.className = 'mouse-sparkle';
  sparkle.style.left = x + 'px';
  sparkle.style.top = y + 'px';
  document.body.appendChild(sparkle);
  requestAnimationFrame(() => sparkle.classList.add('visible'));
  setTimeout(() => sparkle.remove(), 500);
}

// ===== INTERACTIVE CHARACTERS =====
const draggableItems = document.querySelectorAll('.draggable-item');

// Make draggable emojis and characters interactive
let draggedCharacter = null;
let dragOffsetX = 0;
let dragOffsetY = 0;

draggableItems.forEach(item => {
  item.addEventListener('click', (e) => {
    item.style.animation = 'none';
    setTimeout(() => {
      item.style.animation = '';
    }, 10);
    createSparkles(e.pageX, e.pageY);
  });

  item.addEventListener('mouseenter', () => {
    item.style.cursor = 'grab';
  });

  item.addEventListener('pointerdown', (e) => {
    draggedCharacter = item;
    const rect = item.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;
    item.setPointerCapture(e.pointerId);
    item.style.cursor = 'grabbing';
    item.style.animation = 'none';
    e.preventDefault();
  });
});


// Move the dragged character with the pointer
document.addEventListener('pointermove', (e) => {
  if (!draggedCharacter) return;
  draggedCharacter.style.left = e.clientX - dragOffsetX + 'px';
  draggedCharacter.style.top = e.clientY - dragOffsetY + 'px';
});

// Stop dragging on pointer release
document.addEventListener('pointerup', (e) => {
  if (!draggedCharacter) return;
  draggedCharacter.releasePointerCapture(e.pointerId);
  draggedCharacter.style.cursor = 'grab';
  draggedCharacter.style.animation = '';
  draggedCharacter = null;
});

// Create sparkle effect when clicking characters
function createSparkles(x, y) {
  for (let i = 0; i < 10; i++) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.fontSize = '20px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '999';
    sparkle.innerHTML = '✨';
    
    document.body.appendChild(sparkle);
    
    // Animate sparkle
    const angle = (Math.PI * 2 * i) / 10;
    const velocity = 5;
    let posX = x;
    let posY = y;
    let opacity = 1;
    
    const animate = () => {
      posX += Math.cos(angle) * velocity;
      posY += Math.sin(angle) * velocity;
      opacity -= 0.05;
      
      sparkle.style.left = posX + 'px';
      sparkle.style.top = posY + 'px';
      sparkle.style.opacity = opacity;
      
      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        sparkle.remove();
      }
    };
    
    animate();
  }
}

function initializeEasterEggs() {
  let eggs = Array.from(document.querySelectorAll('.easter-egg'));
  const messages = shuffleArray([
    'You found a secret soot friend!',
    'A hidden Ghibli whisper appears.',
    'This secret note says: keep exploring!'
  ]);

  if (eggs.length === 0) {
    eggs = createRandomEasterEggs(messages);
  } else {
    randomizeEggPositions(eggs, messages);
  }

  eggs.forEach((egg, index) => {
    egg.dataset.message = messages[index % messages.length];
    egg.addEventListener('click', (e) => {
      e.stopPropagation();
      showEggMessage(egg.dataset.message);
      createSparkles(e.pageX, e.pageY);
    });
  });
}

function createRandomEasterEggs(messages) {
  const eggs = [];
  for (let i = 0; i < messages.length; i++) {
    const egg = document.createElement('div');
    egg.className = 'easter-egg';
    egg.textContent = '⚫';
    egg.dataset.message = messages[i];
    positionEggRandomly(egg);
    document.body.appendChild(egg);
    eggs.push(egg);
  }
  return eggs;
}

function randomizeEggPositions(eggs, messages) {
  eggs.forEach((egg, index) => {
    positionEggRandomly(egg);
    egg.dataset.message = messages[index % messages.length];
  });
}

function positionEggRandomly(egg) {
  const min = 10;
  const max = 80;
  egg.style.left = `${min + Math.random() * (max - min)}%`;
  egg.style.top = `${min + Math.random() * (max - min)}%`;
  egg.style.right = '';
  egg.style.bottom = '';
}

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function createRandomNote(event) {
  const options = ['𝄞', '𝄢', '♩', '♪', '🎻', '🎹'];
  const note = options[Math.floor(Math.random() * options.length)];
  const noteElement = document.createElement('div');
  noteElement.className = 'random-note';
  noteElement.textContent = note;
  noteElement.style.left = event.clientX + 'px';
  noteElement.style.top = event.clientY + 'px';
  document.body.appendChild(noteElement);

  requestAnimationFrame(() => {
    noteElement.classList.add('visible');
  });

  setTimeout(() => noteElement.remove(), 1200);
}

function startSwarmCycle() {
  setTimeout(() => {
    triggerSwarmOrFlicker();
    setInterval(triggerSwarmOrFlicker, 20000);
  }, 20000);
}

function triggerSwarmOrFlicker() {
  if (Math.random() < 0.01) {
    startFlicker();
  } else {
    const type = Math.random() < 0.5 ? 'violin' : 'piano';
    startSwarm(type);
  }
}

function startSwarm(type) {
  const count = 10 + Math.floor(Math.random() * 6);
  const icon = type === 'violin' ? '🎻' : '🎹';
  const direction = Math.random() < 0.5 ? 'right' : 'left';

  for (let i = 0; i < count; i++) {
    const swarmItem = document.createElement('div');
    swarmItem.className = `flying-swarm flying-${type} fly-${direction}`;
    swarmItem.textContent = icon;
    swarmItem.style.top = `${10 + Math.random() * 70}%`;
    swarmItem.style.animationDelay = `${Math.random() * 1.2}s`;
    swarmItem.style.opacity = `${0.6 + Math.random() * 0.25}`;
    if (direction === 'right') {
      swarmItem.style.left = '-8%';
    } else {
      swarmItem.style.right = '-8%';
    }
    document.body.appendChild(swarmItem);

    setTimeout(() => {
      swarmItem.remove();
    }, 11000);
  }
}

function startFlicker() {
  if (document.querySelector('.flicker-overlay')) return;
  const overlay = document.createElement('div');
  overlay.className = 'flicker-overlay';
  document.body.appendChild(overlay);
  setTimeout(() => {
    overlay.remove();
  }, 20000);
}

function createNewPageFromHeading(title) {
  const main = document.querySelector('main');
  if (!main) return;

  const pageSection = document.createElement('section');
  pageSection.className = 'card';
  const pageTitle = document.createElement('h2');
  pageTitle.textContent = title + ' - Extra Page';
  const pageParagraph = document.createElement('p');
  pageParagraph.textContent = 'This is a new page added by clicking the heading. You can write more about this topic here.';
  pageSection.appendChild(pageTitle);
  pageSection.appendChild(pageParagraph);
  main.appendChild(pageSection);
}

function addHeadingPageListeners() {
  const headings = document.querySelectorAll('main h2');
  headings.forEach(heading => {
    heading.style.cursor = 'pointer';
    heading.addEventListener('click', () => {
      createNewPageFromHeading(heading.textContent);
    });
  });
}

window.addEventListener('load', addHeadingPageListeners);

function showEggMessage(message) {
  const existing = document.querySelector('.egg-message');
  if (existing) existing.remove();

  const bubble = document.createElement('div');
  bubble.className = 'egg-message';
  bubble.textContent = message;
  document.body.appendChild(bubble);

  setTimeout(() => bubble.remove(), 2500);
}
