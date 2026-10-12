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
