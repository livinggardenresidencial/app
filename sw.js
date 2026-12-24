/* Living Garden — service worker. Atualização automática e silenciosa:
   a cada versão nova, mude VERSAO; o aparelho troca sozinho no próximo abrir. */
const VERSAO='lg-proposta-v39';
const BASE=['./','index.html','dados.js','regimento.js','convencao.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;           /* fontes e banco: direto da rede */
  if(u.pathname.endsWith('/dados.js')||u.pathname.includes('/docs/')){   /* conteúdo editável: rede primeiro */
    e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(VERSAO).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));
    return;
  }
  if(r.mode==='navigate'){                          /* telas: rede primeiro, última tela salva sem internet */
    e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(VERSAO).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const c=res.clone();caches.open(VERSAO).then(x=>x.put(r,c));return res})));
});
