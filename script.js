const loader = document.getElementById("loader");
const loaderText = document.getElementById("loaderText");
const intro = document.getElementById("intro");
const message = document.getElementById("message");
const finalScreen = document.getElementById("final");
const openEnvelope = document.getElementById("openEnvelope");
const chapter = document.getElementById("chapter");
const headline = document.getElementById("headline");
const letterText = document.getElementById("letterText");
const letterCard = document.getElementById("letterCard");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const replayBtn = document.getElementById("replayBtn");
const sparkBtn = document.getElementById("sparkBtn");
const dots = document.getElementById("dots");
const canvas = document.getElementById("starsCanvas");
const ctx = canvas.getContext("2d");

const pages = [
  {
    chapter: "الفصل الأول",
    headline: "أسيل، الكلام ده ليكي بهدوء.",
    text: "أنا مش داخل أشرح كتير، ولا أزود الموضوع أكبر من حجمه. أنا بس عايز أوصل لك إن في حاجات اتقالت أو اتفهمت فجأة، وكان لازم تتقال بطريقة أهدى وأحلى من أي كلام عادي."
  },
  {
    chapter: "الفصل الثاني",
    headline: "لأخوكي كل الاحترام.",
    text: "لو هو عرف، فأنا فاهم جدًا ليه يقلق عليكي. ده أخوكي، ومن حقه يخاف ويحافظ. وأنا عمري ما أزعل من حد بيحمي شخص غالي عليه. بالعكس، ده يخليني أتكلم باحترام أكتر."
  },
  {
    chapter: "الفصل الثالث",
    headline: "الموضوع مش تحدّي ولا مشكلة.",
    text: "أنا مش عايزك تبقي في موقف محرج، ولا عايز أي ضغط عليكي. اللي جوايا كان دايمًا باحترام، وأي كلام بينا قيمته إنه يفضل نضيف، هادي، وما يزعلش حد."
  },
  {
    chapter: "الفصل الرابع",
    headline: "الحقيقة البسيطة.",
    text: "إعجابي بيكي عمره ما كان قلة احترام. بالعكس، يمكن عشان إنتي مختلفة، كنت حابب إن أي كلمة توصلك تكون شبهك: راقية، هادية، ومالهاش أي نية غير الخير."
  },
  {
    chapter: "الفصل الأخير",
    headline: "مش مستني رد دلوقتي.",
    text: "خدي وقتك، واعتبري الرسالة دي مجرد كلمة كويسة اتقالت في وقت محتاج هدوء. المهم عندي إنك تبقي مرتاحة، وإن اسمك يفضل في الكلام الحلو بس."
  }
];

let currentPage = 0;
let typingTimer = null;
let stars = [];

setTimeout(() => {
  loaderText.textContent = "ثواني... الرسالة بتفتح من غير دوشة ✦";
}, 1050);

setTimeout(() => {
  loader.classList.add("hide");
}, 2450);

function buildDots() {
  dots.innerHTML = "";
  pages.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = "dot";
    if (index === currentPage) dot.classList.add("active");
    dots.appendChild(dot);
  });
}

function updateDots() {
  [...dots.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === currentPage);
  });
}

function typeText(text) {
  clearInterval(typingTimer);
  letterText.innerHTML = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  let i = 0;

  typingTimer = setInterval(() => {
    letterText.textContent = text.slice(0, i);
    letterText.appendChild(cursor);
    i++;

    if (i > text.length) {
      clearInterval(typingTimer);
      cursor.remove();
    }
  }, 24);
}

function renderPage() {
  const page = pages[currentPage];
  letterCard.classList.remove("switching");
  void letterCard.offsetWidth;
  letterCard.classList.add("switching");

  chapter.textContent = page.chapter;
  headline.textContent = page.headline;
  typeText(page.text);

  prevBtn.disabled = currentPage === 0;
  nextBtn.textContent = currentPage === pages.length - 1 ? "آخر الرسالة" : "كمّلي";
  updateDots();
}

function showMessage() {
  intro.classList.add("hidden");
  finalScreen.classList.add("hidden");
  message.classList.remove("hidden");
}

function showFinal() {
  message.classList.add("hidden");
  finalScreen.classList.remove("hidden");
  burstSparkles(44);
}

openEnvelope.addEventListener("click", () => {
  openEnvelope.classList.add("opened");
  burstSparkles(28);
  setTimeout(() => {
    showMessage();
    currentPage = 0;
    renderPage();
  }, 850);
});

nextBtn.addEventListener("click", () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    renderPage();
  } else {
    showFinal();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;
    renderPage();
  }
});

replayBtn.addEventListener("click", () => {
  currentPage = 0;
  showMessage();
  renderPage();
});

sparkBtn.addEventListener("click", () => burstSparkles(60));

function burstSparkles(count = 24) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => createSparkle(), i * 26);
  }
}

function createSparkle() {
  const spark = document.createElement("span");
  spark.className = "spark";
  spark.textContent = Math.random() > 0.45 ? "✦" : "✧";
  spark.style.right = Math.random() * 100 + "vw";
  spark.style.top = Math.random() * 86 + 8 + "vh";
  spark.style.fontSize = Math.random() * 22 + 16 + "px";
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 1300);
}

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  stars = Array.from({ length: Math.min(110, Math.floor(window.innerWidth / 7)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.8 + 0.5,
    speed: Math.random() * 0.35 + 0.08,
    alpha: Math.random() * 0.55 + 0.18
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 247, 234, ${star.alpha})`;
    ctx.fill();

    star.y += star.speed;
    star.x += Math.sin(star.y * 0.01) * 0.08;

    if (star.y > window.innerHeight + 10) {
      star.y = -10;
      star.x = Math.random() * window.innerWidth;
    }
  }

  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawStars();
buildDots();
setInterval(() => createSparkle(), 2200);
