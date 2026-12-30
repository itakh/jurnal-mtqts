// Tampilan dibuka dari salinan di HP supaya seketika, lalu diperbarui di belakang layar. Data tidak disimpan di sini.
const V='f4ee566e',C='jurnal-'+V;
const FILES=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jurnal-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll()).then(l=>l.forEach(c=>c.postMessage({versi:V}))))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const nama=u.pathname.slice(new URL('./',location).pathname.length)||'./';
  const ambil=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,k)))}return r});
  if(!FILES.includes(nama)){e.respondWith(ambil().catch(()=>caches.match(e.request)));return}
  e.respondWith(caches.open(C).then(c=>c.match(u.origin+u.pathname)).then(r=>{const baru=ambil();if(!r)return baru;e.waitUntil(baru.catch(()=>{}));return r}));
});
