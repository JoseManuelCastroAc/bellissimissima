const SYNC_OFFSET_SECONDS = 0;

const LYRICS = [
  {
    "id": 1,
    "start": 0.14,
    "end": 2.46,
    "section": "introduccion",
    "it": "Andre, anche se ogni amore sembra diverso dall'altro",
    "es": "Andre, aunque cada amor parezca diferente a los demás…"
  },
  {
    "id": 2,
    "start": 2.46,
    "end": 3.07,
    "section": "introduccion",
    "it": "Alla fine",
    "es": "al final…"
  },
  {
    "id": 3,
    "start": 3.07,
    "end": 5.69,
    "section": "verso_1",
    "it": "Inizia sempre con un: «Ehi, come stai?»",
    "es": "todo empieza con un: «Hey, ¿cómo estás?»."
  },
  {
    "id": 4,
    "start": 5.69,
    "end": 8.08,
    "section": "verso_1",
    "it": "Che diventa: «Questa sera cosa fai?»",
    "es": "Que se convierte en: «¿Qué haces esta noche?»."
  },
  {
    "id": 5,
    "start": 8.08,
    "end": 10.12,
    "section": "verso_1",
    "it": "Che diventa: «Dai, spegniamo il cell, stiamo offline»",
    "es": "Que se convierte en: «Vamos, apaguemos el celular y desconectémonos»."
  },
  {
    "id": 6,
    "start": 10.12,
    "end": 12.82,
    "section": "verso_1",
    "it": "Che diventa: «Di' ai tuoi amici che non tornerai da loro»",
    "es": "Que se convierte en: «Diles a tus amigos que hoy no volverás con ellos»."
  },
  {
    "id": 7,
    "start": 12.82,
    "end": 15.28,
    "section": "verso_1",
    "it": "Che diventa: «Dai, andiamo a cena fuori»",
    "es": "Que se convierte en: «Vamos a cenar fuera»."
  },
  {
    "id": 8,
    "start": 15.28,
    "end": 17.58,
    "section": "verso_1",
    "it": "Parlami di te e dei tuoi genitori",
    "es": "Cuéntame de ti y de tus padres."
  },
  {
    "id": 9,
    "start": 17.58,
    "end": 19.9,
    "section": "verso_1",
    "it": "Dell'università, dei tuoi sogni d'oro",
    "es": "De la universidad, de tus sueños dorados."
  },
  {
    "id": 10,
    "start": 19.9,
    "end": 22.0,
    "section": "verso_1",
    "it": "Finiamo una bottiglia e dopo mi innamoro",
    "es": "Nos terminamos una botella y después me enamoro."
  },
  {
    "id": 11,
    "start": 22.0,
    "end": 24.46,
    "section": "verso_1",
    "it": "Che diventa: «Cosa siamo? Solo amici?»",
    "es": "Que se convierte en: «¿Qué somos? ¿Solo amigos?»."
  },
  {
    "id": 12,
    "start": 24.46,
    "end": 26.73,
    "section": "verso_1",
    "it": "Che diventa: «Che facciamo?» Ma tu lo dici",
    "es": "Que se convierte en: «¿Y qué hacemos?». Pero tú se lo dices…"
  },
  {
    "id": 13,
    "start": 26.73,
    "end": 29.16,
    "section": "verso_1",
    "it": "A tua madre che vorrebbe poi uno benestante",
    "es": "a tu madre, que preferiría a alguien con dinero."
  },
  {
    "id": 14,
    "start": 29.16,
    "end": 31.32,
    "section": "verso_1",
    "it": "Non sarà contenta che tu esci con un cantante",
    "es": "No estará contenta de que salgas con un cantante."
  },
  {
    "id": 15,
    "start": 31.32,
    "end": 33.95,
    "section": "verso_1",
    "it": "Dimmi, dimmi cosa importa che diventiamo",
    "es": "Dime, dime, ¿qué importa lo que acabemos siendo?"
  },
  {
    "id": 16,
    "start": 33.95,
    "end": 36.35,
    "section": "verso_1",
    "it": "Godiamoci il momento anche se è un po' strano",
    "es": "Disfrutemos el momento, aunque sea un poco extraño."
  },
  {
    "id": 17,
    "start": 36.35,
    "end": 38.48,
    "section": "verso_1",
    "it": "Passiamo giorni a letto, poi lo sappiamo",
    "es": "Pasemos días en la cama; después ya veremos."
  },
  {
    "id": 18,
    "start": 38.48,
    "end": 40.87,
    "section": "verso_1",
    "it": "Che poi finirà così (ti amo)",
    "es": "Porque después acabará así: «Te amo»."
  },
  {
    "id": 19,
    "start": 40.87,
    "end": 45.66,
    "section": "estribillo_1",
    "it": "Sei così bella, anzi bellissimissima",
    "es": "Eres tan hermosa… mejor dicho, bellissimissima."
  },
  {
    "id": 20,
    "start": 45.66,
    "end": 50.27,
    "section": "estribillo_1",
    "it": "Lascio un punto e una virgola quando scrivo di te",
    "es": "Dejo un punto y una coma cuando escribo sobre ti."
  },
  {
    "id": 21,
    "start": 50.27,
    "end": 54.96,
    "section": "estribillo_1",
    "it": "Ed è così bello, tra noi c'è questa chimica",
    "es": "Y es tan bonito: entre nosotros hay esta química."
  },
  {
    "id": 22,
    "start": 54.96,
    "end": 59.12,
    "section": "estribillo_1",
    "it": "Una reazione insolita, non so bene cos'è",
    "es": "Una reacción inusual; no sé bien qué es."
  },
  {
    "id": 23,
    "start": 59.12,
    "end": 63.61,
    "section": "estribillo_1",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  },
  {
    "id": 24,
    "start": 63.61,
    "end": 68.95,
    "section": "estribillo_1",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  },
  {
    "id": 25,
    "start": 68.95,
    "end": 71.35,
    "section": "verso_2",
    "it": "E si finisce con un: «Ehi, tutto okay?»",
    "es": "Y todo acaba con un: «Hey, ¿todo bien?»."
  },
  {
    "id": 26,
    "start": 71.35,
    "end": 73.78,
    "section": "verso_2",
    "it": "Che diventa: «Chi è lui? Chi è lei?»",
    "es": "Que se convierte en: «¿Quién es él? ¿Quién es ella?»."
  },
  {
    "id": 27,
    "start": 73.78,
    "end": 76.15,
    "section": "verso_2",
    "it": "Che diventa che i miei non piacciono ai tuoi",
    "es": "Y resulta que mis padres no les caen bien a los tuyos."
  },
  {
    "id": 28,
    "start": 76.15,
    "end": 78.49,
    "section": "verso_2",
    "it": "Che diventa: «Che mi dici?» («Dai, fai come vuoi»)",
    "es": "Que se convierte en: «¿Qué me estás diciendo?» («Bueno, haz lo que quieras»)."
  },
  {
    "id": 29,
    "start": 78.49,
    "end": 80.92,
    "section": "verso_2",
    "it": "Che diventa che poi pensi che ti abbia tradita",
    "es": "Y luego terminas pensando que te fui infiel."
  },
  {
    "id": 30,
    "start": 80.92,
    "end": 83.28,
    "section": "verso_2",
    "it": "Vuoi leggerti i messaggi con quella mia amica",
    "es": "Quieres leer los mensajes que intercambié con esa amiga mía."
  },
  {
    "id": 31,
    "start": 83.28,
    "end": 85.23,
    "section": "verso_2",
    "it": "Ma non l'hai capito che è solo un'amica?",
    "es": "¿Pero no entiendes que solo es una amiga?"
  },
  {
    "id": 32,
    "start": 85.23,
    "end": 87.98,
    "section": "verso_2",
    "it": "E con il terzo dito mi indichi l'uscita",
    "es": "Y levantando el dedo medio me señalas la salida."
  },
  {
    "id": 33,
    "start": 87.98,
    "end": 90.35,
    "section": "verso_2",
    "it": "Che diventa che ti chiamo, ti chiamo, ti chiamo",
    "es": "Y entonces te llamo, te llamo, te llamo."
  },
  {
    "id": 34,
    "start": 90.35,
    "end": 92.43,
    "section": "verso_2",
    "it": "Che ti scrivo che ti amo, ti amo, ti amo",
    "es": "Y te escribo que te amo, te amo, te amo."
  },
  {
    "id": 35,
    "start": 92.43,
    "end": 94.87,
    "section": "verso_2",
    "it": "Ma tu mi hai visualizzato (ma tu mi hai visualizzato)",
    "es": "Pero me dejaste en visto (me dejaste en visto)."
  },
  {
    "id": 36,
    "start": 94.87,
    "end": 97.27,
    "section": "verso_2",
    "it": "Dimmi perché mi hai ghostato",
    "es": "Dime por qué desapareciste sin responderme."
  },
  {
    "id": 37,
    "start": 97.27,
    "end": 101.75,
    "section": "estribillo_2",
    "it": "Sei così bella, anzi bellissimissima",
    "es": "Eres tan hermosa… mejor dicho, bellissimissima."
  },
  {
    "id": 38,
    "start": 101.75,
    "end": 106.66,
    "section": "estribillo_2",
    "it": "Lascio un punto e una virgola quando scrivo di te",
    "es": "Dejo un punto y una coma cuando escribo sobre ti."
  },
  {
    "id": 39,
    "start": 106.66,
    "end": 111.26,
    "section": "estribillo_2",
    "it": "Ed è così bello, tra noi c'è questa chimica",
    "es": "Y es tan bonito: entre nosotros hay esta química."
  },
  {
    "id": 40,
    "start": 111.26,
    "end": 115.45,
    "section": "estribillo_2",
    "it": "Una reazione insolita, non so bene cos'è",
    "es": "Una reacción inusual; no sé bien qué es."
  },
  {
    "id": 41,
    "start": 115.45,
    "end": 120.26,
    "section": "estribillo_2",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  },
  {
    "id": 42,
    "start": 120.26,
    "end": 124.92,
    "section": "estribillo_2",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  },
  {
    "id": 43,
    "start": 124.92,
    "end": 129.59,
    "section": "estribillo_2",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  },
  {
    "id": 44,
    "start": 129.59,
    "end": 131.93,
    "section": "estribillo_2",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  },
  {
    "id": 45,
    "start": 131.93,
    "end": 134.96,
    "section": "estribillo_2",
    "it": "Che ci lega, che ci lega, che ci lega",
    "es": "Que nos une, que nos une, que nos une."
  },
  {
    "id": 46,
    "start": 134.96,
    "end": 139.44,
    "section": "estribillo_final",
    "it": "Sei così bella, anzi bellissimissima",
    "es": "Eres tan hermosa… mejor dicho, bellissimissima."
  },
  {
    "id": 47,
    "start": 139.44,
    "end": 144.08,
    "section": "estribillo_final",
    "it": "Lascio un punto e una virgola quando scrivo di te",
    "es": "Dejo un punto y una coma cuando escribo sobre ti."
  },
  {
    "id": 48,
    "start": 144.08,
    "end": 149.03,
    "section": "estribillo_final",
    "it": "Ed è così bello (ed è così bello), tra noi c'è questa chimica",
    "es": "Y es tan bonito (tan bonito): entre nosotros hay esta química."
  },
  {
    "id": 49,
    "start": 149.03,
    "end": 153.22,
    "section": "estribillo_final",
    "it": "Una reazione insolita, non so bene cos'è",
    "es": "Una reacción inusual; no sé bien qué es."
  },
  {
    "id": 50,
    "start": 153.22,
    "end": 157.536,
    "section": "estribillo_final",
    "it": "Che ci lega, lega, lega",
    "es": "Que nos une, une, une."
  }
];

