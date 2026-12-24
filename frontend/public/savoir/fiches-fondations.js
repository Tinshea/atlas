/* Fondations : logique, ensembles, catégories */

addFiche({id:'lo-quant',
phrase:"« Pour tout » et « il existe » sont les deux mots qui disent de combien d'objets on parle : tous, ou au moins un.",
idee:"Frege (1879) puis Peano introduisent des symboles pour ces deux mots : ∀ (pour tout) et ∃ (il existe). Leur ordre change le sens : « ∀x ∃y » laisse y dépendre de x, « ∃y ∀x » exige un même y pour tous. C'est ce qui rend enfin précises les définitions de limite ou de continuité.",
essentiel:["∀x P(x) : P est vraie pour chaque x. ∃x P(x) : P est vraie pour au moins un x.","L'ordre compte : ∀x ∃y (chacun a le sien) n'est pas ∃y ∀x (un seul pour tous).","Pour nier, on échange ∀ et ∃ et on nie la fin : non (∀x P(x)) = ∃x non P(x)."],
resultats:[["Négation de ∀","non (∀x P(x)) équivaut à ∃x non P(x) : un contre-exemple suffit."],["Négation de ∃","non (∃x P(x)) équivaut à ∀x non P(x)."],["Ordre","∃y ∀x P(x, y) entraîne ∀x ∃y P(x, y), mais pas l'inverse."]],
exo:{q:"Écris la négation de « tout étudiant a réussi au moins un examen ».",a:"« Il existe un étudiant qui n'a réussi aucun examen. » On passe de ∀x ∃y à ∃x ∀y non."},
test:"Explique la différence entre « tout le monde a une mère » et « il existe une mère de tout le monde ».",
info:"Les fonctions all() et any() d'un langage de programmation, et les requêtes SQL avec EXISTS.",
essai:"Clique sur les cases pour changer qui aime quoi. Regarde « ∀x ∃y » rester vrai alors que « ∃y ∀x » devient faux.",
demo(b,M){
  const P=['Ana','Ben','Cléa','Dan'],D=['pâtes','riz','soupe','tarte'];let R=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
  const w=M.html(b,'scroll'),o=M.html(b);
  w.addEventListener('click',e=>{const t=e.target.closest('button[data-i]');if(!t)return;R[+t.dataset.i][+t.dataset.j]^=1;draw()});
  const V=(v,s)=>`<p style="margin:6px 0"><b style="color:${v?'var(--bt)':'var(--rt)'}">${v?'vrai':'faux'}</b> · ${s}</p>`;
  function draw(){
    w.innerHTML='<table class="mt"><thead><tr><th>x aime y</th>'+D.map(d=>`<th>${d}</th>`).join('')+'</tr></thead><tbody>'+P.map((p,i)=>`<tr><th>${p}</th>`+D.map((d,j)=>`<td><button class="btn" type="button" data-i="${i}" data-j="${j}" aria-pressed="${!!R[i][j]}" style="min-width:44px;padding:0 6px">${R[i][j]?'oui':'—'}</button></td>`).join('')+'</tr>').join('')+'</tbody></table>';
    const ae=R.every(r=>r.some(Boolean)),ea=D.findIndex((d,j)=>R.every(r=>r[j])),aa=R.every(r=>r.every(Boolean)),ee=R.some(r=>r.some(Boolean)),bad=P.find((p,i)=>!R[i].some(Boolean));
    o.innerHTML=V(ae,'∀x ∃y : chacun aime au moins un plat'+(bad?` (contre-exemple : ${bad})`:''))+V(ea>=0,'∃y ∀x : un même plat plaît à tout le monde'+(ea>=0?` (${D[ea]})`:''))+V(aa,'∀x ∀y : tout le monde aime tout')+V(ee,'∃x ∃y : quelqu\'un aime quelque chose');
  }
  draw();
}});

addFiche({id:'lo-preuve',
phrase:"Une démonstration, c'est une chaîne d'arguments si solide qu'elle marche pour tous les cas, même ceux qu'on n'a pas essayés.",
idee:"Les Grecs (Euclide, vers 300 av. J.-C.) inventent la preuve : partir d'axiomes admis et n'avancer que par déductions certaines. Trois stratégies dominent : directe (on enchaîne), par contraposée (on prouve non Q ⇒ non P), et par l'absurde (on suppose le contraire et on aboutit à une contradiction).",
essentiel:["Directe : on part des hypothèses et on enchaîne des implications jusqu'à la conclusion.","Contraposée : pour prouver P ⇒ Q, il revient au même de prouver non Q ⇒ non P.","Absurde : on suppose la conclusion fausse et on obtient une contradiction ; c'est l'arme pour prouver qu'une chose est impossible."],
resultats:[["Irrationalité de √2","√2 ne s'écrit pas comme une fraction d'entiers (preuve par l'absurde)."],["Infinité des nombres premiers","Euclide : si on avait la liste complète, leur produit plus 1 aurait un facteur premier hors de la liste."],["Contre-exemple","Un seul cas qui ne marche pas suffit à réfuter un énoncé universel."]],
exo:{q:"Montre que si n² est pair, alors n est pair.",a:"Par contraposée : si n est impair, n = 2k + 1, alors n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 est impair. Donc « n² pair » entraîne « n pair »."},
test:"Explique pourquoi tester un milliard de cas ne prouve rien, alors qu'une démonstration de dix lignes prouve tout.",
info:"La preuve de programme (invariants, preuves de correction) reprend exactement ces stratégies.",
essai:"Essaie de trouver une fraction p/q égale à √2 en faisant varier q : l'écart p² − 2q² n'est jamais nul. Puis déroule la preuve qui explique pourquoi.",
demo(b,M){
  const Q=M.slider(b,{label:'Dénominateur q',min:1,max:1000,step:1,val:12},up);const o=M.out(b);o.style.fontSize='18px';
  const S=["Supposons que √2 = p/q, avec une fraction irréductible (p et q sans diviseur commun).","Alors p² = 2q² : p² est pair, donc p est pair. On écrit p = 2k.","On remplace : 4k² = 2q², donc q² = 2k². Ainsi q² est pair, et q aussi.","p et q sont tous les deux pairs : la fraction n'était pas irréductible. C'est une contradiction.","Donc l'hypothèse de départ est fausse : √2 n'est pas une fraction."];
  const ol=M.el('ol','stp');b.append(ol);let k=0;const r=M.row(b);M.btn(r,'Étape suivante de la preuve',()=>{k=Math.min(S.length,k+1);draw()});M.btn(r,'Recommencer',()=>{k=0;draw()});
  function draw(){ol.innerHTML=S.map((s,i)=>`<li class="${i<k?'':'n'}">${i<k?s:'…'}</li>`).join('')}
  function up(){const q=Q.v,p=Math.round(q*Math.SQRT2),d=p*p-2*q*q;o.textContent=`q = ${q} : le meilleur p vaut ${p}, p/q = ${M.F(p/q,6)} et p² − 2q² = ${d}. Jamais 0.`}
  up();draw();
}});

