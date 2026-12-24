/* Moteur de rendu du monde 3D : matériaux, ciel, eau, herbe, lueurs, modèles fusionnés, qualité automatique. */
window.RENDU=(()=>{
const T3=window.THREE,V=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z),U={t:{value:0}};
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}`;

/* ---------- qualité : 0 fluide, 1 équilibrée, 2 belle ---------- */
let mode='auto';try{mode=localStorage.getItem('carte-3d-q')||'auto'}catch(e){}
const coarse=matchMedia('(pointer:coarse)').matches;
let q=mode==='auto'?(coarse?1:2):+mode;
const Q={get v(){return q},get mode(){return mode},set(m){mode=m;q=m==='auto'?(coarse?1:2):+m;try{localStorage.setItem('carte-3d-q',m)}catch(e){}acc=n=0},drop(){if(q>0)q--}};
/* en automatique : deux mesures lentes de suite pour baisser (le chargement d'un monde n'est pas une machine lente), et l'on remonte une fois quand tout va bien */
let lent=0,bon=0,essai=1;
let acc=0,n=0;
function pace(dt){if(mode!=='auto')return false;acc+=dt;n++;if(n<50)return false;const m=acc/n,haut=coarse?1:2;acc=n=0;if(m>.034){bon=0;if(q>0&&++lent>1){lent=0;Q.drop();return true}return false}lent=0;bon=m<.019?bon+1:0;if(q<haut&&essai&&bon>7){essai--;bon=0;q++;return true}return false}

/* ---------- matériaux ---------- */
const mats={};
function grain(m,o=.16,sc=1.6){m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;\n'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>\nfloat gr=n2(vec2(vW.x+vW.z*.7,vW.y)*${sc.toFixed(2)}*vec2(1.,5.))*.6+n2((vW.xz+vW.y)*${(sc*4).toFixed(2)})*.4;diffuseColor.rgb*=${(1-o/2).toFixed(3)}+${o.toFixed(3)}*gr;`)};m.customProgramCacheKey=()=>'g'+o+'_'+sc;return m}
const std=o=>grain(new T3.MeshStandardMaterial({roughness:.72,metalness:0,envMapIntensity:.42,...o}),.14);
const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=Object.assign(std({color:c,...o}),{userData:{plain:!Object.keys(o).length}}))};
let VM=null;const vmat=()=>VM||(VM=std({vertexColors:true}));

/* ---------- géométries : boîte aux arêtes adoucies, fusion ---------- */
const RB={};
function rbox(w,h,d,b){b=b??Math.min(.07,w*.22,h*.22,d*.22);const k=[w,h,d,b].map(v=>v.toFixed(3)).join();if(RB[k])return RB[k];
  const g=new T3.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,N=g.attributes.normal,H=[w/2,h/2,d/2];
  for(let i=0;i<p.count;i++){const a=[p.getX(i),p.getY(i),p.getZ(i)],e=a.map(v=>Math.abs(v)>.4?Math.sign(v):0),L=Math.hypot(...e)||1,c=a.map((v,j)=>Math.sign(v)*(H[j]-b)+e[j]/L*b);p.setXYZ(i,...c);const f=[N.getX(i),N.getY(i),N.getZ(i)];const cnt=e.filter(Boolean).length;if(cnt>1)N.setXYZ(i,e[0]/L,e[1]/L,e[2]/L);else N.setXYZ(i,...f)}
  return RB[k]=g}
function fuse(list){let nv=0;const P=[];list.forEach(({g,m,c})=>{const x=g.index?g.toNonIndexed():g;P.push([x,m,c]);nv+=x.attributes.position.count});
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3),v=V(),nm=new T3.Matrix3(),k=new T3.Color();let o=0;
  P.forEach(([g,m,c])=>{nm.getNormalMatrix(m);k.set(c);const a=g.attributes.position,b=g.attributes.normal;for(let i=0;i<a.count;i++,o+=3){v.fromBufferAttribute(a,i).applyMatrix4(m).toArray(pos,o);v.fromBufferAttribute(b,i).applyMatrix3(nm).normalize().toArray(nor,o);col[o]=k.r;col[o+1]=k.g;col[o+2]=k.b}});
  const r=new T3.BufferGeometry();r.setAttribute('position',new T3.BufferAttribute(pos,3));r.setAttribute('normal',new T3.BufferAttribute(nor,3));r.setAttribute('color',new T3.BufferAttribute(col,3));return r}
