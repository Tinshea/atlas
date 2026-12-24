/* Nombres et structures : arithmétique, algèbre élémentaire */

addFiche({id:'ar-compter',
phrase:"Compter, c'est associer un mot (un, deux, trois…) à chaque objet : le dernier mot prononcé dit combien il y en a.",
idee:"Les bergers font d'abord une encoche par bête. Puis les Mésopotamiens et les Indiens inventent la numération de position : la place d'un chiffre dit s'il compte des unités, des dizaines ou des centaines. Le zéro, venu d'Inde, marque une place vide.",
essentiel:["Compter = associer un à un les objets et les nombres 1, 2, 3…","Numération de position : 345 = 3 centaines + 4 dizaines + 5 unités.","Le zéro marque une place vide : sans lui, 305 et 35 se confondraient."],
resultats:[["Écriture décimale","Tout entier s'écrit de façon unique comme somme de chiffres multipliés par des puissances de 10."],["Autres bases","La même idée marche en base 2, 12 ou 60 (nos minutes et nos degrés)."],["Successeur","Tout entier n a un suivant n + 1 : il n'y a pas de plus grand entier."]],
exo:{q:"Décompose 2 026 en milliers, centaines, dizaines et unités.",a:"2 milliers, 0 centaine, 2 dizaines et 6 unités : 2 × 1 000 + 0 × 100 + 2 × 10 + 6."},
test:"Explique à quoi sert le 0 dans 305.",
info:"Les ordinateurs utilisent la même numération de position, en base 2.",
essai:"Fais varier le nombre : les encoches deviennent vite illisibles, alors que les paquets de 10 restent clairs.",
demo(b,M){
  const N=M.slider(b,{label:'Nombre d\'objets',min:1,max:250,val:37},up);
  const sc=M.fixed(b,460,240,(W,H)=>{const n=N.v,c=Math.floor(n/100),d=Math.floor(n%100/10),u=n%10;let s='<text x="0" y="16" font-size="13" fill="var(--mut)">Encoches</text>';
    const t=Math.min(n,60);for(let i=0;i<t;i++){const g=Math.floor(i/5),k=i%5,x=4+(g%12)*36,y=26+Math.floor(g/12)*30;s+=k<4?`<line x1="${x+k*6}" y1="${y}" x2="${x+k*6}" y2="${y+22}" stroke="var(--ink)" stroke-width="2"/>`:`<line x1="${x-3}" y1="${y+18}" x2="${x+22}" y2="${y+4}" stroke="var(--R)" stroke-width="2"/>`}
    if(n>60)s+=`<text x="440" y="70" text-anchor="end" font-size="13" fill="var(--mut)">… illisible</text>`;
    s+='<text x="0" y="186" font-size="13" fill="var(--mut)">Paquets de 10</text>';let x=0;
    for(let i=0;i<c;i++){s+=`<rect x="${x}" y="192" width="40" height="40" fill="var(--B)"/>`;x+=46}
    for(let i=0;i<d;i++){s+=`<rect x="${x}" y="192" width="7" height="40" fill="var(--R)"/>`;x+=11}
    for(let i=0;i<u;i++){s+=`<rect x="${x}" y="226" width="6" height="6" fill="var(--Y)" stroke="var(--ink)" stroke-width=".5"/>`;x+=9}return s});
  const o=M.out(b);
  function up(){const n=N.v;o.textContent=`${n} = ${Math.floor(n/100)} centaine(s) + ${Math.floor(n%100/10)} dizaine(s) + ${n%10} unité(s)`;sc.redraw()}
  up();
}});

addFiche({id:'ar-ops',
phrase:"Additionner, c'est réunir ; soustraire, mesurer un écart ; multiplier, répéter ; diviser, partager.",
idee:"Les tables d'argile babyloniennes et les abaques permettent de calculer vite. Au XIIIᵉ siècle, Fibonacci popularise en Europe les chiffres indo-arabes et les algorithmes écrits (poser une addition, une multiplication), qui remplacent peu à peu l'abaque.",
essentiel:["Addition et multiplication sont commutatives et associatives : l'ordre ne compte pas.","La multiplication se distribue sur l'addition : a × (b + c) = a × b + a × c. C'est le secret du calcul posé.","La division euclidienne donne un quotient et un reste : a = b × q + r, avec 0 ≤ r < b."],
resultats:[["Distributivité","a(b + c) = ab + ac."],["Division euclidienne","Pour b > 0, il existe un unique couple (q, r) avec a = bq + r et 0 ≤ r < b."],["Éléments neutres","a + 0 = a et a × 1 = a."]],
exo:{q:"Calcule 23 × 17 de tête en utilisant la distributivité.",a:"23 × 17 = 23 × 10 + 23 × 7 = 230 + 161 = 391."},
test:"Explique pourquoi 7 × 8 = 8 × 7 en dessinant un rectangle.",
info:"Les processeurs multiplient par décalages et additions : de la distributivité en base 2.",
essai:"Choisis une opération : la multiplication devient un rectangle de points, la division un partage avec un reste.",
demo(b,M){
  let op='m';M.seg(b,[['a','a + b'],['s','a − b'],['m','a × b'],['d','a ÷ b']],op,v=>{op=v;up()});
  const A=M.slider(b,{label:'a',min:0,max:40,val:17},up),B=M.slider(b,{label:'b',min:1,max:12,val:5},up);
  const sc=M.fixed(b,460,230,(W,H)=>{const a=A.v,c=B.v;let s='';
    if(op==='m'){const z=Math.min(420/Math.max(a,1),200/c,16);for(let i=0;i<c;i++)for(let j=0;j<a;j++)s+=`<circle cx="${20+j*z}" cy="${16+i*z}" r="${z*.35}" fill="${i%2?'var(--B)':'var(--R)'}"/>`}
    else if(op==='d'){const q=Math.floor(a/c),r=a%c,z=Math.min(200/c,24);for(let i=0;i<c;i++){s+=`<rect x="10" y="${8+i*z}" width="${Math.max(30,q*12+16)}" height="${z-4}" fill="none" stroke="var(--line)"/>`;for(let j=0;j<q;j++)s+=`<circle cx="${20+j*12}" cy="${8+i*z+(z-4)/2}" r="4.5" fill="var(--B)"/>`}for(let j=0;j<r;j++)s+=`<circle cx="${380+(j%6)*12}" cy="${20+Math.floor(j/6)*12}" r="4.5" fill="var(--R)"/>`;if(r)s+=`<text x="380" y="${H-10}" font-size="13" fill="var(--rt)">reste</text>`}
    else{const z=8,y=60;s+=`<rect x="10" y="${y}" width="${a*z}" height="26" fill="var(--B)"/><text x="10" y="${y-6}" font-size="13" fill="var(--mut)">a = ${a}</text>`;
      if(op==='a')s+=`<rect x="${10+a*z}" y="${y}" width="${c*z}" height="26" fill="var(--R)"/><text x="${10+a*z}" y="${y+46}" font-size="13" fill="var(--rt)">+ ${c}</text>`;
      else s+=`<rect x="${10+Math.max(0,a-c)*z}" y="${y}" width="${Math.min(a,c)*z}" height="26" fill="var(--R)" opacity=".55"/><text x="10" y="${y+46}" font-size="13" fill="var(--rt)">on enlève ${c}${c>a?' : on passe sous zéro':''}</text>`}
    return s});
  const o=M.out(b);
  function up(){const a=A.v,c=B.v;o.textContent=op==='a'?`${a} + ${c} = ${a+c}`:op==='s'?`${a} − ${c} = ${M.F(a-c,0)}`:op==='m'?`${c} rangées de ${a} : ${a} × ${c} = ${a*c}`:`${a} = ${c} × ${Math.floor(a/c)} + ${a%c} : quotient ${Math.floor(a/c)}, reste ${a%c}`;sc.redraw()}
  up();
}});

