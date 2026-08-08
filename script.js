const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
function resize() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  const count = Math.min(180, Math.floor(window.innerWidth * window.innerHeight / 9000));
  stars = Array.from({length: count}, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.4 + .25,
    a: Math.random() * .7 + .2,
    speed: Math.random() * .012 + .003
  }));
}
window.addEventListener("resize", resize);
resize();

function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const s of stars) {
    s.a += s.speed * (Math.random() > .5 ? 1 : -1);
    s.a = Math.max(.15, Math.min(1, s.a));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,245,235,${s.a})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
drawStars();

const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");
const confetti = document.getElementById("confetti");

surpriseBtn.addEventListener("click", () => {
  const open = surprise.classList.toggle("show");
  surprise.setAttribute("aria-hidden", String(!open));
  surpriseBtn.innerHTML = open
    ? "<span>💗 magic unlocked 💗</span>"
    : "<span>✨ reveal the magic ✨";

  if (open) {
    for (let i = 0; i < 70; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.setProperty("--x", `${(Math.random() - .5) * 300}px`);
      piece.style.animationDuration = (2.3 + Math.random() * 2.2) + "s";
      piece.style.animationDelay = Math.random() * .5 + "s";
      piece.style.opacity = .8;
      piece.style.background = [
        "#ffb9e6", "#c7b9ff", "#ffe7a5", "#ffffff", "#ff8bcb"
      ][Math.floor(Math.random() * 5)];
      confetti.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }
});

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
const songButtons = document.querySelectorAll(".song-btn");

let currentSong = "our-song.mp3.mpeg";

bgMusic.src = currentSong;

musicBtn.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicBtn.classList.add("playing");
      musicBtn.innerHTML = "🎵 <span>our little song is playing ♡</span>";
    } catch (error) {
      console.log("Music could not start:", error);
    }
  } else {
    bgMusic.pause();
    musicBtn.classList.remove("playing");
    musicBtn.innerHTML = "🎵 <span>tap to play our little song</span>";
  }
});

songButtons.forEach(button => {
  button.addEventListener("click", async () => {
    const wasPlaying = !bgMusic.paused;

    currentSong = button.dataset.song;
    bgMusic.src = currentSong;

    songButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    if (wasPlaying) {
      try {
        await bgMusic.play();
        musicBtn.classList.add("playing");
        musicBtn.innerHTML = "🎵 <span>our little song is playing ♡</span>";
      } catch (error) {
        console.log("Music could not start:", error);
      }
    }
  });
});