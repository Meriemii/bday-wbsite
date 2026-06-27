
(function () {
  const canvas = document.getElementById("stars");
  const ctx    = canvas.getContext("2d");
  let stars    = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    const n = Math.floor((canvas.width * canvas.height) / 4500);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.1 + 0.15,
      a: Math.random(),
      speed: Math.random() * 0.35 + 0.08,
      dir: Math.random() < .5 ? 1 : -1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.a += s.speed * 0.007 * s.dir;
      if (s.a > 1 || s.a < 0) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(237,232,220,${s.a.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();


(function () {
  const container = document.getElementById("particles");
  for (let i = 0; i < 16; i++) {
    const p   = document.createElement("div");
    p.className = "particle";
    const sz  = Math.random() * 20 + 5;
    p.style.cssText = `
      width: ${sz}px; height: ${sz}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 16 + 10}s;
      animation-delay: ${Math.random() * 14}s;
      opacity: ${Math.random() * .5 + .2};
    `;
    container.appendChild(p);
  }
})();


(function () {
  const glow = document.getElementById("cursor-glow");
  let mx = 0, my = 0, cx = 0, cy = 0;
  let raf;

  document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });

  function update() {
    cx += (mx - cx) * 0.08;
    cy += (my - cy) * 0.08;
    glow.style.left = cx + "px";
    glow.style.top  = cy + "px";
    raf = requestAnimationFrame(update);
  }
  update();
})();


const nameLetters = document.querySelectorAll("#friend-name span");
nameLetters.forEach((el, i) => {
  el.addEventListener("mouseenter", () => {
    nameLetters.forEach(l => l.classList.remove("active", "neighbor"));
    el.classList.add("active");
    if (nameLetters[i - 1]) nameLetters[i - 1].classList.add("neighbor");
    if (nameLetters[i + 1]) nameLetters[i + 1].classList.add("neighbor");
  });
});
document.getElementById("friend-name").addEventListener("mouseleave", () => {
  nameLetters.forEach(l => l.classList.remove("active", "neighbor"));
});


function typeLines(el, lines, { charMs = 60, lineMs = 340, onDone } = {}) {
  let li = 0, ci = 0;
  function tick() {
    if (li >= lines.length) { el.classList.add("done"); onDone && onDone(); return; }
    if (ci < lines[li].length) {
      el.innerHTML += lines[li][ci++];
      setTimeout(tick, charMs);
    } else {
      el.innerHTML += "<br>";
      li++; ci = 0;
      setTimeout(tick, lineMs);
    }
  }
  tick();
}


const storyLines = [
  "Another summer.",
  "",
  "Another birthday.",
  "",
  "Another year.",
  "",
  "19!",
  "",
  "I know...",
  "",
  'A simple "Happy Birthday" would\'ve worked.',
  "",
  "But...",
  "",
  "Where's the fun in that?",
  "",
  "So I made this instead."
];

let storyDone = false;
new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !storyDone) {
    storyDone = true;
    typeLines(document.getElementById("typewriter"), storyLines, { charMs: 55, lineMs: 310 });
  }
}, { threshold: .4 }).observe(document.getElementById("story"));


const envelopeWrap = document.getElementById("envelope-wrap");
const envelope     = document.getElementById("envelope");
const loadingEl    = document.getElementById("loading");
const letterEl     = document.getElementById("letter");
const loadingLines = ["l1","l2","l3","l4","l5","l6"].map(id => document.getElementById(id));

function openEnvelope() {
  envelope.classList.add("open");

  setTimeout(() => {
    envelopeWrap.classList.add("hidden");
    loadingEl.classList.remove("hidden");
    loadingLines.forEach((ln, i) => setTimeout(() => ln.classList.add("show"), i * 860));
  }, 750);

  setTimeout(() => {
    loadingEl.classList.add("hidden");
    letterEl.classList.remove("hidden");
  }, 6800);
}

envelopeWrap.addEventListener("click",  openEnvelope);
envelopeWrap.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openEnvelope(); });


const wishObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: .4 });
document.querySelectorAll(".wish-card").forEach(c => wishObs.observe(c));


const bigObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: .35 });
bigObs.observe(document.getElementById("big-birthday"));


const emoLines = [
  "Enough emotional stuff.",
  "",
  "...",
  "",
  "This is starting to sound like a movie.",
  "",
  "You're probably waiting for something cool.",
  "",
  "Or maybe you just kept scrolling.",
  "",
  "Either way...",
  "",
  "I have one last thing."
];

let emoDone = false;
new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !emoDone) {
    emoDone = true;
    typeLines(document.getElementById("emo-text"), emoLines, { charMs: 36, lineMs: 300 });
  }
}, { threshold: .45 }).observe(document.getElementById("emo-text"));


const btn = document.getElementById("dontPress");
let clicks = 0;
const buttonStates = [
  "...",
  "Still not working.",
  "You're really stubborn.",
  "Okay, okay..."
];

btn.addEventListener("click", () => {
  clicks++;
  const label = buttonStates[clicks - 1];
  if (label) btn.textContent = label;

  if (clicks === 3) {
    btn.classList.add("shake");
    setTimeout(() => btn.classList.remove("shake"), 500);
  }
  if (clicks === 4) {
    shootConfetti();
    setTimeout(startCountdown, 1400);
  }
});

function shootConfetti() {
  const colors = ["#C9A467","#7FCBFF","#EDE8DC","#e8c27a","#aedeff"];
  confetti({ particleCount: 90, spread: 80,  origin: { y: .7 }, colors });
  setTimeout(() => confetti({ particleCount: 60, spread: 110, origin: { y: .6 }, colors }), 350);
}

const countdown  = document.getElementById("countdown");
const countText  = document.getElementById("countText");
const finalMsg   = document.getElementById("final-message");

function startCountdown() {
  btn.style.display = "none";
  countdown.classList.remove("hidden");

  const steps = [
    "Congratulations!<br><small>You successfully ignored very simple instructions.</small>",
    "3...",
    "2...",
    "1...",
    "Just kidding 😂"
  ];

  let i = 0;
  (function next() {
    if (i < steps.length) {
      countText.innerHTML = steps[i++];
      setTimeout(next, 3000);
    } else {
      countdown.classList.add("hidden");
      finalMsg.classList.remove("hidden");
      setTimeout(() => {
        confetti({ particleCount: 220, spread: 130, origin: { y: .5 }, colors: ["#C9A467","#7FCBFF","#EDE8DC","#ffdb85"] });
      }, 400);
    }
  })();
}