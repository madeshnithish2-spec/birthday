/* ===== EDIT ME ===== */
const CONFIG = {
  name: "Rulerr",
  password: "2004",

  photos: [
    { src: "./assets/photos/photo1.jpeg", cap: "Our first photo ❤️" },
    { src: "./assets/photos/photo2.jpeg", cap: "Best day ever 🥰" },
    { src: "./assets/photos/photo3.jpeg", cap: "Beautiful memories 🫂" },
    { src: "./assets/photos/photo4.jpeg", cap: "Forever special 💗" }
  ],

  message: `🎂❤️ Happy Birthday, My Chella Ruler! 🥹🫂

Always happya irrukanum. 🥰 Ethukum feel panna koodathu. 🫂 Ellame seekram seri aaidum. ❤️

Eppavum ella emotions-um unnakullave vachukka try pannatha. 🥺 Unakku entha prechanai naalum enkitta sollu. Maybe ennala atha seri panna mudiyama irukkalam, aana unna eppavum thaniya feel panna vida maaten. 🫂 Antha prechanaiyila un kooda irunthu solution theduven. ❤️ Athe maari azhuga vantha azhuthuru. 😭 Eppavum atha control panna try pannatha. 🥹

Starting-la oru love mood-la unna gavanikkama vittuten. Ennu therila, appove pesirukkanum. 🥺 En life-la ithuvaraikum sister love-ngurathu ennanu theriyama irunthen. Ithana naal ethayum kandukama naa paatukku irunthen. Aana un kooda pazhaga aarambichathula irunthu enakku etho oru pudhu feel kedachuchu. ❤️ Ithu naal varaikkum appadi oru feel enakku irunthathu illa.

Enakku oru akka iruntha eppadi irukkumnu feel panna vachathu nee thaan. 🥹 Nee en kooda piranthurukkalamnu thona vachitta. Yenna nee enakku romba pudikkum ka! ❤️🫂

Unna neraya kashtapaduthirukken. Athu ellathukkum sorry ka. 🥺🙏 Intha thambiya manichudu. 🥹

Koodiya seekram marriage aagi poiduva, athu enakku theriyum. 💔 Aana enakku ippo atha nenachalum azhuga varuthu. 😭 Marriage aagi poitta unna daily paakka mudiyathu, intha maari irritate panna mudiyathu, nee pandra settaigala rasikka mudiyathu, nee ootti vittu saapda mudiyathu, un madila thoonga mudiyathu. 🥺💔

Ellathayum miss pannuven. 😭🫂

Athu naalayo ennamo, ippo irukkura time-ah miss pannida koodathunnu enakku evlo velai irunthalum vittuttu nee koopta vanthudren. ❤️ Evlo time kedaikkutho, atha un kooda spend pandren. 🥹

Aana naa ippo feel pandrathu enna na, un kooda naa munnadiye pesirukkanum. Neraya time-ah waste pannitten. 😔

Anyways, nee happya irukkanum. 🥰 Enakku athu pothum! ❤️

Nee Keeladiye ponaalum unna vanthu paakama irukka maaten. Athu ennala mudiyathu. 🫂❤️

Eppavum nee happya irukkanum. Mama kooda sandai avlova podatha. 😜 Ellathayum neeye thaniya handle panna nenaikatha. 🥺

Eppavum intha thambi un koodave iruppen. 🫂❤️ Eppavum ethukkum feel pannatha. 🥹

**Always Keep Smiling, Kaa! 🥰❤️🫂**

**Love You, Mom! 🥹❤️😘**

### Once Again, Happy Birthday, Mommm! 🎂🎉💗🫂`
};

/* ===== HELPERS ===== */
const $ = (s) => document.querySelector(s);
const COLORS = ["#ff4d8d", "#3b82f6", "#e11d48", "#1c1c28", "#60a5fa", "#fb7185"];

const pages = document.querySelectorAll(".page");
const sky = $("#sky");
const dots = $("#dots");
const keypad = $("#keypad");
const toastBox = $("#toast");
const confettiCanvas = $("#confetti");

let enteredPassword = "";
let spawnTimer = null;
let balloonsUnlocked = true;
let popping = false;
let candlesBlown = false;
let micStream = null;
let micContext = null;
let micFrame = null;

