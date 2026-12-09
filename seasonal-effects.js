
(() => {
  "use strict";

  // ==========================================
  // TANNENKUSS111 – SAISONALE EMOJI-EFFEKTE
  // ==========================================

  const date = new Date();
  const m = date.getMonth();
  const d = date.getDate();
  const y = date.getFullYear();

  // ==========================================
  // 1. HIER KANNST DU ALLE EMOJIS AUSTAUSCHEN
  // ==========================================

  const emojiSets = {
    snow: ["❄️", "❅", "❆", "🌨️", "❄️"],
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

  // ==========================================
  // 2. EFFEKT-AUSWAHL
  // ==========================================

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

    return new Date(
      year,
      mo - 1,
      (h + l - 7 * z + 114) % 31 + 1
    );
  }

  const easter = easterDate(y);
  const easterStart = new Date(
    y, easter.getMonth(), easter.getDate() - 2
  );
  const easterEnd = new Date(
    y, easter.getMonth(), easter.getDate() + 1, 23, 59, 59
  );

  // Muttertag: zweiter Sonntag im Mai
  const may1 = new Date(y, 4, 1);
  const mothersDay = 1 + (7 - may1.getDay()) % 7 + 7;

  // Erster Advent
  const nov27 = new Date(y, 10, 27);
  const firstAdvent = new Date(
    y, 10, 27 + (7 - nov27.getDay()) % 7
  );

  const advent =
    (m === 10 && d >= firstAdvent.getDate() &&
      (d - firstAdvent.getDate()) % 7 === 0) ||
    (m === 11 && d <= 23 &&
      new Date(y, 11, d).getDay() === 0);

  // Automatische Saison-Auswahl
  let effect = "summer";

  if ((m === 11 && d === 31) || (m === 0 && d === 1)) {
    effect = "fireworks";
  } else if (m === 11 && d >= 24 && d <= 26) {
    effect = "christmas";
  } else if (m === 11 && d === 6) {
    effect = "nikolaus";
  } else if (advent) {
    effect = "advent";
  } else if (m === 9 && d === 31) {
    effect = "halloween";
  } else if (m === 9 && d === 3) {
    effect = "unity";
  } else if (m === 3 && d === 30) {
    effect = "walpurgis";
  } else if (date >= easterStart && date <= easterEnd) {
    effect = "easter";
  } else if (
    (m === 1 && d === 14) ||
    (m === 4 && d === mothersDay)
  ) {
    effect = "hearts";
  } else if ([11, 0, 1].includes(m)) {
    effect = "snow";
  } else if ([2, 3, 4].includes(m)) {
    effect = "blossoms";
  } else if ([5, 6, 7].includes(m)) {
    effect = "summer";
  } else {
    effect = "leaves";
  }

  // ==========================================
  // 3. TESTMODUS
  // Beispiel: ?test=1&effect=snow
  // ==========================================

  const params = new URLSearchParams(location.search);
  const test = params.get("test") === "1";

  if (test && choices.some(c => c[0] === params.get("effect"))) {
    effect = params.get("effect");
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (test) {
    const panel = document.createElement("div");

    Object.assign(panel.style, {
      position: "fixed",
      top: "12px",
      right: "12px",
      zIndex: "1000001",
      padding: "9px 11px",
      borderRadius: "10px",
      background: "rgba(25,25,25,.93)",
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
  // 4. ANIMATIONSEBENE
  // ==========================================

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

  // Ein Emoji erzeugen
  function createEmoji(symbol, x, y, size) {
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
      vx: rand(-0.45, 0.45),
      vy: rand(0.65, 1.5),
      size,
      angle: rand(-0.5, 0.5),
      spin: rand(-0.025, 0.025),
      phase: rand(0, 7),
      life: 1,
      type: "fall"
    };
  }

  // Normale fallende Emojis
  function spawnEmoji() {
    if (particles.length >= 40) return;

    const list = emojiSets[effect];
    const symbol = list[Math.floor(Math.random() * list.length)];

    particles.push(
      createEmoji(
        symbol,
        rand(0, innerWidth),
        -45,
        rand(22, 34)
      )
    );
  }

  // ==========================================
  // 5. SILVESTER-FEUERWERK
  // Raketen steigen auf und explodieren
  // ==========================================

  function launchRocket() {
    if (particles.length >= 30) return;

    const rocket = createEmoji(
      "🚀",
      rand(innerWidth * 0.15, innerWidth * 0.85),
      innerHeight + 20,
      rand(25, 34)
    );

    rocket.vx = rand(-0.5, 0.5);
    rocket.vy = -rand(4.5, 7);
    rocket.type = "rocket";

    particles.push(rocket);
  }

  function explode(x, y) {
    const symbols = [
      "✨", "🌟", "💥", "🎆",
      "⭐", "🎇", "💫", "✨"
    ];

    for (let i = 0; i < 18; i++) {
      if (particles.length >= 65) break;

      const symbol =
        symbols[Math.floor(Math.random() * symbols.length)];

      const p = createEmoji(
        symbol,
        x,
        y,
        rand(16, 29)
      );

      const angle = Math.random() * Math.PI * 2;
      const speed = rand(1.3, 4);

      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.type = "burst";
      p.life = 1;
      p.spin = rand(-0.06, 0.06);

      particles.push(p);
    }
  }

  // ==========================================
  // 6. ANIMATION
  // ==========================================

  function frame(t) {
    if (!running) return;

    if (t - lastFrame < 22) {
      requestAnimationFrame(frame);
      return;
    }

    lastFrame = t;

    // Sanftes Ausblenden
    if (stopping) {
      if (fadeAt === null) fadeAt = t;

      const alpha = Math.max(
        0,
        1 - (t - fadeAt) / 3000
      );

      if (!alpha) {
        running = false;
        layer.remove();
        return;
      }

      layer.style.opacity = alpha;
    }

    // Normale saisonale Motive
    if (
      !stopping &&
      effect !== "fireworks" &&
      t - lastSpawn > 260
    ) {
      spawnEmoji();
      lastSpawn = t;
    }

    // Feuerwerk: regelmäßig neue Raketen
    if (
      !stopping &&
      effect === "fireworks" &&
      t - lastRocket > 850
    ) {
      launchRocket();
      lastRocket = t;
    }

    // Alle Partikel bewegen
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (p.type === "rocket") {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.life -= 0.009;

        // Rakete explodiert am Himmel
        if (p.life <= 0.55 || p.y < innerHeight * 0.35) {
          explode(p.x, p.y);
          p.el.remove();
          particles.splice(i, 1);
          continue;
        }
      } else {
        p.x += p.vx + Math.sin(t / 650 + p.phase) * 0.35;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.type === "burst") {
          p.vx *= 0.97;
          p.vy *= 0.97;
          p.vy += 0.035;
          p.life -= 0.018;
        } else {
          p.life -= 0.0015;
        }

        if (p.y > innerHeight + 60 || p.life <= 0) {
          p.el.remove();
          particles.splice(i, 1);
          continue;
        }
      }

      p.el.style.opacity = Math.min(1, p.life);

      p.el.style.transform =
        `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.angle}rad)`;
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  // Test: 18 Sekunden
  // Normal: 10 Sekunden
  setTimeout(() => {
    stopping = true;
  }, test ? 18000 : 10000);

})();
