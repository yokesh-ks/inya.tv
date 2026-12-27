# Carousels from a spec

**Why:** nine slides render in 8 seconds; the time went into 98 lines of hand-placed
scene code and finding overlaps by eye.

**Goal:** a carousel is one short `work/slides.yaml` (words and props). Same 3D look.

**Approaches:** (A) spec and prop library, chosen; (B) keep scene code and add an
overlap check, still hand-coded; (C) visual editor, too much to build and maintain.

**Design**
- `scripts/props3d.js` holds the props; each is built at the origin, standing on the floor.
- `scripts/stage3d.html` lays a slide's props out in a row and fits the camera to the free
  space between the headline and the bottom card, so no coordinates are written by hand.
- The render stops with a message on an unknown prop, too little room or text off the slide.
- A one-off prop goes in an optional `work/props.js`, then moves to the library if reused.

**Not covered:** fact research, captions and posting.
