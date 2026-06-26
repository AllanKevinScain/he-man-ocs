const buttons = document.querySelectorAll("[data-click], .chip");
const filterButtons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".character-card");
const soundToggle = document.querySelector("[data-sound]");

let soundEnabled = true;
let audioContext;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

function playPowerClick() {
  if (!soundEnabled) return;

  const ctx = getAudioContext();
  const now = ctx.currentTime;
  const gain = ctx.createGain();
  const osc = ctx.createOscillator();
  const sparkle = ctx.createOscillator();

  osc.type = "square";
  sparkle.type = "triangle";
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
  sparkle.frequency.setValueAtTime(880, now);
  sparkle.frequency.exponentialRampToValueAtTime(1320, now + 0.12);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

  osc.connect(gain);
  sparkle.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  sparkle.start(now + 0.03);
  osc.stop(now + 0.18);
  sparkle.stop(now + 0.19);
}

buttons.forEach((button) => {
  button.addEventListener("click", playPowerClick);
});

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.classList.toggle("is-muted", !soundEnabled);
  playPowerClick();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const visible = filter === "all" || card.dataset.kind === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});
