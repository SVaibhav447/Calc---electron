const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  console.log('createWindow() called');
  const win = new BrowserWindow({
    width: 360,
    height: 640,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('did-fail-load', { errorCode, errorDescription, validatedURL });
  });

  win.loadFile('index.html')
    .then(() => console.log('index.html loaded'))
    .catch(err => console.error('loadFile error:', err));

  // Open DevTools to see renderer console and errors
  win.webContents.openDevTools({ mode: 'undocked' });
  win.center();
}

app.on('ready', () => {
  console.log('app ready');
  createWindow();
});

app.on('window-all-closed', () => {
  console.log('window-all-closed');
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  console.log('activate');
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// Catch uncaught exceptions (main process)
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION in main process:', err);
});