/* ===== PAGE NAVIGATION ===== */
function show(id) {
  pages.forEach((p) => p.classList.toggle("active", p.id === id));

  if (id !== "v1") $("#vid1")?.pause();
  if (id !== "v2") $("#vid2")?.pause();

  if (sky) sky.style.display = id === "wait" ? "block" : "none";

  if (id === "wait") {
    startWait();
  } else {
    stopWait();
  }

  if (id === "cake") {
    listenForBlow();
  } else {
    stopMicrophone();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toast(message) {
  if (!toastBox) return;

  toastBox.textContent = message;
  toastBox.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    toastBox.classList.remove("show");
  }, 2600);
}

/* ===== VIDEO FALLBACK ===== */
document.querySelectorAll("video").forEach((video) => {
  const wrap = video.closest(".vwrap");

  if (!wrap) return;

  video.addEventListener("error", () => {
    wrap.classList.add("empty");
  });

  video.addEventListener("loadeddata", () => {
    wrap.classList.remove("empty");
  });
});

/* ===== PASSWORD KEYPAD ===== */
function createKeypad() {
  if (!keypad) return;

  keypad.innerHTML = "";

  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"].forEach((key) => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = key;

    if (key === "✓") {
      button.className = "go";
    }

    button.addEventListener("click", () => handleKey(key));

    keypad.appendChild(button);
  });

  updateDots();
}

function handleKey(key) {
  if (key === "⌫") {
    enteredPassword = enteredPassword.slice(0, -1);
  } else if (key === "✓") {
    checkPassword();
    return;
  } else if (enteredPassword.length < CONFIG.password.length) {
    enteredPassword += key;
  }

  updateDots();

  if (key !== "⌫" && enteredPassword.length === CONFIG.password.length) {
    setTimeout(checkPassword, 150);
  }
}

function updateDots() {
  if (!dots) return;

  dots.innerHTML = "";

  for (let i = 0; i < CONFIG.password.length; i++) {
    const dot = document.createElement("i");

    if (i < enteredPassword.length) {
      dot.className = "on";
    }

    dots.appendChild(dot);
  }
}

function checkPassword() {
  if (enteredPassword.length < CONFIG.password.length) return;

  if (enteredPassword === CONFIG.password) {
    enteredPassword = "";
    updateDots();

    toast("Welcome to your surprise! ❤️");
    burst();

    setTimeout(() => {
      show("v1");
      $("#vid1")?.play()?.catch(() => {});
    }, 400);

  } else {
    enteredPassword = "";
    updateDots();

    dots.classList.add("shake");

    setTimeout(() => {
      dots.classList.remove("shake");
    }, 400);

    $("#wrong").hidden = false;
  }
}

$("#wrongOk")?.addEventListener("click", () => {
  $("#wrong").hidden = true;
});

document.addEventListener("keydown", (e) => {
  if (!$("#lock").classList.contains("active") || !$("#wrong").hidden) return;

  if (/^\d$/.test(e.key)) {
    handleKey(e.key);
  } else if (e.key === "Backspace") {
    handleKey("⌫");
  } else if (e.key === "Enter") {
    handleKey("✓");
  }
});

/* ===== VIDEO NAVIGATION ===== */
document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => {
    const next = button.dataset.next;

    show(next);

    if (next === "v2") {
      $("#vid2")?.play()?.catch(() => {});
    }
  });
});

$("#vid1")?.addEventListener("ended", () => {
  if (!$("#v1").classList.contains("active")) return;

  show("v2");
  $("#vid2")?.play()?.catch(() => {});
});

$("#vid2")?.addEventListener("ended", () => {
  if ($("#v2").classList.contains("active")) {
    show("wait");
  }
});

/* ===== BALLOONS - AVAILABLE AT ANY TIME ===== */
function startWait() {
  stopWait();

  popping = false;
  balloonsUnlocked = true;

  updateCountdown();

  spawnBalloon();

  spawnTimer = setInterval(() => {
    if (sky && sky.children.length < 14) {
      spawnBalloon();
    }
  }, 900);
}

function stopWait() {
  clearInterval(spawnTimer);
  spawnTimer = null;
}

/* No countdown or birthday date restriction */
function updateCountdown() {
  balloonsUnlocked = true;

  if (!sky) return;

  sky.classList.add("live");

  if ($("#waitTitle")) {
    $("#waitTitle").textContent = "It's your birthday! 🎉";
  }

  if ($("#waitMsg")) {
    $("#waitMsg").textContent = "Pop any balloon to reveal your surprise 🎈";
  }

  ["td", "th", "tm", "ts"].forEach((id) => {
    const element = $("#" + id);

    if (element) {
      element.textContent = "0";
    }
  });

  document.querySelectorAll(".balloon").forEach((balloon) => {
    balloon.classList.remove("locked");
  });
}

