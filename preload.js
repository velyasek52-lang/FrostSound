const {app,BrowserWindow,ipcMain,shell,net}=require('electron'),path=require('path');
ipcMain.handle('get',async(_,u)=>{const url=new URL(u);
 if(!['itunes.apple.com','api.audius.co'].includes(url.hostname))throw new Error('host');
 const r=await net.fetch(url.href);if(!r.ok)throw new Error(r.status);return r.json()});
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1100,height:740,minWidth:640,minHeight:480,backgroundColor:'#10122b',
  titleBarStyle:'hidden',titleBarOverlay:{color:'#00000000',symbolColor:'#ffffff',height:38},
  webPreferences:{preload:path.join(__dirname,'preload.js')}});
 w.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://'))shell.openExternal(url);return{action:'deny'}});
 w.loadFile('index.html')});
app.on('window-all-closed',()=>app.quit());
