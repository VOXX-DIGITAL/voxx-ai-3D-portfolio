/* Shared theme for all sub pages. Reads the same "th3" setting the main page saves, so the colour you pick on index.html follows you everywhere. */
(()=>{const H=document.documentElement,MQ=matchMedia('(prefers-color-scheme: dark)');
const mk=(h,d)=>d?{'--a':`hsl(${h} 85% 58%)`,'--a2':`hsl(${h} 90% 68%)`,'--a3':`hsl(${h} 80% 38%)`,'--sf':`hsl(${h} 28% 12%)`,'--bg':`hsl(${h} 35% 6%)`,'--fg':`hsl(${h} 30% 94%)`,'--ln':`hsl(${h} 22% 18%)`,'--ink':`hsl(${h} 32% 11%)`,'--btn':`hsl(${h} 30% 94%)`,'--btnfg':`hsl(${h} 35% 6%)`}:{'--a':`hsl(${h} 78% 46%)`,'--a2':`hsl(${h} 85% 60%)`,'--a3':`hsl(${h} 80% 32%)`,'--sf':`hsl(${h} 38% 94%)`,'--bg':`hsl(${h} 45% 98%)`,'--fg':`hsl(${h} 30% 9%)`,'--ln':`hsl(${h} 25% 88%)`,'--ink':`hsl(${h} 45% 8%)`,'--btn':`hsl(${h} 45% 8%)`,'--btnfg':'hsl(0 0% 100%)'};
const get=()=>{let s={f:0,h:24,d:0};try{Object.assign(s,JSON.parse(localStorage.getItem('th3')||'{}'))}catch(e){}return s};
const apply=()=>{const s=get(),dark=s.d===2?MQ.matches:s.d===1,m=mk(Number.isFinite(Number(s.h))?Number(s.h):24,dark);for(const k in m)H.style.setProperty(k,m[k]);H.dataset.mode=dark?'dark':'light';const t=document.querySelector('meta[name=theme-color]');t&&(t.content=m['--bg'])};
window.voxTheme={apply,cycle(){const s=get();s.d=((s.d||0)+1)%3;try{localStorage.setItem('th3',JSON.stringify(s))}catch(e){}apply()}};
apply();MQ.addEventListener('change',apply);addEventListener('storage',e=>e.key==='th3'&&apply());
document.addEventListener('click',e=>{if(e.target.closest('[data-theme-toggle]'))voxTheme.cycle()});
document.addEventListener('DOMContentLoaded',()=>{const y=document.getElementById('year');y&&(y.textContent=new Date().getFullYear())});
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
