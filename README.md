# MekongRide — Interactive Data Structures Presentation (Case 4)

Minimalist interactive slide presentation of **Case 4: Who Gets the Next Ride? (MekongRide)**, synchronized with `MekongRideDemo.java` and `MekongRide_Presentation.pptx`.

## Live Demo

- **GitHub Pages:** https://pieeeeee.github.io/Website-stuff/

## Keyboard & Presentation Controls

- `←` / `→` (or swipe) — Navigate between the 8 slides
- `Space` — Run the active slide's live simulation
- `C` — Toggle the synchronized `MekongRideDemo.java` code & live console drawer (Slides 3–6)
- `G` (or click `1 / 8`) — Open the Jump-to-Slide menu
- `R` — Reset the active slide
- `F` — Toggle fullscreen

## Slides Covered

1. **Cover** — MekongRide: Who Gets the Next Ride?
2. **Task 1: Match** — Interactive Tree / Queue / Stack comparator for Jobs A, B, and C
3. **Job A: Tree** — Interactive `City → Districts → Communes` zone fare lookup & `addChild()` (`O(1)`)
4. **Job B: Queue (FIFO)** — Test Data 1 trace (`R1–R4`, `D1`/`D2` matching, `R5` joins 3rd) + empty/blank guards
5. **Job C: Stack (LIFO)** — Outbound delivery route (`A → B → C → D`) & reverse return route (`D → B`) + `EmptyStackException` guard
6. **The Twist** — Side-by-side `ArrayList` left-shifting (`O(n)`) vs. `LinkedList` pointer rewiring (`O(1)`) + `HashMap` `O(1)` total toggle
7. **Task 4: Big O** — Complexity & limitations table + heavy-rain scale comparator
8. **Defensive Coding & Java Output** — All 8 negative tests + live `MekongRideDemo.main()` console replay
