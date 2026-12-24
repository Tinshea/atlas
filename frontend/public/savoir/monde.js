/* La Grande Bibliothèque : un monde 3D pour parcourir la carte.
   Chargé seulement quand on ouvre #monde ou #chapitre-<outil>. Les chapitres sont dans monde-chapitres.js. */
window.MONDE=(()=>{
const T3=window.THREE,A=window.CARTE_APP,{T,BR,FAM,LV,FI,BRT,esc,M}=A;
const V=(x,y,z)=>new T3.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const HEX={ink:0x2a2d36,yellow:0xf2b705,blue:0x1d4e89,red:0xd62828};
const CSSC={ink:'#2a2d36',yellow:'#f2b705',blue:'#1d4e89',red:'#d62828'};
const FCOL=Object.fromEntries(window.CARTE.families.map(f=>[f[0],f[2]]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let root,stage,panel,hud,tip,renderer,cur=null,raf=0,last=0,hall=null,ile=null,de='ile',dort=false,keys={},ptr=null;

/* ---------- petites formes ---------- */
const K=window.RENDU,mat=K.mat;
const add=(ge,c,x,y,z,p,o)=>{const m=new T3.Mesh(ge,mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(p)p.add(m);return m};
const box=(w,h,d,c,x=0,y=0,z=0,p,o)=>add(K.rbox(w,h,d),c,x,y,z,p,o);
const cyl=(r1,r2,h,c,x=0,y=0,z=0,p,n=16,o)=>add(new T3.CylinderGeometry(r1,r2,h,Math.max(n,18)),c,x,y,z,p,o);
const ball=(r,c,x=0,y=0,z=0,p,o)=>add(new T3.SphereGeometry(r,24,18),c,x,y,z,p,o);
const person=(c,hat,p)=>{const g=K.person(c,hat);if(p)p.add(g);return g};
function line(a,b,c,p,r=.04){const d=b.clone().sub(a),L=d.length()||1e-3,m=new T3.Mesh(new T3.CylinderGeometry(r,r,1,8),new T3.MeshBasicMaterial({color:c}));m.scale.y=L;m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());if(p)p.add(m);return m}
function label(txt,o={}){
  if(!o.bg||o.bg==='#fff')o={...o,bg:'#141a44',fg:'#f6ecd2',li:'#e3b75a'};
  const c=document.createElement('canvas'),x=c.getContext('2d'),f=`700 ${o.px||44}px Literata,Georgia,serif`;x.font=f;const L=String(txt).split('\n'),w=Math.max(...L.map(l=>x.measureText(l).width))+36,h=L.length*(o.px||44)*1.2+22;
  c.width=Math.ceil(w);c.height=Math.ceil(h);x.font=f;x.fillStyle=o.bg||'#fff';x.fillRect(0,0,w,h);x.strokeStyle=o.li||o.fg||'#111318';x.lineWidth=o.li?4:5;x.strokeRect(2.5,2.5,c.width-5,c.height-5);x.fillStyle=o.fg||'#111318';x.textAlign='center';x.textBaseline='middle';
  L.forEach((l,i)=>x.fillText(l,c.width/2,11+(i+.5)*(o.px||44)*1.2));
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;const s=new T3.Sprite(new T3.SpriteMaterial({map:t,depthTest:o.front?false:true,fog:false,color:new T3.Color(1.22,1.22,1.22)}));const k=(o.h||.6)/h*L.length;s.scale.set(w*k,h*k,1);if(o.front)s.renderOrder=9;return s;
}
function wipe(o){o.traverse(n=>{if(n.geometry&&!n.userData.shared)n.geometry.dispose();const ms=n.material?(Array.isArray(n.material)?n.material:[n.material]):[];ms.forEach(m=>{if(m.map&&!n.userData.keepM)m.map.dispose();if(!m.userData.plain&&m!==K.vmat()&&!Object.values(K.mats).includes(m))m.dispose()})})}

/* ---------- la rotonde ---------- */
const R=17,ORDER=window.CARTE.branches.map(b=>b[0]),STEP=2*Math.PI/ORDER.length,RL=6.4;
const at=(a,r,y=0)=>V(Math.sin(a)*r,y,-Math.cos(a)*r);
function wrap(x,s,w){const W=s.split(/\s+/),L=[];let l='';W.forEach(k=>{if(l&&x.measureText(l+' '+k).width>w){L.push(l);l=k}else l=l?l+' '+k:k});if(l)L.push(l);return L}
function atlas(list,fam){
  const cw=176,ch=208,nc=6,nr=Math.ceil(list.length/nc),c=document.createElement('canvas');c.width=cw*nc;c.height=ch*nr;const x=c.getContext('2d'),col=CUIR[fam][0],fg=CUIR[fam][1];
  list.forEach((id,i)=>{const X=i%nc*cw,Y=Math.floor(i/nc)*ch,d=A.done().has(id);x.save();x.translate(X,Y);x.fillStyle=col;x.fillRect(0,0,cw,ch);{const q=x.createLinearGradient(0,0,cw,0);q.addColorStop(0,'rgba(0,0,0,.45)');q.addColorStop(.18,'rgba(255,255,255,.08)');q.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=q;x.fillRect(0,0,cw,ch)}x.strokeStyle='#d8a94c';x.globalAlpha=.9;x.lineWidth=2.5;x.strokeRect(9,9,cw-18,ch-18);x.lineWidth=1;x.strokeRect(14,14,cw-28,ch-28);x.globalAlpha=1;
    x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let px=25,L;do{x.font=`700 ${px}px Literata,Georgia,serif`;L=wrap(x,T[id].name.replace(/\s*\(.*\)/,''),cw-32);px--}while(px>13&&(L.length*px*1.2>ch-70||L.some(l=>x.measureText(l).width>cw-28)));
    L.forEach((l,j)=>x.fillText(l,cw/2,ch/2-14+(j-(L.length-1)/2)*px*1.22));
    x.fillStyle=d?'#ffd873':'#d8a94c';if(d){x.beginPath();x.arc(cw/2,ch-32,17,0,7);x.fill();x.strokeStyle='#111318';x.lineWidth=4;x.beginPath();x.moveTo(cw/2-8,ch-32);x.lineTo(cw/2-2,ch-25);x.lineTo(cw/2+9,ch-40);x.stroke()}else{x.globalAlpha=.8;x.fillRect(cw/2-22,ch-34,44,3)}x.restore()});
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;return{t,cw,ch,nc,nr};
}
/* reliures : cuir teinté et dorures */
const CUIR={fond:['#2b2650','#d9cdf5'],struc:['#7a4d12','#ffe2a0'],esp:['#173a63','#cfe8ff'],chg:['#7d1d28','#ffd9cf'],alea:['#5d5317','#fff0b8'],disc:['#26407e','#d8e2ff'],appl:['#6b2348','#ffd5e4']},CUIRH=Object.fromEntries(Object.entries(CUIR).map(([k,v])=>[k,parseInt(v[0].slice(1),16)]));
function floorTex(){
  const S=2048,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),h=S/2,px=h/(R+.6);let sd=5;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  x.fillStyle='#3a2010';x.fillRect(0,0,S,S);/* parquet à chevrons */
  const w=46,l=150;for(let i=-1;i<S/l*1.45+1;i++)for(let j=-3;j<S/w+4;j++)[0,1].forEach(k=>{const X=i*l*.71*2+(k?l*.71:0),Y=j*w*1.41;x.save();x.translate(X,Y+(k?0:0));x.transform(.707,k?-.707:.707,0,1.41,0,k?l*.71:0);const v=rn();x.fillStyle=`hsl(${22+v*9} ${44+v*14}% ${17+v*11}%)`;x.fillRect(0,0,l,w-2);x.globalAlpha=.16;x.fillStyle='#160a04';for(let q=0;q<4;q++)x.fillRect(0,rn()*w,l,1.4);x.restore()});
  const ring=(r,wd,st)=>{x.strokeStyle=st;x.lineWidth=wd;x.beginPath();x.arc(h,h,r*px,0,7);x.stroke()},disc=(r,f)=>{x.fillStyle=f;x.beginPath();x.arc(h,h,r*px,0,7);x.fill()};
  /* tapis */
  disc(9.4,'#4d0f1c');disc(9.05,'#7a1a2b');ring(8.75,7,'#d8a94c');ring(8.45,2.5,'#d8a94c');ring(5.2,2.5,'#d8a94c');disc(5.05,'#5c1322');ring(4.7,6,'#d8a94c');
  x.strokeStyle='#d8a94c';for(let i=0;i<20;i++){const a=i*Math.PI/10;x.save();x.translate(h,h);x.rotate(a);x.lineWidth=3;x.globalAlpha=.85;x.beginPath();x.moveTo(0,-5.35*px);x.bezierCurveTo(.75*px,-6*px,.75*px,-7.2*px,0,-8.2*px);x.bezierCurveTo(-.75*px,-7.2*px,-.75*px,-6*px,0,-5.35*px);x.stroke();x.fillStyle='#d8a94c';x.beginPath();x.arc(0,-6.8*px,6,0,7);x.fill();x.rotate(Math.PI/20);x.beginPath();x.arc(0,-8.05*px,4,0,7);x.fill();x.restore()}
  /* le nom des régions, incrusté devant les rayons */
  let i=0;window.CARTE.families.forEach(f=>{const n=window.CARTE.branches.filter(b=>b[2]===f[0]).length,a0=(i-.5)*STEP-Math.PI/2,a1=(i+n-.5)*STEP-Math.PI/2;x.strokeStyle='#d8a94c';x.lineWidth=4;[13.7,12.35].forEach(r=>{x.beginPath();x.arc(h,h,r*px,a0+.02,a1-.02);x.stroke()});x.fillStyle=CUIR[f[0]][0];x.beginPath();x.arc(h,h,13.6*px,a0+.02,a1-.02);x.arc(h,h,12.45*px,a1-.02,a0+.02,true);x.fill();
    x.fillStyle='#f3d38a';x.font='700 44px Cinzel,Literata,Georgia,serif';x.textAlign='center';x.textBaseline='middle';const s=f[1],W=[...s].map(ch=>x.measureText(ch).width+3),tot=W.reduce((p,q)=>p+q,0);let a=(a0+a1)/2-tot/2/(13*px);[...s].forEach((ch,k)=>{a+=W[k]/2/(13*px);x.save();x.translate(h+Math.cos(a)*13*px,h+Math.sin(a)*13*px);x.rotate(a+Math.PI/2);x.fillText(ch,0,0);x.restore();a+=W[k]/2/(13*px)});i+=n});
  /* halo chaud des lanternes au sol */
  const q=x.createRadialGradient(h,h,0,h,h,h);q.addColorStop(0,'rgba(255,190,110,.2)');q.addColorStop(.6,'rgba(20,6,0,.05)');q.addColorStop(1,'rgba(8,3,0,.45)');x.fillStyle=q;x.fillRect(0,0,S,S);
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;return t;
}
/* l'arbre au cœur de la salle : une lueur par outil, dorée quand il est compris */
function grandArbre(sc){
  const g=new T3.Group(),rn=M.rng(23),bout=[],tube=(a,b,r0,r1)=>{const n=7,P=[],m=V((rn()-.5)*.5,.25,(rn()-.5)*.5).multiplyScalar(a.distanceTo(b)*.35).add(a.clone().lerp(b,.5));for(let i=0;i<=n;i++){const u=i/n;P.push(a.clone().multiplyScalar((1-u)**2).addScaledVector(m,2*u*(1-u)).addScaledVector(b,u*u))}const c=new T3.CatmullRomCurve3(P),ge=new T3.TubeGeometry(c,9,1,9),p=ge.attributes.position,ce=V();for(let i=0;i<=9;i++){c.getPointAt(i/9,ce);const r=r0+(r1-r0)*i/9;for(let j=0;j<=9;j++){const k=i*10+j,f=r*(1+.12*Math.sin(j*2.1+i));p.setXYZ(k,ce.x+(p.getX(k)-ce.x)*f,ce.y+(p.getY(k)-ce.y)*f,ce.z+(p.getZ(k)-ce.z)*f)}}ge.computeVertexNormals();K.put(g,ge,0x5a3a26)};
  const pousse=(a,d,l,r,n)=>{const b=a.clone().addScaledVector(d,l);tube(a,b,r,r*.62);if(!n){bout.push(b);return}const k=n>2?4:3;for(let i=0;i<k;i++){const an=i/k*6.28+rn()*1.4,e=V(Math.cos(an),.35+rn()*.45,Math.sin(an)).normalize();pousse(b,d.clone().lerp(e,.62).normalize(),l*(.62+rn()*.16),r*.6,n-1)}if(n<3)bout.push(b)};
  pousse(V(0,0,0),V(.05,1,.03).normalize(),3.9,.62,3);for(let i=0;i<7;i++){const a=i/7*6.28+.3;tube(V(Math.cos(a)*.25,.9,Math.sin(a)*.25),V(Math.cos(a)*1.55,-.05,Math.sin(a)*1.55),.3,.07)}
  sc.add(g);K.bake(g);
  const N=[700,1500,2600][K.Q.v],fe=new T3.InstancedMesh(new T3.IcosahedronGeometry(1,0),new T3.MeshStandardMaterial({roughness:.8,emissive:0x5a2036,emissiveIntensity:.4}),N),d=new T3.Object3D(),c=new T3.Color(),PL=[0xe3a3b6,0xd9849f,0xefc6c2,0xc96c8c,0xf0d6cc];for(let i=0;i<N;i++){const b=bout[i%bout.length],q=Math.pow(rn(),.5)*1.15,a=rn()*6.28,e=rn()*2-1,s=Math.sqrt(1-e*e);d.position.set(b.x+Math.cos(a)*s*q,b.y+e*q*.7+.1,b.z+Math.sin(a)*s*q);d.rotation.set(rn()*3,rn()*3,0);d.scale.setScalar(.09+rn()*.13);d.updateMatrix();fe.setMatrixAt(i,d.matrix);fe.setColorAt(i,c.set(PL[Math.floor(rn()*5)]))}fe.castShadow=true;fe.frustumCulled=false;sc.add(fe);
  const I=Object.keys(T),lu=new T3.InstancedMesh(new T3.SphereGeometry(.085,10,8),new T3.MeshBasicMaterial(),I.length);I.forEach((id,i)=>{const b=bout[(i*7)%bout.length],a=i*2.4;d.position.set(b.x+Math.cos(a)*(.5+(i%5)*.18),b.y-.75-(i%4)*.24,b.z+Math.sin(a)*(.5+(i%5)*.18));d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();lu.setMatrixAt(i,d.matrix)});lu.frustumCulled=false;sc.add(lu);
  const teinte=()=>{const D=A.done();I.forEach((id,i)=>lu.setColorAt(i,D.has(id)?c.setRGB(4.2,2.7,.8):c.setRGB(.5,.36,.3)));lu.instanceColor.needsUpdate=true};teinte();return{teinte}}
/* le plafond : la vraie carte des dépendances, chaque branche au-dessus de son rayon */
function plafond(sc){
  const g=new T3.Group();g.position.y=15;g.scale.y=.62;sc.add(g);const PO={},rr=R+.25;ORDER.forEach((b,i)=>BRT[b].forEach((id,k)=>{const L=BRT[b].filter(x=>T[x].lv===T[id].lv),j=L.indexOf(id),a=i*STEP+((j+.5)/L.length-.5)*STEP*.86,e=.2+T[id].lv*.235+(j%2)*.07;PO[id]=V(Math.sin(a)*Math.cos(e)*rr,Math.sin(e)*rr,-Math.cos(a)*Math.cos(e)*rr)}));
  const p=[],cl=[],D=A.done(),c=new T3.Color();Object.keys(T).forEach(x=>T[x].pre.forEach(y=>{const a=PO[y],b=PO[x],on=D.has(y)&&D.has(x);c.setRGB(...(on?[1.6,1.1,.45]:[.3,.38,.62]));let q=a.clone();for(let i=1;i<=6;i++){const n=a.clone().lerp(b,i/6).setLength(rr);p.push(q.x,q.y,q.z,n.x,n.y,n.z);cl.push(c.r,c.g,c.b,c.r,c.g,c.b);q=n}}));
  const lg=new T3.BufferGeometry();lg.setAttribute('position',new T3.Float32BufferAttribute(p,3));lg.setAttribute('color',new T3.Float32BufferAttribute(cl,3));g.add(new T3.LineSegments(lg,new T3.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.62,blending:T3.AdditiveBlending,depthWrite:false,fog:false})));
  const I=Object.keys(T),m=new T3.InstancedMesh(new T3.OctahedronGeometry(1,0),new T3.MeshBasicMaterial({fog:false}),I.length),d=new T3.Object3D();I.forEach((x,i)=>{const on=D.has(x);d.position.copy(PO[x]).multiplyScalar(.995);d.scale.setScalar(on?.2:.105);d.scale.y/=.62;d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,on?c.setRGB(4,2.8,1):c.setRGB(1.5,1.7,2.4))});m.frustumCulled=false;g.add(m);return g}
