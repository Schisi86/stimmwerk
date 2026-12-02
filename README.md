<p align="center"><img src="docs/icon.png" width="96" alt="Stimmwerk"></p>
<h1 align="center">Stimmwerk</h1>
<p align="center"><b>Text to speech and dictation that run entirely on your own PC.</b><br>
Text zu Sprache und Diktat – komplett offline, auf deinem eigenen Rechner.</p>
<p align="center">
  <a href="https://github.com/Schisi86/stimmwerk/releases/latest/download/Stimmwerk-Setup.exe"><b>⬇ Download Stimmwerk for Windows</b></a> ·
  <a href="https://stimmwerk-app.netlify.app">Website</a>
</p>

<p align="center"><img src="docs/dark.webp" width="860" alt="Stimmwerk Studio"></p>

## Why Stimmwerk
- **Natural voices, offline** – 8 voices, 16 languages, 12 speaking styles, 22 effects such as `<laugh>` or `<sigh>`
- **No limits** – read a sentence or a whole book; export WAV, MP3, FLAC or OGG
- **Dialogues** – `Nina (cheerful): Hello!` / `Omar (serious): …` – one line, one voice
- **Dictation** – speak or open an audio file; Whisper writes it down, then any voice reads it back
- **NVIDIA Turbo** – up to 27× real time on an RTX 3080 (17 minutes of audio in 37 seconds)
- **12 designs** – from calm studio to Vice Coast, Goethe, Phosphor or 8-Bit
- **20 interface languages**, batch processing, history, keyboard shortcuts
- **Private** – no account, no cloud, no telemetry

| | |
|---|---|
| <img src="docs/vice.webp" alt="Vice Coast design"> | <img src="docs/goethe.webp" alt="Goethe design"> |
| <img src="docs/neon.webp" alt="Neon Noir design"> | <img src="docs/pixel.webp" alt="8-Bit design"> |

## Install
1. Download **[Stimmwerk-Setup.exe](https://github.com/Schisi86/stimmwerk/releases/latest/download/Stimmwerk-Setup.exe)** (≈160 MB).
2. Run it. The installer downloads the voice packages (1.2 GB) and – if you choose it – NVIDIA Turbo (2 GB) from this release and checks every file with SHA-256.
3. Windows may show *“Windows protected your PC”* because the installer is not code-signed yet: click **More info → Run anyway**.

**Requirements:** Windows 11 or 10 (64-bit), 8 GB RAM, 3 GB free disk space (7 GB with Turbo), internet only during installation. Turbo needs an NVIDIA graphics card.

## Credits
Speech synthesis: [Libra TTS](https://huggingface.co/Ekam/Libra-TTS) by Ekam (Apache 2.0) · Speech recognition: Whisper small by OpenAI (MIT) via faster-whisper · PyTorch (BSD) for Turbo · Fonts under SIL Open Font License / Apache 2.0.

---
© Christian Schiessl · [cjs86.netlify.app](https://cjs86.netlify.app) · If Stimmwerk saves you time, [a small donation](https://www.paypal.com/donate/?business=r4pi%40gmx.de&no_recurring=0&item_name=Stimmwerk&currency_code=EUR) keeps it free.
