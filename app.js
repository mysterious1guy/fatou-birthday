/**
 * ============================================================================
 * 20 ANS DE FATOU GUEYE ("FG") — ÉDITION SPÉCIALE 12 AVRIL
 * ============================================================================
 * PERSONNALISATION RAPIDE :
 * Modifie librement les phrases du livre ci-dessous (tu peux mettre entre
 * 6 et 10 phrases, soit sous forme d'objet { tag, text }, soit directement
 * entre guillemets comme "Mon texte ici").
 *
 * NOTE : Aucune donnée n'est stockée dans localStorage, sessionStorage ou cookies.
 * Tout reste uniquement en mémoire vive (RAM) : rafraîchir la page relance
 * l'expérience depuis l'étape 1.
 * ============================================================================
 */

const BOOK_PHRASES = [
  {
    tag: "Enfance",
    text: "Depuis toutes petites, on a toujours eu ce talent incroyable pour transformer n’importe quel moment banal en souvenir mémorable."
  },
  {
    tag: "Retrouvailles",
    text: "Quand on s’est retrouvées au lycée, il n’a fallu que deux secondes pour que la machine à fous rires redémarre comme avant."
  },
  {
    tag: "Sans filtre",
    text: "Avec toi, pas besoin de faire semblant ni d’expliquer dix fois : un simple regard suffit généralement à déclencher la bêtise."
  },
  {
    tag: "Distance",
    text: "Tu es partie en France, il y a des kilomètres entre nous, et pourtant j’ai toujours l’impression que tu habites juste au bout de la rue."
  },
  {
    tag: "Vingt ans",
    text: "20 ans aujourd’hui, le 12 avril. Un nouveau chiffre, de grands projets, mais toujours la même personne lumineuse derrière."
  },
  {
    tag: "Admiration",
    text: "Je suis sincèrement fière de la femme que tu deviens : ambitieuse, drôle, solide, et toujours aussi fidèle à toi-même."
  },
  {
    tag: "Promesse",
    text: "Peu importe les années, les pays ou les emplois du temps chargés, tu auras toujours une place à part dans mon histoire."
  },
  {
    tag: "Pour la suite",
    text: "Alors profite de ta vingtaine à fond, FG. Le meilleur reste encore devant toi — et j’ai hâte d’applaudir chaque victoire."
  }
];

/* ============================================================================
   GESTION AUDIO (WEB AUDIO API PURE, SANS FICHIER EXTERNE)
   ============================================================================ */
const AudioEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let isMuted = false;
  let melodyTimers = [];
  let activeNodes = [];

  function ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.85;
      masterGain.connect(ctx.destination);
    }

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function trackNode(node) {
    activeNodes.push(node);
    node.onended = () => {
      activeNodes = activeNodes.filter((n) => n !== node);
    };
  }

  function setMuted(muted) {
    isMuted = muted;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.85, ctx.currentTime, 0.02);
    }
  }

  function getMuted() {
    return isMuted;
  }

  // Son doux au clic
  function playClick() {
    const audio = ensureContext();
    if (!audio || isMuted) return;

    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.065);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + 0.08);
    trackNode(osc);
  }

  // Son léger de page qui tourne
  function playPageTurn() {
    const audio = ensureContext();
    if (!audio || isMuted) return;

    const now = audio.currentTime;
    const bufferSize = Math.floor(audio.sampleRate * 0.14);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = audio.createBufferSource();
    noise.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.14);
    filter.Q.value = 1.4;

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    noise.start(now);
    noise.stop(now + 0.15);
    trackNode(noise);
  }

  function playNote(freq, startTime, duration, volume = 0.16) {
    if (!ctx || isMuted) return;

    const oscMain = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const noteGain = ctx.createGain();

    oscMain.type = "triangle";
    oscMain.frequency.setValueAtTime(freq, startTime);

    oscHarm.type = "sine";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.2, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    oscMain.connect(noteGain);
    oscHarm.connect(harmGain);
    harmGain.connect(noteGain);
    noteGain.connect(masterGain);

    oscMain.start(startTime);
    oscHarm.start(startTime);
    oscMain.stop(startTime + duration + 0.03);
    oscHarm.stop(startTime + duration + 0.03);

    trackNode(oscMain);
    trackNode(oscHarm);
  }

  function stopMelody() {
    melodyTimers.forEach((id) => clearTimeout(id));
    melodyTimers = [];
    activeNodes.forEach((node) => {
      try {
        node.stop();
      } catch (_) {
        // Ignorer si déjà arrêté
      }
    });
    activeNodes = [];
  }

  // Mélodie "Joyeux Anniversaire" déclenchée à l'allumage des bougies
  function playHappyBirthday() {
    const audio = ensureContext();
    if (!audio) return;

    stopMelody();

    // Fréquences en Hz (en Do majeur, commençant sur Sol4)
    const NOTES = {
      G4: 392.0,
      A4: 440.0,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99
    };

    const beat = 0.42; // tempo chaleureux (~142 BPM en croche/noire)
    const sequence = [
      // Joyeux anniversaire
      [NOTES.G4, 0.75],
      [NOTES.G4, 0.25],
      [NOTES.A4, 1.0],
      [NOTES.G4, 1.0],
      [NOTES.C5, 1.0],
      [NOTES.B4, 1.85],
      // Joyeux anniversaire
      [NOTES.G4, 0.75],
      [NOTES.G4, 0.25],
      [NOTES.A4, 1.0],
      [NOTES.G4, 1.0],
      [NOTES.D5, 1.0],
      [NOTES.C5, 1.85],
      // Joyeux anniversaire Fatou
      [NOTES.G4, 0.75],
      [NOTES.G4, 0.25],
      [NOTES.G5, 1.0],
      [NOTES.E5, 1.0],
      [NOTES.C5, 1.0],
      [NOTES.B4, 1.0],
      [NOTES.A4, 1.85],
      // Joyeux anniversaire
      [NOTES.F5, 0.75],
      [NOTES.F5, 0.25],
      [NOTES.E5, 1.0],
      [NOTES.C5, 1.0],
      [NOTES.D5, 1.0],
      [NOTES.C5, 2.2]
    ];

    let offsetSeconds = 0.08;
    sequence.forEach(([freq, beats]) => {
      const dur = beats * beat;
      const delayMs = offsetSeconds * 1000;
      const timerId = setTimeout(() => {
        if (ctx && !isMuted) {
          playNote(freq, ctx.currentTime, dur * 0.92, 0.18);
        }
      }, delayMs);
      melodyTimers.push(timerId);
      offsetSeconds += dur;
    });
  }

  // Son d'applaudissements synthétisé via Web Audio API
  function playApplause() {
    const audio = ensureContext();
    if (!audio || isMuted) return;

    const now = audio.currentTime;
    const totalDuration = 3.1;

    // 1. Tapis continu d'applaudissements (bruit filtré modulé)
    const bufferSize = Math.floor(audio.sampleRate * totalDuration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / audio.sampleRate;
      // Enveloppe globale montée douce + longue décroissance
      const env =
        t < 0.25
          ? t / 0.25
          : Math.max(0, 1 - (t - 0.25) / (totalDuration - 0.25));
      // Crépitement organique des mains
      const clapBurst = Math.pow(Math.sin(t * 28) * Math.cos(t * 17), 2) * 0.65 + 0.35;
      data[i] = (Math.random() * 2 - 1) * env * clapBurst;
    }

    const crowd = audio.createBufferSource();
    crowd.buffer = buffer;

    const bandpass = audio.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1150, now);
    bandpass.Q.value = 0.75;

    const crowdGain = audio.createGain();
    crowdGain.gain.setValueAtTime(0.32, now);

    crowd.connect(bandpass);
    bandpass.connect(crowdGain);
    crowdGain.connect(masterGain);

    crowd.start(now);
    crowd.stop(now + totalDuration);
    trackNode(crowd);

    // 2. Claps individuels rapprochés pour le réalisme
    const clapCount = 26;
    for (let i = 0; i < clapCount; i++) {
      const start = now + Math.random() * 2.1;
      const clapLen = 0.045;
      const cSize = Math.floor(audio.sampleRate * clapLen);
      const cBuf = audio.createBuffer(1, cSize, audio.sampleRate);
      const cData = cBuf.getChannelData(0);
      for (let j = 0; j < cSize; j++) {
        cData[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / cSize, 2.2);
      }

      const src = audio.createBufferSource();
      src.buffer = cBuf;

      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 950 + Math.random() * 1100;
      filter.Q.value = 1.6;

      const gain = audio.createGain();
      gain.gain.value = 0.14 + Math.random() * 0.1;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      src.start(start);
      src.stop(start + clapLen);
      trackNode(src);
    }

    // 3. Accord chaleureux final
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      playNote(freq, now + 0.06 + idx * 0.04, 1.3, 0.09);
    });
  }

  return {
    playClick,
    playPageTurn,
    playHappyBirthday,
    playApplause,
    stopMelody,
    setMuted,
    getMuted
  };
})();

