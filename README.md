# Promptly — LLM Quiz (PWA)

An elegant, offline-first, installable quiz app about large language models. Single-file, no build step, works on iPhone / iPad / desktop.

## Live demo
▶️ **https://arecibo-sys.github.io/llm-quiz/** — install it on your iPhone/iPad home screen for a native-app feel.

## Features
- **35 curated questions** across 5 categories: Core Concepts, History, Training & Data, Capabilities & Limits, Practical Use.
- Each question has 4 options, a difficulty (Easy / Medium / Hard), and a short explanation.
- **Dark mode by default** with a light/dark toggle (persisted in localStorage).
- Setup screen: pick a topic (or Mixed), difficulty, question count, optional timer.
- Instant feedback + explanations, streak counter, per-question timer.
- Results screen with an SVG score ring, verdict, stats.
- Local history and best score saved to localStorage.
- Fully offline PWA — installable, no backend.

## Run locally
```bash
python3 -m http.server 8080 --directory .
```
Open http://localhost:8080

## Deploy (GitHub Pages)
Push this folder to a GitHub repo (e.g. `arecibo-sys/llm-quiz`) on `main` and enable Pages — same playbook as Hydra. The service worker is **network-first for the shell** (so updates reach installed users fast) and cache-first for assets.

## Files
- `index.html` — the whole app (styles, markup, JS, embedded question bank).
- `manifest.json` — PWA manifest (standalone, themed).
- `sw.js` — service worker (network-first shell, cache-first assets).
- `icon-192.png`, `icon-512.png`, `favicon.png` — generated gradient icons.
