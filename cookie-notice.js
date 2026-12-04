(function(){
  var noticeKey = 'site-cookie-notice-dismissed';
  if (localStorage.getItem(noticeKey) === '1') return;

  var style = document.createElement('style');
  style.textContent = `
    .site-cookie-notice{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;display:flex;align-items:center;justify-content:space-between;gap:18px;max-width:1100px;margin:0 auto;padding:15px 18px;background:rgba(20,20,20,.98);border:1px solid rgba(201,164,92,.5);color:#f4f0e8;font:13px/1.55 'DM Sans',Arial,sans-serif}
    .site-cookie-notice p{margin:0;flex:1}.site-cookie-notice a{color:#e4c982;text-decoration:underline;text-underline-offset:3px}.site-cookie-notice button{flex:none;border:1px solid #c9a45c;padding:10px 18px;background:#c9a45c;color:#17130d;font:600 12px 'DM Sans',Arial,sans-serif;cursor:pointer}
    @media(max-width:600px){.site-cookie-notice{left:10px;right:10px;bottom:10px;align-items:flex-start;gap:12px;padding:13px;font-size:12px}.site-cookie-notice button{padding:9px 13px}}
  `;
  document.head.appendChild(style);

  var box = document.createElement('aside');
  box.className = 'site-cookie-notice';
  box.setAttribute('role','note');
  box.setAttribute('aria-label','Уведомление об использовании cookies');
  box.innerHTML = '<p>Сайт использует техническое локальное хранилище браузера, чтобы запомнить закрытие этого уведомления. Формы заявок и счётчики аналитики не подключены. Данные, которые вы самостоятельно передаёте при обращении, обрабатываются по <a href="privacy.html">Политике конфиденциальности</a>. Если для конкретной обработки требуется согласие, оно запрашивается отдельно — <a href="consent.html">условия согласия</a>.</p><button type="button">Понятно</button>';
  document.body.appendChild(box);

  box.querySelector('button').addEventListener('click',function(){
    try { localStorage.setItem(noticeKey,'1'); } catch (e) {}
    box.remove();
  });
})();