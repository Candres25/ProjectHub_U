const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('promptApi', {
  submit: (value) => ipcRenderer.send('dlg:prompt-result', value),
  cancel: () => ipcRenderer.send('dlg:prompt-result', null)
});
