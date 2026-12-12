const { contextBridge, ipcRenderer } = require('electron');

// 擷取面板、選框遮罩與標註編輯器共用。只連到本程式自己的擷取功能。
contextBridge.exposeInMainWorld('shellCapture', {
  start: (options) => ipcRenderer.invoke('capture:start', options),
  regionSelected: (rect) => ipcRenderer.send('capture:region', rect),
  cancel: () => ipcRenderer.send('capture:cancel'),
  onCountdown: (callback) => ipcRenderer.on('capture:countdown', (_e, n) => callback(n)),
  getImage: () => ipcRenderer.invoke('capture:get-image'),
  copy: (dataUrl) => ipcRenderer.invoke('capture:copy', dataUrl),
  saveOnly: (dataUrl) => ipcRenderer.invoke('capture:save', dataUrl),
  closeEditor: () => ipcRenderer.send('capture:close-editor'),
});
