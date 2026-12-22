if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });

      /* اختياري: Periodic Background Sync */
      if ('periodicSync' in reg) {
        try {
          const status = await navigator.permissions.query({
            name: 'periodic-background-sync'
          });
          if (status.state === 'granted') {
            await reg.periodicSync.register('osama-refresh', {
              minInterval: 12 * 60 * 60 * 1000
            });
          }
        } catch (e) {
          /* المتصفح لا يدعمها أو الإذن غير متاح */
        }
      }
    } catch (err) {
      console.warn('Service Worker registration failed:', err);
    }
  });
}