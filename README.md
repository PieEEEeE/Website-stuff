# MekongRide — Interactive Data Structures Visualizer (Case 4)

Interactive web demonstration of **Case 4: Who Gets the Next Ride? (MekongRide)** by **Sean Phirom (P2902712)**, synchronized with `MekongRideDemo.java` and `MekongRide_Presentation.pptx`.

## Live Demo

- **GitHub Pages:** https://pieeeeee.github.io/Website-stuff/

## What's Inside

1. **Task 1 — Match & Story**: Heavy-rain dispatch scenario and interactive Tree / Queue / Stack matcher showing why each chosen structure fits Jobs A–C and why swapping them fails.
2. **Job A — Service Area Tree**: Interactive SVG `City → District → Commune` fare lookup (`findDistrictOfCommune`), dynamic `addChild()` in `O(1)`, and defensive input guards (`Commune 99`, `null`, blank).
3. **Job B — Ride Request Queue (FIFO)**: Guided 3-step Test Data 1 trace (`R1–R4`, `D1`/`D2` matching, `R5` joining 3rd), manual `offer()` / `poll()` / `peek()`, and safe empty-queue handling.
4. **Job C — Refused Parcel Stack (LIFO)**: Interactive outbound route (`A → B → C → D`) with toggleable Delivered/Refused stops, vertical cargo stack, reverse return route (`D → B`), and caught `EmptyStackException` guard.
5. **Task 5 — The Twist**: Side-by-side `ArrayList` left-shifting (`O(n)`) vs. `LinkedList` pointer rewiring (`O(1)` unlink, zero shifts) for `R4` middle cancellation, plus a `+ HashMap<ID, Node>` toggle for `O(1)` total cancellation.
6. **Task 4 — Big O Analysis & Negative Tests**: Complexity & limitations table, heavy-rain demand scale simulator, runnable 8-case `demoNegativeTests()` checklist, and full `MekongRideDemo.main()` console replay.
