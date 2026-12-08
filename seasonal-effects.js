
(() => {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  const year = now.getFullYear();

  // Ostersonntag berechnen
  function easterDate(y) {
    const a = y % 19;
    const b = Math.floor(y / 100);
    const c = y % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = Math.floor((h + l - 7 * m + 114) / 31);
    const p = (h + l - 7 * m + 114) % 31;
    return new Date(y, n - 1, p + 1);
  }

  const easter = easterDate(year);
  const easterStart = new Date(year, easter.getMonth(), easter.getDate() - 2);
  const easterEnd = new Date(year, easter.getMonth(), easter.getDate() + 1);

  // Muttertag
  const mayFirst = new Date(year, 4, 1);
  const mothersDay = 1 + ((7 - mayFirst.getDay()) % 7) + 7;

  // Erster Advent
  const november27 = new Date(year, 10, 27);
  const firstAdvent = new Date(
    year, 10, 27 + ((7 - november27.getDay()) % 7)
  );

  const isAdvent =
    (month === 10 && day >= firstAdvent.getDate() &&
      (day - firstAdvent.getDate()) % 7 === 0) ||
    (month === 11 && day <= 23 &&
      new Date(year, 11, day).getDay() === 0);

  let effect = "summer";

  // Feiertage haben Vorrang
  if ((month === 11 && day === 31) || (month === 0 && day === 1)) {
    effect = "fireworks";
  } else if (month === 11 && day >= 24 && day <= 26) {
    effect = "christmas";
  } else if (month === 11 && day === 6) {
    effect = "nikolaus";
  } else if (isAdvent) {
    effect = "advent";
  } else if (month === 9 && day === 31) {
    effect = "halloween";
  } else if (month === 9 && day === 3) {
    effect = "unity";
  } else if (month === 3 && day === 30) {
    effect = "walpurgis";
  } else if (now >= easterStart && now <= easterEnd) {
    effect = "easter";
  } else if (
    (month === 1 && day === 14) ||
    (month === 4 && day === mothersDay)
  ) {
    effect = "hearts";
  } else {
    if ([11, 0, 1].includes(month)) effect = "snow";
    else if ([2, 3, 4].includes(month)) effect = "blossoms";
    else if ([5, 6, 7].includes(month)) effect = "summer";
    else effect = "leaves";
  }

  if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches) return;

  // Einstellungen
  const DURATION = 15000; // 15 Sekunden
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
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

  const palette = {
    snow: ["#ffffff", "#d9efff", "#b8dfff"],
    blossoms: ["#f5b5c8", "#fff0f5", "#f7d6e0"],
    summer: ["#fff3a6", "#ffffff", "#d9f5b5"],
    leaves: ["#c77b30", "#d9a441", "#9d5425", "#e5bd58"],
    fireworks: ["#ffd700", "#ffae42", "#ffffff", "#ff6347"],
    christmas: ["#ffffff", "#ffd700", "#d9efff"],
    nikolaus: ["#ff3030", "#ffffff", "#ffd700"],
    advent: ["#ffd700", "#fff1b8"],
    halloween: ["#ff7518", "#ffb347", "#7d3cff"],
    unity: ["#000000", "#dd0000", "#ffce00"],
    walpurgis: ["#ffd700", "#a855f7", "#ffffff"],
    easter: ["#ffb6c1", "#a7e8bd", "#ffe28a", "#b9c9ff"],
    hearts: ["#ff5b83", "#ffb6c1", "#ffffff"]
  };

  const particles = [];
  let running = true;
  let lastFirework = 0;
  let frame;

  function addParticle() {
    particles.push({
      x: Math.random() * width,
      y: -20,
      size: 3 + Math.random() * 5,
      speed: 0.8 + Math.random() * 2,
      drift: Math.random() * 1.5 - 0.75,
      angle: Math.random() * 6,
      rotationSpeed: (Math.random() - 0.5) * 0.025,
      color: palette[effect][
        Math.floor(Math.random() * palette[effect].length)
      ],
      life: 100
    });
  }

  // Feuerwerk
  function firework() {
    const x = width * (0.15 + Math.random() * 0.7);
    const y = height * (0.15 + Math.random() * 0.4);

    for (let i = 0; i < 65; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 4;

      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: palette.fireworks[
          Math.floor(Math.random() * palette.fireworks.length)
        ],
        life: 65,
        size: 2 + Math.random() * 2
      });
    }
  }

  // Sechszackiger Schneekristall
  function drawSnowflake(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);

    ctx.strokeStyle = p.color;
    ctx.lineWidth = Math.max(1, p.size * 0.18);
    ctx.lineCap = "round";

    // Dezenter Eiskristall-Schimmer
    ctx.shadowColor = "#b8e5ff";
    ctx.shadowBlur = p.size * 0.3;

    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate(Math.PI * i / 3);

      // Hauptarm
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -p.size * 2.2);
      ctx.stroke();

      // Verästelungen
      for (let j = 1; j <= 2; j++) {
        const y = -p.size * (0.7 + j * 0.55);
        const branch = p.size * 0.65;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(-branch, y - branch * 0.65);
        ctx.moveTo(0, y);
        ctx.lineTo(branch, y - branch * 0.65);
        ctx.stroke();
      }

      ctx.restore();
    }

    // Kleiner Mittelpunkt
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawHeart(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;

    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s, -s * 0.4, -s, s * 0.8, 0, s);
    ctx.bezierCurveTo(s, s * 0.8, s, -s * 0.4, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function drawParticle(p) {
    if (effect === "snow" || effect === "christmas") {
      drawSnowflake(p);
      return;
    }

    if (effect === "hearts") {
      drawHeart(p);
      return;
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;

    if (effect === "easter") {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.7, p.size, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (effect === "leaves" || effect === "blossoms") {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (effect === "unity") {
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function animate(time) {
    if (!running) return;

    ctx.clearRect(0, 0, width, height);

    if (effect !== "fireworks" && Math.random() < 0.15) {
      addParticle();
    }

    if (effect === "fireworks" && time - lastFirework > 650) {
      firework();
      lastFirework = time;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      ctx.globalAlpha = Math.max(0, p.life / 100);

      if (effect === "fireworks") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life -= 1.2;
      } else {
        drawParticle(p);
        p.y += p.speed;
        p.x += p.drift;
        p.angle += p.rotationSpeed;
        p.life -= 0.1;
      }

      if (p.life <= 0 || p.y > height + 30) {
        particles.splice(i, 1);
      }
    }

    ctx.globalAlpha = 1;
    frame = requestAnimationFrame(animate);
  }

  // Sofort starten
  frame = requestAnimationFrame(animate);

  // Nach 10 Sekunden beenden
  setTimeout(() => {
    running = false;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.remove();
  }, DURATION);

})();
