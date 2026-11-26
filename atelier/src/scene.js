/* Scene rebuilt on the original project's bundled Three.js / OrbitControls engine.
   Geometry, chip carriers, guarded transfers and skin stations are specific to this project. */
'use strict';
window.SkinScene = class {
 constructor(host,onSelect){
  this.host=host;this.onSelect=onSelect;this.devices=new Map();this.markers=[];this.pickMeshes=[];this.selected=null;this.transition=null;this.lastStep=-1;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T=THREE;this.scene=new T.Scene();this.scene.fog=new T.FogExp2('#07121d',.011);
  this.renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));this.renderer.outputEncoding=T.sRGBEncoding;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=.82;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;host.appendChild(this.renderer.domElement);
  this.renderer.domElement.setAttribute('aria-label','三大功能区与十台皮肤实验室工位，可拖动旋转、平移、缩放和点击检视');this.renderer.domElement.setAttribute('role','img');
  this.camera=new T.PerspectiveCamera(39,1,.1,140);this.controls=new T.OrbitControls(this.camera,this.renderer.domElement);this.controls.enableDamping=true;this.controls.dampingFactor=.09;this.controls.minDistance=4;this.controls.maxDistance=47;this.controls.maxPolarAngle=Math.PI*.47;this.controls.minPolarAngle=.16;
  this.controls.addEventListener('start',()=>{this.transition=null;this.onNavigate?.();});
  const mat=(c,metal=.05,rough=.4,opacity=1)=>new T.MeshStandardMaterial({color:c,metalness:metal,roughness:rough,transparent:opacity<1,opacity,depthWrite:opacity===1});
  this.M={shell:mat('#d9e6e5',.22,.29),steel:mat('#92aeb5',.75,.25),dark:mat('#16313d',.4,.45),black:mat('#07131d',.1,.46),glass:mat('#8abec9',.15,.1,.13),clear:mat('#b4ebe4',.02,.12,.36),mint:mat('#78ddcf',.3,.3),blue:mat('#77aee4',.3,.35),violet:mat('#b4a5e3',.2,.4),pink:mat('#c58d96',.02,.55),amber:mat('#f2b36e',.1,.4)};
  this.scene.add(new T.HemisphereLight('#d7edf5','#28414b',.8));const key=new T.DirectionalLight('#efffff',2.1);key.position.set(2,17,9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-15,right:15,top:12,bottom:-12,near:.1,far:50});key.shadow.bias=-.0008;this.scene.add(key);const fill=new T.DirectionalLight('#77b3c9',1);fill.position.set(-12,6,-8);this.scene.add(fill);
  const studio=new T.Scene();studio.background=new T.Color('#526773');for(const a of [[18,.1,12,0,8,0],[.1,7,12,-8,3,0],[12,6,.1,0,3,-8]])this.box(studio,...a,new T.MeshBasicMaterial({color:'#c3dbe0'}));const pmrem=new T.PMREMGenerator(this.renderer);this.scene.environment=pmrem.fromScene(studio,.04).texture;pmrem.dispose();
  this.buildRoom();SkinData.stations.forEach(d=>this.buildDevice(d));this.buildRobot();this.carrier=this.chip(this.scene,'A');this.carrier.visible=false;this.specimenPack=this.group(this.scene);this.box(this.specimenPack,1.02,.1,.7,0,.05,0,this.M.dark);for(let i=0;i<4;i++){this.cyl(this.specimenPack,.065,.2,-.3+i*.2,.2,0,this.M.clear);this.cyl(this.specimenPack,.07,.045,-.3+i*.2,.32,0,this.M.violet);}this.specimenPack.visible=false;this.raycaster=new T.Raycaster();this.pointer=new T.Vector2();
  let down=null;const canvas=this.renderer.domElement;canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,button:e.button};});canvas.addEventListener('pointerup',e=>{if(!down||down.button!==0||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)return;const r=canvas.getBoundingClientRect();this.pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);this.raycaster.setFromCamera(this.pointer,this.camera);const hit=this.raycaster.intersectObjects(this.pickMeshes,false)[0];if(hit)this.onSelect(hit.object.userData.station);});
  this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(host);this.home(true);this.resize();
 }
 group(p,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g;}
 box(p,w,h,d,x,y,z,m=this.M.shell){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=m.opacity===1;o.receiveShadow=true;p.add(o);return o;}
 rounded(p,w,h,d,x,y,z,m=this.M.shell,r=.055){const sh=new THREE.Shape(),a=-w/2,b=-h/2;sh.moveTo(a+r,b);sh.lineTo(a+w-r,b);sh.quadraticCurveTo(a+w,b,a+w,b+r);sh.lineTo(a+w,b+h-r);sh.quadraticCurveTo(a+w,b+h,a+w-r,b+h);sh.lineTo(a+r,b+h);sh.quadraticCurveTo(a,b+h,a,b+h-r);sh.lineTo(a,b+r);sh.quadraticCurveTo(a,b,a+r,b);const geom=new THREE.ExtrudeGeometry(sh,{depth:d-.02,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.015,bevelThickness:.01,curveSegments:4});geom.translate(0,0,-d/2+.01);const o=new THREE.Mesh(geom,m);o.position.set(x,y,z);o.castShadow=m.opacity===1;o.receiveShadow=true;p.add(o);return o;}
 cyl(p,r,h,x,y,z,m=this.M.steel,r2=r){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r2,h,24),m);o.position.set(x,y,z);o.castShadow=m.opacity===1;p.add(o);return o;}
 tube(p,points,m=this.M.mint,r=.025){const curve=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v)));const o=new THREE.Mesh(new THREE.TubeGeometry(curve,24,r,6,false),m);p.add(o);return o;}
 label(p,txt,w,h,x,y,z,color='#9fcdc9',bg='#102935'){const c=document.createElement('canvas');c.width=768;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,768,128);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='44px Segoe UI, Microsoft YaHei';ctx.fillText(txt,384,66,720);const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));o.position.set(x,y,z);p.add(o);return o;}
 buildRoom(){const M=this.M;this.box(this.scene,23,.26,12,0,-.2,0,M.dark);this.box(this.scene,22.8,.025,11.8,0,-.05,0,new THREE.MeshStandardMaterial({color:'#314e5c',metalness:.3,roughness:.4}));
  const zones=[[-6,0,7.6,10.4,M.mint],[4,-3.15,11.6,4.6,M.blue],[4,3.15,11.6,4.6,M.violet]];zones.forEach(([x,z,w,d,m])=>{this.box(this.scene,w,.012,.035,x,-.025,z-d/2,m);this.box(this.scene,w,.012,.035,x,-.025,z+d/2,m);this.box(this.scene,.035,.012,d,x-w/2,-.025,z,m);this.box(this.scene,.035,.012,d,x+w/2,-.025,z,m);});
  // Low cutaway service wall keeps the middle instruments visible and clickable.
  this.box(this.scene,23,1.1,.16,0,.5,-5.9,M.dark);for(let x=-10;x<=10;x+=4){this.box(this.scene,.07,4.7,.07,x,2.3,-5.7,M.steel);this.box(this.scene,2.4,.055,.1,x,4.6,-5.68,new THREE.MeshStandardMaterial({color:'#b4f7ee',emissive:'#78ddcf',emissiveIntensity:1.1}));}
  this.box(this.scene,21,.18,.32,0,4.82,-5.65,M.dark);for(let x=-9;x<10;x+=3)this.tube(this.scene,[[x,.25,-5.6],[x,.25,-4.9],[x,.6,-4.2]],M.black,.035);
  for(let z of [-.23,.23])this.box(this.scene,20,.12,.08,0,.15,z,M.steel);this.box(this.scene,20,.12,.32,0,.06,0,M.black);
  this.label(this.scene,'SKIN ATELIER',4.8,.42,-6.5,4.1,-5.63,'#86bdbd','#16313d');this.label(this.scene,'无损纵向观测 / paired molecular anchors',6,.3,4,4.1,-5.63,'#85a8b7','#16313d');
 }
 bench(g,w=2.7,d=2){const M=this.M;this.rounded(g,w,.12,d,0,1.13,0,M.steel);this.box(g,w-.12,.22,d-.15,0,.96,0,M.shell);for(const x of [-w*.43,w*.43])for(const z of [-d*.4,d*.4]){this.box(g,.08,.85,.08,x,.45,z,M.steel);this.cyl(g,.09,.08,x,.04,z,M.black);}this.box(g,w-.2,.06,.08,0,.3,-d*.4,M.steel);}
 chip(parent,cohort){const g=this.group(parent);const M=this.M,accent=cohort==='B'?M.violet:cohort==='V'?M.amber:M.mint;this.rounded(g,1.02,.09,.70,0,.045,0,M.dark,.04);this.box(g,.91,.045,.58,0,.11,0,M.clear);this.box(g,.68,.025,.39,0,.14,0,M.pink);this.box(g,.70,.018,.41,0,.17,0,M.clear);for(let i=0;i<4;i++){this.box(g,.64,.012,.015,0,.185,-.14+i*.09,accent);for(const x of [-.39,.39])this.cyl(g,.034,.055,x,.18,-.14+i*.09,accent);}this.box(g,.11,.006,.16,-.39,.139,.21,M.shell);for(let i=0;i<5;i++)this.box(g,.008,.007,.1,-.43+i*.019,.145,.21,M.black);g.userData.cohort=cohort;return g;}
 buildDevice(d){const M=this.M,g=this.group(this.scene,d.x,0,d.z);if(d.z>0&&d.kind!=='compute')g.rotation.y=Math.PI;const dev={...d,g,door:null,tray:null,tool:null,sample:null,extras:[]};this.devices.set(d.id,dev);this.bench(g,d.kind==='liquid'?3.1:2.7);
  const accent=[M.mint,M.blue,M.violet][d.zone];
  // Every instrument has a real entrance void, separate door and an articulated carrier drawer.
  if(d.kind!=='compute'){
   dev.tray=this.group(g,0,1.24,.62);this.box(dev.tray,1.25,.07,.91,0,0,0,M.dark);for(const x of [-.6,.6])this.box(dev.tray,.035,.08,.8,x,.06,0,M.steel);dev.sample=this.chip(dev.tray,d.zone===2?'B':'A');dev.sample.position.y=.05;
   this.box(g,.13,1.05,1.75,-1.28,1.72,0,M.shell);this.box(g,.13,1.05,1.75,1.28,1.72,0,M.shell);this.box(g,2.6,.1,1.75,0,2.23,0,M.shell);this.box(g,2.5,.82,.08,0,1.69,-.86,M.dark);
   dev.door=this.group(g,0,1.54,.94);this.box(dev.door,1.42,.58,.06,0,0,0,M.glass);this.box(dev.door,1.42,.04,.07,0,-.29,0,M.steel);
  }
  if(d.kind==='intake'){
   this.box(g,2.6,.12,1.9,0,2.55,0,M.shell);for(const x of [-1.24,1.24])this.box(g,.05,1.2,.05,x,1.9,.88,M.steel);this.box(g,2.46,1.23,.025,0,1.9,-.9,M.glass);dev.scanner=this.box(g,.8,.025,.4,0,2.25,.05,new THREE.MeshBasicMaterial({color:'#78ddcf',transparent:true,opacity:.3}));this.label(g,'Chip-ID / paired registry',1.8,.16,0,2.42,.96);this.box(g,.45,.42,.1,.86,1.75,.99,M.dark);for(let i=0;i<4;i++)this.box(g,.28,.015,.015,.86,1.87-i*.06,1.05,accent);
  }else if(d.kind==='perfusion'){
   this.box(g,2.6,1.35,1.75,0,3,0,M.shell);this.box(g,1.97,.85,.025,0,3.04,.9,M.dark);for(let i=0;i<4;i++){const x=-.72+i*.48;this.cyl(g,.14,.52,x,2.94,1.02,M.clear);this.cyl(g,.15,.045,x,3.22,1.02,M.dark);this.tube(g,[[x,2.7,1.02],[x,2.45,.6],[x*.3,1.58,.18]],accent,.022);}dev.tool=this.group(g,0,1.62,.3);this.box(dev.tool,.82,.08,.16,0,0,0,M.steel);for(let i=0;i<4;i++)this.cyl(dev.tool,.02,.2,-.27+i*.18,-.1,0,M.mint);this.label(g,'ALI • perfusion • microenvironment',2.3,.17,0,3.6,.9);
  }else if(d.kind==='liquid'){
   this.box(g,3.05,.09,2.1,0,3.04,0,M.shell);for(const x of [-1.46,1.46]){this.box(g,.075,1.8,.075,x,2.13,.9,M.steel);this.box(g,.018,1.75,2,x,2.1,0,M.glass);}this.box(g,2.85,.12,.17,0,2.82,-.3,M.steel);dev.tool=this.group(g,0,2.45,.15);this.rounded(dev.tool,.87,.3,.32,0,0,0,M.steel);for(let i=0;i<4;i++)this.cyl(dev.tool,.026,.28,-.27+i*.18,-.27,0,M.clear,.005);dev.tips=this.group(g,-.86,1.27,-.1);this.box(dev.tips,.48,.13,.55,0,0,0,M.dark);for(let x=0;x<4;x++)for(let z=0;z<5;z++)this.cyl(dev.tips,.019,.13,-.16+x*.1,.11,-.20+z*.1,M.clear,.007);this.box(g,.38,.17,.52,.93,1.29,-.12,M.black);this.box(g,.63,.09,.30,0,1.3,-.55,M.clear);this.label(g,'controlled perturbation / repair',2.3,.16,0,2.99,1.07);this.box(g,.45,.45,.45,-1,2.4,-.55,M.dark);
  }else if(d.kind==='sensor'){
   this.rounded(g,2.7,.46,1.8,0,2.5,0,M.dark);this.label(g,'TEER • MEA • O₂ / pH / ROS',2.3,.19,0,2.52,.92);dev.tool=this.group(g,0,1.95,.5);this.box(dev.tool,.94,.16,.45,0,0,0,M.steel);for(let x=-.35;x<.4;x+=.175)this.cyl(dev.tool,.015,.28,x,-.2,0,M.steel);for(let i=0;i<5;i++)this.tube(g,[[-.8+i*.16,2.27,-.3],[-.8+i*.16,2.1,.2],[-.4+i*.16,1.98,.5]],i%2?M.blue:M.mint,.018);
  }else if(d.kind==='optical'){
   this.rounded(g,2.75,1.17,1.95,0,2.87,-.1,M.shell,.12);this.box(g,2.47,.76,.04,0,2.9,.91,M.dark);this.label(g,'OCT / multiphoton',1.8,.18,0,3.12,.95);dev.tool=this.group(g,0,2.02,.38);this.cyl(dev.tool,.17,.4,0,0,0,M.black);this.cyl(dev.tool,.11,.12,0,-.24,0,M.steel);dev.beam=this.cyl(g,.008,.38,0,1.55,.38,new THREE.MeshBasicMaterial({color:'#77aee4',transparent:true,opacity:.5}));
  }else if(d.kind==='ultrasound'){
   this.rounded(g,2.6,.38,1.75,0,2.45,0,M.dark);this.box(g,.7,.48,.7,.8,2.88,-.3,M.shell);dev.tool=this.group(g,0,1.97,.4);this.cyl(dev.tool,.13,.4,0,0,0,M.steel);this.cyl(dev.tool,.18,.07,0,-.23,0,M.dark);this.tube(g,[[0,2.2,.4],[.55,2.65,.1],[.9,2.1,-.5]],M.black,.045);this.label(g,'high frequency / elastography',2.2,.18,0,2.47,.91);for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.12+i*.1,.008,6,36),M.blue);ring.rotation.x=Math.PI/2;ring.position.set(0,1.55-i*.07,.4);g.add(ring);dev.extras.push(ring);}
  }else if(d.kind==='omics'){
   this.box(g,2.7,.12,1.9,0,3,0,M.shell);this.box(g,2.5,.73,.028,0,2.63,.9,M.glass);this.box(g,.14,.77,1.8,-1.28,2.65,0,M.shell);this.box(g,.14,.77,1.8,1.28,2.65,0,M.shell);dev.tool=this.group(g,0,2.35,.25);this.box(dev.tool,.5,.3,.3,0,0,0,M.steel);this.cyl(dev.tool,.025,.3,0,-.3,0,M.clear,.007);this.box(g,.7,.12,.55,.7,1.29,-.3,M.violet);for(let i=0;i<4;i++){this.cyl(g,.055,.2,.47+i*.15,1.44,-.3,M.clear);this.cyl(g,.06,.04,.47+i*.15,1.56,-.3,M.violet);}this.label(g,'single-cell / spatial preparation',2.3,.17,0,2.9,.93);
  }else if(d.kind==='mass'){
   this.rounded(g,1.16,2.5,1.75,.74,2.48,0,M.shell,.09);this.box(g,1.02,.6,.03,.74,3.15,.9,M.dark);this.label(g,'mass spectrometry',.96,.12,.74,3.37,.93);for(let i=0;i<9;i++)this.box(g,.86,.016,.025,.74,2.91-i*.06,.91,M.dark);this.rounded(g,1.27,.8,1.1,-.63,2.66,0,M.shell);dev.tool=this.group(g,-.63,2.2,.2);this.cyl(dev.tool,.04,.27,0,0,0,M.steel);dev.vial=this.cyl(g,.065,.2,-.63,1.9,.2,M.clear);this.cyl(g,.07,.04,-.63,2.02,.2,M.violet);this.label(g,'layered sample preparation',1.22,.13,-.64,2.8,.58);
  }else if(d.kind==='compute'){
   this.rounded(g,2.55,1.35,.16,0,2.14,-.1,M.dark,.06);dev.screen=this.group(g,0,2.16,.001);this.label(dev.screen,'L1 → L2 → L3',2.25,.23,0,.4,0);this.label(dev.screen,'St+1 = F(St, At)',2.1,.25,0,.02,0,'#b8a8e4');this.label(dev.screen,'predict • lock • validate',2.1,.16,0,-.39,0,'#93afbe');this.box(g,.14,.6,.16,0,1.46,-.13,M.steel);this.box(g,.9,.04,.44,0,1.19,-.1,M.dark);this.box(g,1.3,.05,.37,0,1.24,.5,M.dark);for(let x of [-1.05,1.05]){this.box(g,.42,.7,.75,x,.64,-.1,M.black);for(let i=0;i<5;i++)this.box(g,.3,.025,.02,x,.43+i*.1,.29,accent);}
  }else if(d.kind==='hotel'){
   this.box(g,2.7,.1,1.9,0,3.43,0,M.shell);this.box(g,.14,1.25,1.85,-1.28,2.8,0,M.shell);this.box(g,.14,1.25,1.85,1.28,2.8,0,M.shell);this.box(g,2.45,1.25,.05,0,2.8,-.88,M.dark);for(let j=0;j<3;j++){this.box(g,2.35,.035,1.55,0,2.4+j*.3,0,M.steel);for(let i of [-.6,.6]){const c=this.chip(g,j===2?'B':'A');c.scale.setScalar(.7);c.position.set(i,2.42+j*.3,.1);}}this.label(g,'temperature-controlled carrier nests',2.3,.16,0,3.31,.96);
  }
  dev.led=this.box(g,1.5,.035,.025,0,d.kind==='compute'?2.9:d.height+.025,.94,new THREE.MeshStandardMaterial({color:'#294d64',emissive:'#22455b',emissiveIntensity:.8}));
  this.label(g,`${d.n} / ${d.short}`,2.2,.17,0,.91,1.04,'#b5cccc','#16313d');
  // Selection uses only actual opaque instrument surfaces, never benches, room walls or broad invisible boxes.
  g.traverse(o=>{if(o.isMesh&&o.position.y>=1.2&&o.material.opacity===1){o.userData.station=d.id;this.pickMeshes.push(o);}});
  const b=document.createElement('button');b.className='marker';b.dataset.station=d.id;b.dataset.zone=d.zone;b.textContent=d.n;b.setAttribute('aria-label',`${d.n} ${d.name}`);b.title=d.name;b.addEventListener('click',()=>this.onSelect(d.id));document.getElementById('markers').appendChild(b);this.markers.push({button:b,device:dev});
 }
 buildRobot(){const M=this.M;this.robot=this.group(this.scene);this.rounded(this.robot,1.2,.3,.8,0,.36,0,M.dark);this.cyl(this.robot,.14,2.1,0,1.5,0,M.steel);this.cyl(this.robot,.25,.18,0,2.62,0,M.shell);this.link1=this.box(this.scene,1,.12,.23,0,2.72,0,M.shell);this.link2=this.box(this.scene,1,.10,.2,0,2.72,0,M.steel);this.elbow=this.cyl(this.scene,.17,.18,0,2.72,0,M.dark);this.tool=this.group(this.scene);this.cyl(this.tool,.17,.11,0,0,0,M.steel);this.spindle=this.cyl(this.scene,.045,1,0,2,0,M.steel);this.jaws=[-1,1].map(s=>this.box(this.tool,.045,.16,.53,s*.58,-.13,0,M.dark));this.box(this.tool,.98,.06,.17,0,-.07,0,M.steel);this.setRobot(-8,new THREE.Vector3(-8,2.5,0),false);}
 setRobot(baseX,target,clamped){this.robot.position.x=baseX;const dx=target.x-baseX,dz=target.z,L1=1.65,L2=1.55,r=Math.min(3.18,Math.max(.06,Math.hypot(dx,dz))),ang=Math.atan2(dz,dx),a=ang-Math.acos(Math.max(-1,Math.min(1,(r*r+L1*L1-L2*L2)/(2*r*L1))));const elbow=new THREE.Vector3(baseX+Math.cos(a)*L1,2.72,Math.sin(a)*L1);const start=new THREE.Vector3(baseX,2.72,0),end=new THREE.Vector3(target.x,2.72,target.z);const fit=(o,p,q)=>{o.position.copy(p).lerp(q,.5);o.scale.x=p.distanceTo(q);o.rotation.y=-Math.atan2(q.z-p.z,q.x-p.x);};fit(this.link1,start,elbow);fit(this.link2,elbow,end);this.elbow.position.copy(elbow);this.tool.position.copy(target);const h=Math.max(.08,2.78-target.y);this.spindle.position.set(target.x,2.78-h/2,target.z);this.spindle.scale.y=h;this.jaws.forEach((j,i)=>j.position.x=(i?1:-1)*(clamped?.52:.63));}
 port(id,extend=1){const d=this.devices.get(id);return new THREE.Vector3(d.x,1.29,d.z+(d.z>0?-1:1)*(.62+extend*.72));}
 door(id,value){const d=this.devices.get(id);if(d.door)d.door.position.y=1.54+.67*value;}
 tray(id,value){const d=this.devices.get(id);if(d.tray)d.tray.position.z=.62+.72*value;}
 active(id,warning=false){const d=this.devices.get(id);d.led.material.color.set(warning?'#f2b36e':'#78ddcf');d.led.material.emissive.copy(d.led.material.color);d.led.material.emissiveIntensity=.8;}
 resetDevices(){for(const d of this.devices.values()){this.door(d.id,0);this.tray(d.id,0);if(d.sample)d.sample.visible=false;if(d.tool){d.tool.position.y=({perfusion:1.62,liquid:2.45,sensor:1.95,optical:2.02,ultrasound:1.97,omics:2.35,mass:2.2})[d.kind];d.tool.position.x=d.kind==='mass'?-.63:0;}d.led.material.color.set('#294d64');d.led.material.emissive.set('#22455b');if(d.beam)d.beam.visible=false;if(d.scanner)d.scanner.visible=false;d.extras.forEach(o=>o.visible=false);}this.carrier.visible=false;this.specimenPack.visible=false;}
 tintChip(chip,cohort){chip.traverse(o=>{if(o.isMesh&&[this.M.mint,this.M.violet,this.M.amber].includes(o.material))o.material=cohort.startsWith('B')?this.M.violet:cohort.startsWith('V')?this.M.amber:this.M.mint;});}
 smooth(a,b,t){const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x);}
 transfer(from,to,t,cohort){const a=this.devices.get(from),b=this.devices.get(to),s=(x,y)=>this.smooth(x,y,t);this.active(from);this.active(to);this.door(from,t<.47?s(0,.07):1-s(.47,.52));this.tray(from,t<.42?s(.07,.15):1-s(.42,.47));this.door(to,s(.66,.72)*(1-s(.97,1)));this.tray(to,s(.72,.78)*(1-s(.93,.97)));
  const src=this.port(from),dst=this.port(to),start=new THREE.Vector3(a.x,2.5,0);let target=start.clone(),baseX=a.x,held=t>=.34&&t<.88;
  if(t<.24)target.lerp(new THREE.Vector3(src.x,2.5,src.z),s(.15,.24));
  else if(t<.34)target.set(src.x,2.5+(1.49-2.5)*s(.24,.30),src.z);
  else if(t<.52)target.set(src.x,1.49+(2.5-1.49)*s(.34,.42),src.z);
  else if(t<.57)target.set(src.x,2.5,src.z*(1-s(.52,.57)));
  else if(t<.62){baseX=a.x+(b.x-a.x)*s(.57,.62);target.set(baseX,2.5,0);}
  else if(t<.78){baseX=b.x;target.set(b.x,2.5,dst.z*s(.62,.66));}
  else if(t<.88){baseX=b.x;target.set(b.x,2.5+(1.49-2.5)*s(.78,.84),dst.z);}
  else{baseX=b.x;target.set(b.x,1.49+(2.5-1.49)*s(.88,.91),dst.z*(1-s(.91,.93)));}
  this.setRobot(baseX,target,t>=.30&&t<.86);
  this.carrier.visible=true;this.carrier.traverse(o=>{if(o.isMesh&&[this.M.mint,this.M.violet,this.M.amber].includes(o.material))o.material=cohort.startsWith('B')?this.M.violet:cohort.startsWith('V')?this.M.amber:this.M.mint;});
  if(held)this.carrier.position.set(target.x,target.y-.2,target.z);else this.carrier.position.copy(t<.34?this.port(from,(a.tray.position.z-.62)/.72):this.port(to,(b.tray.position.z-.62)/.72));
  const phases=[[.07,'打开来源工位仓门'],[.15,'来源托盘伸出到交接位'],[.24,'运输臂对准载具两侧'],[.30,'夹爪下降至载具抓取边'],[.34,'夹爪闭合，确认夹持'],[.42,'载具竖直抬离托盘'],[.47,'来源托盘回仓'],[.52,'关闭来源工位仓门'],[.57,'运输臂退到中央通道'],[.62,'沿导轨移动到目标工位'],[.66,'保持载具水平，对准目标'],[.72,'打开目标工位仓门'],[.78,'目标托盘伸出接收'],[.84,'载具下降至定位巢'],[.88,'释放夹爪，载具保持在托盘'],[.93,'运输臂抬起并退出'],[.97,'目标托盘带载具回仓'],[1.01,'关闭仓门，设备确认接收']];
  return{title:phases.find(p=>t<p[0])[1],token:`${cohort} · ${a.short} → ${b.short}`,progress:t};
 }
 operate(id,t,cohort=null){const d=this.devices.get(id),s=(a,b)=>this.smooth(a,b,t);this.active(id);if(d.sample){d.sample.visible=true;this.tintChip(d.sample,cohort||(d.zone===2?'B':'A'));}this.setRobot(d.x,new THREE.Vector3(d.x,2.5,0),false);let stage=Math.min(3,Math.floor(t*4));
  if(d.kind==='compute'){d.screen.scale.setScalar(1+.012*Math.sin(t*Math.PI*8));return{title:d.actions[stage],token:'L1 图谱标尺 → L2 隐状态 → L3 动力学',progress:t};}
  if(d.kind==='intake'){this.door(id,s(.64,.76));this.tray(id,s(.76,.95));d.scanner.visible=t>.1&&t<.65;d.scanner.position.y=1.6+.5*Math.sin(t*6);}
  if(d.kind==='hotel'){this.door(id,s(0,.15)*(1-s(.85,1)));this.tray(id,s(.15,.3)*(1-s(.65,.82)));}
  if(d.kind==='perfusion')d.tool.position.y=1.62-.12*s(.12,.3)+.12*s(.82,.98);
  if(d.kind==='liquid'){
   const tt=d.tool;tt.position.x=t<.22?-.86:t<.43?-.86*(1-s(.22,.43)):t<.8?0:.93*s(.8,.92);tt.position.z=t<.22?-.1:t<.43?-.1-.45*s(.22,.43):t<.65?-.55+1.05*s(.43,.65):.5;const down=t<.22?Math.sin(Math.PI*t/.22):t<.43?Math.sin(Math.PI*(t-.22)/.21):t<.8?Math.sin(Math.PI*(t-.43)/.37):0;tt.position.y=2.45-.57*Math.max(0,down);
  }
  if(['sensor','optical','ultrasound','omics'].includes(d.kind)){const base={sensor:1.95,optical:2.02,ultrasound:1.97,omics:2.35}[d.kind];d.tool.position.y=base-.24*s(.14,.35)+.24*s(.78,.96);if(d.kind!=='sensor')d.tool.position.x=t>.35&&t<.78?Math.sin(t*20)*.25:0;}
  if(d.beam){d.beam.visible=t>.35&&t<.78;d.beam.position.x=d.tool.position.x;}d.extras.forEach((o,i)=>{o.visible=t>.35&&t<.78;o.scale.setScalar(.8+.22*Math.sin(t*20-i));});
  if(d.kind==='mass'){d.tool.position.y=2.2-.15*Math.sin(Math.PI*t);d.vial.visible=t>.3;}
  if((id===7||id===8)&&t>.55){d.sample.visible=false;this.specimenPack.visible=true;this.specimenPack.position.copy(this.port(id,0));}
  return{title:d.actions[stage],token:`${d.n} / ${d.short} · 固定近景动作`,progress:t};
 }
 localDemo(id,t){const d=this.devices.get(id);if(d.kind==='compute')return this.operate(id,t);if(t>.30&&t<.72)return this.operate(id,(t-.30)/.42);const outgoing=t>=.72,u=outgoing?(t-.72)/.28:t/.30,p=outgoing?1-u:u,s=(a,b)=>this.smooth(a,b,p);this.active(id);this.door(id,s(0,.12)*(1-s(.91,1)));this.tray(id,s(.12,.28)*(1-s(.79,.91)));const pos=this.port(id),target=new THREE.Vector3(d.x,2.5+(1.49-2.5)*s(.28,.48)+(2.5-1.49)*s(.65,.78),pos.z*(1-s(.68,.79)));this.setRobot(d.x,target,p<.59);this.carrier.visible=true;this.tintChip(this.carrier,d.zone===2?'B':'A');this.carrier.position.copy(p<.6?new THREE.Vector3(target.x,target.y-.2,target.z):this.port(id,(d.tray.position.z-.62)/.72));let title=p<.12?'设备打开仓门':p<.28?'托盘伸出至交接位':p<.48?'运输臂将载具降至定位巢':p<.6?'夹爪松开，载具落在托盘':p<.79?'运输臂抬起并退出':p<.91?'托盘带载具回仓':'关闭仓门，确认接收';if(outgoing)title=p<.12?'设备完成交接，关闭仓门':p<.28?'空托盘回仓':p<.48?'运输臂抬起交付载具':p<.6?'夹爪闭合，确认夹持':p<.79?'运输臂对准载具抓取边':p<.91?'托盘送出交付载具':'设备开门，准备送出';if(outgoing&&(id===7||id===8)){this.carrier.visible=false;this.specimenPack.visible=true;this.specimenPack.position.copy(this.carrier.position);}return{title,token:`${d.n} / ${d.short} · ${outgoing?(id===7||id===8?'送出封存样本':'送出原芯片'):'接收芯片载具'}`,progress:t};}
 update(model,delta){this.resetDevices();let info;
  if(model.local){info=this.localDemo(model.selected,model.localTime/16);}
  else if(model.mode==='inspect'){info={title:'点击“演示本台动作”查看设备操作',token:`${String(model.selected).padStart(2,'0')} / 工位检视`,progress:0};}
  else{
   const index=Math.min(11,Math.floor(model.time/30)),step=SkinData.steps[index],t=Math.min(.9999,(model.time-index*30)/30);let route=step.route;
   if(model.hold){this.active(2,true);this.active(10,true);const dev=this.devices.get(2);dev.sample.visible=true;info={title:'基线复核期间，芯片保持受控微环境',token:'参考芯片 · 人工复核等待',progress:.5};this.setRobot(-8,new THREE.Vector3(-8,2.5,0),false);}
   else if(route[0]===route[1]){info=this.operate(step.device,t);if(step.device===9){info.title=step.actions[Math.min(3,Math.floor(t*4))];info.token=`${step.cohort} · ${step.title}`;}}
   else{
    // Each transfer reserves an operation interval at its destination. Paired molecular arms receive distinct chips.
    let segments=route.length-1,part=Math.min(segments-1,Math.floor(t*segments)),p=t*segments-part,from=route[part],to=route[part+1],cohort=step.cohort;
    if(index===8){from=2;to=part===0?7:8;cohort=part===0?'B-transcript':'B-proteolipid';}
    if(index===0&&t<.22){info=this.operate(1,t/.22);info.title=step.actions[Math.min(2,Math.floor(t/.22*3))];info.token='Chip-ID / 供体、批次与 A / B / V 配对';}
    else {if(index===0)p=(t-.22)/.78;info=p<.7?this.transfer(from,to,p/.7,cohort):this.operate(to,(p-.7)/.3,cohort);if(p>=.7)info.token=`${cohort} · ${this.devices.get(to).short}`;}
   }
   if([2,4,7,9].includes(index)){for(const id of [7,8]){const d=this.devices.get(id);if(d.sample)d.sample.visible=true;this.active(id);}}
   if(model.extra){for(const id of [7,8])this.active(id);}
  }
  for(const {button,device}of this.markers)button.classList.toggle('active',model.mode==='inspect'?device.id===model.selected:device.id===SkinData.steps[Math.min(11,Math.floor(model.time/30))].device);
  if(this.transition){const a=this.transition;a.elapsed+=delta;const p=Math.min(1,a.elapsed/a.duration),k=p*p*(3-2*p);this.camera.position.copy(a.from).lerp(a.to,k);this.controls.target.copy(a.lookFrom).lerp(a.lookTo,k);if(p===1)this.transition=null;}
  this.controls.update();this.scene.updateMatrixWorld(true);this.renderer.render(this.scene,this.camera);this.placeMarkers();return info;
 }
 placeMarkers(){const w=this.host.clientWidth,h=this.host.clientHeight,used=[];for(const {button,device}of this.markers){const v=new THREE.Vector3(device.x,device.height+.30,device.z);v.project(this.camera);let x=(v.x*.5+.5)*w,y=(-v.y*.5+.5)*h;const hidden=v.z>1||v.z< -1||x<14||x>w-14||y<110||y>h-40;if(!hidden){let tries=0;while(used.some(p=>Math.hypot(x-p.x,y-p.y)<34)&&tries++<5)y-=34;used.push({x,y});}button.style.display=hidden?'none':'block';button.style.left=`${x}px`;button.style.top=`${y}px`;}}
 fly(pos,target,instant=false){if(instant||this.reduced){this.camera.position.copy(pos);this.controls.target.copy(target);this.controls.update();this.camera.updateMatrixWorld(true);this.scene.updateMatrixWorld(true);this.transition=null;this.placeMarkers();return;}this.transition={from:this.camera.position.clone(),to:pos,lookFrom:this.controls.target.clone(),lookTo:target,elapsed:0,duration:1.15};}
 home(instant=false){const ratio=this.host.clientWidth/Math.max(1,this.host.clientHeight);const k=ratio<1.2?1.35:1;this.fly(new THREE.Vector3(12*k,20*k,23*k),new THREE.Vector3(0,1.0,0),instant);this.selected=null;}
 focus(id){const d=this.devices.get(id);const dir=d.kind==='compute'?1:d.z>0?-1:1;this.fly(new THREE.Vector3(d.x+(d.kind==='compute'?1.8:3.8),d.kind==='compute'?3.6:4.6,d.z+dir*5.4),new THREE.Vector3(d.x,1.95,d.z));this.selected=id;}
 zoom(factor){this.transition=null;this.camera.position.sub(this.controls.target).multiplyScalar(factor).add(this.controls.target);this.controls.update();}
 panMode(on){this.controls.mouseButtons.LEFT=on?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;}
 resize(){const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();}
};
