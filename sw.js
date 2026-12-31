var V='ipl-v1.6.1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('ipl-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||r.mode!=='navigate')return;e.respondWith(fetch(r).then(function(res){if(res.ok){var c=res.clone();e.waitUntil(caches.open(V).then(function(a){return a.put(r,c)}))}return res}).catch(function(){return caches.match(r)}))});