function buildHall(){
  const sc=new T3.Scene();sc.background=new T3.Color(0x0a0d24);sc.fog=new T3.Fog(0x24140f,18,74);K.env(renderer,sc,0x4a4f86,0x7a4522,'h');
  sc.add(new T3.HemisphereLight(0x8f9be0,0x9a5a2c,.95));
  const sun=new T3.DirectionalLight(0xb9c8ff,1.15);sun.position.set(7,24,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:2,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sc.add(sun);
  const warm=new T3.PointLight(0xff9d4a,88,42,1.4);warm.position.set(0,4.6,3.6);sc.add(warm);
  const fl=new T3.Mesh(new T3.CircleGeometry(R+.6,80),new T3.MeshStandardMaterial({map:floorTex(),roughness:.62,envMapIntensity:.5,color:0xf2e6da}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;fl.name='sol';sc.add(fl);
  const wall=new T3.Mesh(new T3.CylinderGeometry(R+.7,R+.7,15,80,1,true),mat(0x4a2814,{side:T3.BackSide}));wall.position.y=7.5;sc.add(wall);
  const dome=K.sky(sc,{top:0x060922,bot:0x2a2b6e,stars:2.1,clouds:0,r:R+.75,sun:V(0,1,0),sunc:0x000000});dome.position.y=15;dome.scale.y=.62;
  const sky=new T3.Mesh(new T3.CircleGeometry(1.7,40),new T3.MeshBasicMaterial({color:new T3.Color(2.6,2.7,3.2),fog:false}));sky.rotation.x=Math.PI/2;sky.position.y=25.6;sc.add(sky);
  const PIL=K.lathe([[.58,0],[.58,.35],[.44,.5],[.42,.85],[.32,1.05],[.3,2],[.36,3.8],[.3,5.6],[.32,6.8],[.44,7],[.44,7.5],[.3,7.75],[.27,10],[.31,12],[.27,13.6],[.4,14.1],[.4,14.4]],18);
  for(let i=0;i<20;i++){const a=(i+.5)*STEP,p=at(a,R+.1);const rib=new T3.Mesh(new T3.TorusGeometry(R+.55,.16,6,40,Math.PI/2-.17),mat(0xc99a3e));rib.position.y=15;rib.scale.y=.62;rib.rotation.y=a+Math.PI/2+Math.PI;sc.add(rib);
    K.put(sc,PIL,0x6a3a1c,p.x,0,p.z);[1.05,6.9,7.7,13.9].forEach(y=>{const o=new T3.Mesh(new T3.TorusGeometry(.35,.05,8,20),mat(0xd8a94c));o.rotation.x=Math.PI/2;o.position.set(p.x,y,p.z);sc.add(o)});cyl(.62,.34,.7,0xd8a94c,p.x,14.6,p.z,sc,14)}
  plafond(sc);
  // balcon
  const bal=new T3.Mesh(new T3.RingGeometry(R-1.9,R+.6,80),mat(0x552d15,{side:T3.DoubleSide}));bal.rotation.x=-Math.PI/2;bal.position.y=7.3;bal.castShadow=true;sc.add(bal);
  [[7.32,.09],[8.25,.06]].forEach(([y,r])=>{const t=new T3.Mesh(new T3.TorusGeometry(R-1.9,r,8,90),mat(0xc99a3e));t.rotation.x=Math.PI/2;t.position.y=y;sc.add(t)});
  const posts=new T3.InstancedMesh(new T3.CylinderGeometry(.035,.035,.95,6),mat(0xc99a3e),120),mx=new T3.Matrix4();for(let i=0;i<120;i++){const p=at(i*Math.PI/60,R-1.9,7.8);mx.makeTranslation(p.x,p.y,p.z);posts.setMatrixAt(i,mx)}sc.add(posts);
  // rayonnages
  const covers=[],hits=[],spines=[],rnd=M.rng(7),atl=[];
  const dummy=new T3.Object3D(),pal=[0x7b2f2a,0x2a3f63,0x8c6b2f,0x33472f,0x5b2f4a,0x9a7a45,0x3b2a26,0x6b1f28];
  const bodies=[];
  ORDER.forEach((b,i)=>{
    const a=i*STEP,fam=BR[b].fam,g=new T3.Group();g.position.copy(at(a,R-.35));g.rotation.y=-a;sc.add(g);
    const W=4.72,H=6;box(W,H,.12,0x24120a,0,H/2,-.32,g);[-1,1].forEach(s=>box(.16,H,.8,0x5f3218,s*(W/2-.08),H/2,0,g));for(let l=0;l<=5;l++)box(W-.3,.09,.8,0x6e3d1e,0,.42+l*1.03,0,g);box(W,.42,.82,0x47240f,0,.21,0,g);
    const top=box(W+.1,.7,.95,0x47240f,0,H+.12,0,g);top.castShadow=false;box(W+.16,.07,1.02,0xd8a94c,0,H+.49,0,g);box(W+.16,.05,1.02,0xd8a94c,0,H-.25,0,g);
    const s=label(BR[b].name,{px:46,h:.5,bg:CUIR[fam][0],fg:'#f3d38a',li:'#d8a94c'});const pw=Math.min(W-.3,s.scale.x),ph=s.scale.y*pw/s.scale.x;const pl=new T3.Mesh(new T3.PlaneGeometry(pw,ph),new T3.MeshBasicMaterial({map:s.material.map}));pl.position.set(0,H+.1,.49);g.add(pl);
    const hit=new T3.Mesh(new T3.BoxGeometry(W,H+.7,.9),new T3.MeshBasicMaterial({visible:false}));hit.position.y=(H+.7)/2;hit.userData={bay:i};g.add(hit);hits.push(hit);
    const list=BRT[b],at2=atlas(list,fam);atl.push([b,fam]);
    const pos=[],uv=[],idx=[];g.updateMatrixWorld();
    for(let l=0;l<5;l++){const ids=list.filter(x=>T[x].lv===l),n=ids.length,sp=n?Math.min(.8,(W-.45)/n):0,bw=Math.min(.72,sp*.92),bh=.84,y=.42+l*1.03+.05;
      ids.forEach((id,k)=>{const x=(k-(n-1)/2)*sp,j=list.indexOf(id),q=pos.length/3,u0=(j%at2.nc)/at2.nc,v1=1-Math.floor(j/at2.nc)/at2.nr,u1=u0+1/at2.nc,v0=v1-1/at2.nr;pos.push(x-bw/2,y,.34,x+bw/2,y,.34,x+bw/2,y+bh,.26,x-bw/2,y+bh,.26);uv.push(u0,v0,u1,v0,u1,v1,u0,v1);idx.push(q,q+1,q+2,q,q+2,q+3);
        dummy.position.set(x,y+bh/2,.23);dummy.rotation.set(-.095,0,0);dummy.scale.set(bw*1.02,bh*1.01,.12);dummy.updateMatrix();bodies.push([new T3.Matrix4().multiplyMatrices(g.matrixWorld,dummy.matrix),CUIRH[fam]])});
      const used=n*sp/2+.06;[-1,1].forEach(s=>{let x=W/2-.2;while(x-.1>used){const w=.07+rnd()*.08,h=.55+rnd()*.3;x-=w;if(x<used)break;if(rnd()<.1){x-=.16;continue}dummy.position.set(s*x+s*w/2,y+h/2,.05);dummy.rotation.set(0,0,rnd()<.08?s*.12:0);dummy.scale.set(w*.93,h,.5);dummy.updateMatrix();spines.push([new T3.Matrix4().multiplyMatrices(g.matrixWorld,dummy.matrix),pal[Math.floor(rnd()*pal.length)]])}})}
    const ge=new T3.BufferGeometry();ge.setAttribute('position',new T3.Float32BufferAttribute(pos,3));ge.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));ge.setIndex(idx);ge.computeVertexNormals();
    const cm=new T3.Mesh(ge,new T3.MeshBasicMaterial({map:at2.t}));cm.userData={ids:[0,1,2,3,4].flatMap(l=>list.filter(x=>T[x].lv===l)),bay:i};g.add(cm);covers.push(cm);
    // étagères du balcon, décor
    box(4.5,4.4,.1,0x24120a,0,9.6,-.3,g);for(let l=0;l<4;l++){box(4.5,.08,.6,0x6e3d1e,0,7.6+l*1.05,0,g);let x=-2.15;while(x<2.1){const w=.08+rnd()*.1,h=.55+rnd()*.32;dummy.position.set(x+w/2,7.64+l*1.05+h/2,0);dummy.rotation.set(0,0,0);dummy.scale.set(w*.93,h,.45);dummy.updateMatrix();if(rnd()>.07)spines.push([new T3.Matrix4().multiplyMatrices(g.matrixWorld,dummy.matrix),pal[Math.floor(rnd()*pal.length)]]);x+=w}}
  });
  const bk=new T3.MeshStandardMaterial({roughness:.55});bk.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <color_fragment>','#include <color_fragment>\nfloat bd=step(.3,abs(vL.y))*step(abs(vL.y),.335)+step(abs(vL.y-.12),.012);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.55,.2),bd*.8);diffuseColor.rgb*=.55+.45*smoothstep(.62,.25,abs(vL.x))+.12;')};
  const inst=(L)=>{const m=new T3.InstancedMesh(new T3.BoxGeometry(1,1,1),bk,L.length),c=new T3.Color();L.forEach(([k,h],i)=>{m.setMatrixAt(i,k);m.setColorAt(i,c.set(h))});m.receiveShadow=true;sc.add(m);return m};inst(spines);inst(bodies);
  // pupitres : un livre magique par famille
  const lect=[];CH.forEach((c,i)=>{const a=i*2*Math.PI/CH.length,g=new T3.Group();g.position.copy(at(a,RL));g.rotation.y=-a;sc.add(g);const col=FCOL[BR[T[c.id].br].fam];
    cyl(.55,.7,.16,0x5a3720,0,.08,0,g,20);cyl(.13,.2,1,0xc99a3e,0,.62,0,g,12);const top=box(1.15,.08,.8,0x6d4426,0,1.16,0,g);top.rotation.x=.3;
    [-1,1].forEach(s=>{const p=box(.52,.05,.68,0xfff8e6,s*.265,1.25,.02,g);p.rotation.set(.3,0,s*.1)});box(1.12,.03,.74,HEX[col],0,1.2,.01,g).rotation.x=.3;
    const mini=new T3.Group();mini.position.set(0,1.62,0);c.mini(mini);g.add(mini);
    const halo=new T3.Mesh(new T3.CylinderGeometry(.62,.3,.85,24,1,true),new T3.MeshBasicMaterial({color:0xffd97a,transparent:true,opacity:.16,side:T3.DoubleSide,depthWrite:false,blending:T3.AdditiveBlending}));halo.position.y=1.7;g.add(halo);
    const s=label(c.titre,{px:44,h:.24,bg:'#fff'});s.position.set(0,2.62,0);g.add(s);
    const hit=new T3.Mesh(new T3.CylinderGeometry(.85,.8,3,10),new T3.MeshBasicMaterial({visible:false}));hit.position.y=1.5;hit.userData={ch:c.id};g.add(hit);hits.push(hit);lect.push({g,mini,a,halo})});
  // l'arbre des chemins
  const arm=new T3.Group();sc.add(arm);const rings=[];cyl(1.7,1.95,.42,0x47240f,0,.2,0,sc,36);{const o=new T3.Mesh(new T3.TorusGeometry(1.75,.06,8,44),mat(0xd8a94c));o.rotation.x=Math.PI/2;o.position.y=.42;sc.add(o)}
  const arbre=grandArbre(sc);{const ha=new T3.Mesh(new T3.CylinderGeometry(1.5,1.7,4.6,12),new T3.MeshBasicMaterial({visible:false}));ha.position.y=2.4;ha.userData={arbre:1};sc.add(ha);hits.push(ha);const l=label('L\'arbre des chemins',{px:44,h:.3});l.position.set(0,2.35,1.75);sc.add(l)}
  K.motes(sc,{n:130,w:20,h:12,s:70,rnd,c:0xffb7cb,fall:.34,solid:true});
  {const n=60,fl2=new T3.InstancedMesh(new T3.SphereGeometry(.05,8,6),new T3.MeshBasicMaterial({color:new T3.Color(4,2.1,.7)}),n),m4=new T3.Matrix4();for(let i=0;i<n;i++){const p=at(i/n*6.2832+.05,R-1.9,8.42);m4.makeScale(1,1.7,1);m4.setPosition(p.x,p.y+.1,p.z);fl2.setMatrixAt(i,m4);if(i%2)cyl(.045,.045,.2,0xfff1d6,p.x,8.36,p.z,sc,8)}sc.add(fl2)}
  // rayon de lumière et poussière
  const ray=new T3.Mesh(new T3.CylinderGeometry(3,6.2,25,48,1,true),new T3.ShaderMaterial({transparent:true,side:T3.DoubleSide,depthWrite:false,blending:T3.AdditiveBlending,uniforms:{t:K.U.t},vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}',fragmentShader:K.NOISE+'varying vec2 u;varying float f;uniform float t;void main(){float s=.45+.75*n2(vec2(u.x*34.,t*.12));gl_FragColor=vec4(.62,.72,1.,pow(f,2.2)*s*.2*smoothstep(0.,.25,u.y));}'}));ray.position.y=12.6;sc.add(ray);
  K.motes(sc,{n:260,w:22,h:13,s:26,rnd});
  // lanternes, échelles, plantes, tapis de lumière
  const LA=new T3.InstancedMesh(new T3.SphereGeometry(.17,14,10),new T3.MeshBasicMaterial({color:new T3.Color(3.6,2,.75)}),40);for(let i=0;i<20;i++){const a=(i+.5)*STEP;[[R-.62,4.7],[R-1.9,8.75]].forEach(([r,y],j)=>{const p=at(a,r,y);mx.makeTranslation(p.x,p.y,p.z);LA.setMatrixAt(i*2+j,mx);cyl(.03,.03,j?.5:.3,0xc99a3e,p.x,y-(j?.35:.28),p.z,sc,8);cyl(.2,.08,.08,0xc99a3e,p.x,y-.17,p.z,sc,12)})}sc.add(LA);
  [2,7,12,17].forEach(i=>{const a=i*STEP+.12,g=new T3.Group();g.position.copy(at(a,R-1.25));g.rotation.y=-a;sc.add(g);const l=new T3.Group();l.rotation.x=.16;g.add(l);[-.3,.3].forEach(x=>box(.08,6.4,.08,0x8a5a30,x,3.2,0,l));for(let k=0;k<13;k++)box(.56,.06,.09,0xa06c3c,0,.4+k*.46,0,l)});
  for(let i=0;i<20;i+=2){const p=at((i+.5)*STEP,R-1.15);cyl(.3,.2,.5,0xb5613c,p.x,.25,p.z,sc,16);for(let k=0;k<7;k++){const q=K.put(sc,K.SPH,k%2?0x4f8a3f:0x6aa84f,p.x+Math.cos(k*2.4)*.2,.62+(k%3)*.14,p.z+Math.sin(k*2.4)*.2,.2,.26,.2)}}
  // livres volants
  const fly=[];for(let i=0;i<9;i++){const g=new T3.Group(),c=[HEX.red,HEX.blue,HEX.yellow][i%3];const w=[-1,1].map(s=>{const p=new T3.Group();box(.5,.04,.66,c,s*.25,0,0,p);box(.46,.05,.6,0xfff8e6,s*.25,.04,0,p);g.add(p);return p});sc.add(g);fly.push({g,w,r:5+rnd()*7,h:7.5+rnd()*5,s:.08+rnd()*.12,o:rnd()*7})}
  const glow=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.32,depthWrite:false}));glow.visible=false;sc.add(glow);
  sc.updateMatrixWorld(true);K.bake(sc,[arm,...lect.map(l=>l.mini),...fly.map(b=>b.g)]);sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o!==glow&&!hits.includes(o)){let p=o,dy=false;while(p){if(p===arm||fly.some(b=>b.g===p)||lect.some(l=>l.mini===p))dy=true;p=p.parent}if(!dy){o.matrixAutoUpdate=false}}});
  const cam=new T3.PerspectiveCamera(62,1,.08,90);cam.rotation.order='YXZ';
  const h={sc,cam,covers,hits,fl,glow,lect,p:V(0,0,11.2),yaw:0,pitch:.02,vel:V(0,0,0),tw:null,near:null,
    still:true,redraw(){arbre.teinte();covers.forEach((m,i)=>{m.material.map.dispose();m.material.map=atlas(BRT[atl[i][0]],atl[i][1]).t})},
    tick(dt,t){
      const f=(keys.up?1:0)-(keys.down?1:0)+(joy?-joy.y:0),s=(keys.right?1:0)-(keys.left?1:0)+(joy?joy.x:0),tn=(keys.tr?1:0)-(keys.tl?1:0);
      if(f||s||tn)h.tw=null;h.yaw+=tn*dt*1.7;
      const sp=keys.run?7:4.2,wish=V(Math.sin(h.yaw)*f+Math.cos(h.yaw)*s,0,-Math.cos(h.yaw)*f+Math.sin(h.yaw)*s);if(wish.length()>1)wish.normalize();h.vel.lerp(wish.multiplyScalar(sp),1-Math.exp(-dt*10));h.p.addScaledVector(h.vel,dt);
      if(h.tw){const w=h.tw;w.k=Math.min(1,w.k+dt/w.d);const e=w.k*w.k*(3-2*w.k);h.p.lerpVectors(w.p0,w.p1,e);h.yaw=w.y0+w.dy*e;h.pitch=w.t0+(w.t1-w.t0)*e;if(w.k>=1){h.tw=null;if(w.then)w.then()}}
      else{const r=Math.hypot(h.p.x,h.p.z);if(r>14.9){h.p.multiplyScalar(14.9/r)}if(r<2.6){h.p.multiplyScalar(2.6/(r||.01))}lect.forEach(l=>{const d=h.p.clone().sub(l.g.position);d.y=0;if(d.length()<1.05)h.p.copy(l.g.position).add(d.setLength(1.05)).setY(0)})}
      const bob=calm?0:Math.sin(t*9)*.025*Math.min(1,h.vel.length()/4);cam.position.set(h.p.x,1.72+bob,h.p.z);cam.rotation.set(h.pitch,-h.yaw,0);
      if(!calm){rings.forEach((m,i)=>{m.rotation.x+=dt*(.12+.06*i);m.rotation.y+=dt*(.18-.05*i)});lect.forEach((l,i)=>{l.mini.rotation.y=t*.45;l.mini.position.y=1.62+Math.sin(t*1.4+i)*.045});fly.forEach(b=>{const a=b.o+t*b.s;b.g.position.set(Math.cos(a)*b.r,b.h+Math.sin(t*.7+b.o)*.5,Math.sin(a)*b.r);b.g.rotation.y=-a;const k=.35+.4*Math.sin(t*5+b.o);b.w[0].rotation.z=-k;b.w[1].rotation.z=k})}
    }};
  h.go=(p,yaw,pitch=0,then)=>{const dy=Math.atan2(Math.sin(yaw-h.yaw),Math.cos(yaw-h.yaw)),d=h.p.distanceTo(p);h.vel.set(0,0,0);h.tw={p0:h.p.clone(),p1:p.clone().setY(0),y0:h.yaw,dy,t0:h.pitch,t1:pitch,k:calm?1:0,d:clamp(d/8+Math.abs(dy)/3,.35,1.8),then}};
  h.bay=(i,then)=>{const a=i*STEP,hf=Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect),d=clamp(2.6/Math.tan(hf),5.7,9);h.go(at(a,R-.35-d),a,Math.atan(1.55/d),then)};
  h.lectern=(id)=>{const l=lect[CH.findIndex(c=>c.id===id)];h.go(at(l.a,RL-2.4),l.a,-.02)};
  return h;
}