/* remplace tous les objets fixes d'un groupe par un seul */
function bake(root,skip=[]){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),L=[],del=[];const S=new Set(skip);
  (function go(o){if(S.has(o))return;o.children.forEach(go);if(o.isMesh&&!o.isInstancedMesh&&o.visible&&o.material.userData&&o.material.userData.plain&&!o.children.length&&!o.userData.keep){L.push({g:o.geometry,m:new T3.Matrix4().multiplyMatrices(inv,o.matrixWorld),c:o.material.color});del.push(o)}})(root);
  if(!L.length)return null;const m=new T3.Mesh(fuse(L),vmat());m.castShadow=m.receiveShadow=true;del.forEach(o=>o.parent.remove(o));root.add(m);return m}
const MC={};
/* modèle fusionné et mis en cache : une seule passe de dessin par objet */
function model(key,make){if(!MC[key]){const g=new T3.Group();make(g);const b=bake(g);MC[key]=b.geometry}const m=new T3.Mesh(MC[key],vmat());m.castShadow=m.receiveShadow=true;m.userData.shared=true;return m}
const put=(g,ge,c,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const m=new T3.Mesh(ge,mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m);return m};
const SPH=new T3.SphereGeometry(1,20,16),ICO=new T3.IcosahedronGeometry(1,2);
const lathe=(p,n=22)=>new T3.LatheGeometry(p.map(a=>new T3.Vector2(a[0],a[1])),n);

function person(c,hat){const g=new T3.Group();g.add(model('p'+c+'_'+hat,q=>{
  put(q,lathe([[0,0],[.33,0],[.36,.05],[.3,.35],[.22,.72],[.17,.95],[.1,1.03],[0,1.04]]),c);put(q,lathe([[.345,0],[.375,.03],[.36,.1],[.33,.1]]),0xf2ead6);
  const d=new T3.Color(c).multiplyScalar(.72).getHex();put(q,new T3.TorusGeometry(.13,.045,8,18),d,0,1.0,0).rotation.x=Math.PI/2;
  put(q,SPH,0xe8b88f,0,1.24,0,.205,.215,.2);put(q,SPH,0x4a2f1c,0,1.3,-.035,.215,.2,.2);[-.075,.075].forEach(x=>put(q,SPH,0x1a1410,x,1.26,.19,.024,.032,.016));put(q,SPH,0xdba077,0,1.215,.2,.025);[-.12,.12].forEach(x=>put(q,SPH,0xe59a7e,x,1.2,.165,.035,.022,.012));
  [-1,1].forEach(s=>{const a=put(q,new T3.CapsuleGeometry(.06,.36,4,10),c,s*.25,.74,.05);a.rotation.set(-.25,0,s*.42);put(q,SPH,0xe8b88f,s*.345,.53,.11,.06);put(q,SPH,0x3a2a1e,s*.12,.03,.17,.09,.06,.14)});
  if(hat!=null){put(q,lathe([[0,.02],[.33,.0],[.34,.03],[.2,.06],[.17,.22],[.12,.27],[0,.28]]),hat,0,1.38,0);put(q,new T3.TorusGeometry(.185,.022,6,20),0xf2ead6,0,1.45,0).rotation.x=Math.PI/2}}));return g}
