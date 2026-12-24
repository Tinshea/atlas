/* Écrire là où l'on se tient. Le même outillage sert à la planète des maths et à celles que l'on fonde :
   les idées plantées, le formulaire, les satellites dans le ciel et leur liste. */
window.NOTES=(()=>{
const{sin,cos,PI,min,max}=Math,A=window.CARTE_APP,C=A.CARNET,esc=A.esc,X0='<button type="button" class="il-x" aria-label="Fermer">×</button>';
const pl=(n,w)=>`${n} ${w}${n>1?'s':''}`,route=id=>id==='maths'?'#ile':'#planete-'+id;

/* ---------- les idées plantées : une tige, une lumière, un anneau ---------- */
function lumieres({T3,K,V,calm},sc,{ou,sol,NM=400}){
  const U=window.UNIVERS,Y=V(0,1,0),dm=new T3.Object3D(),qr=new T3.Quaternion(),a=V(),c=new T3.Color();let N=[],pret=0;
  const ti=new T3.InstancedMesh(new T3.CylinderGeometry(.03,.055,1,7),K.mat(0x5a4632),NM),lu=new T3.InstancedMesh(new T3.IcosahedronGeometry(1,1),new T3.MeshBasicMaterial(),NM),ha=new T3.InstancedMesh(new T3.TorusGeometry(1,.09,6,22),new T3.MeshBasicMaterial(),NM);
  [ti,lu,ha].forEach(m=>{m.frustumCulled=false;m.count=0;sc.add(m)});ti.castShadow=true;
  return{get N(){return N},
    pose(L){const av=new Map(N.map(x=>[x.id,x]));N=L.slice(0,NM).map(o=>{const x=av.get(o.id),v=ou(o);return{...o,v,s:sol(v)-.05,h:.75+min(1,o.b.length/280)*1.1+(o.e?.4:0),g:x?x.g:pret?0:1,i:U.graine(o.id)}});pret=1;ti.count=lu.count=ha.count=N.length;
      N.forEach((o,i)=>{const k=o.e?[3.4,2.4,.6]:U.teinte(o.i);lu.setColorAt(i,c.setRGB(...k));ha.setColorAt(i,c.setRGB(k[0]*.6,k[1]*.6,k[2]*.6))});if(N.length)lu.instanceColor.needsUpdate=ha.instanceColor.needsUpdate=true},
    /* elles flottent ; celle qui vient d'être plantée sort de terre */
    anime(dt,t,pres){if(!N.length)return;N.forEach((o,i)=>{o.g=min(1,o.g+dt*.8);const e=calm?1:o.g<1?1-(1-o.g)**3*cos(o.g*9):1,H=o.h*e,l=pres&&pres.id===o.id?1.35:1;
      dm.quaternion.setFromUnitVectors(Y,o.v);dm.position.copy(o.v).multiplyScalar(o.s+H/2);dm.scale.set(1,max(.001,H),1);dm.updateMatrix();ti.setMatrixAt(i,dm.matrix);
      dm.position.copy(o.v).multiplyScalar(o.s+H+.18+(calm?0:sin(t*1.6+o.i%9)*.05));dm.quaternion.multiply(qr.setFromAxisAngle(Y,t*.6+i));dm.scale.setScalar(max(.001,(o.e?.27:.19)*e*l));dm.updateMatrix();lu.setMatrixAt(i,dm.matrix);
      dm.quaternion.multiply(qr.setFromAxisAngle(a.set(1,0,0),PI/2+.3));dm.scale.setScalar(max(.001,(o.e?.44:.31)*e*l));dm.updateMatrix();ha.setMatrixAt(i,dm.matrix)});ti.instanceMatrix.needsUpdate=lu.instanceMatrix.needsUpdate=ha.instanceMatrix.needsUpdate=true}}}

/* ---------- le formulaire ---------- */
const croix=(card,f)=>card.querySelector('.il-x').addEventListener('click',f);
function forme(card,{titre,base,sel,th,fini,ferme}){
  card.innerHTML=`${X0}<form class="no-f"><label for="un-t">${titre}</label><textarea id="un-t" rows="4" maxlength="${C.MAX}" placeholder="Une phrase suffit."></textarea>${C.choix({id:'un-o',base,sel,th,nom:'La ranger sur'})}<div class="btns"><button class="btn pri" type="submit">La planter</button></div></form>`;croix(card,ferme);card.hidden=false;
  const f=card.querySelector('form'),t=f.querySelector('textarea');C.branche(f);t.focus({preventScroll:true});
  f.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))f.requestSubmit();if(e.key==='Escape'){e.stopPropagation();ferme()}});
  f.addEventListener('submit',e=>{e.preventDefault();if(!t.value.trim()){t.focus();return}const p=C.lis(f);if(p==null)return;fini(t.value,p)})}
