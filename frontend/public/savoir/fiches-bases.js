/* Fiches complètes hors analyse : les premières démos de la page, reprises au format fiche. */

addFiche({id:'lo-prop',
phrase:"Une proposition est une phrase soit vraie, soit fausse. Les connecteurs (et, ou, non, si… alors) permettent de les combiner sans ambiguïté.",
idee:"Aristote classe les raisonnements valides ; Boole (1847) les transforme en calcul ; Frege (1879) fixe un langage précis. Chaque connecteur est défini par une table de vérité, qui donne sa valeur dans chaque situation possible.",
essentiel:["« P et Q » n'est vraie que si les deux le sont ; « P ou Q » l'est dès que l'une l'est (ou inclusif).","« Si P alors Q » n'est fausse que dans un cas : P vraie et Q fausse.","La réciproque Q ⇒ P ne dit pas la même chose ; la contraposée « non Q ⇒ non P », si."],
resultats:[["Contraposée","(P ⇒ Q) équivaut à (non Q ⇒ non P)."],["Lois de De Morgan","non (P et Q) = (non P) ou (non Q) ; non (P ou Q) = (non P) et (non Q)."],["Implication","(P ⇒ Q) équivaut à (non P) ou Q."]],
exo:{q:"Écris la négation de « s'il pleut, je prends mon parapluie ».",a:"« Il pleut et je ne prends pas mon parapluie. » En effet, non (P ⇒ Q) = P et non Q."},
test:"Explique pourquoi « si P alors Q » est considérée comme vraie quand P est fausse.",
info:"Conditions if / and / or, simplification de conditions avec De Morgan, circuits logiques.",
essai:"P = « il pleut », Q = « le sol est mouillé ». Clique sur une situation : regarde quand la règle tient, et quand sa réciproque échoue.",
demo(b,M){
  const R=[[1,1],[1,0],[0,1],[0,0]],V=x=>x?'<td class="v">vrai</td>':'<td class="f">faux</td>';
  const X=["Il pleut et le sol est mouillé : tout est cohérent, la règle P ⇒ Q et sa réciproque Q ⇒ P sont vraies.","Il pleut mais le sol est sec : c'est le seul cas qui contredit la règle « s'il pleut, le sol est mouillé ».","Le sol est mouillé sans pluie (quelqu'un a arrosé) : la règle tient toujours, mais sa réciproque est fausse. Une implication et sa réciproque ne disent pas la même chose.","Ni pluie, ni sol mouillé : rien ne contredit la règle. Quand la condition n'est pas remplie, une implication est vraie par défaut."];
  const w=M.el('div','scroll');w.innerHTML='<table class="tt"><thead><tr><th>P</th><th>Q</th><th>P et Q</th><th>P ou Q</th><th>P ⇒ Q</th><th>Q ⇒ P</th></tr></thead><tbody>'+R.map(([p,q])=>`<tr tabindex="0">${V(p)}${V(q)}${V(p&&q)}${V(p||q)}${V(!p||q)}${V(!q||p)}</tr>`).join('')+'</tbody></table>';
  const st=M.el('style',null,'.tt{border-collapse:collapse;width:100%;text-align:center;font-size:15px}.tt th{padding:8px 6px;border-bottom:2px solid var(--ink);white-space:nowrap}.tt td{padding:11px 6px;border-bottom:1px solid var(--line);font-weight:700}.tt tbody tr{cursor:pointer}.tt .v{color:var(--bt)}.tt .f{color:var(--rt)}.tt tr.on td{background:var(--Y);color:#111318}');
  b.append(st,w);const o=M.out(b,'big');o.style.fontSize='18px';o.style.fontWeight='500';
  const rows=[...w.querySelectorAll('tbody tr')];
  const sel=i=>{rows.forEach((r,j)=>r.classList.toggle('on',i===j));o.textContent=X[i]};
  rows.forEach((r,i)=>{r.addEventListener('click',()=>sel(i));r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(i)}})});
  sel(2);
}});

