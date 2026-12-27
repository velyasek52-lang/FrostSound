const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('api',{get:u=>ipcRenderer.invoke('get',u)});
