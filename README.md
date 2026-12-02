# What's in your bowl? — final presentation

Web deck for the SD6 final presentation (Ruilin Wu and Lexuan Pan, E-Learning Design, CMU).
It reuses the module's real components, so the two live demos are the actual module.
Nothing here records data: `track()` is a local no-op and there is no backend.

## Presenting

- `/` is the audience view. Put it on the projector and press **F** for full screen.
- Press **P** (or open `/presenter`) on your laptop for the presenter view: script, next slide, a 7:00 timer with a budget per slide, and demo steps.
- Both windows stay in sync. Either one can turn the page.
- Keys: → / space / click next, ← / right-click back, **B** black screen, **T** timer, **R** reset the demo on screen.
- Clicks inside a demo never turn the page.
- On a phone, `/presenter` is a large-type script with its own Next / Back buttons. It isn't synced across devices.
- `/#7` jumps straight to slide 7.

## Editing

- Scripts, timings and speakers: `src/deck/content.ts`
- Slides: `src/deck/slides.tsx`
- Sync: `src/deck/sync.ts`

Pushing to `main` redeploys on Vercel.
