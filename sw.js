const C='rechnungen-v3';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.origin===location.origin&&u.pathname.endsWith('/share-target')){
    e.respondWith((async()=>{
      try{const f=await e.request.formData();const files=f.getAll('files').filter(x=>x&&x.size);const c=await caches.open('share-inbox');
        let i=0;for(const file of files){await c.put(new URL('./inbox/'+Date.now()+'-'+(i++),self.registration.scope).href,new Response(file,{headers:{'Content-Type':file.type||'application/octet-stream','X-Name':encodeURIComponent(file.name||'beleg')}}))}}catch(x){}
      return Response.redirect(new URL('./#beleg',self.registration.scope).href,303);
    })());
    return;
  }
  if(e.request.method!=='GET')return;
  if(/googleapis\.com$|firebaseio\.com$|firebasedatabase\.app$/.test(u.hostname)&&!/fonts\.googleapis\.com$/.test(u.hostname))return;
  const cdn=/cdnjs\.cloudflare\.com$|fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(cdn){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})));return}
  if(u.origin===location.origin){e.respondWith(fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))}
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./#nachfragen';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){c.postMessage({hash:'nachfragen'});return c.focus()}return self.clients.openWindow(url)}));
});