const audio = document.querySelector("#audio");
const playButton = document.querySelector("#play-button");
const seek = document.querySelector("#seek");
const elapsed = document.querySelector("#elapsed");
const duration = document.querySelector("#duration");
const message = document.querySelector("#player-message");
const italian = document.querySelector("#current-it");
const spanish = document.querySelector("#current-es");
const stageNote = document.querySelector("#stage-note");
const stage = document.querySelector("#stage");
const moonScene = document.querySelector("#moon-scene");
const sectionArt = document.querySelector("#section-art");
const lyricsToggle = document.querySelector("#lyrics-toggle");
const lyricsToggleLabel = document.querySelector("#lyrics-toggle-label");
const fullLyrics = document.querySelector("#full-lyrics");
const lyricsScroll = document.querySelector("#lyrics-scroll");
const lyricsList = document.querySelector("#lyrics-list");

const lastIndex = LYRICS.length - 1;
const expectedDuration = LYRICS[lastIndex].end;
const artwork = [18, 24, 36, 50].map((lastId, index) => {
  const image = new Image();
  image.alt = "";
  image.decoding = "async";
  image.addEventListener("load", () => {
    if (image === currentArtwork) showArtwork(image);
  }, { once: true });
  image.src = "./assets/imagenes/i_" + (index + 1) + ".jpg";
  return { lastId, image };
});

