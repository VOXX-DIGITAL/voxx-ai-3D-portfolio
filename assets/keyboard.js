/* Interactive 3D keyboard: a lightweight Three.js scene with an accessible HTML fallback. */
const host = document.querySelector('.keyboard-stage');
const canvas = document.getElementById('keyboard3d');
const title = document.getElementById('key-title');
const description = document.getElementById('key-description');
const fallback = host?.querySelector('.keyboard-fallback');
const keyInfo = [
  ['HTML','Structure','Semantic pages and accessible content.'],['CSS','Style','Responsive layouts and visual systems.'],['JS','JavaScript','Interactive browser experiences.'],['API','APIs','Connect services through dependable interfaces.'],['AI','AI integration','Compatible models connected through server-side APIs.'],['Node','Node.js','Server-side JavaScript and APIs.'],
  ['GH','GitHub','Source control and public project work.'],['DB','Supabase','Database and authentication integration.'],['UI','Web UI','Interfaces designed around real workflows.'],['V','Vercel','Deployment for web projects.'],['↗','Automation','Practical flows that remove repeat work.'],['<>','Build','From brief to a working release.']
];
let keyMeshes = [];
function selectKey(i){
  const item=keyInfo[i]; if(!item)return;
  title.textContent=item[0]==='JS'?'JavaScript':item[0];
  description.textContent=item[2];
  keyMeshes.forEach((k,n)=>{if(k.userData.index===i){k.userData.down=true;k.userData.downAt=performance.now();}});
}
function makeFallback(){
  if(!fallback)return;
  fallback.hidden=false; canvas.hidden=true;
  const rack=fallback.querySelector('.fallback-keys');
  keyInfo.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.textContent=item[0];b.setAttribute('aria-label',`${item[1]}: ${item[2]}`);b.addEventListener('click',()=>selectKey(i));rack.append(b);});
  host.classList.add('keyboard-fallback-mode');
}
if(host && canvas){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  (async()=>{
    try{
      const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.js');
      if(!('WebGLRenderingContext' in window)) throw new Error('WebGL unavailable');
      const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
      renderer.setClearColor(0x000000,0);
      const scene=new THREE.Scene();
      const camera=new THREE.PerspectiveCamera(28,1,.1,100); camera.position.set(0,5.1,9.4); camera.lookAt(0,0,0);
      scene.add(new THREE.HemisphereLight(0xe8dcff,0x21192d,2.15));
      const keyLight=new THREE.DirectionalLight(0xffffff,3); keyLight.position.set(-3,7,5);scene.add(keyLight);
      const purple=new THREE.PointLight(0x9200ff,30,13);purple.position.set(2,2,1);scene.add(purple);
      const board=new THREE.Group(); scene.add(board);
      const base=new THREE.Mesh(new THREE.BoxGeometry(7.1,.42,3.45),new THREE.MeshStandardMaterial({color:0x201a29,metalness:.62,roughness:.34}));base.position.y=-.18;board.add(base);
      const rows=[['HTML','CSS','JS','API','AI','Node','GH','DB','UI','V','↗','<>'],['HTML','CSS','JS','API','AI','Node','GH','DB','UI','V','↗','<>'],['HTML','CSS','JS','API','AI','Node','GH','DB','UI','V','↗','<>'],['HTML','CSS','JS','API','AI','Node','GH','DB','UI','V','↗','<>']];
      const tech=['HTML','CSS','JS','API','AI','Node','GH','DB','UI','V','↗','<>'];
      const palette=[0xc0c0c0,0x9200ff,0x7042ad,0x45404f,0x312b3d,0x4b3d61];
      const geo=new THREE.BoxGeometry(.48,.28,.52);
      rows.forEach((row,r)=>row.forEach((label,c)=>{
        const i=c%keyInfo.length;
        const accent=(r===1&&c>=2&&c<=8)||(r===2&&c>=2&&c<=8);
        const mat=new THREE.MeshStandardMaterial({color:accent?palette[(c+r)%palette.length]:0x393342,metalness:.18,roughness:.42,emissive:accent?0x270842:0x08060a,emissiveIntensity:.35});
        const key=new THREE.Mesh(geo,mat);key.position.set((c-5.5)*.55,.18,(r-1.5)*.62);key.userData={index:i,label,home:key.position.clone(),phase:Math.random()*6};
        const badge=new THREE.Mesh(new THREE.BoxGeometry(.22,.012,.035),new THREE.MeshBasicMaterial({color:accent?0xf0e8ff:0xc0c0c0}));badge.position.set(0,.15,.12);key.add(badge);
        const labelCanvas=document.createElement('canvas');labelCanvas.width=128;labelCanvas.height=64;const labelCtx=labelCanvas.getContext('2d');labelCtx.font='700 25px Arial';labelCtx.textAlign='center';labelCtx.textBaseline='middle';labelCtx.fillStyle=accent?'#efe4ff':'#dad6df';labelCtx.fillText(label,64,30,118);const labelTexture=new THREE.CanvasTexture(labelCanvas);const labelPlane=new THREE.Mesh(new THREE.PlaneGeometry(.4,.2),new THREE.MeshBasicMaterial({map:labelTexture,transparent:true,depthWrite:false}));labelPlane.rotation.x=-Math.PI/2;labelPlane.position.set(0,.148,-.01);key.add(labelPlane);
        board.add(key);keyMeshes.push(key);
      }));
      const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
      canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(keyMeshes)[0];if(hit)selectKey(hit.object.userData.index);});
      const resize=()=>{const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();};
      new ResizeObserver(resize).observe(host);resize();
      let frame=0,active=true; const visibility=new IntersectionObserver(es=>{active=es.some(e=>e.isIntersecting);if(active&&!reduced)animate();},{threshold:.01});visibility.observe(host);
      const animate=()=>{if(!active||reduced)return;frame=requestAnimationFrame(animate);const t=performance.now()*.001;board.rotation.y=Math.sin(t*.22)*.1;board.rotation.x=-.13+Math.sin(t*.18)*.025;keyMeshes.forEach(k=>{const pressed=k.userData.down?1:0;k.position.y=k.userData.home.y-pressed*.11+(reduced?0:Math.sin(t*1.2+k.userData.phase)*.012);if(k.userData.down&&performance.now()-k.userData.downAt>170)k.userData.down=false;});renderer.render(scene,camera);};
      if(!reduced)animate();else{board.rotation.x=-.13;renderer.render(scene,camera);}
      addEventListener('keydown',e=>{if(e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable="true"]'))return;const idx=keyInfo.findIndex(x=>x[0].toLowerCase()===e.key.toLowerCase()||x[1].toLowerCase()===e.key.toLowerCase());if(idx>=0)selectKey(idx);});
      document.addEventListener('visibilitychange',()=>{if(document.hidden){active=false;cancelAnimationFrame(frame);}else{active=true;if(!reduced)animate();}});
    }catch(_){makeFallback();}
  })();
}
