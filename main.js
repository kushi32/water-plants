const { app, BrowserWindow } = require('electron');

function createWindow() {
  app.setAppUserModelId(process.execPath);
  const win = new BrowserWindow({ width: 440, height: 650 });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());