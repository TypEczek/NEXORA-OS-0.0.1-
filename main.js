const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const fs = require('fs'); const os = require('os'); const path = require('path');
let win;
function createWindow(){ win=new BrowserWindow({width:1440,height:900,minWidth:900,minHeight:600,frame:false,backgroundColor:'#071a36',autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}}); win.loadFile('index.html'); }
ipcMain.on('window:minimize',()=>win?.minimize());
ipcMain.on('window:maximize',()=>{if(win?.isMaximized())win.unmaximize();else win?.maximize();});
ipcMain.on('window:close',()=>win?.close());
ipcMain.handle('system:info',()=>({os:`${os.type()} ${os.release()}`,arch:os.arch(),cpu:os.cpus()[0]?.model||'Nieznany',cores:os.cpus().length,memory:Math.round(os.totalmem()/1024**3),user:os.userInfo().username,appVersion:app.getVersion()}));
ipcMain.handle('file:open',async()=>{const r=await dialog.showOpenDialog(win,{properties:['openFile'],filters:[{name:'Dokumenty tekstowe',extensions:['txt','md','json','js','html','css']} ]});if(r.canceled||!r.filePaths[0])return null;return {path:r.filePaths[0],text:fs.readFileSync(r.filePaths[0],'utf8')};});
ipcMain.handle('file:save',async(_,data)=>{const r=await dialog.showSaveDialog(win,{defaultPath:data.name||'Notatka.txt',filters:[{name:'Pliki tekstowe',extensions:['txt']}]});if(r.canceled||!r.filePath)return null;fs.writeFileSync(r.filePath,data.text,'utf8');return r.filePath;});
ipcMain.handle('power:quit',()=>app.quit());
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
