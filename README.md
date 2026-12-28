<p align="center">
  <img src="assets/qwina-floral-banner.webp" alt="QWINA — Local-first AI, voice, vision and Windows automation" width="100%">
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

**QWINA** is a local-first Windows desktop assistant that combines voice recognition, local AI models, screen understanding and native desktop automation.

Its hybrid approach is intentional:

- Use direct Python and Windows functions for supported, predictable commands.
- Use Windows UI Automation when accessible controls are available.
- Use OCR and visual-model assistance when a task needs screen understanding.
- Use local AI for language interpretation and more complex requests.

QWINA is an actively developed personal prototype. The project distinguishes between code that exists, work that is partially implemented, features that are planned, and behavior that has been tested on the target PC.

## ⚡ Current Capabilities

The following capabilities are represented in the audited `Qwina-Latest70.py` source. Their presence in code does **not** guarantee that every application, screen layout or command has been runtime-validated.

| Area | Current implementation |
|---|---|
| Voice input | Right-Shift push-to-talk with Faster-Whisper |
| Language handling | Hinglish command normalization; current transcription calls specify English |
| Local AI | Ollama integration for local model workflows |
| Screen understanding | Windows OCR and vision-model screenshot analysis |
| UI automation | pywinauto / Windows UI Automation support |
| Desktop control | Supported app launch, focus and close actions; keyboard, mouse and window operations |
| Browser interaction | Supported browser navigation and common controls |
| Messaging apps | WhatsApp and Discord recognition paths |
| Pointer control | Numbered screen grid and pointer-relative selection |
| Media | Spotify search/playback and media controls |
| Audio / system tools | Volume, brightness and other supported desktop utilities |
| Routines | Existing routine loading/saving and step-execution foundations; builder and reliability gaps remain |
| Writing mode | Dictation mode with transcript cleanup; say "command mode" to exit |
| Chained commands | Multi-step commands in one utterance (then / phir), early command execution |
| Grid mouse | Numbered screen grid with pick, back and chain selection |
| Audio | Per-app / focus-based volume, background ducking while listening and speaking, brightness |
| Extras | Reminders, Spotify playlists, chat-list reading, hotkey sequences, TTS replies, model switching |

**Important:** “Implemented” means represented in the audited source. It is not a measured success rate or a claim of complete reliability.

## 🧭 Latest Source Audit

A static audit was performed on `Qwina-Latest70.py`.

| Audit item | Result |
|---|---|
| Source size | 3,136 lines |
| Python functions | 140+ |
| Python syntax compilation | Passed |
| Windows desktop runtime testing | Not completed as part of this audit |
| Microphone / model / app integration testing | Not completed as part of this audit |

### Findings to address

The audit identified several concrete reliability and completeness issues:

1. **Vision click guard:** a generic visual-target path can continue when `found` is false if coordinates are present.
2. **Positional targeting:** if a requested positional filter returns no candidates, the current fallback can restore the unfiltered candidate list.
3. **OCR recovery:** OCR initialization failure can leave OCR disabled for the rest of the process instead of retrying.
4. **Routine file safety:** routine JSON saving lacks a backup and safe atomic-write protection.
5. **OCR precision:** the current OCR helper groups words into line-level boxes; individual word boxes are not yet exposed.
6. **Relative targeting:** existing pointer/UIA-relative selection is not yet a general target-relative system for relationships such as right of, below, or second.
7. **Voice tail preservation:** the early-command path can discard the remainder of the final transcription after an early command is executed.
8. **Routine builder path:** the voice routine-building branch appears unreachable because its activation state is not set in the audited code.
9. **Folder resolution:** a missing requested subfolder may resolve to a parent directory instead of failing clearly.
10. **Action history:** the screen agent has temporary history, but there is no persistent, conversationally searchable action log.

These are audit findings, not claims that fixes have already been applied.

## 🧠 Hybrid Architecture

QWINA does not need to send every supported action through a language model.

```mermaid
flowchart TD
    A[Voice or Text Input] --> B[Command Handling]
    B --> C{Execution Path}
    C -->|Supported command| D[Direct Python / Windows action]
    C -->|Accessible control| E[Windows UI Automation]
    C -->|Screen understanding needed| F[OCR / Vision]
    C -->|Language reasoning needed| G[Local AI via Ollama]
    D --> H[Action result]
    E --> H
    F --> H
    G --> H
    H --> I[Response and result handling]
```