function spawnBalloon() {
  if (!sky) return;

  const balloon = document.createElement("div");

  balloon.className = "balloon";

  const color = COLORS[Math.floor(Math.random() * COLORS.length)];

  balloon.style.background =
    `radial-gradient(circle at 30% 30%, #fff7, ${color} 45%)`;

  balloon.style.borderBottomColor = color;

  balloon.style.left =
    Math.random() * Math.max(0, window.innerWidth - 70) + "px";

  balloon.style.animationDuration =
    9 + Math.random() * 7 + "s";

  balloon.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    popBalloon(balloon, color);
  });

  balloon.addEventListener("animationend", () => {
    balloon.remove();
  });

  sky.appendChild(balloon);
}

function popBalloon(balloon, color) {
  if (popping) return;

  popping = true;

  const r = balloon.getBoundingClientRect();

  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;

  for (let i = 0; i < 22; i++) {
    const p = document.createElement("div");

    p.className = "pop";
    p.style.background = i % 2 ? color : "#fff";
    p.style.left = x + "px";
    p.style.top = y + "px";

    document.body.appendChild(p);

    const angle = Math.random() * 6.28;
    const dist = 40 + Math.random() * 90;

    p.animate(
      [
        {
          transform: "translate(0,0) scale(1)",
          opacity: 1
        },
        {
          transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`,
          opacity: 0
        }
      ],
      {
        duration: 700,
        easing: "ease-out"
      }
    ).onfinish = () => p.remove();
  }

  playPopSound();

  balloon.remove();

  setTimeout(() => {
    sky.innerHTML = "";
    show("cake");
  }, 500);
}

function playPopSound() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;

    if (!AC) return;

    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "square";

    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.connect(gain).connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.16);

    osc.onended = () => ctx.close().catch(() => {});

  } catch (error) {
    console.warn("Audio unavailable:", error);
  }
}

/* ===== CAKE: CANDLES ===== */
function createCandles() {
  const group = $("#candles");

  if (!group || group.children.length) return;

  [90, 120, 150, 180, 210].forEach((x, i) => {
    group.insertAdjacentHTML(
      "beforeend",
      `<rect x="${x - 4}" y="62" width="8" height="40" rx="2" fill="${i % 2 ? "#fff" : "#ffd1dc"}"/>` +
      `<g class="flame" style="transform-origin:${x}px 62px">` +
      `<path d="M${x} 38 q9 12 0 24 q-9 -12 0 -24z" fill="#ffb703"/>` +
      `<path d="M${x} 46 q4 7 0 14 q-4 -7 0 -14z" fill="#fff3b0"/></g>`
    );
  });
}

/* ===== BLOW OUT THE CANDLES ===== */
function blowOut() {
  if (candlesBlown) return;

  candlesBlown = true;

  stopMicrophone();

  document.querySelectorAll(".flame").forEach((f) => {
    f.classList.add("out");
  });

  const smoke = $("#smoke");

  if (smoke) {
    for (let i = 0; i < 14; i++) {
      const puff = document.createElement("i");

      puff.style.left = 25 + Math.random() * 50 + "%";
      puff.style.animationDelay = Math.random() * 0.5 + "s";

      smoke.appendChild(puff);
    }
  }

  $("#blowMsg").textContent = "Your wish is on its way ✨";
  $("#blowBtn").hidden = true;

  burst(160);

  setTimeout(() => {
    const reveal = $("#reveal");

    reveal.hidden = false;

    $("#nm").textContent = CONFIG.name;

    loadPhotos();
    formatMessage();

    reveal.scrollIntoView({ behavior: "smooth" });
  }, 1200);
}

$("#blowBtn")?.addEventListener("click", blowOut);

/* ===== MICROPHONE BLOW DETECTION ===== */
async function listenForBlow() {
  if (candlesBlown || micStream) return;

  if (!navigator.mediaDevices?.getUserMedia) {
    $("#blowMsg").textContent = "Mic not available — tap the button 💨";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true
    });

    if (candlesBlown || !$("#cake").classList.contains("active")) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    micStream = stream;

    const AC = window.AudioContext || window.webkitAudioContext;

    micContext = new AC();

    if (micContext.state === "suspended") {
      await micContext.resume();
    }

    const analyser = micContext.createAnalyser();

    analyser.fftSize = 512;

    micContext.createMediaStreamSource(stream).connect(analyser);

    const buf = new Uint8Array(analyser.fftSize);

    let loud = 0;

    $("#blowMsg").textContent = "🎤 Listening… blow into your mic!";

    (function loop() {
      analyser.getByteTimeDomainData(buf);

      let sum = 0;

      for (const v of buf) {
        const d = v - 128;
        sum += d * d;
      }

      const rms = Math.sqrt(sum / buf.length);

      loud = rms > 38 ? loud + 1 : Math.max(0, loud - 1);

      if (loud > 12) {
        return blowOut();
      }

      micFrame = requestAnimationFrame(loop);
    })();

  } catch (error) {
    console.warn("Microphone unavailable:", error);

    $("#blowMsg").textContent = "Mic not available — tap the button 💨";
  }
}

