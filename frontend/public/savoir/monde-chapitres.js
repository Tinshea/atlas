/* Les chapitres 3D : une galère réelle, on essaie, et l'outil apparaît.
   add({id, titre, lieu, recit, defi, mini(g), build(x)}) ; build rend {tick(dt,t), o:{c,d,th,ph}, click(rc)} */
{
const W=window.MONDE,{box,cyl,ball,person,V,HEX}=W,T3=window.THREE;
const cone4=(r,h,c,x,y,z,p)=>{const m=new T3.Mesh(new T3.ConeGeometry(r,h,4),new T3.MeshStandardMaterial({color:c,flatShading:true}));m.rotation.y=Math.PI/4;m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(p)p.add(m);return m};
const K=window.RENDU,ground=(sc,c,s=200)=>K.ground(sc,c,{s});
const house=(x,z,c,p,s=1,y=0)=>{const h=K.house(c,s);h.position.set(x,y,z);p.add(h);return h};
const arbre=(x,z,p,s=1,k=0,y=0)=>{const t=K.tree(k,s);t.position.set(x,y,z);t.rotation.y=x*3+z;p.add(t);return t};

/* 1. Fondations : l'hôtel de Hilbert */
W.add({id:'en-card',titre:"L'hôtel infini",lieu:'Göttingen, années 1920',
recit:"Le mathématicien David Hilbert imagine un hôtel avec une infinité de chambres : 1, 2, 3… sans fin. Ce soir, <b>toutes sont occupées</b>. Un voyageur trempé arrive à la réception.",
defi:"Tu es réceptionniste. Trouve-lui une chambre, sans mettre personne dehors.",
mini(g){for(let i=0;i<4;i++){const h=.5-i*.09;box(.16,h,.06,[HEX.red,HEX.blue,HEX.yellow,HEX.ink][i],-.3+i*.2,h/2-.2,-.1-i*.05,g)}},
build(x){const{sc,ui,label,M}=x,N=70,dz=2.3;x.sun(6,14,14,{sky:0xf0dcae,fog:[16,95],h2:0x7a4a2a,i:1.7,r:22});
  const fl=ground(sc,0x9c3b2e);fl.scale.y=2;fl.position.z=-60;box(3.4,.02,240,0xe9c46a,1.2,.012,-100,sc);
  box(.3,5.4,240,0x24568f,-3.2,2.7,-112,sc);box(.36,.5,240,0xf4ead2,-3.15,.25,-112,sc);box(.34,.16,240,0xf2b705,-3.12,4.2,-112,sc);
  const D=new T3.InstancedMesh(new T3.BoxGeometry(.16,2.7,1.35),new T3.MeshStandardMaterial({color:0x6d3f1f}),N),F=new T3.InstancedMesh(new T3.BoxGeometry(.1,2.95,1.6),new T3.MeshStandardMaterial({color:0xf4ead2}),N),m=new T3.Matrix4(),K=new T3.InstancedMesh(new T3.SphereGeometry(.07,8,8),new T3.MeshStandardMaterial({color:0xf2b705}),N);
  const Z=n=>-(n-1)*dz;for(let i=1;i<=N;i++){m.makeTranslation(-2.95,1.35,Z(i));D.setMatrixAt(i-1,m);m.makeTranslation(-3.0,1.47,Z(i));F.setMatrixAt(i-1,m);m.makeTranslation(-2.84,1.2,Z(i)+.5);K.setMatrixAt(i-1,m);if(i<=26){const l=label(i,{px:60,h:.42});l.position.set(-2.6,3.25,Z(i));sc.add(l)}}sc.add(D,F,K);
  const cols=[HEX.red,0xf4ead2,HEX.ink,0x6b8f3a,0xb5651d];const G=[];const mk=(c,z,xx=-1.7)=>{const p=person(c,null,sc);p.position.set(xx,0,z);p.rotation.y=Math.PI/2;return p};
  for(let i=1;i<=44;i++)G.push({g:mk(cols[i%5],Z(i)),n:i,t:i});
  const neu=mk(HEX.yellow,.5,.9);neu.rotation.y=-.6;cyl(.02,.02,1,HEX.ink,.4,1.3,0,neu,6);cyl(.02,.6,.3,HEX.ink,.4,1.85,0,neu,14);box(.45,.35,.2,0x6d3f1f,.55,.18,.2,neu);
  box(2.4,1.1,.8,0x6d3f1f,3.4,.55,.6,sc);const me=person(HEX.blue,HEX.red,sc);me.position.set(3.4,0,-.4);
  const bus=[];const w=M.row(ui.box);let ph=0;
  const bt=(l,f)=>M.btn(w,l,f);
  const p1=()=>{w.innerHTML='';bt('Le mettre dans la dernière chambre',()=>ui.say("Il n'y a pas de dernière chambre : après chaque numéro, il y en a un autre. Le voyageur marcherait pour toujours."));bt('Demander à un client de partir',()=>ui.say("Interdit : personne ne dort dehors. Cherche un mouvement que <b>tout le monde</b> fait en même temps."));bt('Chacun passe de la chambre n à la chambre n + 1',()=>{G.forEach(p=>p.t=p.n+1);neu.userData.go=1;ph=1;w.innerHTML='';ui.say("Chacun a une chambre, et la 1 est libre. Pourtant l'hôtel était plein ! <b>∞ + 1 = ∞</b>.",'ok');setTimeout(()=>{if(w.isConnected)bt("Un car arrive… avec une infinité de voyageurs",p2)},x.calm?0:1600)})};
  const p2=()=>{G.forEach(p=>p.n=p.t);w.innerHTML='';for(let i=1;i<=22;i++){const g=mk(HEX.blue,6+i*1.1,1.2);g.visible=true;bus.push({g,n:2*i-1})}ui.say("Une infinité de nouveaux, en bleu, et zéro chambre libre. Il faut en libérer une infinité d'un coup.");
    bt("Chacun avance d'une infinité de portes",()=>ui.say("« n + ∞ », ce n'est pas un numéro de porte. Chaque client doit pouvoir lire son nouveau numéro."));bt('Chacun avance de 100 portes',()=>ui.say("Ça libère 100 chambres. C'est bien, mais il en faut une infinité."));bt('Chacun passe de la chambre n à la chambre 2n',()=>{G.push({g:neu,n:1,t:1});G.forEach(p=>p.t=p.n*2);bus.forEach(b=>b.go=1);w.innerHTML='';ph=2;ui.say("Les anciens occupent les numéros pairs. Les impairs 1, 3, 5… sont libres : il y en a une infinité.",'ok');setTimeout(()=>{if(w.isConnected)ui.win("Tu as apparié deux ensembles <b>un à un</b> : les entiers avec les entiers pairs. C'est la définition de « même taille » pour des ensembles infinis. Cantor montre ensuite le plus fou : avec les nombres réels, aucun appariement ne marche. Il y a des infinis plus grands que d'autres.")},x.calm?0:2200)})};
  p1();const k=(a,b,dt,s=2.6)=>x.calm?b:a+(b-a)*(1-Math.exp(-dt*s));
  return{o:{c:V(-.6,1.5,-3),d:11,th:.42,ph:1.32,d1:20,p1:1.5},tick(dt,t){G.forEach(p=>{const z=Z(p.t),d=Math.abs(p.g.position.z-z);p.g.position.z=k(p.g.position.z,z,dt);p.g.position.x=k(p.g.position.x,-1.7,dt);p.g.rotation.y=k(p.g.rotation.y,Math.PI/2,dt);p.g.position.y=d>.08&&!x.calm?Math.abs(Math.sin(t*9+p.n))*.1:0});if(ph===1&&neu.userData.go){neu.position.x=k(neu.position.x,-1.7,dt,1.6);neu.position.z=k(neu.position.z,0,dt,1.6);neu.rotation.y=k(neu.rotation.y,Math.PI/2,dt)}bus.forEach(b=>{if(b.go){b.g.position.x=k(b.g.position.x,-1.7,dt,1.8);b.g.position.z=k(b.g.position.z,Z(b.n),dt,1.8)}})}}}});

/* 2. Nombres : carreler une terrasse */
W.add({id:'ar-div',titre:'Le plus grand carreau',lieu:'Un chantier, et Euclide vers 300 av. J.-C.',
recit:"Une maçonne doit carreler une terrasse de <b>84 dm sur 36 dm</b>. Elle veut des carreaux carrés, tous pareils, <b>sans en couper un seul</b>. Et les plus grands possible : moins de joints, moins de travail.",
defi:"Trouve la taille du plus grand carreau qui pave exactement la terrasse.",
mini(g){for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(.17,.05,.17,(i+j)%2?HEX.red:HEX.yellow,-.29+i*.19,-.12,-.1+j*.19,g)},
build(x){const{sc,ui,M,label}=x;x.sun(-7,14,8,{sky:0xbfe0f2,fog:[35,90]});ground(sc,0x8bb04e);
  const L=84,l=36,s=.15,X0=-L*s/2,Z0=-l*s/2;box(L*s+.5,.3,l*s+.5,0xb9b2a3,0,.15,0,sc);const bad=box(L*s,.04,l*s,0xd62828,0,.31,0,sc);
  house(0,-6.5,HEX.red,sc,3.4);[[-9,-4],[9,-5],[10,2],[-11,0],[-5,-8],[6,-9]].forEach(([a,b],i)=>arbre(a,b,sc,1.9+i%3*.3,i===3?2:0));K.grass(sc,{n:6000,r0:8.6,r1:16,z:0});const mac=person(HEX.blue,HEX.yellow,sc);mac.scale.setScalar(1.3);mac.position.set(-7.6,0,2.4);mac.rotation.y=1;
  const a=label('84 dm',{h:.55});a.position.set(0,.9,3.6);const b=label('36 dm',{h:.55});b.position.set(7.4,.9,0);sc.add(a,b);
  const im=new T3.InstancedMesh(new T3.BoxGeometry(1,1,1),new T3.MeshStandardMaterial(),L*l),m=new T3.Matrix4(),q=new T3.Quaternion(),c=new T3.Color();im.receiveShadow=true;sc.add(im);let eu=null;
  const S=M.slider(ui.box,{label:"Côté d'un carreau",min:1,max:36,val:5,fmt:v=>v+' dm'},up),[k1,k2]=M.kf(ui.box,['Bande perdue en longueur','Bande perdue en largeur']);const w=M.row(ui.box);
  M.btn(w,'Poser ce carreau',()=>{const t=S.v;if(L%t||l%t)ui.say(`Avec ${t} dm, il reste des bandes rouges : il faudrait couper.`);else if(t<12)ui.say(`Ça pave ! ${L/t*(l/t)} carreaux. Mais on peut faire plus grand.`);else{ui.say('Parfait : 7 × 3 = 21 carreaux de 12 dm, aucun à couper.','ok');ui.win("12 est le plus grand nombre qui divise à la fois 84 et 36 : c'est leur <b>PGCD</b>. Et si la terrasse mesurait 8 463 sur 3 627 ? Essayer toutes les tailles serait interminable. L'astuce d'Euclide va tout droit au but.");M.btn(w,"Voir l'astuce d'Euclide",euclid)}});
  function up(){if(eu){sc.remove(eu);eu=null;im.visible=true}const t=S.v,A=Math.floor(L/t),B=Math.floor(l/t);im.count=A*B;let i=0;for(let u=0;u<A;u++)for(let v=0;v<B;v++){m.compose(V(X0+(u+.5)*t*s,.36,Z0+(v+.5)*t*s),q,V(t*s-.03,.1,t*s-.03));im.setMatrixAt(i,m);im.setColorAt(i++,c.set((u+v)%2?0xf2b705:0xf8f0dc))}im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;k1.textContent=L%t+' dm';k2.textContent=l%t+' dm';ui.say('')}
  function euclid(){if(eu)return;im.visible=false;eu=new T3.Group();sc.add(eu);let W0=L,H0=l,px=0,pz=0,i=0;const cs=[0x1d4e89,0xd62828,0xf2b705];const E=[];while(W0&&H0&&i<30){const t=Math.min(W0,H0),g=box(t*s-.05,.35,t*s-.05,cs[t===36?0:1],X0+(px+t/2)*s,.5,Z0+(pz+t/2)*s,eu);const n=label(t,{h:Math.min(.9,t*s*.35)});n.position.set(g.position.x,1.2,g.position.z);eu.add(n);if(W0>=H0){px+=t;W0-=t}else{pz+=t;H0-=t}i++}ui.say('On pose le plus grand carré possible, puis on recommence dans ce qui reste : <b>84 = 2 × 36 + 12</b>, puis <b>36 = 3 × 12 + 0</b>. Le dernier carré donne la réponse en 2 étapes, sans rien essayer au hasard.','ok')}
  up();return{o:{c:V(.6,.2,.3),d:17,th:.35,ph:.78,p1:1.4},tick(dt,t){if(!x.calm)mac.rotation.y=1+Math.sin(t)*.15}}}});

/* 3. Espace : Thalès et la pyramide */
W.add({id:'ge-thales',titre:'Mesurer la pyramide',lieu:'Gizeh, vers 580 av. J.-C.',
recit:"Selon la tradition, le pharaon met Thalès au défi : <b>quelle est la hauteur de la grande pyramide ?</b> Impossible de grimper avec une corde. Thalès n'a qu'un bâton de 1 m, le soleil et du sable pour mesurer des ombres.",
defi:"Fais avancer le soleil, compare les deux ombres, puis donne la hauteur.",
mini(g){cone4(.34,.42,0xf2b705,0,0,0,g);ball(.07,0xd62828,.34,.24,0,g)},
build(x){const{sc,ui,M,label,line}=x,H=146,B=115,k=.05;x.sun(9,16,8,{sky:0xf7d08a,fog:[45,120],h2:0xd9a45b,noShadow:true});K.ground(sc,0xe9c27c,{hill:7,r0:34,c2:0xd9a55c});
  cone4(B*k*Math.SQRT2,H*k,0xf2c14e,0,H*k/2,0,sc);[[-17,-14,.5],[-24,-8,.35]].forEach(([a,b,s])=>cone4(8*s,7*s,0xe8b04a,a,3.5*s,b,sc));
  for(let i=0;i<7;i++){const a=i*1.7,r=16+i%3*5;cyl(.1,.16,2.4,0x8a6233,Math.cos(a)*r,1.2,-Math.abs(Math.sin(a)*r)-6,sc,8);for(let j=0;j<6;j++){const p=box(1.3,.05,.28,0x4f8a3a,Math.cos(a)*r,2.4,-Math.abs(Math.sin(a)*r)-6,sc);p.rotation.y=j*Math.PI/6;p.rotation.z=.25}}
  const tz=8.6,th=person(HEX.blue,0xffffff,sc);th.position.set(-3.2,0,tz+.8);const ph=person(HEX.red,HEX.yellow,sc);ph.position.set(-4.5,0,tz+.6);ph.scale.setScalar(1.08);const st=2,sx=-1.6;cyl(.07,.07,st,HEX.red,sx,st/2,tz,sc,10);
  const sunM=ball(1.5,0xffffff,0,0,0,sc);sunM.material=new T3.MeshBasicMaterial({color:0xfff3b0,fog:false});sunM.castShadow=false;
  let dyn=new T3.Group();sc.add(dyn);
  const E=M.slider(ui.box,{label:'Hauteur du soleil',min:20,max:50,step:1,val:30,fmt:v=>v+'°'},up),[k1,k2]=M.kf(ui.box,['Ombre du bâton de 1 m','Ombre de la pyramide, depuis son centre']);
  const G=M.slider(ui.box,{label:'Ta réponse',min:60,max:240,val:100,fmt:v=>v+' m'},()=>{}),w=M.row(ui.box);let tr=0;
  M.btn(w,'Annoncer la hauteur au pharaon',()=>{tr++;if(Math.abs(G.v-H)<=3){ui.say(`Oui : environ ${H} m !`,'ok');ui.win("Les rayons du soleil sont <b>parallèles</b> : le bâton et son ombre forment le même triangle que la pyramide et la sienne, en petit. Donc hauteur ÷ ombre donne le même nombre pour les deux. À 45°, c'est encore plus simple : l'ombre du bâton fait 1 m, et celle de la pyramide est exactement sa hauteur.")}else ui.say((G.v<H?'Trop petit.':'Trop grand.')+(tr<2?" Regarde l'ombre du bâton : combien de fois le bâton est-il contenu dedans ?":" Astuce : fais avancer le soleil jusqu'à ce que l'ombre du bâton mesure 1 m, comme le bâton. Que vaut alors l'autre ombre ?"))});
  function up(){sc.remove(dyn);x.wipe(dyn);dyn=new T3.Group();sc.add(dyn);const e=E.v*Math.PI/180,o=1/Math.tan(e),P=H*k*o,m=st*o,y=.03;
    const tri=(pts,c,op)=>{const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pts.flat(),3));const q=new T3.Mesh(g,new T3.MeshBasicMaterial({color:c,transparent:true,opacity:op,side:T3.DoubleSide,depthWrite:false}));dyn.add(q)};const b=B*k;tri([[b,y,-b],[b,y,b],[Math.max(P,b),y,0]],0x4a2f12,.5);tri([[sx,y,tz-.09],[sx,y,tz+.09],[sx+m,y,tz]],0x4a2f12,.7);
    line(V(0,H*k,0),V(P,0,0),0xd62828,dyn,.045);line(V(sx,st,tz),V(sx+m,0,tz),0xd62828,dyn,.04);line(V(0,.06,0),V(P,.06,0),0x1d4e89,dyn,.05);line(V(sx,.06,tz+.25),V(sx+m,.06,tz+.25),0x1d4e89,dyn,.05);
    const a=label(M.F(o,2)+' m',{h:.55});a.position.set(sx+m/2,.6,tz+.9);const c=label(M.F(H*o,0)+' m',{h:.75});c.position.set(Math.max(P,b)+1.2,.7,.8);const d=label('?',{h:1,fg:'#d62828'});d.position.set(0,H*k+1,0);dyn.add(a,c,d);
    const v=V(-Math.cos(e),Math.sin(e),0).multiplyScalar(30);sunM.position.set(v.x,v.y,-6);k1.textContent=M.F(o,2)+' m';k2.textContent=M.F(H*o,0)+' m'}
  up();return{o:{c:V(1.6,2.4,2.6),d:24,th:.42,ph:1.18,p1:1.5,d1:50},tick(){}}}});

