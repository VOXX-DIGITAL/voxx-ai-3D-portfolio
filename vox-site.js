/* Shared theme for all sub pages. Reads the same "th3" setting the main page saves, so the colour you pick on index.html follows you everywhere. */
(()=>{const H=document.documentElement,MQ=matchMedia('(prefers-color-scheme: dark)');
const mk=(h,d)=>d?{'--a':`hsl(${h} 85% 58%)`,'--a2':`hsl(${h} 90% 68%)`,'--a3':`hsl(${h} 80% 38%)`,'--sf':`hsl(${h} 28% 12%)`,'--bg':`hsl(${h} 35% 6%)`,'--fg':`hsl(${h} 30% 94%)`,'--ln':`hsl(${h} 22% 18%)`,'--ink':`hsl(${h} 32% 11%)`,'--btn':`hsl(${h} 30% 94%)`,'--btnfg':`hsl(${h} 35% 6%)`}:{'--a':`hsl(${h} 78% 46%)`,'--a2':`hsl(${h} 85% 60%)`,'--a3':`hsl(${h} 80% 32%)`,'--sf':`hsl(${h} 38% 94%)`,'--bg':`hsl(${h} 45% 98%)`,'--fg':`hsl(${h} 30% 9%)`,'--ln':`hsl(${h} 25% 88%)`,'--ink':`hsl(${h} 45% 8%)`,'--btn':`hsl(${h} 45% 8%)`,'--btnfg':'hsl(0 0% 100%)'};
const get=()=>{let s={f:0,h:24,d:1};try{const saved=JSON.parse(localStorage.getItem('th3')||'{}');if(!localStorage.getItem('th3-dark-default-v1')){if(saved.d===0){saved.d=1;localStorage.setItem('th3',JSON.stringify(saved))}localStorage.setItem('th3-dark-default-v1','1')}Object.assign(s,saved)}catch(e){}return s};
const apply=()=>{const s=get(),dark=s.d===2?MQ.matches:s.d===1,m=mk(Number.isFinite(Number(s.h))?Number(s.h):24,dark);for(const k in m)H.style.setProperty(k,m[k]);H.dataset.mode=dark?'dark':'light';const t=document.querySelector('meta[name=theme-color]');t&&(t.content=m['--bg'])};
window.voxTheme={apply,cycle(){const s=get();s.d=((s.d||0)+1)%3;try{localStorage.setItem('th3',JSON.stringify(s))}catch(e){}apply()}};
apply();MQ.addEventListener('change',apply);addEventListener('storage',e=>e.key==='th3'&&apply());
document.addEventListener('DOMContentLoaded',()=>{const y=document.getElementById('year');y&&(y.textContent=new Date().getFullYear());
/* Add the same VOXX DIGITAL assistant shell on subpages. This is a placeholder UI until the chat engine is connected. */
if(!document.getElementById('vox-ai-launch')){const launch=document.createElement('button');launch.id='vox-ai-launch';launch.type='button';launch.setAttribute('aria-controls','vox-ai-panel');launch.setAttribute('aria-expanded','false');launch.innerHTML='<span class=\"vxai-orb\" aria-hidden=\"true\"><img class=\"vxai-brand-mark\" src=\"/images/voxx-digital-brand.webp\" alt=\"\"></span><span>VOXX DIGITAL Assistant</span>';
const panel=document.createElement('section');panel.id='vox-ai-panel';panel.setAttribute('aria-label','VOXX DIGITAL Assistant');panel.innerHTML='<div class=\"vxai-head\"><div><strong>VOXX DIGITAL Assistant</strong><small>VOXX DIGITAL · Assistant</small></div><button type=\"button\" class=\"vxai-close\" aria-label=\"Close assistant\">×</button></div><div class=\"vxai-body\"><div class=\"vxai-message\">Welcome to VOXX DIGITAL. How can we help bring your next digital project to life?</div><p class=\"vxai-note\">Ask about verified studio services and project enquiries.</p></div>';
const close=panel.querySelector('.vxai-close');const toggle=open=>{panel.classList.toggle('vxai-open',open);launch.setAttribute('aria-expanded',String(open));};launch.addEventListener('click',()=>toggle(!panel.classList.contains('vxai-open')));close.addEventListener('click',()=>toggle(false));document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});document.body.append(launch,panel);}
});
})();
/* Custom dropdowns: replaces the phone's native select popup with a themed one. The real <select> stays in the page, so forms and scripts keep working. */
(()=>{const D=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');
const enh=sel=>{if(sel.dataset.vs||sel.multiple||sel.size>1)return;sel.dataset.vs='1';
const w=document.createElement('div');w.className='vs';if(sel.style.width)w.style.width=sel.style.width;if(sel.style.flex)w.style.flex=sel.style.flex;
sel.parentNode.insertBefore(w,sel);w.appendChild(sel);sel.classList.add('vs-native');sel.tabIndex=-1;
const b=document.createElement('button'),l=document.createElement('ul');b.type='button';b.className='vs-btn';b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');l.className='vs-list';l.setAttribute('role','listbox');l.hidden=true;w.append(b,l);
let act=0;
const lab=()=>{const o=sel.options[sel.selectedIndex];b.textContent=o?o.text:'';b.classList.toggle('ph',!!o&&o.value==='');b.disabled=sel.disabled};
const mark=()=>[...l.children].forEach((li,i)=>{li.classList.toggle('on',i===act);i===act&&li.scrollIntoView({block:'nearest'})});
const close=()=>{l.hidden=true;b.setAttribute('aria-expanded','false')};
const open=()=>{if(b.disabled)return;l.innerHTML='';[...sel.options].forEach((o,i)=>{const li=document.createElement('li');li.setAttribute('role','option');li.textContent=o.text;li.setAttribute('aria-selected',i===sel.selectedIndex);if(o.disabled)li.style.opacity='.4';li.onclick=()=>pick(i);l.appendChild(li)});
act=Math.max(0,sel.selectedIndex);l.hidden=false;b.setAttribute('aria-expanded','true');const r=b.getBoundingClientRect();l.classList.toggle('up',innerHeight-r.bottom<260&&r.top>innerHeight-r.bottom);mark()};
const pick=i=>{if(sel.options[i]&&!sel.options[i].disabled){sel.selectedIndex=i;lab();sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}close();b.focus()};
b.onclick=()=>l.hidden?open():close();
b.onkeydown=e=>{const k=e.key;if(k==='Escape'&&!l.hidden){e.preventDefault();close();return}
if(['ArrowDown','ArrowUp','Enter',' '].includes(k)){e.preventDefault();if(l.hidden){open();return}if(k==='ArrowDown')act=Math.min(l.children.length-1,act+1);else if(k==='ArrowUp')act=Math.max(0,act-1);else pick(act);mark()}};
document.addEventListener('click',e=>{if(!w.contains(e.target))close()});
sel.addEventListener('change',lab);new MutationObserver(lab).observe(sel,{childList:true,subtree:true,attributes:true});
Object.defineProperty(sel,'value',{get(){return D.get.call(this)},set(v){D.set.call(this,v);lab()},configurable:true});
sel.form&&sel.form.addEventListener('reset',()=>setTimeout(lab));
sel.addEventListener('invalid',()=>b.focus());lab()};
const run=()=>document.querySelectorAll('select').forEach(enh);
document.addEventListener('DOMContentLoaded',()=>{run();new MutationObserver(run).observe(document.body,{childList:true,subtree:true})});
})();