/* ============================================================================
   ÉTAT EN MÉMOIRE VIVE (RAM UNIQUEMENT — ZÉRO PERSISTANCE)
   ============================================================================ */
const state = {
  currentStep: 1,
  isTransitioning: false,
  bookIndex: 0,
  isBookTurning: false,
  isBookClosed: false,
  cakeStage: "idle", // idle | building | lit | blown
  cakeTimers: []
};

/* ============================================================================
   RÉFÉRENCES DOM
   ============================================================================ */
const screens = Array.from(document.querySelectorAll(".screen"));
const stepDots = Array.from(document.querySelectorAll(".step-dot"));
const soundToggleBtn = document.getElementById("sound-toggle");

// Étape 1 & 2
const btnStart = document.getElementById("btn-start");
const btnOpenBook = document.getElementById("btn-open-book");

// Étape 3 : Livre
const bookEl = document.getElementById("interactive-book");
const bookActivePage = document.getElementById("book-active-page");
const bookFlipSheet = document.getElementById("book-flip-sheet");
const bookPhraseEl = document.getElementById("book-phrase-text");
const bookProgressLabel = document.getElementById("book-progress-label");
const bookProgressFill = document.getElementById("book-progress-fill");
const bookLeftNumber = document.getElementById("book-left-number");
const bookLeftTag = document.getElementById("book-left-tag");
const bookMobileTag = document.getElementById("book-mobile-tag");
const bookMobileNum = document.getElementById("book-mobile-num");
const bookTapHint = document.getElementById("book-tap-hint");
const bookOpenControls = document.getElementById("book-open-controls");
const bookClosedControls = document.getElementById("book-closed-controls");
const btnBookNext = document.getElementById("btn-book-next");
const btnBookClose = document.getElementById("btn-book-close");
const btnAfterBook = document.getElementById("btn-after-book");

// Étape 4 : Gâteau
const cakeScene = document.getElementById("cake-scene");
const cakeStatusText = document.getElementById("cake-status-text");
const btnBakeCake = document.getElementById("btn-bake-cake");
const btnBlowCandles = document.getElementById("btn-blow-candles");
const birthdayCelebration = document.getElementById("birthday-celebration");
const btnFinish = document.getElementById("btn-finish");

/* ============================================================================
   NAVIGATION ENTRE LES ÉCRANS (1 SEUL ACTIF À LA FOIS)
   ============================================================================ */