/* 4. Changement : le radar */
W.add({id:'an-deriv',titre:'Flashé ou pas ?',lieu:'Une route limitée à 80 km/h',
recit:"Un chauffard freine en voyant le panneau. Deux bornes chronomètrent sa voiture : <b>vitesse = distance ÷ temps</b>. Sur le tronçon entier, il s'en sort avec 59 km/h. Mais <b>au panneau, à cet instant précis</b>, à combien roulait-il ?",
defi:"Rapproche la seconde borne du panneau et regarde où va la vitesse mesurée. Puis rends ton verdict.",
mini(g){box(.7,.02,.24,HEX.ink,0,-.18,0,g);box(.28,.09,.13,HEX.red,0,-.1,0,g);box(.15,.08,.12,0xffffff,0,-.02,0,g);cyl(.012,.012,.34,0x888888,.28,0,-.16,g,6);cyl(.09,.09,.02,HEX.yellow,.28,.18,-.16,g,20).rotation.x=Math.PI/2},
build(x){const{sc,ui,M,label}=x,k=.2,s=t=>36*t-3*t*t,X=t=>(s(t)-70)*k,a=2;x.sun(-8,16,10,{sky:0xbfe0f2,fog:[40,110],r:20});ground(sc,0x86ab4c);
  box(200,.06,4.4,0x3a3d46,0,.03,0,sc);for(let i=-50;i<50;i++)box(1.1,.02,.13,0xffffff,i*2.2,.07,0,sc);for(let i=0;i<26;i++){const u=(i-13)*3.1+Math.sin(i*7)*1.2,z=(i%2?-1:1)*(5.5+(i*37%10)*.7);arbre(u,z,sc,1.25+i%4*.2,i%3?3:0)}K.grass(sc,{n:8000,r0:0,r1:26,ok:(a,b)=>Math.abs(b)>2.6});
  const car=K.car(HEX.red);sc.add(car);
  const sign=new T3.Group();cyl(.05,.05,2.4,0x9aa0aa,0,1.2,0,sign,8);const l=label('80',{px:70,h:1});l.position.y=2.8;sign.add(l);sign.position.set(X(a),0,-2.9);sc.add(sign);
  const gate=c=>{const g=new T3.Group();[-2.4,2.4].forEach(z=>box(.16,2.2,.16,c,0,1.1,z,g));box(.16,.16,4.9,c,0,2.25,0,g);sc.add(g);return g};const g1=gate(HEX.blue),g2=gate(HEX.yellow);g1.position.x=X(a);
  const H=M.slider(ui.box,{label:'Temps entre les deux bornes',min:-3,max:.4,step:.02,val:.4,fmt:v=>{const h=10**v;return M.F(h,h<.1?3:2)+' s'}},up),[k1,k2]=M.kf(ui.box,['Distance entre les bornes','Vitesse mesurée']);const h=()=>10**H.v,av=()=>(s(a+h())-s(a))/h()*3.6;
  M.note(ui.box,'Position de la voiture au fil du temps. La pente de la droite rouge est la vitesse mesurée.','cap');const pl=M.plot(ui.box,{x:[0,5],y:[0,120],xs:1,ys:40,h:150,xf:v=>v+' s',yf:v=>v+' m'},g=>{const p=av()/3.6;return g.path(s,0,5,120,'var(--ink)',2.5)+g.line(0,s(a)-p*a,5,s(a)+p*(5-a),'var(--R)',2.5)+g.dot(a,s(a),'var(--B)',6)+g.dot(a+h(),s(a+h()),'var(--Y)',6)});
  const w=M.row(ui.box);let hs=.4,run=0,t0=0;[['59 km/h : innocent',0],['Pile 80 km/h',1],['Environ 86 km/h : flashé',2]].forEach(([n,i])=>M.btn(w,n,()=>{if(i<2)ui.say(i?"Rien ne l'indique : lis la vitesse mesurée quand la borne est tout près.":"59 km/h, c'est la moyenne pendant qu'il freine. Rapproche la borne : que mesure-t-on près du panneau ?");else if(hs>-1.4)ui.say("Bonne intuition, mais il faut une preuve : rapproche encore la borne, jusqu'à moins de 0,04 s.");else{ui.say('Flashé : 86,4 km/h devant le panneau.','ok');ui.win("À l'instant exact, il s'écoule 0 seconde et la voiture parcourt 0 mètre : 0 ÷ 0 ne veut rien dire. Alors on rapproche les bornes, encore et encore, et on regarde <b>vers quel nombre tend la mesure</b> : 86,4. Cette limite, c'est la <b>dérivée</b>. C'est le compteur de ta voiture.")}}));
  function up(){hs=Math.min(hs,H.v);g2.position.x=X(a+h());const d=s(a+h())-s(a);k1.textContent=d<1?M.F(d*100,d<.1?1:0)+' cm':M.F(d,1)+' m';k2.textContent=M.F(av(),1)+' km/h';pl.redraw()}
  up();return{o:{c:V(1.4,.6,0),d:19,th:.5,ph:1.05,p1:1.5},tick(dt){run+=dt;const t=x.calm?a:.4+(run%5.4);car.position.x=X(Math.min(5.6,t));car.visible=t<5.7}}}});

