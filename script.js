/* ============ Nightjar — scripts ============ */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouseHint = document.querySelector(".hero-hint");

  /* ---------- hero waveform ---------- */

  const canvas = document.getElementById("wave");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let time = 0;
  let energy = 0;        // 0..1, eased pointer excitement
  let pointerX = 0.5;    // 0..1 across canvas
  let pointerY = 0.5;
  let hasPointer = false;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function trackPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width;
    pointerY = (event.clientY - rect.top) / rect.height;
    hasPointer = true;
  }

  function clearPointer() {
    hasPointer = false;
  }

  function drawWave() {
    ctx.clearRect(0, 0, width, height);

    // pointer "excites" the line: taller, closer to the cursor height
    const targetEnergy = hasPointer ? 0.45 + 0.55 * Math.abs(0.5 - pointerY) * 2 : 0;
    energy += (targetEnergy - energy) * 0.06;

    const midY = height * (hasPointer ? 0.35 + pointerY * 0.4 : 0.55);
    const baseAmp = height * 0.07 * (1 + energy * 2.2);
    const frequency = 0.014 - energy * 0.004;

    // faint horizon grid
    ctx.strokeStyle = "rgba(242, 237, 227, 0.06)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, height * (i / 3));
      ctx.lineTo(width, height * (i / 3));
      ctx.stroke();
    }

    const glowPass = energy > 0.05;

    ctx.lineWidth = 2;
    ctx.lineJoin = "round";

    if (glowPass) {
      ctx.strokeStyle = "rgba(232, 163, 74, 0.28)";
      ctx.lineWidth = 6;
    } else {
      ctx.strokeStyle = "rgba(232, 163, 74, 0.75)";
    }

    ctx.beginPath();
    for (let x = 0; x <= width; x += 2) {
      const t = x / width;
      // calm center, alive edges when excited
      const bow = 0.55 + 0.45 * Math.sin(Math.PI * t);
      const y1 =
        Math.sin(x * frequency + time * 0.9) * baseAmp * bow +
        Math.sin(x * (frequency * 2.7) + time * 1.7) * baseAmp * 0.3 * bow;
      // soft falloff toward the vertical center of the screen
      const shape = 1 - Math.pow(Math.abs(t - 0.5) * 2, 1.6) * (0.35 + energy * 0.2);
      const y = midY + y1 * shape;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function frame() {
    time += 0.016;
    drawWave();
    requestAnimationFrame(frame);
  }

  function startWave() {
    resize();
    if (reduceMotion.matches) {
      // one calm, static line for reduced-motion users
      time = 2;
      hasPointer = false;
      drawWave();
      if (mouseHint) mouseHint.textContent =
        "The waveform sits quietly out of respect for your motion setting.";
      return;
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  canvas.addEventListener("pointermove", trackPointer);
  canvas.addEventListener("pointerleave", clearPointer);
  reduceMotion.addEventListener(
    "change",
    () => location.reload()
  );
  startWave();

  /* the ticker loops by translating -50%; its content must appear twice */
  const tickerTrack = document.getElementById("ticker-track");
  tickerTrack.innerHTML += tickerTrack.innerHTML;

  /* ---------- signup form (client-side demo only) ---------- */

  const form = document.getElementById("signup-form");
  const emailInput = document.getElementById("email");
  const status = document.getElementById("form-status");
  const STORE_KEY = "nightjar-reservations";

  function storedReservations() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY));
      if (Array.isArray(parsed)) {
        return parsed.filter((v) => typeof v === "string");
      }
    } catch (err) {
      /* fall through */
    }
    return [];
  }

  function saveReservation(email) {
    try {
      if (storageOk()) {
        localStorage.setItem(
          STORE_KEY,
          JSON.stringify(storedReservations().concat(email))
        );
      }
    } catch (err) {
      /* storage may have filled up; the visual confirmation still shows */
    }
  }

  function storageOk() {
    try {
      const probe = "__nj__";
      localStorage.setItem(probe, probe);
      localStorage.removeItem(probe);
      return true;
    } catch (err) {
      return false;
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "That email looks off — mind checking it?";
      status.className = "form-status err";
      emailInput.focus();
      return;
    }
    saveReservation(email);
    status.textContent =
      "Saved. We'll write once, when the next batch leaves the bench.";
    status.className = "form-status ok";
    emailInput.value = "";
  });
})();