function stopMicrophone() {
  if (micFrame) {
    cancelAnimationFrame(micFrame);
    micFrame = null;
  }

  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }

  if (micContext) {
    micContext.close().catch(() => {});
    micContext = null;
  }
}

/* ===== PHOTO GALLERY ===== */
function loadPhotos() {
  const container = $("#polaroids");

  if (!container || container.dataset.loaded === "true") return;

  container.innerHTML = "";

  CONFIG.photos.forEach((photo) => {
    const card = document.createElement("div");

    card.className = "polaroid";

    const image = document.createElement("img");

    image.src = photo.src;
    image.alt = photo.cap;

    image.addEventListener("error", () => {
      const ph = document.createElement("div");

      ph.className = "ph";
      ph.textContent = "Add " + photo.src.split("/").pop();

      image.replaceWith(ph);
    });

    const caption = document.createElement("p");

    caption.textContent = photo.cap;

    card.append(image, caption);

    container.appendChild(card);
  });

  container.dataset.loaded = "true";
}

/* ===== BIRTHDAY MESSAGE ===== */
function escapeHTML(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };

  return value.replace(/[&<>"']/g, (c) => entities[c]);
}

function formatMessage() {
  const el = $("#msg");

  if (!el) return;

  el.innerHTML = escapeHTML(CONFIG.message)
    .replace(/^\*\*(.*?)\*\*$/gm, "<strong>$1</strong>")
    .replace(/^### (.*?)$/gm, "<strong>$1</strong>");
}

/* ===== LETTER SCROLL ===== */
const scrollBox = $("#scroll");
const scrollToggle = $("#scrollToggle");

scrollToggle?.addEventListener("click", () => {
  if (!scrollBox) return;

  const isOpen = scrollBox.classList.toggle("open");

  scrollToggle.setAttribute("aria-expanded", String(isOpen));

  scrollToggle.textContent = isOpen
    ? "Close My Letter ❤️"
    : "Open My Letter 💌";

  if (isOpen) {
    burst(60);
  }
});

/* ===== CONFETTI ===== */
const cctx = confettiCanvas?.getContext("2d");

let pieces = [];
let confettiRunning = false;

function sizeCanvas() {
  if (!confettiCanvas) return;

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

sizeCanvas();

window.addEventListener("resize", sizeCanvas);

function burst(n = 100) {
  for (let i = 0; i < n; i++) {
    pieces.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 3,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 3,
      s: 5 + Math.random() * 6,
      c: COLORS[i % COLORS.length],
      r: Math.random() * 6,
      life: 120 + Math.random() * 60
    });
  }

  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(drawConfetti);
  }
}

function drawConfetti() {
  if (!cctx || !confettiCanvas) {
    confettiRunning = false;
    return;
  }

  cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  pieces = pieces.filter((p) => p.life-- > 0);

  pieces.forEach((p) => {
    p.vy += 0.35;
    p.x += p.vx;
    p.y += p.vy;
    p.r += 0.2;

    cctx.save();

    cctx.translate(p.x, p.y);
    cctx.rotate(p.r);
    cctx.fillStyle = p.c;
    cctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);

    cctx.restore();
  });

  if (pieces.length) {
    requestAnimationFrame(drawConfetti);
  } else {
    confettiRunning = false;
  }
}

/* ===== START ===== */
createKeypad();
createCandles();

if ($("#nm")) {
  $("#nm").textContent = CONFIG.name;
}

if ($("#reveal")) {
  $("#reveal").hidden = true;
}

show("lock");

window.addEventListener("beforeunload", () => {
  stopWait();
  stopMicrophone();
});