/* 5. Hasard : le dépistage */
W.add({id:'pr-bayes',titre:'Le test est positif',lieu:'Un village de 1 000 habitants',
recit:"Une maladie rare touche <b>10 habitants sur 1 000</b>. Le test est très bon : il repère presque tous les malades, et ne se trompe que sur 5 % des gens sains. Tout le village se fait tester. Ton voisin court vers toi, paniqué : <b>« Je suis positif ! »</b>",
defi:"À ton avis, quelle est la chance qu'il soit vraiment malade ?",
mini(g){for(let i=0;i<9;i++){const p=person(i===4?HEX.red:HEX.yellow,null,g);p.scale.setScalar(.2);p.position.set((i%3-1)*.2,-.18,(Math.floor(i/3)-1)*.18)}},
build(x){const{sc,ui,M,label}=x;x.sun(-9,18,9,{sky:0xbfe0f2,fog:[45,110],r:22});ground(sc,0xd8c79a);for(let i=0;i<15;i++){const a=Math.PI*(1.02+i*.069);house(Math.cos(a)*19,Math.sin(a)*13-3,[HEX.red,HEX.blue,0xb5651d][i%3],sc,2+i%3*.4)}
  const N=1000,r=M.rng(12),I=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));[I[i],I[j]]=[I[j],I[i]]}const ill=new Set(I.slice(0,10)),pos=[...I.slice(0,10),...I.slice(10,60)],ps=new Set(pos);
  const body=new T3.InstancedMesh(new T3.CylinderGeometry(.08,.2,.62,8),new T3.MeshStandardMaterial(),N),hd=new T3.InstancedMesh(new T3.SphereGeometry(.125,10,8),new T3.MeshStandardMaterial({color:0xe2b48c}),N);body.castShadow=true;body.frustumCulled=hd.frustumCulled=false;sc.add(body,hd);const m=new T3.Matrix4(),c=new T3.Color(),P=[];
  for(let i=0;i<N;i++)P.push({x:(i%40-19.5)*.52,z:(Math.floor(i/40)-12)*.52-3,tx:0,tz:0,o:r()*6});P.forEach(p=>{p.tx=p.x;p.tz=p.z});
  const paint=st=>{for(let i=0;i<N;i++)body.setColorAt(i,c.set(st===2&&ill.has(i)?HEX.red:st&&ps.has(i)?HEX.yellow:0x7f9bb8));body.instanceColor.needsUpdate=true};paint(0);
  box(12,.3,3.8,0x6d4426,0,.15,7,sc);const lb=label('Tests positifs',{h:.7});lb.position.set(0,2.4,8.6);lb.visible=false;sc.add(lb);let y0=0,live=1.2;
  const G=M.slider(ui.box,{label:'Mon pari',min:0,max:100,val:90,fmt:v=>v+' %'},()=>{}),w=M.row(ui.box);let g=0;
  M.btn(w,'Je parie',e=>{g=G.v;G.el.disabled=true;w.innerHTML='';ui.say(`Pari noté : ${g} %. Allons compter, sans formule.`);M.btn(w,'Appeler tous les positifs sur l\'estrade',()=>{pos.sort((a,b)=>(a*7919%1009)-(b*7919%1009)).forEach((i,k)=>{P[i].tx=(k%20-9.5)*.56;P[i].tz=6+Math.floor(k/20)*.85;P[i].st=1});lb.visible=true;live=9;paint(1);w.innerHTML='';ui.say('60 personnes montent sur l\'estrade. Ton voisin est l\'une d\'elles. Lesquelles sont vraiment malades ?');M.btn(w,'Révéler les malades en rouge',()=>{paint(2);w.innerHTML='';ui.say(`Seulement <b>10 rouges sur 60</b> : environ 17 %. ${Math.abs(g-17)<=6?'Très beau pari !':`Tu avais parié ${g} %.`}`,'ok');ui.win("Les 50 autres sont des gens sains que le test a trompés : 5 % d'une foule énorme, c'est beaucoup plus que presque 100 % d'une poignée. La <b>formule de Bayes</b> fait ce comptage : elle retourne « positif si malade » en « malade si positif », en tenant compte de la rareté de départ. En vrai, on refait un second test, et un médecin confirme.")})})});
  return{o:{c:V(0,0,2),d:22,th:.25,ph:.95,p1:1.45},tick(dt,t){if(live<=0)return;live-=dt;for(let i=0;i<N;i++){const p=P[i],q=x.calm?1:1-Math.exp(-dt*1.5);p.x+=(p.tx-p.x)*q;p.z+=(p.tz-p.z)*q;const y=p.st&&p.z>5?.3:0;m.makeTranslation(p.x,y+.31,p.z);body.setMatrixAt(i,m);m.makeTranslation(p.x,y+.74,p.z);hd.setMatrixAt(i,m)}body.instanceMatrix.needsUpdate=hd.instanceMatrix.needsUpdate=true}}}});

