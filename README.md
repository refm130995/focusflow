# FocusFlow

A Pomodoro focus timer with a circular progress ring, configurable sessions and automatic work/break cycling. Built with React and TypeScript.

**Live demo:** https://refm130995.github.io/focusflow/

![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)

---

## Features

- **Circular SVG progress ring** with smooth countdown.
- **Auto-cycling** focus → short break → … → long break (every N sessions).
- **Configurable** focus/break lengths and long-break interval.
- **Start / pause / reset / skip** controls and a completed-sessions counter.
- A short **beep** (Web Audio API) when a phase ends.
- Phase-aware theme, responsive, `prefers-reduced-motion` support.

## Implementation notes

| Concern | Approach |
|---------|----------|
| Timer accuracy | Counts down against a target `Date.now()` timestamp, so it stays correct even when background tabs throttle `setInterval` |
| State machine | `useTimer` hook owns phase transitions (focus → short/long → focus) |
| Cleanup | The interval is cleared on pause and unmount |
| Persistence | Settings saved to `localStorage` |
| Audio | Generated on the fly with the Web Audio API (no asset files) |

## Run locally

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages via GitHub Actions on every push to `main`.
