# Security

- Renderer Node integration is disabled
- Electron context isolation is enabled
- Native operations are exposed through a small preload allowlist
- Directory operations are restricted to the signed-in user's home directory
- Source code runs in temporary directories outside Electron
- Execution uses a timeout and separate child processes
- Environment passed to child programs is intentionally limited
- API keys remain in local application state and are never included in source code

Local execution can interact within its process permissions. Do not run untrusted code on a production host without additional OS sandboxing or container isolation.
