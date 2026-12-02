"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ───────── texts ───────── */
const T = {
  de: {
    nav_listen: "Hören", nav_features: "Funktionen", nav_designs: "Designs", nav_turbo: "Turbo", nav_faq: "FAQ", nav_download: "Download",
    hero_kicker: "Neu: Version 1.2 mit 12 Designs", hero_h1a: "Text wird Stimme.", hero_h1b: "Auf deinem PC.",
    hero_lead: "Stimmwerk liest jeden Text mit natürlichen Stimmen vor und schreibt mit, wenn du sprichst – komplett offline, ohne Konto und ohne Grenze. Kostenlos.",
    cta_download: "Kostenlos laden", cta_listen: "Hörprobe abspielen",
    f_langs: "Sprachen", f_voices: "Stimmen", f_speed: "Echtzeit mit Turbo", f_cloud: "Bytes in die Cloud",
    listen_eyebrow: "Hör selbst", listen_h: "Klingt nicht nach Maschine.",
    listen_p: "Jede dieser Aufnahmen wurde mit Stimmwerk erzeugt – unbearbeitet, auf einem normalen Windows-PC, in wenigen Sekunden.",
    feat_eyebrow: "Funktionen", feat_h: "Ein Studio. Keine Kompromisse.",
    t1_h: "Ohne Längenlimit", t1_p: "Ein Satz oder ein ganzes Buch: Stimmwerk liest alles in einem Rutsch und speichert als WAV, MP3, FLAC oder OGG. 12 Sprechstile, Tempo, Lautstärke und 22 Effekte wie Lachen, Seufzen oder Räuspern.",
    t2_h: "Dialoge mit mehreren Stimmen", t2_p: "Schreib einfach den Namen vor die Zeile – Stimmwerk verteilt die Rollen.",
    t3_h: "Diktat mit Whisper", t3_p: "Sprich ins Mikrofon oder öffne eine Audiodatei. Stimmwerk schreibt mit und liest auf Wunsch sofort mit einer anderen Stimme vor.",
    t4_h: "Stapelverarbeitung", t4_p: "Dutzende Textdateien auf einmal vertonen – jede wird zur eigenen Aufnahme.",
    t5_h: "20 Sprachen für die Oberfläche", t5_p: "Von Deutsch bis Japanisch, per Flagge umschaltbar.",
    t6_h: "Privat bis zum letzten Byte", t6_p: "Kein Konto, keine Cloud, keine Telemetrie. Deine Texte verlassen nie deinen Rechner.",
    des_eyebrow: "12 Designs", des_h: "Deine Stimme, dein Stil.",
    des_p: "Von nüchtern bis verspielt: Jedes Design hat eigene Schriften, einen lebendigen Hintergrund und kleine Überraschungen, wenn deine Aufnahme fertig ist.",
    tu_eyebrow: "NVIDIA Turbo", tu_h: "17 Minuten Hörbuch in 37 Sekunden.",
    tu_p: "Mit einer NVIDIA-Grafikkarte rechnet Stimmwerk viele Sätze gleichzeitig. Ohne Grafikkarte läuft alles auf dem Prozessor – langsamer, aber genauso gut.",
    tu_cpu: "Prozessor (16 Kerne)", tu_gpu: "Turbo (RTX 3080)", tu_fine: "Gemessen mit einem deutschen Text von 13.909 Zeichen. „27×“ heißt: 27 Sekunden Audio pro Sekunde Rechenzeit.",
    dl_h: "Stimmwerk laden", dl_p: "Ein kleiner Installer, der den Rest selbst holt: Stimmen, Spracherkennung und – falls du eine NVIDIA-Karte hast – Turbo. Jede Datei wird beim Download geprüft.",
    dl_btn: "Stimmwerk-Setup.exe", dl_gh: "Alle Versionen auf GitHub", dl_meta: "v{v} · {s} · Windows 10/11 · 64-bit",
    req_h: "Was du brauchst", req1: "Windows 11 oder 10, 64-bit", req2: "8 GB Arbeitsspeicher", req3: "3 GB frei (mit Turbo 7 GB)", req4: "Internet nur für die Installation", req5: "Optional: NVIDIA-Grafikkarte für Turbo",
    ss_h: "Hinweis beim ersten Start", ss_p: "Stimmwerk hat (noch) kein kostenpflichtiges Signatur-Zertifikat. Windows zeigt deshalb eventuell „Der Computer wurde durch Windows geschützt“. Klicke auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.",
    faq_h: "Gute Fragen.",
    sup_h: "Stimmwerk ist kostenlos. Und soll es bleiben.", sup_p: "Kein Abo, keine Werbung, keine Daten. Wenn dir Stimmwerk Zeit spart oder Freude macht, hilft eine kleine Spende, dass es weitergeht.", sup_btn: "Per PayPal spenden",
    credits: "Sprachsynthese: Libra TTS (Ekam, Apache 2.0) · Spracherkennung: Whisper small (OpenAI, MIT) via faster-whisper · Schriften unter SIL OFL / Apache 2.0",
    now: "Läuft gerade", female: "weiblich", male: "männlich",
    faq: [
      ["Ist Stimmwerk wirklich kostenlos?", "Ja. Keine Testphase, kein Abo, keine Werbung, kein Wasserzeichen. Wer möchte, kann mit einer Spende unterstützen."],
      ["Brauche ich Internet?", "Nur einmal während der Installation, um Stimmen und Spracherkennung zu laden. Danach arbeitet Stimmwerk komplett offline – auch im Flugzeug."],
      ["Was passiert mit meinen Texten?", "Nichts – sie bleiben auf deinem Rechner. Stimmwerk hat kein Konto, keine Cloud und sendet keine Nutzungsdaten."],
      ["Gibt es eine Längengrenze?", "Nein. Stimmwerk teilt lange Texte selbst in Abschnitte und setzt sie nahtlos wieder zusammen. Ein 17-Minuten-Text dauert mit Turbo rund eine halbe Minute."],
      ["Welche Sprachen kann Stimmwerk sprechen?", "Deutsch, Englisch, Französisch, Spanisch, Italienisch, Portugiesisch, Russisch, Chinesisch, Japanisch, Koreanisch, Arabisch, Hindi, Panjabi, Bengalisch, Urdu und Indonesisch. Die Oberfläche gibt es in 20 Sprachen."],
      ["Brauche ich eine NVIDIA-Grafikkarte?", "Nein. Ohne Grafikkarte rechnet der Prozessor – auf einem modernen PC etwa in Echtzeit. Mit NVIDIA-Karte (Turbo) bis zu 27-mal schneller."],
      ["Darf ich die Aufnahmen verwenden?", "Die Aufnahmen gehören dir. Die Stimmen stammen aus dem frei lizenzierten Modell Libra TTS (Apache 2.0)."],
      ["Warum warnt Windows beim Start?", "Weil der Installer noch kein kostenpflichtiges Code-Signatur-Zertifikat hat. Über „Weitere Informationen → Trotzdem ausführen“ geht es weiter. Alle Pakete werden beim Download per SHA-256 geprüft."],
    ],
  },
  en: {
    nav_listen: "Listen", nav_features: "Features", nav_designs: "Designs", nav_turbo: "Turbo", nav_faq: "FAQ", nav_download: "Download",
    hero_kicker: "New: version 1.2 with 12 designs", hero_h1a: "Text becomes voice.", hero_h1b: "On your PC.",
    hero_lead: "Stimmwerk reads any text aloud in natural voices and writes along when you speak – entirely offline, with no account and no limits. Free.",
    cta_download: "Download free", cta_listen: "Play a sample",
    f_langs: "languages", f_voices: "voices", f_speed: "real time with Turbo", f_cloud: "bytes to the cloud",
    listen_eyebrow: "Listen", listen_h: "Doesn't sound like a machine.",
    listen_p: "Every one of these clips was made with Stimmwerk – unedited, on an ordinary Windows PC, in a few seconds.",
    feat_eyebrow: "Features", feat_h: "One studio. No compromises.",
    t1_h: "No length limit", t1_p: "A sentence or a whole book: Stimmwerk reads it in one go and saves WAV, MP3, FLAC or OGG. 12 speaking styles, pace, volume and 22 effects like laughing, sighing or clearing the throat.",
    t2_h: "Dialogues with several voices", t2_p: "Put a name in front of a line – Stimmwerk casts the roles.",
    t3_h: "Dictation with Whisper", t3_p: "Speak into the microphone or open an audio file. Stimmwerk writes it down and, if you like, reads it back in another voice.",
    t4_h: "Batch processing", t4_p: "Voice dozens of text files at once – each becomes its own recording.",
    t5_h: "20 interface languages", t5_p: "From German to Japanese, switched with a flag.",
    t6_h: "Private to the last byte", t6_p: "No account, no cloud, no telemetry. Your texts never leave your computer.",
    des_eyebrow: "12 designs", des_h: "Your voice, your style.",
    des_p: "From sober to playful: every design brings its own type, a living background and little surprises when your recording is done.",
    tu_eyebrow: "NVIDIA Turbo", tu_h: "A 17-minute audiobook in 37 seconds.",
    tu_p: "With an NVIDIA graphics card Stimmwerk renders many sentences at once. Without one, the processor does the work – slower, just as good.",
    tu_cpu: "Processor (16 cores)", tu_gpu: "Turbo (RTX 3080)", tu_fine: "Measured with a German text of 13,909 characters. “27×” means 27 seconds of audio per second of computing.",
    dl_h: "Get Stimmwerk", dl_p: "A small installer that fetches the rest by itself: voices, speech recognition and – if you have an NVIDIA card – Turbo. Every file is verified on download.",
    dl_btn: "Stimmwerk-Setup.exe", dl_gh: "All versions on GitHub", dl_meta: "v{v} · {s} · Windows 10/11 · 64-bit",
    req_h: "What you need", req1: "Windows 11 or 10, 64-bit", req2: "8 GB of memory", req3: "3 GB free (7 GB with Turbo)", req4: "Internet only during installation", req5: "Optional: NVIDIA graphics card for Turbo",
    ss_h: "On first launch", ss_p: "Stimmwerk isn't code-signed (yet), so Windows may say “Windows protected your PC”. Click “More info” and then “Run anyway”.",
    faq_h: "Good questions.",
    sup_h: "Stimmwerk is free. Let's keep it that way.", sup_p: "No subscription, no ads, no data. If Stimmwerk saves you time or makes you smile, a small donation keeps it going.", sup_btn: "Donate via PayPal",
    credits: "Speech synthesis: Libra TTS (Ekam, Apache 2.0) · Speech recognition: Whisper small (OpenAI, MIT) via faster-whisper · Fonts under SIL OFL / Apache 2.0",
    now: "Now playing", female: "female", male: "male",
    faq: [
      ["Is Stimmwerk really free?", "Yes. No trial, no subscription, no ads, no watermark. If you'd like to, you can support it with a donation."],
      ["Do I need the internet?", "Only once, during installation, to fetch the voices and speech recognition. After that Stimmwerk works completely offline – even on a plane."],
      ["What happens to my texts?", "Nothing – they stay on your computer. Stimmwerk has no account, no cloud and sends no usage data."],
      ["Is there a length limit?", "No. Stimmwerk splits long texts into parts and joins them seamlessly. A 17-minute text takes about half a minute with Turbo."],
      ["Which languages can it speak?", "German, English, French, Spanish, Italian, Portuguese, Russian, Chinese, Japanese, Korean, Arabic, Hindi, Punjabi, Bengali, Urdu and Indonesian. The interface comes in 20 languages."],
      ["Do I need an NVIDIA graphics card?", "No. Without one the processor does the work – about real time on a modern PC. With an NVIDIA card (Turbo) it's up to 27 times faster."],
      ["May I use the recordings?", "The recordings are yours. The voices come from the openly licensed Libra TTS model (Apache 2.0)."],
      ["Why does Windows warn me?", "Because the installer doesn't have a paid code-signing certificate yet. “More info → Run anyway” continues. Every package is verified with SHA-256 on download."],
    ],
  },
};
const CLIPS = [
  { f: "de-nina", v: "Nina", g: "f", lang: "de", style: { de: "Neutral", en: "Neutral" }, q: "Willkommen bei Stimmwerk. Alles, was du hörst, ist gerade eben auf einem ganz normalen Computer entstanden …" },
  { f: "en-bob", v: "Bob", g: "m", lang: "gb", style: { de: "Warm", en: "Warm" }, q: "Some days, the smallest moments are the ones we remember. A familiar voice, a shared laugh …" },
  { f: "de-dialog", v: "Nina & Omar", g: "d", lang: "de", style: { de: "Dialog", en: "Dialogue" }, q: "Hast du schon gehört? Stimmwerk kann jetzt Dialoge! – Wirklich? Mit mehreren Stimmen?" },
  { f: "de-omar-doku", v: "Omar", g: "m", lang: "de", style: { de: "Dokumentarisch", en: "Documentary" }, q: "Im Herbst ziehen die Kraniche in langen Ketten über das Land …" },
  { f: "en-sofia-whisper", v: "Sofia", g: "f", lang: "gb", style: { de: "Flüsternd", en: "Whispering" }, q: "It can keep a secret. Can you?" },
  { f: "fr-maya", v: "Maya", g: "f", lang: "fr", style: { de: "Neutral", en: "Neutral" }, q: "Le petit marché du samedi sent le pain chaud, les fraises et le café." },
  { f: "es-jon", v: "Jon", g: "m", lang: "es", style: { de: "Neutral", en: "Neutral" }, q: "Mañana por la mañana salimos temprano hacia la montaña …" },
  { f: "ja-maya", v: "Maya", g: "f", lang: "jp", style: { de: "Neutral", en: "Neutral" }, q: "駅前の小さなカフェで、毎朝コーヒーを飲みながら新聞を読むのが好きです。" },
];
const DESIGNS = [
  ["dark", "Studio · Dunkel", "Studio · Dark", "Ruhig, präzise, eine einzige Signalfarbe. Das Design für lange Arbeitssitzungen.", "Calm and precise with a single signal colour. Made for long sessions.", "#ff5c1f"],
  ["light", "Studio · Hell", "Studio · Light", "Warmes Papierweiß und feine Linien – wie ein gut gemachtes Notizbuch.", "Warm paper white and fine lines – like a well-made notebook.", "#e8500f"],
  ["vice", "Vice Coast", "Vice Coast", "Synthwave-Sonne, wiegende Palmen, glitzerndes Meer. Beim Vorlesen füllen sich fünf Fahndungssterne.", "A synthwave sun, swaying palms, a glittering sea. While reading, five wanted stars fill up.", "#ff2e88"],
  ["neon", "Neon Noir", "Neon Noir", "Regen über einer Stadt, die nie schläft. Angeschnittene Ecken, Glitch-Effekte, Neonschilder.", "Rain over a city that never sleeps. Clipped corners, glitches and neon signs.", "#fcee0a"],
  ["xp", "Millennium", "Millennium", "Grüner Hügel, blauer Himmel, Taskleiste und ein grüner Knopf, der nach Aufbruch klingt.", "A green hill, a blue sky, a taskbar and a green button that feels like a fresh start.", "#3c9a2f"],
  ["berry", "Blueberry", "Blueberry", "Durchscheinendes Bonbon-Plastik, Nadelstreifen und Gel-Knöpfe, die sanft atmen.", "Translucent candy plastic, pinstripes and gel buttons that gently breathe.", "#2f6fd6"],
  ["goethe", "Goethe", "Goethe", "Pergament, Fraktur und eine linierte Schreibseite. Dazu wechselnde Zitate aus dem Faust.", "Parchment, blackletter and a ruled writing page – with changing quotes from Faust.", "#8b1c14"],
  ["stahl", "Feuer & Stahl", "Fire & Steel", "Riffelblech, Nieten, Funkenflug. Wenn die Aufnahme fertig ist, gibt es Pyro.", "Diamond plate, rivets and flying sparks. When a recording is done: pyro.", "#ff3d00"],
  ["maison", "Maison", "Maison", "Ein eigenes Monogramm auf dunklem Leder, Ziernähte und ein Knopf aus Messing.", "Our own monogram on dark leather, decorative stitching and a brass button.", "#c9a45c"],
  ["bauhaus", "Bauhaus", "Bauhaus", "Kreis, Quadrat, Dreieck in Primärfarben. Harte Kanten, versetzte Schatten, klare Haltung.", "Circle, square and triangle in primary colours. Hard edges, offset shadows, clear attitude.", "#d62718"],
  ["crt", "Phosphor", "Phosphor", "Grünes Röhrenglühen mit Scanlines. Beim Wechsel bootet Stimmwerk wie ein alter Terminal.", "Green tube glow with scanlines. Switching to it boots Stimmwerk like an old terminal.", "#3dff70"],
  ["pixel", "8-Bit", "8-Bit", "Handheld-LCD in vier Grüntönen. Herzen zeigen den Fortschritt, ein Pixelmännchen rennt mit.", "A handheld LCD in four shades of green. Hearts show progress while a pixel runner keeps pace.", "#8bac0f"],
];

