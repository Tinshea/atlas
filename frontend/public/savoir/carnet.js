/* Le carnet et les planètes que l'on fonde soi-même.
   Une note : {b texte, p planète, o livre de maths lié, e épinglée, at date, d endroit où elle est plantée}.
   Une planète : {n nom, g paysage, at date, k rang dans la galaxie, p planète autour de laquelle elle tourne}.
   « maths » existe toujours. Un seul étage : un satellite n'a pas de satellite. Une note sans planète est « en vrac ». */
const creerCarnet=X=>{const{esc,T,norm}=X,CLE='carte-carnet',MAX=2000;
let D={n:{},p:{}};try{const x=JSON.parse(localStorage.getItem(CLE)||'null');if(x&&x.n&&x.p)D=x}catch(e){}
const ecoute=new Set(),dit=()=>ecoute.forEach(f=>{try{f()}catch(e){console.error(e)}}),garde=()=>{try{localStorage.setItem(CLE,JSON.stringify(D))}catch(e){}};
const doc=k=>{const s=X.store();return s?s.db.doc('data/users/'+s.uid+'/'+k):null};
const PRE={n:'n-',p:'pl-'};
/* s : l'enregistrement est aussi dans le compte ; il ne quitte pas l'appareil */
const net=({s,...o})=>JSON.parse(JSON.stringify(o));
function pousse(g,id){const d=doc(PRE[g]+id),o=D[g][id];if(!d)return;if(!o){d.delete().catch(()=>{});return}d.set({t:g==='n'?'note':'planete',...net(o)}).then(()=>{if(D[g][id]===o){o.s=1;garde()}}).catch(()=>{})}
function pose(g,id,o){D[g][id]={...D[g][id],...o};delete D[g][id].s;garde();pousse(g,id);dit()}
function retire(g,id){delete D[g][id];garde();pousse(g,id);dit()}
/* le compte fait foi, sauf pour ce qui n'y est pas encore parti */
function sync(L){const v={n:{},p:{}};L.forEach(([k,o])=>{const g=k.startsWith('n-')?'n':k.startsWith('pl-')?'p':0;if(!g||!o)return;const{t,...r}=o;v[g][k.slice(PRE[g].length)]={...r,s:1}});
  let ch=false;const env=[];for(const g of['n','p']){for(const id in D[g])if(!D[g][id].s){v[g][id]=D[g][id];env.push([g,id])}if(JSON.stringify(Object.keys(v[g]).sort().map(i=>[i,net(v[g][i])]))!==JSON.stringify(Object.keys(D[g]).sort().map(i=>[i,net(D[g][i])])))ch=true}
  D=v;garde();env.forEach(([g,id])=>pousse(g,id));if(ch)dit()}
const uid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const notes=p=>Object.entries(D.n).map(([id,o])=>({id,...o})).filter(o=>p==null||(o.p||'')===p).sort((a,b)=>(b.e||0)-(a.e||0)||(b.at||0)-(a.at||0));
const planetes=()=>Object.entries(D.p).map(([id,o])=>({id,...o})).sort((a,b)=>(a.k||0)-(b.k||0)||(a.at||0)-(b.at||0));
/* la mère d'un satellite. Une mère disparue, ou elle-même satellite (deux appareils modifiés à la fois) : on redevient planète */
const mere=id=>{const p=D.p[id]&&D.p[id].p;return p==='maths'||p&&p!==id&&D.p[p]&&!D.p[p].p?p:''};
const satellites=p=>planetes().filter(x=>mere(x.id)===p),racines=()=>planetes().filter(x=>!mere(x.id));
const nomC=p=>p==='maths'?'Maths':D.p[p]?D.p[p].n:'En vrac',nomP=p=>mere(p)?nomC(mere(p))+' › '+nomC(p):nomC(p);
const existe=p=>p==='maths'||!!D.p[p],PAY=['foret','ocean','cristal','desert','fleurs','glace','champi','lune'];
const ajoute=o=>{const id=uid();pose('n',id,{b:o.b.trim().slice(0,MAX),p:o.p||'',o:o.o||null,e:0,at:Date.now(),d:o.d||null});return id};
const fonde=(n,g,p)=>{const m=satellites(p||'-').find(x=>norm(x.n)===norm(n.trim()));if(p&&m)return m.id;const id=uid().slice(0,8),k=1+Math.max(0,...Object.values(D.p).map(x=>x.k||0));pose('p',id,{n:n.trim().slice(0,40),g:g||PAY[k%PAY.length],at:Date.now(),k,...(p?{p}:{})});return id};
/* effacer ne perd jamais une idée : les notes d'un satellite reviennent à sa planète, celles d'une planète au vrac ; ses satellites deviennent des planètes */
const efface=id=>{const m=mere(id);satellites(id).forEach(x=>pose('p',x.id,{p:''}));Object.keys(D.n).forEach(i=>{if(D.n[i].p===id)pose('n',i,{p:m,d:null})});retire('p',id)};

/* ---------- choisir où va une note : une planète, un satellite, un satellite à créer sur-le-champ, ou nulle part ---------- */
const arbre=(sel,f)=>[{id:'maths'},...racines()].map(r=>[r,...satellites(r.id)].map((x,i)=>`<option value="${x.id}"${sel===x.id?' selected':''}>${esc(i?nomP(x.id):nomC(x.id))}</option>`).join('')).join('');
const themeDe=(base,th)=>th?satellites(base).find(x=>norm(x.n)===norm(th)):null;
const choix=({id,base='',sel,th,nom})=>{const t=base==='maths'?th:null,x=themeDe(base,t);if(sel==null)sel=x?x.id:base;const v=mere(base)||base||'maths';
  return`<div class="cx"><label for="${id}">${nom}</label><select id="${id}" data-cx data-base="${v}"><option value=""${sel===''?' selected':''}>En vrac</option>${arbre(sel)}${t&&!x?`<option value="+${esc(t)}">Nouveau satellite « ${esc(t)} »</option>`:''}<option value="+">Nouveau satellite…</option></select><div class="cx-n" hidden><label for="${id}-n">Son nom</label><input id="${id}-n" type="text" maxlength="40" autocomplete="off" placeholder="Un thème"><label for="${id}-m">Autour de</label><select id="${id}-m">${[{id:'maths'},...racines()].map(r=>`<option value="${r.id}"${r.id===v?' selected':''}>${esc(nomC(r.id))}</option>`).join('')}</select></div></div>`};
const branche=f=>{const s=f.querySelector('[data-cx]'),n=f.querySelector('.cx-n'),v=()=>{n.hidden=s.value!=='+';if(!n.hidden)n.querySelector('input').focus({preventScroll:true})};s.addEventListener('change',v);return v};
/* la planète choisie ; null s'il manque le nom du satellite à créer */
const lis=f=>{const s=f.querySelector('[data-cx]'),v=s.value;if(v[0]!=='+')return v;if(v.length>1)return fonde(v.slice(1),null,s.dataset.base);const i=f.querySelector('.cx-n input');if(!i.value.trim()){i.focus();return null}return fonde(i.value,null,f.querySelector('.cx-n select').value)};
const enMaths=p=>p==='maths'||mere(p)==='maths';

/* ---------- le panneau ---------- */
let boite=null,ed=null,flt='',mot='',ici={},avant=null;
const ou=()=>{const h=location.hash,m=h.match(/^#(?:livre|chapitre|outil|etoiles)-([a-z]+-[a-z0-9]+)$/),p=h.match(/^#planete-([0-9a-f]+)$/);const c=h==='#ile'&&window.MONDE&&window.MONDE.cur,q=c&&c.ici&&c.ici();return{p:p&&D.p[p[1]]?p[1]:/^#galaxie|^$/.test(h)?'':'maths',o:m&&T[m[1]]?m[1]:q&&T[q]?q:null}};
const jour=t=>t?new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:new Date(t).getFullYear()===new Date().getFullYear()?undefined:'numeric'}):'';
function liste(){const q=norm(mot.trim()),L=notes().filter(o=>(flt===''||flt===(existe(o.p)?o.p:'-')||mere(o.p)&&mere(o.p)===flt)&&(!q||norm(o.b+' '+(o.o?T[o.o].name:'')+' '+nomP(o.p)).includes(q)));
  const c=boite.querySelector('.ca-l');c.innerHTML=L.length?L.map(o=>`<li data-id="${o.id}"${o.e?' class="ep"':''}><p>${esc(o.b)}</p><small>${existe(o.p)?`<a href="${o.p==='maths'?'#ile':'#planete-'+o.p}">${esc(nomP(o.p))}</a> · `:''}${o.o&&T[o.o]?`<a href="${X.href(o.o)}">${esc(T[o.o].name)}</a> · `:''}${jour(o.at)}</small>${existe(o.p)?'':`<select class="ca-ra" aria-label="Ranger cette note"><option value="">Ranger sur…</option>${arbre('-')}<option value="+">Nouveau satellite…</option></select>`}<span><button type="button" data-a="e" aria-pressed="${!!o.e}">${o.e?'Détacher':'Épingler'}</button><button type="button" data-a="m">Modifier</button><button type="button" data-a="s">Supprimer</button></span></li>`).join(''):`<li class="vide">${notes().length?'Aucune note ne correspond.':'Ton carnet est vide. Écris la première chose que tu ne veux pas oublier.'}</li>`}
function forme(){const o=ed?D.n[ed]:null,f=boite.querySelector('form');f.innerHTML=`<label for="ca-t">${o?'Modifier la note':'Nouvelle note'}</label><textarea id="ca-t" maxlength="${MAX}" rows="4" placeholder="Une idée, une question, un lien…"></textarea>${choix({id:'ca-p',base:o?(existe(o.p)?o.p:''):ici.p,sel:o?(existe(o.p)?o.p:''):null,th:o?(o.o?X.fam(o.o):null):ici.o?X.fam(ici.o):null,nom:'La ranger sur'})}<div class="ca-r">${!o&&ici.o?`<button type="button" class="ca-k" title="Ne pas lier à ce livre">${esc(T[ici.o].name)} ×</button>`:''}<button class="btn pri" type="submit">${o?'Enregistrer':'Noter'}</button>${o?'<button type="button" class="btn" data-ann>Annuler</button>':''}</div>`;const t=f.querySelector('textarea');if(o)t.value=o.b;branche(f);
  const k=f.querySelector('.ca-k');if(k)k.addEventListener('click',()=>{const v=t.value;ici.o=null;forme();boite.querySelector('textarea').value=v});const a=f.querySelector('[data-ann]');if(a)a.addEventListener('click',()=>{ed=null;forme()})}
function filtre(){const s=boite.querySelector('#ca-f');s.innerHTML=`<option value="">Tout le carnet</option>${arbre('')}<option value="-">En vrac</option>`;s.value=flt;if(s.selectedIndex<0){flt='';s.value=''}}
const cle=e=>{if(e.key==='Escape'){e.stopPropagation();ferme()}};
function ouvre(o={}){
  ici={...ou(),...o};ed=o.id&&D.n[o.id]?o.id:null;if(boite){if(o.f!=null)flt=o.f;forme();filtre();liste();return}avant=document.activeElement;
  boite=document.createElement('section');boite.className='ca';boite.setAttribute('role','dialog');boite.setAttribute('aria-label','Carnet');
  boite.innerHTML='<header><h2>Carnet</h2><button type="button" class="ca-x" aria-label="Fermer le carnet">×</button></header><form></form><div class="ca-r"><input type="search" id="ca-q" placeholder="Chercher dans mes notes" aria-label="Chercher dans mes notes"><select id="ca-f" aria-label="Filtrer par planète"></select></div><ul class="ca-l"></ul>';
  document.body.append(boite);mot='';flt=o.f!=null?o.f:ici.p&&ici.p!=='maths'&&notes(ici.p).length?ici.p:'';forme();filtre();liste();
  boite.addEventListener('keydown',cle);boite.querySelector('.ca-x').addEventListener('click',ferme);
  boite.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const F=boite.querySelector('form'),t=F.querySelector('#ca-t'),b=t.value;if(!b.trim()){t.focus();return}const p=lis(F);if(p==null)return;if(ed){const c=D.n[ed],i=ed;ed=null;pose('n',i,{b:b.trim(),p,...(p!==(c.p||'')?{d:null,o:enMaths(p)?c.o||null:null}:{})})}else ajoute({b,p,o:enMaths(p)?ici.o:null});forme();boite.querySelector('#ca-t').focus()});
  boite.querySelector('form').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))e.currentTarget.requestSubmit()});
  boite.querySelector('#ca-q').addEventListener('input',e=>{mot=e.target.value;liste()});boite.querySelector('#ca-f').addEventListener('change',e=>{flt=e.target.value;liste()});
  boite.querySelector('.ca-l').addEventListener('change',e=>{const s=e.target.closest('.ca-ra');if(!s||!s.value)return;const id=s.closest('li').dataset.id;if(s.value==='+'){ed=id;forme();const x=boite.querySelector('#ca-p');x.value='+';x.dispatchEvent(new Event('change'));boite.scrollTop=0}else pose('n',id,{p:s.value,d:null})});
  boite.querySelector('.ca-l').addEventListener('click',e=>{if(e.target.closest('a')&&innerWidth<900){ferme();return}const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('li').dataset.id,a=b.dataset.a;if(a==='e')pose('n',id,{e:D.n[id].e?0:1});else if(a==='m'){ed=id;forme();boite.querySelector('textarea').focus();boite.scrollTop=0}else if(a==='s'){b.textContent='Vraiment ?';b.dataset.a='x';setTimeout(()=>{if(b.isConnected){b.textContent='Supprimer';b.dataset.a='s'}},3000)}else if(a==='x'){if(ed===id){ed=null;forme()}retire('n',id)}});
  boite.querySelector('#ca-t').focus({preventScroll:true})}
function ferme(){if(!boite)return;boite.remove();boite=null;ed=null;if(avant&&avant.isConnected)avant.focus({preventScroll:true})}
ecoute.add(()=>{if(boite){filtre();liste()}});
addEventListener('hashchange',()=>{if(boite&&!ed&&!boite.querySelector('#ca-t').value){ici=ou();forme()}});
addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='c'||e.metaKey||e.ctrlKey||e.altKey||e.repeat||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;e.preventDefault();boite?ferme():ouvre()});
return{notes,planetes,racines,satellites,mere,nomC,nomP,existe,choix,branche,lis,enMaths,vrac:()=>notes().filter(o=>!existe(o.p)),jour,ajoute,fonde,efface,pose,retire,sync,ouvre,ferme,MAX,note:id=>D.n[id],planete:id=>D.p[id],
  /* écouter les changements ; renvoie de quoi arrêter */
  suis(f){ecoute.add(f);return()=>ecoute.delete(f)}}};
