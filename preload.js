const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('nexora',{
 minimize:()=>ipcRenderer.send('window:minimize'),maximize:()=>ipcRenderer.send('window:maximize'),close:()=>ipcRenderer.send('window:close'),
 systemInfo:()=>ipcRenderer.invoke('system:info'),openText:()=>ipcRenderer.invoke('file:open'),saveText:data=>ipcRenderer.invoke('file:save',data),quit:()=>ipcRenderer.invoke('power:quit')
});