addFiche({id:'ar-prem',
phrase:"Les nombres premiers sont les briques des entiers : tous les autres s'obtiennent en les multipliant entre eux.",
idee:"Euclide (vers 300 av. J.-C.) prouve qu'il existe une infinité de nombres premiers et que tout entier se décompose en produit de premiers. Gauss énonce clairement en 1801 que cette décomposition est unique, à l'ordre près.",
essentiel:["Premier = exactement deux diviseurs, 1 et lui-même. 1 n'est donc pas premier.","Tout entier ≥ 2 se décompose de façon unique en produit de nombres premiers.","Pour savoir si n est premier, il suffit d'essayer les diviseurs jusqu'à √n."],
resultats:[["Théorème d'Euclide","Il existe une infinité de nombres premiers."],["Théorème fondamental de l'arithmétique","La décomposition en facteurs premiers existe et est unique."],["Nombre de diviseurs","Si n = p₁<sup>a₁</sup> × … × p<sub>k</sub><sup>a<sub>k</sub></sup>, n a (a₁ + 1) × … × (a<sub>k</sub> + 1) diviseurs."]],
exo:{q:"Décompose 360 en facteurs premiers et donne son nombre de diviseurs.",a:"360 = 2³ × 3² × 5, donc (3 + 1)(2 + 1)(1 + 1) = 24 diviseurs."},
test:"Explique pourquoi il suffit de tester les diviseurs jusqu'à √n.",
info:"La sécurité de RSA repose sur la difficulté de décomposer le produit de deux très grands nombres premiers.",
essai:"Tape un nombre ou choisis un exemple : chaque case colorée est un atome premier. Essaie 97.",
demo(b,M){
  const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>SUP[c]).join('');
  const factor=n=>{const f=[];for(let d=2;d*d<=n;d+=d===2?1:2)while(n%d===0){f.push(d);n/=d}if(n>1)f.push(n);return f};
  const PC={2:['var(--Y)','#111318'],3:['var(--B)','#fff'],5:['var(--R)','#fff']};
  const i=M.el('input');i.type='number';i.min=2;i.max=1e9;i.step=1;i.value=360;i.id=M.id();i.inputMode='numeric';
  const lab=M.el('label','sl','<span>Un entier entre 2 et 1 000 000 000</span>');lab.htmlFor=i.id;b.append(lab,i);
  const r=M.row(b);[60,97,360,1001,2026].forEach(n=>M.btn(r,M.F(n,0),()=>{i.value=n;up()}));
  const o=M.out(b),tl=M.el('div');tl.style.cssText='display:flex;flex-wrap:wrap;gap:6px;min-height:50px';b.append(tl);const nt=M.note(b,'');
  i.addEventListener('input',up);
  function up(){const n=Number(i.value);if(!Number.isInteger(n)||n<2||n>1e9){o.textContent='Choisis un entier entre 2 et 1 000 000 000.';tl.innerHTML='';nt.textContent='';return}
    const f=factor(n),m=new Map();f.forEach(p=>m.set(p,(m.get(p)||0)+1));const pr=f.length===1;
    o.textContent=pr?`${M.F(n,0)} est un nombre premier`:`${M.F(n,0)} = `+[...m].map(([p,e])=>M.F(p,0)+(e>1?sup(e):'')).join(' × ');
    tl.innerHTML=f.map(p=>{const c=PC[p]||['var(--bg)','inherit'];return `<span style="min-width:46px;height:46px;padding:0 8px;display:grid;place-items:center;font-weight:700;border:2px solid var(--ink);background:${c[0]};color:${c[1]}">${M.F(p,0)}</span>`}).join('');
    const dv=[...m.values()].reduce((a,e)=>a*(e+1),1);
    nt.textContent=pr?"Ses seuls diviseurs sont 1 et lui-même : impossible de le casser en morceaux plus petits.":`${M.F(n,0)} a ${M.F(dv,0)} diviseurs, tous fabriqués avec ces atomes, et cette décomposition est la seule possible.`}
  up();
}});

