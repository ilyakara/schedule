self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const target=new URL('./index.html',self.location.href).href;
self.addEventListener('push',e=>e.waitUntil((async()=>{let d={};try{d=e.data?.json()||{}}catch{};await self.registration.showNotification(typeof d.title==='string'?d.title:'10435 Admin',{body:typeof d.body==='string'?d.body:'Тестовое уведомление',icon:new URL('./apple-touch-icon.png',self.location.href).href,data:{url:target}})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=clients.find(c=>c.url.split(/[?#]/)[0]===target);return c?c.focus():self.clients.openWindow(target)})())});
