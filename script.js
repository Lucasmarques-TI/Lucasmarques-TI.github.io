const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const success = document.getElementById("success");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

function moveNo() {
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  const margin = 15;

  // Área segura da tela
  const maxX = window.innerWidth - btnWidth - margin;
  const maxY = window.innerHeight - btnHeight - margin;

  // Gera uma posição aleatória
  const x = margin + Math.random() * Math.max(1, maxX - margin);
  const y = margin + Math.random() * Math.max(1, maxY - margin);

  // Faz o botão sair do lugar original e aparecer em outro ponto
  noBtn.style.position = "fixed";
  noBtn.style.left = ${x}px;
  noBtn.style.top = ${y}px;
  noBtn.style.zIndex = "9999";

  // Pequena rotação para ficar mais engraçado
  const rotation = Math.random() * 20 - 10;
  noBtn.style.transform = rotate(${rotation}deg);
}

// Computador: quando passar o mouse em cima, ele foge
noBtn.addEventListener("mouseenter", function () {
  moveNo();
});

// Celular: quando tentar tocar, ele foge
noBtn.addEventListener("touchstart", function (event) {
  event.preventDefault();
  moveNo();
}, { passive: false });

// Caso consiga clicar mesmo assim, ele foge novamente
noBtn.addEventListener("click", function (event) {
  event.preventDefault();
  moveNo();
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
    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration =
      (4 + Math.random() * 5) + "s";
    heart.style.fontSize =
      (14 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
  }
}

setInterval(() => createHearts(1), 1400);