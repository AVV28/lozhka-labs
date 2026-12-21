/* Учебная веб-аналитика: включается только с согласия посетителя. */
(() => {
  const consentKey = 'lozhka-analytics-consent-v2';
  const gaId = 'G-SW9KM861LX';
  let started = false;
  const pageUrl = location.origin + location.pathname;
  const ref = document.referrer ? new URL(document.referrer).origin : '';
  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', gaId, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
    document.head.append(tag);
    gtag('event', 'page_view', {
      page_location: pageUrl, page_title: document.title, page_referrer: ref
    });
    if (location.pathname.endsWith('/contacts.html')) {
      gtag('event', 'contact_visit', {page_location: pageUrl});
    }
    // Яндекс Метрика: тот же добровольный выбор, без Вебвизора и записи форм.
    const ymId = 115248884;
    window.ym = window.ym || function(){ (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const ymTag = document.createElement('script');
    ymTag.async = true;
    ymTag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + ymId;
    document.head.append(ymTag);
    ym(ymId, 'init', {defer:true, webvisor:false, clickmap:false, trackLinks:false,
      accurateTrackBounce:true, ecommerce:false});
    ym(ymId, 'hit', pageUrl, {title:document.title, referer:ref});
    document.addEventListener('click', event => {
      if(event.target.closest('#theme')) gtag('event', 'theme_toggle');
      if(event.target.closest('#like')) gtag('event', 'like_click');
    });
  }
  const key = (() => {try {return localStorage.getItem(consentKey);} catch {return null;}})();
  if (key === 'yes') start();
  const bar = document.createElement('div');
  Object.assign(bar.style, {position:'fixed',bottom:'12px',left:'12px',right:'12px',margin:'auto',
    maxWidth:'680px',zIndex:'1000',background:'#ffffff',color:'#24332b',padding:'14px',
    border:'1px solid #d5dcd7',borderRadius:'14px',boxShadow:'0 4px 24px #0002',fontSize:'14px'});
  const text = document.createElement('p');
  text.textContent = 'Учебный сайт использует Google Analytics и Яндекс Метрику для подсчёта просмотров и обезличенных действий. Можно отказаться.';
  text.style.margin = '0 0 10px';
  const yes = document.createElement('button'), no = document.createElement('button');
  yes.textContent = 'Разрешить аналитику'; no.textContent = 'Отказаться';
  for (const b of [yes,no]) Object.assign(b.style,{padding:'9px 14px',border:'1px solid #c8d3ca',borderRadius:'8px',marginRight:'8px',cursor:'pointer',background:'#f4f7f5',color:'#24332b'});
  bar.append(text,yes,no);
  function choose(value) {
    try {localStorage.setItem(consentKey,value);} catch {}
    bar.remove();
    if(value==='yes') start();
    else if(started) location.reload();
  }
  yes.onclick = () => choose('yes'); no.onclick = () => choose('no');
  if (!key) document.body.append(bar);
  const settings = document.createElement('button');
  settings.textContent = 'Настройки аналитики';
  Object.assign(settings.style,{fontSize:'12px',background:'none',color:'inherit',border:'0',textDecoration:'underline',cursor:'pointer',padding:'8px'});
  settings.onclick = () => {if(!bar.isConnected) document.body.append(bar);};
  (document.querySelector('footer') || document.body).append(settings);
})();