/* 6. Discret : les ponts de Königsberg */
W.add({id:'di-graphe',titre:'Les sept ponts',lieu:'Königsberg, 1736',
recit:"Le dimanche, les habitants se lancent un défi : faire une promenade qui passe <b>une fois et une seule sur chacun des sept ponts</b>. Personne n'y arrive. Manque de chance, ou impossible ?",
defi:"Touche un pont voisin pour le traverser. Tu peux choisir ton quartier de départ.",
mini(g){box(.7,.05,.2,0x7fae4f,0,-.18,-.22,g);box(.7,.05,.2,0x7fae4f,0,-.18,.22,g);box(.24,.05,.14,0x7fae4f,-.1,-.18,0,g);[[-.17],[-.04]].forEach(([u])=>[-.1,.1].forEach(z=>box(.05,.03,.1,HEX.red,u,-.14,z,g)))},
build(x){const{sc,ui,M,label}=x;x.sun(-9,17,9,{sky:0xbfe0f2,fog:[45,110],r:19});K.water(sc,0x1f78b4,220,-.35);
  const LN=['Nord','Sud','Île','Est'],P=[[0,-8,28,6],[0,8,28,6],[-4,0,8,5],[9.2,0,8.4,5]],land=P.map(([a,b,w,d],i)=>{const m=box(w,.8,d,0x93b65a,a,-.4,b,sc);m.userData.land=i;m.receiveShadow=true;return m});
  [[-11,-8.6],[-8.5,-9.6],[-4,-9],[0,-8.8],[3.6,-9.4],[8,-9.2],[11.5,-8.4],[-11,9.4],[-7,9.6],[-1,9.2],[3,9.7],[7,9.4],[11,9.2],[-6.6,.2],[-1.6,-.9],[8,-.9],[11.6,.6]].forEach(([a,b],i)=>house(a,b,[HEX.red,HEX.blue,0xb5651d][i%3],sc,.95+i%3*.18));box(.9,3,.9,0xf4ead2,-4,1.5,-1.1,sc);cone4(.85,1.8,HEX.red,-4,3.9,-1.1,sc);
  const HM=[V(0,0,-6),V(0,0,6),V(-4,0,.9),V(8.4,0,1.2)],BR=[[2,0,-6.2,-3.75,0],[2,0,-2,-3.75,0],[2,1,-6.2,3.75,0],[2,1,-2,3.75,0],[2,3,2.5,.3,1],[3,0,8,-3.75,0],[3,1,8,3.75,0]];
  const EX=[["Île – Nord",[2,0,-4.1,-3.75,0]],["Île – Est",[2,3,2.5,1.8,1]],["Est – Sud",[3,1,11,3.75,0]]];
  let br=[],at=2,done=new Set(),path=[],tries=0,lit=null,deg=[],q=[],know=false;
  const mk=([a,b,u,v,h])=>{const g=new T3.Group();g.position.set(u,0,v);if(h)g.rotation.y=Math.PI/2;const L=h?5.6:3.1;const d=box(1.15,.16,L,0xc98b46,0,.16,0,g);[-.52,.52].forEach(z=>box(.08,.34,L,0x7a4a22,z,.42,0,g));for(let i=-1;i<=1;i++)box(1,.7,.25,0x9a9489,0,-.25,i*L*.3,g);const hit=new T3.Mesh(new T3.BoxGeometry(1.7,1.6,L),new T3.MeshBasicMaterial({visible:false}));hit.position.y=.5;g.add(hit);sc.add(g);const o={a,b,g,d,hit,p:V(u,.24,v),n:br.length};hit.userData.br=o;d.material=d.material.clone();br.push(o);return o};BR.forEach(mk);
  const me=person(HEX.red,HEX.yellow,sc);me.scale.setScalar(1.25);const ring=new T3.Mesh(new T3.TorusGeometry(.65,.07,8,30),new T3.MeshBasicMaterial({color:0xffffff}));ring.rotation.x=Math.PI/2;sc.add(ring);
  const [k1,k2]=M.kf(ui.box,['Ponts traversés','Tu es à']),dir=M.html(ui.box),w=M.row(ui.box);M.btn(w,'Recommencer',()=>reset(at));const why=M.btn(w,'Comprendre pourquoi ça bloque',()=>explain());
  const free=()=>br.filter(b=>!done.has(b)&&(b.a===at||b.b===at));
  function reset(s){done.clear();path=[];at=s;q=[];me.position.copy(HM[s]);paint();ui.say('')}
  function paint(){const f=free();br.forEach(b=>b.d.material.color.set(done.has(b)?HEX.ink:f.includes(b)?HEX.yellow:0xc98b46));k1.textContent=`${done.size} sur ${br.length}`;k2.textContent=LN[at];dir.innerHTML=(done.size?'':'<p class="cap">Changer de départ</p><div class="btns"></div>')+(f.length?'<p class="cap">Traverser un pont vers</p>':'')+'<div class="btns"></div>';const D=dir.querySelectorAll('.btns');if(!done.size)LN.forEach((n,i)=>{if(i!==at)M.btn(D[0],n,()=>reset(i))});f.forEach(b=>M.btn(D[D.length-1],LN[b.a===at?b.b:b.a]+' (pont '+(b.n+1)+')',()=>cross(b)))}
  function cross(b){if(done.has(b)||(b.a!==at&&b.b!==at))return;const to=b.a===at?b.b:b.a;q.push(b.p.clone(),HM[to].clone());done.add(b);at=to;paint();
    if(done.size===br.length){if(br.length>7){ui.say('Tous les ponts, une seule fois chacun : réussi !','ok');ui.win("Euler a eu l'idée d'<b>oublier la carte</b> : les rues, les distances et les maisons ne comptent pas, seulement quels quartiers sont reliés à quels autres. Des points et des traits : un <b>graphe</b>. À chaque passage dans un quartier, on entre par un pont et on sort par un autre. Donc, sauf au départ et à l'arrivée, il faut un nombre pair de ponts. Le même dessin sert aujourd'hui aux GPS, aux réseaux et à Internet.")}}
    else if(!free().length){tries++;ui.say(`Bloqué : plus de pont libre ici, et il en reste ${br.length-done.size}. ${tries>1&&!know?'Appuie sur « Comprendre pourquoi ça bloque ».':'Essaie un autre chemin ou un autre départ.'}`)}}
  function degs(){deg.forEach(s=>sc.remove(s));deg=LN.map((n,i)=>{const d=br.filter(b=>b.a===i||b.b===i).length,s=label(`${n} : ${d} ponts`,{h:.75,bg:d%2?'#d62828':'#fff',fg:d%2?'#ffffff':'#111318',front:1});s.position.copy(HM[i]).add(V(0,4.2,0));sc.add(s);return s})}
  function explain(){know=true;why.remove();degs();reset(at);ui.say("Compte les ponts de chaque quartier. Quand tu <b>traverses</b> un quartier, tu en uses deux : un pour entrer, un pour sortir. Un nombre impair n'est donc possible qu'au départ ou à l'arrivée. Ici, les <b>quatre</b> quartiers sont impairs (en rouge) : c'est impossible, pour toujours. Euler l'a prouvé sans marcher.<br>À toi : la ville t'offre un <b>huitième pont</b>. Où le construis-tu ?");
    const r=M.row(ui.box);EX.forEach(([n,e])=>M.btn(r,n,()=>{r.remove();mk(e);degs();const od=LN.filter((_,i)=>br.filter(b=>b.a===i||b.b===i).length%2);reset(LN.indexOf(od[0]));ui.say(`Il ne reste que deux quartiers impairs : ${od.join(' et ')}. Pars de l'un, tu finiras dans l'autre. Fais la promenade !`)}))}
  reset(2);return{o:{c:V(-.5,0,.4),d:25,th:.3,ph:.72,p1:1.35},click(rc){const h=rc.intersectObjects([...br.map(b=>b.hit),...land],false)[0];if(!h)return;const u=h.object.userData;if(u.br){if(done.has(u.br))ui.say('Ce pont est déjà utilisé.');else if(u.br.a!==at&&u.br.b!==at)ui.say(`Ce pont ne touche pas ton quartier (${LN[at]}). Les ponts possibles sont en jaune.`);else cross(u.br)}else if(!done.size)reset(u.land)},
    tick(dt,t){if(q.length){if(x.calm){me.position.copy(q[q.length-1]);q=[]}else{const d=q[0].clone().sub(me.position),l=d.length(),s=dt*7;if(l<=s){me.position.copy(q.shift())}else{me.rotation.y=Math.atan2(d.x,d.z);me.position.addScaledVector(d,s/l);}}}ring.position.set(me.position.x,.12,me.position.z)}}}});

