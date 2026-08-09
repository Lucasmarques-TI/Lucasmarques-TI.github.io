const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const buttons = document.getElementById("buttons");
const success = document.getElementById("success");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

function moveNo() {
  const area = buttons.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  // Move the button around the visible screen, keeping it tappable but evasive.
  const maxX = Math.max(12, window.innerWidth - btn.width - 18);
  const maxY = Math.max(80, window.innerHeight - btn.height - 80);

  const x = Math.random() * maxX - area.left;
  const y = Math.random() * maxY - area.top;

  noBtn.style.position = "fixed";
  noBtn.style.left = Math.max(10, Math.min(window.innerWidth - btn.width - 10, x + area.left)) + "px";
  noBtn.style.top = Math.max(60, Math.min(window.innerHeight - btn.height - 60, y + area.top)) + "px";
  noBtn.style.zIndex = 50;
  noBtn.style.transform = `rotate(${(Math.random() * 18 - 9).toFixed(1)}deg)`;
}

["mouseenter", "touchstart", "pointerdown"].forEach(evt => {
  noBtn.addEventListener(evt, (e) => {
    e.preventDefault();
    moveNo();
  }, { passive: false });
});

yesBtn.addEventListener("click", () => {
  success.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  createHearts(35);
  music.play().catch(() => {});
});

musicBtn.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicBtn.textContent = "🔊 Música ligada";
    } else {
      music.pause();
      musicBtn.textContent = "🎵 Tocar música";
    }
  } catch {
    musicBtn.textContent = "🎵 Adicione sonho-de-amor.mp3";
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
