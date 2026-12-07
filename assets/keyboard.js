/* VOXX 3D keyboard: one selectable key per studio capability, with pointer, keyboard and scroll input. */
const host=document.querySelector('.keyboard-stage');
const canvas=document.getElementById('keyboard3d');
const title=document.getElementById('key-title');
const description=document.getElementById('key-description');
const fallback=host?.querySelector('.keyboard-fallback');
const skills=[
 ['HTML','HTML & semantics','Accessible page structure and semantic HTML.','h'],['CSS','CSS & visual systems','Responsive layouts, motion and visual design systems.','c'],['JS','JavaScript','Interactive browser experiences built with plain JavaScript.','j'],['TS','TypeScript','Typed application code for larger frontends and APIs.','t'],
 ['RE','React','Component-based interfaces used across VOXX product demos.','r'],['TW','Tailwind CSS','Utility-first styling in selected application projects.','w'],['API','APIs & Node.js','Server-side routes and API integrations, including this site’s existing backend.','a'],['AI','AI integrations','AI features connected through protected server-side API routes.','i'],
 ['DB','Supabase','Database and authentication integrations in selected projects.','s'],['GH','GitHub','Versioned source and public project repositories.','g'],['V','Vercel','Hosting and deployment for live web projects.','v'],['UX','Product design','Interfaces shaped around the needs of each project.','d'],
 ['AUTO','Automation','Useful workflows that reduce repetitive work.','o'],['SHIP','Delivery','From brief and implementation to a deployed experience.','e'],['VT','Vite','Fast development and build tooling used by selected React projects.','b'],['DK','Docker','Container tooling listed by the VOX SMM campaign platform.','k'],['GR','Groq','The AI provider used by VOXX DIGITAL server-side chat integrations.','q'],['FM','Framer Motion','Animation tooling used in the Lovora experience.','m']
];
const keyMeshes=[];
const keyLogos=[null,null,"js.svg","ts.svg","react.svg","tailwind.svg","nodejs.svg",null,"supabase-mono.svg",null,"vercel-mono.svg",null,null,null,"vite-mono.svg","docker.svg",null,"motion.svg"];
let current=2,scene,camera,renderer,board,ray,pointer=new (window.THREE?.Vector2||class{})(),scrollProgress=0,pointerX=0,frame=0,active=false;
function selectKey(i){const item=skills[i];if(!item)return;current=i;title.textContent=item[1];description.textContent=item[2];keyMeshes.forEach(k=>{const chosen=k.userData.index===i;k.material.emissive.setHex(chosen?0x5924a0:(k.userData.accent?0x1d0d2b:0x08070a));k.material.emissiveIntensity=chosen?.95:(k.userData.accent?.3:.16);if(chosen){k.userData.down=true;k.userData.downAt=performance.now();}});}
function fallbackMode(){if(!fallback)return;fallback.hidden=false;canvas.hidden=true;const rack=fallback.querySelector('.fallback-keys');skills.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s[0];b.setAttribute('aria-label',`${s[1]}: ${s[2]}`);b.addEventListener('click',()=>selectKey(i));rack.append(b);});host.classList.add('keyboard-fallback-mode');}
function updateScroll(){if(!host)return;const p=Math.max(0,Math.min(1,(Math.max(0,-host.getBoundingClientRect().top+innerHeight*.28))/(innerHeight*.94)));scrollProgress=p;host.style.setProperty('--keyboard-scroll',p.toFixed(3));}
if(host&&canvas){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 addEventListener('scroll',updateScroll,{passive:true});updateScroll();
 (async()=>{try{
  const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.js');
  const {GLTFLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.185.1/examples/jsm/loaders/GLTFLoader.js');
  if(!window.WebGLRenderingContext)throw new Error('WebGL unavailable');
  pointer=new THREE.Vector2();renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setClearColor(0,0);
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(30,1,.1,100);camera.position.set(0,5.35,10);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xf4efff,0x201a2a,2));const keyLight=new THREE.DirectionalLight(0xffffff,3.2);keyLight.position.set(-4,8,5);scene.add(keyLight);const rim=new THREE.PointLight(0x9e4cff,42,15);rim.position.set(3,2,1);scene.add(rim);const fill=new THREE.PointLight(0x91d8ff,15,12);fill.position.set(-4,1,-3);scene.add(fill);
  const keyboardGLB=await new GLTFLoader().loadAsync('/assets/keyboard/keycaps.glb');const capSource=keyboardGLB.scene.getObjectByName('keycap');if(!capSource?.geometry)throw new Error('Reference keycap model unavailable');const logoLoader=new THREE.TextureLoader();
  board=new THREE.Group();scene.add(board);
  const baseMat=new THREE.MeshPhysicalMaterial({color:0x24202e,metalness:.62,roughness:.25,clearcoat:.72,clearcoatRoughness:.2});const base=new THREE.Mesh(new THREE.BoxGeometry(6.55,.38,3.28),baseMat);base.position.y=-.19;board.add(base);
  const trim=new THREE.Mesh(new THREE.BoxGeometry(6.6,.055,3.33),new THREE.MeshStandardMaterial({color:0x7755a0,metalness:.7,roughness:.22,emissive:0x211137}));trim.position.y=-.12;board.add(trim);
  const capGeo=capSource.geometry,keysPerRow=[6,6,6];
  keysPerRow.forEach((count,row)=>{for(let col=0;col<count;col++){
   const index=row*count+col,item=skills[index];if(!item)return;
   const highlight=index===current||[0,2,4,6,8,10,12].includes(index);
   const mat=new THREE.MeshPhysicalMaterial({color:highlight?0x413251:0x2b2732,metalness:.24,roughness:.28,clearcoat:.8,clearcoatRoughness:.2,emissive:highlight?0x1d0d2b:0x08070a,emissiveIntensity:.42});
   const key=new THREE.Mesh(capGeo,mat);key.scale.setScalar(.86);key.position.set((col-(count-1)/2)*.96,.543,(row-1)*.96);key.userData={index,home:key.position.clone(),phase:(row*count+col)*.41,down:false,accent:highlight};board.add(key);keyMeshes.push(key);
   if(keyLogos[index]){const map=logoLoader.load(`/assets/keyboard/logos/${keyLogos[index]}`);map.colorSpace=THREE.SRGBColorSpace;const face=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map,transparent:true,side:THREE.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false}));face.rotation.x=-Math.PI/2;face.position.set(0,.145,0);key.add(face)}else{const lc=document.createElement('canvas');lc.width=256;lc.height=128;const ctx=lc.getContext('2d');ctx.clearRect(0,0,256,128);ctx.font='700 44px system-ui,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=highlight?'#f1e9ff':'#d6d1db';ctx.shadowColor=highlight?'#a266ff':'transparent';ctx.shadowBlur=highlight?10:0;ctx.fillText(item[0],128,59,224);const map=new THREE.CanvasTexture(lc);map.colorSpace=THREE.SRGBColorSpace;const face=new THREE.Mesh(new THREE.PlaneGeometry(.35,.18),new THREE.MeshBasicMaterial({map,transparent:true,side:THREE.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false}));face.rotation.x=-Math.PI/2;face.position.set(0,.145,0);key.add(face)}
  }});
  ray=new THREE.Raycaster();const cast=e=>{const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(pointer,camera);return ray.intersectObjects(keyMeshes,false)[0]?.object;};
  canvas.addEventListener('pointermove',e=>{pointerX=(e.clientX/innerWidth-.5)*2;const hit=cast(e);canvas.style.cursor=hit?'pointer':'grab';if(hit)selectKey(hit.userData.index);});canvas.addEventListener('pointerleave',()=>{pointerX=0;canvas.style.cursor='grab';});canvas.addEventListener('pointerdown',e=>{const hit=cast(e);if(hit)selectKey(hit.userData.index);});
  const resize=()=>{const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(host);resize();
  const visibility=new IntersectionObserver(es=>{active=es.some(e=>e.isIntersecting);if(active&&!reduced)animate();else if(!active)cancelAnimationFrame(frame);},{threshold:.01});visibility.observe(host);
  selectKey(current);const render=()=>{const t=performance.now()*.001;board.rotation.y=.08+scrollProgress*.82+pointerX*.1+(reduced?0:Math.sin(t*.28)*.025);board.rotation.x=-.16+scrollProgress*.16;board.position.y=-scrollProgress*.16;board.scale.setScalar(1+scrollProgress*.035);keyMeshes.forEach(k=>{const pressed=k.userData.down?1:0;k.position.y=k.userData.home.y-pressed*.12+(reduced?0:Math.sin(t*1.25+k.userData.phase)*.009);if(pressed&&performance.now()-k.userData.downAt>190)k.userData.down=false;});renderer.render(scene,camera);};
  const animate=()=>{if(!active||reduced)return;frame=requestAnimationFrame(animate);render();};if(!reduced)animate();else render();
  addEventListener('keydown',e=>{if(e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable="true"]'))return;const i=skills.findIndex(s=>s[3]===e.key.toLowerCase());if(i>=0)selectKey(i);});document.addEventListener('visibilitychange',()=>{if(document.hidden){active=false;cancelAnimationFrame(frame);}else{active=true;if(!reduced)animate();}});
 }catch(_){fallbackMode();}})();
}
