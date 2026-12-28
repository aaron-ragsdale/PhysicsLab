# Physics Lab · 2D play modes

Choose a mode above the playground. The browser remembers the last choice. Pick a building tool to add toys, then select a mode again to play.

| Mode | Finger or mouse | Camera |
| --- | --- | --- |
| Move (default) | Swipe through a toy to push or topple it. | Sweep a hand through the toys. Holding still never picks them up. |
| Grab & Throw | Drag and release while moving to toss the toy. | Approach without pushing. Hold to grab, then press Space or tap Throw while moving. Holding still places the toy gently. |

The selected mode controls contact directly. Previous push settings have no effect. Gravity and object collisions continue in both modes. Fixed ramps and platforms use Edit.

Run `node play-modes.test.mjs` and `node placement.test.mjs` to check simulated pointer and hand controls. Test real physics, camera tracking and touch behavior on the deployed site.

The hand center requires the thumb, index and pinky. The wrist does not replace missing tips. Two tips with matching displacement can continue a drag for up to 180 ms. Dwell pauses during incomplete tracking. A dashed cursor indicates a partial or frozen position. After 250 ms without a complete observation the grip is released. Longer losses drop the object without throwing. 

## Hand placement

Adaptive smoothing (One Euro) is the default for both fingertip centers. Start at 0.35. Decrease responsiveness to steady small movements, or increase it if reaches feel delayed. Kalman uses a separate position and velocity estimate for each hand and ignores that slider. Direct with shake guard keeps the previous 5 px rest tolerance. The browser saves your choice. Changes apply to the cursor and the attachment point of held objects. REACH! contact scoring is independent.

The [SDK placement module](https://github.com/aaron-ragsdale/OpenSportSense-SDK/blob/08bb04cd30caec9ff07d2d3629e1684b26d1b5e4/src/placement.mjs) is copied unchanged into vendor. Run `node placement.test.mjs` from the repository root for simulated camera and joint checks. These tests do not model real camera noise or physics engine forces.