function lis(card,o,ferme){const d=C.planete(o.p);card.innerHTML=`${X0}<p class="un-n"></p><p class="ci-v">${C.jour(o.at)}${o.e?' · épinglée':''}${o.o&&A.T[o.o]?` · <a href="${A.P.href(o.o)}">${esc(A.T[o.o].name)}</a>`:''}</p><div class="btns"><button class="btn" type="button" data-m>Modifier</button><button class="btn" type="button" data-e>${o.e?'Détacher':'Épingler'}</button></div>`;card.querySelector('.un-n').textContent=o.b;croix(card,ferme);card.querySelector('[data-m]').addEventListener('click',()=>C.ouvre({id:o.id}));card.querySelector('[data-e]').addEventListener('click',()=>C.pose('n',o.id,{e:o.e?0:1}));card.hidden=false}

/* ---------- les satellites d'une planète : la liste, et de quoi en ajouter un ---------- */
function satellites(card,base,ferme){
  const S=C.satellites(base),pris=new Set(S.map(s=>A.norm(s.n))),idees=base==='maths'?Object.values(A.FAM).map(f=>f.name).filter(n=>!pris.has(A.norm(n))):[];
  card.innerHTML=`${X0}<h2>Satellites</h2><p class="il-r">${S.length?`Ils tournent autour de ${esc(C.nomP(base))}, un par thème.`:`Un satellite, c'est un thème qui tourne autour de ${esc(C.nomP(base))}. Tes notes s'y rangent, et tu peux t'y poser.`}</p>${S.length?`<ul class="no-s">${S.map(s=>`<li><a class="btn" href="${route(s.id)}">${esc(s.n)}<small>${pl(C.notes(s.id).length,'idée')}</small></a></li>`).join('')}</ul>`:''}<form class="no-f"><label for="no-n">Nouveau satellite</label><div class="no-l"><input id="no-n" type="text" maxlength="40" autocomplete="off" placeholder="${base==='maths'?'Un thème':'Un thème de '+esc(C.nomP(base))}"><button class="btn pri" type="submit">Le lancer</button></div>${idees.length?`<div class="no-i">${idees.map(n=>`<button type="button" class="mi-m">${esc(n)}</button>`).join('')}</div>`:''}</form>`;
  croix(card,ferme);card.hidden=false;const i=card.querySelector('#no-n'),f=card.querySelector('form'),va=n=>{C.fonde(n,null,base);window.SON.boum();satellites(card,base,ferme)};
  f.addEventListener('submit',e=>{e.preventDefault();if(!i.value.trim()){i.focus();return}va(i.value)});f.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();ferme()}});
  card.querySelectorAll('.no-i button').forEach(b=>b.addEventListener('click',()=>va(b.textContent)));if(!matchMedia('(pointer:coarse)').matches)i.focus({preventScroll:true})}

/* ---------- le ciel de la famille : satellites (ou planète mère), toujours au-dessus de l'horizon ----------
   Leurs directions sont fixées dans le ciel de celui qui marche : le repère roule avec lui sur le globe. */
