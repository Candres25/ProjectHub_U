const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('nativeFS', {
  pickDir: () => ipcRenderer.invoke('fs:pickDir'),
  list:    (dir) => ipcRenderer.invoke('fs:list', dir),
  read:    (dir, name) => ipcRenderer.invoke('fs:read', dir, name),
  write:   (dir, name, text) => ipcRenderer.invoke('fs:write', dir, name, text),
  exists:  (dir, name) => ipcRenderer.invoke('fs:exists', dir, name),
  remove:  (dir, name) => ipcRenderer.invoke('fs:remove', dir, name)
});
