const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const success = document.getElementById("success");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let noMoving = false;

function moveNo() {
  if (noMoving) return;
  noMoving = true;

  const rect = noBtn.getBoundingClientRect();
  const margin = 12;

  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(margin, window.innerHeight - rect.height - margin);

  // Evita deixar o botão exatamente onde estava.
  let x, y;
  do {
    x = margin + Math.random() * Math.max(1, maxX - margin);
    y = margin + Math.random() * Math.max(1, maxY - margin);
  } while (
    Math.abs(x - rect.left) < 90 &&
    Math.abs(y - rect.top) < 70
  );

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = "9999";
  noBtn.style.margin = "0";
  noBtn.style.transform = `rotate(${(Math.random() * 16 - 8).toFixed(1)}deg)`;

  setTimeout(() => {
    noMoving = false;
  }, 180);
}

// PC: basta aproximar o mouse.
noBtn.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") moveNo();
});

// Celular/tablet: toca no botão e ele foge antes do clique.
noBtn.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  moveNo();
});

// Fallback para navegadores que usam touch events.
noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNo();
}, { passive: false });

// Se ainda assim houver clique, foge novamente.
noBtn.addEventListener("click", (event) => {
  event.preventDefault();
  moveNo();
});

async function startMusic() {
  if (!music) return false;

  try {
    music.currentTime = 0;
    await music.play();
    musicBtn.textContent = "🔊 Música ligada";
    return true;
  } catch (error) {
    musicBtn.textContent = "🎵 Coloque o MP3 no site";
    return false;
  }
}

yesBtn.addEventListener("click", async () => {
  success.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  createHearts(40);
  await startMusic();
});

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    musicBtn.textContent = "🎵 Tocar música";
  }
});

function createHearts(count = 10) {
  const symbols = ["❤️", "💕", "💗", "💖", "💘"];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";
    heart.style.fontSize = (14 + Math.random() * 20) + "px";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }
}

setInterval(() => createHearts(1), 1400);