/* Theme picker (same colour families and modes as index.html) + contact footer */
(()=>{const FAM=[["Ember",24],["Amber",42],["Lime",92],["Forest",148],["Teal",178],["Ocean",212],["Indigo",242],["Violet",268],["Pink",320],["Rose",350]];
const get=()=>{let s={f:0,h:24,d:1};try{const saved=JSON.parse(localStorage.getItem('th3')||'{}');if(!localStorage.getItem('th3-dark-default-v1')){if(saved.d===0){saved.d=1;localStorage.setItem('th3',JSON.stringify(saved))}localStorage.setItem('th3-dark-default-v1','1')}Object.assign(s,saved)}catch(e){}return s};
const save=s=>{try{localStorage.setItem('th3',JSON.stringify(s))}catch(e){}voxTheme.apply();sync()};
let P;const sync=()=>{if(!P)return;const s=get();P.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===s.f));P.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',+b.dataset.m===s.d));P.querySelector('#vx-hue').value=s.h};
const build=()=>{P=document.createElement('div');P.className='vx-tp';P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-label','Theme');
P.innerHTML='<b>Color family</b><div class="sw">'+FAM.map((f,i)=>`<button type="button" data-f="${i}"><i style="background:linear-gradient(135deg,hsl(${f[1]} 95% 68%),hsl(${f[1]} 85% 42%))"></i>${f[0]}</button>`).join('')+'</div><label><b>Fine-tune hue</b><input type="range" id="vx-hue" min="0" max="360" aria-label="Hue"></label><b>Mode</b><div class="md"><button type="button" data-m="0">Light</button><button type="button" data-m="1">Dark</button><button type="button" data-m="2">Auto</button></div>';
document.body.appendChild(P);
P.addEventListener('click',e=>{const f=e.target.closest('[data-f]'),m=e.target.closest('[data-m]'),s=get();if(f){s.f=+f.dataset.f;s.h=FAM[s.f][1]}else if(m)s.d=+m.dataset.m;else return;save(s)});
P.querySelector('#vx-hue').addEventListener('input',e=>{const s=get();s.h=+e.target.value;s.f=-1;save(s)});sync()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-theme-toggle]');
if(t){e.preventDefault();e.stopPropagation();if(!P)build();P.hidden=!P.hidden;return}
if(P&&!P.hidden&&!P.contains(e.target))P.hidden=true},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&P)P.hidden=true});
addEventListener('storage',e=>e.key==='th3'&&sync());
const IC={ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/>',ml:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/>',wa:'<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>',gh:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 5.77 5.07 5.07 0 0 0 19.91 2S18.73 1.65 16 3.48a13.38 13.38 0 0 0-7 0C6.27 1.65 5.09 2 5.09 2A5.07 5.07 0 0 0 5 5.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 19.13V22"/>',tg:'<path d="M21 4 3 11.2l5.5 2L10.5 20l3-3.6 4.5 3.4z"/><path d="M8.5 13.2 21 4"/>'};
const LK=[['GitHub','https://github.com/VOXX-DIGITAL','gh'],['Instagram','https://www.instagram.com/voxx_site','ig'],['Email','mailto:voxxdigital12@gmail.com','ml'],['WhatsApp','https://wa.me/918485800930','wa'],['Telegram','https://t.me/voxxsite','tg']];
document.addEventListener('DOMContentLoaded',()=>{let f=document.querySelector('footer');if(!f){f=document.createElement('footer');(document.querySelector('.shell,.wrap')||document.body).appendChild(f)}
f.className='vx-foot';
f.innerHTML='<div class="vf-top"><div><b>Let\'s talk</b><span>Websites, AI integration and automation. Reach out to the studio.</span></div><div class="vf-ic">'+LK.map(l=>`<a href="${l[1]}" aria-label="${l[0]}" title="${l[0]}"${l[1].startsWith('http')?' target="_blank" rel="noopener"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[l[2]]}</svg></a>`).join('')+'</div></div><div class="vf-bot"><span>© '+new Date().getFullYear()+' VOXX DIGITAL · Digital services</span><span><a href="/">Home</a> · <a href="/services.html">Services</a> · <a href="/custom-request.html">Custom quote</a> · <a href="/portal.html">Private client</a> · <a href="/admin.html">Admin</a></span></div>'});
})();