addFiche({id:'ae-eq1',
phrase:"Une équation, c'est une balance en équilibre : tant que tu fais la même chose des deux côtés, elle reste en équilibre.",
idee:"Au IXᵉ siècle, al-Khwarizmi codifie deux gestes : al-jabr (déplacer un terme de l'autre côté) et al-muqabala (simplifier). Le mot « algèbre » vient de là. Viète puis Descartes ajoutent les lettres : on isole x en appliquant la même opération aux deux membres.",
essentiel:["On peut ajouter, retirer, multiplier ou diviser (par un nombre non nul) les deux côtés sans changer les solutions.","Stratégie : regrouper les x d'un côté, les nombres de l'autre, puis diviser.","On vérifie toujours en remplaçant x dans l'équation de départ."],
resultats:[["Forme générale","ax + b = c avec a ≠ 0 a une unique solution, x = (c − b)/a."],["Cas a = 0","On obtient 0 = c − b : aucune solution, ou une infinité si c = b."],["Équations équivalentes","Des opérations réversibles conservent l'ensemble des solutions."]],
exo:{q:"Résous 5x − 7 = 2x + 8.",a:"On retire 2x : 3x − 7 = 8 ; on ajoute 7 : 3x = 15 ; on divise par 3 : x = 5. Vérification : 25 − 7 = 18 et 10 + 8 = 18."},
test:"Explique pourquoi on n'a pas le droit de diviser les deux côtés par 0.",
info:"Résoudre une équation, c'est inverser un calcul, comme défaire une suite d'opérations dans un programme.",
essai:"Change le nombre de x et les poids : les étapes de résolution se recalculent, et la vérification confirme la solution.",
demo(b,M){
  const gcd=(a,c)=>{a=Math.abs(a);c=Math.abs(c);while(c)[a,c]=[c,a%c];return a};
  const eq=M.el('p','big');eq.style.cssText='text-align:center;font-size:30px;font-style:italic;margin:4px 0 0';b.append(eq);
  const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 360 166');sv.setAttribute('class','fig');sv.setAttribute('role','img');sv.setAttribute('aria-label','Balance en équilibre');b.append(sv);
  const A=M.slider(b,{label:'Nombre de x',min:1,max:9,val:3},up),Bv=M.slider(b,{label:'Poids ajouté à gauche',min:0,max:20,val:5},up),Cv=M.slider(b,{label:'Poids à droite',min:0,max:60,val:20},up);
  const ol=M.el('ol');ol.style.cssText='list-style:none;padding:0;margin:12px 0 0';b.append(ol);
  function bal(a,bb,c){let s='<path d="M180 128 L164 156 H196 Z" fill="var(--ink)"/><path d="M140 160 H220" stroke="var(--ink)" stroke-width="5"/><path d="M28 128 H332" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>';
    for(const x of[95,265])s+=`<path d="M${x} 128 V112 M${x-78} 110 H${x+78}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    for(let i=0;i<a;i++){const x=22+(i%5)*22,y=86-Math.floor(i/5)*22;s+=`<rect x="${x}" y="${y}" width="19" height="19" fill="var(--B)"/><text x="${x+9.5}" y="${y+14}" text-anchor="middle" font-size="14" font-style="italic" fill="#fff">x</text>`}
    const wt=(x,w,v)=>`<path d="M${x-w/2} 106 L${x-w/2+5} 80 H${x+w/2-5} L${x+w/2} 106 Z" fill="var(--Y)"/><text x="${x}" y="99" text-anchor="middle" font-size="15" font-weight="700" fill="#111318">${v}</text>`;
    if(bb)s+=wt(152,34,bb);if(c)s+=wt(265,48,c);sv.innerHTML=s}
  function up(){const a=A.v,bb=Bv.v,c=Cv.v,r=c-bb,X=(a===1?'':a)+'x',g=gcd(r,a)||1,p=r/g,q=a/g,xs=q===1?M.F(p,0):`${M.F(p,0)}/${q}`;
    eq.textContent=`${X}${bb?' + '+bb:''} = ${c}`;const st=[];
    if(bb)st.push([`On retire ${bb} des deux côtés`,`${X} = ${M.F(r,0)}`]);
    if(a>1)st.push([`On divise les deux côtés par ${a}`,`x = ${xs}${q>1?' ≈ '+M.F(r/a,2):''}`]);
    if(!bb&&a===1)st.push(['x est déjà seul',`x = ${c}`]);
    let v=a>1?`${a} × ${q>1||p<0?'('+xs+')':xs}`:xs;if(bb)v+=a>1?` + ${bb} = ${M.F(r,0)} + ${bb}`:` + ${bb}`;
    st.push(['On vérifie en remplaçant x',`${v} = ${c} ✓`]);
    ol.innerHTML=st.map(([t,e])=>`<li style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 14px;padding:10px 0;border-top:1px solid var(--line)"><span style="color:var(--mut);font-size:15px">${t}</span><b style="font-size:18px">${e}</b></li>`).join('');
    bal(a,bb,c)}
  up();
}});