addFiche({id:'ar-frac',
phrase:"Une fraction, c'est un partage : 3/4, c'est couper en 4 parts égales et en prendre 3.",
idee:"Les Égyptiens n'utilisent que des fractions de la forme 1/n ; les Indiens puis les Arabes écrivent p/q comme aujourd'hui. On comprend qu'une même quantité a plusieurs écritures (1/2 = 2/4), et que pour comparer ou additionner il faut un dénominateur commun.",
essentiel:["Multiplier le haut et le bas par le même nombre ne change pas la fraction : c'est ainsi qu'on simplifie.","a/b × c/d = ac/bd ; pour additionner, on réduit d'abord au même dénominateur.","Pourcentage = fraction sur 100 ; proportionnalité = même rapport partout (règle de trois)."],
resultats:[["Égalité","a/b = c/d si et seulement si ad = bc."],["Forme irréductible","Toute fraction s'écrit de façon unique p/q avec p et q sans diviseur commun, q > 0."],["Règle de trois","Si a/b = c/x, alors x = bc/a."]],
exo:{q:"Une recette pour 4 personnes demande 300 g de farine. Combien pour 6 ?",a:"Le rapport est 6/4 = 1,5, donc 300 × 1,5 = 450 g."},
test:"Explique pourquoi 1/2 + 1/3 ne vaut pas 2/5.",
info:"Les nombres à virgule flottante ne représentent pas exactement 1/3 ; certaines bibliothèques calculent avec des fractions exactes.",
essai:"Change le numérateur et le dénominateur : la barre se remplit, la fraction se simplifie et se convertit en pourcentage.",
demo(b,M){
  const P=M.slider(b,{label:'Parts prises (numérateur)',min:0,max:24,val:6},up),Q=M.slider(b,{label:'Parts au total (dénominateur)',min:1,max:24,val:8},up);
  const gcd=(a,c)=>c?gcd(c,a%c):a;
  const sc=M.fixed(b,460,130,(W,H)=>{const p=P.v,q=Q.v,bars=Math.max(1,Math.ceil(p/q));let s='';for(let k=0;k<bars;k++)for(let i=0;i<q;i++){const n=k*q+i,w=440/q;s+=`<rect x="${10+i*w}" y="${10+k*38}" width="${w-2}" height="30" fill="${n<p?'var(--B)':'var(--pan)'}" stroke="var(--ink)" stroke-width="1"/>`}return s});
  const o=M.out(b);
  function up(){const p=P.v,q=Q.v,g=gcd(p,q)||1;o.textContent=`${p}/${q}${g>1?` = ${p/g}/${q/g}`:''} = ${M.F(p/q,4)} = ${M.F(100*p/q,1)} %`;sc.redraw()}
  up();
}});

addFiche({id:'ar-neg',
phrase:"Les nombres négatifs sont les nombres sous zéro : des dettes, des températures sous la glace, des étages en sous-sol.",
idee:"Les calculateurs chinois des Neuf chapitres utilisent des bâtonnets rouges et noirs pour les gains et les dettes ; Brahmagupta (628) donne les règles de calcul. L'Europe ne les accepte vraiment qu'au XVIIᵉ siècle, en les plaçant sur une droite graduée, de part et d'autre de 0.",
essentiel:["Sur la droite graduée, ajouter fait avancer vers la droite, soustraire vers la gauche.","Soustraire un nombre, c'est ajouter son opposé : a − b = a + (−b).","Moins par moins donne plus : (−1) × (−1) doit valoir 1 pour que la distributivité reste vraie."],
resultats:[["Opposé","Tout entier a a un opposé −a, avec a + (−a) = 0."],["Règle des signes","(−a)(−b) = ab et (−a)b = −(ab)."],["Valeur absolue","|a| est la distance de a à 0 ; |a − b| est la distance entre a et b."]],
exo:{q:"Il fait −7 °C le matin et 5 °C l'après-midi. De combien la température a-t-elle monté ?",a:"5 − (−7) = 5 + 7 = 12 degrés."},
test:"Explique avec la distributivité pourquoi (−1) × (−1) = 1.",
info:"En machine, les entiers négatifs sont codés en complément à deux.",
essai:"Choisis une température de départ et une variation : la flèche se déplace sur la droite graduée.",
demo(b,M){
  const A=M.slider(b,{label:'Température de départ',min:-15,max:15,val:3,fmt:v=>M.F(v,0)+' °C'},up),D=M.slider(b,{label:'Variation',min:-15,max:15,val:-8,fmt:v=>(v>0?'+':'')+M.F(v,0)},up);
  const p=M.plot(b,{x:[-30,30],y:[-1,1],xs:5,h:130,L:12},g=>{const a=A.v,r=a+D.v;return g.arrow(a,0.2,r,0.2,D.v>=0?'var(--R)':'var(--B)')+g.dot(a,0.2,'var(--ink)',6)+g.dot(r,0.2,'var(--Y)',8)});
  const o=M.out(b);
  function up(){const a=A.v,d=D.v;o.textContent=`${M.F(a,0)} ${d>=0?'+':'−'} ${Math.abs(d)} = ${M.F(a+d,0)} °C`;p.redraw()}
  up();
}});

addFiche({id:'ar-div',
phrase:"Le PGCD de deux nombres, c'est le côté du plus grand carré qui pave exactement un rectangle de ces dimensions.",
idee:"Euclide (vers 300 av. J.-C.) décrit l'algorithme : on divise le plus grand par le plus petit, on recommence avec le diviseur et le reste, jusqu'à un reste nul. Le dernier reste non nul est le PGCD. C'est l'un des plus anciens algorithmes encore utilisés.",
essentiel:["Division euclidienne : a = bq + r, avec 0 ≤ r < b.","PGCD(a, b) = PGCD(b, r) : on remplace le problème par un plus petit, jusqu'à r = 0.","Bézout : il existe des entiers u et v avec au + bv = PGCD(a, b), qu'on obtient en remontant l'algorithme."],
resultats:[["Algorithme d'Euclide","PGCD(a, b) = PGCD(b, a mod b), et PGCD(a, 0) = a."],["Théorème de Bézout","a et b sont premiers entre eux si et seulement s'il existe u, v avec au + bv = 1."],["Lemme de Gauss","Si a divise bc et si a est premier avec b, alors a divise c."]],
exo:{q:"Calcule PGCD(84, 36) avec l'algorithme d'Euclide.",a:"84 = 2 × 36 + 12, puis 36 = 3 × 12 + 0. Le PGCD est 12."},
test:"Explique pourquoi l'algorithme d'Euclide s'arrête toujours.",
info:"L'algorithme d'Euclide étendu calcule les inverses modulaires utilisés par RSA.",
essai:"Choisis les côtés : on place le plus grand carré possible, puis on recommence dans ce qui reste. Le dernier carré donne le PGCD.",
demo(b,M){
  const A=M.slider(b,{label:'Côté a',min:1,max:100,val:84},up),B=M.slider(b,{label:'Côté b',min:1,max:100,val:36},up);
  function tiles(a,c){const sq=[],st=[];let x=0,y=0,w=a,h=c;while(w>0&&h>0){if(w>=h){const q=Math.floor(w/h);for(let k=0;k<q;k++)sq.push([x+k*h,y,h]);st.push(`${w} = ${q} × ${h} + ${w%h}`);x+=q*h;w-=q*h}else{const q=Math.floor(h/w);for(let k=0;k<q;k++)sq.push([x,y+k*w,w]);st.push(`${h} = ${q} × ${w} + ${h%w}`);y+=q*w;h-=q*w}}return[sq,st]}
  const sc=M.fixed(b,460,240,(W,H)=>{const a=A.v,c=B.v,z=Math.min(440/a,220/c),[sq]=tiles(a,c),sizes=[...new Set(sq.map(q=>q[2]))],cols=['var(--B)','var(--R)','var(--Y)','var(--ink)'];return sq.map(([x,y,s])=>`<rect x="${10+x*z}" y="${10+y*z}" width="${Math.max(1,s*z-1.5)}" height="${Math.max(1,s*z-1.5)}" fill="${cols[sizes.indexOf(s)%4]}" opacity=".85"/>`).join('')});
  const ol=M.el('ol','stp');b.append(ol);const o=M.out(b);
  function up(){const[sq,st]=tiles(A.v,B.v);ol.innerHTML=st.map(s=>`<li class="mono">${s}</li>`).join('');o.textContent=`PGCD(${A.v}, ${B.v}) = ${sq[sq.length-1][2]}`;sc.redraw()}
  up();
}});