function updateStepDots(stepNumber) {
  stepDots.forEach((dot) => {
    const num = Number(dot.dataset.stepDot);
    dot.classList.toggle("is-active", num === stepNumber);
    dot.classList.toggle("is-done", num < stepNumber);
  });
}

function goToStep(nextStep) {
  if (state.isTransitioning || nextStep === state.currentStep) return;

  const currentScreen = document.getElementById(`step-${state.currentStep}`);
  const targetScreen = document.getElementById(`step-${nextStep}`);
  if (!currentScreen || !targetScreen) return;

  state.isTransitioning = true;
  currentScreen.classList.add("is-leaving");
  currentScreen.setAttribute("aria-hidden", "true");

  setTimeout(() => {
    currentScreen.classList.remove("is-active", "is-leaving");
    currentScreen.hidden = true;

    targetScreen.hidden = false;
    targetScreen.setAttribute("aria-hidden", "false");
    // Forcer le recalcul pour rejouer l'animation proprement
    void targetScreen.offsetWidth;
    targetScreen.classList.add("is-active");

    state.currentStep = nextStep;
    state.isTransitioning = false;
    updateStepDots(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 260);
}

/* ============================================================================
   ÉTAPE 3 : LOGIQUE DU LIVRE INTERACTIF
   ============================================================================ */
function getPhraseEntry(index) {
  const raw = BOOK_PHRASES[index];
  if (typeof raw === "string") {
    return { tag: `Souvenir ${index + 1}`, text: raw };
  }
  return {
    tag: raw.tag || `Page ${index + 1}`,
    text: raw.text || ""
  };
}

function renderBookPage() {
  const total = BOOK_PHRASES.length;
  const current = state.bookIndex;
  const entry = getPhraseEntry(current);
  const formattedNum = String(current + 1).padStart(2, "0");
  const isLast = current >= total - 1;

  bookPhraseEl.textContent = entry.text;
  bookLeftNumber.textContent = formattedNum;
  bookLeftTag.textContent = entry.tag;
  bookMobileNum.textContent = formattedNum;
  bookMobileTag.textContent = entry.tag;

  bookProgressLabel.textContent = `Page ${current + 1} / ${total}`;
  bookProgressFill.style.width = `${((current + 1) / total) * 100}%`;

  if (isLast) {
    btnBookNext.textContent = "Fermer le livre";
    btnBookClose.classList.add("is-hidden");
    bookTapHint.textContent = "Touche la page pour fermer le livre";
  } else {
    btnBookNext.textContent = "Suivant";
    btnBookClose.classList.remove("is-hidden");
    bookTapHint.textContent = "Touche la page pour continuer";
  }
}

function nextBookPage() {
  if (state.isBookClosed || state.isBookTurning) return;

  const isLast = state.bookIndex >= BOOK_PHRASES.length - 1;
  if (isLast) {
    closeBook();
    return;
  }

  state.isBookTurning = true;
  AudioEngine.playPageTurn();

  bookPhraseEl.classList.add("is-switching");
  bookFlipSheet.classList.remove("is-turning");
  void bookFlipSheet.offsetWidth;
  bookFlipSheet.classList.add("is-turning");

  setTimeout(() => {
    state.bookIndex += 1;
    renderBookPage();
    bookPhraseEl.classList.remove("is-switching");
  }, 210);

  setTimeout(() => {
    bookFlipSheet.classList.remove("is-turning");
    state.isBookTurning = false;
  }, 530);
}

function closeBook() {
  if (state.isBookClosed || state.isBookTurning) return;

  state.isBookClosed = true;
  AudioEngine.playClick();

  bookOpenControls.classList.add("is-hidden");
  bookEl.classList.add("is-closing");

  setTimeout(() => {
    bookEl.classList.remove("is-closing");
    bookEl.classList.add("is-closed");
    bookEl.setAttribute("data-state", "closed");
    bookClosedControls.classList.remove("is-hidden");
  }, 540);
}

/* ============================================================================
   ÉTAPE 4 : PRÉPARATION DU GÂTEAU, BOUGIES, CONFETTIS & MUSIQUE
   ============================================================================ */
function startCakePreparation() {
  if (state.cakeStage !== "idle") return;

  state.cakeStage = "building";
  btnBakeCake.classList.add("is-hidden");

  const sequence = [
    { delay: 0, stage: "stand", label: "Installation du socle…" },
    { delay: 650, stage: "sponge", label: "Montage de la génoise dorée…" },
    { delay: 1350, stage: "icing", label: "Nappage du glaçage tout doux…" },
    { delay: 2050, stage: "deco", label: "Pose de la décoration « 20 »…" },
    { delay: 2750, stage: "lit", label: "Les bougies sont allumées — fais un vœu !" }
  ];

  sequence.forEach((item) => {
    const id = setTimeout(() => {
      cakeScene.setAttribute("data-stage", item.stage);
      cakeStatusText.textContent = item.label;

      if (item.stage === "lit") {
        state.cakeStage = "lit";
        btnBlowCandles.classList.remove("is-hidden");
        AudioEngine.playHappyBirthday();
      }
    }, item.delay);
    state.cakeTimers.push(id);
  });
}

function launchConfetti() {
  if (typeof window.confetti !== "function") return;

  const colors = ["#c86d51", "#d89e3c", "#f6d7b0", "#e98a73", "#ffffff"];

  window.confetti({
    particleCount: 85,
    spread: 75,
    origin: { y: 0.62 },
    colors
  });

  setTimeout(() => {
    window.confetti({
      particleCount: 55,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.65 },
      colors
    });
    window.confetti({
      particleCount: 55,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.65 },
      colors
    });
  }, 240);
}