function house(c,s=1){const m=model('h'+c,g=>{const w=0xf6ecd6,W=0x7a4d2b;put(g,rbox(1.1,.85,1),w,0,.5,0);put(g,rbox(1.2,.14,1.1),0x9c9484,0,.07,0);
  const sh=new T3.Shape();sh.moveTo(-.72,0);sh.lineTo(0,.72);sh.lineTo(.72,0);sh.lineTo(.62,-.06);sh.lineTo(0,.56);sh.lineTo(-.62,-.06);const r=new T3.ExtrudeGeometry(sh,{depth:1.26,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1});put(g,r,c,0,.95,-.63);
  const t=new T3.Shape();t.moveTo(-.55,0);t.lineTo(0,.52);t.lineTo(.55,0);put(g,new T3.ExtrudeGeometry(t,{depth:.98,bevelEnabled:false}),w,0,.92,-.49);
  put(g,rbox(.26,.46,.06),W,0,.36,.5);put(g,SPH,0xf2b705,.08,.36,.545,.022);[-.35,.35].forEach(x=>{put(g,rbox(.24,.26,.05),W,x,.58,.5);put(g,rbox(.17,.19,.05),0xffe09a,x,.58,.515)});put(g,new T3.CylinderGeometry(.1,.1,.05,14),0xffe09a,0,1.12,.49).rotation.x=Math.PI/2;
  put(g,rbox(.17,.5,.17),0xa5523f,.33,1.42,-.2);put(g,rbox(.22,.06,.22),0x9c9484,.33,1.68,-.2)});m.scale.setScalar(s);return m}
function tree(kind=0,s=1){const m=model('t'+kind,g=>{put(g,new T3.CylinderGeometry(.09,.17,.95,9),0x6d4a2d,0,.45,0);const rn=(i)=>Math.abs(Math.sin(i*12.98+kind*3.1)*43758.5)%1;
  if(kind<3){const C=[[0x5f9a3c,0x79b34a,0x4d8433],[0xc77f2a,0xdf9c35,0xb0652a],[0xe58fa6,0xf2b3c1,0xd57790]][kind];for(let i=0;i<8;i++){const a=i*2.4,r=i?.38:0;const ge=ICO.clone(),p=ge.attributes.position;for(let j=0;j<p.count;j++){const f=1+.13*Math.sin(p.getX(j)*7+i)*Math.cos(p.getZ(j)*6+p.getY(j)*5);p.setXYZ(j,p.getX(j)*f,p.getY(j)*f,p.getZ(j)*f)}ge.computeVertexNormals();put(g,ge,C[i%3],Math.cos(a)*r,1.35+(i?(rn(i)-.35)*.62:.12),Math.sin(a)*r,.4+rn(i+9)*.14)}}
  else{const C=kind===4?[0xdfeaf0,0x4d7f63]:[0x3f7a45,0x32683a];for(let i=0;i<4;i++){const r=.78-i*.17;put(g,lathe([[r,0],[r*.94,.05],[r*.5,.3],[0,.78]],12),0x35703f+(i%2)*0x040804,0,.55+i*.42,0);if(kind===4)put(g,lathe([[r*.8,.13],[r*.5,.31],[0,.8]],12),0xf4f8fa,0,.56+i*.42,0)}}});m.scale.setScalar(s);return m}
function car(c){return model('c'+c,g=>{const s=new T3.Shape();s.moveTo(-1.05,.22);s.lineTo(-1.08,.55);s.quadraticCurveTo(-1.05,.68,-.85,.7);s.lineTo(-.6,.74);s.quadraticCurveTo(-.4,1.12,-.1,1.13);s.lineTo(.28,1.12);s.quadraticCurveTo(.5,1.08,.68,.74);s.lineTo(1,.64);s.quadraticCurveTo(1.12,.58,1.1,.24);const o={bevelEnabled:true,bevelSize:.05,bevelThickness:.07,bevelSegments:3,curveSegments:10};put(g,new T3.ExtrudeGeometry(s,{depth:.8,...o}),c,0,0,-.4);
  const w=new T3.Shape();w.moveTo(-.48,.76);w.quadraticCurveTo(-.32,1.05,-.08,1.06);w.lineTo(.24,1.05);w.quadraticCurveTo(.42,1.02,.55,.76);put(g,new T3.ExtrudeGeometry(w,{depth:1.0,bevelEnabled:false}),0x233a52,0,0,-.5);
  [-.66,.66].forEach(x=>[-.46,.46].forEach(z=>{const t=put(g,new T3.CylinderGeometry(.25,.25,.17,20),0x17181c,x,.25,z);t.rotation.x=Math.PI/2;put(g,new T3.CylinderGeometry(.13,.13,.19,14),0xc9ccd2,x,.25,z).rotation.x=Math.PI/2}));[-.3,.3].forEach(z=>{put(g,SPH,0xfff0b8,1.12,.5,z,.06,.08,.1);put(g,SPH,0x8f1414,-1.1,.52,z,.04,.07,.1)})})}
