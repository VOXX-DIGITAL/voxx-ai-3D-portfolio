(()=>{
 if(window.__voxNexusChatInitialized)return;
 window.__voxNexusChatInitialized=true;

 // Reuse the homepage's assistant UI on any page that does not already include it.
 if(!document.getElementById('vox-ai-launch')){
  const shell=document.createElement('div');
  shell.innerHTML=`
   <button id="vox-ai-launch" type="button" aria-label="Open VOX NEXUS AI assistant" aria-controls="vox-ai-panel" aria-expanded="false"><span class="vxai-lmark"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="vxLogoGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff6af5"/><stop offset=".45" stop-color="#7a1dff"/><stop offset="1" stop-color="#1fe0ff"/></linearGradient><linearGradient id="vxLogoStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0b4ff"/><stop offset="1" stop-color="#8a4dff"/></linearGradient></defs><rect x="2" y="2" width="96" height="96" rx="24" fill="#0b0716"/><circle cx="50" cy="50" r="42" fill="none" stroke="url(#vxLogoGrad)" stroke-width="2.4"/><path fill="url(#vxLogoGrad)" d="M80 43 69 43 67 44 66 45 57 57 57 58 63 69Z M30 28 28 29 27 31 20 41 20 43 20 45 21 46 22 47 24 49 27 50 44 57 49 59 51 61 52 62 53 63 53 64 53 65 52 66 51 66 43 66 42 65 41 64 36 59 24 59 36 72 38 74 39 75 42 75 62 75 63 74 64 74 68 68 68 67 63 57 61 54 59 52 57 50 54 49 38 42 36 41 35 40 35 39 36 38 37 38 53 38 54 37 55 37 56 36 62 28 34 28 32 28Z"/><path fill="url(#vxLogoStar)" d="M70 17Q71 25 79 26Q71 27 70 35Q69 27 61 26Q69 25 70 17Z"/></svg><i></i></span><span class="vxai-llabel">Ask VOX NEXUS AI</span></button>
   <section id="vox-ai-panel" role="dialog" aria-modal="false" aria-label="VOX NEXUS AI assistant" aria-hidden="true">
    <button id="vox-ai-resize" type="button" aria-label="Resize VOX NEXUS AI chat window" title="Drag to resize"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M7 13 13 7M11 13 13 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
    <div class="vxai-head"><span class="vxai-av"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="vxLogoGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff6af5"/><stop offset=".45" stop-color="#7a1dff"/><stop offset="1" stop-color="#1fe0ff"/></linearGradient><linearGradient id="vxLogoStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0b4ff"/><stop offset="1" stop-color="#8a4dff"/></linearGradient></defs><rect x="2" y="2" width="96" height="96" rx="24" fill="#0b0716"/><circle cx="50" cy="50" r="42" fill="none" stroke="url(#vxLogoGrad)" stroke-width="2.4"/><path fill="url(#vxLogoGrad)" d="M80 43 69 43 67 44 66 45 57 57 57 58 63 69Z M30 28 28 29 27 31 20 41 20 43 20 45 21 46 22 47 24 49 27 50 44 57 49 59 51 61 52 62 53 63 53 64 53 65 52 66 51 66 43 66 42 65 41 64 36 59 24 59 36 72 38 74 39 75 42 75 62 75 63 74 64 74 68 68 68 67 63 57 61 54 59 52 57 50 54 49 38 42 36 41 35 40 35 39 36 38 37 38 53 38 54 37 55 37 56 36 62 28 34 28 32 28Z"/><path fill="url(#vxLogoStar)" d="M70 17Q71 25 79 26Q71 27 70 35Q69 27 61 26Q69 25 70 17Z"/></svg></span><div class="vxai-title"><strong>VOX NEXUS AI<em class="vxai-on"><i></i>Online</em></strong><span>Developed by Sisirey VOX</span></div><button id="vox-ai-reset" type="button" aria-label="Start a new chat" title="New chat">↻</button><button id="vox-ai-close" type="button" aria-label="Close chat">×</button></div>
    <div id="vox-ai-messages" role="log" aria-live="polite" aria-relevant="additions" tabindex="0"></div>
    <div id="vox-ai-suggestions"><button type="button" data-prompt="What services does Sisirey offer?">Services</button><button type="button" data-prompt="Help me plan a website project.">Plan a project</button><button type="button" data-prompt="How does pricing and quoting work?">Pricing</button><button type="button" data-prompt="How can I contact Sisirey?">Contact</button></div>
    <form class="vxai-compose" id="vox-ai-form" autocomplete="off"><div class="vxai-inputrow"><textarea id="vox-ai-input" rows="1" maxlength="1600" placeholder="Ask about a project…" aria-label="Your message" enterkeyhint="send"></textarea><button id="vox-ai-send" type="submit" aria-label="Send message"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></div><div class="vxai-foot"><span>AI can make mistakes.</span><span class="vxai-contact"><a href="mailto:sisirey12@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/></svg></a><a href="https://ig.me/m/sisirey.vox" target="_blank" rel="noopener noreferrer" aria-label="Instagram DM"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></a><a href="https://wa.me/918485800930" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/></svg></a><a href="https://t.me/yor_forg3r" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11.2l5.5 2L10.5 20l3-3.6 4.5 3.4z"/><path d="M8.5 13.2 21 4"/></svg></a></span></div></form>
   </section>`;
  while(shell.firstElementChild)document.body.appendChild(shell.firstElementChild);
 }
 const $=id=>document.getElementById(id);
 const launch=$('vox-ai-launch'),panel=$('vox-ai-panel'),closeBtn=$('vox-ai-close'),resetBtn=$('vox-ai-reset'),form=$('vox-ai-form'),input=$('vox-ai-input'),send=$('vox-ai-send'),list=$('vox-ai-messages'),chips=$('vox-ai-suggestions'),label=launch&&launch.querySelector('.vxai-llabel');
 if(!launch||!panel||!form||!input||!list)return;
 const region=(()=>{try{for(const l of (navigator.languages||[navigator.language])){const m=/^[a-z]{2,3}[-_]([A-Za-z]{2})\b/.exec(l||'');if(m)return m[1].toUpperCase()}}catch(_){}return ''})();
 const KEY='vxai-history',MAX=12,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const WELCOME=`Hey, I'm VOX NEXUS AI developed and engineered by Sisirey VOX. What are we creating today?`;
 let history=[],busy=false,typing=null,failed=null;

 /* ---- tiny, safe markdown (escape first, then format) ---- */
 const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const C={
  wa:{k:'wa',label:'WhatsApp',href:'https://wa.me/918485800930',title:'+91 84858 00930',icon:'wa'},
  tg:{k:'tg',label:'Telegram',href:'https://t.me/yor_forg3r',title:'@yor_forg3r',icon:'tg'},
  ig:{k:'ig',label:'Instagram',href:'https://ig.me/m/sisirey.vox',title:'@sisirey.vox',icon:'ig'},
  em:{k:'em',label:'Email',href:'mailto:sisirey12@gmail.com',title:'sisirey12@gmail.com',icon:'ml'}};
 const chip=c=>`<a class="vxai-cc vxai-cc-${c.k}" href="${c.href}"${c.k==='em'?'':' target="_blank" rel="noopener noreferrer"'} title="${c.title}"><span class="vxai-ci"><svg class="i" aria-hidden="true"><use href="#${c.icon}"/></svg></span>${c.label}</a>`;
 const contactOf=url=>{const u=url.toLowerCase();
  if(u.startsWith('mailto:'))return u.includes('sisirey12@gmail.com')?C.em:null;
  if(/wa\.me|whatsapp\.com/.test(u))return C.wa;if(/t\.me|telegram\.me/.test(u))return C.tg;if(/instagram\.com|ig\.me/.test(u))return C.ig;return null};
 const CONTACT_RE=/\b(contact|reach(?:ing)? (?:out|him|sisirey)|get in touch|hire|enquir|inquir|book|talk to|dm)\b/i;
 const contactRow=()=>{const d=document.createElement('div');d.className='vxai-ccrow';d.innerHTML=[C.wa,C.tg,C.ig,C.em].map(chip).join('');return d};

 /* Contact mentions become logo chips; everything else is escaped text. */
 const inline=t=>{t=String(t).replace(/\u0000/g,'');const S=[];const hold=h=>'\u0000'+(S.push(h)-1)+'\u0000';
  const link=(txt,url)=>{const c=contactOf(url);return hold(c?chip(c):`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>`)};
  t=t.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)/g,(m,x,u)=>link(x,u));
  t=t.replace(/(?<![\w@.\/-])(?:https?:\/\/)?(?:wa\.me|t\.me|telegram\.me|instagram\.com|ig\.me|api\.whatsapp\.com)\/[^\s<)]*|https?:\/\/[^\s<)]+/gi,m=>{const tail=(m.match(/[.,;:!?]+$/)||[''])[0],u=m.slice(0,m.length-tail.length);return link(u,/^https?:/i.test(u)?u:'https://'+u)+tail});
  t=t.replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,m=>m.toLowerCase()==='sisirey12@gmail.com'?hold(chip(C.em)):m);
  t=t.replace(/(^|[^\w.])@(sisirey\.vox|yor_forg3r)\b/gi,(m,p,h)=>p+hold(chip(h.toLowerCase()==='yor_forg3r'?C.tg:C.ig)));
  t=t.replace(/(?<!\d)(?:\+?91[\s-]*)?84858[\s-]*00930(?!\d)/g,()=>hold(chip(C.wa)));
  t=t.replace(/\b(?:e-?mail|insta(?:gram)?|whatsapp|telegram)\b\s*(?:[:\-–—]|on|at|via)?\s*(?=\u0000)/gi,'');
  t=esc(t).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
  return t.replace(/\u0000(\d+)\u0000/g,(m,i)=>S[+i])};

 const render=text=>{const out=[];let items=null;const flush=()=>{if(items){out.push('<ul>'+items.map(i=>'<li>'+i+'</li>').join('')+'</ul>');items=null}};
  String(text).split('\n').forEach(line=>{const m=line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
   if(m){(items=items||[]).push(inline(m[1]));return}flush();if(line.trim())out.push('<p>'+inline(line)+'</p>')});flush();return out.join('')};

 /* ---- state ---- */
 const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(history))}catch(_){}};
 const trim=()=>{history=history.slice(-MAX);while(history.length&&history[0].role!=='user')history.shift()};
 const load=()=>{try{const v=JSON.parse(sessionStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(m=>m&&(m.role==='user'||m.role==='assistant')&&typeof m.content==='string').slice(-MAX):[]}catch(_){return[]}};
 const toBottom=(smooth=false)=>requestAnimationFrame(()=>{if(smooth)list.scrollTo({top:list.scrollHeight,behavior:'smooth'});else list.scrollTop=list.scrollHeight});
 const resize=()=>{input.style.height='24px';input.style.height=Math.min(Math.max(input.scrollHeight,24),72)+'px'};

 // Android/iOS keyboards shrink the visual viewport without reliably updating 100vh.
 const syncVisualViewport=()=>{
  const vv=window.visualViewport;
  const h=vv&&vv.height?vv.height:window.innerHeight;
  document.documentElement.style.setProperty('--vxai-vh',Math.max(240,h)+'px');
  const keyboardLikely=!!(vv&&window.innerHeight-vv.height>140&&document.activeElement===input);
  document.body.classList.toggle('vxai-keyboard-open',keyboardLikely&&panel.classList.contains('vxai-open'));
  if(keyboardLikely)requestAnimationFrame(()=>{panel.style.height='';panel.style.top='';panel.style.bottom='';});
 };
 if(window.visualViewport){window.visualViewport.addEventListener('resize',syncVisualViewport);window.visualViewport.addEventListener('scroll',syncVisualViewport);}
 window.addEventListener('resize',syncVisualViewport);
 input.addEventListener('focus',()=>setTimeout(syncVisualViewport,80));
 input.addEventListener('blur',()=>{document.body.classList.remove('vxai-keyboard-open');syncVisualViewport();});

 /* ---- messages ---- */
 function addMsg(role,text,cls,row){
  const el=document.createElement('div');
  el.className='vxai-msg '+role+(cls?' '+cls:'');
  if(role==='bot'){
   el.innerHTML=render(text);
   if(row&&CONTACT_RE.test(text)&&el.querySelectorAll('.vxai-cc').length<2)el.appendChild(contactRow());
  }else el.textContent=text;
  list.appendChild(el);
  toBottom();
  return el;
 }

 function briefText(){
  const userTurns=history.filter(m=>m.role==='user').slice(-5).map(m=>m.content.trim()).filter(Boolean);
  const lines=userTurns.map(t=>'• '+t.replace(/\s+/g,' ').slice(0,280));
  return ('Hi Sisirey! I planned a project with VOX NEXUS AI. Here is my brief:\n\n'+lines.join('\n')+'\n\nPortfolio: https://sisireyvox.vercel.app/').slice(0,1800);
 }

 function hasProjectBrief(){
  const users=history.filter(m=>m.role==='user');
  if(!users.length)return false;
  const all=users.map(m=>m.content).join(' ');
  const intent=/\b(project|brief|website|web app|landing page|reel|video edit|editing|motion|design|automation|bot|backend|api|integration|build|develop|budget|deadline|timeline|portfolio)\b/i.test(all);
  const detail=users.length>=2||all.length>=120||/\b(budget|deadline|timeline|reference|features|pages|deliverables|style|goal)\b/i.test(all);
  return intent&&detail;
 }

 function addBriefActions(){
  if(!hasProjectBrief())return;
  const old=list.querySelector('.vxai-brief-actions');
  if(old)old.remove();
  const box=document.createElement('div');
  box.className='vxai-brief-actions';
  box.innerHTML='<strong>Ready to send your project brief?</strong><p>Choose a contact option. Your message is prepared for you; review it and press send yourself.</p><div class="vxai-brief-buttons"><button type="button" data-brief-channel="whatsapp">WhatsApp</button><button type="button" data-brief-channel="telegram">Telegram</button><button type="button" data-brief-channel="email">Email</button><button type="button" data-brief-channel="instagram">Instagram DM</button><button type="button" data-brief-channel="copy">Copy brief</button></div>';
  list.appendChild(box);
  toBottom();
 }

 function sendBrief(channel){
  const brief=briefText(),enc=encodeURIComponent(brief);
  let url='';
  if(channel==='whatsapp')url='https://wa.me/918485800930?text='+enc;
  else if(channel==='telegram')url='https://t.me/share/url?url='+encodeURIComponent('https://sisireyvox.vercel.app/')+'&text='+enc;
  else if(channel==='email')url='mailto:sisirey12@gmail.com?subject='+encodeURIComponent('Project enquiry from VOX NEXUS AI')+'&body='+enc;
  else if(channel==='instagram'){
   try{navigator.clipboard&&navigator.clipboard.writeText(brief)}catch(_){}
   url='https://ig.me/m/sisirey.vox';
  }
  else if(channel==='copy'){
   if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(brief).then(()=>addMsg('bot','Brief copied. Paste it into your preferred contact app.')).catch(()=>addMsg('bot','Clipboard access was blocked. You can use the WhatsApp, Telegram or Email buttons instead.'));
   }else addMsg('bot','Clipboard is unavailable in this browser. Please choose WhatsApp, Telegram or Email instead.');
   return;
  }
  if(url){
   if(window.voxTrackContact)window.voxTrackContact(channel==='copy'?'copy':channel);
   window.open(url,'_blank','noopener,noreferrer');
  }
 }

 function addError(msg,retry){
  const el=document.createElement('div');
  el.className='vxai-msg bot vxai-error';
  el.innerHTML='<p>'+esc(msg)+'</p>'+(retry?'<button type="button" class="vxai-retry">Try again</button>':'');
  list.appendChild(el);
  toBottom();
 }

 function showTyping(){
  typing=document.createElement('div');
  typing.className='vxai-msg bot';
  typing.setAttribute('aria-label','VOX NEXUS AI is typing');
  typing.innerHTML='<span class="vxai-typing"><i></i><i></i><i></i></span>';
  list.appendChild(typing);
  toBottom();
 }

 function hideTyping(){if(typing){typing.remove();typing=null}}
 function setBusy(v){busy=v;send.disabled=v;input.readOnly=v}

 const friendly=e=>e&&e.name==='AbortError'?'The request took too long. Please try again.':e instanceof TypeError?'Could not connect. Check your connection and try again.':(e&&e.message)||'Something went wrong. Please try again.';

 async function request(){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),35000);
  try{
   const res=await fetch('/api/chat',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({messages:history,region,page:location.pathname}),
    signal:ctl.signal
   });
   let data={};
   try{data=await res.json()}catch(_){throw new Error('The server sent an unreadable response. Please try again.')}
   if(!res.ok)throw new Error(data.error||'The assistant is temporarily unavailable.');
   const reply=[data.reply,data.message,data.text].find(v=>typeof v==='string'&&v.trim());
   return(reply||'I could not generate a reply. Please try again.').trim();
  }catch(e){
   if(e&&e.name==='AbortError')throw new Error('That took too long. Please try again.');
   throw e;
  }finally{clearTimeout(timer)}
 }

 async function sendMessage(text,isRetry){
  text=(text||'').trim();
  if(!text||busy)return;
  if(!isRetry)addMsg('user',text);
  history.push({role:'user',content:text});
  trim();
  chips.hidden=true;
  input.value='';
  resize();
  setBusy(true);
  showTyping();

  try{
   const reply=await request();
   hideTyping();
   addMsg('bot',reply,'',true);
   history.push({role:'assistant',content:reply});
   trim();
   failed=null;
   save();
   addBriefActions();
  }catch(e){
   hideTyping();
   const last=history[history.length-1];
   if(last&&last.role==='user'&&last.content===text)history.pop();
   failed=text;
   save();
   addError(friendly(e),true);
  }finally{
   setBusy(false);
   if(fine)input.focus();
  }
 }

 function reset(){
  if(busy)return;
  history=[];
  failed=null;
  save();
  list.innerHTML='';
  addMsg('bot',WELCOME);
  chips.hidden=false;
  input.value='';
  resize();
  if(fine)input.focus();
 }

 /* ---- open / close ---- */
 function openChat(){
  panel.classList.add('vxai-open');
  syncVisualViewport();
  panel.setAttribute('aria-hidden','false');
  launch.setAttribute('aria-expanded','true');
  launch.setAttribute('aria-label','Close VOX NEXUS AI assistant');
  if(label)label.textContent='Close';
  toBottom(false);
  if(fine)setTimeout(()=>input.focus({preventScroll:true}),120);
 }

 function closeChat(refocus=true){
  panel.classList.remove('vxai-open');
  document.body.classList.remove('vxai-keyboard-open');
  panel.setAttribute('aria-hidden','true');
  launch.setAttribute('aria-expanded','false');
  launch.setAttribute('aria-label','Open VOX NEXUS AI assistant');
  if(label)label.textContent='Ask VOX NEXUS AI';
  if(refocus)launch.focus({preventScroll:true});
 }

 launch.addEventListener('click',()=>panel.classList.contains('vxai-open')?closeChat(false):openChat());
 if(closeBtn)closeBtn.addEventListener('click',()=>closeChat());

 // Drag the top-left grip to resize.
 const resizeGrip=$('vox-ai-resize');
 if(resizeGrip){
  const mobile=()=>matchMedia('(max-width:520px)').matches;
  let drag=null;
  resizeGrip.addEventListener('pointerdown',e=>{
   if(!panel.classList.contains('vxai-open'))return;
   e.preventDefault();
   e.stopPropagation();
   const r=panel.getBoundingClientRect();
   drag={x:e.clientX,y:e.clientY,w:r.width,h:r.height};
   panel.classList.add('vxai-resizing');
   resizeGrip.setPointerCapture?.(e.pointerId);
  });
  resizeGrip.addEventListener('pointermove',e=>{
   if(!drag)return;
   const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
   const maxW=Math.max(300,innerWidth-16),maxH=Math.max(360,innerHeight-24);
   const w=Math.max(300,Math.min(maxW,drag.w+dx));
   const h=Math.max(360,Math.min(maxH,drag.h+dy));
   if(mobile()){
    panel.style.width='auto';
    panel.style.left='8px';
    panel.style.right='8px';
    panel.style.height=Math.min(h,innerHeight-96)+'px';
   }else{
    panel.style.width=w+'px';
    panel.style.height=h+'px';
    panel.style.left='auto';
    panel.style.right='max(16px, env(safe-area-inset-right))';
   }
  });
  const stopResize=()=>{drag=null;panel.classList.remove('vxai-resizing')};
  resizeGrip.addEventListener('pointerup',stopResize);
  resizeGrip.addEventListener('pointercancel',stopResize);
  resizeGrip.addEventListener('lostpointercapture',stopResize);
 }

 if(resetBtn)resetBtn.addEventListener('click',reset);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&panel.classList.contains('vxai-open')&&!document.querySelector('.ov.open'))closeChat();
 });
 form.addEventListener('submit',e=>{e.preventDefault();sendMessage(input.value)});
 input.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
   e.preventDefault();
   form.requestSubmit();
  }
 });
 input.addEventListener('input',resize);
 resize();
 syncVisualViewport();
 if(chips)chips.addEventListener('click',e=>{
  const b=e.target.closest('[data-prompt]');
  if(b)sendMessage(b.getAttribute('data-prompt'));
 });
 list.addEventListener('click',e=>{
  const b=e.target.closest('[data-brief-channel]');
  if(b){sendBrief(b.getAttribute('data-brief-channel'));return}
  if(e.target.closest('.vxai-retry')&&failed){
   e.target.closest('.vxai-msg').remove();
   sendMessage(failed,true);
  }
 });

 /* ---- init ---- */
 history=load();
 if(history.length){
  history.forEach(m=>addMsg(m.role==='user'?'user':'bot',m.content,'',true));
  if(chips)chips.hidden=true;
  addBriefActions();
 }else addMsg('bot',WELCOME);
 toBottom(false);
})();