/* 7. Appliquées : perdu dans le brouillard */
W.add({id:'op-grad',titre:'Perdue dans le brouillard',lieu:'En montagne, à la nuit tombante',
recit:"Une randonneuse est prise dans le brouillard. Le refuge est <b>au fond de la vallée</b>, mais elle ne voit rien à trois mètres. Elle n'a qu'une information : <b>la pente sous ses pieds</b>.",
defi:"Règle la longueur de ses enjambées et fais-la arriver au refuge en 12 pas au plus.",
mini(g){cone4(.26,.42,0x7f9bb8,-.1,0,0,g);cone4(.18,.28,0x5e7a98,.18,-.07,.08,g);cone4(.08,.13,0xffffff,-.1,.15,0,g)},
build(x){const{sc,ui,M,clamp}=x,A=.06,B=.22,noise=(u,v)=>Math.sin(u*.9)*Math.cos(v*.8)*.12,f=(u,v)=>A*u*u+B*v*v,S=26;
  x.sun(-8,14,6,{sky:0xb9c6cf,top:0x9fb0bc,clouds:0,fog:[4,17],h1:0xffffff,h2:0x6b7a58,i:1.6,r:16});
  const g=new T3.PlaneGeometry(S,S*.62,90,60);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new T3.Color();for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getZ(i),y=f(u,v)*.62;p.setY(i,y+noise(u*3,v*3)*.35);c.set(y>8?0xf4f4f0:y>4?0x8d8a80:0x7a9a4a);const k=Math.floor(y/1.1)%2?.93:1;col.push(c.r*k,c.g*k,c.b*k)}g.setAttribute('color',new T3.Float32BufferAttribute(col,3));g.computeVertexNormals();const te=new T3.Mesh(g,new T3.MeshStandardMaterial({vertexColors:true,flatShading:true}));te.receiveShadow=true;sc.add(te);
  const Y=(u,v)=>f(u,v)*.62;house(0,0,HEX.red,sc,1.1,.05);const lamp=new T3.PointLight(0xffc060,12,9);lamp.position.set(.2,1.2,1);sc.add(lamp);box(.24,.3,.04,0xffd66b,0,.5,.56,sc);
  for(let i=0;i<26;i++){const a=i*2.4,r=4+(i*13%9),u=Math.cos(a)*r,v=Math.sin(a)*r*.6;if(Math.abs(u)<2||Math.abs(v)>7)continue;arbre(u,v,sc,.72,3,Y(u,v)-.1)}
  const he=person(HEX.red,HEX.yellow,sc);he.scale.setScalar(.8);const ar=new T3.Group();sc.add(ar);let tr=new T3.Group();sc.add(tr);let u=0,v=0,n=0,q=[],won=false,cx=0,cz=0;
  const E=M.slider(ui.box,{label:'Longueur des enjambées',min:.5,max:6,step:.1,val:1,fmt:z=>z<1.6?'petites':z<3.2?'moyennes':z<4.6?'grandes':'énormes'},()=>{}),[k1,k2,k3]=M.kf(ui.box,['Pas','Altitude','Pente sous ses pieds']),w=M.row(ui.box);
  M.btn(w,'Un pas vers le bas',()=>step());M.btn(w,'Trois pas',()=>{for(let i=0;i<3;i++)step()});M.btn(w,'Recommencer',reset);
  function mark(){sc.remove(ar);x.wipe(ar);ar.clear();const a=2*A*u,b=2*B*v,l=Math.hypot(a,b)||1;const o=V(u,Y(u,v)+.35,v),e=V(u-a/l*1.6,Y(u-a/l*1.6,v-b/l*1.6)+.35,v-b/l*1.6);x.line(o,e,0xffffff,ar,.05);sc.add(ar);k1.textContent=`${n} sur 12`;k2.textContent=M.F(600+f(u,v)*40,0)+' m';k3.textContent=M.F(l*25,0)+' %'}
  function reset(){u=-9;v=5.2;n=0;won=false;q=[];he.position.set(u,Y(u,v),v);cx=u;cz=v;sc.remove(tr);x.wipe(tr);tr=new T3.Group();sc.add(tr);if(!ui.won)sc.fog.near=4,sc.fog.far=17;ui.say('');mark()}
  function step(){if(won||n>=12)return;const h=E.v,a=u-h*2*A*u,b=v-h*2*B*v;const o=V(u,Y(u,v)+.2,v);u=clamp(a,-12.5,12.5);v=clamp(b,-7.6,7.6);n++;const e=V(u,Y(u,v)+.2,v);x.line(o,e,0xf2b705,tr,.05);x.ball(.13,HEX.yellow,e.x,e.y,e.z,tr);q.push(V(u,Y(u,v),v));mark();
    if(Math.hypot(u,v)<1){won=true;ui.say(`Au refuge en ${n} pas !`,'ok');ui.lift=1;ui.win("Regarder la pente, faire un pas vers le bas, recommencer : c'est la <b>descente de gradient</b>. Petites enjambées, on n'arrive jamais ; énormes, on saute d'un versant à l'autre. C'est exactement comme ça qu'on entraîne une IA : l'altitude est son erreur, et la montagne n'a pas 2 directions mais des milliards.")}
    else if(n>=12)ui.say(h>4.5?"Elle rebondit d'un versant à l'autre sans jamais descendre : ses enjambées sont trop grandes. Recommence.":"La nuit est tombée avant le refuge : trop de petits pas. Recommence avec des enjambées plus grandes.");
    else if(h>4.5&&n>1)ui.say("Chaque pas la projette sur le versant d'en face…");else ui.say('')}
  reset();const o={c:V(u,2,v),d:9.5,th:-.55,ph:1.02,p1:1.4,d1:34};
  return{o,tick(dt){const s=x.calm?1:1-Math.exp(-dt*7);if(q.length){he.position.lerp(q[0],s);if(he.position.distanceTo(q[0])<.06)he.position.copy(q.shift())}
    if(ui.lift){const r=x.calm?1:dt*.8;sc.fog.near+=(40-sc.fog.near)*r;sc.fog.far+=(110-sc.fog.far)*r;o.c.lerp(V(-2,2,0),r);o.d+=(27-o.d)*r;o.ph+=(.8-o.ph)*r}else o.c.lerp(V(he.position.x,he.position.y+.8,he.position.z),x.calm?1:1-Math.exp(-dt*3))}}}});
}
