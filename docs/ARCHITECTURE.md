# Architecture

## Principles
- Entirely client-side. No backend, database, accounts, or paid services.
- Game logic (src/game/) is plain TypeScript with no React or Three.js imports, so it is testable and fast.
- Rendering (src/scenes, src/components/canvas) reads game state and draws it.
- UI (src/components/ui) is regular HTML/React layered over the canvas.
- Zustand stores hold shared state. Per-frame data is NOT stored in React state.

## Layout
    src/
      components/canvas/   R3F Canvas and 3D wrappers
      components/ui/       HUD, menus, panels
      scenes/              Full 3D scenes
      stores/              Zustand stores
      game/maze/           Maze data model and generation (pure TS)
      game/ai/             BFS, A*, opponent behaviour (pure TS)
      game/player/         Player controller logic
      game/systems/        Objectives, win conditions
      hooks/ types/ utils/ Shared helpers
    public/models, audio   Static assets (Blender .glb exports, sound)
    docs/                  Project documents

## Stack
React 19, TypeScript, Vite, Three.js, React Three Fiber 9, Drei 10, React Three Rapier 2, Zustand 5.