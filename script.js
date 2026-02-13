const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const celebration = document.getElementById("celebration");
const music = document.getElementById("bgMusic");

// Block ANY click on NO
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
});

// Smooth teasing movement
function moveNoButtonSlowly() {
  const rect = noBtn.getBoundingClientRect();
  const padding = 20;

  const maxX = window.innerWidth - rect.width - padding;
  const maxY = window.innerHeight - rect.height - 120;

  let newX = Math.random() * maxX;
  let newY = Math.random() * maxY;

  // Ensure visible movement
  if (Math.abs(newX - rect.left) < 100) newX += 120;
  if (Math.abs(newY - rect.top) < 80) newY += 120;

  noBtn.style.transform =
    `translate(${newX - rect.left}px, ${newY - rect.top}px)`;
}

// Move BEFORE click (desktop + mobile)
noBtn.addEventListener("pointerenter", moveNoButtonSlowly);
noBtn.addEventListener("pointerdown", moveNoButtonSlowly);

// YES logic
yesBtn.addEventListener("click", () => {
  celebration.classList.remove("hidden");

  music.volume = 0.3;
  music.play();

  confetti({
    particleCount: 220,
    spread: 100,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 120,
      origin: { y: 0.4 }
    });
  }, 500);
});
