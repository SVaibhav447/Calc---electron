const { contextBridge } = require('electron')


// Expose minimal API if needed in future (keeps isolation).
contextBridge.exposeInMainWorld('electronAPI', {
// placeholder — currently no native APIs
})