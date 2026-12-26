/* Mede visitas e cliques no WhatsApp nas páginas de exemplo (mesma conta do app.js, sem cookies). */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied' });
gtag('js', new Date()); gtag('config', 'G-FL1QEFR214', { allow_google_signals: false });
document.head.appendChild(Object.assign(document.createElement('script'), { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-FL1QEFR214' }));
document.addEventListener('click', function (e) {
  if (e.target.closest('a[href^="https://wa.me/"]')) gtag('event', 'whatsapp_click', { page: location.pathname + location.search });
});
