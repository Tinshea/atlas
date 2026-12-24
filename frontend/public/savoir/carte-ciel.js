/* La carte du ciel : le temple des 162 outils, et l'arbre exact de ce qu'il faut pour chacun.
   Tout se lit de bas en haut : une étoile repose sur celles qui sont dessous. */
const creerCiel=X=>{
const{T,BR,FAM,LV,BRT,FI,esc,P}=X,ids=Object.keys(T),{min,max,abs,hypot,sin,cos,PI}=Math;
const FC={fond:'#cfc6f2',struc:'#f4c95d',esp:'#7fd0ff',chg:'#ff8d7a',alea:'#ffd98a',disc:'#8fb2ff',appl:'#ff9ec0'},OR='#e3b75a',CR='#f6ecd2';
const BUTS=[['st-deep','Comment une IA apprend'],['ar-rsa','Comment on garde un secret'],['af-tf','Comment on lit une musique'],['gd-riem','La géométrie d\'Einstein'],['it-turing','Ce qu\'un ordinateur peut faire'],['ed-chaos','Pourquoi la météo échappe']];
const fam=x=>BR[T[x].br].fam,rk=Object.fromEntries(ids.map((x,i)=>[x,i]));
/* ---------- le temple : où se trouve chaque étoile ---------- */
const HOME={},ZONE={},SH=80;
const bloc=(brs,rows,sw,y0)=>{const cols=brs.map(b=>Math.ceil(BRT[b].length/rows)),tot=cols.reduce((a,b)=>a+b),x0=-(tot-1)*sw/2;let c=0;brs.forEach((b,k)=>{BRT[b].forEach((x,i)=>{const r=Math.floor(i/cols[k]),n=min(cols[k],BRT[b].length-r*cols[k]);HOME[x]=[x0+(c+i%cols[k]+(cols[k]-n)/2)*sw,y0-r*SH]});ZONE[b]=[x0+(c+(cols[k]-1)/2)*sw,y0+46,cols[k]*sw];c+=cols[k]})};
bloc(['lo','en','ca'],2,290,-66);bloc(['ar','ae','li','aa'],3,166,-296);
const ET=[1,2,2,3,1],EY=[];{let y=-640;ET.forEach(n=>{EY.push(y);y-=n*SH+14})}
const COL={esp:-945,chg:-315,alea:315,disc:945};
Object.entries(COL).forEach(([f,cx])=>LV.forEach((_,l)=>{const L=ids.filter(x=>fam(x)===f&&T[x].lv===l).sort((a,b)=>Object.keys(BR).indexOf(T[a].br)-Object.keys(BR).indexOf(T[b].br)||rk[a]-rk[b]),nr=Math.ceil(L.length/4)||1,per=Math.ceil(L.length/nr);L.forEach((x,i)=>{const r=Math.floor(i/per),n=min(per,L.length-r*per);HOME[x]=[cx+(i%per-(n-1)/2)*140,EY[l]-r*SH]})}));
{const L=[...BRT.nu,...BRT.op].sort((a,b)=>T[a].lv-T[b].lv||rk[a]-rk[b]);let k=0;[6,5,3,2].forEach((n,r)=>{for(let i=0;i<n&&k<L.length;i++,k++)HOME[L[k]]=[(i-(n-1)/2)*205,-1604-r*SH]})}
const FB={fond:[-1290,-196,2580,212],struc:[-1240,-508,2480,290],appl:[-1300,-1970,2600,470]};

const amont=x=>{const s=new Set(),st=[...T[x].pre];while(st.length){const y=st.pop();if(!s.has(y)){s.add(y);st.push(...T[y].pre)}}return s};
const prof={};const pf=x=>prof[x]??(prof[x]=T[x].pre.length?1+max(...T[x].pre.map(pf)):0);ids.forEach(pf);
const fait=x=>X.done().has(x),pret=x=>!fait(x)&&T[x].pre.every(fait);

let root=null,cv,g,W=0,H=0,D=1,cam={x:0,y:-900,z:.4},to=null,sel=null,mode='temple',famSel=null,N={},raf=0,ptrs=new Map(),mv=0,hov=null,ciel=null,t0=0,pinch=0,back='#ile',S=null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- l'arbre d'un outil : ses racines en bas, lui en haut ---------- */
function arbre(x){
  const A=amont(x);A.add(x);const R={},lay=[];A.forEach(y=>(lay[prof[y]]=lay[prof[y]]||[]).push(y));
  lay.forEach((L,k)=>L&&L.sort((a,b)=>HOME[a][0]-HOME[b][0]));const px={},pose=()=>lay.forEach(L=>{L&&L.forEach((y,i)=>px[y]=i-(L.length-1)/2)});pose();
  for(let it=0;it<10;it++){const up=it%2;lay.forEach(L=>{if(!L)return;const v={};L.forEach(y=>{const V=(up?T[y].next.filter(z=>A.has(z)):T[y].pre).map(z=>px[z]);v[y]=V.length?V.reduce((a,b)=>a+b)/V.length:px[y]});L.sort((a,b)=>v[a]-v[b])});pose()}
  const mx=max(...lay.map(L=>L?L.length:0)),Lb=libreW(),LY=98,sw=max(176,min(340,(lay.length+1)*LY*((Lb.x1-Lb.x0)/max(200,Lb.y1-Lb.y0))/max(1,mx)));const lw=lay.map(L=>L?min(430,mx*sw/L.length):sw);A.forEach(y=>R[y]=[px[y]*lw[prof[y]],-prof[y]*LY]);
  const nx=T[x].next.slice(0,9);nx.forEach((y,i)=>R[y]=R[y]||[(i-(nx.length-1)/2)*175,-(prof[x]+1)*LY-30]);return{R,A,lw,nx:new Set(nx)}}
const ordre=A=>[...A].sort((a,b)=>prof[a]-prof[b]||T[a].lv-T[b].lv||rk[a]-rk[b]);

/* ---------- dessin ---------- */
const lueur={};function halo(c){if(lueur[c])return lueur[c];const k=document.createElement('canvas');k.width=k.height=96;const x=k.getContext('2d'),r=x.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,c);r.addColorStop(.16,c+'aa');r.addColorStop(.45,c+'22');r.addColorStop(1,c+'00');x.fillStyle=r;x.fillRect(0,0,96,96);return lueur[c]=k}
function fondCiel(){const c=document.createElement('canvas');c.width=1600;c.height=1000;const x=c.getContext('2d');let s=9;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};const l=x.createLinearGradient(0,0,0,1000);l.addColorStop(0,'#070a20');l.addColorStop(.55,'#121846');l.addColorStop(1,'#33265a');x.fillStyle=l;x.fillRect(0,0,1600,1000);
  x.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const u=r(),X0=u*1700-50,Y0=760-u*620+(r()-.5)*230,R=60+r()*170,q=x.createRadialGradient(X0,Y0,0,X0,Y0,R),C=['88,70,190','40,90,190','190,80,140','210,150,90'][i%4];q.addColorStop(0,`rgba(${C},.085)`);q.addColorStop(1,`rgba(${C},0)`);x.fillStyle=q;x.fillRect(0,0,1600,1000)}
  for(let i=0;i<1500;i++){const b=r();x.globalAlpha=.25+.75*b*b;x.fillStyle=['#fff','#cfdcff','#ffe6bd'][i%3];const z=b>.985?2.2:b>.9?1.4:.8;x.beginPath();x.arc(r()*1600,r()*1000,z,0,7);x.fill()}return c}
