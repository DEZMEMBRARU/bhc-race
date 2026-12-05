// Conținutul echipei se încarcă din rețea după autentificare.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  const url = new URL(event.request.url);
  if (url.href.split('?')[0] !== new URL('BHC_Race_HQ_2027.html', self.registration.scope).href) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="ro"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BHC · Offline</title><main style="font:18px system-ui;padding:8vw;background:#f6f7e8;color:#183921;min-height:80vh;border-top:5px solid #c5d837"><h1>Conexiune întreruptă</h1><p>Reconectează telefonul pentru a accesa datele echipei.</p><a style="color:#315a2b" href="./BHC_Race_HQ_2027.html">Reîncearcă</a></main></html>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  )));
});

self.addEventListener('push',event=>{
  let data={};
  try{data=event.data?.json()||{}}catch{}
  const messages={assigned:'Ai primit o sarcină în echipa BHC.',today:'Ai o sarcină programată sau cu termen astăzi.',test:'Notificările funcționează pe acest dispozitiv.'};
  event.waitUntil(self.registration.showNotification('Bârlad Hills Challenge',{
    body:messages[data.kind]||'Verifică sarcinile tale.',icon:'./bhc-192.png',tag:data.tag||'bhc'
  }));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const url=new URL('BHC_Race_HQ_2027.html',self.registration.scope);
  url.searchParams.set('notificare','sarcini');
  event.waitUntil(clients.openWindow(url.href));
});
