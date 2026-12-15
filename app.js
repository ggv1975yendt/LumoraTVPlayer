/* Local illustrations only. No stream requests, cookies, analytics or user data. */
(() => {
 'use strict';
 const $ = id => document.getElementById(id);
 const c = JSON.parse($('demo-copy').textContent);
 document.documentElement.classList.add('js');
 const menu = document.querySelector('.menu-toggle');
 menu.hidden = false;
 const closeMenu = () => { menu.setAttribute('aria-expanded','false'); $('navigation').classList.remove('open'); };
 menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded',String(open)); $('navigation').classList.toggle('open',open); });
 document.querySelectorAll('#navigation a').forEach(a => a.addEventListener('click',closeMenu));
 document.addEventListener('keydown', e => { if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') { closeMenu(); menu.focus(); } });
 let mode = 'live', swapped = false;
 function renderMode() {
   const sport = mode === 'pip' && swapped;
   $('main-scene').src = sport ? 'stadium.svg' : 'nature.svg';
   $('pip-scene').src = sport ? 'nature.svg' : 'stadium.svg';
   $('scene-title').textContent = sport ? c.sport : c.nature;
   $('scene-channel').textContent = sport ? c.sportChannel : c.natureChannel;
   $('pip-channel').textContent = sport ? c.natureChannel : c.sportChannel;
   $('scene-kicker').textContent = mode === 'archive' ? c.archiveLabel : c.now;
   $('pip-window').hidden = $('swap').hidden = mode !== 'pip';
   $('time-start').textContent = mode === 'archive' ? '00:18:24' : '20:00';
   $('time-end').textContent = mode === 'archive' ? '00:52:00' : '21:00';
   document.querySelector('.tv').dataset.mode = mode;
   $('demo-explanation').textContent = c[{live:'demoLive',archive:'demoArchive',pip:'demoPip'}[mode]];
   document.querySelectorAll('button[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 }
 document.querySelectorAll('button[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;renderMode();}));
 document.querySelectorAll('[data-shortcut][href="#demo"]').forEach(link => {
   link.addEventListener('click', () => {
     mode = link.dataset.shortcut;
     renderMode();
   });
 });
 $('swap').addEventListener('click',()=>{swapped=!swapped;renderMode();});
 document.querySelectorAll('[data-time]').forEach(b=>b.addEventListener('click',()=>{
   const time=b.dataset.time;
   document.querySelectorAll('[data-time]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   $('programme-time').textContent={past:'19:00–20:00',current:'20:00–21:00',future:'21:00–22:00'}[time];
   $('programme-actions').replaceChildren(...c.actions[time].map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));
   $('action-note').textContent=c.actionNotes[time];
 }));
 const themes=[['11,20,26','#f2f5f5','#8be4ff'],['25,27,32','#f5f5f5','#d5dceb'],['7,30,48','#eaf8ff','#71e0ee'],['41,28,23','#fff4e6','#ffc58a'],['0,0,0','#ffffff','#ffe66d']];
 function setPreset(){const [panel,text,accent]=themes[Number($('theme-preset').value)];const s=$('theme-preview').style;s.setProperty('--panel',panel);s.setProperty('--text',text);s.setProperty('--accent',accent);$('accent').value=accent;}
 function setOpacity(){const value=$('opacity').value;$('theme-preview').style.setProperty('--opacity',value/100);$('opacity-value').value=value+'%';}
 $('theme-preset').addEventListener('change',setPreset);
 $('accent').addEventListener('input',e=>$('theme-preview').style.setProperty('--accent',e.target.value));
 $('opacity').addEventListener('input',setOpacity);
 $('reset-theme').addEventListener('click',()=>{$('theme-preset').value='0';$('opacity').value='85';setPreset();setOpacity();});
 $('copy-hash').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('checksum').textContent);$('copy-status').textContent=c.copied;}catch{$('copy-status').textContent=c.copyFailed;}});
})();