addFiche({id:'lo-rec',
phrase:"La récurrence, c'est l'effet domino : si le premier tombe, et si chaque domino fait tomber le suivant, alors ils tombent tous.",
idee:"Pascal (1654) et surtout Peano (1889) en font un principe : pour prouver P(n) pour tout entier n, on prouve P(0) (l'initialisation), puis « P(n) ⇒ P(n + 1) » (l'hérédité). Deux preuves finies couvrent une infinité de cas.",
essentiel:["Initialisation : vérifier le premier cas.","Hérédité : supposer P(n) vrai et en déduire P(n + 1).","Elle marche pour tout ce qui se construit pas à pas : entiers, listes, arbres, programmes récursifs."],
resultats:[["Somme des entiers","1 + 2 + … + n = n(n + 1)/2."],["Somme des impairs","1 + 3 + 5 + … + (2n − 1) = n²."],["Bon ordre","Toute partie non vide de ℕ a un plus petit élément (équivalent à la récurrence)."]],
exo:{q:"Prouve par récurrence que 1 + 3 + … + (2n − 1) = n².",a:"Pour n = 1 : 1 = 1². Si la somme jusqu'à 2n − 1 vaut n², on ajoute 2n + 1 : n² + 2n + 1 = (n + 1)². La propriété passe de n à n + 1."},
test:"Explique pourquoi l'hérédité seule ne suffit pas, sans l'initialisation.",
info:"Toute fonction récursive se prouve correcte par récurrence sur la taille de son entrée.",
essai:"Fais varier n : l'escalier bleu (1 + 2 + … + n) et sa copie rouge retournée forment un rectangle n × (n + 1).",
demo(b,M){
  const N=M.slider(b,{label:'n',min:1,max:14,val:6},up);
  const sc=M.fixed(b,420,250,(W,H)=>{const n=N.v,c=Math.min(380/(n+1),220/n),x0=(W-c*(n+1))/2,y0=H-15-c*n;let s='';
    for(let i=0;i<n;i++)for(let j=0;j<=n;j++){const blue=j<=i;s+=`<rect x="${x0+j*c}" y="${y0+(n-1-i)*c}" width="${c-2}" height="${c-2}" fill="${blue?'var(--B)':'var(--R)'}" opacity="${blue?1:.75}"/>`}
    return s+`<text x="${W/2}" y="${y0-6}" text-anchor="middle" font-size="14" fill="var(--mut)">${n} lignes × ${n+1} colonnes</text>`});
  const o=M.out(b);M.note(b,"L'hérédité : passer de n à n + 1 ajoute une colonne de n + 1 cases. La formule reste vraie, et ainsi de suite pour tous les n.");
  function up(){const n=N.v;o.textContent=`1 + 2 + … + ${n} = ${n} × ${n+1} ÷ 2 = ${n*(n+1)/2}`;sc.redraw()}
  up();
}});

