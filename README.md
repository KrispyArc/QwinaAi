<p align="center">
  <img src="qwina-banner.webp" alt="QWINA — Local-first AI, voice, vision and Windows automation" width="100%">
</p>

<h1 align="center">QWINA ✦</h1>
<p align="center">
  <strong>Your AI. Your PC. Your Rules.</strong><br>
  Local-first AI · Voice · Vision · Windows Automation
</p>

<p align="center">
  An independent Windows desktop automation project by <strong>KrispyArc</strong>.
</p>

---

## 🌌 About QWINA

**QWINA** (pronounced *Kuyna*) is a local-first Windows desktop assistant that combines voice recognition, a local AI model, screen understanding and native desktop automation. It is built and tested on one target PC first, with honest status labels instead of feature-parity claims.

Its hybrid approach is intentional:

- Direct Python and Windows functions for supported, predictable commands — no model load for simple work.
- Windows OCR first for exact on-screen text, Windows UI Automation where accessible controls exist, and the vision model only as a fallback.
- One local model (Qwen3-VL 4B via Ollama) for language interpretation and complex requests.
- Hinglish is a first-class input, not an afterthought.

> Example: *"Spotify kholo, phir sukoon playlist chalao"* — "Open Spotify, then play the sukoon playlist."

## 🪷 Lotus Orb

QWINA has a visual avatar: a glowing purple lotus that floats above the taskbar clock. It is a **separate module** (`Qwina-Lotus-Orb.py`) loaded by the main program, so the assistant can be updated without touching the orb, and QWINA still runs if the orb file is missing. The orb shows live state: **idle, listening, thinking, speaking**.

## ⚡ Current Capabilities

Status as of **`Qwina-Latest81.py` (PC-tested)**. `Qwina-Latest82.py` exists in code with small fixes and is awaiting PC validation.

| Area | Current implementation | Status |
|---|---|---|
| Voice input | Right-Shift push-to-talk, Faster-Whisper large-v3-turbo on GPU | PC-tested |
| Live Chunk | Safe commands run while you are still speaking; destructive ones wait until the key is released | PC-tested |
| Language | Hinglish command normalization; transcription currently specifies English | PC-tested |
| Local AI | Single Qwen3-VL 4B model via Ollama, no load/unload swapping | PC-tested |
| Screen understanding | Windows OCR first, UIA next, vision model as fallback | PC-tested |
| Tap on text | "tap on gmail" style OCR clicking, with spoken disambiguation when several matches exist | PC-tested |
| Colour / shape click | "click on the green circle" without calling the model | PC-tested |
| Desktop control | App open / close / focus / minimize, keyboard, mouse, window operations | PC-tested |
| Grid mouse | Numbered screen grid with pick, back and chain selection | PC-tested |
| Writing mode | Dictation that writes what you say instead of executing it; say "command mode" to exit | PC-tested |
| Routines | JSON routines such as study mode; edited by hand for now | PC-tested |
| Media | Spotify search-and-play, pause / resume / stop as separate intents, playlists | PC-tested |
| Audio | Per-app / focus-based volume, background ducking while listening and speaking | PC-tested |
| Safety | Close/delete only when actually said; casual speech and background music are not commands | PC-tested |
| Cancellation | A new command cancels the previous unfinished screen task | PC-tested |
| Lotus Orb | Separate avatar module with idle / listening / thinking / speaking states | PC-tested |

**Important:** "PC-tested" means tested on the target Windows machine for the stated scenario. It is not a measured success rate or a claim of complete reliability.

## 🧭 Source Status

| Item | Result |
|---|---|
| Latest PC-tested source | `Qwina-Latest81.py`, 3,522 lines |
| Next source | `Qwina-Latest82.py` — in code, PC test pending |
| Python syntax compilation | Passed |
| Proprietary source in this repo | No — this is a showcase repository |

Known open items carried into the roadmap below: click outcome verification, a persistent action log, word-level OCR boxes, general target-relative selection (right of / below / second), and a Hinglish transcription experiment. Routine saving already uses a backup plus atomic replace, and OCR retries after failure instead of staying disabled.

## 🧠 Hybrid Architecture

QWINA does not send every supported action through a language model.

```mermaid
flowchart TD
    A[Voice or Text Input] --> B[Command Handling]
    B --> C{Execution Path}
    C -->|Supported command| D[Direct Python / Windows action]
    C -->|Exact on-screen text| E[Windows OCR]
    C -->|Accessible control| F[Windows UI Automation]
    C -->|Screen understanding needed| G[Vision model fallback]
    C -->|Language reasoning needed| H[Local AI via Ollama]
    D --> I[Action result]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J[Response, Lotus Orb state, TTS]
```

Sending a mouse or keyboard input is not, by itself, proof that an action succeeded. Verifying outcomes is the current development stage.

## 🗺 Development Roadmap

One structure only: a **Stage** is a major part, a **Phase** (4.1, 4.2, …) is a sub-part inside it.

