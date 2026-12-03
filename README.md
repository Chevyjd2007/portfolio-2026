# Maya Laurent — portfolio (placeholder content)

Vite + React + TypeScript, GSAP 3.13 (ScrollTrigger, Draggable, Inertia) and Lenis.

```
npm install        # if it fails on ~/.npm permissions: sudo chown -R 501:20 ~/.npm
npm run dev        # dev server (heavier, can stall software-rendered browsers)
npm run build && npm run preview   # test this one
```

URL flags
- `?skip` — skip the intro curtain (it also plays once per session only)
- `?lite` — force the light mode (no grain, custom cursor, spinning stickers, second lens, poster shadows)
- `?full` — never auto-switch to light mode (for testing)
- `?posters` — poster test sheet (all six posters plus their close-up crops)

Structure
- `src/sections` one file per page section · `src/components` shared pieces · `src/posters` SVG poster art
- `src/data/projects.ts` project copy and results · `src/lib` motion, smooth scroll, performance watchdog
- `QA-TRACKER.md` what has been checked and what is still open
