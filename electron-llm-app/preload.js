const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api, {
  setApiKey: (key) => ipcRenderer.send('set-api-key', key),
  getModels: () => ipcRenderer.invoke('get-models'),
  chat: (model, message) => ipcRenderer.invoke('chat', model, message)
});