let renderedIndex = null;
let currentArtwork = null;
let displayedTime = -1;
let displayedDuration = 0;
let frame = null;
let playRequest = 0;
const loadingMessage = "Cargando audio…";

function formatTime(seconds) {
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  return String(minutes).padStart(2, "0") + ":" + String(whole % 60).padStart(2, "0");
}

function getDuration() {
  return Number.isFinite(audio.duration) ? audio.duration : expectedDuration;
}

function showMessage(text) {
  message.textContent = text;
  message.hidden = text === "";
}

function findLine(time) {
  let low = 0;
  let high = lastIndex;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const { start, end } = LYRICS[middle];
    if (time < start) {
      high = middle - 1;
    } else if (time >= end) {
      low = middle + 1;
    } else {
      return middle;
    }
  }
  return -1;
}

function showArtwork(image) {
  const ready = image?.complete && image.naturalWidth > 0;
  moonScene.hidden = Boolean(ready);
  sectionArt.replaceChildren(...(ready ? [image] : []));
}

function setArtwork(index) {
  const id = LYRICS[index]?.id;
  const image = artwork.find(({ lastId }) => id <= lastId)?.image ?? null;
  if (image === currentArtwork) return;
  currentArtwork = image;
  showArtwork(image);
}

function setLyricsOpen(open) {
  fullLyrics.hidden = !open;
  stage.hidden = open;
  lyricsToggle.setAttribute("aria-expanded", String(open));
  lyricsToggleLabel.textContent = open ? "Volver a la canción" : "Ver letra completa";
  if (open) {
    lyricsScroll.scrollTop = renderedIndex === lastIndex ? lyricsScroll.scrollHeight : 0;
  }
}

