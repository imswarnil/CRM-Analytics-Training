---
---
// Pages: network first, saved copy when offline. Files in /assets: saved copy first.
const CACHE = 'training-{{ site.time | date: "%s" }}'
const SHELL = ['/', '/offline.html', '/assets/css/main.css?v={{ site.time | date: "%s" }}', '/assets/js/app.js?v={{ site.time | date: "%s" }}', '/assets/fonts/figtree.woff2', '/assets/img/icon.svg', '/assets/icons.svg?v={{ site.time | date: "%s" }}']

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
))

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  const save = res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request.mode === 'navigate' ? url.pathname : e.request, copy))) }
    return res
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(save).catch(async () => (await caches.match(url.pathname)) || caches.match('/offline.html')))
  } else if (url.pathname.startsWith('/assets/')) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(save)))
  }
})

// The page asks once per version: keep every page of the reader's language.
self.addEventListener('message', e => {
  if (e.data.type !== 'save') return
  e.waitUntil(caches.open(CACHE).then(async c => {
    const index = '/assets/search/' + e.data.lang + '.json'
    if (await c.match(index)) return
    const res = await fetch(index)
    if (!res.ok) return
    const urls = (await res.clone().json()).map(x => x.u).filter(u => u.startsWith('/'))
    await Promise.allSettled([e.data.home, ...urls].map(u => c.add(u)))
    await c.put(index, res)
  }))
})