/* ---------- interactions de la rotonde ---------- */
const rc=new T3.Raycaster(),nd=new T3.Vector2();
function aim(e,cam){const r=renderer.domElement.getBoundingClientRect();nd.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(nd,cam)}
function hallPick(e){aim(e,hall.cam);const H=rc.intersectObjects([...hall.covers,...hall.hits,hall.fl],false)[0];if(!H)return null;const u=H.object.userData;if(u.ch)return{ch:u.ch};if(u.arbre)return{arbre:1};if(H.object===hall.fl)return{pt:H.point};
  if(u.ids){const k=Math.floor(H.faceIndex/2);return{id:u.ids[k],bay:u.bay,m:H.object,k,dist:H.distance}}
  const C=rc.intersectObject(hall.covers[u.bay],false)[0];if(C){const k=Math.floor(C.faceIndex/2);return{id:C.object.userData.ids[k],bay:u.bay,m:C.object,k,dist:C.distance}}return{bay:u.bay,dist:H.distance}}
function hallHover(e){
  const h=hallPick(e),g=hall.glow;g.visible=false;let s='';
  if(h&&h.id&&h.dist<9.5){const p=h.m.geometry.attributes.position,q=h.k*4,a=V().fromBufferAttribute(p,q),b=V().fromBufferAttribute(p,q+1),c=V().fromBufferAttribute(p,q+2);g.scale.set(b.x-a.x+.05,c.y-a.y+.05,1);g.position.set((a.x+b.x)/2,(a.y+c.y)/2,.32);h.m.localToWorld(g.position);g.rotation.set(-.095,h.m.parent.rotation.y,0,'YXZ');g.visible=true;s=`<b>${esc(T[h.id].name)}</b><br>${esc(T[h.id].mur)}`}
  else if(h&&h.ch){const c=CH.find(x=>x.id===h.ch);s=`<b>${esc(c.titre)}</b><br>${esc(c.lieu)}. Clique pour entrer dans le livre.`}
  else if(h&&h.arbre)s='<b>L\'arbre des chemins</b><br>162 lueurs, une par outil. Clique pour voir ce qui dépend de quoi.';
  else if(h&&h.bay!=null)s=`<b>${esc(BR[ORDER[h.bay]].name)}</b><br>${esc(BR[ORDER[h.bay]].q)}`;
  tip.innerHTML=s;tip.hidden=!s;renderer.domElement.style.cursor=s||(h&&h.pt)?'pointer':'grab';
}
function hallClick(e){const h=hallPick(e);if(!h)return;
  if(h.arbre)location.hash='#etoiles';
  else if(h.ch)location.hash='#chapitre-'+h.ch;
  else if(h.id&&h.dist<9.5)location.hash=(CH.some(c=>c.id===h.id)?'#chapitre-':'#livre-')+h.id;
  else if(h.bay!=null)hall.bay(h.bay);
  else if(h.pt){const p=h.pt.clone();p.y=0;const r=Math.hypot(p.x,p.z);if(r>14.6)p.multiplyScalar(14.6/r);hall.go(p,Math.atan2(p.x-hall.p.x,-(p.z-hall.p.z)),0)}
}
/* un livre s'ouvre : le problème à gauche, la démo à droite */
let opener=null;
function openBook(id){
  const t=T[id],f=FI[id],c=CH.find(x=>x.id===id);M.reset();opener=document.activeElement;keys={};
  const d=document.createElement('div');d.className='mo-book';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',t.name);
  d.innerHTML=`<div class="mo-pages"><button class="btn mo-x" type="button" aria-label="Refermer le livre">Refermer</button><div class="mo-l"><p class="lvl">${esc(BR[t.br].name)} · ${esc(LV[t.lv])}</p><h2>${esc(t.name)}</h2><h3>La galère</h3><p>${esc(t.mur)}</p><h3>L'idée</h3><p>${f.phrase}</p><h3>Ça sert à</h3><p>${esc(t.res)}</p><div class="btns">${c?`<a class="btn pri" href="#chapitre-${id}">Entrer dans le livre en 3D</a>`:''}<a class="btn" href="#outil-${id}">Lire la fiche complète</a><button class="btn mo-ok" type="button"></button></div></div><div class="mo-r"><h3>À toi de jouer</h3><p class="essai">${f.essai}</p><div id="dm"></div></div></div>`;
  root.append(d);const ok=d.querySelector('.mo-ok'),pt=()=>{const on=A.done().has(id);ok.textContent=on?'✓ Compris':"J'ai compris";ok.setAttribute('aria-pressed',on)};pt();
  ok.addEventListener('click',()=>{A.toggle(id);pt();hall.dirty=true});d.querySelector('.mo-x').addEventListener('click',closeBook);d.addEventListener('click',e=>{if(e.target===d)closeBook()});
  try{f.demo(d.querySelector('#dm'),M)}catch(e){d.querySelector('#dm').textContent='La démo n\'a pas pu se charger.'}
  d.querySelector('.mo-x').focus();
}
function closeBook(){const d=root&&root.querySelector('.mo-book');if(!d)return;d.remove();M.reset();if(hall&&hall.dirty){hall.redraw();hall.dirty=false;prog()}if(opener&&opener.isConnected)opener.focus()}

