# Hand placement

Use Hands and Hold to grab only to practice precise placement. Hold over the object until it attaches, carry it and pause to release. Gravity and collisions continue after placement. For a throw, use Space or Release objects while moving.

The hand center requires the thumb, index and pinky. The wrist does not replace missing tips. A short interruption holds an existing joint at its last position for up to 120 ms from the last observation. Longer losses drop the object without throwing. Small motion near rest has a 5 px tolerance in the 1000 × 650 scene. A sustained 3–5 px adjustment passes after 100 ms. Movement of 12 px or more passes immediately to the speed-limited virtual hand.

The [SDK placement module](https://github.com/aaron-ragsdale/OpenSportSense-SDK/blob/40817db341d3f0940cc0587cf09189185751d356/src/placement.mjs) is copied unchanged into vendor. Run `node placement.test.mjs` from the repository root for simulated camera and joint checks. These tests do not model real camera noise or physics engine forces.
