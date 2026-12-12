# Cophant DevKit

Cophant DevKit is a local-first desktop developer toolkit: Code. Learn. Create.

## Features

- Monaco code editor with tabs and local file/folder operations
- Local C++, Python, JavaScript and Java execution
- Algorithm reference library
- Optional OpenAI-compatible AI assistant
- Project templates
- Practice problems with actual local submissions
- Persistent snippet manager
- Workspace explorer
- English and Vietnamese interface
- Dark and light themes
- Electron context isolation and a restricted preload API

## Run locally

Requirements: Node.js 20+, npm, and optionally G++, Python, Node.js or Java on `PATH`.

```bash
npm install
npm run dev:desktop
```

Browser preview:

```bash
npm run dev
```

## Build

```bash
npm run build
npm run package:win
```

Windows NSIS and portable artifacts are written to `release/`.
