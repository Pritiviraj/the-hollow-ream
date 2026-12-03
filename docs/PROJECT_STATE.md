# Project State

Last updated: 2026-12-03

## Current milestone
Milestone 1: Project foundation. Status: code written, awaiting local verification.

## Environment
- OS: Windows 11, 8 GB RAM, integrated GPU
- Node: ____ | npm: ____ | Git: ____
- Project path: C:\dev\the-hollow-ream

## Installed dependencies (paste from `npm ls --depth=0`)
- react / react-dom: ____
- three: ____ | @types/three: ____
- @react-three/fiber: ____
- @react-three/drei: ____
- @react-three/rapier: ____
- zustand: ____
- vite: ____ | typescript: ____ | oxlint: ____

## Implemented
- Vite + React + TypeScript scaffold
- Diagnostic scene: R3F canvas, spinning cube, Rapier physics test, Zustand store, HTML status panel
- Folder structure and docs

## Known issues
- Production bundle is about 3.4 MB (1.17 MB gzipped), mostly Three.js, Drei and Rapier's embedded WASM. Fine for dev; optimize before deployment.

## Next step
Milestone 2 (to be agreed after Milestone 1 is verified): maze data model and generation algorithm as pure TypeScript.

## How to run
    cd C:\dev\the-hollow-ream
    npm run dev
    (open http://localhost:5173)