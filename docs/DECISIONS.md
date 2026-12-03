# Decisions

- D-001: Stack fixed per master instructions (React 19, R3F 9, Drei 10, Rapier 2, Zustand 5). Majors pinned in install commands.
- D-002: Fully client-side. Local settings and progress go in browser storage.
- D-003: Game logic in src/game is framework-free TypeScript, separate from rendering.
- D-004: Canvas pixel ratio capped at 1.5 for integrated-GPU performance.
- D-005: Use the toolchain defaults from the current Vite template (Vite 8, oxlint) rather than adding ESLint.
- D-006: Project lives in C:\dev, outside OneDrive-synced folders.
- D-007: Project documents live in docs/.