function updateLyricsAccess(available) {
  if (lyricsToggle.hidden === !available) return;
  const activeElement = document.activeElement;
  lyricsToggle.hidden = !available;
  if (!available) {
    setLyricsOpen(false);
    if (activeElement === lyricsToggle || fullLyrics.contains(activeElement)) {
      playButton.focus({ preventScroll: true });
    }
  }
}

function renderSpanish(element, line) {
  const secondVoiceStart = line.id === 28 ? line.es.lastIndexOf(" (") : -1;
  if (secondVoiceStart === -1) {
    element.textContent = line.es;
    return;
  }

  const secondVoice = document.createElement("small");
  secondVoice.className = "second-voice";
  secondVoice.textContent = line.es.slice(secondVoiceStart + 1);
  element.replaceChildren(line.es.slice(0, secondVoiceStart + 1), secondVoice);
}

function renderLine(index) {
  if (renderedIndex === index) return;
  if (renderedIndex >= 0) lineButtons[renderedIndex]?.removeAttribute("aria-current");
  renderedIndex = index;

  const line = LYRICS[index] ?? LYRICS[0];
  italian.textContent = line.it;
  renderSpanish(spanish, line);
  setArtwork(index);

  if (index < 0) return;
  lineButtons[index].setAttribute("aria-current", "true");
}

