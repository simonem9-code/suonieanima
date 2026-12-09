// ==========================================================
// Suoni e Anima — script
// ==========================================================

// Indirizzo a cui arrivano le richieste del modulo contatti.
// Sostituiscilo con l'email reale.
const EMAIL_CONTATTI = "info@esempio.it";

document.documentElement.classList.remove("no-js");
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Header che cambia allo scroll ----------
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Menu mobile ----------
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");
const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
  menu.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
};
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// ---------- Comparsa progressiva delle sezioni ----------
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

// ---------- Campana tibetana sintetizzata (Web Audio) ----------
// Nessun file audio: il suono viene generato nel browser sommando
// parziali inarmoniche con un lento decadimento e un leggero battimento.
let audioCtx = null;
let ringTimer = null;
const bowlBtn = document.getElementById("bowl-btn");
const bowlLabel = bowlBtn.querySelector(".bowl-label");
const hero = document.querySelector(".hero");

function strikeBowl(fundamental = 196) {
  const now = audioCtx.currentTime;
  const master = audioCtx.createGain();
  master.gain.value = 0.22;
  master.connect(audioCtx.destination);

  // Rapporti tipici delle parziali di una campana
  const partials = [
    { ratio: 1, gain: 1, decay: 9 },
    { ratio: 2.71, gain: 0.55, decay: 7 },
    { ratio: 5.15, gain: 0.25, decay: 5 },
    { ratio: 8.3, gain: 0.1, decay: 3 },
  ];

  partials.forEach(({ ratio, gain, decay }) => {
    [0, 1.6].forEach((detune) => { // due oscillatori vicini = battimento
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = fundamental * ratio + detune;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(gain * 0.5, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g).connect(master);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });
  });
}

function stopBowl() {
  clearInterval(ringTimer);
  ringTimer = null;
  bowlBtn.setAttribute("aria-pressed", "false");
  bowlLabel.textContent = "Ascolta una campana";
  hero.classList.remove("playing");
}

bowlBtn.addEventListener("click", async () => {
  if (ringTimer) { stopBowl(); return; }
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") await audioCtx.resume();

  const notes = [196, 147, 220, 174.6]; // Sol, Re, La, Fa
  let i = 0;
  strikeBowl(notes[i++]);
  ringTimer = setInterval(() => strikeBowl(notes[i++ % notes.length]), 6500);
  bowlBtn.setAttribute("aria-pressed", "true");
  bowlLabel.textContent = "Ferma il suono";
  hero.classList.add("playing");
});

// ---------- Prenotazione da evento: precompila il modulo ----------
document.querySelectorAll("[data-evento]").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("interesse").value = "Incontro di gruppo";
    const msg = document.getElementById("messaggio");
    msg.value = `Vorrei prenotare un posto per: ${link.dataset.evento}`;
  });
});

// ---------- Modulo contatti ----------
// Sito statico: il modulo apre il programma di posta con il messaggio già compilato.
// Per ricevere le richieste senza client email si può usare un servizio come
// Formspree o Netlify Forms (vedi README).
const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  ["nome", "email"].forEach((id) => {
    const input = document.getElementById(id);
    const valid = input.value.trim() !== "";
    input.closest(".field").classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    note.textContent = "Inserisci il tuo nome e un recapito, così posso risponderti.";
    return;
  }

  const data = new FormData(form);
  const subject = `Richiesta: ${data.get("interesse")}`;
  const body =
    `Nome: ${data.get("nome")}\n` +
    `Recapito: ${data.get("contatto")}\n` +
    `Interesse: ${data.get("interesse")}\n\n` +
    `${data.get("messaggio") || ""}`;

  window.location.href =
    `mailto:${EMAIL_CONTATTI}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Grazie! Si sta aprendo il tuo programma di posta per inviare la richiesta.";
});