const sx=x=>(x-cam.x)*cam.z+W/2,sy=y=>(y-cam.y)*cam.z+H/2;
const poly=(P,f,s,w=2)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
function txt(s,x,y,px,c,o={}){g.font=`${o.w||600} ${px}px ${o.d?'Cinzel,':''}Literata,Georgia,serif`;g.textAlign=o.a||'center';g.textBaseline='middle';if(o.b){g.lineWidth=o.b;g.strokeStyle='rgba(9,12,34,.92)';g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
const TW={};function coupe(s,mw=134){const ky=s+mw;if(TW[ky])return TW[ky];g.font='600 15px Literata,Georgia,serif';const L=[];let l='';s.split(' ').forEach(w=>{if(l&&g.measureText(l+' '+w).width>mw){L.push(l);l=w}else l=l?l+' '+w:w});if(l)L.push(l);return TW[ky]=L.length>3?[L[0],L[1],L.slice(2).join(' ')]:L}
function temple(a){
  if(a<.01)return;g.save();g.globalAlpha=a;const z=cam.z,f='rgba(20,26,68,.66)',ln=x=>x/min(1,z*1.7);
  const slab=([x,y,w,h],k)=>{const c=FC[k],on=famSel===k;g.fillStyle=f;g.fillRect(x,y,w,h);g.strokeStyle=on?c:OR;g.lineWidth=ln(on?5:2);g.strokeRect(x,y,w,h);g.globalAlpha=a*.5;g.lineWidth=ln(1);g.strokeRect(x+9,y+9,w-18,h-18);g.globalAlpha=a};
  slab(FB.fond,'fond');slab(FB.struc,'struc');
  [['fond',['lo','en','ca']],['struc',['ar','ae','li','aa']]].forEach(([k,bs])=>bs.forEach((b,i)=>{const q=ZONE[b];if(i){const x=q[0]-q[2]/2;g.strokeStyle=OR;g.globalAlpha=a*.35;g.lineWidth=ln(1);g.beginPath();g.moveTo(x,FB[k][1]+14);g.lineTo(x,FB[k][1]+FB[k][3]-14);g.stroke();g.globalAlpha=a}}));
  /* les quatre piliers */
  Object.entries(COL).forEach(([k,cx])=>{const c=FC[k],on=famSel===k,x=cx-292,w=584,y0=-560,y1=-1390,L=g.createLinearGradient(x,0,x+w,0);L.addColorStop(0,'rgba(12,16,48,.8)');L.addColorStop(.3,'rgba(34,42,98,.72)');L.addColorStop(1,'rgba(12,16,48,.8)');g.fillStyle=L;g.fillRect(x,y1,w,y0-y1);g.strokeStyle=on?c:OR;g.lineWidth=ln(on?5:2);g.strokeRect(x,y1,w,y0-y1);g.globalAlpha=a*.16;g.lineWidth=ln(1.4);for(let i=1;i<9;i++){g.beginPath();g.moveTo(x+i*w/9,y0);g.lineTo(x+i*w/9,y1);g.stroke()}g.globalAlpha=a;
    poly([[x-18,y0],[x+w+18,y0],[x+w+34,y0+36],[x-34,y0+36]],'#1a2152',on?c:OR,ln(2));poly([[x-4,y1],[x+w+4,y1],[x+w+26,y1-74],[x-26,y1-74]],'#1a2152',on?c:OR,ln(on?5:2));[-1,1].forEach(s=>{g.beginPath();for(let i=0;i<=30;i++){const u=i/30*9,r=27*(1-i/36);g.lineTo(cx+s*(w/2-6)+s*cos(u)*r*.9,y1-37+sin(u)*r)}g.strokeStyle=OR;g.lineWidth=ln(2);g.stroke()})});
  poly([[-1290,-1466],[1290,-1466],[1290,-1506],[-1290,-1506]],'#1a2152',OR,ln(2));poly([[-1330,-1508],[1330,-1508],[0,-2030]],f,famSel==='appl'?FC.appl:OR,ln(famSel==='appl'?5:2));g.globalAlpha=a*.5;poly([[-1250,-1522],[1250,-1522],[0,-2010]],null,OR,ln(1));g.globalAlpha=a;
  /* étages */
  g.setLineDash([4,9]);LV.forEach((l,i)=>{const y=EY[i]+48;if(i){g.strokeStyle=CR;g.globalAlpha=a*.22;g.lineWidth=ln(1);g.beginPath();g.moveTo(-1250,y);g.lineTo(1250,y);g.stroke()}g.globalAlpha=a*.85;if(z>.3)txt(l,-1268,EY[i]-(ET[i]-1)*SH/2,max(17,11/z),CR,{a:'right',b:5})});g.setLineDash([]);g.globalAlpha=a;
  const fs=max(30,min(64,15/z));const nom=(k,x,y)=>txt(FAM[k].name,x,y,min(fs,k==='appl'?46:44),FC[k],{d:1,w:700,b:8});Object.entries(COL).forEach(([k,cx])=>nom(k,cx,-1427));nom('appl',0,-1544);
  txt('Nombres et structures',0,-532,min(fs,42),FC.struc,{d:1,w:700,b:8});txt('Fondations',0,34+min(fs,42)*.4,min(fs,42),FC.fond,{d:1,w:700,b:8});
  if(z<.62)Object.entries(ZONE).forEach(([b,q])=>{const y=b==='lo'||b==='en'||b==='ca'?-106:-336;txt(BR[b].name.replace(' et théorie des nombres',''),q[0],y,min(34,13/z),CR,{b:7,w:700})});
  g.restore();
}
function lien(a,b,c,w,al,flux,t){const x0=a.x,y0=a.y-9,x1=b.x,y1=b.y+9,d=max(26,abs(y0-y1)*.5);g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);if(abs(y0-y1)<30)g.quadraticCurveTo((x0+x1)/2,min(y0,y1)-60,x1,y1);else g.bezierCurveTo(x0,y0-d,x1,y1+d,x1,y1);g.stroke();
  if(flux&&!calm){const u=(t*.35+(x0*.0031+y0*.0017)%1+1)%1,v=1-u,X0=v*v*v*x0+3*v*v*u*x0+3*v*u*u*x1+u*u*u*x1,Y0=v*v*v*y0+3*v*v*u*(y0-d)+3*v*u*u*(y1+d)+u*u*u*y1;g.globalAlpha=al*sin(u*PI);g.drawImage(halo(CR),X0-13,Y0-13,26,26)}}
let templeA=1;
function draw(now){
  raf=requestAnimationFrame(draw);const t=now/1000,dt=min(.05,t-t0||0);t0=t;const e=calm?1:1-Math.exp(-dt*5.2);
  if(to){cam.x+=(to.x-cam.x)*e;cam.y+=(to.y-cam.y)*e;cam.z*=(to.z/cam.z)**e;if(abs(to.x-cam.x)<.5&&abs(to.y-cam.y)<.5&&abs(to.z/cam.z-1)<.002)to=null}
  const ch=mode==='chemin';templeA+=((ch?0:1)-templeA)*e;
  ids.forEach(x=>{const n=N[x],h=ch?(S.R[x]||HOME[x]):HOME[x];n.x+=(h[0]-n.x)*e;n.y+=(h[1]-n.y)*e;const a=ch?(S.R[x]?1:0):famSel?(fam(x)===famSel?1:.35):1;n.a+=(a-n.a)*e});
  g.setTransform(D,0,0,D,0,0);const k=max(W/1500,H/940);g.drawImage(ciel,(W-1600*k)/2-cam.x*cam.z*.03,(H-1000*k)/2-(cam.y+900)*cam.z*.03-10,1600*k,1000*k);
  g.setTransform(D*cam.z,0,0,D*cam.z,D*(W/2-cam.x*cam.z),D*(H/2-cam.y*cam.z));
  temple(templeA);
  /* liens */
  const foc=hov||(!ch?sel:null),z1=1/min(1,cam.z*1.6);
  ids.forEach(x=>T[x].pre.forEach(p=>{const a=N[p],b=N[x];if(ch){if(!S.R[x]||!S.R[p])return;const nx=S.nx.has(x)&&!S.A.has(x);if(nx&&p!==sel)return;const on=foc&&(x===foc||p===foc),ok=fait(p);lien(a,b,nx?'#8fb2ff':ok?OR:CR,(on?4.5:nx?2:2.8)*max(1,z1*.7),min(a.a,b.a)*(foc?on?1:.18:nx?.5:ok?.95:.5),!nx&&(on||!foc),t);return}
    if(foc){if(x!==foc&&p!==foc)return;lien(a,b,x===foc?OR:'#8fb2ff',3.4*z1*.8,.95,true,t);return}
    const f2=famSel&&(fam(x)===famSel||fam(p)===famSel),cross=fam(x)!==fam(p);lien(a,b,f2&&cross?(fam(x)===famSel?OR:'#8fb2ff'):CR,(f2&&cross?2.4:1.1)*z1*.8,(famSel?f2&&cross?.75:.04:.15)*templeA,false,t)}));
  /* étoiles */
  const mont=cam.z>.6||ch&&cam.z>.24;
  ids.forEach(x=>{const n=N[x];if(n.a<.02)return;const c=FC[fam(x)],d=fait(x),r=pret(x),me=x===sel||x===hov,near=foc&&(T[foc].pre.includes(x)||T[foc].next.includes(x)),dim=foc&&!me&&!near?.4:1,pu=r&&!calm?1+.22*sin(t*3+rk[x]):1,R=(d?56:r?46:30)*pu*(me?1.4:1)*max(1,z1*.62);
    g.globalAlpha=n.a*dim*(d?1:r?.95:.62);g.drawImage(halo(d?'#ffd873':c),n.x-R,n.y-R,R*2,R*2);
    g.globalAlpha=n.a*dim;const q=(d?8:6.5)*(me?1.3:1)*max(1,z1*.55);g.beginPath();if(d){for(let i=0;i<8;i++){const a=i*PI/4,s=i%2?q*.42:q*1.55;g.lineTo(n.x+sin(a)*s,n.y-cos(a)*s)}g.closePath();g.fillStyle='#fff3c9';g.fill()}else{g.arc(n.x,n.y,q,0,7);g.fillStyle=r?c:'#141a48';g.fill();g.strokeStyle=c;g.lineWidth=2.2*max(1,z1*.6);g.stroke()}
    if(me){g.globalAlpha=1;g.strokeStyle=CR;g.lineWidth=2*z1;g.beginPath();g.arc(n.x,n.y,q*2.5,0,7);g.stroke()}
    if(mont||me||near&&cam.z>.3){const fs=ch?max(15,min(33,12.5/cam.z)):mont?max(15,min(19,11.5/cam.z)):max(15,12.5/cam.z),L=coupe(T[x].name,ch?Math.round(max(90,((S.A.has(x)?S.lw[prof[x]]:175)-16)*15/fs)/10)*10:134);g.globalAlpha=n.a*dim;L.forEach((l,i)=>txt(l,n.x,n.y+q+11+(i+.4)*fs*1.12,fs,d?'#ffe7a6':CR,{b:fs*.3,w:me?700:600}))}});
  g.globalAlpha=1;
}
/* ---------- cadrages ---------- */
const libreW=()=>{const p=root.querySelector('.ci-p').getBoundingClientRect(),b=root.getBoundingClientRect();return W>820?{x0:0,x1:p.left-b.left,y0:64,y1:H}:{x0:0,x1:W,y0:58,y1:p.top-b.top}};
function cadre(x0,y0,x1,y1,zm=1.25){const L=libreW(),z=min(zm,(L.x1-L.x0-24)/(x1-x0),(L.y1-L.y0-24)/(y1-y0)),cx=(x0+x1)/2,cy=(y0+y1)/2;to={z,x:cx-((L.x0+L.x1)/2-W/2)/z,y:cy-((L.y0+L.y1)/2-H/2)/z};if(calm){Object.assign(cam,to);to=null}}
const vueTemple=()=>cadre(-1440,-2050,1370,80);
function vueChemin(){const V=Object.values(S.R),xs=V.map(v=>v[0]),ys=V.map(v=>v[1]);cadre(min(...xs)-110,min(...ys)-50,max(...xs)+110,max(...ys)+90,1.15)}

/* ---------- le panneau ---------- */
const puce=x=>`<button type="button" class="ci-c${fait(x)?' ok':pret(x)?' pr':''}" data-x="${x}"><i></i>${esc(T[x].name)}</button>`;
const mat={};ids.forEach(x=>T[x].pre.forEach(p=>{const a=fam(p),b=fam(x);if(a!==b){(mat[b]=mat[b]||{})[a]=(mat[b][a]||0)+1}}));
/* bas : ce qui porte f ; haut : ce que f porte ; échanges : liens entre voisins, ou à rebours du temple */
const RG={fond:0,struc:1,esp:2,chg:2,alea:2,disc:2,appl:3},rel=f=>{const n=(a,b)=>(mat[b]||{})[a]||0,K=Object.keys(FC).filter(k=>k!==f),v=k=>n(k,f)+n(f,k),tr=L=>L.sort((p,q)=>v(q)-v(p));return{b:tr(K.filter(k=>RG[k]<RG[f]&&n(k,f))),h:tr(K.filter(k=>RG[k]>RG[f]&&n(f,k))),e:tr(K.filter(k=>RG[k]===RG[f]&&v(k)||RG[k]>RG[f]&&n(k,f)>1&&!n(f,k))),v}};
function panneau(){
  const p=root.querySelector('.ci-p');p.scrollTop=0;
  if(sel){const t=T[sel],A=ordre(amont(sel)),nf=A.filter(fait).length,nx=A.find(pret)||(fait(sel)?null:sel),ch=mode==='chemin';
    p.innerHTML=`<p class="ci-s">${esc(BR[t.br].name)} · ${esc(LV[t.lv])}</p><h2>${esc(t.name)}</h2><p>${esc(t.mur)}</p><div class="btns"><a class="btn pri" href="${P.href(sel)}">Entrer dans le livre</a><button class="btn" type="button" data-m>${ch?'Voir dans le temple':'Voir son arbre'}</button></div>
<h3>Repose directement sur</h3><div class="ci-l">${t.pre.length?t.pre.map(puce).join(''):'<p>Rien. C\'est une racine : tu peux commencer ici.</p>'}</div>
<h3>Rend possible</h3><div class="ci-l">${t.next.length?t.next.map(puce).join(''):'<p>Rien sur cette carte : tu es à la frontière.</p>'}</div>
${A.length?`<h3>Le chemin, dans l'ordre</h3><p>${A.length} étape${A.length>1?'s':''} avant, ${nf?`${nf} déjà comprise${nf>1?'s':''}`:'aucune comprise pour l\'instant'}.${nx&&nx!==sel?` La prochaine : <b>${esc(T[nx].name)}</b>.`:''}</p><ol class="ci-o">${A.map(x=>`<li>${puce(x)}</li>`).join('')}<li>${puce(sel)}</li></ol>`:''}`;return}
  if(famSel){const f=famSel,q=rel(f),w=L=>L.map(k=>[k,q.v(k)]),bas=w(q.b),haut=w(q.h),ech=w(q.e),li=L=>L.map(([k,n])=>`<button type="button" class="ci-f" data-f="${k}"><span>${esc(FAM[k].name)}</span><i style="width:${max(8,n/12*100)}%;background:${FC[k]}"></i><small>${n} lien${n>1?'s':''}</small></button>`).join('');
    p.innerHTML=`<p class="ci-s">Région du temple</p><h2>${esc(FAM[f].name)}</h2>${Object.values(BR).filter(b=>b.fam===f).map(b=>{const L=BRT[b.id],n=L.filter(fait).length;return `<p><b>${esc(b.name)}</b>, ${n} sur ${L.length}. ${esc(b.q)}</p>`}).join('')}<h3>S'appuie sur</h3>${bas.length?li(bas):'<p>Rien : tout part de là.</p>'}<h3>Porte</h3>${haut.length?li(haut):'<p>C\'est le sommet.</p>'}${ech.length?`<h3>Échange avec</h3>${li(ech)}`:''}<div class="btns"><button class="btn" type="button" data-0>Tout le temple</button></div>`;return}
  const R=X.order.filter(pret).slice(0,6);
  p.innerHTML=`<h2>Qu'aimerais-tu comprendre ?</h2><div class="ci-l">${BUTS.map(([x,n])=>`<button type="button" class="ci-b" data-x="${x}" data-c="1">${n}</button>`).join('')}</div>
<h3>Comment lire la carte</h3><p>De bas en haut. Les fondations portent les nombres, qui portent quatre piliers, qui portent le toit. Chaque étoile repose sur les étoiles auxquelles elle est reliée en dessous.</p>
<p class="ci-g"><span class="ci-c ok"><i></i>Compris</span><span class="ci-c pr"><i></i>À ta portée</span><span class="ci-c"><i></i>Plus tard</span></p>
<h3>À ta portée maintenant</h3><div class="ci-l">${R.map(puce).join('')}</div><p class="ci-v">Tu préfères une liste ? <a href="#tableau">Voir tous les outils</a>.</p>`;
}
const url=()=>{try{history.replaceState(history.state,'','#etoiles'+(sel?'-'+sel:''))}catch(e){}};
function choisir(x,chemin){sel=x;famSel=null;if(chemin||mode==='chemin'){mode='chemin';S=arbre(x);panneau();vueChemin()}else{panneau();const h=HOME[x],V=[x,...T[x].pre,...T[x].next].map(y=>HOME[y]);cadre(min(...V.map(v=>v[0]))-130,min(...V.map(v=>v[1]))-60,max(...V.map(v=>v[0]))+130,max(...V.map(v=>v[1]))+90,1.05)}url()}
function region(f){sel=null;mode='temple';famSel=f;panneau();const b=COL[f]?[COL[f]-300,-1480,600,960]:FB[f];cadre(b[0],b[1],b[0]+b[2],b[1]+b[3],1);url()}
function zero(){sel=null;famSel=null;mode='temple';panneau();vueTemple();url()}