/* ---------- manette tactile et clavier ---------- */
let joy=null,hov=null;
const KEY={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'tl',ArrowRight:'tr',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ShiftLeft:'run',Space:'saut'};
function onKey(e){if(!root||dort)return;const dn=e.type==='keydown';if(e.key==='Escape'&&dn){if(root.querySelector('.mo-book'))closeBook();else if(cur&&'esc' in cur){if(cur.esc)location.hash=cur.esc}else if(cur===hall)location.hash='#ile';else location.hash=cur===ile?'#galaxie':retour()[0];return}
  if(dn&&e.code==='KeyN'&&cur&&cur.seme&&!e.repeat&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();cur.seme();return}
  if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)&&document.activeElement.type!=='button'||root.querySelector('.mo-book'))return;const k=KEY[e.code];if(k&&(cur===hall||cur&&cur.walk)){keys[k]=dn;e.preventDefault()}}
function onDown(e){renderer.domElement.setPointerCapture(e.pointerId);if(ptr&&ptr.id!==e.pointerId)return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,m:0}}
function onMove(e){if(!ptr){if(e.pointerType==='mouse'){if(cur===hall)hov=e;else if(cur&&cur.hover)cur.hover(e)}return}if(e.pointerId!==ptr.id)return;const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;ptr.x=e.clientX;ptr.y=e.clientY;ptr.m+=Math.abs(dx)+Math.abs(dy);if(ptr.m<7)return;
  if(cur===hall){hall.tw=null;const k=e.pointerType==='mouse'?.0032:.0052;hall.yaw-=dx*k;hall.pitch=clamp(hall.pitch+dy*k,-1.1,1.25)}else if(cur&&cur.o){if(cur.stop)cur.stop();cur.o.th-=dx*.006;cur.o.ph=clamp(cur.o.ph-dy*.005,cur.o.p0||.12,cur.o.p1||1.45)}else if(cur&&cur.drag)cur.drag(dx,dy,e.pointerType==='mouse')}