addFiche({id:'ge-thales',
phrase:"Deux triangles de même forme ont des côtés proportionnels : si l'un est deux fois plus haut, il est aussi deux fois plus large.",
idee:"Selon la tradition, Thalès (VIᵉ siècle av. J.-C.) mesure la hauteur d'une pyramide en comparant son ombre à celle d'un bâton. Les rayons du soleil sont parallèles, donc les deux triangles ont la même forme, et les rapports de longueurs sont égaux.",
essentiel:["Triangles semblables ⇔ mêmes angles ⇔ côtés proportionnels.","Deux parallèles coupées par deux sécantes donnent des rapports égaux : c'est la configuration de Thalès.","Trois longueurs connues donnent la quatrième : c'est une règle de trois géométrique."],
resultats:[["Théorème de Thalès","Si (MN) ∥ (BC), alors AM/AB = AN/AC = MN/BC."],["Réciproque","Si les rapports sont égaux (et les points dans le même ordre), les droites sont parallèles."],["Agrandissement","Les longueurs sont multipliées par k, les aires par k², les volumes par k³."]],
exo:{q:"Un bâton de 1 m fait une ombre de 1,6 m. Au même moment, un arbre fait une ombre de 12 m. Quelle est sa hauteur ?",a:"H/12 = 1/1,6, donc H = 12 ÷ 1,6 = 7,5 m."},
test:"Explique pourquoi la mesure ne marche que si les deux ombres sont mesurées au même moment.",
info:"Mise à l'échelle en infographie et en cartographie : multiplier toutes les coordonnées par un même facteur.",
essai:"Change ta taille et les ombres : les rayons restent parallèles, et la hauteur de l'immeuble se recalcule.",
demo(b,M){
  const sc=M.svg(b,250,(W,HH)=>{const h=Hs.v,sp=Sp.v,sb=Sb.v,H=h*sb/sp,gy=HH-34,gap=36,bw=44,k=Math.min((W-bw-gap-44)/(sb+sp),(gy-40)/H),bx=16+bw,by=gy-H*k,ex=bx+sb*k,px=ex+gap,hy=gy-h*k,pe=px+sp*k;
    const ray=(x1,y1,x2,y2)=>`<line x1="${x2+(x1-x2)*1.35}" y1="${y2+(y1-y2)*1.35}" x2="${x2}" y2="${y2}" stroke="var(--Y)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    let s=`<circle cx="24" cy="20" r="11" fill="var(--Y)"/><line x1="0" y1="${gy}" x2="${W}" y2="${gy}" stroke="var(--ink)" stroke-width="2"/><line x1="${bx}" y1="${gy}" x2="${ex}" y2="${gy}" stroke="var(--mut)" stroke-width="7" opacity=".5"/><line x1="${px}" y1="${gy}" x2="${pe}" y2="${gy}" stroke="var(--mut)" stroke-width="7" opacity=".5"/><rect x="${bx-bw}" y="${by}" width="${bw}" height="${gy-by}" fill="var(--B)"/>`;
    for(let y=by+8;y<gy-14;y+=14)for(const x of[bx-bw+9,bx-bw+27])s+=`<rect x="${x}" y="${y}" width="8" height="7" fill="#fff" opacity=".55"/>`;
    s+=ray(bx,by,ex,gy)+ray(px,hy,pe,gy);const ph=gy-hy,r=Math.max(2,ph*.11);
    s+=`<g stroke="var(--ink)" stroke-width="${ph>30?2.5:1.5}" fill="none" stroke-linecap="round"><circle cx="${px}" cy="${hy+r}" r="${r}"/><path d="M${px} ${hy+2*r}V${gy-ph*.45}M${px-r*1.3} ${gy}L${px} ${gy-ph*.45}L${px+r*1.3} ${gy}M${px-r*1.5} ${hy+ph*.45}L${px} ${hy+ph*.3}L${px+r*1.5} ${hy+ph*.45}"/></g>`;
    s+=`<text x="${bx+6}" y="${by-6}" font-size="15" font-weight="700" fill="var(--rt)">H ≈ ${M.F(H,1)} m</text><text x="${px}" y="${hy-8}" text-anchor="middle" font-size="13" fill="var(--ink)">${M.F(h)} m</text><text x="${(bx+ex)/2}" y="${gy+22}" text-anchor="middle" font-size="13" fill="var(--mut)">ombre ${M.F(sb,1)} m</text><text x="${(px+pe)/2}" y="${gy+22}" text-anchor="middle" font-size="13" fill="var(--mut)">${M.F(sp)} m</text>`;
    return s});
  const Hs=M.slider(b,{label:'Ta taille',min:1.4,max:2,step:0.01,val:1.75,fmt:v=>M.F(v)+' m'},up),Sp=M.slider(b,{label:'Ton ombre',min:0.5,max:4,step:0.05,val:2,fmt:v=>M.F(v)+' m'},up),Sb=M.slider(b,{label:"Ombre de l'immeuble",min:5,max:40,step:0.5,val:18,fmt:v=>M.F(v,1)+' m'},up);
  const o=M.out(b),n=M.note(b,'');
  function up(){const h=Hs.v,sp=Sp.v,sb=Sb.v,H=h*sb/sp;o.textContent=`Hauteur ≈ ${M.F(H,1)} m`;n.textContent=`Les rayons du soleil sont parallèles, donc les deux triangles ont la même forme : H ÷ ${M.F(sb,1)} = ${M.F(h)} ÷ ${M.F(sp)}, d'où H = ${M.F(h)} × ${M.F(sb,1)} ÷ ${M.F(sp)}.`;sc.redraw()}
  up();
}});

addFiche({id:'op-extr',
phrase:"Pour trouver le meilleur choix, cherche l'endroit où la courbe arrête de monter : tout en haut, elle est à plat.",
idee:"Fermat (vers 1636) remarque qu'au sommet d'une courbe, une petite variation ne change presque rien : la tangente y est horizontale. Avec la dérivée, la règle devient : on cherche les extremums parmi les points où f′ = 0, puis on vérifie avec le signe de f′.",
essentiel:["Un maximum ou un minimum à l'intérieur de l'intervalle vérifie f′(x) = 0 : condition nécessaire, pas suffisante.","Le signe de f′ tranche : + puis − donne un maximum, − puis + un minimum.","Ne pas oublier les bords de l'intervalle : le meilleur choix s'y trouve parfois."],
resultats:[["Théorème de Fermat","Si f est dérivable et a un extremum local en un point intérieur a, alors f′(a) = 0."],["Dérivée seconde","f′(a) = 0 et f″(a) < 0 ⇒ maximum local."],["Existence","Une fonction continue sur un segment atteint toujours son maximum."]],
exo:{q:"Avec 20 m de grillage, quel enclos rectangulaire a la plus grande aire ?",a:"Côtés x et 10 − x : A(x) = x(10 − x), A′(x) = 10 − 2x = 0 pour x = 5. C'est le carré de 5 m de côté, 25 m²."},
test:"Explique pourquoi f′ = 0 ne suffit pas à garantir un maximum (pense à x³ en 0).",
info:"La même idée, en des millions de dimensions, sert à entraîner les modèles d'IA.",
essai:"Exemple fictif : un glacier choisit le prix p d'une glace, son bénéfice vaut B(p) = −20p² + 240p − 400 €. Fais glisser le prix et regarde la pente.",
demo(b,M){
  const Bf=q=>-20*q*q+240*q-400;
  const p=M.plot(b,{x:[1,11],y:[-220,380],xs:2,ys:200,h:260,L:58,xf:v=>v+' €',yf:v=>M.F(v,0)+' €'},g=>{const q=P.v,bq=Bf(q),m=-40*q+240;return [g.path(Bf,1,11)+g.line(q-1.8,bq-m*1.8,q+1.8,bq+m*1.8,'var(--R)',3)+g.dot(q,bq),Math.abs(q-6)>0.35?g.text(6,320,'sommet','middle','var(--mut)',-12):'']});
  const P=M.slider(b,{label:'Prix de la glace',min:1,max:11,step:0.1,val:4,fmt:v=>M.F(v,2)+' €'},up);
  const [k1,k2]=M.kf(b,['Bénéfice B(p)','Pente B′(p)']);const o=M.out(b);o.style.fontSize='18px';
  function up(){const q=P.v,m=-40*q+240;k1.textContent=M.F(Math.round(Bf(q)),0)+' €';k2.textContent=(m>0.5?'+':'')+M.F(Math.round(m),0);o.textContent=Math.abs(m)<1?"Pente nulle : la courbe est à plat. C'est le sommet : vendre à 6 € rapporte le plus (320 €).":m>0?'Pente positive : augmenter le prix fait encore monter le bénéfice.':'Pente négative : le sommet est dépassé, les clients fuient.';p.redraw()}
  up();
}});

addFiche({id:'pr-lgn',
phrase:"Un seul lancer de dé est imprévisible, mais sur 10 000 lancers, chaque face sort presque exactement une fois sur six.",
idee:"Jacques Bernoulli démontre (publication posthume en 1713) que la fréquence d'un événement se rapproche de sa probabilité quand on répète l'expérience. Le hasard individuel devient une régularité collective : c'est ce qui justifie les sondages et les assurances.",
essentiel:["La moyenne de n tirages indépendants tend vers l'espérance quand n grandit.","L'écart typique diminue comme 1/√n : 100 fois plus d'essais pour une précision 10 fois meilleure.","Elle ne dit rien d'un tirage isolé : après dix 6 de suite, le prochain lancer a toujours une chance sur six."],
resultats:[["Loi faible des grands nombres","Pour tout ε > 0, P(|X̄ₙ − μ| > ε) tend vers 0."],["Inégalité de Bienaymé-Tchebychev","P(|X − μ| ≥ t) ≤ σ²/t²."],["Loi forte","X̄ₙ tend vers μ presque sûrement."]],
exo:{q:"On lance une pièce 10 000 fois. Quel écart attendre entre la fréquence de pile et 50 % ?",a:"L'écart-type de la fréquence vaut √(0,5 × 0,5 / 10 000) = 0,005, soit environ un demi-point. Un écart de plus d'un point serait déjà rare."},
test:"Explique pourquoi un casino gagne à coup sûr sur l'année, tout en perdant souvent sur une soirée.",
info:"Les méthodes de Monte-Carlo et les tests A/B reposent sur cette loi.",
essai:"Lance par petits paquets, puis par 10 000 : les barres se rangent sur le trait rouge de 1/6.",
demo(b,M){
  let c=[0,0,0,0,0,0],last=0;for(let i=0;i<30;i++)c[Math.floor(Math.random()*6)]++;
  const r=M.row(b);[1,10,100,1000,10000].forEach(n=>M.btn(r,'+'+M.F(n,0),()=>roll(n)));M.btn(r,'Recommencer',()=>{c=[0,0,0,0,0,0];last=0;draw()});
  const bars=M.el('div');bars.setAttribute('aria-live','polite');b.append(bars);M.note(b,'Le trait rouge marque 1/6 ≈ 16,7 %.');const o=M.out(b),ls=M.note(b,'');o.style.fontSize='19px';
  function roll(n){for(let i=0;i<n;i++){const v=Math.floor(Math.random()*6);c[v]++;if(n===1)last=v+1}if(n>1)last=0;draw()}
  function draw(){const t=c.reduce((a,x)=>a+x,0);
    bars.innerHTML=c.map((x,i)=>{const f=t?x/t:0;return `<div style="display:grid;grid-template-columns:4.4em minmax(0,1fr) 4.4em;gap:10px;align-items:center;margin:8px 0;font-size:15px"><span>Face ${i+1}</span><div style="position:relative;height:28px;background:var(--pan)"><i style="position:absolute;inset:0 auto 0 0;width:${Math.min(100,f/.4*100)}%;background:var(--B)"></i><u style="position:absolute;top:-5px;bottom:-5px;left:41.67%;width:3px;background:var(--R)"></u></div><b style="text-align:right;font-variant-numeric:tabular-nums">${M.F(f*100,1)} %</b></div>`}).join('');
    const dev=t?Math.max(...c.map(x=>Math.abs(x/t-1/6)))*100:0;
    o.textContent=t?`${M.F(t,0)} lancer${t>1?'s':''} · plus grand écart avec 16,7 % : ${M.F(dev,1)} point${dev>=2?'s':''}`:"Aucun lancer pour l'instant.";ls.textContent=last?`Dernier lancer : ${last}`:''}
  draw();
}});

addFiche({id:'di-princ',
phrase:"Avec 3 hauts et 4 pantalons, tu as 3 × 4 = 12 tenues : des choix successifs se multiplient.",
idee:"Plutôt que d'énumérer les possibilités une à une, on les organise en étapes : si la première offre a choix et la seconde b choix quel que soit le premier, il y a a × b issues. C'est l'arbre des possibles, la base de tout dénombrement.",
essentiel:["Choix successifs : on multiplie.","Choix qui s'excluent (l'un ou l'autre) : on additionne.","Un mot de k caractères pris parmi n symboles : nᵏ possibilités."],
resultats:[["Principe multiplicatif","|A × B| = |A| × |B|."],["Principe additif","Si A et B sont disjoints, |A ∪ B| = |A| + |B|."],["Mots","Il y a nᵏ suites de longueur k sur un alphabet de n symboles."]],
exo:{q:"Un cadenas a un code de 4 chiffres. Combien de codes possibles ? Et si les quatre chiffres doivent être différents ?",a:"10⁴ = 10 000 codes. Avec des chiffres tous différents : 10 × 9 × 8 × 7 = 5 040."},
test:"Explique pourquoi allonger un mot de passe le renforce davantage qu'ajouter des symboles.",
info:"Taille des espaces de clés, coût des recherches exhaustives, attaques par force brute.",
essai:"Allonge le mot de passe, puis ajoute des types de caractères : compare ce qui fait grossir le total le plus vite.",
demo(b,M){
  const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>SUP[c]).join('');
  const L=M.slider(b,{label:'Longueur',min:4,max:20,val:8,fmt:v=>v+' caractères'},up);
  const sets=[['minuscules',26,1],['majuscules',26,1],['chiffres',10,1],['symboles',32,0]],r=M.row(b),cb=[];
  sets.forEach(([n,k,on])=>{const l=M.el('label');l.style.cssText='display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 12px;border:2px solid var(--ink);font-weight:600;font-size:15px;cursor:pointer';const i=M.el('input');i.type='checkbox';i.id=M.id();i.checked=!!on;i.style.cssText='width:20px;height:20px;accent-color:var(--B);margin:0';l.append(i,document.createTextNode(` ${n} (${k})`));i.addEventListener('input',up);r.append(l);cb.push([i,k])});
  const [k1,k2]=M.kf(b,['Combinaisons','Pour toutes les essayer']);const nt=M.note(b,'');M.note(b,'Hypothèse : une machine qui teste 10 milliards de mots de passe par seconde.');
  const dur=s=>{const pl=(v,w)=>`${M.F(v,0)} ${w}${v>=2?'s':''}`;if(s<1)return "moins d'une seconde";if(s<60)return pl(Math.round(s),'seconde');if(s<3600)return pl(Math.round(s/60),'minute');if(s<86400)return pl(Math.round(s/3600),'heure');const y=s/31557600;if(y<1)return pl(Math.round(s/86400),'jour');if(y<1e6)return pl(Math.round(y),'an');if(y<1e9){const v=Math.round(y/1e6);return `${M.F(v,0)} million${v>=2?'s':''} d'années`}if(y<1e12){const v=y/1e9;return `${M.F(v,1)} milliard${v>=2?'s':''} d'années`}const e=Math.floor(Math.log10(y));return `≈ ${M.F(y/10**e,1)} × 10${sup(e)} années`};
  function up(){const n=cb.reduce((a,[i,k])=>a+(i.checked?k:0),0),l=L.v;if(!n){k1.textContent='—';k2.textContent='—';nt.textContent='Coche au moins un type de caractère.';return}
    const s=(BigInt(n)**BigInt(l)).toString();let t;if(s.length<=12)t=M.F(Number(s),0);else{let m=Math.round(Number(s.slice(0,3))/10)/10,e=s.length-1;if(m>=10){m=1;e++}t='≈ '+M.F(m,1)+' × 10'+sup(e)}
    k1.textContent=t;k2.textContent=dur(Number(s)/1e10);nt.textContent=`${n}${sup(l)} : ${n} choix pour le premier caractère, multipliés par ${n} pour le deuxième, et ainsi de suite ${l} fois.`}
  up();
}});