The intended priority is predictable execution first, with UIA and vision used where they add value. Sending a mouse or keyboard input is not, by itself, proof that an action succeeded; important actions should be verified where practical.

## 🗺️ Development Roadmap

The next development cycle prioritizes reliability before expanding the feature set.

### Phase A — Reliability hardening
**Status: Current priority · fixes identified, not yet validated as completed**

- Make `found=False` a hard stop for visual clicking.
- Do not fall back to unfiltered candidates when a requested positional constraint has no match.
- Add routine JSON backup and safer atomic saving.
- Allow OCR initialization to retry after failure.

### Phase B — OCR and relative targeting
**Status: Planned**

- Preserve line-level OCR for labels and text.
- Add word-level OCR bounding boxes for more precise targeting.
- Expand target-relative selection (for example: right of, below, above, or second).
- Extend existing UIA support rather than replacing it with repeated full-tree scans.

### Phase C — Voice command continuity
**Status: Planned**

- Preserve speech remaining after an early command is recognized.
- Execute the early command only once.
- Continue processing the remaining utterance without losing its tail or duplicating the first action.

### Phase D — Focused UI automation and history
**Status: Planned**

- Prefer targeted UIA interaction for accessible buttons and search fields.
- Add practical panel-specific scrolling where needed.
- Introduce a lightweight action log that distinguishes requested, attempted, confirmed, failed and unverified actions.
- Add conversational history lookup where appropriate.

### Phase E — Hinglish transcription experiment
**Status: Planned experiment**

- Compare English-forced and automatic language detection on a repeatable set of 10 Hinglish test utterances.
- Record transcription differences.
- Do not change the production setting until the comparison supports doing so.

### After the reliability cycle

The following remain longer-term development goals:

- Complete and test the workflow/routine engine.
- Repair and validate the routine-building interaction.
- Build **QWINA Workflow Studio**, a visual workflow editor.
- Add a polished desktop GUI with configurable themes and a searchable command catalogue.
- Add a guided setup / one-click dependency installation experience.
- Improve cross-PC configuration, packaging and optional integrations.

The GUI and installer are future showcase goals, not current implemented features.

## 🎨 Planned QWINA Workflow Studio

The intended GUI direction is a futuristic, anime-inspired but minimal desktop interface. The planned experience may include:

- Workflow planner and task management.
- Visual action library and step editor.
- Create, rename, reorder, test and manage routines.
- Searchable list of supported commands.
- Settings for models, voice, applications and folders.
- Multiple visual themes.
- Guided installation and dependency checks.

The exact framework and implementation approach will be selected during the GUI development phase. This interface is not part of the current audited Python prototype.

## 🧰 Technology

| Technology | Role |
|---|---|
| Python | Main application and automation logic |
| Faster-Whisper | Speech recognition |
| Ollama | Local model runtime |
| Qwen-family models | Local language / vision model workflows |
| pywinauto / Windows UI Automation | Accessible desktop controls |
| Windows APIs | Window and system interaction |
| OCR | Text extraction from the screen |

The exact model, package versions and hardware requirements should be documented against the release build before publishing an installer.

## 🧪 Validation Policy

QWINA uses separate labels for implementation and validation:

- **In code:** a capability exists in the source.
- **Partially implemented:** a foundation exists, but important behavior or integration is incomplete.
- **Planned:** not yet implemented in the current build.
- **PC-tested:** tested on the target Windows machine for the stated scenario.
- **Unverified:** no reliable runtime result has been recorded.

No fabricated accuracy percentages, benchmark scores or commercial feature-parity claims are used. Static syntax compilation is not a substitute for testing the microphone, models, Windows UI, applications and real user commands.

## 🔒 Local-First Design Principles

- Prefer local models and local Windows execution where practical.
- Keep supported direct actions independent of unnecessary model inference.
- Validate model-produced action data before execution.
- Use allowlisted actions rather than arbitrary model-generated scripts.
- Ask for confirmation before sensitive or high-impact actions.
- Verify important outcomes instead of treating an input event as success.
- Keep workflow definitions as data/configuration, not executable code.

Some optional integrations may depend on external applications or services.

## 📁 Repository Showcase

The public repository is intended to document the project, its architecture, roadmap, branding and development progress. The proprietary application source is not included in this showcase unless explicitly authorized by the project owner.

Suggested repository layout:

```text
QWINA/
├── README.md
├── LICENSE.txt
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── qwina-floral-banner.webp
    ├── qwina-wordmark.webp
    └── qwina-mark.svg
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
