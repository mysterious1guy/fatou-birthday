/**
 * ============================================================================
 * 20 ANS DE FATOU GUEYE ("FG") — ÉDITION SPÉCIALE 12 AVRIL
 * ============================================================================
 * PERSONNALISATION RAPIDE :
 * Modifie librement les phrases du livre ci-dessous (entre 6 et 10 phrases,
 * sous forme d'objet { tag, text } ou directement "Mon texte ici").
 *
 * NOTE : Aucune donnée n'est stockée dans localStorage, sessionStorage ou cookies.
 * Tout reste uniquement en mémoire vive (RAM) : rafraîchir la page relance
 * toujours l'expérience depuis l'étape 1.
 * ============================================================================
 */

const BOOK_PHRASES = [
  {
    tag: "Enfance 🎒",
    text: "Depuis toutes petites 🎒, on a toujours eu un don rare : transformer la moindre journée banale en fou rire incontrôlable 😂✨."
  },
  {
    tag: "Lycée 🔥",
    text: "Nos retrouvailles au lycée ? 🏫 Deux secondes chrono pour reprendre nos bêtises exactement là où on les avait laissées ! 🔥🤝"
  },
  {
    tag: "Sans filtre 😂",
    text: "Avec toi, zéro discours 👀 : un simple regard suffit pour savoir exactement ce qu’on pense… et éclater de rire au pire moment 🤭💥."
  },
  {
    tag: "France ✈️",
    text: "Même partie en France 🇫🇷✈️, rien n’a changé : mêmes vocaux interminables 🎙️, même humour douteux, même complicité à 100 % 💯💛."
  },
  {
    tag: "Dubaï 🏙️",
    text: "Note officielle pour tes 20 ans 📝 : notre futur voyage à Dubaï 🏙️🌴 est toujours validé. Prépare les lunettes de soleil et les photos ! 😎📸"
  },
  {
    tag: "Canada 🍁",
    text: "Et juste après, cap sur le Canada ! 🍁🏔️ Lacs turquoise, grands espaces, et nous deux en train de raconter n’importe quoi devant les montagnes 🛶😂."
  },
  {
    tag: "Vingt ans 🌟",
    text: "20 ans le 12 avril ! 🎂✨ Garde cette énergie solaire ☀️, cette joie de vivre et cette folie qui rendent chaque moment meilleur avec toi 💖."
  },
  {
    tag: "Pour toujours 🎉",
    text: "Peu importe les fuseaux horaires 🌍, FG : je serai toujours au premier rang pour célébrer tes victoires 🏆 et planifier nos prochains délires 🥳🚀."
  }
];

// Palettes dynamiques pour colorer chaque page du livre
const PAGE_PALETTES = [
  ["#ff5d8f", "#ff9e00"],
  ["#00bbf9", "#06d6a0"],
  ["#8338ec", "#ff5d8f"],
  ["#ff9e00", "#ffd166"],
  ["#00bbf9", "#8338ec"],
  ["#06d6a0", "#00bbf9"],
  ["#ff5d8f", "#8338ec"],
  ["#ff9e00", "#06d6a0"]
];

/* ============================================================================
   GESTION AUDIO (WEB AUDIO API PURE — MÉLODIE DOUBLÉE & CLAIRE)
   ============================================================================ */
const AudioEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let compressor = null;
  let isMuted = false;
  let melodyTimers = [];
  let activeNodes = [];

  function ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctx) {
      ctx = new AudioCtx();
      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, ctx.currentTime);
      compressor.knee.setValueAtTime(20, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);

      masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : 1.0;

      compressor.connect(masterGain);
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
      masterGain.gain.setTargetAtTime(isMuted ? 0 : 1.0, ctx.currentTime, 0.02);
    }
  }

  function getMuted() {
    return isMuted;
  }

  // Son doux et pétillant au clic
  function playClick() {
    const audio = ensureContext();
    if (!audio || isMuted) return;

    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.06);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(compressor);

    osc.start(now);
    osc.stop(now + 0.095);
    trackNode(osc);
  }

  // Son léger de page qui tourne
  function playPageTurn() {
    const audio = ensureContext();
    if (!audio || isMuted) return;

    const now = audio.currentTime;
    const bufferSize = Math.floor(audio.sampleRate * 0.15);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = audio.createBufferSource();
    noise.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(950, now + 0.14);
    filter.Q.value = 1.2;

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(compressor);

    noise.start(now);
    noise.stop(now + 0.16);
    trackNode(noise);
  }

  function playNote(freq, startTime, duration, volume = 0.25, bassFreq = null) {
    if (!ctx || isMuted) return;

    const oscMain = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const noteGain = ctx.createGain();

    oscMain.type = "triangle";
    oscMain.frequency.setValueAtTime(freq, startTime);

    oscHarm.type = "sine";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.24, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscMain.connect(noteGain);
    oscHarm.connect(harmGain);
    harmGain.connect(noteGain);
    noteGain.connect(compressor);

    oscMain.start(startTime);
    oscHarm.start(startTime);
    oscMain.stop(startTime + duration + 0.04);
    oscHarm.stop(startTime + duration + 0.04);

    trackNode(oscMain);
    trackNode(oscHarm);

    if (bassFreq) {
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = "sine";
      bassOsc.frequency.setValueAtTime(bassFreq, startTime);
      bassGain.gain.setValueAtTime(0.0001, startTime);
      bassGain.gain.linearRampToValueAtTime(volume * 0.48, startTime + 0.03);
      bassGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.1);
      bassOsc.connect(bassGain);
      bassGain.connect(compressor);
      bassOsc.start(startTime);
      bassOsc.stop(startTime + duration * 1.15);
      trackNode(bassOsc);
    }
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

  // Mélodie "Joyeux Anniversaire" jouée DEUX FOIS de suite à l'allumage des bougies
  function playHappyBirthday(repeatCount = 2) {
    const audio = ensureContext();
    if (!audio) return;

    stopMelody();

    const N = {
      C4: 261.63,
      F4: 349.23,
      G4: 392.0,
      A4: 440.0,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99
    };

    const beat = 0.4;
    // [fréquence mélodie, durée en temps, fréquence basse optionnelle]
    const sequence = [
      [N.G4, 0.75, null],
      [N.G4, 0.25, null],
      [N.A4, 1.0, N.C4],
      [N.G4, 1.0, null],
      [N.C5, 1.0, N.G4 / 2],
      [N.B4, 1.85, N.G4 / 2],

      [N.G4, 0.75, null],
      [N.G4, 0.25, null],
      [N.A4, 1.0, N.G4 / 2],
      [N.G4, 1.0, null],
      [N.D5, 1.0, N.C4],
      [N.C5, 1.85, N.C4],

      [N.G4, 0.75, null],
      [N.G4, 0.25, null],
      [N.G5, 1.0, N.C4],
      [N.E5, 1.0, null],
      [N.C5, 1.0, N.F4 / 2],
      [N.B4, 1.0, null],
      [N.A4, 1.85, N.F4 / 2],

      [N.F5, 0.75, null],
      [N.F5, 0.25, null],
      [N.E5, 1.0, N.C4],
      [N.C5, 1.0, null],
      [N.D5, 1.0, N.G4 / 2],
      [N.C5, 2.1, N.C4]
    ];

    let offsetSeconds = 0.08;
    for (let pass = 0; pass < repeatCount; pass++) {
      sequence.forEach(([freq, beats, bass]) => {
        const dur = beats * beat;
        const delayMs = offsetSeconds * 1000;
        const timerId = setTimeout(() => {
          if (ctx && !isMuted) {
            playNote(freq, ctx.currentTime, dur * 0.94, 0.28, bass);
          }
        }, delayMs);
        melodyTimers.push(timerId);
        offsetSeconds += dur;
      });
      // Petite respiration avant le 2e tour
      offsetSeconds += 0.55;
    }
  }

  // Son d'applaudissements doublé/enrichi + fanfare joyeuse
  function playApplause() {
    const audio = ensureContext();
    if (!audio || isMuted) return;

    const now = audio.currentTime;
    const totalDuration = 3.8;

    const bufferSize = Math.floor(audio.sampleRate * totalDuration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / audio.sampleRate;
      const env =
        t < 0.2
          ? t / 0.2
          : Math.max(0, 1 - (t - 0.2) / (totalDuration - 0.2));
      const clapBurst = Math.pow(Math.sin(t * 30) * Math.cos(t * 19), 2) * 0.65 + 0.35;
      data[i] = (Math.random() * 2 - 1) * env * clapBurst;
    }

    const crowd = audio.createBufferSource();
    crowd.buffer = buffer;

    const bandpass = audio.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1250, now);
    bandpass.Q.value = 0.7;

    const crowdGain = audio.createGain();
    crowdGain.gain.setValueAtTime(0.45, now);

    crowd.connect(bandpass);
    bandpass.connect(crowdGain);
    crowdGain.connect(compressor);

    crowd.start(now);
    crowd.stop(now + totalDuration);
    trackNode(crowd);

    const clapCount = 34;
    for (let i = 0; i < clapCount; i++) {
      const start = now + Math.random() * 2.6;
      const clapLen = 0.05;
      const cSize = Math.floor(audio.sampleRate * clapLen);
      const cBuf = audio.createBuffer(1, cSize, audio.sampleRate);
      const cData = cBuf.getChannelData(0);
      for (let j = 0; j < cSize; j++) {
        cData[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / cSize, 2.0);
      }

      const src = audio.createBufferSource();
      src.buffer = cBuf;

      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 950 + Math.random() * 1200;
      filter.Q.value = 1.5;

      const gain = audio.createGain();
      gain.gain.value = 0.2 + Math.random() * 0.14;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(compressor);

      src.start(start);
      src.stop(start + clapLen);
      trackNode(src);
    }

    // Double arpège festif
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      playNote(freq, now + 0.05 + idx * 0.06, 1.1, 0.16);
      playNote(freq, now + 0.95 + idx * 0.06, 1.3, 0.14);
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
  destination: "dubai", // dubai | canada
  bookIndex: 0,
  isBookTurning: false,
  isBookClosed: false,
  cakeStage: "idle", // idle | building | lit | blown
  cakeTimers: []
};