addFiche({id:'ar-mod',
phrase:"Calculer modulo n, c'est calculer sur une horloge à n heures : après n − 1, on revient à 0.",
idee:"Gauss (1801) introduit la notation a ≡ b (mod n) : a et b ont le même reste dans la division par n. On peut alors additionner et multiplier les restes directement, comme on calcule des heures sans s'occuper des jours.",
essentiel:["a ≡ b (mod n) signifie que n divise a − b : même reste.","On additionne, soustrait et multiplie en ne gardant que les restes.","Diviser est plus délicat : a a un inverse modulo n seulement si PGCD(a, n) = 1."],
resultats:[["Compatibilité","Si a ≡ a′ et b ≡ b′ (mod n), alors a + b ≡ a′ + b′ et ab ≡ a′b′."],["Inverse","a est inversible modulo n si et seulement si PGCD(a, n) = 1."],["Preuve par 9","10 ≡ 1 (mod 9), donc un nombre a le même reste modulo 9 que la somme de ses chiffres."]],
exo:{q:"Nous sommes lundi. Quel jour serons-nous dans 100 jours ?",a:"100 = 14 × 7 + 2, donc 100 ≡ 2 (mod 7) : deux jours après lundi, mercredi."},
test:"Explique pourquoi la preuve par 9 fonctionne.",
info:"Tables de hachage, générateurs de nombres aléatoires, cryptographie, tableaux circulaires : le modulo est partout.",
essai:"Choisis n, puis a et b : la somme et le produit se lisent en tournant sur l'horloge.",
demo(b,M){
  let op='a';M.seg(b,[['a','a + b'],['m','a × b']],op,v=>{op=v;up()});
  const N=M.slider(b,{label:'Taille de l\'horloge n',min:2,max:24,val:12},up),A=M.slider(b,{label:'a',min:0,max:50,val:9},up),B=M.slider(b,{label:'b',min:0,max:50,val:5},up);
  const sc=M.fixed(b,300,300,(W,H)=>{const n=N.v,r=(op==='a'?A.v+B.v:A.v*B.v)%n,cx=150,cy=150,R=118;let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;for(let k=0;k<n;k++){const t=2*Math.PI*k/n,x=cx+R*Math.sin(t),y=cy-R*Math.cos(t),on=k===r;s+=`<circle cx="${x}" cy="${y}" r="${on?16:12}" fill="${on?'var(--Y)':k===A.v%n?'var(--B)':'var(--bg)'}" stroke="var(--ink)" stroke-width="1.5"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="700" fill="${k===A.v%n&&!on?'#fff':'var(--ink)'}">${k}</text>`}const t=2*Math.PI*r/n;return s+`<line x1="${cx}" y1="${cy}" x2="${cx+(R-24)*Math.sin(t)}" y2="${cy-(R-24)*Math.cos(t)}" stroke="var(--R)" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="var(--R)"/>`});
  const o=M.out(b);
  function up(){const n=N.v,v=op==='a'?A.v+B.v:A.v*B.v;o.textContent=`${A.v} ${op==='a'?'+':'×'} ${B.v} = ${v} ≡ ${v%n} (mod ${n})`;sc.redraw()}
  up();
}});

