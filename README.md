# Passage — CodeAlpha Language Translation Tool

A boarding-pass-themed translator built with plain HTML, CSS, and JavaScript for the **CodeAlpha AI Internship (Project 1)**.

🔗 **Live concept:** open `index.html` in any browser — no build step, no dependencies.

## Features

- Enter text and pick a source and target language from 20 common languages
- One-click **Translate**, powered by the free [MyMemory Translation API](https://mymemory.translated.net/doc/spec.php) (no API key required)
- **Swap** button to flip source ⇄ target instantly
- **Copy** the translated result to your clipboard
- Live character counter (1000-character limit)
- Loading state while a request is in flight, with friendly error handling if the network fails
- Light / dark mode toggle (the stamp icon, top right)
- Fully responsive — the "ticket" layout stacks vertically on mobile
- Keyboard shortcut: `Ctrl/Cmd + Enter` to translate

## How it works

1. `script.js` populates the language dropdowns from a small `LANGUAGES` array.
2. On **Translate**, it calls the MyMemory API with the source text and `langpair` (e.g. `en|fr`) and renders `responseData.translatedText`.
3. No AI model training is involved — this project focuses on **API integration and UI craft**, per the internship's Task 1 brief.

## Tech stack

- HTML5
- CSS3 (custom properties for theming, CSS Grid, no framework)
- Vanilla JavaScript (`fetch`, no libraries)
- [MyMemory Translation API](https://mymemory.translated.net/) — free, no key

## Project structure

```
CodeAlpha_LanguageTranslationTool/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
```

## Possible next steps

- Add text-to-speech playback for the translated result
- Auto-detect the source language
- Cache recent translations in `localStorage`

---
Built by Isaiah for the CodeAlpha AI Internship, July 2026.