/* ============================================================================
   RÉFÉRENCES DOM
   ============================================================================ */
const stepDots = Array.from(document.querySelectorAll(".step-dot"));
const soundToggleBtn = document.getElementById("sound-toggle");
const bgToggleBtn = document.getElementById("bg-toggle");
const bgToggleIcon = document.getElementById("bg-toggle-icon");
const bgToggleLabel = document.getElementById("bg-toggle-label");
const dubaiBg = document.querySelector(".bg-photo--dubai");
const canadaBg = document.querySelector(".bg-photo--canada");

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
   GESTION DU DÉCOR DUBAÏ / CANADA
   ============================================================================ */
function setDestination(dest) {
  state.destination = dest;
  document.body.setAttribute("data-destination", dest);

  const isDubai = dest === "dubai";
  dubaiBg.classList.toggle("is-visible", isDubai);
  canadaBg.classList.toggle("is-visible", !isDubai);

  bgToggleIcon.textContent = isDubai ? "🏙️" : "🍁";
  bgToggleLabel.textContent = isDubai ? "Dubaï" : "Canada";
}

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

  // Alterner naturellement Dubaï & Canada au fil des étapes
  const stepDestinations = {
    1: "dubai",
    2: "canada",
    3: "dubai",
    4: "canada",
    5: "dubai"
  };
  if (stepDestinations[nextStep]) {
    setDestination(stepDestinations[nextStep]);
  }

  setTimeout(() => {
    currentScreen.classList.remove("is-active", "is-leaving");
    currentScreen.hidden = true;

    targetScreen.hidden = false;
    targetScreen.setAttribute("aria-hidden", "false");
    void targetScreen.offsetWidth;
    targetScreen.classList.add("is-active");

    state.currentStep = nextStep;
    state.isTransitioning = false;
    document.body.setAttribute("data-step", String(nextStep));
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

  // Appliquer une palette colorée différente par page
  const [c1, c2] = PAGE_PALETTES[current % PAGE_PALETTES.length];
  document.documentElement.style.setProperty("--page-accent", c1);
  document.documentElement.style.setProperty("--page-accent-2", c2);

  bookPhraseEl.textContent = entry.text;
  bookLeftNumber.textContent = formattedNum;
  bookLeftTag.textContent = entry.tag;
  bookMobileNum.textContent = formattedNum;
  bookMobileTag.textContent = entry.tag;

  bookProgressLabel.textContent = `Page ${current + 1} / ${total}`;
  bookProgressFill.style.width = `${((current + 1) / total) * 100}%`;

  // Changer l'arrière-plan entre Dubaï et Canada selon les pages du livre
  if (current === 5) {
    setDestination("canada");
  } else if (current === 4) {
    setDestination("dubai");
  }

  if (isLast) {
    btnBookNext.textContent = "Fermer le livre";
    btnBookClose.classList.add("is-hidden");
    bookTapHint.textContent = "Touche la page pour fermer le livre";
  } else {
    btnBookNext.textContent = "Suivant";
    btnBookClose.classList.remove("is-hidden");
    bookTapHint.textContent = "Touche la page pour la suite";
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
   ÉTAPE 4 : PRÉPARATION DU GÂTEAU, BOUGIES, CONFETTIS & MUSIQUE (x2)
   ============================================================================ */
function startCakePreparation() {
  if (state.cakeStage !== "idle") return;

  state.cakeStage = "building";
  btnBakeCake.classList.add("is-hidden");

  const sequence = [
    { delay: 0, stage: "stand", label: "Mise en place du plateau turbo brillant… ✨" },
    { delay: 620, stage: "sponge", label: "Empilage de la génoise ultra moelleuse… 🍰" },
    { delay: 1280, stage: "icing", label: "Pluie de glaçage coloré… 🎨🧁" },
    { delay: 1960, stage: "deco", label: "Pose du badge « 20 » et des vermicelles… 🌈" },
    { delay: 2650, stage: "lit", label: "Bougies allumées ! Fais ton plus grand vœu 🕯️🔥" }
  ];

  sequence.forEach((item) => {
    const id = setTimeout(() => {
      cakeScene.setAttribute("data-stage", item.stage);
      cakeStatusText.textContent = item.label;

      if (item.stage === "lit") {
        state.cakeStage = "lit";
        btnBlowCandles.classList.remove("is-hidden");
        // Joue la mélodie "Joyeux Anniversaire" DEUX FOIS de suite
        AudioEngine.playHappyBirthday(2);
      }
    }, item.delay);
    state.cakeTimers.push(id);
  });
}

function launchConfetti() {
  if (typeof window.confetti !== "function") return;

  const colors = ["#ff5d8f", "#ff9e00", "#ffd166", "#00bbf9", "#06d6a0", "#8338ec"];

  window.confetti({
    particleCount: 110,
    spread: 85,
    origin: { y: 0.6 },
    colors
  });

  setTimeout(() => {
    window.confetti({
      particleCount: 70,
      angle: 60,
      spread: 60,
      origin: { x: 0.08, y: 0.65 },
      colors
    });
    window.confetti({
      particleCount: 70,
      angle: 120,
      spread: 60,
      origin: { x: 0.92, y: 0.65 },
      colors
    });
  }, 240);

  setTimeout(() => {
    window.confetti({
      particleCount: 80,
      spread: 100,
      startVelocity: 42,
      origin: { y: 0.45 },
      colors
    });
  }, 560);
}

function blowOutCandles() {
  if (state.cakeStage !== "lit") return;

  state.cakeStage = "blown";
  cakeScene.setAttribute("data-stage", "blown");
  cakeStatusText.textContent = "Vœu envoyé vers Dubaï et le Canada ! ✨";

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
bgToggleBtn.addEventListener("click", () => {
  AudioEngine.playClick();
  setDestination(state.destination === "dubai" ? "canada" : "dubai");
});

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

// Initialisation en RAM
setDestination("dubai");
renderBookPage();
