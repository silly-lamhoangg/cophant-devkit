# Architecture

Cophant DevKit uses Electron, React, TypeScript and Vite.

- `electron/main.cjs`: native process, dialogs, isolated code execution and secure IPC handlers
- `electron/preload.cjs`: allowlisted APIs exposed through context isolation
- `src/App.tsx`: application shell and feature modules
- `src/i18n.ts`: bilingual interface resources
- `src/index.css`: design system and responsive layout
- Zustand with browser storage: settings, snippets and conversation history

The renderer has no Node integration. Native operations pass through validated IPC handlers.