addFiche({id:'ar-reels',
phrase:"Les nombres réels remplissent toute la droite, sans trou : chaque longueur, même √2 ou π, y a sa place.",
idee:"Les Grecs découvrent que la diagonale d'un carré n'est pas une fraction de son côté. Il faut attendre Dedekind et Cantor (1872) pour construire rigoureusement ℝ : un réel est défini par les rationnels qui l'encadrent de plus en plus finement, comme ses développements décimaux.",
essentiel:["Les rationnels ont des trous : √2, π et e n'en sont pas.","Un réel s'approche par des encadrements décimaux aussi fins qu'on veut.","Propriété clé : toute partie non vide et majorée de ℝ a une plus petite borne supérieure. C'est elle qui fait marcher l'analyse."],
resultats:[["Borne supérieure","Toute partie non vide et majorée de ℝ admet une borne supérieure."],["Densité","Entre deux réels distincts, il y a toujours un rationnel et un irrationnel."],["Indénombrabilité","ℝ est indénombrable (Cantor), alors que ℚ est dénombrable."]],
exo:{q:"Encadre √2 entre deux décimaux à 10⁻² près.",a:"1,41² = 1,9881 < 2 < 1,42² = 2,0164, donc 1,41 < √2 < 1,42."},
test:"Explique pourquoi il n'existe pas de « nombre suivant » juste après 1 dans ℝ.",
info:"Les flottants n'ont qu'un nombre fini de valeurs : ils approchent ℝ sans jamais le remplir.",
essai:"Choisis un nombre et augmente la précision : l'intervalle qui l'encadre rétrécit, décimale après décimale, sans jamais tomber juste.",
demo(b,M){
  const V={r:['√2',Math.SQRT2],p:['π',Math.PI],e:['e',Math.E]};let k='r';
  M.seg(b,Object.entries(V).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const D=M.slider(b,{label:'Nombre de décimales',min:0,max:12,val:2},up);
  const sc=M.fixed(b,460,110,(W,H)=>{const x=V[k][1],d=D.v,st=10**-d,lo=Math.floor(x/st)*st;let s=`<line x1="20" y1="50" x2="440" y2="50" stroke="var(--ink)" stroke-width="2"/>`;for(let i=0;i<=10;i++){const px=20+i*42;s+=`<line x1="${px}" y1="42" x2="${px}" y2="58" stroke="var(--ink)"/>`}const px=20+(x-lo)/st*420;s+=`<circle cx="${px}" cy="50" r="7" fill="var(--R)"/><text x="20" y="85" font-size="13" fill="var(--mut)">${lo.toFixed(d)}</text><text x="440" y="85" text-anchor="end" font-size="13" fill="var(--mut)">${(lo+st).toFixed(d)}</text>`;return s});
  const o=M.out(b);
  function up(){const x=V[k][1],d=D.v,st=10**-d,lo=Math.floor(x/st)*st;o.textContent=`${lo.toFixed(d)} ≤ ${V[k][0]} < ${(lo+st).toFixed(d)}  (largeur 10${M.sup(-d)})`;sc.redraw()}
  up();
}});

addFiche({id:'ar-cplx',
phrase:"Un nombre complexe, c'est un point du plan. Le multiplier par i, c'est le faire tourner d'un quart de tour.",
idee:"Au XVIᵉ siècle, Cardan et Bombelli manipulent √(−1) pour résoudre des équations du 3ᵉ degré, sans trop y croire. Vers 1800, Argand et Gauss les représentent comme des points du plan : a + bi a pour coordonnées (a, b). Multiplier devient alors tourner et agrandir.",
essentiel:["z = a + bi est le point (a, b), avec i² = −1.","Le module |z| est la distance à 0, l'argument est l'angle avec l'axe horizontal.","Multiplier deux complexes multiplie les modules et additionne les angles : une rotation suivie d'un agrandissement."],
resultats:[["Forme exponentielle","z = r·e<sup>iθ</sup>, avec e<sup>iθ</sup> = cos θ + i sin θ (Euler)."],["Théorème fondamental de l'algèbre","Tout polynôme non constant a une racine complexe."],["Module","|zw| = |z|·|w| et |z + w| ≤ |z| + |w|."]],
exo:{q:"Calcule (1 + i)² et interprète le résultat.",a:"(1 + i)² = 1 + 2i + i² = 2i. Le point (1, 1) est à 45° avec un module √2 ; élever au carré double l'angle (90°) et met le module au carré (2) : on obtient 2i."},
test:"Explique pourquoi multiplier quatre fois de suite par i ramène au point de départ.",
info:"Signaux électriques, rotations en 2D, transformée de Fourier rapide : tout s'écrit avec des complexes.",
essai:"Déplace z (bleu) et w (noir) : leur produit (rouge) a pour angle la somme des angles, et pour longueur le produit des longueurs.",
demo(b,M){
  const p=M.plot(b,{eq:[4.2,4.2],xs:1,ys:1,h:320},g=>{const[a,c]=[Za.v,Zb.v],[d,e]=[Wa.v,Wb.v],pr=[a*d-c*e,a*e+c*d];return g.param(t=>Math.cos(t),t=>Math.sin(t),0,7,100,'var(--line)',1.5)+g.arrow(0,0,a,c,'var(--B)')+g.arrow(0,0,d,e,'var(--ink)')+g.arrow(0,0,pr[0],pr[1],'var(--R)')});
  const Za=M.slider(b,{label:'z : partie réelle',min:-2,max:2,step:0.1,val:1,fmt:v=>M.F(v,1)},up),Zb=M.slider(b,{label:'z : partie imaginaire',min:-2,max:2,step:0.1,val:1,fmt:v=>M.F(v,1)},up),Wa=M.slider(b,{label:'w : partie réelle',min:-2,max:2,step:0.1,val:0,fmt:v=>M.F(v,1)},up),Wb=M.slider(b,{label:'w : partie imaginaire',min:-2,max:2,step:0.1,val:1,fmt:v=>M.F(v,1)},up);
  const [k1,k2,k3]=M.kf(b,['z','w','z × w']);
  const ang=(x,y)=>M.F(Math.atan2(y,x)*180/Math.PI,0)+'°',st=(x,y)=>`${M.F(x,2)} ${y<0?'−':'+'} ${M.F(Math.abs(y),2)}i`;
  function up(){const[a,c,d,e]=[Za.v,Zb.v,Wa.v,Wb.v],x=a*d-c*e,y=a*e+c*d;k1.innerHTML=`${st(a,c)}<br><small>${M.F(Math.hypot(a,c),2)} · ${ang(a,c)}</small>`;k2.innerHTML=`${st(d,e)}<br><small>${M.F(Math.hypot(d,e),2)} · ${ang(d,e)}</small>`;k3.innerHTML=`${st(x,y)}<br><small>${M.F(Math.hypot(x,y),2)} · ${ang(x,y)}</small>`;p.redraw()}
  up();
}});

addFiche({id:'ar-fermat',
phrase:"Si p est premier, a puissance (p − 1) laisse toujours le reste 1 dans la division par p. C'est un test de primalité très rapide.",
idee:"Fermat l'énonce en 1640, Euler le prouve et le généralise : a<sup>φ(n)</sup> ≡ 1 (mod n) quand a est premier avec n, où φ(n) compte les entiers plus petits que n et premiers avec lui. Grâce à l'exponentiation rapide, on calcule ces puissances même avec des nombres de centaines de chiffres.",
essentiel:["Si p est premier et ne divise pas a : a<sup>p−1</sup> ≡ 1 (mod p).","Si le test échoue pour une base a, n est sûrement composé ; s'il réussit, n est seulement probablement premier.","On calcule a<sup>k</sup> mod n par carrés successifs : environ log₂ k multiplications."],
resultats:[["Petit théorème de Fermat","p premier et p ne divise pas a ⇒ a<sup>p−1</sup> ≡ 1 (mod p)."],["Théorème d'Euler","PGCD(a, n) = 1 ⇒ a<sup>φ(n)</sup> ≡ 1 (mod n)."],["Nombres de Carmichael","561 = 3 × 11 × 17 passe le test pour toute base première avec lui, sans être premier."]],
exo:{q:"Calcule 2¹⁰ mod 11 sans calculer 2¹⁰ en entier.",a:"11 est premier et ne divise pas 2, donc 2¹⁰ ≡ 1 (mod 11). Vérification : 2¹⁰ = 1 024 = 93 × 11 + 1."},
test:"Explique pourquoi un test de Fermat réussi ne prouve pas que n est premier.",
info:"Le test de Miller-Rabin, qui raffine celui-ci, sert à générer les nombres premiers des clés RSA.",
essai:"Choisis n et une base a : on calcule a<sup>n−1</sup> mod n. Essaie 561 avec a = 2, puis avec a = 3.",
demo(b,M){
  let n=561;const r=M.row(b);[7,15,91,97,341,561,1009,7919].forEach(v=>M.btn(r,String(v),()=>{n=v;up()}));
  const A=M.slider(b,{label:'Base a',min:2,max:20,val:2},up);const o=M.out(b),nt=M.note(b,'');
  const pw=(a,e,m)=>{let r2=1n,x=BigInt(a)%BigInt(m),k=BigInt(e),c=0;const M2=BigInt(m);while(k>0n){if(k&1n)r2=r2*x%M2;x=x*x%M2;k>>=1n;c++}return[r2,c]};
  const isP=v=>{if(v<2)return false;for(let d=2;d*d<=v;d++)if(v%d===0)return false;return true};
  const g=(x,y)=>y?g(y,x%y):x;
  function up(){const a=A.v,[res,c]=pw(a,n-1,n);o.textContent=`${a}${M.sup(n-1)} mod ${n} = ${res}`;nt.textContent=(g(a,n)!==1?`a et n ont un diviseur commun : n est composé. `:res===1n?'Test réussi : n est probablement premier. ':'Test échoué : n est certainement composé. ')+`En vrai, ${n} ${isP(n)?'est premier':'n\'est pas premier'}. Calcul en ${c} étapes de mise au carré au lieu de ${n-1} multiplications.`}
  up();
}});

addFiche({id:'ar-chinois',
phrase:"Si tu connais le reste d'un nombre dans la division par 3 et dans la division par 5, tu connais son reste dans la division par 15.",
idee:"Sun Zi (vers le IIIᵉ siècle) pose le problème : trouver un nombre qui laisse 2 quand on le divise par 3, 3 par 5 et 2 par 7. Le théorème chinois dit que si les diviseurs sont premiers entre eux, il y a une solution unique modulo leur produit, et Bézout permet de la construire.",
essentiel:["Si m et n sont premiers entre eux, le couple (x mod m, x mod n) détermine x mod mn.","Chaque couple de restes correspond à exactement un nombre entre 0 et mn − 1.","Calculer modulo mn revient à calculer modulo m et modulo n séparément, puis à recoller."],
resultats:[["Théorème chinois","Si PGCD(m, n) = 1, le système x ≡ a (mod m), x ≡ b (mod n) a une unique solution modulo mn."],["Structure","ℤ/mnℤ ≅ ℤ/mℤ × ℤ/nℤ quand PGCD(m, n) = 1."],["Multiplicativité","φ(mn) = φ(m)φ(n) si m et n sont premiers entre eux."]],
exo:{q:"Trouve x entre 0 et 14 avec x ≡ 2 (mod 3) et x ≡ 3 (mod 5).",a:"Les nombres ≡ 3 (mod 5) sont 3, 8, 13 ; parmi eux, 8 ≡ 2 (mod 3). Donc x = 8."},
test:"Explique pourquoi la méthode échoue avec m = 4 et n = 6.",
info:"RSA accélère le déchiffrement de près de 4 fois grâce au théorème chinois, en calculant modulo p et q séparément.",
essai:"Les nombres qui vérifient la première condition sont en bleu, la seconde en rouge : un seul est dans les deux quand m et n sont premiers entre eux.",
demo(b,M){
  const m=M.slider(b,{label:'m',min:2,max:8,val:3},up),n=M.slider(b,{label:'n',min:2,max:9,val:5},up),A=M.slider(b,{label:'Reste modulo m',min:0,max:7,val:2},up),B=M.slider(b,{label:'Reste modulo n',min:0,max:8,val:3},up);
  const g=M.html(b,'cg'),o=M.out(b);const gcd=(x,y)=>y?gcd(y,x%y):x;
  function up(){const M1=m.v,N=n.v,a=A.v%M1,c=B.v%N,L=M1*N;g.style.gridTemplateColumns=`repeat(${Math.min(12,L)},minmax(0,1fr))`;const sol=[];
    g.innerHTML=Array.from({length:L},(_,x)=>{const p=x%M1===a,q=x%N===c;if(p&&q)sol.push(x);return `<span class="${p&&q?'y':p?'b':q?'r':''}">${x}</span>`}).join('');
    o.textContent=`x ≡ ${a} (mod ${M1}) et x ≡ ${c} (mod ${N}) : ${sol.length?'x = '+sol.join(' ou '):'aucune solution'}${gcd(M1,N)!==1?` (PGCD(${M1}, ${N}) = ${gcd(M1,N)} : pas de garantie)`:''}`}
  up();
}});

addFiche({id:'ar-rsa',
phrase:"RSA, c'est un cadenas que tout le monde peut fermer, mais que seul celui qui connaît deux nombres premiers cachés peut ouvrir.",
idee:"Rivest, Shamir et Adleman (1977) publient n = pq et un exposant e ; chiffrer, c'est calculer m<sup>e</sup> mod n. Pour déchiffrer, il faut d, l'inverse de e modulo (p − 1)(q − 1), qu'on ne sait calculer qu'en connaissant p et q. Or retrouver p et q à partir de n est extrêmement long quand ils ont des centaines de chiffres.",
essentiel:["Clé publique (n, e) ; clé privée d, avec e·d ≡ 1 modulo (p − 1)(q − 1).","Chiffrer : c = m<sup>e</sup> mod n. Déchiffrer : m = c<sup>d</sup> mod n, grâce au théorème d'Euler.","Toute la sécurité repose sur la difficulté de factoriser n."],
resultats:[["Correction","Pour tout message m, (m<sup>e</sup>)<sup>d</sup> ≡ m (mod n)."],["Calcul de d","d s'obtient par l'algorithme d'Euclide étendu."],["Signature","On calcule avec d, tout le monde vérifie avec e."]],
exo:{q:"Avec p = 5, q = 11 et e = 3, calcule n, φ et d.",a:"n = 55, φ = 4 × 10 = 40, et d = 27 car 3 × 27 = 81 ≡ 1 (mod 40)."},
test:"Explique pourquoi publier n ne révèle pas d, alors que d se calcule facilement à partir de p et q.",
info:"Dans HTTPS, RSA sert surtout à signer les certificats : depuis TLS 1.3, l'échange de clés se fait avec des courbes elliptiques.",
essai:"Choisis deux petits nombres premiers et un message : le chiffrement brouille le nombre, la clé privée le retrouve.",
demo(b,M){
  let p=5,q=11;M.note(b,'p :','cap');M.seg(b,[5,7,11,13,17].map(v=>[v,String(v)]),p,v=>{p=v;up()});M.note(b,'q :','cap');M.seg(b,[3,11,13,19,23].map(v=>[v,String(v)]),q,v=>{q=v;up()});
  const Mm=M.slider(b,{label:'Message m',min:2,max:60,val:42},up);const o=M.html(b);
  const gcd=(x,y)=>y?gcd(y,x%y):x,inv=(e,f)=>{for(let d=1;d<f;d++)if(e*d%f===1)return d;return 0},pw=(a,e,m)=>{let r=1n,x=BigInt(a),k=BigInt(e),N=BigInt(m);x%=N;while(k>0n){if(k&1n)r=r*x%N;x=x*x%N;k>>=1n}return Number(r)};
  function up(){if(p===q){o.innerHTML='<p class="big">Choisis deux nombres premiers différents.</p>';return}const n=p*q,f=(p-1)*(q-1);let e=3;while(gcd(e,f)!==1)e+=2;const d=inv(e,f),m=Mm.v%n,c=pw(m,e,n),back=pw(c,d,n);
    o.innerHTML=`<table class="mt"><tbody><tr><th>Clé publique</th><td>n = ${p} × ${q} = ${n}, e = ${e}</td></tr><tr><th>Clé privée</th><td>φ = ${f}, d = ${d} (car ${e} × ${d} = ${e*d} ≡ 1 mod ${f})</td></tr><tr><th>Message</th><td>m = ${m}</td></tr><tr><th>Chiffré</th><td class="r">c = ${m}${M.sup(e)} mod ${n} = ${c}</td></tr><tr><th>Déchiffré</th><td class="y">${c}${M.sup(d)} mod ${n} = ${back}</td></tr></tbody></table>`}
  up();
}});

addFiche({id:'ar-quad',
phrase:"Certains nombres sont des carrés quand on calcule modulo p, d'autres non. Gauss a découvert une symétrie cachée qui relie p et q.",
idee:"Euler conjecture, et Gauss démontre en 1796, la loi de réciprocité quadratique : savoir si p est un carré modulo q dit si q est un carré modulo p, au signe près. Gauss en donnera huit preuves ; c'est l'un des points de départ de la théorie algébrique des nombres.",
essentiel:["Modulo un premier impair p, exactement la moitié des restes non nuls sont des carrés.","Le symbole de Legendre (a/p) vaut 1 si a est un carré non nul modulo p, et −1 sinon.","Réciprocité : (p/q) et (q/p) sont égaux, sauf si p et q sont tous deux de la forme 4k + 3, où ils sont opposés."],
resultats:[["Critère d'Euler","(a/p) ≡ a<sup>(p−1)/2</sup> (mod p)."],["Loi de réciprocité","(p/q)(q/p) = (−1)<sup>((p−1)/2)((q−1)/2)</sup>."],["Premier complément","−1 est un carré modulo p si et seulement si p ≡ 1 (mod 4)."]],
exo:{q:"−1 est-il un carré modulo 13 ? modulo 7 ?",a:"13 ≡ 1 (mod 4) : oui, 5² = 25 ≡ −1 (mod 13). 7 ≡ 3 (mod 4) : non."},
test:"Explique pourquoi exactement la moitié des restes non nuls sont des carrés modulo p.",
info:"Calculer des racines carrées modulo p sert en cryptographie, par exemple pour les courbes elliptiques.",
essai:"Choisis deux nombres premiers : les carrés modulo p s'allument, et la loi de réciprocité se vérifie.",
demo(b,M){
  const PR=[3,5,7,11,13,17,19,23,29,31];let p=13,q=7;
  M.note(b,'p :','cap');M.seg(b,PR.map(v=>[v,String(v)]),p,v=>{p=v;up()});M.note(b,'q :','cap');M.seg(b,PR.map(v=>[v,String(v)]),q,v=>{q=v;up()});
  const g=M.html(b,'cg'),o=M.html(b);
  const leg=(a,P)=>{a=((a%P)+P)%P;if(!a)return 0;let r=1,x=a,e=(P-1)/2;while(e){if(e&1)r=r*x%P;x=x*x%P;e>>=1}return r===1?1:-1};
  function up(){const sq=new Set();for(let x=1;x<p;x++)sq.add(x*x%p);g.style.gridTemplateColumns=`repeat(${Math.min(p-1,15)},minmax(0,1fr))`;g.innerHTML=Array.from({length:p-1},(_,i)=>`<span class="${sq.has(i+1)?'y':''}">${i+1}</span>`).join('');
    if(p===q){o.innerHTML='<p class="note">Choisis q différent de p pour tester la réciprocité.</p>';return}
    const a=leg(q,p),c=leg(p,q),pred=((p-1)/2*(q-1)/2)%2?-1:1;
    o.innerHTML=`<p class="big" style="font-size:18px">(${q}/${p}) = ${a} · (${p}/${q}) = ${c} · produit ${a*c}, et la loi prédit ${pred}.</p><p class="note">En jaune : les carrés non nuls modulo ${p}, il y en a ${sq.size} sur ${p-1}.</p>`}
  up();
}});

addFiche({id:'ar-zeta',
phrase:"Les nombres premiers semblent tomber au hasard, mais leur nombre jusqu'à x suit une loi très régulière : environ x divisé par ln x.",
idee:"Gauss, adolescent, remarque vers 1792 que la densité des premiers près de x vaut environ 1/ln x. Riemann (1859) relie leur répartition aux zéros d'une fonction complexe ζ(s). Hadamard et de la Vallée Poussin démontrent en 1896 le théorème des nombres premiers ; l'hypothèse de Riemann, qui préciserait l'erreur, est toujours ouverte.",
essentiel:["π(x), le nombre de premiers jusqu'à x, est proche de x / ln x, et encore plus de Li(x).","ζ(s) = Σ 1/nˢ code les premiers grâce au produit d'Euler.","L'hypothèse de Riemann, sur la position des zéros de ζ, contrôlerait l'écart entre π(x) et Li(x)."],
resultats:[["Théorème des nombres premiers","π(x) ~ x / ln x quand x tend vers +∞."],["Produit eulérien","Σ 1/nˢ = Π 1/(1 − p<sup>−s</sup>) sur les premiers p, pour s > 1."],["Euler","La somme des inverses des nombres premiers diverge."]],
exo:{q:"Combien de nombres premiers y a-t-il environ jusqu'à un million ?",a:"10⁶ / ln(10⁶) ≈ 10⁶ / 13,8 ≈ 72 400. Le vrai nombre est 78 498 ; Li(10⁶) ≈ 78 628 est bien plus proche."},
test:"Explique pourquoi les nombres premiers se raréfient sans jamais s'arrêter.",
info:"Générer une clé RSA demande en moyenne environ ln(n) essais pour tomber sur un nombre premier de la bonne taille.",
essai:"Fais varier x : l'escalier compte les premiers, x / ln x (bleu) et Li(x) (rouge) le suivent de plus en plus fidèlement en proportion.",
demo(b,M){
  const MX=100000,sv=new Uint8Array(MX+1);for(let i=2;i*i<=MX;i++)if(!sv[i])for(let j=i*i;j<=MX;j+=i)sv[j]=1;const cum=new Uint32Array(MX+1);for(let i=2;i<=MX;i++)cum[i]=cum[i-1]+(sv[i]?0:1);
  const Li=x=>{let s=0,n=400,h=(x-2)/n;for(let i=0;i<=n;i++){const t=2+i*h;s+=(i===0||i===n?.5:1)/Math.log(t)}return s*h};
  const X=M.slider(b,{label:'x',min:2,max:5,step:0.01,val:4,fmt:v=>M.F(Math.round(10**v),0)},up);
  const p=M.plot(b,{x:()=>[0,10**X.v],y:()=>[0,cum[Math.round(10**X.v)]*1.15+1],xs:()=>M.nice(10**X.v/4),ys:()=>M.nice(cum[Math.round(10**X.v)]*1.15/4+1),h:250,L:56,yf:v=>M.F(v,0),xf:v=>M.F(v,0)},g=>{const x=10**X.v;return g.path(t=>cum[Math.max(0,Math.floor(t))],0,x,400,'var(--ink)',2)+g.path(t=>t>2?t/Math.log(t):NaN,2,x,200,'var(--B)',2.5)+g.path(t=>t>2.5?Li(t):NaN,2.5,x,60,'var(--R)',2.5)});
  const [k1,k2,k3]=M.kf(b,['π(x)','x / ln x','Li(x)']);
  function up(){const x=Math.round(10**X.v);k1.textContent=M.F(cum[x],0);k2.textContent=M.F(x/Math.log(x),0);k3.textContent=x>2?M.F(Li(x),0):'—';p.redraw()}
  up();
}});

addFiche({id:'ar-courbes',
phrase:"Sur une courbe elliptique, on sait additionner deux points : la droite qui les relie recoupe la courbe en un troisième point, qu'on retourne.",
idee:"Diophante cherchait déjà les solutions rationnelles d'équations du 3ᵉ degré. Au XXᵉ siècle, on comprend que les points d'une courbe y² = x³ + ax + b forment un groupe grâce à la construction de la corde et de la tangente. Ce groupe est au cœur de la preuve du théorème de Fermat (Wiles, 1994) et de la cryptographie moderne (Koblitz et Miller, 1985).",
essentiel:["P + Q : la droite (PQ) recoupe la courbe en R ; P + Q est le symétrique de R par rapport à l'axe horizontal.","Cette addition fait des points de la courbe un groupe, avec un « point à l'infini » pour zéro.","Sur un corps fini, calculer k·P est facile ; retrouver k à partir de k·P est très difficile : c'est la base de la cryptographie elliptique."],
resultats:[["Loi de groupe","L'addition corde-tangente est commutative et associative."],["Théorème de Mordell (1922)","Les points rationnels forment un groupe engendré par un nombre fini de points."],["Borne de Hasse","Sur ℤ/pℤ, le nombre de points est entre p + 1 − 2√p et p + 1 + 2√p."]],
exo:{q:"Sur y² = x³ − x, que vaut (0, 0) + (1, 0) ?",a:"La droite qui les relie est l'axe y = 0, qui recoupe la courbe en (−1, 0). Ce point est son propre symétrique : (0, 0) + (1, 0) = (−1, 0)."},
test:"Explique pourquoi la droite qui passe par deux points de la courbe la recoupe en un troisième.",
info:"Une clé elliptique de 256 bits offre une sécurité comparable à une clé RSA de 3 072 bits.",
essai:"Déplace P et Q sur la courbe : la droite rouge donne le troisième point, et son reflet (jaune) est P + Q.",
demo(b,M){
  const A=M.slider(b,{label:'a',min:-3,max:1,step:0.1,val:-2,fmt:v=>M.F(v,1)},up),B=M.slider(b,{label:'b',min:0,max:3,step:0.1,val:2,fmt:v=>M.F(v,1)},up);
  const f=x=>x**3+A.v*x+B.v,xm=()=>{let l=-4,h=4;for(let i=0;i<60;i++){const m=(l+h)/2;if(f(m)>0)h=m;else l=m}let x=h;for(let t=4;t>-4;t-=0.01)if(f(t)<0){x=t+0.01;break}return x};
  const pt=t=>{const x0=xm(),x=x0+t*(2.6-x0);return[x,Math.sqrt(Math.max(0,f(x)))]};
  const p=M.plot(b,{x:[-3,3.6],y:[-6,6],xs:1,ys:2,h:300},g=>{const[P,Q]=[pt(tp.v),pt(tq.v)];let m;if(Math.abs(P[0]-Q[0])<1e-6){m=(3*P[0]**2+A.v)/(2*P[1]||1e-9)}else m=(Q[1]-P[1])/(Q[0]-P[0]);const x3=m*m-P[0]-Q[0],y3=P[1]+m*(x3-P[0]);
    return g.path(x=>Math.sqrt(f(x)),-3,3.6,600)+g.path(x=>-Math.sqrt(f(x)),-3,3.6,600)+g.line(-3,P[1]+m*(-3-P[0]),3.6,P[1]+m*(3.6-P[0]),'var(--R)',2)+g.line(x3,y3,x3,-y3,'var(--mut)',1.5,'stroke-dasharray="4 4"')+g.dot(P[0],P[1],'var(--B)',7)+g.dot(Q[0],Q[1],'var(--B)',7)+g.dot(x3,y3,'var(--R)',6)+g.dot(x3,-y3,'var(--Y)',9)});
  const tp=M.slider(b,{label:'Position de P',min:0,max:1,step:0.01,val:0.15,fmt:v=>M.F(v,2)},up),tq=M.slider(b,{label:'Position de Q',min:0,max:1,step:0.01,val:0.55,fmt:v=>M.F(v,2)},up);
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const[P,Q]=[pt(tp.v),pt(tq.v)];let m=Math.abs(P[0]-Q[0])<1e-6?(3*P[0]**2+A.v)/(2*P[1]||1e-9):(Q[1]-P[1])/(Q[0]-P[0]);const x3=m*m-P[0]-Q[0],y3=P[1]+m*(x3-P[0]);o.textContent=`y² = x³ ${A.v<0?'−':'+'} ${M.F(Math.abs(A.v),1)}x + ${M.F(B.v,1)} · P + Q ≈ (${M.F(x3,2)} ; ${M.F(-y3,2)})`;p.redraw()}
  up();
}});

