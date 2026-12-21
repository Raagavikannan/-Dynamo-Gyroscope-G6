# Flywheel Coil Gyroscope

A 2D HTML5 Canvas stabilization game set in hydroelectric turbine pits. The interface uses a black and red neon theme with glowing controls and platform effects.

## Run

Open `index.html` in a modern browser. No installation or build step is required.

## Controls

- **A/D** or **Left/Right**: Apply gyroscope torque.
- **Hold left/right mouse button**: Apply torque.
- **Space**: Activate the backspin stabilizer burst.
- **R**: Restart the current stage.

## Stages

- **Trial**: Practice control with minimal jolts.
- **Level 1**: Stabilize a single turbine platform against external jolts.
- **Level 2**: Manage split lanes with wind gusts and token drift.
- **Level 3**: Stabilize three platforms under chaotic multi-lane gusts.
- **Level 4**: Complete the final storm trial with strong gusts and increased jolts.

Keep every glowing token on its platform, maintain stability, and complete each stage before the timer expires.

## Files

- `index.html`: Page structure and HUD.
- `style.css`: Black and red neon theme and responsive layout.
- `game.js`: Game stages, physics, controls, canvas rendering, and progression.