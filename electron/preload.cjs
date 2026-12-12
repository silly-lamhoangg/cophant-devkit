const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('cophant', {
  openFolder: () => ipcRenderer.invoke('fs:open-folder'),
  openFile: () => ipcRenderer.invoke('fs:open-file'),
  saveFile: (payload) => ipcRenderer.invoke('fs:save-file', payload),
  listDirectory: (dir) => ipcRenderer.invoke('fs:list-directory', dir),
  readFile: (file) => ipcRenderer.invoke('fs:read-file', file),
  writeFile: (file, content) => ipcRenderer.invoke('fs:write-file', { file, content }),
  createFile: (dir, name) => ipcRenderer.invoke('fs:create-file', { dir, name }),
  deleteFile: (file) => ipcRenderer.invoke('fs:delete-file', file),
  runCode: (payload) => ipcRenderer.invoke('run:code', payload),
  stopCode: (id) => ipcRenderer.invoke('run:stop', id),
  aiChat: (payload) => ipcRenderer.invoke('ai:chat', payload),
  detectTools: () => ipcRenderer.invoke('run:detect'),
})