function rock(i=0){return model('r'+i,g=>{const ge=new T3.IcosahedronGeometry(1,1),p=ge.attributes.position;for(let j=0;j<p.count;j++){const f=.8+.32*Math.abs(Math.sin(p.getX(j)*5.1+i*2)+Math.cos(p.getZ(j)*4.3+p.getY(j)*3.7+i))*.7;p.setXYZ(j,p.getX(j)*f,p.getY(j)*f*.75,p.getZ(j)*f)}ge.computeVertexNormals();put(g,ge,[0x8f8a7f,0x9d978a,0x7e7a74][i%3],0,.25,0)})}
function column(){return model('col',g=>{put(g,rbox(1.1,.25,1.1),0xd8cdb4,0,.12,0);put(g,new T3.CylinderGeometry(.5,.55,.2,24),0xcabfa5,0,.34,0);const s=new T3.Shape();for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,r=.4-.035*Math.abs(Math.sin(a*8));s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const e=new T3.ExtrudeGeometry(s,{depth:4,bevelEnabled:false});e.rotateX(-Math.PI/2);put(g,e,0xe6dcc6,0,.42,0);put(g,new T3.CylinderGeometry(.58,.4,.3,24),0xcabfa5,0,4.55,0);put(g,rbox(1.2,.22,1.2),0xd8cdb4,0,4.8,0)})}

