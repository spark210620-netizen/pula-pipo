/* Busca sempre a versão nova; sem internet, usa a cópia guardada */
const C='pula-pipo-v63',A=['./','index.html','estilo.css','dados.js','arte.js','corpo3d.js','som.js','cenario.js','mundos.js','eventos.js','musicas.js','palco3.js','show.js','jogo.js','corrida.js','mar3d.js','mar.js','jogos.js','jardim.js','solo.js','jogos2.js','jogos3.js','jogos4.js','jogos5.js','defesa.js','ponte.js','inicio.js','logo.png','fonte-lilita.woff2','fonte-nunito.woff2','icone-192.png','app.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pula-pipo')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET')return;
  const meu=new URL(e.request.url).origin==location.origin;
  /* as músicas não mudam: baixa uma vez e guarda à parte, mesmo quando o jogo atualiza */
  if(meu&&e.request.url.endsWith('.mp3'))return e.respondWith(caches.open('spark-musicas-1').then(async c=>{const g=await c.match(e.request);if(g)return g;const r=await fetch(e.request);if(r.status==200)e.waitUntil(c.put(e.request,r.clone()));return r}));
  e.respondWith(fetch(e.request,meu?{cache:'no-cache'}:undefined).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(async()=>(await caches.match(e.request))||(await caches.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'?caches.match('./'):Response.error())));
});