addFiche({id:'lo-pred',
phrase:"La logique du premier ordre, c'est un langage parfaitement précis pour parler d'objets, de leurs propriétés et de leurs relations.",
idee:"Frege, puis Hilbert et Gödel, fixent un langage formel : des variables, des prédicats (« x est étudiant »), des connecteurs et des quantificateurs. Une formule est vraie ou fausse dans un modèle donné ; Gödel prouve en 1929 que tout ce qui est vrai dans tous les modèles est démontrable (complétude).",
essentiel:["Une formule parle d'objets via des prédicats : Étudiant(x), Aime(x, y).","Sa vérité dépend du modèle : quels objets existent, et lesquels vérifient quoi.","Nier ∀x (A ⇒ B), c'est trouver un x avec A et non B : un contre-exemple."],
resultats:[["Complétude (Gödel, 1929)","Une formule vraie dans tous les modèles est démontrable."],["Compacité","Si chaque partie finie d'une théorie a un modèle, la théorie entière en a un."],["Indécidabilité (Church, Turing)","Aucun algorithme ne décide si une formule quelconque est valide."]],
exo:{q:"Traduis « aucun chat n'aboie » en logique du premier ordre.",a:"∀x (Chat(x) ⇒ non Aboie(x)), ou de façon équivalente : non ∃x (Chat(x) et Aboie(x))."},
test:"Explique pourquoi une même formule peut être vraie dans un modèle et fausse dans un autre.",
info:"Les requêtes SQL, Prolog et les vérificateurs de programmes reposent sur ce langage.",
essai:"Coche qui est étudiant et qui est inscrit : les quatre formules se réévaluent, avec leur témoin ou leur contre-exemple.",
demo(b,M){
  const P=['Ana','Ben','Cléa','Dan','Éva'];let E=[1,1,0,1,0],I=[1,0,1,1,0];
  const w=M.html(b,'scroll'),o=M.html(b);
  w.addEventListener('click',e=>{const t=e.target.closest('button[data-k]');if(!t)return;const a=t.dataset.k==='e'?E:I;a[+t.dataset.i]^=1;draw()});
  const B=(k,i,v)=>`<button class="btn" type="button" data-k="${k}" data-i="${i}" aria-pressed="${!!v}" style="min-width:52px">${v?'oui':'non'}</button>`;
  const V=(v,s,w2)=>`<p style="margin:6px 0"><b style="color:${v?'var(--bt)':'var(--rt)'}">${v?'vrai':'faux'}</b> · ${s}${w2?` <span class="mut">(${w2})</span>`:''}</p>`;
  function draw(){
    w.innerHTML='<table class="mt"><thead><tr><th>x</th><th>Étudiant(x)</th><th>Inscrit(x)</th></tr></thead><tbody>'+P.map((p,i)=>`<tr><th>${p}</th><td>${B('e',i,E[i])}</td><td>${B('i',i,I[i])}</td></tr>`).join('')+'</tbody></table>';
    const c1=P.filter((p,i)=>E[i]&&!I[i]),c2=P.filter((p,i)=>I[i]&&!E[i]),w4=P.filter((p,i)=>I[i]);
    o.innerHTML=V(!c1.length,'∀x (Étudiant(x) ⇒ Inscrit(x))',c1.length?'contre-exemple : '+c1.join(', '):'')+V(c1.length>0,'∃x (Étudiant(x) et non Inscrit(x)), sa négation',c1.length?'témoin : '+c1[0]:'')+V(!c2.length,'∀x (Inscrit(x) ⇒ Étudiant(x)), la réciproque',c2.length?'contre-exemple : '+c2.join(', '):'')+V(w4.length>0,'∃x Inscrit(x)',w4.length?'témoin : '+w4[0]:'');
  }
  draw();
}});

addFiche({id:'lo-godel',
phrase:"Gödel a montré qu'aucun système de règles assez riche ne peut tout prouver : il restera toujours des énoncés vrais qu'il ne peut pas démontrer.",
idee:"En 1931, Gödel numérote chaque formule par un entier, si bien que l'arithmétique peut parler de ses propres formules et de ses propres preuves. Il construit alors un énoncé qui dit, en substance, « je ne suis pas démontrable ». S'il était démontrable, il serait faux ; il est donc vrai et indémontrable, si la théorie est cohérente.",
essentiel:["Le codage de Gödel transforme formules et preuves en nombres : la théorie peut parler d'elle-même.","Premier théorème : toute théorie cohérente qui contient l'arithmétique a des énoncés ni prouvables ni réfutables.","Second théorème : une telle théorie ne peut pas prouver sa propre cohérence."],
resultats:[["Premier théorème d'incomplétude","Il existe un énoncé G indécidable dans toute théorie cohérente, récursive et assez riche."],["Second théorème","Si la théorie est cohérente, elle ne prouve pas l'énoncé « je suis cohérente »."],["Lien avec Turing","L'indécidabilité de l'arrêt des programmes en est une version informatique."]],
exo:{q:"Avec le code ci-contre (0 → 1, = → 3), quel nombre de Gödel a la formule « 0 = 0 » ?",a:"On place les codes en exposants des nombres premiers successifs : 2¹ × 3³ × 5¹ = 2 × 27 × 5 = 270."},
test:"Explique comment un énoncé sur les nombres peut finir par parler de lui-même.",
info:"Les programmes qui manipulent leur propre code (compilateurs, quines) utilisent la même idée d'autoréférence.",
essai:"Écris une formule avec les boutons : son nombre de Gödel est le produit des nombres premiers élevés aux codes des symboles.",
demo(b,M){
  const S=[['0',1],['S',2],['=',3],['+',4],['×',5],['(',6],[')',7],['x',8],['¬',9],['∀',10]],C=Object.fromEntries(S);
  let f=['S','0','+','S','0','=','S','S','0'];
  const pr=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];
  const r=M.row(b);S.forEach(([s,c])=>M.btn(r,`${s} → ${c}`,()=>{if(f.length<20){f.push(s);up()}}));
  const r2=M.row(b);M.btn(r2,'Effacer le dernier',()=>{f.pop();up()});M.btn(r2,'0 = 0',()=>{f=['0','=','0'];up()});M.btn(r2,'1 + 1 = 2',()=>{f=['S','0','+','S','0','=','S','S','0'];up()});
  const o=M.out(b),n=M.note(b,'');
  function up(){if(!f.length){o.textContent='Formule vide';n.textContent='';return}
    let g=1n;f.forEach((s,i)=>{g*=BigInt(pr[i])**BigInt(C[s])});const t=g.toString();
    o.textContent='« '+f.join(' ')+' »';n.innerHTML=`Nombre de Gödel : ${f.map((s,i)=>pr[i]+M.sup(C[s])).join(' × ')} = <span class="mono">${t.length>60?t.slice(0,60)+'…':t}</span> (${t.length} chiffres). Chaque formule a son propre nombre, et on retrouve la formule en décomposant ce nombre en facteurs premiers.`}
  up();
}});

