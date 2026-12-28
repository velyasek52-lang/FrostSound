const {contextBridge,ipcRenderer:r}=require('electron');
contextBridge.exposeInMainWorld('api',{get:u=>r.invoke('get',u),send:(c,d)=>r.send(c,d),on:(c,f)=>r.on(c,(_,d)=>f(d))});
