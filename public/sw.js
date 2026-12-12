/* Service worker: supaya game bisa dibuka offline dan lolos syarat PWABuilder.
   Kode (html/js/css): coba jaringan dulu, jatuh ke cache bila offline, jadi update selalu terambil.
   Gambar, font, dan lainnya: dari cache dulu, lalu diperbarui diam-diam di belakang.
   Naikkan VER tiap rilis supaya cache lama dibuang. */
const VER='lh-v2.7.6';
const CORE=['./','index.html','style.css','game.js','king.js','act.js','audio.js','cine.js','data.js','extra.js','faces.js','finale.js','fire.js','fx.js','gfx.js','items.js','rpg.js','limbs.js','lic.js','rig.js','scene.js','sprite.js','story2.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VER).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/.well-known/'))return;
  const code=r.mode==='navigate'||/\.(html|js|css|webmanifest)$/.test(u.pathname);
  if(code){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(VER).then(c=>c.put(r,k))}return res})
      .catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else{
    e.respondWith(caches.match(r).then(m=>{
      const net=fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(VER).then(c=>c.put(r,k))}return res}).catch(()=>m);
      return m||net;
    }));
  }
});