addFiche({id:'en-ens',
phrase:"Un ensemble, c'est un sac d'objets : on sait toujours dire si un objet est dedans ou pas.",
idee:"Cantor (années 1870) fait des collections des objets mathématiques à part entière. On les combine avec des opérations simples : union (l'un ou l'autre), intersection (les deux), différence (l'un mais pas l'autre). Ce vocabulaire devient la langue commune de toutes les maths.",
essentiel:["x ∈ A : x appartient à A. A ⊂ B : tout élément de A est dans B.","Union A ∪ B (ou), intersection A ∩ B (et), différence A \\ B (et pas), complémentaire (non).","Les opérations sur les ensembles suivent les mêmes lois que et, ou, non : c'est la même logique."],
resultats:[["De Morgan","Le complémentaire de A ∪ B est l'intersection des complémentaires, et inversement."],["Distributivité","A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)."],["Cardinal de l'union","|A ∪ B| = |A| + |B| − |A ∩ B|."]],
exo:{q:"Dans une classe de 30 élèves, 18 font du foot, 12 du tennis et 5 les deux. Combien ne font ni l'un ni l'autre ?",a:"|F ∪ T| = 18 + 12 − 5 = 25, donc 30 − 25 = 5 élèves ne font aucun des deux."},
test:"Explique pourquoi on soustrait |A ∩ B| dans la formule de l'union.",
info:"Les opérations ensemblistes sont celles des requêtes SQL (UNION, INTERSECT, EXCEPT) et des types Set.",
essai:"Choisis deux propriétés et une opération : les nombres de 1 à 20 qui en font partie s'allument.",
demo(b,M){
  const PR={p:['pairs',n=>n%2===0],t:['multiples de 3',n=>n%3===0],q:['premiers',n=>n>1&&[2,3,5,7,11,13,17,19].includes(n)],d:['plus petits que 10',n=>n<10]};
  let a='p',c='t',op='u';
  M.note(b,'Ensemble A :','cap');M.seg(b,Object.entries(PR).map(([k,v])=>[k,v[0]]),a,v=>{a=v;up()});
  M.note(b,'Ensemble B :','cap');M.seg(b,Object.entries(PR).map(([k,v])=>[k,v[0]]),c,v=>{c=v;up()});
  M.seg(b,[['u','A ∪ B'],['i','A ∩ B'],['d','A \\ B'],['e','B \\ A']],op,v=>{op=v;up()});
  const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(10,minmax(0,1fr))';const o=M.out(b);o.style.fontSize='18px';
  function up(){const A=PR[a][1],B=PR[c][1],f={u:n=>A(n)||B(n),i:n=>A(n)&&B(n),d:n=>A(n)&&!B(n),e:n=>B(n)&&!A(n)}[op];const R=[];
    g.innerHTML=Array.from({length:20},(_,k)=>{const n=k+1,inR=f(n);if(inR)R.push(n);return `<span class="${inR?'y':''}" style="${A(n)?'border-color:var(--B);border-width:3px;':''}${B(n)?'box-shadow:inset 0 0 0 2px var(--R);':''}">${n}</span>`}).join('');
    o.textContent=`${R.length} élément${R.length>1?'s':''} : {${R.join(', ')}}`}
  up();M.note(b,'Cadre bleu : dans A. Liseré rouge : dans B. Jaune : dans le résultat.');
}});

addFiche({id:'en-app',
phrase:"Une application relie chaque élément d'un ensemble de départ à un seul élément d'arrivée, comme des flèches qui partent toutes d'un point différent.",
idee:"Dedekind et Cantor classent les applications selon deux questions : deux flèches arrivent-elles au même endroit (sinon, injective) ? Toutes les cibles sont-elles atteintes (alors surjective) ? Les deux à la fois, c'est une bijection : on peut tout défaire, et les deux ensembles ont la même taille.",
essentiel:["Injective : deux départs différents n'ont jamais la même arrivée.","Surjective : chaque élément d'arrivée est atteint au moins une fois.","Bijective = injective et surjective : il existe une application réciproque, et les ensembles ont autant d'éléments."],
resultats:[["Composition","La composée de deux injections (surjections, bijections) en est une."],["Ensembles finis","Entre deux ensembles de même taille finie, injective ⇔ surjective ⇔ bijective."],["Réciproque","f est bijective si et seulement s'il existe g avec g ∘ f = id et f ∘ g = id."]],
exo:{q:"f : ℝ → ℝ, f(x) = x². Est-elle injective ? surjective ? Et sur [0, +∞[ → [0, +∞[ ?",a:"Sur ℝ → ℝ : ni injective (f(−1) = f(1)) ni surjective (−1 n'est pas atteint). Sur [0, +∞[ → [0, +∞[ : bijective, de réciproque √x."},
test:"Explique pourquoi une application de 4 éléments vers 3 éléments ne peut pas être injective.",
info:"Une fonction de hachage n'est jamais injective : il y a forcément des collisions.",
essai:"Clique sur un élément de départ pour changer sa flèche. Avec 3 cibles, essaie d'obtenir une injection : impossible.",
demo(b,M){
  let ny=4,f=[0,1,2,3];const Y='abcde';
  M.seg(b,[['3','3 cibles'],['4','4 cibles'],['5','5 cibles']],'4',v=>{ny=+v;f=f.map(x=>x%ny);up()});
  const sc=M.fixed(b,420,230,(W,H)=>{let s='';const ys=i=>30+i*(170/Math.max(3,ny-1||1));for(let i=0;i<4;i++){const y1=30+i*170/3,y2=ys(f[i]);s+=`<line x1="110" y1="${y1}" x2="300" y2="${y2}" stroke="var(--R)" stroke-width="2.5"/><circle cx="300" cy="${y2}" r="4" fill="var(--R)"/>`}
    for(let i=0;i<4;i++)s+=`<circle cx="90" cy="${30+i*170/3}" r="18" fill="var(--B)"/><text x="90" y="${35+i*170/3}" text-anchor="middle" fill="#fff" font-weight="700">${i+1}</text>`;
    for(let j=0;j<ny;j++)s+=`<circle cx="320" cy="${ys(j)}" r="18" fill="var(--Y)"/><text x="320" y="${ys(j)+5}" text-anchor="middle" fill="#111318" font-weight="700">${Y[j]}</text>`;return s});
  const r=M.row(b);[0,1,2,3].forEach(i=>M.btn(r,`Changer f(${i+1})`,()=>{f[i]=(f[i]+1)%ny;up()}));
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const inj=new Set(f).size===4,sur=new Set(f).size===ny;o.textContent=`${inj?'Injective':'Pas injective'} · ${sur?'surjective':'pas surjective'}${inj&&sur?' · donc bijective':''}`;sc.redraw()}
  up();
}});

