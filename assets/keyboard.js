/* VOXX 3D keyboard: scroll-led orientation with demand rendering for mobile performance. */
const host=document.querySelector('.keyboard-stage');
const canvas=document.getElementById('keyboard3d');
const title=document.getElementById('key-title');
const description=document.getElementById('key-description');
const fallback=host?.querySelector('.keyboard-fallback');
const skills=[
 ['HTML','HTML & semantics','Accessible page structure and semantic HTML.'],['CSS','CSS & visual systems','Responsive layouts, motion and visual design systems.'],['JS','JavaScript','Interactive browser experiences built with plain JavaScript.'],['TS','TypeScript','Typed application code for larger frontends and APIs.'],
 ['RE','React','Component-based interfaces used across VOXX product demos.'],['TW','Tailwind CSS','Utility-first styling in selected application projects.'],['API','APIs & Node.js','Server-side routes and API integrations, including this site’s existing backend.'],['AI','AI integrations','AI features connected through protected server-side API routes.'],
 ['DB','Supabase','Database and authentication integrations in selected projects.'],['GH','GitHub','Versioned source and public project repositories.'],['V','Vercel','Hosting and deployment for live web projects.'],['UX','Product design','Interfaces shaped around the needs of each project.'],
 ['AUTO','Automation','Useful workflows that reduce repetitive work.'],['SHIP','Delivery','From brief and implementation to a deployed experience.'],['VT','Vite','Fast development and build tooling used by selected React projects.'],['DK','Docker','Container tooling listed by the VOX SMM campaign platform.'],['GR','Groq','The AI provider used by VOXX DIGITAL server-side chat integrations.'],['FM','Framer Motion','Animation tooling used in the Lovora experience.'],
 ['DATA','Data & storage','Relational, cache, and hosted data services used in supported projects.'],['CLOUD','Cloud delivery','Deployment and hosting for the studio’s live web projects.']
];
const keyLogos=[null,null,'js.svg','ts.svg','react.svg','tailwind.svg','nodejs.svg',null,'supabase-mono.svg',null,'vercel-mono.svg',null,null,null,'vite-mono.svg','docker.svg',null,'motion.svg',null,null];
const palette=[0xf28c18,0x138dcc,0x7752dc,0x22232c,0x08a5bd,0x20a05a,0xe45d36,0x252630,0x3978cc,0x16a58e,0xf4c91d,0x20212a,0xe76439,0x272431,0x438ccf,0x1d9b58,0xf39422,0x272831,0x6e4bca,0x1c252c];
let scene,camera,renderer,board;
let visible=false,frame=0,resizeObserver=null,lastY=window.scrollY,lastAt=performance.now();
let yaw=0,yawTarget=0,lean=0,leanTarget=0,scrollProgress=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function fallbackMode(){
 if(!fallback)return;
 fallback.hidden=false;canvas.hidden=true;
 const rack=fallback.querySelector('.fallback-keys');
 skills.forEach(s=>{const key=document.createElement('span');key.className='fallback-key';key.textContent=s[0];key.setAttribute('aria-label',s[1]+': '+s[2]);rack.append(key);});
 host.classList.add('keyboard-fallback-mode');
}
function renderOnce(){
 if(!renderer||!visible||frame)return;
 frame=requestAnimationFrame(()=>{
  frame=0;
  if(!visible)return;
  yaw+=(yawTarget-yaw)*.28;
  lean+=(leanTarget-lean)*.28;
  board.rotation.set(-.16+scrollProgress*.13+lean, .38+yaw, -.08+lean*.24);
  renderer.render(scene,camera);
  if(Math.abs(yawTarget-yaw)>.001||Math.abs(leanTarget-lean)>.001)renderOnce();
 });
}
function updateScroll(){
 if(!host)return;
 const now=performance.now(),y=window.scrollY,dy=y-lastY,dt=Math.max(12,now-lastAt);
 if(Math.abs(dy)>.25){
  yawTarget+=dy*.00125;
  leanTarget=clamp((dy/dt)*.095,-.25,.25);
  clearTimeout(updateScroll.release);
  updateScroll.release=setTimeout(()=>{leanTarget=0;renderOnce();},180);
 }
 lastY=y;lastAt=now;
 const r=host.getBoundingClientRect();
 scrollProgress=clamp((innerHeight*.78-r.top)/(innerHeight+r.height*.75),0,1);
 host.style.setProperty('--keyboard-scroll',scrollProgress.toFixed(3));
 renderOnce();
}
addEventListener('scroll',updateScroll,{passive:true});
addEventListener('resize',updateScroll,{passive:true});
if(host&&canvas){
 (async()=>{try{
  const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.js');
  const {GLTFLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.185.1/examples/jsm/loaders/GLTFLoader.js');
  if(!window.WebGLRenderingContext)throw new Error('WebGL unavailable');
  const mobile=matchMedia('(max-width:760px)').matches;
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!mobile,powerPreference:'low-power',preserveDrawingBuffer:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1:1.25));renderer.setClearColor(0,0);
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(31,1,.1,100);camera.position.set(0,5.1,8.7);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xf4efff,0x201a2a,2));
  const keyLight=new THREE.DirectionalLight(0xffffff,mobile?2.4:3.1);keyLight.position.set(-4,8,5);scene.add(keyLight);
  if(!mobile){const rim=new THREE.PointLight(0x9e4cff,34,15);rim.position.set(3,2,1);scene.add(rim);const fill=new THREE.PointLight(0x91d8ff,12,12);fill.position.set(-4,1,-3);scene.add(fill);}
  const keyboardGLB=await new GLTFLoader().loadAsync('/assets/keyboard/keycaps.glb');
  const capSource=keyboardGLB.scene.getObjectByName('keycap');
  if(!capSource?.geometry)throw new Error('Reference keycap model unavailable');
  const logoLoader=new THREE.TextureLoader();board=new THREE.Group();scene.add(board);
  const baseMat=new THREE.MeshPhysicalMaterial({color:0x201e29,metalness:.56,roughness:.28,clearcoat:.68,clearcoatRoughness:.22});
  const base=new THREE.Mesh(new THREE.BoxGeometry(5.8,.38,3.9),baseMat);base.position.y=-.19;board.add(base);
  const trim=new THREE.Mesh(new THREE.BoxGeometry(5.86,.055,3.95),new THREE.MeshStandardMaterial({color:0x7755a0,metalness:.68,roughness:.24,emissive:0x211137}));trim.position.y=-.12;board.add(trim);
  const capGeo=capSource.geometry,columns=5,rows=4;
  skills.forEach((item,index)=>{
   const row=Math.floor(index/columns),col=index%columns;
   const mat=new THREE.MeshPhysicalMaterial({color:palette[index],metalness:.2,roughness:.3,clearcoat:.72,clearcoatRoughness:.2,emissive:palette[index],emissiveIntensity:.055});
   const key=new THREE.Mesh(capGeo,mat);key.scale.setScalar(.82);key.position.set((col-(columns-1)/2)*1.05,.543,(row-(rows-1)/2)*.91);board.add(key);
   if(keyLogos[index]){
    const map=logoLoader.load('/assets/keyboard/logos/'+keyLogos[index]);map.colorSpace=THREE.SRGBColorSpace;
    const face=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map,transparent:true,side:THREE.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false}));
    face.rotation.x=-Math.PI/2;face.position.set(0,.145,0);key.add(face);
   }else{
    const label=document.createElement('canvas');label.width=256;label.height=128;const ctx=label.getContext('2d');
    ctx.clearRect(0,0,256,128);ctx.font='700 40px system-ui,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f6f2fb';ctx.fillText(item[0],128,60,224);
    const map=new THREE.CanvasTexture(label);map.colorSpace=THREE.SRGBColorSpace;
    const face=new THREE.Mesh(new THREE.PlaneGeometry(.38,.2),new THREE.MeshBasicMaterial({map,transparent:true,side:THREE.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false}));
    face.rotation.x=-Math.PI/2;face.position.set(0,.145,0);key.add(face);
   }
  });
  resizeObserver=new ResizeObserver(()=>{
   const r=host.getBoundingClientRect();if(!r.width||!r.height)return;
   renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();renderOnce();
  });
  resizeObserver.observe(host);
  const visibility=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible)renderOnce();else if(frame){cancelAnimationFrame(frame);frame=0;}},{threshold:.01});
  visibility.observe(host);
  title.textContent='VOXX technology keyboard';description.textContent='Scroll to turn the 3D keyboard; reverse scrolling turns it back.';
  updateScroll();
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0;}else if(!document.hidden)renderOnce();});
 }catch(_){fallbackMode();}})();
}