/* ---------- ciel ---------- */
function sky(sc,o={}){
  const u={top:{value:new T3.Color(o.top??0x3f8fd0)},bot:{value:new T3.Color(o.bot??0xdcefff)},sun:{value:(o.sun||V(-.5,.6,.4)).clone().normalize()},sc:{value:new T3.Color(o.sunc??0xfff0c0)},st:{value:o.stars||0},cl:{value:o.clouds??.7},t:U.t};
  const m=new T3.Mesh(new T3.SphereGeometry(o.r||160,32,20),new T3.ShaderMaterial({side:T3.BackSide,depthWrite:false,fog:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:NOISE+`varying vec3 d;uniform vec3 top,bot,sun,sc;uniform float st,cl,t;void main(){vec3 n=normalize(d);float h=clamp(n.y,0.,1.);vec3 c=mix(bot,top,pow(h,.55));float s=max(dot(n,sun),0.);c+=sc*(pow(s,900.)*6.+pow(s,24.)*.22+pow(s,4.)*.1);
    if(cl>0.&&n.y>.02){vec2 p=n.xz/(n.y+.18)*1.5+t*.008;float f=smoothstep(.5,.85,fb(p)+.12*n2(p*5.));c=mix(c,mix(bot,vec3(1.),.75)+sc*.08*pow(s,3.),f*cl*smoothstep(.02,.22,n.y));}
    if(st>0.){vec2 g=vec2(atan(n.x,n.z)*26.,n.y*38.);vec2 i=floor(g);float k=h2(i);vec2 q=fract(g)-.5-(vec2(h2(i+3.),h2(i+9.))-.5)*.7;float e=step(.8,k)*smoothstep(.09,.0,length(q))*(.6+.4*sin(t*2.+k*40.));c+=st*e*vec3(1.,.95,.85)*smoothstep(.0,.3,n.y);c+=st*.13*vec3(.5,.4,.9)*fb(n.xz*2.6+3.)*smoothstep(.1,.7,h);}
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));m.renderOrder=-1;m.frustumCulled=false;sc.add(m);return m}
/* ---------- sol, eau, herbe ---------- */
function ground(sc,c,o={}){const s=o.s||200,seg=o.hill?90:1,g=new T3.PlaneGeometry(s,s,seg,seg);g.rotateX(-Math.PI/2);if(o.hill){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z),k=T3.MathUtils.smoothstep(r,o.r0||15,(o.r0||15)+32);p.setY(i,k*o.hill*(.35+.65*Math.abs(Math.sin(x*.07+1.3)*Math.cos(z*.06))+.25*Math.sin(x*.21+z*.17)))}g.computeVertexNormals()}
  const m=new T3.MeshStandardMaterial({color:c,roughness:.95,envMapIntensity:.4}),c2=new T3.Color(o.c2??new T3.Color(c).multiplyScalar(.74)),c3=new T3.Color(o.c3??c);
  m.onBeforeCompile=q=>{q.uniforms.c2={value:c2};q.uniforms.c3={value:c3};q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 c2,c3;\n'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>\nfloat f1=fb(vW.xz*.22),f2=n2(vW.xz*3.1);diffuseColor.rgb=mix(diffuseColor.rgb,c2,smoothstep(.35,.75,f1)*.75);diffuseColor.rgb*=.9+.2*f2;diffuseColor.rgb=mix(diffuseColor.rgb,c3,smoothstep(${(o.y3??1e3).toFixed(1)},${((o.y3??1e3)+3).toFixed(1)},vW.y+f1*2.));`)};m.customProgramCacheKey=()=>'sol'+(o.y3||0);
  const me=new T3.Mesh(g,m);me.receiveShadow=true;sc.add(me);return me}
function water(sc,c=0x1f7fb8,s=220,y=0){const m=new T3.MeshStandardMaterial({color:c,roughness:.12,metalness:.1});m.onBeforeCompile=q=>{q.uniforms.t=U.t;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float t;\n'+NOISE+'float wv(vec2 p){return n2(p*.55+t*.28)+.5*n2(p*1.4-t*.4)+.2*n2(p*3.7+t*.7);}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec2 wp=vW.xz;float w0=wv(wp),wx=wv(wp+vec2(.12,0.))-w0,wz=wv(wp+vec2(0.,.12))-w0;normal=normalize((viewMatrix*vec4(normalize(vec3(-wx*2.2,1.,-wz*2.2)),0.)).xyz);').replace('#include <color_fragment>','#include <color_fragment>\nfloat ww=wv(vW.xz);diffuseColor.rgb*=.75+.4*ww;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.95,1.),smoothstep(1.28,1.45,ww)*.55);')};m.customProgramCacheKey=()=>'eau';
  const me=new T3.Mesh(new T3.PlaneGeometry(s,s),m);me.rotation.x=-Math.PI/2;me.position.y=y;me.receiveShadow=true;sc.add(me);return me}
function grass(sc,o={}){const N=Math.round((o.n||5000)*[.2,.5,1][q]),g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute([-.045,0,0,.045,0,0,.012,.55,.05,-.012,.55,.05,0,1,.16],3));g.setAttribute('normal',new T3.Float32BufferAttribute([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3));g.setIndex([0,1,2,0,2,3,3,2,4]);
  const m=new T3.MeshStandardMaterial({side:T3.DoubleSide,roughness:.9});m.onBeforeCompile=q=>{q.uniforms.t=U.t;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nuniform float t;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 ip=vec3(instanceMatrix[3].xyz);float sw=sin(t*1.7+ip.x*.6+ip.z*.45)+.5*sin(t*3.1+ip.x*1.9);transformed.x+=sw*.1*position.y*position.y;')};m.customProgramCacheKey=()=>'herbe';
  const I=new T3.InstancedMesh(g,m,N),d=new T3.Object3D(),c=new T3.Color(),r=o.rnd||Math.random,C=(o.c||[0x6f9f3d,0x8bb84d,0x5b8a35]);let i=0,tr=0;while(i<N&&tr++<N*6){const a=r()*7,R=(o.r0||7)+(o.r1||22)*Math.sqrt(r()),x=(o.x||0)+Math.cos(a)*R,z=(o.z||0)+Math.sin(a)*R;if(o.ok&&!o.ok(x,z))continue;d.position.set(x,o.y||0,z);d.rotation.set(0,r()*6,0);const s=(o.h||.45)*(.6+r()*.8);d.scale.set(1.2,s,1);d.updateMatrix();I.setMatrixAt(i,d.matrix);I.setColorAt(i++,c.set(C[Math.floor(r()*C.length)]).multiplyScalar(.85+r()*.3))}I.count=i;I.receiveShadow=true;I.frustumCulled=false;sc.add(I);return I}
function motes(sc,o={}){const N=o.n||160,r=o.rnd||Math.random,p=[];for(let i=0;i<N;i++)p.push((r()-.5)*(o.w||40),r()*(o.h||12),(r()-.5)*(o.w||40));const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:o.solid?T3.NormalBlending:T3.AdditiveBlending,uniforms:{t:U.t,c:{value:new T3.Color(o.c??0xffe2a0)},s:{value:o.s||90},f:{value:o.fall||0},H:{value:o.h||12}},vertexShader:'uniform float t,s,f,H;varying float a;void main(){vec3 p=position;p.x+=sin(t*.5+position.z)*.6;p.y=mod(p.y+sin(t*.6+position.x)*.4-f*t,H);vec4 q=modelViewMatrix*vec4(p,1.);a=.55+.45*sin(t*2.+position.x*9.);gl_PointSize=clamp(s/-q.z,1.,9.);gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c,a*smoothstep(.5,.05,d));\n#include <colorspace_fragment>\n}'});const P=new T3.Points(g,m);P.frustumCulled=false;sc.add(P);return P}

/* ---------- reflets d'ambiance ---------- */
let pm=null;const envs={};
function env(R,sc,a=0xdfeeff,b=0xa58a68,k='j'){if(!envs[k]){pm=pm||new T3.PMREMGenerator(R);const s=new T3.Scene();sky(s,{top:a,bot:0xffffff,r:50,clouds:.4});const f=new T3.Mesh(new T3.CircleGeometry(60,20),new T3.MeshBasicMaterial({color:b}));f.rotation.x=-Math.PI/2;f.position.y=-3;s.add(f);envs[k]=pm.fromScene(s,.03,.1,100).texture}sc.environment=envs[k]}

/* ---------- image finale : lueur, encre, trame de points, couleurs décalées ----------
   L'encre se lit dans la profondeur : 1/z est plan sur une surface plane, donc sa courbure ne révèle que contours et arêtes. */
const BD={v:1,foc:10};/* force du style, distance de mise au point */
let rt=null,b1,b2,b3,b4,fs,fc,mB,mG,mC;
function post(w,h){[rt,b1,b2,b3,b4].forEach(x=>x&&x.dispose());const o={type:T3.HalfFloatType,depthBuffer:false};rt=new T3.WebGLRenderTarget(w,h,{type:T3.HalfFloatType,samples:q>1?4:0});rt.depthTexture=new T3.DepthTexture(w,h,T3.UnsignedIntType);[b1,b2]=[0,0].map(()=>new T3.WebGLRenderTarget(w>>2||1,h>>2||1,o));[b3,b4]=[0,0].map(()=>new T3.WebGLRenderTarget(w>>4||1,h>>4||1,o));
  if(!fs){fs=new T3.Mesh(new T3.PlaneGeometry(2,2));fs.frustumCulled=false;fc=new T3.OrthographicCamera(-1,1,1,-1,0,1);const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(f,x)=>new T3.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D a;'+f,uniforms:{a:{value:null},...x}});
    mB=M('void main(){vec3 c=min(texture2D(a,u).rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.35,2.6,l),1.);}');mG=M('uniform vec2 d;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316;c+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}',{d:{value:new T3.Vector2()}});
    mC=M(`uniform sampler2D b,c,z;uniform vec2 px;uniform vec4 nf;uniform float k,foc,dp,bl;
float iz(vec2 p){float d=texture2D(z,p).x;return (nf.y-d*(nf.y-nf.x))/(nf.x*nf.y);}
void main(){vec2 e=px*dp*.62;float d0=iz(u),Z=1./d0;
  float lap=abs(iz(u+vec2(e.x,0.))+iz(u-vec2(e.x,0.))-2.*d0)+abs(iz(u+vec2(0.,e.y))+iz(u-vec2(0.,e.y))-2.*d0);
  float ink=smoothstep(.022,.075,lap/d0)*(1.-smoothstep(60.,190.,Z));
  float fl=smoothstep(foc*2.2,foc*9.,Z)+.35*(1.-smoothstep(foc*.12,foc*.4,Z));vec2 sp=vec2(px.x*dp*1.5*fl,-px.y*dp*.6*fl)*k;
  vec3 x=vec3(texture2D(a,u+sp).r,texture2D(a,u).g,texture2D(a,u-sp).b);
  x+=(texture2D(b,u).rgb*.42+texture2D(c,u).rgb*.6)*bl;float v=length(u-.5);x*=1.-.4*smoothstep(.36,.86,v);
  #ifdef TONE_MAPPING
  x=toneMapping(x);
  #endif
  float l=dot(x,vec3(.25,.6,.15));x=mix(vec3(l),x,1.+.2*k);
  float n=5.,lq=(floor(l*n)+smoothstep(.3,.7,fract(l*n)))/n;x*=mix(1.,(lq+.03)/(l+.03),.42*k);
  vec2 g=gl_FragCoord.xy/(dp*4.6);g=mat2(.707,-.707,.707,.707)*g;float dt=length(fract(g)-.5);
  float sh=1.-smoothstep(.02,.2,l),hi=smoothstep(.5,.85,l)*step(l,.96);float aa=.09;
  x*=mix(vec3(1.),vec3(.46,.42,.72),(1.-smoothstep(sh*.47-aa,sh*.47+aa,dt))*step(.02,sh)*.62*k);
  x+=(1.-smoothstep(hi*.33-aa,hi*.33+aa,dt))*step(.03,hi)*vec3(.12,.1,.07)*k;
  float ha=abs(fract((gl_FragCoord.x-gl_FragCoord.y*.62)/(dp*7.))-.5);x*=1.-(1.-smoothstep(.1,.19,ha))*smoothstep(.09,.03,l)*.25*k;
  x=mix(x,vec3(.022,.012,.06),ink*.88*k);
  gl_FragColor=vec4(x,1.);
  #include <colorspace_fragment>
}`,{b:{value:null},c:{value:null},z:{value:null},px:{value:new T3.Vector2()},nf:{value:new T3.Vector4()},k:{value:1},foc:{value:10},dp:{value:1},bl:{value:1}})}}
const pass=(R,m,a,to)=>{m.uniforms.a.value=a.texture;fs.material=m;R.setRenderTarget(to||null);R.render(fs,fc)};
function blur(R,x,y){for(let i=0;i<2;i++){mG.uniforms.d.value.set((i+1)/x.width,0);pass(R,mG,x,y);mG.uniforms.d.value.set(0,(i+1)/x.height);pass(R,mG,y,x)}}
function render(R,sc,cam){if(q<1||!rt){R.setRenderTarget(null);R.render(sc,cam);return}R.setRenderTarget(rt);R.render(sc,cam);const U2=mC.uniforms;if(q>1){pass(R,mB,rt,b1);blur(R,b1,b2);pass(R,mG,b1,b3);blur(R,b3,b4)}U2.bl.value=q>1?1:0;U2.b.value=b1.texture;U2.c.value=b3.texture;U2.z.value=rt.depthTexture;U2.px.value.set(1/rt.width,1/rt.height);U2.nf.value.set(cam.near,cam.far,0,0);U2.k.value=BD.v;U2.foc.value=BD.foc;U2.dp.value=Math.max(1,R.getPixelRatio()*.9);pass(R,mC,rt,null)}
function resize(R,w,h){const d=Math.min(devicePixelRatio||1,[1,1.5,2][q]);R.setPixelRatio(d);R.setSize(w,h);if(q>0)post(Math.round(w*d),Math.round(h*d));else{[rt,b1,b2,b3,b4].forEach(x=>x&&x.dispose());rt=null}}
function free(){[rt,b1,b2,b3,b4].forEach(x=>x&&x.dispose());rt=null;Object.keys(envs).forEach(k=>{envs[k].dispose();delete envs[k]});if(pm)pm.dispose();pm=null;Object.keys(mats).forEach(k=>{mats[k].dispose();delete mats[k]});if(VM)VM.dispose();VM=null}
return{BD,U,V,Q,pace,mat,mats,vmat,rbox,bake,model,put,lathe,person,house,tree,car,rock,column,sky,ground,water,grass,motes,env,render,resize,free,grain,NOISE,SPH};
})();
