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
