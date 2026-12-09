
(() => {
  "use strict";

  // ==========================================
  // TANNENKUSS111 – SAISONALE EFFEKTE
  // Echte Emojis statt gezeichneter Motive
  // ==========================================

  const date = new Date();
  const m = date.getMonth();
  const d = date.getDate();
  const y = date.getFullYear();

  // Ostersonntag berechnen
  function easterDate(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const dd = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - dd - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const z = Math.floor((a + 11 * h + 22 * l) / 451);
    const mo = Math.floor((h + l - 7 * z + 114) / 31);
    return new Date(year, mo - 1, (h + l - 7 * z + 114) % 31 + 1);
  }

  const easter = easterDate(y);
  const easterStart = new Date(y, easter.getMonth(), easter.getDate() - 2);
  const easterEnd = new Date(y, easter.getMonth(), easter.getDate() + 1, 23, 59, 59);

  const may1 = new Date(y, 4, 1);
  const mothersDay = 1 + (7 - may1.getDay()) % 7 + 7;

  const nov27 = new Date(y, 10, 27);
  const firstAdvent = new Date(y, 10, 27 + (7 - nov27.getDay()) % 7);

  const advent =
    (m === 10 && d >= firstAdvent.getDate() &&
      (d - firstAdvent.getDate()) % 7 === 0) ||
    (m === 11 && d <= 23 && new Date(y, 11, d).getDay() === 0);

  const choices = [
    ["snow", "❄️ Schnee"],
    ["blossoms", "🌸 Blüten"],
    ["summer", "☀️ Sommer"],
    ["leaves", "🍂 Herbstlaub"],
    ["christmas", "🎄 Weihnachten"],
    ["nikolaus", "🎅 Nikolaus"],
    ["advent", "🕯️ Advent"],
    ["fireworks", "🎆 Silvester"],
    ["halloween", "🎃 Halloween"],
    ["unity", "🇩🇪 Einheit"],
    ["walpurgis", "🔥 Walpurgis"],
    ["easter", "🐣 Ostern"],
    ["hearts", "❤️ Herzen"]
  ];

  // Automatische Auswahl nach Kalender
  let effect = "summer";

  if ((m === 11 && d === 31) || (m === 0 && d === 1)) effect = "fireworks";
  else if (m === 11 && d >= 24 && d <= 26) effect = "christmas";
  else if (m === 11 && d === 6) effect = "nikolaus";
  else if (advent) effect = "advent";
  else if (m === 9 && d === 31) effect = "halloween";
  else if (m === 9 && d === 3) effect = "unity";
  else if (m === 3 && d === 30) effect = "walpurgis";
  else if (date >= easterStart && date <= easterEnd) effect = "easter";
  else if ((m === 1 && d === 14) || (m === 4 && d === mothersDay)) effect = "hearts";
  else if ([11, 0, 1].includes(m)) effect = "snow";
  else if ([2, 3, 4].includes(m)) effect = "blossoms";
  else if ([5, 6, 7].includes(m)) effect = "summer";
  else effect = "leaves";

  // Testmodus: ?test=1&effect=hearts
  const params = new URLSearchParams(location.search);
  const test = params.get("test") === "1";

  if (test && choices.some(c => c[0] === params.get("effect"))) {
    effect = params.get("effect");
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Testauswahl einblenden
  if (test) {
    const panel = document.createElement("div");

    Object.assign(panel.style, {
      position: "fixed",
      top: "12px",
      right: "12px",
      zIndex: "1000001",
      padding: "9px 11px",
      borderRadius: "10px",
      background: "rgba(25,25,25,.92)",
      color: "#fff",
      font: "13px system-ui",
      boxShadow: "0 2px 12px #0005"
    });

    const label = document.createElement("label");
    label.textContent = "Effekt testen: ";

    const select = document.createElement("select");

    Object.assign(select.style, {
      maxWidth: "205px",
      padding: "5px",
      borderRadius: "6px"
    });

    choices.forEach(([value, title]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = title;
      option.selected = value === effect;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      const url = new URL(location.href);
      url.searchParams.set("test", "1");
      url.searchParams.set("effect", select.value);
      location.href = url.toString();
    });

    label.appendChild(select);
    panel.appendChild(label);
    document.body.appendChild(panel);
  }

  // ==========================================
  // SCHNEE – BISHERIGER ZEICHENSTIL BLEIBT
  // ==========================================

  if (effect === "snow") {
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

    let W = 0, H = 0, ratio = 1;

    function resize() {
      ratio = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth;
      H = innerHeight;
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(H * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    resize();
    addEventListener("resize", resize, { passive: true });

    const particles = [];
    const rand = (a, b) => a + Math.random() * (b - a);

    function spawn() {
      if (particles.length >= 65) return;

      particles.push({
        x: rand(0, W),
        y: -35,
        size: rand(15, 26),
        vy: rand(.65, 1.45),
        vx: rand(-.45, .45),
        angle: rand(-.5, .5),
        spin: rand(-.018, .018),
        phase: rand(0, 7),
        life: 100
      });
    }

    function drawSnow(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -p.size);
        ctx.moveTo(0, -p.size * .55);
        ctx.lineTo(-p.size * .25, -p.size * .78);
        ctx.moveTo(0, -p.size * .55);
        ctx.lineTo(p.size * .25, -p.size * .78);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }

    let stopping = false;
    let fadeAt = null;
    let lastFrame = 0;
    let running = true;

    function snowFrame(t) {
      if (!running) return;

      if (t - lastFrame < 22) {
        requestAnimationFrame(snowFrame);
        return;
      }

      lastFrame = t;
      ctx.clearRect(0, 0, W, H);

      if (stopping) {
        if (fadeAt === null) fadeAt = t;
        const alpha = Math.max(0, 1 - (t - fadeAt) / 3000);

        if (!alpha) {
          running = false;
          removeEventListener("resize", resize);
          canvas.remove();
          return;
        }

        ctx.globalAlpha = alpha;
      }

      if (!stopping && Math.random() < .14) spawn();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        drawSnow(p);
        p.y += p.vy;
        p.x += p.vx + Math.sin(t / 650 + p.phase) * .3;
        p.angle += p.spin;
        p.life -= .12;

        if (p.life <= 0 || p.y > H + 45) {
          particles.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(snowFrame);
    }

    requestAnimationFrame(snowFrame);
    setTimeout(() => { stopping = true; }, test ? 18000 : 10000);
    return;
  }

  // ==========================================
  // ECHTE EMOJIS FÜR ALLE ANDEREN JAHRESZEITEN
  // ==========================================

  const emojiSets = {
    blossoms: ["🌸", "🌺", "🌷", "🌼", "🪷"],
    summer: ["☀️", "🌞", "🦋", "🌻", "🌼"],
    leaves: ["🍂", "🍁", "🍃", "🍂"],
    christmas: ["🎄", "🎁", "🔔", "⭐", "🎅"],
    nikolaus: ["🎅", "🧑‍🎄", "🍬", "🎁", "⭐"],
    advent: ["🕯️", "⭐", "✨", "🕯️"],
    fireworks: ["🎆", "🎇", "✨", "🌟", "💥"],
    halloween: ["🎃", "👻", "🦇", "🕸️"],
    unity: ["🇩🇪", "🖤", "❤️", "💛"],
    walpurgis: ["🔥", "🧙‍♀️", "🧹", "✨"],
    easter: ["🐣", "🐰", "🥚", "🐥", "🌷"],
    hearts: ["❤️", "💕", "💖", "💗", "💘"]
  };

  const layer = document.createElement("div");

  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: "999999"
  });

  document.body.appendChild(layer);

  const particles = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  let running = true;
  let stopping = false;
  let fadeAt = null;
  let lastFrame = 0;
  let lastSpawn = 0;
  let lastRocket = 0;

  function makeEmoji(symbol, x, y, size) {
    const el = document.createElement("span");
    el.textContent = symbol;

    Object.assign(el.style, {
      position: "absolute",
      left: "0",
      top: "0",
      fontSize: size + "px",
      lineHeight: "1",
      whiteSpace: "nowrap",
      userSelect: "none",
      willChange: "transform, opacity",
      filter: "drop-shadow(0 2px 3px rgba(0,0,0,.12))"
    });

    layer.appendChild(el);

    return {
      el,
      x,
      y,
      vx: rand(-.45, .45),
      vy: rand(.65, 1.5),
      size,
      angle: rand(-.5, .5),
      spin: rand(-.025, .025),
      phase: rand(0, 7),
      life: 1,
      type: "fall"
    };
  }

  function spawnEmoji() {
    if (particles.length >= 38) return;

    const list = emojiSets[effect] || ["✨", "⭐"];
    const symbol = list[Math.floor(Math.random() * list.length)];

    particles.push(
      makeEmoji(symbol, rand(0, innerWidth), -45, rand(22, 34))
    );
  }

  // Silvester: Rakete steigt auf und explodiert in Emojis
  function launchRocket() {
    if (particles.length >= 30) return;

    const rocket = makeEmoji(
      Math.random() > .5 ? "🚀" : "🎇",
      rand(innerWidth * .15, innerWidth * .85),
      innerHeight + 20,
      rand(25, 34)
    );

    rocket.vx = rand(-.5, .5);
    rocket.vy = -rand(4.5, 7);
    rocket.type = "rocket";
    rocket.life = 1;

    particles.push(rocket);
  }

  function explode(x, y) {
    const symbols = ["✨", "🌟", "💥", "🎆", "⭐", "🎇"];

    for (let i = 0; i < 13; i++) {
      if (particles.length >= 65) break;

      const p = makeEmoji(
        symbols[Math.floor(Math.random() * symbols.length)],
        x,
        y,
        rand(16, 27)
      );

      const angle = Math.random() * Math.PI * 2;
      const speed = rand(1.3, 4);

      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.type = "burst";
      p.life = 1;
      p.spin = rand(-.06, .06);

      particles.push(p);
    }
  }

  function frame(t) {
    if (!running) return;

    if (t - lastFrame < 22) {
      requestAnimationFrame(frame);
      return;
    }

    lastFrame = t;

    if (stopping) {
      if (fadeAt === null) fadeAt = t;

      const alpha = Math.max(0, 1 - (t - fadeAt) / 3000);

      if (!alpha) {
        running = false;
        layer.remove();
        return;
      }

      layer.style.opacity = alpha;
    }

    // Normale saisonale Emojis
    if (
      !stopping &&
      effect !== "fireworks" &&
      t - lastSpawn > 260
    ) {
      spawnEmoji();
      lastSpawn = t;
    }

    // Silvester-Feuerwerk
    if (
      !stopping &&
      effect === "fireworks" &&
      t - lastRocket > 850
    ) {
      launchRocket();
      lastRocket = t;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (p.type === "rocket") {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += .035;
        p.life -= .009;

        if (p.life <= .55 || p.y < innerHeight * .35) {
          explode(p.x, p.y);
          p.el.remove();
          particles.splice(i, 1);
          continue;
        }
      } else {
        p.x += p.vx + Math.sin(t / 650 + p.phase) * .35;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.type === "burst") {
          p.vx *= .97;
          p.vy *= .97;
          p.vy += .035;
          p.life -= .018;
        } else {
          p.life -= .0015;
        }

        if (p.y > innerHeight + 60 || p.life <= 0) {
          p.el.remove();
          particles.splice(i, 1);
          continue;
        }
      }

      const opacity = Math.min(1, p.life);

      p.el.style.opacity = opacity;
      p.el.style.transform =
        `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.angle}rad)`;
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  // Testeffekte länger anzeigen, normale Effekte kurz
  setTimeout(() => {
    stopping = true;
  }, test ? 18000 : 10000);

})();