function blowOutCandles() {
  if (state.cakeStage !== "lit") return;

  state.cakeStage = "blown";
  cakeScene.setAttribute("data-stage", "blown");
  cakeStatusText.textContent = "Vœu enregistré !";

  btnBlowCandles.classList.add("is-hidden");
  AudioEngine.stopMelody();
  AudioEngine.playApplause();
  launchConfetti();

  setTimeout(() => {
    birthdayCelebration.classList.remove("is-hidden");
  }, 350);
}

/* ============================================================================
   ÉVÉNEMENTS
   ============================================================================ */
soundToggleBtn.addEventListener("click", () => {
  const nextMuted = !AudioEngine.getMuted();
  AudioEngine.setMuted(nextMuted);
  soundToggleBtn.classList.toggle("is-muted", nextMuted);
  soundToggleBtn.setAttribute("aria-pressed", String(nextMuted));
  soundToggleBtn.title = nextMuted ? "Son coupé" : "Son activé";
  if (!nextMuted) {
    AudioEngine.playClick();
  }
});

btnStart.addEventListener("click", () => {
  AudioEngine.playClick();
  goToStep(2);
});

btnOpenBook.addEventListener("click", () => {
  AudioEngine.playClick();
  renderBookPage();
  goToStep(3);
});

bookActivePage.addEventListener("click", nextBookPage);
bookActivePage.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    nextBookPage();
  }
});

btnBookNext.addEventListener("click", () => {
  if (state.bookIndex >= BOOK_PHRASES.length - 1) {
    closeBook();
  } else {
    nextBookPage();
  }
});

btnBookClose.addEventListener("click", closeBook);

btnAfterBook.addEventListener("click", () => {
  AudioEngine.playClick();
  goToStep(4);
});

btnBakeCake.addEventListener("click", () => {
  AudioEngine.playClick();
  startCakePreparation();
});

btnBlowCandles.addEventListener("click", blowOutCandles);

btnFinish.addEventListener("click", () => {
  AudioEngine.playClick();
  AudioEngine.stopMelody();
  goToStep(5);
});

// Initialisation initiale du livre (en RAM)
renderBookPage();
