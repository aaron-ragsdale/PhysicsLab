# Hand placement

With Grab / throw and Push + hold to grab, Prevent pushes is on by default. Clear the checkbox to restore approach impacts. Push only and Hold to grab only override this preference. It is saved in the browser. Gravity and collisions remain active. Hold over the object until it attaches, carry it and pause to release. Gravity and collisions continue after placement. For a throw, use Space or Release objects while moving.

The hand center requires the thumb, index and pinky. The wrist does not replace missing tips. Two tips with matching displacement can continue a drag for up to 180 ms. Dwell pauses during incomplete tracking. A dashed cursor indicates a partial or frozen position. After 250 ms without a complete observation the grip is released. Longer losses drop the object without throwing. 

## Hand placement

Adaptive smoothing (One Euro) is the default for both fingertip centers. Start at 0.35. Decrease responsiveness to steady small movements, or increase it if reaches feel delayed. Kalman uses a separate position and velocity estimate for each hand and ignores that slider. Direct with shake guard keeps the previous 5 px rest tolerance. The browser saves your choice. Changes apply to the cursor and the attachment point of held objects. REACH! contact scoring is independent.

The [SDK placement module](https://github.com/aaron-ragsdale/OpenSportSense-SDK/blob/08bb04cd30caec9ff07d2d3629e1684b26d1b5e4/src/placement.mjs) is copied unchanged into vendor. Run `node placement.test.mjs` from the repository root for simulated camera and joint checks. These tests do not model real camera noise or physics engine forces.
