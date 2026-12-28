# Hand placement

With Grab / throw and Push + hold to grab, Prevent pushes is on by default. Clear the checkbox to restore approach impacts. Push only and Hold to grab only override this preference. It is saved in the browser. Gravity and collisions remain active. Hold over the object until it attaches, carry it and pause to release. Gravity and collisions continue after placement. For a throw, use Space or Release objects while moving.

The hand center requires the thumb, index and pinky. The wrist does not replace missing tips. Two tips with matching displacement can continue a drag for up to 180 ms. Dwell pauses during incomplete tracking. A dashed cursor indicates a partial or frozen position. After 250 ms without a complete observation the grip is released. Longer losses drop the object without throwing. Small motion near rest has a 5 px tolerance in the 1000 × 650 scene. A sustained 3–5 px adjustment passes after 100 ms. Movement of 12 px or more passes immediately to the speed-limited virtual hand.

The [SDK placement module](https://github.com/aaron-ragsdale/OpenSportSense-SDK/blob/026a0fa640ca3b5be941e687372f610483f079df/src/placement.mjs) is copied unchanged into vendor. Run `node placement.test.mjs` from the repository root for simulated camera and joint checks. These tests do not model real camera noise or physics engine forces.