function onUp(e){if(!ptr||e.pointerId!==ptr.id)return;const m=ptr.m;ptr=null;if(m<7&&e.type==='pointerup'){if(cur===hall)hallClick(e);else if(cur&&cur.click){aim(e,cur.cam);cur.click(rc)}}}
function onWheel(e){if(cur&&cur.wheel){cur.wheel(e);e.preventDefault();return}if(cur&&cur.o){if(cur.stop)cur.stop();cur.o.d=clamp(cur.o.d*Math.exp(e.deltaY*.001),cur.o.d0||5,cur.o.d1||45);e.preventDefault()}else if(cur===hall){hall.tw=null;hall.p.add(V(Math.sin(hall.yaw),0,-Math.cos(hall.yaw)).multiplyScalar(-Math.sign(e.deltaY)*.6));e.preventDefault()}}

/* ---------- cycle de vie ---------- */
const ways=()=>`<label class="mo-go"><span>Aller à</span><select id="mogo"><option value="">Choisis un endroit</option><option value="p">Mon parcours</option><optgroup label="Entrer dans un livre">${CH.map(c=>`<option value="c:${c.id}">${esc(c.titre)}</option>`).join('')}</optgroup>${window.CARTE.families.map(f=>`<optgroup label="${esc(f[1])}">${ORDER.map((b,i)=>BR[b].fam===f[0]?`<option value="b:${i}">${esc(BR[b].name)}</option>`:'').join('')}</optgroup>`).join('')}</select></label>`;
const qual=()=>`<label class="mo-go mo-q3"><span>Image</span><select aria-label="Qualité de l'image">${[['auto','Automatique'],['2','Belle'],['1','Équilibrée'],['0','Fluide']].map(([v,l])=>`<option value="${v}"${K.Q.mode===v?' selected':''}>${l}</option>`).join('')}</select></label>`;
const qbind=()=>{const s=hud.querySelector('.mo-q3 select');s.addEventListener('change',()=>{K.Q.set(s.value);size();cur.fresh=3})};
const prog=()=>{const e=hud&&hud.querySelector('.mo-n');if(e)e.textContent=`${A.done().size} livres compris sur 162`};
function mount(){
  if(root)return;root=document.createElement('div');root.className='mo';root.innerHTML='<div class="mo-hud"></div><div class="mo-main"><div class="mo-stage"><div class="mo-tip" hidden></div><div class="mo-joy" aria-hidden="true"><i></i></div><p class="mo-help"></p><div class="mo-o"><button type="button" data-carnet aria-label="Carnet" title="Carnet (C)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18M12.5 8h3.5M12.5 12h3.5"/></svg></button><button type="button" data-son aria-label="Son"></button><button type="button" data-plein aria-label="Plein écran" hidden></button></div><div class="mo-fade"></div></div><aside class="mo-panel" hidden></aside></div>';document.body.append(root);document.documentElement.style.overflow='hidden';
  stage=root.querySelector('.mo-stage');panel=root.querySelector('.mo-panel');hud=root.querySelector('.mo-hud');tip=root.querySelector('.mo-tip');
  renderer=new T3.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T3.PCFSoftShadowMap;renderer.toneMapping=T3.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const c=renderer.domElement;c.setAttribute('role','img');c.tabIndex=0;stage.prepend(c);c.addEventListener('contextmenu',e=>e.preventDefault());c.addEventListener('pointerdown',onDown);c.addEventListener('pointermove',onMove);c.addEventListener('pointerup',onUp);c.addEventListener('pointercancel',onUp);c.addEventListener('pointerleave',()=>{tip.hidden=true;if(hall)hall.glow.visible=false});c.addEventListener('wheel',onWheel,{passive:false});
  addEventListener('keydown',onKey);addEventListener('keyup',onKey);
  const J=root.querySelector('.mo-joy'),k=J.firstChild;let jid=null;const mv=e=>{const r=J.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y));joy={x:x/l,y:y/l};k.style.transform=`translate(${joy.x*34}px,${joy.y*34}px)`};
  J.addEventListener('pointerdown',e=>{jid=e.pointerId;J.setPointerCapture(jid);mv(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===jid)mv(e)});['pointerup','pointercancel'].forEach(n=>J.addEventListener(n,()=>{jid=null;joy=null;k.style.transform=''}));
  const so=root.querySelector('[data-son]'),pl=root.querySelector('[data-plein]'),S=window.SON,IC=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,ps=()=>{const v=S.on();so.innerHTML=IC(v?'M4 9v6h4l5 4V5L8 9H4M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12':'M4 9v6h4l5 4V5L8 9H4M17 9.5l5 5M22 9.5l-5 5');so.setAttribute('aria-pressed',v);so.title=v?'Couper le son':'Remettre le son'};ps();so.addEventListener('click',()=>{S.regle(!S.on());ps();renderer.domElement.focus({preventScroll:true})});
  if(document.fullscreenEnabled){pl.hidden=false;const pp=()=>{const v=!!document.fullscreenElement;pl.innerHTML=IC(v?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');pl.title=v?'Quitter le plein écran':'Plein écran'};pp();mount.fs=pp;document.addEventListener('fullscreenchange',pp);pl.addEventListener('click',()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});renderer.domElement.focus({preventScroll:true})})}
  root.querySelector('[data-carnet]').addEventListener('click',()=>A.CARNET.ouvre());
  mount.ro=new ResizeObserver(size);mount.ro.observe(stage);last=performance.now();raf=requestAnimationFrame(loop);
}
function size(){if(!renderer||!cur)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;K.resize(renderer,w,h);cur.cam.aspect=w/h;cur.cam.fov=cur.fov||(w<h?74:62);cur.cam.updateProjectionMatrix();draw(0)}
let fr=0;function draw(dt){const t=performance.now()/1000;K.U.t.value=calm?0:t%3600;if(hov){if(cur===hall)hallHover(hov);hov=null}cur.tick(dt,t);if(cur.o){const o=cur.o,z=o.d*(cur.cam.aspect<1?1.25:1);cur.cam.position.set(o.c.x+z*Math.sin(o.ph)*Math.sin(o.th),o.c.y+z*Math.cos(o.ph),o.c.z+z*Math.sin(o.ph)*Math.cos(o.th));cur.cam.lookAt(o.c)}const sm=renderer.shadowMap;sm.autoUpdate=false;fr++;if(cur.fresh>0||(!cur.still&&(K.Q.v===2||K.Q.v===1&&fr%3===0))){sm.needsUpdate=true;cur.fresh--}K.BD.v=cur.style??(cur===hall?.42:.62);K.BD.foc=cur.foc||(cur.o?cur.o.d:9);K.render(renderer,cur.sc,cur.cam)}
function loop(n){raf=requestAnimationFrame(loop);const raw=(n-last)/1000,dt=Math.min(.05,raw);last=n;if(!cur||dort||document.hidden||root.querySelector('.mo-book'))return;draw(dt);if(dt&&K.pace(Math.min(.2,raw)))size()}
function fade(fn){const f=root.querySelector('.mo-fade');f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),60)},calm?0:440)}
/* la couleur de la trame et le fond sonore annoncent l'endroit où l'on va */
const TRAME={fond:'#3d2a78',struc:'#a8741c',esp:'#1d4f9e',chg:'#a3253a',alea:'#2b7148',disc:'#18245c',appl:'#84302a'},FOND={fond:{vent:.8,grillons:.8},struc:{vent:1},esp:{oiseaux:.9,vent:.4},chg:{mer:.85,oiseaux:.15},alea:{oiseaux:1,vent:.3},disc:{vent:.5,grillons:.3},appl:{vent:.9}};
const decor=(id,hl)=>{const f=id?BR[T[id].br].fam:null;window.SON.lieu(f?FOND[f]:hl?{feu:.9,vent:.25}:{});window.AIR.volume(f?.3:hl?.55:.85);if(window.SON.on())window.AIR.joue(true)};
const retour=()=>de==='ile'?['#ile',"← La planète"]:['#monde','← La bibliothèque'];
function drop(){if(cur&&cur===ile)ile.sort();else if(cur&&cur!==hall){if(cur.end)cur.end();wipe(cur.sc)}M.reset();keys={};joy=null;ptr=null;tip.hidden=true;root.classList.remove('il-m','gal')}
/* l'univers : la galaxie, et les planètes que l'on a fondées */
function showUnivers(id){
  const X={root:()=>root,T3,K,V,calm,stage,hud,renderer,wipe,keys:()=>keys,joy:()=>joy};drop();const u=id?window.UNIVERS.planete(X,id):window.UNIVERS.galaxie(X);if(!u){location.hash='#galaxie';return}
  de='ile';cur=u;panel.hidden=true;root.classList.remove('ch');root.classList.add('il-m');root.classList.toggle('gal',!id);const g=matchMedia('(pointer:coarse)').matches;
  hud.innerHTML=`<span class="mo-n"></span><span class="il-b">${id&&u.mere?`<a class="btn" href="${window.NOTES.route(u.mere)}">← ${esc(A.CARNET.nomC(u.mere))}</a>`:''}${id?'<a class="btn" href="#galaxie">L\'univers</a>':''}${u.sat?'<button class="btn" type="button" data-sat>Satellites</button>':''}</span>${qual().replace('Automatique','Image auto')}`;qbind();const bs=hud.querySelector('[data-sat]');if(bs)bs.addEventListener('click',()=>u.sat());
  root.querySelector('.mo-help').textContent=id?g?'Touche le sol pour y aller. Glisse pour regarder, pince pour prendre de la hauteur.':'Clique sur le sol ou marche avec les flèches. Espace pour sauter, N pour planter une idée, C pour le carnet.':g?'Touche une planète. Glisse pour tourner autour de la galaxie.':'Choisis une planète. Glisse pour tourner autour de la galaxie, molette pour approcher.';
  renderer.domElement.setAttribute('aria-label',id?'Ta planète en 3D. Le carnet, touche C, contient toutes ses notes en texte.':'La galaxie de tes savoirs en 3D. Chaque planète est aussi un bouton.');renderer.toneMappingExposure=1.05;u.entre();size();renderer.domElement.focus({preventScroll:true});window.MONDE.cur=cur}