addFiche({id:'ar-algnb',
phrase:"Dans certains systèmes de nombres, un même nombre se décompose de deux façons différentes en briques indécomposables. Il a fallu inventer les idéaux pour réparer ça.",
idee:"En 1847, Lamé croit avoir prouvé le théorème de Fermat en factorisant xⁿ + yⁿ avec des nombres complexes. Kummer remarque que la factorisation unique y échoue parfois : dans ℤ[√−5], 6 = 2 × 3 = (1 + √−5)(1 − √−5). Kummer invente les « nombres idéaux », que Dedekind transforme en idéaux, qui rétablissent l'unicité.",
essentiel:["La norme N(a + b√−5) = a² + 5b² est multiplicative : N(xy) = N(x)N(y).","2, 3, 1 + √−5 et 1 − √−5 sont irréductibles, car aucun élément n'a pour norme 2 ou 3.","Les idéaux, eux, se factorisent de façon unique en idéaux premiers (anneaux de Dedekind)."],
resultats:[["Multiplicativité","N(xy) = N(x)N(y)."],["Théorème de Dedekind","Dans l'anneau des entiers d'un corps de nombres, tout idéal non nul se factorise de façon unique en idéaux premiers."],["Nombre de classes","Il mesure l'écart à la factorisation unique : il vaut 2 pour ℤ[√−5]."]],
exo:{q:"Vérifie que (1 + √−5)(1 − √−5) = 6.",a:"(1 + √−5)(1 − √−5) = 1 − (√−5)² = 1 − (−5) = 6."},
test:"Explique pourquoi aucun élément de ℤ[√−5] n'a une norme égale à 2.",
info:"Le crible algébrique, le meilleur algorithme connu pour factoriser de grands entiers, calcule dans des corps de nombres.",
essai:"Choisis a et b : la norme a² + 5b² s'affiche. Les normes 2 et 3 n'apparaissent jamais, donc 2 et 3 ne se cassent pas, et pourtant 6 a deux décompositions.",
demo(b,M){
  const A=M.slider(b,{label:'a',min:-4,max:4,val:1},up),B=M.slider(b,{label:'b',min:-3,max:3,val:1},up);const o=M.out(b),g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(10,minmax(0,1fr))';M.note(b,'En jaune : les normes de 1 à 30 atteintes par au moins un élément a + b√−5.');
  const hit=new Set();for(let a=-6;a<=6;a++)for(let c=-3;c<=3;c++)hit.add(a*a+5*c*c);
  M.note(b,'6 = 2 × 3 : normes 4 × 9 = 36.<br>6 = (1 + √−5)(1 − √−5) : normes 6 × 6 = 36.<br>Aucun de ces quatre facteurs ne se décompose davantage.');
  function up(){const a=A.v,c=B.v;o.textContent=`N(${a} ${c<0?'−':'+'} ${Math.abs(c)}√−5) = ${a}² + 5 × ${c}² = ${a*a+5*c*c}`;g.innerHTML=Array.from({length:30},(_,i)=>`<span class="${hit.has(i+1)?'y':''}">${i+1}</span>`).join('')}
  up();
}});

