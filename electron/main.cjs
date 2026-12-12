const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
const fs = require('fs/promises')
const os = require('os')
const { spawn, execFile } = require('child_process')

const running = new Map()
const allowedRoot = app?.getPath?.('home') || os.homedir()

function safePath(value) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Invalid path')
  const resolved = path.resolve(value)
  if (resolved === allowedRoot || resolved.startsWith(allowedRoot + path.sep)) return resolved
  throw new Error('Path outside allowed directory')
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1120,
    minHeight: 720,
    backgroundColor: '#0d1321',
    title: 'Cophant DevKit',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  })
  const url = process.env.VITE_DEV_SERVER_URL
  if (url) win.loadURL(url)
  else win.loadFile(path.join(__dirname, '../dist/index.html'))
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })
})
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })

ipcMain.handle('fs:open-folder', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openDirectory'] })
  if (result.canceled) return null
  return result.filePaths[0]
})
ipcMain.handle('fs:open-file', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openFile'], filters: [
    { name: 'Code Files', extensions: ['cpp','py','js','ts','java','html','css','json','md','txt'] },
  ] })
  if (result.canceled) return null
  const file = result.filePaths[0]
  return { file, content: await fs.readFile(file, 'utf8') }
})
ipcMain.handle('fs:save-file', async (_event, payload) => {
  if (!payload || typeof payload.content !== 'string') throw new Error('Invalid save request')
  if (payload.file) {
    const file = safePath(payload.file)
    await fs.writeFile(file, payload.content, 'utf8')
    return file
  }
  const result = await dialog.showSaveDialog({ defaultPath: 'untitled.cpp' })
  if (result.canceled) return null
  await fs.writeFile(result.filePath, payload.content, 'utf8')
  return result.filePath
})
ipcMain.handle('fs:list-directory', async (_event, dir) => {
  const root = safePath(dir)
  const entries = await fs.readdir(root, { withFileTypes: true })
  return entries
    .filter((entry) => !entry.name.startsWith('.'))
    .sort((a, b) => Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name))
    .map((entry) => ({ name: entry.name, path: path.join(root, entry.name), isDirectory: entry.isDirectory() }))
})
ipcMain.handle('fs:read-file', async (_event, file) => {
  const resolved = safePath(file)
  return fs.readFile(resolved, 'utf8')
})
ipcMain.handle('fs:write-file', async (_event, { file, content }) => {
  if (typeof content !== 'string') throw new Error('Invalid content')
  await fs.writeFile(safePath(file), content, 'utf8')
  return true
})
ipcMain.handle('fs:create-file', async (_event, { dir, name }) => {
  if (!name || /[\\/]/.test(name)) throw new Error('Invalid file name')
  const file = path.join(safePath(dir), name)
  await fs.writeFile(file, '', 'utf8')
  return file
})
ipcMain.handle('fs:delete-file', async (_event, file) => {
  await fs.unlink(safePath(file))
  return true
})

function detectCommand(command) {
  return new Promise((resolve) => execFile(command, ['--version'], { timeout: 3000 }, (error) => resolve(!error)))
}

ipcMain.handle('run:detect', async () => ({
  python: await detectCommand(process.platform === 'win32' ? 'py' : 'python3'),
  node: await detectCommand('node'),
  cpp: await detectCommand(process.platform === 'win32' ? 'g++' : 'g++'),
  java: await detectCommand('java'),
}))

ipcMain.handle('run:code', async (_event, payload) => {
  const { language, code, input = '', timeout = 10000 } = payload || {}
  if (!['cpp','python','javascript','java'].includes(language)) throw new Error('Unsupported language')
  if (typeof code !== 'string') throw new Error('Invalid source')
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'cophant-'))
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
  let command
  let args
  let file
  if (language === 'cpp') {
    file = path.join(temp, 'main.cpp')
    const exe = path.join(temp, process.platform === 'win32' ? 'main.exe' : 'main')
    await fs.writeFile(file, code)
    await new Promise((resolve, reject) => {
      const compiler = spawn(process.platform === 'win32' ? 'g++' : 'g++', [file, '-std=c++17', '-O2', '-o', exe], { env: { ...process.env, Path: process.env.Path } })
      let err = ''
      compiler.stderr.on('data', (chunk) => { err += chunk })
      compiler.on('close', (status) => status === 0 ? resolve() : reject(new Error(err || 'Compilation failed')))
    })
    command = exe
    args = []
  } else if (language === 'python') {
    file = path.join(temp, 'main.py')
    await fs.writeFile(file, code)
    command = process.platform === 'win32' ? 'py' : 'python3'
    args = [file]
  } else if (language === 'javascript') {
    file = path.join(temp, 'main.js')
    await fs.writeFile(file, code)
    command = 'node'
    args = [file]
  } else {
    file = path.join(temp, 'Main.java')
    await fs.writeFile(file, code)
    await new Promise((resolve, reject) => {
      const compiler = spawn('javac', [file])
      let err = ''
      compiler.stderr.on('data', (chunk) => { err += chunk })
      compiler.on('close', (status) => status === 0 ? resolve() : reject(new Error(err || 'Compilation failed')))
    })
    command = 'java'
    args = ['-cp', temp, 'Main']
  }
  const started = Date.now()
  return new Promise((resolve) => {
    let stdout = ''
    let stderr = ''
    const child = spawn(command, args, { cwd: temp, env: { PATH: process.env.PATH, LANG: 'C.UTF-8' }, timeout: Number(timeout) })
    running.set(id, child)
    child.stdin.end(input)
    child.stdout.on('data', (chunk) => { stdout += chunk })
    child.stderr.on('data', (chunk) => { stderr += chunk })
    child.on('close', (status, signal) => {
      running.delete(id)
      resolve({ id, stdout, stderr, exitCode: status, signal, duration: Date.now() - started })
    })
    child.on('error', (error) => {
      running.delete(id)
      resolve({ id, stdout, stderr: error.message, exitCode: 1, signal: null, duration: Date.now() - started })
    })
  })
})

ipcMain.handle('run:stop', async (_event, id) => {
  const child = running.get(id)
  if (!child) return false
  child.kill()
  return true
})

ipcMain.handle('ai:chat', async (_event, payload) => {
  const { endpoint, apiKey, model, messages } = payload || {}
  if (!endpoint || !apiKey) throw new Error('AI provider is not configured')
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
    body: JSON.stringify({ model: model || 'gpt-4o-mini', messages }),
  })
  if (!response.ok) throw new Error(`AI request failed (${response.status})`)
  const data = await response.json()
  return data.choices?.[0]?.message?.content || data.message?.content || ''
})
