const $ = (id) => document.getElementById(id);
const form = $("createForm");
const homeView = $("homeView");
const greetingView = $("greetingView");
const recipientInput = $("recipient");
const nameSlot = $("recipientName");
const shareStatus = $("shareStatus");
let currentName = "";
let audioContext = null;
let musicTimer = null;
let musicOn = false;
let noteIndex = 0;

// A tiny original, synthesized bell-like melody. No external music or copyrighted recording.
// Air traditionnel de « We Wish You a Merry Christmas », joué en synthèse douce.
const melody = [392.00,392.00,440.00,392.00,349.23,330.00,330.00,330.00,440.00,440.00,493.88,440.00,392.00,349.23,293.66,293.66,493.88,523.25,493.88,440.00,392.00,329.63,293.66,293.66,329.63,440.00,349.23,392.00];
function playNote(freq, start) {
  if (!audioContext) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.045, start + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
  osc.connect(gain); gain.connect(audioContext.destination);
  osc.start(start); osc.stop(start + 0.5);
}
function startMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) { $("soundLabel").textContent = "Son non disponible"; return; }
  audioContext = audioContext || new AudioCtx();
  audioContext.resume();
  musicOn = true;
  $("soundToggle").setAttribute("aria-pressed", "true");
  $("soundLabel").textContent = "Couper la musique";
  const tick = () => {
    if (!musicOn) return;
    playNote(melody[noteIndex % melody.length], audioContext.currentTime);
    noteIndex++;
  };
  tick();
  musicTimer = window.setInterval(tick, 510);
}
function stopMusic() {
  musicOn = false;
  if (musicTimer) window.clearInterval(musicTimer);
  $("soundToggle").setAttribute("aria-pressed", "false");
  $("soundLabel").textContent = "Activer la musique";
}
$("soundToggle").addEventListener("click", () => musicOn ? stopMusic() : startMusic());

function cleanName(value) {
  return value.trim().replace(/\s+/g, " ").slice(0, 45);
}
function makeLink(name) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("pour", name);
  return url.toString();
}
function showGreeting(name) {
  currentName = cleanName(name) || "toi";
  nameSlot.textContent = currentName;
  homeView.classList.add("hidden");
  greetingView.classList.remove("hidden");
  greetingView.classList.remove("show-card");
  const stage = $("cardStage");
  stage.classList.remove("revealed");
  document.title = `Joyeux Noël, ${currentName} ! — Magie de Noël`;
  window.scrollTo({top: 0, behavior: "smooth"});
  window.setTimeout(() => {
    greetingView.classList.add("show-card");
    stage.classList.add("revealed");
  }, 2100);
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = cleanName(recipientInput.value);
  if (!name) { recipientInput.focus(); return; }
  const link = makeLink(name);
  history.pushState({}, "", link);
  showGreeting(name);
});
$("makeAnother").addEventListener("click", () => {
  history.pushState({}, "", window.location.pathname);
  currentName = "";
  greetingView.classList.add("hidden");
  homeView.classList.remove("hidden");
  recipientInput.value = "";
  recipientInput.focus();
  document.title = "Magie de Noël — Une attention qui brille";
  window.scrollTo({top: 0, behavior: "smooth"});
});
async function shareCard() {
  const link = makeLink(currentName);
  const data = {title: "Magie de Noël", text: `Un petit vœu de Noël pour ${currentName} 🎄`, url: link};
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(link); shareStatus.textContent = "Lien copié. Tu peux le coller dans ton application préférée !"; }
  } catch (err) {
    if (err.name !== "AbortError") shareStatus.textContent = "Le partage n'a pas abouti. Essaie avec « Copier le lien ».";
  }
}
$("shareButton").addEventListener("click", shareCard);
$("copyButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(makeLink(currentName));
    shareStatus.textContent = "Lien copié ! Tu peux maintenant le partager partout.";
  } catch {
    shareStatus.textContent = "La copie automatique n'est pas disponible dans ce navigateur. Copie l'adresse affichée dans la barre du navigateur.";
  }
});

// Display an incoming personalized link, e.g. https://example.com/?pour=Alice
const params = new URLSearchParams(window.location.search);
const incomingName = params.get("pour");
if (incomingName) showGreeting(incomingName);

// Lightweight snowfall; animation is decorative and respects reduced-motion settings.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const snow = $("snow");
  for (let i = 0; i < 34; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = Math.random() > .5 ? "❄" : "·";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${8 + Math.random() * 13}s`;
    flake.style.animationDelay = `${Math.random() * -18}s`;
    flake.style.fontSize = `${8 + Math.random() * 12}px`;
    snow.appendChild(flake);
  }
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