### Stage 1 — Foundation: PC Control · DONE
- 1.1 App open / close / focus / minimize, scroll, keys, tab switching, volume
- 1.2 Grid mouse, voice keyboard, click / tap
- 1.3 Key layout that never collides with dictation tools

### Stage 2 — Fast and Safe · DONE
- 2.1 Simple work runs directly on CPU, no model load
- 2.2 OCR first, UIA next, vision last
- 2.3 Tap-on-text with spoken disambiguation
- 2.4 Safety guards and cancellation of stale tasks
- 2.5 Live Chunk, colour/shape click, writing mode
- 2.6 Spotify intents, playlists, background ducking
- 2.7 Lotus Orb as a separate module

### Stage 3 — Workflow / Routines · DONE
- 3.1 JSON routines, one utterance, many steps (study mode)
- 3.2 Voice-built routines: **parked** until the GUI stage

### Stage 4 — Trust: Did It Actually Work? · CURRENT
- 4.1 Small fixes: routine file path, writing-mode mishears, stale routine cleanup — **in code (82), PC test pending**
- 4.2 Pixel-change verification after a click
- 4.3 Persistent action log: requested, attempted, confirmed, failed
- 4.4 Undo / recovery where practical
- 4.5 Hinglish transcription experiment: English-forced vs automatic detection

### Stage 5 — Everyday System Tasks · PLANNED
- 5.1 WiFi, Bluetooth, night light, flight mode, hotspot toggles where Windows allows
- 5.2 Timer and reminders with spoken alerts
- 5.3 Spotify state readback via SMTC, so pause means pause

### Stage 6 — "Hey Qwina" · PLANNED
- 6.1 Wake phrase with a 45-second command session, no key held
- 6.2 Strict false-wake protection; Live Chunk behaviour unchanged

### Stage 7 — Workflow Studio GUI · PLANNED
- 7.1 Create, edit, reorder and test routines without editing JSON
- 7.2 Searchable command catalogue, settings and themes
- 7.3 Voice-built routines return here

### Stage 8 — Advanced · PLANNED
- 8.1 Teach mode: name an on-screen button once, click it by name later
- 8.2 Grid snapping to real buttons, voice drag-and-drop, memory features

### Deliberately rejected
Cloud/subscription models, dual-model load/unload swapping, an 8B model on an 8 GB GPU, vision as the primary screen reader, per-app hardcoded commands instead of universal handling, and merging the orb into the main file. Each was tried or costed and rejected for a recorded reason.

## 🎨 Planned QWINA Workflow Studio

The intended GUI direction is a futuristic, minimal desktop interface with a workflow planner, visual step editor, searchable command list, model/voice/app settings, multiple themes and guided dependency checks. It is a Stage 7 goal, not a current feature.

## 🧰 Technology

| Technology | Role |
|---|---|
| Python | Main application and automation logic |
| Faster-Whisper large-v3-turbo | Speech recognition on GPU |
| Ollama + Qwen3-VL 4B | Single local language / vision model |
| Windows OCR | Exact on-screen text with bounding boxes |
| pywinauto / Windows UI Automation | Accessible desktop controls |
| Windows APIs | Window, input and system interaction |
| Edge TTS | Spoken replies, with Windows voice fallback |

Developed on Windows 11 with an RTX 3070 Ti (8 GB) and 32 GB RAM. Exact package versions will be documented against a release build before any installer is published.

## 🧪 Validation Policy

- **PC-tested:** tested on the target Windows machine for the stated scenario.
- **In code:** exists in source, runtime validation pending.
- **Partially implemented:** a foundation exists, important behaviour is incomplete.
- **Planned / Parked:** not in the current build; parked items have a recorded reason.
- **Rejected:** tried or costed, deliberately not pursued.

No fabricated accuracy percentages, benchmark scores or commercial feature-parity claims are used.

## 🔒 Local-First Design Principles

- Prefer local models and local Windows execution; no paid API in the core loop.
- Keep supported direct actions independent of model inference.
- Validate model-produced action data before execution; allowlisted actions only.
- Ask or refuse before sensitive or high-impact actions.
- Verify important outcomes instead of treating an input event as success.
- Keep workflow definitions as data/configuration, not executable code.
- Keep modules separate: the avatar, routines and main program update independently.

## 📁 Repository Showcase

This public repository documents the project, its architecture, roadmap, branding and development progress. The proprietary application source is not included unless explicitly authorized by the project owner.

```text
QwinaAi/
├── README.md
├── LICENSE.txt
├── index.html
├── styles.css
├── script.js
├── qwina-lotus-poster.webp
└── qwina-banner.webp
```

## 🔐 License & Intellectual Property

QWINA is proprietary software developed under the **KrispyArc** brand.

The project showcase, original branding, visual assets, documentation and proprietary implementation are protected by the accompanying `LICENSE.txt`. Viewing a public repository does not grant permission to copy, redistribute, modify or commercially exploit proprietary materials.

Third-party libraries, models and tools remain subject to their own licenses and terms.

**License:** Proprietary — All Rights Reserved.

---

<p align="center">
  <strong>QWINA ✦</strong><br>
  Your AI. Your PC. Your Rules.
</p>