const AZ=[-.42,.42,1.25,-1.25,2.05,-2.05,2.85,-2.85,.84,-.84,1.65,-1.65],MAXI=AZ.length;
function cieux(X,sc,tags,{dist,R}){
  const{T3,K,V,calm,stage}=X,U=window.UNIVERS,Q=new T3.Quaternion(),q=new T3.Quaternion(),u=V(),d=V(),v=V(),P0=V();let S=[],a0=null,vol=null;
  const vire=()=>{S.forEach(s=>{sc.remove(s.g);X.wipe(s.g);s.b.remove()});S=[]};
  return{get S(){return S},vire,oriente(){a0=null},
    pose(L){vire();S=L.slice(0,MAXI).map((x,i)=>{const m=x.id==='maths'?U.maths(X):U.mini(X,x.id,U.BIO[x.g]||U.BIO.foret,C.notes(x.id).length,1),r=R*(x.f||1),g=new T3.Group();m.scale.setScalar(r/m.userData.R);g.add(m);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});sc.add(g);
      const b=document.createElement('button');b.type='button';b.className='un-b sa';b.textContent=x.n;b.hidden=true;b.addEventListener('click',()=>{location.hash=route(x.id)});tags.append(b);return{id:x.id,g,m,b,r,a:x.a??AZ[i],h:x.h??[.03,-.05,.02,-.03][i%4]}})},
    /* la note qui part se ranger ailleurs : une lumière monte vers son satellite */
    envol(de,id){if(calm)return;const s=S.find(x=>x.id===id),m=new T3.Mesh(K.SPH,new T3.MeshBasicMaterial({color:new T3.Color(3.4,2.4,.6)}));m.userData.shared=true;sc.add(m);if(vol)sc.remove(vol.m);vol={m,s,t:0,de:de.clone()}},
    clic(rc){let o=null,od=1e9;S.forEach(s=>{const D=s.g.position.distanceTo(rc.ray.origin);if(D<od&&rc.ray.distanceSqToPoint(s.g.position)<(s.r*1.3)**2&&d.copy(s.g.position).sub(rc.ray.origin).dot(rc.ray.direction)>0){od=D;o=s}});if(o)location.hash=route(o.id);return!!o},
    tick(dt,t,P,n,face,cam,cache){u.set(0,1,0).applyQuaternion(Q);Q.premultiply(q.setFromUnitVectors(u,n)).normalize();if(a0==null){d.copy(face).applyQuaternion(q.copy(Q).invert());a0=Math.atan2(d.x,d.z)}
      const w=stage.clientWidth,h=stage.clientHeight;S.forEach((s,i)=>{const a=a0+s.a+(calm?0:t*.004),e=s.h+(calm?0:sin(t*.5+i*1.7)*.012);d.set(sin(a)*cos(e),sin(e),cos(a)*cos(e)).applyQuaternion(Q);s.g.position.copy(P).addScaledVector(d,dist*(s.r>R?1.5:1));s.g.quaternion.copy(Q);s.m.rotation.y=calm?i:t*.12+i;
        v.copy(s.g.position).addScaledVector(n,-s.r*1.35).project(cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h;s.b.hidden=cache||v.z>1||x<40||x>w-40||y<64||y>h-90;s.b.style.transform=`translate(-50%,0) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`});
      if(vol){vol.t+=dt/1.7;const k=vol.t,e=k*k*(3-2*k);if(vol.s&&S.includes(vol.s))P0.copy(vol.s.g.position);else P0.copy(vol.de).addScaledVector(n,40);vol.m.position.copy(vol.de).lerp(P0,e).addScaledVector(n,sin(PI*k)*4);vol.m.scale.setScalar(.2+.5*e);if(k>=1){sc.remove(vol.m);vol=null}}}}}
return{lumieres,forme,lis,satellites,cieux,route,pl,X0}})();