/* ---------- gestes ---------- */
const mond=(x,y)=>[(x-W/2)/cam.z+cam.x,(y-H/2)/cam.z+cam.y],pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function touche(x,y){const[u,v]=mond(x,y);let b=null,bd=max(26,20/cam.z);ids.forEach(k=>{const n=N[k];if(n.a<.3)return;const d=min(hypot(n.x-u,n.y-v),abs(n.x-u)<62&&v>n.y&&v<n.y+48&&cam.z>.6?20:1e9);if(d<bd){bd=d;b=k}});return b}
function lieu(x,y){if(mode==='chemin')return null;const[u,v]=mond(x,y);for(const[f,c]of Object.entries(COL))if(abs(u-c)<310&&v<-560&&v>-1466)return f;if(v>-2030&&v<-1466&&abs(u)<1330*(v+2030)/522)return'appl';for(const f of['fond','struc'])if(abs(u)<1290&&v>FB[f][1]&&v<FB[f][1]+FB[f][3]+30)return f;return null}
function zoom(x,y,k){to=null;const[u,v]=mond(x,y);cam.z=max(.14,min(2.4,cam.z*k));cam.x=u-(x-W/2)/cam.z;cam.y=v-(y-H/2)/cam.z}
function gestes(){
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,pos(e));if(ptrs.size===1)mv=0;if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch=hypot(a[0]-b[0],a[1]-b[1])}});
  cv.addEventListener('pointermove',e=>{const p=pos(e),o=ptrs.get(e.pointerId);if(!o){hov=e.pointerType==='mouse'?touche(...p):null;cv.style.cursor=hov||lieu(...p)?'pointer':'grab';return}
    if(ptrs.size===2){ptrs.set(e.pointerId,p);const[a,b]=[...ptrs.values()],d=hypot(a[0]-b[0],a[1]-b[1]);zoom((a[0]+b[0])/2,(a[1]+b[1])/2,d/(pinch||d));pinch=d;mv=99;return}
    mv+=abs(p[0]-o[0])+abs(p[1]-o[1]);if(mv>6){to=null;cam.x-=(p[0]-o[0])/cam.z;cam.y-=(p[1]-o[1])/cam.z}ptrs.set(e.pointerId,p)});
  const fin=e=>{const p=ptrs.get(e.pointerId);ptrs.delete(e.pointerId);if(!p||mv>6||e.type!=='pointerup')return;hov=null;const x=touche(...p);if(x){choisir(x);return}const f=lieu(...p);if(f&&f!==famSel)region(f);else if(mode!=='chemin')zero()};
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);cv.addEventListener('pointerleave',()=>hov=null);cv.addEventListener('wheel',e=>{e.preventDefault();zoom(...pos(e),Math.exp(-e.deltaY*.0014))},{passive:false})}
const taille=()=>{if(!root)return;const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;W=w;H=h;D=min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px'};
const touchesClavier=e=>{if(e.key==='Escape'&&root){if(sel||famSel)zero();else location.hash=back}};

function ouvre(x,de){
  if(de)back=de;
  if(!root){root=document.createElement('div');root.className='mo ciel';root.innerHTML=`<canvas tabindex="0" role="img" aria-label="Carte des 162 outils sous forme de temple étoilé. La recherche et le panneau donnent les mêmes informations en texte."></canvas><div class="ci-h"><a class="btn" id="ci-r"></a><button class="btn" type="button" id="ci-t">Tout le temple</button><input id="ci-q" type="search" list="ci-d" placeholder="Chercher un outil" aria-label="Chercher un outil" autocomplete="off"><datalist id="ci-d">${ids.map(y=>`<option value="${esc(T[y].name)}">`).join('')}</datalist></div><aside class="ci-p"></aside>`;document.body.append(root);cv=root.firstChild;g=cv.getContext('2d');ciel=ciel||fondCiel();
    ids.forEach(y=>N[y]={x:HOME[y][0],y:HOME[y][1],a:1});gestes();ouvre.ro=new ResizeObserver(()=>{taille();if(mode==='chemin'&&S)vueChemin();else if(!sel&&!famSel)vueTemple()});taille();ouvre.ro.observe(root);addEventListener('keydown',touchesClavier);
    root.querySelector('#ci-t').addEventListener('click',zero);const q=root.querySelector('#ci-q');q.addEventListener('input',()=>{const n=X.norm(q.value.trim()),y=n&&ids.find(k=>X.norm(T[k].name)===n);if(y){q.value='';q.blur();choisir(y,true)}});q.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const n=X.norm(q.value.trim()),y=n&&(ids.find(k=>X.norm(T[k].name).startsWith(n))||ids.find(k=>T[k].s.includes(n)));if(y){q.value='';q.blur();choisir(y,true)}});
    root.querySelector('.ci-p').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)choisir(b.dataset.x,!!b.dataset.c);else if(b.dataset.f)region(b.dataset.f);else if('m'in b.dataset){if(mode==='chemin'){mode='temple';choisir(sel)}else choisir(sel,true)}else if('0'in b.dataset)zero()});
    document.documentElement.style.overflow='hidden';t0=0;raf=requestAnimationFrame(draw)}
  const r=root.querySelector('#ci-r');r.href=back;r.textContent=back==='#monde'?'← La bibliothèque':/^#(livre|chapitre)/.test(back)?'← Le livre':'← Maths';
  if(x&&FAM[x])region(x);else if(x&&T[x]){mode='temple';choisir(x,true)}else zero();if(to&&!x){Object.assign(cam,to);cam.z*=calm?1:.8}}
function ferme(){if(!root)return;cancelAnimationFrame(raf);ouvre.ro.disconnect();removeEventListener('keydown',touchesClavier);root.remove();root=null;ptrs.clear();document.documentElement.style.overflow=document.querySelector('.mo')?'hidden':''}
return{ouvre,ferme,FC,mat,rel,prof,amont,etat:()=>({mode,sel,famSel,z:cam.z})}};
