'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('projectHubDesktop', Object.freeze({
  getProjectDirectory: () => ipcRenderer.invoke('projecthub:get-project-directory'),
  chooseProjectDirectory: () => ipcRenderer.invoke('projecthub:choose-project-directory'),
  listProjects: () => ipcRenderer.invoke('projecthub:list-projects'),
  readProject: (filename) => ipcRenderer.invoke('projecthub:read-project', filename),
  writeProject: (filename, jsonText) => ipcRenderer.invoke('projecthub:write-project', filename, jsonText),
  saveActiveProject: (filename, jsonText) => ipcRenderer.invoke('projecthub:save-active-project', filename, jsonText),
  deleteProject: (filename) => ipcRenderer.invoke('projecthub:delete-project', filename)
}));