function sync() {
  const total = getDuration();
  const time = Math.min(audio.currentTime, total);
  if (time !== displayedTime || total !== displayedDuration) {
    seek.max = total;
    seek.value = time;
    seek.style.setProperty("--progress", (100 * time / total) + "%");
    const elapsedText = formatTime(time);
    const durationText = formatTime(total);
    if (elapsed.textContent !== elapsedText || duration.textContent !== durationText) {
      elapsed.textContent = elapsedText;
      duration.textContent = durationText;
      seek.setAttribute("aria-valuetext", elapsedText + " de " + durationText);
    }
    displayedTime = time;
    displayedDuration = total;
  }

  const finished = audio.ended || time >= total;
  const atStart = audio.paused && time === 0;
  updateLyricsAccess(finished || atStart);
  renderLine(finished ? lastIndex : findLine(time - SYNC_OFFSET_SECONDS));

  const playing = !audio.paused && !finished;
  const label = playing ? "Pausar" : finished ? "Volver a reproducir" : "Reproducir";
  playButton.classList.toggle("is-playing", playing);
  if (playButton.getAttribute("aria-label") !== label) {
    playButton.setAttribute("aria-label", label);
  }

  let note = "";
  if (finished) {
    note = "Fin de la canción.";
  } else if (atStart && !audio.error) {
    note = "Pulsa reproducir para empezar.";
  }
  if (stageNote.textContent !== note) stageNote.textContent = note;
}

function tick() {
  frame = null;
  sync();
  if (!audio.paused && !audio.ended) frame = requestAnimationFrame(tick);
}

function stopTick() {
  if (frame !== null) cancelAnimationFrame(frame);
  frame = null;
  sync();
}

function seekTo(time) {
  if (audio.error) return;
  audio.currentTime = Math.max(0, Math.min(getDuration(), time));
  sync();
}

const lineButtons = LYRICS.map((line) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.className = "lyric-line";
  button.type = "button";

  const original = document.createElement("span");
  original.lang = "it";
  original.textContent = line.it;
  const translation = document.createElement("span");
  translation.className = "translation";
  renderSpanish(translation, line);

  button.append(translation, original);
  item.append(button);
  lyricsList.append(item);
  button.addEventListener("click", () => seekTo(line.start + SYNC_OFFSET_SECONDS));
  return button;
});

lyricsToggle.addEventListener("click", () => setLyricsOpen(fullLyrics.hidden));

playButton.addEventListener("click", async () => {
  const request = ++playRequest;
  if (!audio.paused && !audio.ended && audio.currentTime < getDuration()) {
    audio.pause();
    return;
  }

  showMessage("");
  if (audio.ended || audio.currentTime >= getDuration()) seekTo(0);

  try {
    await audio.play();
  } catch {
    if (request !== playRequest || audio.error) return;
    showMessage("No se pudo iniciar la canción. Pulsa reproducir para volver a intentarlo.");
    stopTick();
  }
});

seek.addEventListener("input", () => seekTo(seek.valueAsNumber));
seek.addEventListener("keydown", (event) => {
  let target;
  switch (event.key) {
    case "ArrowLeft":
    case "ArrowDown":
      target = audio.currentTime - 5;
      break;
    case "ArrowRight":
    case "ArrowUp":
      target = audio.currentTime + 5;
      break;
    case "Home":
      target = 0;
      break;
    case "End":
      target = getDuration();
      break;
    default:
      return;
  }
  event.preventDefault();
  seekTo(target);
});

function metadataLoaded() {
  seek.disabled = false;
  sync();
}

function audioFailed() {
  playRequest++;
  playButton.disabled = true;
  seek.disabled = true;
  lineButtons.forEach((button) => { button.disabled = true; });
  showMessage("No se pudo cargar el audio.");
  stopTick();
}

audio.addEventListener("loadedmetadata", metadataLoaded);
for (const event of ["seeking", "seeked", "timeupdate", "durationchange", "play"]) {
  audio.addEventListener(event, sync);
}
audio.addEventListener("playing", () => {
  showMessage("");
  if (frame === null) tick();
});
audio.addEventListener("waiting", () => {
  if (!audio.paused) showMessage(loadingMessage);
});
audio.addEventListener("pause", () => {
  if (message.textContent === loadingMessage) showMessage("");
  stopTick();
});
audio.addEventListener("ended", stopTick);
audio.addEventListener("error", audioFailed);

if (audio.error) {
  audioFailed();
} else {
  playButton.disabled = false;
  if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) metadataLoaded();
  sync();
}