addFiche({id:'ae-lettre',
phrase:"Une lettre, c'est une boîte qui peut contenir n'importe quel nombre. Une formule écrite avec des lettres marche pour tous les nombres à la fois.",
idee:"Diophante abrège déjà l'inconnue ; Viète (1591) utilise systématiquement des lettres, pour les inconnues comme pour les nombres connus. On peut alors démontrer une règle une fois pour toutes, par exemple (a + b)² = a² + 2ab + b², en la lisant comme une aire.",
essentiel:["Développer : a(b + c) = ab + ac. Factoriser : faire le chemin inverse.","Trois identités remarquables suffisent presque toujours : (a + b)², (a − b)² et (a + b)(a − b).","Une formule se vérifie en remplaçant les lettres par des nombres, mais se démontre avec les règles de calcul."],
resultats:[["Distributivité","a(b + c) = ab + ac."],["Carré d'une somme","(a + b)² = a² + 2ab + b²."],["Différence de carrés","(a + b)(a − b) = a² − b²."]],
exo:{q:"Calcule 101² de tête.",a:"(100 + 1)² = 10 000 + 200 + 1 = 10 201."},
test:"Explique avec un dessin pourquoi (a + b)² n'est pas égal à a² + b².",
info:"Une formule de tableur s'écrit avec des références (des lettres) et s'applique à toutes les lignes.",
essai:"Change a et b : le grand carré (a + b)² se découpe en a², b² et deux rectangles ab.",
demo(b,M){
  const A=M.slider(b,{label:'a',min:1,max:9,val:5},up),B=M.slider(b,{label:'b',min:1,max:9,val:3},up);
  const sc=M.fixed(b,300,300,(W,H)=>{const a=A.v,c=B.v,z=270/(a+c),x=15,y=15,L=(px,py,t,f)=>`<text x="${px}" y="${py}" text-anchor="middle" font-size="15" font-weight="700" fill="${f}">${t}</text>`;
    return `<rect x="${x}" y="${y}" width="${a*z}" height="${a*z}" fill="var(--B)"/><rect x="${x+a*z}" y="${y}" width="${c*z}" height="${a*z}" fill="var(--Y)"/><rect x="${x}" y="${y+a*z}" width="${a*z}" height="${c*z}" fill="var(--Y)"/><rect x="${x+a*z}" y="${y+a*z}" width="${c*z}" height="${c*z}" fill="var(--R)"/>`+L(x+a*z/2,y+a*z/2+5,'a²','#fff')+L(x+a*z+c*z/2,y+a*z/2+5,'ab','#111318')+L(x+a*z/2,y+a*z+c*z/2+5,'ab','#111318')+L(x+a*z+c*z/2,y+a*z+c*z/2+5,'b²','#fff')});
  const o=M.out(b);
  function up(){const a=A.v,c=B.v;o.textContent=`(${a} + ${c})² = ${a}² + 2 × ${a} × ${c} + ${c}² : ${(a+c)**2} = ${a*a} + ${2*a*c} + ${c*c}`;sc.redraw()}
  up();
}});

