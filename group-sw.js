self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', event => {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch {
      data = { body: event.data.text() };
    }
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title || '10435/03',
      {
        body: data.body || data.message ||
          'Новое объявление группы',
        icon: './apple-touch-icon.png',
        badge: './apple-touch-icon.png',
        data: {
          url: './group.html'
        }
      }
    )
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil(
    self.clients.openWindow(
      new URL('./group.html', self.location.href).href
    )
  );
});

const OFFLINE096 = '10435-student-offline-v096';
const PAGE096 = new URL('./group.html', self.location.href).href;
const LIB096 = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
const ICON096 = new URL('./apple-touch-icon.png', self.location.href).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const c = await caches.open(OFFLINE096);
    await Promise.allSettled(
      [PAGE096, LIB096, ICON096].map(async url => {
        const r = await fetch(url, {cache: 'reload'});
        if (r.ok || r.type === 'opaque') {
          await c.put(url, r);
        }
      })
    );
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (
        k.startsWith('10435-student-offline-') &&
        k !== OFFLINE096
      ) {
        await caches.delete(k);
      }
    }
  })());
});

self.addEventListener('fetch', event => {
  const r = event.request;
  const u = new URL(r.url);

  if (r.method !== 'GET') return;

  const page =
    r.mode === 'navigate' &&
    u.origin === self.location.origin &&
    u.pathname === new URL(PAGE096).pathname;

  const asset =
    r.url === LIB096 || r.url === ICON096;

  if (!page && !asset) return;

  event.respondWith((async () => {
    const c = await caches.open(OFFLINE096);
    const key = page ? PAGE096 : r.url;

    try {
      const res = await fetch(r);

      if (res.ok || res.type === 'opaque') {
        try {
          await c.put(key, res.clone());
        } catch {}
        return res;
      }

      const cached = await c.match(key);
      return cached || res;

    } catch (e) {
      const cached = await c.match(key);
      if (cached) return cached;
      throw e;
    }
  })());
});