addFiche({id:'en-rel',
phrase:"Une relation d'équivalence range les objets en familles : dans une même famille, tout le monde est « pareil » pour ce qui nous intéresse.",
idee:"Gauss (1801) écrit a ≡ b (mod n) quand a et b ont le même reste. Plus généralement, une relation réflexive, symétrique et transitive découpe un ensemble en classes disjointes. On peut alors travailler sur les classes elles-mêmes : c'est l'ensemble quotient.",
essentiel:["Trois règles : x ~ x ; si x ~ y alors y ~ x ; si x ~ y et y ~ z alors x ~ z.","Une relation d'équivalence découpe l'ensemble en classes qui ne se chevauchent pas.","Le quotient remplace chaque classe par un seul objet : les heures modulo 12, les fractions égales."],
resultats:[["Partition","Les classes d'équivalence forment une partition, et toute partition vient d'une relation d'équivalence."],["Congruence","a ≡ b (mod n) est une équivalence à n classes : ℤ/nℤ."],["Compatibilité","Si la relation respecte une opération, celle-ci passe au quotient."]],
exo:{q:"Sur les fractions, on pose a/b ~ c/d si ad = bc. Montre que 1/2 ~ 3/6 et explique ce que représente une classe.",a:"1 × 6 = 2 × 3 = 6, donc 1/2 ~ 3/6. Une classe regroupe toutes les écritures d'un même nombre rationnel : c'est ainsi qu'on construit ℚ."},
test:"Explique pourquoi « être ami avec » n'est pas une relation d'équivalence.",
info:"Les classes d'équivalence servent à dédoublonner, à hacher et à minimiser les automates.",
essai:"Change n : les nombres de 0 à 39 se rangent en n familles, selon leur reste dans la division par n.",
demo(b,M){
  const N=M.slider(b,{label:'Modulo n',min:2,max:10,val:4},up);const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(10,minmax(0,1fr))';const o=M.out(b);o.style.fontSize='18px';
  const col=k=>`hsl(${k*360/N.v},62%,${k%2?60:46}%)`;
  function up(){const n=N.v;g.innerHTML=Array.from({length:40},(_,x)=>`<span style="background:${col(x%n)};color:#fff">${x}</span>`).join('');o.textContent=`${n} classes : ${Array.from({length:n},(_,k)=>'['+k+']').join(' ')}. Exemple : 7 ≡ ${7%n} (mod ${n}).`}
  up();
}});

addFiche({id:'en-card',
phrase:"Deux ensembles ont la même taille si on peut les apparier un à un. Avec cette règle, il y a des infinis plus grands que d'autres.",
idee:"Cantor (1874, puis 1891) montre que ℕ et ℚ ont la même taille, mais pas ℕ et ℝ. Son argument diagonal : on suppose une liste complète des suites de 0 et de 1, et on fabrique une suite qui diffère de la n-ième en position n. Elle n'est dans aucune ligne : la liste n'était pas complète.",
essentiel:["Même cardinal = il existe une bijection entre les deux ensembles.","Dénombrable : on peut numéroter les éléments (ℕ, ℤ, ℚ). Indénombrable : impossible (ℝ).","L'argument diagonal construit un objet qui échappe à toute liste ; il resservira en logique et en calculabilité."],
resultats:[["ℚ est dénombrable","On parcourt les fractions p/q en diagonale dans un tableau."],["ℝ est indénombrable","Argument diagonal de Cantor."],["Théorème de Cantor","Pour tout ensemble E, l'ensemble de ses parties est strictement plus grand que E."]],
exo:{q:"Montre que ℤ est dénombrable en donnant une numérotation.",a:"On numérote 0, 1, −1, 2, −2, 3, −3… : n ↦ n/2 si n est pair, −(n + 1)/2 sinon. Chaque entier relatif reçoit un unique numéro."},
test:"Explique pourquoi la suite diagonale inversée ne peut figurer à aucune ligne du tableau.",
info:"L'argument diagonal prouve qu'aucun programme ne peut décider si un programme quelconque s'arrête.",
essai:"Le tableau prétend lister toutes les suites. La diagonale (en jaune) inversée donne une suite qui diffère de chaque ligne. Tire d'autres listes.",
demo(b,M){
  let seed=7;const r=M.row(b);M.btn(r,'Nouvelle liste',()=>{seed++;up()});const w=M.html(b,'scroll'),o=M.html(b);
  function up(){const R=M.rng(seed*977),L=Array.from({length:7},()=>Array.from({length:7},()=>R()<.5?1:0)),d=L.map((row,i)=>1-row[i]);
    w.innerHTML='<table class="mt"><tbody>'+L.map((row,i)=>`<tr><th>Suite ${i+1}</th>${row.map((v,j)=>`<td class="${i===j?'y':''}">${v}</td>`).join('')}<td>…</td></tr>`).join('')+`<tr><th>Nouvelle</th>${d.map(v=>`<td class="r">${v}</td>`).join('')}<td>…</td></tr></tbody></table>`;
    o.innerHTML=`<p class="note">La nouvelle suite diffère de la suite 1 en position 1, de la suite 2 en position 2, et ainsi de suite. Elle n'est nulle part dans la liste, quelle que soit la liste.</p>`}
  up();
}});

