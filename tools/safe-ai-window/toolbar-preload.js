const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('shellToolbar', {
  getState: () => ipcRenderer.invoke('settings:get-state'),
  setToggle: (key, value) => ipcRenderer.invoke('settings:set-toggle', key, value),
  openFolder: () => ipcRenderer.invoke('settings:open-folder'),
  openSettings: () => ipcRenderer.invoke('toolbar:open-settings'),
  capture: () => ipcRenderer.invoke('toolbar:capture'),
  guardRule: () => ipcRenderer.invoke('toolbar:guard-rule'),
  onChanged: (callback) => ipcRenderer.on('settings:changed', (_e, state) => callback(state)),
});