let L = (navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en";
try { L = localStorage.getItem("sw-lang") || L; } catch (e) { }
const t = k => T[L][k] ?? T.de[k];

function applyLang() {
  document.documentElement.lang = L;
  $$("[data-i]").forEach(el => { el.textContent = t(el.dataset.i); });
  $$("#lang span").forEach(s => s.classList.toggle("on", s.dataset.l === L));
  document.title = L === "de" ? "Stimmwerk – Text zu Sprache, komplett offline" : "Stimmwerk – Text to speech, entirely offline";
  renderClips(); renderFaq(); renderDesign(cur, false); renderMeta();
}
$("#lang").addEventListener("click", () => { L = L === "de" ? "en" : "de"; try { localStorage.setItem("sw-lang", L); } catch (e) { } applyLang(); });

/* ───────── audio ───────── */
const audio = new Audio(); audio.preload = "none";
let actx, analyser, srcNode, playing = null;
function ensureCtx() {
  if (actx) return;
  actx = new (window.AudioContext || window.webkitAudioContext)();
  analyser = actx.createAnalyser(); analyser.fftSize = 1024;
  srcNode = actx.createMediaElementSource(audio); srcNode.connect(analyser); analyser.connect(actx.destination);
}
const now = document.createElement("div"); now.className = "now";
now.innerHTML = `<button aria-label="Pause"><svg><use href="#i-pause"/></svg></button><span class="np"></span>`;
document.body.appendChild(now);
now.querySelector("button").onclick = () => audio.paused ? audio.play() : audio.pause();
function play(id) {
  ensureCtx(); actx.resume();
  if (playing === id) { audio.paused ? audio.play() : audio.pause(); return; }
  playing = id; audio.src = `assets/audio/${id}.mp3`; audio.currentTime = 0; audio.play();
  const c = CLIPS.find(x => x.f === id);
  now.querySelector(".np").innerHTML = `${t("now")} · <b>${c.v}</b> · ${c.style[L]}`;
}
audio.addEventListener("play", sync); audio.addEventListener("pause", sync); audio.addEventListener("ended", () => { sync(); now.classList.remove("on"); });
function sync() {
  const on = !audio.paused;
  now.classList.toggle("on", !!playing && (on || audio.currentTime > 0) && !audio.ended);
  now.querySelector("use").setAttribute("href", on ? "#i-pause" : "#i-play");
  $$(".clip").forEach(el => { const me = el.dataset.f === playing && on; el.classList.toggle("playing", me); el.querySelector(".pb use").setAttribute("href", me ? "#i-pause" : "#i-play"); });
  $("#hero-play .ip use").setAttribute("href", playing === "de-nina" && on ? "#i-pause" : "#i-play");
}
$("#hero-play").onclick = () => play(L === "de" ? "de-nina" : "en-bob");

/* clips with real waveforms */
const peaksCache = {};
async function peaks(id) {
  if (peaksCache[id]) return peaksCache[id];
  const buf = await (await fetch(`assets/audio/${id}.mp3`)).arrayBuffer();
  const ab = await new OfflineAudioContext(1, 2, 24000).decodeAudioData(buf);
  const d = ab.getChannelData(0), n = 80, step = Math.floor(d.length / n), out = [];
  for (let i = 0; i < n; i++) { let s = 0; for (let j = i * step; j < (i + 1) * step; j += 4) s += d[j] * d[j]; out.push(Math.sqrt(s / (step / 4))); }
  const mx = Math.max(...out) || 1; return (peaksCache[id] = { p: out.map(x => x / mx), dur: ab.duration });
}
function drawPeaks(cv, p, prog) {
  const r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr;
  const g = cv.getContext("2d"); g.scale(dpr, dpr); const n = p.length, w = r.width / n;
  for (let i = 0; i < n; i++) { const h = Math.max(2, p[i] * r.height); g.fillStyle = i / n < prog ? "#ff5c1f" : "#4a4843"; g.fillRect(i * w, (r.height - h) / 2, Math.max(1, w - 2), h); }
}
function renderClips() {
  const box = $("#clips"); if (!box) return;
  box.innerHTML = CLIPS.map(c => `<button class="clip" data-f="${c.f}">
    <span class="top"><span class="pb"><svg><use href="#i-play"/></svg></span><span class="who"><b>${c.v}</b><small>${c.style[L]}</small></span>${window.flagSvg ? flagSvg(c.lang) : ""}</span>
    <canvas></canvas><q>${c.q}</q></button>`).join("");
  $$(".clip", box).forEach(el => {
    el.onclick = () => play(el.dataset.f);
    peaks(el.dataset.f).then(r => { el.querySelector("canvas")._p = r.p; drawPeaks(el.querySelector("canvas"), r.p, 0); }).catch(() => { });
  });
  sync();
}
function tickClips() {
  if (playing && !audio.paused && audio.duration) {
    const el = $(`.clip[data-f="${playing}"] canvas`); if (el && el._p) drawPeaks(el, el._p, audio.currentTime / audio.duration);
  }
}

/* hero wave: idle breathing line, live spectrum while audio plays */
const hw = $("#hero-wave"), hg = hw.getContext("2d"); let tt = 0;
function heroWave() {
  const r = hw.getBoundingClientRect(), dpr = devicePixelRatio || 1;
  if (hw.width !== Math.round(r.width * dpr)) { hw.width = r.width * dpr; hw.height = r.height * dpr; }
  hg.setTransform(dpr, 0, 0, dpr, 0, 0); hg.clearRect(0, 0, r.width, r.height);
  const n = 96, w = r.width / n, mid = r.height / 2; let data = null;
  if (analyser && !audio.paused) { data = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(data); }
  tt += .02;
  for (let i = 0; i < n; i++) {
    let a = data ? data[Math.floor(i / n * data.length * .6)] / 255 : (Math.sin(i * .25 + tt) * .5 + .5) * .12 + .04;
    const edge = Math.sin(Math.PI * i / n); a *= edge;
    const h = Math.max(2, a * r.height);
    hg.fillStyle = `rgba(255,${Math.round(92 + 80 * a)},31,${.25 + .75 * a})`;
    hg.fillRect(i * w + 1, mid - h / 2, Math.max(1, w - 3), h);
  }
}
function loop() { heroWave(); tickClips(); requestAnimationFrame(loop); }
requestAnimationFrame(loop);

/* ───────── designs ───────── */
let cur = 0, auto = true, timer;
const imgs = $("#des-imgs"), thumbs = $("#des-thumbs");
imgs.innerHTML = DESIGNS.map(d => `<img loading="lazy" src="assets/shots/${d[0]}.webp" width="1344" height="841" alt="Stimmwerk – ${d[1]}">`).join("");
thumbs.innerHTML = DESIGNS.map((d, i) => `<button role="tab" data-n="${i}" aria-label="${d[2]}"><img loading="lazy" src="assets/shots/${d[0]}-sm.webp" alt=""><span class="tt"></span></button>`).join("");
$$("button", thumbs).forEach(b => b.onclick = () => { auto = false; renderDesign(+b.dataset.n, true); });
function renderDesign(i, user) {
  cur = i; const d = DESIGNS[i];
  $$("img", imgs).forEach((im, k) => im.classList.toggle("on", k === i));
  $$("button", thumbs).forEach((b, k) => { b.classList.toggle("on", k === i); b.querySelector(".tt").textContent = L === "de" ? DESIGNS[k][1] : DESIGNS[k][2]; });
  $("#des-name").textContent = L === "de" ? d[1] : d[2]; $("#des-name").style.color = d[5];
  $("#des-desc").textContent = L === "de" ? d[3] : d[4];
  $("#des-title").textContent = "Stimmwerk · " + (L === "de" ? d[1] : d[2]);
  clearTimeout(timer); if (auto) timer = setTimeout(() => auto && renderDesign((cur + 1) % DESIGNS.length), 4200);
}

/* ───────── faq, flags ───────── */
function renderFaq() { $("#faq-list").innerHTML = t("faq").map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join(""); }
if (window.UI_LANGS) $("#flags").innerHTML = UI_LANGS.map(([c, f]) => flagSvg(f)).join("");

/* ───────── release info from GitHub (falls back to the static text) ───────── */
let rel = { v: "1.2.0", s: "" };
function renderMeta() { $("#dl-meta").textContent = t("dl_meta").replace("{v}", rel.v).replace(rel.s ? "{s}" : "{s} · ", rel.s); $$(".ver-line").forEach(el => el.textContent = `Windows · v${rel.v}`); }
fetch("https://api.github.com/repos/Schisi86/stimmwerk/releases/latest").then(r => r.ok ? r.json() : null).then(j => {
  if (!j) return; const a = (j.assets || []).find(x => x.name === "Stimmwerk-Setup.exe");
  rel = { v: (j.tag_name || "v1.2.0").replace(/^v/, ""), s: a ? Math.round(a.size / 1048576) + " MB" : "" }; renderMeta();
}).catch(() => { });

/* ───────── scroll effects ───────── */
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 10), { passive: true });
$$(".sec-h, .clips, .bento .tile, .stage, .bars, .dl-card, .faq, .sup-card").forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));
$$(".bento .tile").forEach((el, i) => el.style.transitionDelay = (i % 3) * 80 + "ms");

applyLang();
