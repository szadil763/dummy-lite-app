// Service worker do Dummy Lite: guarda a página e o Blockly no aparelho, para o app abrir offline depois da primeira vez.
// Mudou qualquer arquivo da lista? Aumente a VERSAO para os aparelhos baixarem a versão nova.
const VERSAO = 'dummy-lite-v18';
const ARQUIVOS = [
  './', './simulador.html', './professor.html', './missoes.json', './manifest.webmanifest',
  './vendor/blockly/blockly.min.js', './vendor/blockly/pt-br.js',
  './vendor/blockly/media/sprites.png', './vendor/blockly/media/sprites.svg', './vendor/blockly/media/dropdown-arrow.svg',
  './vendor/blockly/media/handopen.cur', './vendor/blockly/media/handclosed.cur', './vendor/blockly/media/handdelete.cur',
  './vendor/blockly/media/1x1.gif', './vendor/blockly/media/pilcrow.png', './vendor/blockly/media/quote0.png', './vendor/blockly/media/quote1.png',
  './icones/icone-192.png', './icones/icone-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Primeiro o que está guardado (rápido e offline); se não tiver, busca na internet e guarda.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(guardado => guardado || fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copia = r.clone(); caches.open(VERSAO).then(c => c.put(e.request, copia)); }
    return r;
  })));
});
