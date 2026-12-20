const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('nativeFS', {
  pickDir: () => ipcRenderer.invoke('fs:pickDir'),
  list:    (dir) => ipcRenderer.invoke('fs:list', dir),
  read:    (dir, name) => ipcRenderer.invoke('fs:read', dir, name),
  write:   (dir, name, text) => ipcRenderer.invoke('fs:write', dir, name, text),
  exists:  (dir, name) => ipcRenderer.invoke('fs:exists', dir, name),
  remove:  (dir, name) => ipcRenderer.invoke('fs:remove', dir, name)
});

// Electron no implementa window.prompt(); este puente abre un diálogo propio (síncrono, como prompt).
contextBridge.exposeInMainWorld('nativeDialog', {
  prompt: (message, def) => ipcRenderer.sendSync('dlg:prompt', String(message ?? ''), String(def ?? ''))
});