addFiche({id:'en-zfc',
phrase:"ZFC, c'est la petite liste de règles qui dit quels ensembles on a le droit de fabriquer, pour éviter les paradoxes.",
idee:"En 1901, Russell considère R, l'ensemble des ensembles qui ne se contiennent pas eux-mêmes. Si R ∈ R, alors R ∉ R ; si R ∉ R, alors R ∈ R. La théorie naïve s'effondre. Zermelo (1908) et Fraenkel répondent par des axiomes : on ne peut découper {x ∈ A | P(x)} qu'à l'intérieur d'un ensemble A déjà construit.",
essentiel:["On ne forme pas « l'ensemble de tous les x tels que P(x) », seulement les x d'un ensemble A déjà existant.","Une dizaine d'axiomes (paires, union, parties, infini, remplacement, fondation, choix) suffisent pour presque toutes les maths.","Il n'existe pas d'ensemble de tous les ensembles."],
resultats:[["Paradoxe de Russell","{x | x ∉ x} n'est pas un ensemble."],["Séparation","Pour tout ensemble A et toute propriété P, {x ∈ A | P(x)} est un ensemble."],["Cohérence relative","Si ZFC est cohérente, elle ne peut pas le prouver elle-même (Gödel), mais aucune contradiction n'est connue."]],
exo:{q:"Pourquoi le barbier qui rase tous ceux qui ne se rasent pas eux-mêmes est-il impossible ?",a:"S'il se rase, il fait partie de ceux qui se rasent eux-mêmes, donc il ne doit pas se raser ; s'il ne se rase pas, il doit se raser. C'est le paradoxe de Russell déguisé : un tel barbier ne peut pas exister."},
test:"Explique comment l'axiome de séparation empêche de former l'ensemble de Russell.",
info:"Les systèmes de types des langages de programmation évitent des paradoxes du même genre.",
essai:"Déroule le paradoxe de Russell, puis la réponse de ZFC, étape par étape.",
demo(b,M){
  const S=["On définit R = l'ensemble de tous les ensembles x tels que x ∉ x.","Question : R appartient-il à lui-même ?","Si R ∈ R, alors R vérifie la propriété « x ∉ x », donc R ∉ R. Contradiction.","Si R ∉ R, alors R vérifie la propriété, donc R ∈ R. Contradiction.","Conclusion : R ne peut pas exister. La règle « tout ce qu'on décrit forme un ensemble » est fausse.","Réponse de ZFC : on part d'un ensemble A existant et on forme seulement R_A = {x ∈ A | x ∉ x}.","Le même raisonnement montre alors que R_A ∉ A : il n'y a plus de contradiction, seulement le fait qu'aucun ensemble ne contient tout."];
  const ol=M.el('ol','stp');b.append(ol);let k=1;const r=M.row(b);M.btn(r,'Étape suivante',()=>{k=Math.min(S.length,k+1);draw()});M.btn(r,'Recommencer',()=>{k=1;draw()});
  function draw(){ol.innerHTML=S.map((s,i)=>`<li class="${i<k?'':'n'}">${i<k?s:'…'}</li>`).join('')}
  draw();
}});

addFiche({id:'en-choix',
phrase:"L'axiome du choix dit qu'on peut toujours prendre un objet dans chaque boîte, même avec une infinité de boîtes et sans règle pour choisir.",
idee:"Zermelo l'énonce en 1904 pour prouver que tout ensemble peut être bien ordonné. Russell l'illustre : parmi une infinité de paires de chaussures, la règle « prends la gauche » suffit ; pour des paires de chaussettes identiques, aucune règle ne marche, il faut l'axiome. Gödel (1938) et Cohen (1963) montrent qu'il est indépendant des autres axiomes.",
essentiel:["Avec un nombre fini de boîtes, on choisit sans axiome ; c'est l'infini qui pose problème.","L'axiome garantit l'existence d'un choix sans le construire.","Il équivaut au lemme de Zorn, outil standard pour prouver l'existence d'objets maximaux."],
resultats:[["Lemme de Zorn","Dans un ensemble ordonné où chaque chaîne est majorée, il existe un élément maximal."],["Bases","Tout espace vectoriel, même de dimension infinie, a une base."],["Indépendance","Ni le choix ni sa négation ne se déduisent des autres axiomes de ZF."]],
exo:{q:"Pourquoi n'a-t-on pas besoin de l'axiome du choix pour choisir un élément dans chaque partie non vide de ℕ ?",a:"Une règle explicite existe : prendre le plus petit élément de chaque partie (ℕ est bien ordonné)."},
test:"Explique la différence entre les chaussures et les chaussettes dans l'exemple de Russell.",
info:"En programmation, on ne manipule que des choix construits : c'est le point de vue constructif, sans axiome du choix.",
essai:"Choisis chaussures ou chaussettes : pour les chaussures, une règle désigne un élément de chaque paire ; pour les chaussettes, aucune règle ne les distingue.",
demo(b,M){
  let k='s';M.seg(b,[['s','Paires de chaussures'],['c','Paires de chaussettes']],k,v=>{k=v;up()});
  const sc=M.fixed(b,460,150,(W,H)=>{let s='';for(let i=0;i<6;i++){const x=20+i*74;for(let j=0;j<2;j++){const pick=k==='s'&&j===0,xx=x+j*28;s+=k==='s'?`<path d="M${xx} 40 h18 v50 ${j?'q14 0 14 14 h-32 z':'h14 q0 14 -14 14 h-18 z'}" fill="${pick?'var(--Y)':'var(--B)'}" stroke="var(--ink)" stroke-width="1.5"/>`:`<path d="M${xx} 40 h18 v52 q0 14 -14 14 h-6 q-8 0 -8 -8 v-6 q4 -4 4 -10 z" fill="var(--R)" stroke="var(--ink)" stroke-width="1.5"/>`}}return s+`<text x="${W-10}" y="140" text-anchor="end" font-size="14" fill="var(--mut)">… une infinité de paires</text>`});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent=k==='s'?'Règle : « prends toujours la chaussure gauche ». Elle définit un choix dans chaque paire, sans axiome.':"Les deux chaussettes d'une paire sont indiscernables : aucune règle n'en désigne une. Pour affirmer qu'un choix existe quand même, il faut l'axiome du choix.";sc.redraw()}
  up();
}});

