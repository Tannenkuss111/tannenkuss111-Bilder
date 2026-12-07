(() => {
  // Jahreszeit und Sondertage erkennen
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  let season = "snow";

  if ((month === 11 && day === 31) ||
      (month === 0 && day === 1)) {
    season = "fireworks";
  } else if (month === 11 || month === 0 || month === 1) {
    season = "snow";
  } else if (month >= 8 && month <= 10) {
    season = "leaves";
  } else if (month >= 2 && month <= 4) {
    season = "blossoms";
  } else {
    season = "summer";
  }

  // Animation bei reduzierter Bewegung deaktivieren
  if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches) return;

  // Zeichenfläche erstellen
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  Object.assign(canvas.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "999999"
  });

  document.body.appendChild(canvas);

  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  // Farben
  const colors = {
    snow: ["#ffffff", "#d9efff", "#b8dfff"],
    leaves: ["#c77b30", "#d9a441", "#9d5425", "#e5bd58"],
    blossoms: ["#f5b5c8", "#fff0f5", "#f7d6e0"],
    summer: ["#fff3a6", "#ffffff", "#d9f5b5"],
    fireworks: ["#ffd700", "#ffae42", "#ffffff", "#ff6347"]
  };

  const particles = [];

  function addParticle() {
    particles.push({
      x: Math.random() * width,
      y: -15,
      size: 2 + Math.random() * 5,
      speed: 0.8 + Math.random() * 2,
      drift: Math.random() * 1.5 - 0.75,
      angle: Math.random() * 6,
      color: colors[season][
        Math.floor(Math.random() * colors[season].length)
      ],
      life: 100
    });
  }

  // Feuerwerk erzeugen
  function firework() {
    const x = Math.random() * width;
    const y = height * (0.15 + Math.random() * 0.4);

    for (let i = 0; i < 55; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 4;

      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors.fireworks[
          Math.floor(Math.random() * colors.fireworks.length)
        ],
        life: 65,
        size: 2 + Math.random() * 2
      });
    }
  }

  let lastFirework = 0;
  let running = true;
  let animationFrame;

  function animate(time) {
    if (!running) return;

    ctx.clearRect(0, 0, width, height);

    if (season !== "fireworks" && Math.random() < 0.4) {
      addParticle();
    }

    if (season === "fireworks" && time - lastFirework > 650) {
      firework();
      lastFirework = time;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      ctx.globalAlpha = Math.max(0, p.life / 100);
      ctx.fillStyle = p.color;

      if (season === "fireworks") {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life -= 1.2;
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.beginPath();

        if (season === "snow") {
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        } else {
          ctx.ellipse(
            0, 0, p.size, p.size * 0.55,
            0, 0, Math.PI * 2
          );
        }

        ctx.fill();
        ctx.restore();

        p.y += p.speed;
        p.x += p.drift;
        p.angle += 0.015;
        p.life -= 0.1;
      }

      if (p.life <= 0 || p.y > height + 20) {
        particles.splice(i, 1);
      }
    }

    ctx.globalAlpha = 1;
    animationFrame = requestAnimationFrame(animate);
  }

  // SOFORT starten
  animationFrame = requestAnimationFrame(animate);

  // Nach exakt 10 Sekunden beenden
  setTimeout(() => {
    running = false;
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resize);
    canvas.remove();
  }, 10000);

})();
