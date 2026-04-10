// --- CONFIGURATION ---
const emojis = ["❤️", "💖", "🎁", "❤️", "💖", "🎁"];
let flippedCards = [];
let matchedPairs = 0;
let slideIndex = 1;
let isChecking = false; // Penjaga agar user tidak klik membabi buta saat game

// --- 1. INITIAL LOAD ---
document.addEventListener("DOMContentLoaded", () => {
  const twText = document.getElementById("typewriter-text");
  if (twText) {
    new Typewriter(twText, {
      strings: ["Hari apa ya ini?", "Hmm... kaya ada yang beda...", "Hehe."],
      autoStart: true,
      delay: 60,
      cursor: "❤️",
    });
  }
  startBackgroundAnimation("❤️", 1500);
});

// --- 2. NAVIGASI ---
function lanjut(step) {
  const musik = document.getElementById("bgMusic");
  // Cek apakah musik ada dan sedang tidak berputar
  if (musik && musik.paused) {
    musik.play().catch((error) => {
      console.log("Autoplay dicegah browser, butuh interaksi user.");
    });
  }

  document.querySelectorAll(".step").forEach((s) => s.classList.add("hidden"));
  const nextStep = document.getElementById(`step${step}`);
  if (nextStep) nextStep.classList.remove("hidden");

  if (step === 2) {
    stopBackgroundAnimation();
    startBackgroundAnimation("✨", 800);
  }
}

// --- 3. LOGIKA TOMBOL LARI ---
function lari() {
  const btn = document.getElementById("btnGa");
  // Perhitungan posisi agar tetap di dalam layar dengan padding
  const x = Math.random() * (window.innerWidth - btn.offsetWidth - 40) + 20;
  const y = Math.random() * (window.innerHeight - btn.offsetHeight - 40) + 20;

  btn.style.position = "fixed";
  btn.style.left = x + "px";
  btn.style.top = y + "px";
  btn.style.zIndex = "999";
}

// --- 4. GAME LOGIC ---
function mulaiGame() {
  lanjut("Game");
  const board = document.getElementById("gameBoard");
  board.innerHTML = "";
  matchedPairs = 0;
  flippedCards = [];

  // Pengacakan yang sedikit lebih merata
  const shuffled = emojis.sort(() => Math.random() - 0.5);

  shuffled.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("memory-card");
    card.innerHTML = `<span>${emoji}</span>`;
    card.dataset.emoji = emoji;

    card.onclick = function () {
      // Hanya izinkan klik jika kartu belum terbuka & tidak sedang proses cek
      if (
        isChecking ||
        this.classList.contains("flip") ||
        flippedCards.length >= 2
      )
        return;

      this.classList.add("flip");
      flippedCards.push(this);

      if (flippedCards.length === 2) {
        isChecking = true; // Kunci klik
        cekMatch();
      }
    };
    board.appendChild(card);
  });
}

function cekMatch() {
  const [c1, c2] = flippedCards;
  if (c1.dataset.emoji === c2.dataset.emoji) {
    matchedPairs++;
    flippedCards = [];
    isChecking = false; // Buka kunci
    if (matchedPairs === 3) setTimeout(finishGame, 800);
  } else {
    setTimeout(() => {
      c1.classList.remove("flip");
      c2.classList.remove("flip");
      flippedCards = [];
      isChecking = false; // Buka kunci
    }, 1000); // Sedikit lebih lama agar istrimu bisa ingat posisinya
  }
}

function finishGame() {
  lanjut(3);
  stopBackgroundAnimation();
  startBackgroundAnimation("💖", 400);

  // Efek confetti yang meriah
  if (typeof confetti === "function") {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff4d6d", "#ffffff", "#ffb6c1"],
    });
  }

  jalankanSlider();
}

// --- 5. SLIDER LOGIC ---
let sliderStarted = false; // Penjaga agar interval tidak duplikat
function jalankanSlider() {
  if (sliderStarted) return;
  sliderStarted = true;

  const wrapper = document.getElementById("sliderWrapper");
  if (!wrapper) return;

  setInterval(() => {
    slideIndex++;
    wrapper.style.transition =
      "transform 3s cubic-bezier(0.45, 0.05, 0.55, 0.95)";
    wrapper.style.transform = `translateX(-${slideIndex * 20}%)`;

    if (slideIndex === 4) {
      setTimeout(() => {
        wrapper.style.transition = "none";
        slideIndex = 1;
        wrapper.style.transform = `translateX(-20%)`;
      }, 3000); // Sesuai durasi transisi
    }
  }, 7000);
}

// --- 6. BACKGROUND ANIMATION ---
let bgInterval;
function startBackgroundAnimation(symbol, time) {
  const bg = document.getElementById("bgAnimation");
  if (!bg) return;

  bgInterval = setInterval(() => {
    const el = document.createElement("div");
    el.classList.add("falling-element");
    el.innerHTML = symbol;
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = Math.random() * 3 + 2 + "s";
    el.style.opacity = Math.random();
    bg.appendChild(el);

    setTimeout(() => el.remove(), 5000);
  }, time);
}

function stopBackgroundAnimation() {
  clearInterval(bgInterval);
  const bg = document.getElementById("bgAnimation");
  if (bg) bg.innerHTML = "";
}