addFiche({id:'ae-puiss',
phrase:"Une puissance, c'est une multiplication répétée : 2⁵ = 2 × 2 × 2 × 2 × 2. Elle grandit beaucoup plus vite qu'on ne l'imagine.",
idee:"Archimède, dans L'Arénaire, invente une façon d'écrire des nombres gigantesques pour compter les grains de sable de l'univers. Les règles aⁿ × aᵐ = aⁿ⁺ᵐ permettent de calculer sur les exposants, et la notation scientifique (x × 10ⁿ) écrit les très grands comme les très petits nombres.",
essentiel:["aⁿ × aᵐ = aⁿ⁺ᵐ et (aⁿ)ᵐ = aⁿᵐ : on additionne ou on multiplie les exposants.","a⁰ = 1 et a⁻ⁿ = 1/aⁿ : les exposants négatifs donnent les petits nombres.","Notation scientifique : 6,02 × 10²³. Doubler 10 fois multiplie par environ 1 000 (2¹⁰ = 1 024)."],
resultats:[["Produit","aⁿ·aᵐ = aⁿ⁺ᵐ."],["Puissance de puissance","(aⁿ)ᵐ = aⁿᵐ."],["Racines","√a = a<sup>1/2</sup>, et la racine n-ième de a vaut a<sup>1/n</sup>."]],
exo:{q:"Écris 0,000 45 et 3 200 000 en notation scientifique, puis calcule leur produit.",a:"4,5 × 10⁻⁴ et 3,2 × 10⁶ ; produit : 14,4 × 10² = 1,44 × 10³ = 1 440."},
test:"Explique pourquoi a⁰ vaut 1, en calculant aⁿ ÷ aⁿ de deux façons.",
info:"Un octet code 2⁸ = 256 valeurs ; une adresse IPv6, 2¹²⁸.",
essai:"Plie une feuille de 0,1 mm en deux, encore et encore : à partir de combien de pliages son épaisseur dépasse-t-elle la distance Terre-Lune ?",
demo(b,M){
  const N=M.slider(b,{label:'Nombre de pliages',min:0,max:50,val:10},up);const[k1,k2]=M.kf(b,['Épaisseur','2ⁿ']);const o=M.out(b);o.style.fontSize='18px';
  const p=M.plot(b,{x:[0,50],y:[-4,12],xs:10,ys:4,h:200,L:52,yf:v=>'10'+M.sup(v)+' m'},g=>g.path(n=>Math.log10(1e-4*2**n),0,50)+g.hline(Math.log10(330),'var(--B)')+g.hline(Math.log10(8849),'var(--Y)')+g.hline(Math.log10(3.844e8),'var(--R)')+g.dot(N.v,Math.log10(1e-4*2**N.v),'var(--ink)',6));
  M.note(b,'Échelle logarithmique. Bleu : tour Eiffel (330 m). Jaune : Everest (8 849 m). Rouge : distance Terre-Lune (384 400 km, environ).');
  const fmt=m=>m<1e-2?M.F(m*1000,2)+' mm':m<1000?M.F(m,2)+' m':M.F(m/1000,0)+' km';
  function up(){const n=N.v,m=1e-4*2**n;k1.textContent=fmt(m);k2.textContent=(2n**BigInt(n)).toLocaleString('fr-FR');o.textContent=m>3.844e8?'Plus loin que la Lune !':m>8849?"Plus haut que l'Everest.":m>330?'Plus haut que la tour Eiffel.':'';p.redraw()}
  up();
}});

