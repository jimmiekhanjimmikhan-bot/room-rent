(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const key='rrt_inspiration_collection_v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return[]}};
const write=a=>{try{localStorage.setItem(key,JSON.stringify(a))}catch(e){alert('Browser storage is unavailable. Please check your browser settings.')}};
const updateCount=()=>{const n=read().length;const el=$('#inspiration-count');if(el)el.textContent=n?n+' saved '+(n===1?'idea':'ideas')+' in this browser.':'No saved ideas yet.'};
$$('.style-tab').forEach(btn=>btn.addEventListener('click',()=>{$$('.style-tab').forEach(b=>{const active=b===btn;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))});$$('.inspiration-card').forEach(card=>card.hidden=btn.dataset.style!=='all'&&card.dataset.style!==btn.dataset.style)}));
function paint(){const saved=read();$$('.save-inspiration').forEach(btn=>{const active=saved.some(x=>x.title===btn.dataset.title);btn.setAttribute('aria-pressed',String(active));btn.textContent=active?'♥ Saved':'♡ Save idea'});updateCount()}
$$('.save-inspiration').forEach(btn=>btn.addEventListener('click',()=>{let a=read();if(a.some(x=>x.title===btn.dataset.title))a=a.filter(x=>x.title!==btn.dataset.title);else a.push({title:btn.dataset.title,savedAt:new Date().toISOString()});write(a);paint()}));
$('#view-inspiration')?.addEventListener('click',()=>{const a=read();alert(a.length?'Your saved inspiration:\n\n'+a.map(x=>'• '+x.title).join('\n'):'You have not saved any inspiration ideas yet.')});
paint();
})();