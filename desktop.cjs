const {app,BrowserWindow,globalShortcut}=require('electron');
let instance,win,passThrough=false;
app.whenReady().then(async()=>{
 instance=await import('./src/server.mjs').then(m=>m.startServer());
 win=new BrowserWindow({width:420,height:700,minWidth:340,minHeight:360,alwaysOnTop:true,autoHideMenuBar:true,title:'Exile Guide · Ctrl+Alt+G ocultar · Ctrl+Alt+L liberar mouse',backgroundColor:'#101412',webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.webContents.on('will-navigate',(event,url)=>{if(new URL(url).origin!==new URL(instance.url).origin)event.preventDefault();});
 await win.loadURL(instance.url.replace('/#','/?compact=1#'));
 globalShortcut.register('Control+Alt+G',()=>win.isVisible()?win.hide():win.showInactive());
 globalShortcut.register('Control+Alt+L',()=>{passThrough=!passThrough;win.setIgnoreMouseEvents(passThrough,{forward:true});});
});
app.on('window-all-closed',()=>app.quit());
app.on('will-quit',()=>{globalShortcut.unregisterAll();instance?.server.close();});