addFiche({id:'ca-cat',
phrase:"Une catégorie, c'est un monde d'objets reliés par des flèches qu'on peut enchaîner. On s'intéresse aux flèches plus qu'aux objets.",
idee:"Eilenberg et Mac Lane (1945) remarquent que les mêmes schémas reviennent en algèbre, en topologie et en logique. Ils définissent une catégorie : des objets, des flèches f : A → B, une composition associative et des identités. Un foncteur envoie une catégorie dans une autre en respectant la composition.",
essentiel:["Une catégorie : des objets, des flèches, une composition g ∘ f associative, une identité par objet.","Un foncteur F transporte objets et flèches en respectant la composition : F(g ∘ f) = F(g) ∘ F(f).","Exemples : ensembles et fonctions, groupes et morphismes, types et programmes."],
resultats:[["Lois de catégorie","h ∘ (g ∘ f) = (h ∘ g) ∘ f et f ∘ id = id ∘ f = f."],["Foncteur","F(id) = id et F(g ∘ f) = F(g) ∘ F(f)."],["Isomorphisme","Une flèche inversible : les deux objets sont « les mêmes » pour la catégorie."]],
exo:{q:"En programmation, map sur les listes est un foncteur. Vérifie map(g ∘ f) = map(g) ∘ map(f) sur [1, 2] avec f(x) = x + 1 et g(x) = 2x.",a:"map(g ∘ f)([1, 2]) = [4, 6] ; map(g)(map(f)([1, 2])) = map(g)([2, 3]) = [4, 6]. Les deux sont égaux."},
test:"Explique pourquoi la loi F(g ∘ f) = F(g) ∘ F(f) permet de fusionner deux passages sur une liste en un seul.",
info:"Les foncteurs et les monades de Haskell ou de Scala viennent directement de la théorie des catégories.",
essai:"Choisis deux fonctions f et g : appliquer map deux fois donne exactement le même résultat que map une seule fois avec g ∘ f.",
demo(b,M){
  const FN={a:['x + 1',x=>x+1],d:['2x',x=>2*x],c:['x²',x=>x*x],n:['−x',x=>-x]};let f='a',g='d';const L=[3,1,4,1,5];
  M.note(b,'f :','cap');M.seg(b,Object.entries(FN).map(([k,v])=>[k,v[0]]),f,v=>{f=v;up()});M.note(b,'g :','cap');M.seg(b,Object.entries(FN).map(([k,v])=>[k,v[0]]),g,v=>{g=v;up()});
  const sc=M.fixed(b,420,120,(W,H)=>`<g font-size="16" font-weight="700"><circle cx="60" cy="70" r="22" fill="var(--B)"/><text x="60" y="76" text-anchor="middle" fill="#fff">A</text><circle cx="210" cy="70" r="22" fill="var(--B)"/><text x="210" y="76" text-anchor="middle" fill="#fff">B</text><circle cx="360" cy="70" r="22" fill="var(--B)"/><text x="360" y="76" text-anchor="middle" fill="#fff">C</text></g><path d="M84 70 H184" stroke="var(--ink)" stroke-width="2.5"/><path d="M234 70 H334" stroke="var(--ink)" stroke-width="2.5"/><path d="M78 52 Q210 -10 342 52" fill="none" stroke="var(--R)" stroke-width="2.5"/><text x="135" y="62" text-anchor="middle" font-size="14">f : ${FN[f][0]}</text><text x="285" y="62" text-anchor="middle" font-size="14">g : ${FN[g][0]}</text><text x="210" y="20" text-anchor="middle" font-size="14" fill="var(--rt)">g ∘ f</text>`);
  const o=M.html(b);
  function up(){const F1=FN[f][1],G=FN[g][1],a=L.map(F1).map(G),c=L.map(x=>G(F1(x)));o.innerHTML=`<p class="mono">map(f)(${JSON.stringify(L)}) = ${JSON.stringify(L.map(F1))}</p><p class="mono">map(g)(map(f)(L)) = ${JSON.stringify(a)}</p><p class="mono">map(g ∘ f)(L) = ${JSON.stringify(c)}</p><p class="big" style="font-size:18px">${JSON.stringify(a)===JSON.stringify(c)?'Identiques : map respecte la composition, c\'est un foncteur.':'Différents'}</p>`;sc.redraw()}
  up();
}});

