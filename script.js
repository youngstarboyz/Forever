const chapters = [...document.querySelectorAll(".chapter")];
const progressBar = document.getElementById("progressBar");
const finale = document.getElementById("finale");
const note = document.getElementById("tinyNote");
let current = 0;
let particles = [];
let animationFrame = null;

function showChapter(index) {
  current = index;
  chapters.forEach((chapter, i) => chapter.classList.toggle("active", i === index));
  progressBar.style.width = `${((index + 1) / chapters.length) * 100}%`;
}
document.getElementById("beginBtn").addEventListener("click", () => showChapter(1));
document.getElementById("nextBtn").addEventListener("click", () => showChapter(2));
document.getElementById("maybeBtn").addEventListener("click", () => {
  note.textContent = "That smile is already my favourite answer. ♡";
  burst(24);
});
document.getElementById("yesBtn").addEventListener("click", () => {
  finale.classList.add("show");
  finale.setAttribute("aria-hidden", "false");
  progressBar.style.width = "100%";
  startConfetti();
});
document.getElementById("replayBtn").addEventListener("click", () => {
  stopConfetti();
  finale.classList.remove("show");
  finale.setAttribute("aria-hidden", "true");
  note.textContent = "Take your time. My heart isn't going anywhere.";
  showChapter(0);
});

function burst(count) {
  const symbols = ["♡", "♥", "✦", "❄"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    Object.assign(el.style, {
      position: "fixed", left: `${Math.random() * 100}vw`, top: `${55 + Math.random() * 35}vh`,
      color: ["#e5c77f", "#d85a5a", "#78b58b"][Math.floor(Math.random()*3)],
      fontSize: `${12 + Math.random() * 18}px`, zIndex: 40, pointerEvents: "none",
      transition: `transform ${1.5 + Math.random()}s ease, opacity 1.7s ease`, opacity: "1"
    });
    document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.transform = `translate(${(Math.random()-.5)*160}px,-${180+Math.random()*300}px) rotate(${Math.random()*100-50}deg)`; el.style.opacity = "0"; });
    setTimeout(() => el.remove(), 2800);
  }
}

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function startConfetti() {
  stopConfetti();
  particles = Array.from({length: 115}, () => ({
    x: Math.random() * innerWidth, y: -Math.random() * innerHeight,
    size: 2 + Math.random() * 4, speed: 1 + Math.random() * 2.4,
    drift: (Math.random() - .5) * 1.2, rotation: Math.random() * 6,
    spin: (Math.random() - .5) * .08, alpha: .35 + Math.random() * .6,
    shape: Math.random() > .35 ? "rect" : "circle"
  }));
  animateConfetti();
}
function animateConfetti() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles.forEach(p => {
    p.y += p.speed; p.x += p.drift + Math.sin(p.y / 45) * .35; p.rotation += p.spin;
    if (p.y > innerHeight + 10) { p.y = -10; p.x = Math.random() * innerWidth; }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation); ctx.globalAlpha = p.alpha;
    ctx.fillStyle = ["#e5c77f", "#d85a5a", "#78b58b"][Math.floor(Math.random()*3)];
    if (p.shape === "rect") ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size);
    else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  });
  animationFrame = requestAnimationFrame(animateConfetti);
}
function stopConfetti() {
  if (animationFrame) cancelAnimationFrame(animationFrame);
  animationFrame = null;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
}


// Quiet, layered snowfall. Kept lightweight for mobile browsers.
(function createSnowfall(){
  const layers = [
    {selector:".snow-back", count:34, min:9, max:15, duration:13, opacity:.38},
    {selector:".snow-front", count:25, min:12, max:22, duration:8, opacity:.72}
  ];
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  layers.forEach(layer => {
    const host = document.querySelector(layer.selector);
    if (!host) return;
    for(let i=0;i<layer.count;i++){
      const flake=document.createElement("span");
      flake.className="snowflake";
      flake.textContent=i%5===0?"✧":"•";
      const size=layer.min+Math.random()*(layer.max-layer.min);
      flake.style.left=`${Math.random()*100}%`;
      flake.style.fontSize=`${size}px`;
      flake.style.opacity=String(layer.opacity*(.55+Math.random()*.6));
      flake.style.animationDuration=`${layer.duration+Math.random()*layer.duration*.8}s`;
      flake.style.animationDelay=`-${Math.random()*layer.duration*1.8}s`;
      flake.style.setProperty("--drift",`${(Math.random()-.5)*100}px`);
      host.appendChild(flake);
    }
  });
})();