addFiche({id:'ae-sys',
phrase:"Un système, c'est plusieurs équations à satisfaire en même temps. Sur un dessin, c'est le point où deux droites se croisent.",
idee:"Les Neuf chapitres chinois (vers le Iᵉʳ siècle) résolvent déjà des systèmes par élimination, une méthode proche du pivot de Gauss. On élimine une inconnue par substitution (on l'exprime et on remplace) ou par combinaison (on additionne des multiples des équations).",
essentiel:["Deux inconnues demandent en général deux équations indépendantes.","Substitution ou combinaison : on élimine une inconnue pour revenir à une seule équation.","Sur le dessin : droites sécantes (une solution), parallèles (aucune), confondues (une infinité)."],
resultats:[["Système 2 × 2","ax + by = e, cx + dy = f a une unique solution si ad − bc ≠ 0."],["Cas dégénéré","Si ad − bc = 0 : aucune solution ou une infinité."],["Généralisation","Le pivot de Gauss résout n équations à n inconnues."]],
exo:{q:"Forfait A : 10 € + 0,50 €/h. Forfait B : 2 € + 1 €/h. À partir de combien d'heures A est-il moins cher ?",a:"10 + 0,5h = 2 + h donne h = 16. Au-delà de 16 heures, A est moins cher."},
test:"Explique ce que signifie, sur le dessin, un système sans solution.",
info:"Moteurs physiques, tableurs, logiciels de calcul : tous résolvent des systèmes linéaires en permanence.",
essai:"Règle l'abonnement et le prix à l'heure des deux forfaits : le point de croisement dit à partir de quand l'un devient plus avantageux.",
demo(b,M){
  const A0=M.slider(b,{label:'Forfait A : abonnement',min:0,max:30,val:10,fmt:v=>v+' €'},up),A1=M.slider(b,{label:'Forfait A : prix par heure',min:0,max:3,step:0.1,val:0.5,fmt:v=>M.F(v,2)+' €'},up),B0=M.slider(b,{label:'Forfait B : abonnement',min:0,max:30,val:2,fmt:v=>v+' €'},up),B1=M.slider(b,{label:'Forfait B : prix par heure',min:0,max:3,step:0.1,val:1,fmt:v=>M.F(v,2)+' €'},up);
  const p=M.plot(b,{x:[0,40],y:[0,130],xs:10,ys:20,h:240,L:46,xf:v=>v+' h',yf:v=>v+' €'},g=>{const h=(B0.v-A0.v)/(A1.v-B1.v);return g.path(x=>A0.v+A1.v*x,0,40,2,'var(--B)',3)+g.path(x=>B0.v+B1.v*x,0,40,2,'var(--R)',3)+(isFinite(h)&&h>=0&&h<=40?g.dot(h,A0.v+A1.v*h,'var(--Y)',8):'')});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const d=A1.v-B1.v,h=(B0.v-A0.v)/d;o.textContent=Math.abs(d)<1e-9?(A0.v===B0.v?'Droites confondues : les forfaits sont identiques.':'Droites parallèles : pas de croisement, un forfait est toujours moins cher.'):h<0?'Le croisement est avant 0 heure : un forfait gagne toujours.':`Croisement à ${M.F(h,1)} h, pour ${M.F(A0.v+A1.v*h,2)} €. Au-delà, le forfait ${A1.v<B1.v?'A (bleu)':'B (rouge)'} est moins cher.`;p.redraw()}
  up();
}});

addFiche({id:'ae-eq2',
phrase:"Une équation du second degré, c'est chercher où une parabole coupe l'axe : deux points, un seul, ou aucun.",
idee:"Les scribes babyloniens (vers −1800) résolvent des problèmes d'aires qui y mènent ; al-Khwarizmi (IXᵉ siècle) les traite en complétant un carré, géométriquement. La formule moderne en découle, et tout repose sur le discriminant Δ = b² − 4ac.",
essentiel:["Compléter le carré : ax² + bx + c = a[(x + b/2a)² − Δ/4a²].","Δ > 0 : deux solutions ; Δ = 0 : une seule ; Δ < 0 : aucune réelle (deux complexes).","Somme des racines −b/a, produit c/a : de quoi vérifier un calcul en un coup d'œil."],
resultats:[["Formule","x = (−b ± √Δ) / 2a, avec Δ = b² − 4ac."],["Relations de Viète","x₁ + x₂ = −b/a et x₁x₂ = c/a."],["Sommet","La parabole a son sommet en x = −b/2a."]],
exo:{q:"Résous x² − 5x + 6 = 0.",a:"Δ = 25 − 24 = 1, donc x = (5 ± 1)/2 : x = 3 ou x = 2. Vérification : somme 5, produit 6."},
test:"Explique pourquoi le sommet de la parabole est pile au milieu des deux racines.",
info:"Trajectoires balistiques, collisions entre objets en mouvement dans un jeu vidéo : on y résout sans cesse des équations du second degré.",
essai:"Change a, b et c : la parabole bouge, Δ change de signe, et les racines apparaissent ou disparaissent.",
demo(b,M){
  const A=M.slider(b,{label:'a',min:-3,max:3,step:0.1,val:1,fmt:v=>M.F(v,1)},up),B=M.slider(b,{label:'b',min:-6,max:6,step:0.1,val:-1,fmt:v=>M.F(v,1)},up),C=M.slider(b,{label:'c',min:-6,max:6,step:0.1,val:-2,fmt:v=>M.F(v,1)},up);
  const f=x=>A.v*x*x+B.v*x+C.v;
  const p=M.plot(b,{x:[-6,6],y:[-8,8],xs:1,ys:2,h:260},g=>{let o=g.path(f);const D=B.v**2-4*A.v*C.v;if(Math.abs(A.v)>1e-9){if(D>=0){const r=Math.sqrt(D);[(-B.v-r)/(2*A.v),(-B.v+r)/(2*A.v)].forEach(x=>{o+=g.dot(x,0,'var(--Y)',8)})}const xv=-B.v/(2*A.v);o+=g.dot(xv,f(xv),'var(--B)',5)}return o});
  const o=M.out(b);
  function up(){const a=A.v,c=B.v,d=C.v,D=c*c-4*a*d;if(Math.abs(a)<1e-9){o.textContent='a = 0 : ce n\'est plus une équation du second degré.';p.redraw();return}o.textContent=`Δ = ${M.F(D,2)} : `+(D>1e-9?`deux racines, x = ${M.F((-c-Math.sqrt(D))/(2*a),3)} et x = ${M.F((-c+Math.sqrt(D))/(2*a),3)}`:D>-1e-9?`une racine double, x = ${M.F(-c/(2*a),3)}`:'aucune racine réelle');p.redraw()}
  up();
}});

addFiche({id:'ae-poly',
phrase:"Un polynôme, c'est une somme de puissances de x. Ses racines, là où il s'annule, suffisent presque à le décrire entièrement.",
idee:"Après les formules de Cardan (degré 3) et de Ferrari (degré 4), on cherche en vain une formule pour le degré 5 ; Abel prouve en 1824 qu'il n'en existe pas. On étudie alors les polynômes pour eux-mêmes : un polynôme de degré n a au plus n racines, et chaque racine donne un facteur.",
essentiel:["Si r est racine de P, alors P(x) = (x − r)Q(x) : chaque racine donne un facteur.","Un polynôme de degré n a au plus n racines réelles, et exactement n complexes en comptant les multiplicités.","Les coefficients sont des fonctions symétriques des racines : ce sont les relations de Viète."],
resultats:[["Factorisation","r est racine de P si et seulement si (x − r) divise P."],["Nombre de racines","Un polynôme non nul de degré n a au plus n racines."],["Abel-Ruffini","Il n'y a pas de formule générale par radicaux à partir du degré 5."]],
exo:{q:"Factorise P(x) = x³ − 6x² + 11x − 6, sachant que 1 est racine.",a:"P(x) = (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3)."},
test:"Explique pourquoi un polynôme de degré 3 à coefficients réels a toujours au moins une racine réelle.",
info:"Les codes correcteurs Reed-Solomon et le partage de secret de Shamir reposent sur l'interpolation de polynômes.",
essai:"Place les trois racines : la courbe passe par elles, et les coefficients développés se recalculent.",
demo(b,M){
  const R=[M.slider(b,{label:'Racine r₁',min:-3,max:3,step:0.1,val:-2,fmt:v=>M.F(v,1)},up),M.slider(b,{label:'Racine r₂',min:-3,max:3,step:0.1,val:0.5,fmt:v=>M.F(v,1)},up),M.slider(b,{label:'Racine r₃',min:-3,max:3,step:0.1,val:2,fmt:v=>M.F(v,1)},up)];
  const P=x=>R.reduce((s,r)=>s*(x-r.v),1);
  const p=M.plot(b,{x:[-4,4],y:[-12,12],xs:1,ys:4,h:250},g=>g.path(P)+R.map(r=>g.dot(r.v,0,'var(--Y)',8)).join(''));
  const o=M.out(b);o.style.fontSize='18px';
  const t=(c,s)=>(c<0?' − ':' + ')+M.F(Math.abs(c),2)+s;
  function up(){const[a,c,d]=R.map(r=>r.v),s1=a+c+d,s2=a*c+a*d+c*d,s3=a*c*d;o.textContent='P(x) = x³'+t(-s1,'x²')+t(s2,'x')+t(-s3,'');p.redraw()}
  up();
}});
