const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('shellSettings', {
  getState: () => ipcRenderer.invoke('settings:get-state'),
  chooseFolder: () => ipcRenderer.invoke('settings:choose-folder'),
  openFolder: () => ipcRenderer.invoke('settings:open-folder'),
  setToggle: (key, value) => ipcRenderer.invoke('settings:set-toggle', key, value),
  onChanged: (callback) => ipcRenderer.on('settings:changed', (_e, state) => callback(state)),
});
