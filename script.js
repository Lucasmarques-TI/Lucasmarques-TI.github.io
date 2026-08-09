document.addEventListener("DOMContentLoaded", function () {
  const noBtn = document.getElementById("no");
  const yesBtn = document.getElementById("yes");
  const success = document.getElementById("success");
  const music = document.getElementById("music");
  const musicBtn = document.getElementById("musicBtn");

  function moveNo() {
    const w = noBtn.offsetWidth;
    const h = noBtn.offsetHeight;
    const margin = 12;

    const maxX = Math.max(margin, window.innerWidth - w - margin);
    const maxY = Math.max(70, window.innerHeight - h - margin);

    const x = margin + Math.random() * Math.max(1, maxX - margin);
    const y = 55 + Math.random() * Math.max(1, maxY - 55);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.zIndex = "9999";
    noBtn.style.transform =
      "rotate(" + (Math.random() * 20 - 10) + "deg)";
  }

  // Desktop: foge assim que o mouse chega perto.
  noBtn.addEventListener("mouseenter", moveNo);

  // Celular: foge no primeiro toque.
  noBtn.addEventListener("touchstart", function (e) {
    e.preventDefault();
    moveNo();
  }, { passive: false });

  // Se ainda conseguir clicar, foge novamente.
  noBtn.addEventListener("click", function (e) {
    e.preventDefault();
    moveNo();
  });

  yesBtn.addEventListener("click", function () {
    success.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    createHearts(40);

    // O navegador permite áudio iniciado por uma ação do usuário.
    if (music) {
      music.currentTime = 0;
      music.play().then(function () {
        if (musicBtn) musicBtn.textContent = "🔊 Música ligada";
      }).catch(function () {
        if (musicBtn) musicBtn.textContent = "🎵 Toque aqui para ouvir";
      });
    }
  });

  if (musicBtn) {
    musicBtn.addEventListener("click", function () {
      if (!music) return;

      if (music.paused) {
        music.play().then(function () {
          musicBtn.textContent = "🔊 Música ligada";
        }).catch(function () {
          musicBtn.textContent = "⚠️ Não foi possível tocar";
        });
      } else {
        music.pause();
        musicBtn.textContent = "🎵 Tocar música";
      }
    });
  }

  function createHearts(count) {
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
      setTimeout(function () { heart.remove(); }, 10000);
    }
  }

  setInterval(function () {
    createHearts(1);
  }, 1400);
});
