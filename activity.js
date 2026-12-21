(() => {
const root = document.documentElement;
const store = localStorage;
let clicks = +(sessionStorage.getItem('clicks') || 0), likes = +(store.getItem('likes') || 0);
const last = [];
const el = s => document.querySelector(s);
const render = () => { el('#click-count').textContent = clicks; el('#like-count').textContent = likes; };
const apply = mode => {root.classList.toggle('dark',mode==='dark');el('#theme').textContent = mode==='dark'?'☀ Светлая тема':'☾ Тёмная тема';el('#theme').setAttribute('aria-pressed',mode==='dark');store.setItem('theme',mode);};
apply(store.getItem('theme') || 'light');render();
el('#theme').addEventListener('click',() => apply(root.classList.contains('dark')?'light':'dark'));
el('#like').addEventListener('click',() => {likes++;store.setItem('likes',likes);render();});
document.addEventListener('click',e=>{if(!e.target.closest('button,a'))return;clicks++;sessionStorage.setItem('clicks',clicks);render();const t=Date.now();last.push(t);while(last.length && t-last[0]>5000)last.shift();el('#activity-message').textContent=last.length>=5?'Высокая активность: 5+ действий за 5 секунд.':'Активность в норме';});
let timer;el('#filter').addEventListener('input',e=>{clearTimeout(timer);timer=setTimeout(()=>{let q=e.target.value.toLowerCase();document.querySelectorAll('.cat-list li,.product').forEach(item=>{item.hidden=!item.textContent.toLowerCase().includes(q);});},200);});
})();