addFiche({id:'ca-univ',
phrase:"Une propriété universelle définit un objet par ce qu'il permet de faire, pas par la façon dont il est fabriqué.",
idee:"Plutôt que de définir le produit A × B comme « l'ensemble des couples », on le caractérise : c'est un objet muni de deux projections tel que toute paire de flèches f : X → A et g : X → B se factorise de façon unique par une flèche ⟨f, g⟩ : X → A × B. La même définition marche pour les ensembles, les groupes, les espaces, les types.",
essentiel:["On définit l'objet par une flèche unique qui fait commuter un diagramme.","L'objet est alors unique à isomorphisme près : les détails de construction n'importent plus.","Produits, sommes, quotients, objets libres : tous se définissent ainsi."],
resultats:[["Produit","Pour toutes f : X → A et g : X → B, il existe une unique ⟨f, g⟩ avec π₁ ∘ ⟨f, g⟩ = f et π₂ ∘ ⟨f, g⟩ = g."],["Coproduit (somme)","La définition duale, avec les flèches renversées : l'union disjointe, le type « soit A soit B »."],["Unicité","Deux objets qui vérifient la même propriété universelle sont isomorphes."]],
exo:{q:"Dans les ensembles, X = {1, 2}, f(1) = rouge, f(2) = bleu, g(1) = g(2) = petit. Que vaut ⟨f, g⟩ ?",a:"⟨f, g⟩(1) = (rouge, petit) et ⟨f, g⟩(2) = (bleu, petit). C'est la seule application vers A × B qui redonne f et g par les projections."},
test:"Explique pourquoi le type « couple » (tuple) d'un langage de programmation est un produit au sens catégorique.",
info:"Les types produits (tuples, structures) et sommes (enum, unions étiquetées) des langages en sont les exemples les plus courants.",
essai:"Définis f (une couleur) et g (une taille) sur 1, 2, 3 : la flèche ⟨f, g⟩ vers les couples est imposée, et les projections redonnent f et g.",
demo(b,M){
  const A=['rouge','bleu'],B=['petit','grand'];let f=[0,1,0],g=[0,0,1];
  const r=M.row(b);[0,1,2].forEach(i=>{M.btn(r,`f(${i+1})`,()=>{f[i]^=1;up()});M.btn(r,`g(${i+1})`,()=>{g[i]^=1;up()})});
  const w=M.html(b,'scroll'),o=M.out(b);o.style.fontSize='18px';
  function up(){w.innerHTML='<table class="mt"><thead><tr><th>x</th><th>f(x)</th><th>g(x)</th><th>⟨f, g⟩(x)</th><th>π₁</th><th>π₂</th></tr></thead><tbody>'+[0,1,2].map(i=>`<tr><th>${i+1}</th><td class="r">${A[f[i]]}</td><td class="b">${B[g[i]]}</td><td class="y">(${A[f[i]]}, ${B[g[i]]})</td><td>${A[f[i]]}</td><td>${B[g[i]]}</td></tr>`).join('')+'</tbody></table>';o.textContent='Une seule application vers les couples redonne f et g : c\'est la propriété universelle du produit.'}
  up();
}});

addFiche({id:'ca-adj',
phrase:"Une monade, c'est une façon d'enchaîner des calculs qui peuvent échouer, produire plusieurs résultats ou faire des effets, sans s'en occuper à chaque étape.",
idee:"Kan (1958) définit les adjonctions, des paires de foncteurs qui se répondent, comme « construire librement » et « oublier la structure ». Toute adjonction donne une monade. Moggi (1989) et Wadler montrent qu'elles décrivent les effets en programmation : erreurs, état, entrées-sorties.",
essentiel:["Une adjonction F ⊣ G relie deux catégories : les flèches F(X) → Y correspondent aux flèches X → G(Y).","Une monade donne une façon d'emballer une valeur (return) et d'enchaîner (bind).","Exemple : Option (Maybe) propage automatiquement l'échec dans une chaîne de calculs."],
resultats:[["Adjonction","Hom(F X, Y) ≅ Hom(X, G Y), naturellement en X et Y."],["Monade associée","Toute adjonction F ⊣ G donne une monade G ∘ F."],["Lois de monade","return puis bind est neutre, et bind est associatif."]],
exo:{q:"Avec Option, que donne la chaîne x ↦ √x ↦ 1/y pour x = 0 ? Et pour x = 4 ?",a:"Pour x = 0 : √0 = 0, puis 1/0 échoue : le résultat est « Rien ». Pour x = 4 : √4 = 2, puis 1/2 : le résultat est « Quelque chose(0,5) »."},
test:"Explique ce que la monade Option t'évite d'écrire à chaque étape d'un calcul.",
info:"Option et Result en Rust, Maybe en Haskell, les Promise en JavaScript : tous suivent ce schéma.",
essai:"Fais varier x : la chaîne √x, puis 1/y, puis ln z, échoue à des étapes différentes, et l'échec se propage tout seul jusqu'au bout.",
demo(b,M){
  const X=M.slider(b,{label:'Entrée x',min:-4,max:9,step:0.25,val:4,fmt:v=>M.F(v,2)},up);const o=M.html(b);
  const st=[['√x',x=>x<0?null:Math.sqrt(x),'racine d\'un négatif'],['1/y',y=>y===0?null:1/y,'division par 0'],['ln z',z=>z<=0?null:Math.log(z),'logarithme d\'un nombre ≤ 0']];
  function up(){let v=X.v,h=`<p class="mono">Quelque chose(${M.F(v,2)})</p>`,dead=false;st.forEach(([n,f,why])=>{if(!dead){const r=f(v);if(r===null){dead=true;h+=`<p class="mono" style="color:var(--rt)">→ ${n} : Rien (${why})</p>`}else{v=r;h+=`<p class="mono">→ ${n} : Quelque chose(${M.F(v,4)})</p>`}}else h+=`<p class="mono mut">→ ${n} : Rien (sauté automatiquement)</p>`});o.innerHTML=h+`<p class="note">Sans monade, il faudrait tester l'erreur après chaque étape. Avec Option, bind s'en charge.</p>`}
  up();
}});
