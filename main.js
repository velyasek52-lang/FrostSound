const {app,BrowserWindow,ipcMain,shell,net,screen}=require('electron'),path=require('path');
const f=n=>path.join(__dirname,n),prefs={preload:f('preload.js')};let w,i;
ipcMain.handle('get',async(_,u)=>{const url=new URL(u);if(!['itunes.apple.com','api.audius.co','api.openverse.org'].includes(url.hostname))throw new Error('host');const r=await net.fetch(url.href);if(!r.ok)throw new Error(r.status);return r.json()});
ipcMain.on('state',(_,s)=>i.webContents.send('state',s));ipcMain.on('cmd',(_,c)=>w.webContents.send('cmd',c));ipcMain.on('island',(_,v)=>v?i.showInactive():i.hide());
app.whenReady().then(()=>{
 w=new BrowserWindow({width:1180,height:760,minWidth:720,minHeight:500,icon:f('icon.png'),backgroundColor:'#0a0a0a',titleBarStyle:'hidden',titleBarOverlay:{color:'#00000000',symbolColor:'#ffffff',height:38},webPreferences:prefs});
 const {x,y,width}=screen.getPrimaryDisplay().workArea;
 i=new BrowserWindow({width:440,height:96,x:x+Math.round((width-440)/2),y,frame:false,transparent:true,resizable:false,alwaysOnTop:true,skipTaskbar:true,show:false,webPreferences:prefs});
 i.loadFile('island.html');w.loadFile('index.html');
 w.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://'))shell.openExternal(url);return{action:'deny'}});
 w.on('closed',()=>app.quit())});
