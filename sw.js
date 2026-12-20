/* সমীকরণ শপ — সার্ভিস ওয়ার্কার: শুধু shop.html ও আইকন নেয়; নেটওয়ার্ক আগে, না থাকলে সংরক্ষিত কপি */
var C = 'somi-shop-v2';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== C; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (!/(shop\.html|icon-\d+\.png|manifest\.webmanifest)$/.test(u.pathname)) return;
  e.respondWith(fetch(r).then(function (res) { var c = res.clone(); caches.open(C).then(function (ch) { ch.put(r, c); }); return res; }).catch(function () { return caches.match(r).then(function (m) { return m || Response.error(); }); }));
});
