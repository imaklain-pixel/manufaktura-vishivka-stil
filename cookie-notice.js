(function(){
  var consentKey = 'site-cookie-consent-v1';
  var savedConsent = null;
  try { savedConsent = localStorage.getItem(consentKey); } catch (e) {}

  // Идентификатор Яндекс.Метрики добавляется после подключения счётчика сайта.
  // Пока ID не задан, аналитический скрипт не загружается.
  var METRIKA_COUNTER_ID = null;

  function loadMetrika(){
    if (!METRIKA_COUNTER_ID || window.ym) return;
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments);};
      m[i].l=1*new Date();
      k=e.createElement(t);a=e.getElementsByTagName(t)[0];
      k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
    window.ym(METRIKA_COUNTER_ID,'init',{
      clickmap:true,
      trackLinks:true,
      accurateTrackBounce:true,
      webvisor:false
    });
  }

  if (savedConsent === 'accepted') loadMetrika();
  if (savedConsent === 'accepted' || savedConsent === 'rejected') return;

  var style = document.createElement('style');
  style.textContent = `
    .site-cookie-notice{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;display:flex;align-items:center;justify-content:space-between;gap:18px;max-width:1100px;margin:0 auto;padding:16px 18px;background:rgba(20,20,20,.98);border:1px solid rgba(201,164,92,.5);color:#f4f0e8;font:13px/1.55 'DM Sans',Arial,sans-serif;box-shadow:0 8px 35px rgba(0,0,0,.35)}
    .site-cookie-notice p{margin:0;flex:1}.site-cookie-notice a{color:#e4c982;text-decoration:underline;text-underline-offset:3px}
    .site-cookie-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .site-cookie-notice button{flex:none;border:1px solid #c9a45c;padding:10px 16px;background:transparent;color:#f4f0e8;font:600 12px 'DM Sans',Arial,sans-serif;cursor:pointer}
    .site-cookie-notice button.primary{background:#c9a45c;color:#17130d}
    @media(max-width:650px){.site-cookie-notice{left:10px;right:10px;bottom:10px;display:block;padding:13px;font-size:12px}.site-cookie-actions{margin-top:12px}.site-cookie-notice button{padding:9px 13px}}
  `;
  document.head.appendChild(style);

  var box = document.createElement('aside');
  box.className = 'site-cookie-notice';
  box.setAttribute('role','dialog');
  box.setAttribute('aria-label','Настройки файлов cookie');
  box.setAttribute('aria-live','polite');
  box.innerHTML = '<p>На сайте используются необходимые файлы cookie и локальное хранилище браузера. Яндекс.Метрика будет использоваться для анализа посещаемости только после вашего согласия и подключения счётчика. Подробнее — в <a href="cookie-policy.html">Политике использования файлов Cookie</a>.</p><div class="site-cookie-actions"><button type="button" class="primary" data-choice="accepted">Принять</button><button type="button" data-choice="rejected">Отклонить</button></div>';
  document.body.appendChild(box);

  box.querySelectorAll('button[data-choice]').forEach(function(button){
    button.addEventListener('click',function(){
      var choice = button.getAttribute('data-choice');
      try { localStorage.setItem(consentKey,choice); } catch (e) {}
      box.remove();
      if (choice === 'accepted') loadMetrika();
    });
  });

  document.addEventListener('click',function(event){
    var reset = event.target.closest('[data-cookie-reset]');
    if (!reset) return;
    event.preventDefault();
    try { localStorage.removeItem(consentKey); } catch (e) {}
    window.location.reload();
  });
})();