/* l'île : la porte d'entrée */
function showIle(){
  drop();de='ile';if(!ile)ile=window.ILE.build({root:()=>root,T3,K,V,box,cyl,ball,person,calm,A,stage,hud,renderer,label,wipe,keys:()=>keys,joy:()=>joy});cur=ile;panel.hidden=true;root.classList.remove('ch');root.classList.add('il-m');
  const due=A.due();
  hud.innerHTML=`<span class="mo-n"></span><span class="il-b"><a class="btn" href="#galaxie">L'univers</a><a class="btn" href="#parcours">Parcours</a><a class="btn" href="#etoiles">La carte</a>${due?`<a class="btn" href="#reviser">Réviser (${due})</a>`:''}<button class="btn" type="button" data-sat>Satellites</button><button class="btn" type="button" data-moi>Moi</button></span><label class="mo-go"><span>Aller à</span><select id="mogo"><option value="">Aller à…</option><option value="biblio">La bibliothèque</option><option value="robot">Le robot</option><option value="port">Le port</option><option value="phare">Le phare de la face cachée</option><optgroup label="Les piliers">${window.CARTE.families.map(f=>`<option value="p:${f[0]}">${esc(f[1])}</option>`).join('')}</optgroup>${window.CARTE.families.map(f=>`<optgroup label="${esc(f[1])}">${window.ILE.Q.map((q,i)=>q.f===f[0]?`<option value="${i}">${q.n}</option>`:'').join('')}</optgroup>`).join('')}<optgroup label="La frontière">${window.ILE.Q.map((q,i)=>q.f==='front'?`<option value="${i}">${q.n}</option>`:'').join('')}</optgroup></select></label>${qual().replace('Automatique','Image auto')}`;qbind();
  const s=hud.querySelector('#mogo');s.addEventListener('change',()=>{const v=s.value;s.value='';if(v)fade(()=>ile.aller(v));renderer.domElement.focus({preventScroll:true})});hud.querySelector('[data-moi]').addEventListener('click',()=>ile.moi());hud.querySelector('[data-sat]').addEventListener('click',()=>ile.sat());
  root.querySelector('.mo-help').textContent=matchMedia('(pointer:coarse)').matches?'Touche le sol ou un point d\'interrogation pour y aller. Glisse pour regarder, pince pour voir la planète entière.':'Clique sur le sol ou un point d\'interrogation pour y aller, ou marche avec les flèches. Espace pour sauter, N pour planter une idée, molette pour voir la planète entière.';
  renderer.domElement.setAttribute('aria-label','Une petite planète en 3D parsemée de questions. Le menu « Aller à » permet de rejoindre chacune sans la souris.');renderer.toneMappingExposure=1.02;ile.entre();size();window.MONDE.cur=cur;renderer.domElement.focus({preventScroll:true});
}
function showHall(){
  drop();de='monde';const sg=[...A.done()].sort().join();if(!hall)hall=buildHall();else if(sg!==hall.sg)hall.redraw();hall.sg=sg;cur=hall;cur.fresh=3;panel.hidden=true;root.classList.remove('ch');
  hud.innerHTML=`<a class="btn" href="#ile">← La planète</a><b class="mo-t">La Grande Bibliothèque</b><a class="btn" href="#etoiles">La carte</a>${ways()}<span class="mo-n"></span>${qual()}`;prog();qbind();
  const s=hud.querySelector('#mogo');s.addEventListener('change',()=>{const v=s.value;s.value='';if(!v)return;if(v==='p'){location.hash='parcours';return}if(v[0]==='c')hall.lectern(v.slice(2));else hall.bay(+v.slice(2));renderer.domElement.focus({preventScroll:true})});
  root.querySelector('.mo-help').textContent=matchMedia('(pointer:coarse)').matches?'Touche un livre, une étagère ou le sol. Glisse pour regarder.':'Clique sur un livre, une étagère ou le sol. Glisse pour regarder, flèches ou ZQSD pour marcher.';
  renderer.domElement.setAttribute('aria-label','Bibliothèque ronde en 3D. Le menu « Aller à » permet de s\'y déplacer sans la souris.');renderer.toneMappingExposure=1.12;size();renderer.domElement.focus({preventScroll:true});
}
function showChapter(id){
  drop();const C=CH.find(c=>c.id===id),t=T[id],f=FI[id];root.classList.add('ch');root.querySelector('.mo-help').textContent='Glisse pour tourner autour de la scène, molette pour zoomer.';
  hud.innerHTML=`<a class="btn" href="${retour()[0]}">${retour()[1]}</a><b class="mo-t">${esc(C.titre)}</b><span class="mo-n">${esc(C.lieu)}</span>${qual()}`;qbind();
  panel.hidden=false;panel.innerHTML=`${A.P&&A.P.pas(id)?A.P.barre(id):''}<div class="mo-sc"><p class="mo-st">${C.recit}</p><p class="mo-q">${C.defi}</p><div class="mo-c"></div><div class="mo-f" role="status"></div></div>`;panel.scrollTop=0;
  const sc=new T3.Scene(),cam=new T3.PerspectiveCamera(50,1,.1,400),fb=panel.querySelector('.mo-f');
  const ui={box:panel.querySelector('.mo-c'),say(h,k){fb.innerHTML=h?`<p class="${k||''}">${h}</p>`:''},
    win(h){if(ui.won)return;ui.won=true;try{const s=new Set(JSON.parse(localStorage.getItem('carte-monde')||'[]'));s.add(id);localStorage.setItem('carte-monde',JSON.stringify([...s]))}catch(e){}
      const d=document.createElement('div');d.className='mo-win';d.innerHTML=`<h2>L'outil que tu viens de réinventer : ${esc(t.name)}</h2><p>${h}</p><p>${f.phrase}</p><div class="btns"><button class="btn pri mo-ok" type="button"></button><a class="btn" href="#outil-${id}">Lire la fiche</a><a class="btn" href="${retour()[0]}">Retour ${de==='ile'?"sur la planète":'à la bibliothèque'}</a></div>`;panel.querySelector('.mo-sc').append(d);
      const ok=d.querySelector('.mo-ok'),pt=()=>{const on=A.done().has(id);ok.textContent=on?'✓ Compris':"J'ai compris";ok.setAttribute('aria-pressed',on)};pt();ok.addEventListener('click',()=>{A.toggle(id);pt()});if(A.P&&A.P.pas(id)){d.querySelector('.btns').hidden=true;const z=document.createElement('div');z.className='mo-quiz';d.append(z);A.P.quiz(z,id)}d.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}};
  const sun=(x,y,z,o={})=>{sc.background=new T3.Color(o.sky??0xbfe0f2);if(o.fog)sc.fog=new T3.Fog(o.fogc??o.sky??0xbfe0f2,...o.fog);K.env(renderer,sc);if(!o.nosky)K.sky(sc,{top:o.top??0x3f8fd0,bot:o.sky??0xbfe0f2,sun:V(x,y*.55,z),stars:o.stars,clouds:o.clouds});sc.add(new T3.HemisphereLight(o.h1??0xe6f2ff,o.h2??0xb89a6a,(o.hi??1.5)*.42));const s=new T3.DirectionalLight(o.c??0xffeccb,(o.i??2.4)*1.45);s.position.set(x,y,z);s.castShadow=!o.noShadow;s.shadow.mapSize.set(2048,2048);const r=o.r||18;Object.assign(s.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:90});s.shadow.normalBias=.05;s.shadow.bias=-.0005;sc.add(s);return s};
  const r=C.build({T3,V,sc,cam,ui,M,mat,box,cyl,ball,person,line,label,clamp,HEX,sun,wipe,calm,K});
  cur={sc,cam,fov:50,fresh:4,...r};renderer.toneMappingExposure=.95;renderer.domElement.setAttribute('aria-label',`Scène 3D : ${C.titre}. Les commandes sont dans le panneau.`);size();window.MONDE.cur=cur;
}
function go(id,kind){const li=kind==='planete'?null:id,un=kind==='ile'||kind==='galaxie'||kind==='planete';const first=!root;try{mount()}catch(e){console.error("3D",e);unmount();return false}const f=()=>kind==='galaxie'?showUnivers():kind==='planete'?showUnivers(id):kind==='ile'?showIle():id?(kind?window.LIVRES.show(id):showChapter(id)):showHall();if(first){f();const v=root.querySelector('.mo-fade');v.classList.add('on','net');requestAnimationFrame(()=>requestAnimationFrame(()=>{v.classList.remove('net');v.classList.remove('on')}))}else{root.querySelector('.mo-fade').style.setProperty('--fc',li?TRAME[BR[T[li].br].fam]:un?'#0d1130':'#5a1f2b');window.SON.trame();fade(()=>{if(root)f()})}decor(li,!li&&!un);closeBook();return true}
function unmount(){if(!root)return;window.SON.arrete();window.AIR.pause();if(mount.fs)document.removeEventListener('fullscreenchange',mount.fs);cancelAnimationFrame(raf);if(mount.ro)mount.ro.disconnect();if(renderer){drop();if(hall)wipe(hall.sc);hall=null;if(ile){wipe(ile.sc);ile=null}cur=null;renderer.dispose();renderer.forceContextLoss()}removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);root.remove();root=null;renderer=null;K.free();document.documentElement.style.overflow=''}
const CH=[];
return{go,unmount,retour,veille:v=>{dort=v},ile:()=>ile,CH,rend:()=>renderer,ctx(){drop();root.classList.add('ch');panel.hidden=false;panel.scrollTop=0;return{panel,hud,renderer,qual,qbind,root,asp:()=>stage.clientWidth/Math.max(1,stage.clientHeight)}},set(c){cur={fresh:4,...c};size();window.MONDE.cur=cur},line,label,wipe,clamp,calm,add:c=>CH.push(c),hall:()=>hall,open:openBook,box,cyl,ball,person,V,HEX};
})();
