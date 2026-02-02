const MI_WHATSAPP = "593987607914"; 

const hCanv = document.getElementById('heartsCanvas');
const bCanv = document.getElementById('bokehCanvas');
const hctx = hCanv.getContext('2d');
const bctx = bCanv.getContext('2d');

let w = 0, h = 0, dpr = 1;
let hearts = [];
let bokeh = [];
let animRunning = true;

function resizeCanvas() {
  dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  w = window.innerWidth;
  h = window.innerHeight;

  hCanv.width = Math.floor(w * dpr);
  hCanv.height = Math.floor(h * dpr);
  hCanv.style.width = w + "px";
  hCanv.style.height = h + "px";
  hctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  bCanv.width = Math.floor(w * dpr);
  bCanv.height = Math.floor(h * dpr);
  bCanv.style.width = w + "px";
  bCanv.style.height = h + "px";
  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

document.addEventListener("visibilitychange", () => {
  animRunning = !document.hidden;
});

function makeBokeh() {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    r: 12 + Math.random() * 40,
    a: 0.04 + Math.random() * 0.08,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25
  };
}
bokeh = Array.from({ length: 18 }, makeBokeh);

class Heart {
  constructor() { this.reset(); }
  reset() { 
    this.x = Math.random() * w; 
    this.y = h + 60 + Math.random() * 200; 
    this.size = 14 + Math.random() * 18; 
    this.speed = 0.6 + Math.random() * 1.4; 
    this.opacity = 0.10 + Math.random() * 0.35; 
    this.drift = (Math.random() - 0.5) * 0.6;
  }
  draw() { 
    hctx.globalAlpha = this.opacity; 
    hctx.font = `${this.size}px serif`; 
    hctx.fillText("❤️", this.x, this.y); 
  }
  update() { 
    this.y -= this.speed; 
    this.x += this.drift;
    if (this.y < -80 || this.x < -80 || this.x > w + 80) this.reset(); 
  }
}

hearts = Array.from({ length: 42 }, () => new Heart());

function animate() {
  if (animRunning) {
    bctx.clearRect(0,0,w,h);
    for (const c of bokeh) {
      c.x += c.vx; c.y += c.vy;
      if (c.x < -80) c.x = w + 80;
      if (c.x > w + 80) c.x = -80;
      if (c.y < -80) c.y = h + 80;
      if (c.y > h + 80) c.y = -80;

      bctx.globalAlpha = c.a;
      bctx.beginPath();
      bctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      bctx.fillStyle = "#ff4d88";
      bctx.fill();
    }
    bctx.globalAlpha = 1;

    // hearts
    hctx.clearRect(0,0,w,h);
    for (const heart of hearts) { heart.update(); heart.draw(); }
    hctx.globalAlpha = 1;
  }
  requestAnimationFrame(animate);
}
animate();

const progressBar = document.getElementById("progressBar");
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const card = document.querySelector(".card");
const buttonsBox = document.querySelector(".buttons");

document.getElementById("btnNext").addEventListener("click", () => {
  document.getElementById("screenMessage").classList.remove("active");
  document.getElementById("screenQuestion").classList.add("active");
  progressBar.style.width = "66%";
});

btnSi.addEventListener("click", () => {
  document.getElementById("screenQuestion").classList.remove("active");
  document.getElementById("screenPlans").classList.add("active");
  progressBar.style.width = "100%";

  siScale = 1;
  btnSi.style.transform = "scale(1)";
  btnNo.style.position = "";
  btnNo.style.left = "";
  btnNo.style.top = "";
});

let siScale = 1;

function moveNoInsideButtons() {
  const boxRect = buttonsBox.getBoundingClientRect();

  btnNo.style.position = "absolute";
  const noRect = btnNo.getBoundingClientRect();

  const padding = 6;
  const maxX = Math.max(padding, boxRect.width - noRect.width - padding);
  const maxY = Math.max(padding, boxRect.height - noRect.height - padding);

  const x = padding + Math.random() * (maxX - padding);
  const y = padding + Math.random() * (maxY - padding);

  btnNo.style.left = `${x}px`;
  btnNo.style.top  = `${y}px`;

  siScale = Math.min(siScale + 0.16, 1.8);
  btnSi.style.transform = `scale(${siScale})`;
}

btnNo.addEventListener("mouseenter", moveNoInsideButtons);

btnNo.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  e.stopPropagation();
  moveNoInsideButtons();
});

const frases = ["Eres mi lugar favorito ❤️", "Un futuro juntos ✨", "Dile que sí al amor 🌸", "Mi corazón es tuyo 💓"];
let fIdx = 0;
const pElem = document.getElementById("dynamicPhrase");
pElem.innerText = frases[0];

setInterval(() => {
  pElem.style.opacity = 0;
  setTimeout(() => {
    fIdx = (fIdx + 1) % frases.length;
    pElem.innerText = frases[fIdx];
    pElem.style.opacity = 1;
  }, 500);
}, 4000);

let plan = "";

document.querySelectorAll(".plan").forEach(p => p.addEventListener("click", () => {
  document.querySelectorAll(".plan").forEach(x => x.classList.remove("selected"));

  p.classList.add("selected");
  plan = p.dataset.plan;

  document.getElementById("planResult").innerText = `Elegiste: ${plan} ✨`;

  p.classList.remove("selected");
  void p.offsetWidth;
  p.classList.add("selected");

  let emoji = "❤️";
  if (plan.includes("Helado")) emoji = "🍦";
  else if (plan.includes("Peli")) emoji = "🎬";
  else if (plan.includes("Paseo")) emoji = "🌸";

  const floating = document.createElement("div");
  floating.className = "floating-icecream";
  floating.innerText = emoji;

  const rect = p.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();

  floating.style.left = (rect.left - cardRect.left + rect.width / 2 - 12) + "px";
  floating.style.top = (rect.top - cardRect.top - 10) + "px";

  card.appendChild(floating);
  setTimeout(() => floating.remove(), 1000);
}));

document.getElementById("btnCelebrate").addEventListener("click", () => {
  if(!plan) return alert("¡Elige un plan! 😊");

  const mensaje =
`Mi amor ❤️✨
Sí, acepto ser tu San Valentín 💘
Me hace muy feliz decirte que sí.
Plan elegido: ${plan}
¿Cuándo nos vemos? 💕`;

  window.open(
    `https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(mensaje)}`,
    '_blank'
  );
});
