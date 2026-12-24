/* Hasard : probabilités et statistiques */

const HZ={
  g:r=>{let u=0;while(u<1e-12)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())},
  lf:(()=>{const c=[0];for(let i=1;i<=400;i++)c[i]=c[i-1]+Math.log(i);return n=>c[n]})(),
  lgam(x){const p=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];if(x<0.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-HZ.lgam(1-x);x-=1;let a=p[0];const t=x+7.5;for(let i=1;i<9;i++)a+=p[i]/(x+i);return 0.5*Math.log(2*Math.PI)+(x+0.5)*Math.log(t)-t+Math.log(a)},
  bin(n,k,p){if(k<0||k>n)return 0;if(p<=0)return k===0?1:0;if(p>=1)return k===n?1:0;return Math.exp(HZ.lf(n)-HZ.lf(k)-HZ.lf(n-k)+k*Math.log(p)+(n-k)*Math.log(1-p))},
  step(m){for(const s of [0.001,0.002,0.005,0.01,0.02,0.05,0.1,0.2,0.5,1,2,5,10,20,50,100,200,500,1000,2000,5000,10000])if(m/s<=6)return s;return 20000},
  clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  leg(n,x){if(n===0)return 1;let p0=1,p1=x;for(let k=2;k<=n;k++){const p2=((2*k-1)*x*p1-(k-1)*p0)/k;p0=p1;p1=p2}return p1},
  solve(A,y){const n=y.length,M2=A.map((r,i)=>[...r,y[i]]);for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M2[r][c])>Math.abs(M2[p][c]))p=r;[M2[c],M2[p]]=[M2[p],M2[c]];const d=M2[c][c]||1e-12;for(let r=0;r<n;r++)if(r!==c){const f=M2[r][c]/d;for(let k=c;k<=n;k++)M2[r][k]-=f*M2[c][k]}}return M2.map((r,i)=>r[n]/(r[i]||1e-12))}
};

addFiche({id:'pr-chance',
phrase:"Une probabilité est un nombre entre 0 et 1 qui dit à quel point un événement est probable : 0 pour l'impossible, 1 pour le certain, 1/2 pour une chance sur deux.",
idee:"En 1654, le chevalier de Méré pose à Pascal un problème de jeu : comment partager les mises d'une partie interrompue ? Pascal et Fermat en tirent les bases du calcul des chances. L'idée : quand tous les cas se valent, la probabilité d'un événement est la proportion de cas favorables. Et en répétant l'expérience, la fréquence observée se rapproche de cette probabilité.",
essentiel:["Une probabilité va de 0 (impossible) à 1 (certain) ; on l'écrit aussi en pourcentage.","Cas équiprobables : probabilité = nombre de cas favorables ÷ nombre de cas possibles.","Sur beaucoup d'essais, la fréquence observée se rapproche de la probabilité ; sur peu d'essais, elle peut s'en écarter beaucoup."],
resultats:[["Événement contraire","P(non A) = 1 − P(A)."],["Événements incompatibles","Si A et B ne peuvent pas arriver ensemble, P(A ou B) = P(A) + P(B)."],["Fréquence et probabilité","La fréquence d'un événement se rapproche de sa probabilité quand le nombre d'essais augmente (loi des grands nombres)."]],
exo:{q:"Une urne contient 3 boules rouges et 7 bleues. Quelle est la probabilité de tirer une rouge ? Une bleue ?",a:"3/10 = 0,3 pour une rouge, et 1 − 0,3 = 0,7 pour une bleue."},
test:"Explique pourquoi obtenir 7 piles sur 10 lancers ne prouve pas que la pièce est truquée.",
info:"Les générateurs de nombres pseudo-aléatoires simulent le hasard ; les jeux vidéo s'en servent pour les butins et les tirages.",
essai:"Change la composition de l'urne, puis tire des boules (chacune est remise après le tirage) : la fréquence observée se rapproche peu à peu de la probabilité.",
demo(b,M){
  const r=M.rng(11);let N=0,Rc=0,hist=[];
  const Ro=M.slider(b,{label:'Boules rouges',min:0,max:10,val:3},reset),Bl=M.slider(b,{label:'Boules bleues',min:0,max:10,val:7},reset);
  const sc=M.fixed(b,420,130,()=>{const n=Ro.v+Bl.v;let s=`<path d="M60 12 v98 q0 10 10 10 h280 q10 0 10 -10 v-98" fill="var(--pan)" stroke="var(--ink)" stroke-width="2.5"/>`;for(let i=0;i<n;i++){const c=i%10,l=Math.floor(i/10);s+=`<circle cx="${84+c*28}" cy="${98-l*28}" r="12" fill="${i<Ro.v?'var(--R)':'var(--B)'}"/>`}return s});
  const w=M.row(b);M.btn(w,'Tirer 1 boule',()=>tire(1));M.btn(w,'Tirer 100 boules',()=>tire(100));M.btn(w,'Recommencer',reset);
  const[k1,k2,k3]=M.kf(b,['Probabilité de rouge','Tirages','Fréquence de rouge']);
  const p=M.plot(b,{x:()=>[0,Math.max(10,N)],y:[0,1],xs:()=>HZ.step(Math.max(10,N)),ys:0.25,h:170},g=>{const n=Ro.v+Bl.v;let o=n?g.hline(Ro.v/n,'var(--Y)',3,''):'';if(hist.length>1)o+=`<polyline points="${hist.map(([i,f])=>g.X(i).toFixed(1)+','+g.Y(f).toFixed(1)).join(' ')}" fill="none" stroke="var(--R)" stroke-width="2.5"/>`;return o});
  const o=M.out(b);
  function tire(k){const n=Ro.v+Bl.v;if(!n)return;for(let i=0;i<k;i++){N++;if(r()<Ro.v/n)Rc++;if(N<=200||N%5===0)hist.push([N,Rc/N])}up()}
  function reset(){N=0;Rc=0;hist=[];up()}
  function up(){const n=Ro.v+Bl.v;k1.textContent=n?`${Ro.v}/${n} = ${M.F(Ro.v/n,3)}`:'—';k2.textContent=N;k3.textContent=N?M.F(Rc/N,3):'—';o.textContent=!n?'Mets au moins une boule dans l\'urne.':N?`Écart entre fréquence et probabilité : ${M.F(Math.abs(Rc/N-Ro.v/n),3)}`:'Ligne jaune : la probabilité. Tire des boules pour voir la fréquence (rouge).';sc.redraw();p.redraw()}
  up();
}});

addFiche({id:'pr-equi',
phrase:"Pour calculer une probabilité, on liste tous les résultats possibles (l'univers), puis on compte ceux qui nous intéressent.",
idee:"Le chevalier de Méré pariait d'obtenir au moins un double six en 24 lancers de deux dés, et perdait plus souvent qu'il ne gagnait. Pascal compte les 36 issues de deux dés et montre que la probabilité vaut 1 − (35/36)²⁴ ≈ 0,491, un peu moins d'une chance sur deux. La méthode : décrire un univers d'issues équiprobables, puis compter.",
essentiel:["L'univers Ω est l'ensemble de toutes les issues ; un événement est une partie de Ω.","Si les issues sont équiprobables : P(A) = |A| / |Ω|.","Pour « au moins un », passer par le contraire : P(au moins un) = 1 − P(aucun)."],
resultats:[["Réunion","P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."],["Lancers indépendants","Pour des lancers indépendants, les probabilités se multiplient."],["Problème de Méré","P(au moins un double six en 24 lancers) = 1 − (35/36)²⁴ ≈ 0,491."]],
exo:{q:"Avec deux dés, quelle est la probabilité que la somme fasse 7 ? Et 12 ?",a:"7 : six cas sur 36, de (1, 6) à (6, 1), soit 1/6. 12 : un seul cas, (6, 6), soit 1/36."},
test:"Explique pourquoi la somme 7 est la plus fréquente avec deux dés.",
info:"Analyse de jeux, tests de logiciels par tirages aléatoires, probabilités de collision dans une table de hachage.",
essai:"Choisis une somme : les cases correspondantes du tableau des 36 issues s'allument. Puis règle le nombre de lancers pour revivre le pari du chevalier de Méré.",
demo(b,M){
  const T=M.slider(b,{label:'Somme visée',min:2,max:12,val:7},up);
  const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(7,minmax(0,1fr))';const o=M.out(b);
  const Nl=M.slider(b,{label:'Lancers de deux dés',min:1,max:50,val:24},up);const o2=M.out(b);
  function up(){let s='<span style="background:var(--pan)">+</span>'+[1,2,3,4,5,6].map(j=>`<span style="background:var(--pan)">${j}</span>`).join('');let c=0;for(let i=1;i<=6;i++){s+=`<span style="background:var(--pan)">${i}</span>`;for(let j=1;j<=6;j++){const h=i+j===T.v;if(h)c++;s+=`<span class="${h?'r':''}">${i+j}</span>`}}g.innerHTML=s;o.textContent=`P(somme = ${T.v}) = ${c}/36 ≈ ${M.F(c/36*100,1)} %`;const q=1-Math.pow(35/36,Nl.v);o2.textContent=`Au moins un double six en ${Nl.v} lancers : 1 − (35/36)${M.sup(Nl.v)} ≈ ${M.F(q*100,1)} %${q<0.5?' : pari perdant en moyenne.':' : pari gagnant en moyenne.'}`}
  up();
}});

addFiche({id:'pr-cond',
phrase:"Une probabilité conditionnelle est une probabilité recalculée quand on sait déjà quelque chose : on la lit « A sachant B ».",
idee:"De Moivre (1718) puis Bayes formalisent la probabilité de A sachant B : on se restreint aux cas où B est vrai, et on regarde la part où A l'est aussi, P(A | B) = P(A ∩ B) / P(B). Deux événements sont indépendants quand savoir l'un ne change rien à la probabilité de l'autre.",
essentiel:["P(A | B) = P(A ∩ B) / P(B) : on ne regarde plus que la population où B est vrai.","Indépendance : P(A | B) = P(A), ou de façon équivalente P(A ∩ B) = P(A) × P(B).","Probabilités totales : P(A) = P(A | B)P(B) + P(A | non B)P(non B)."],
resultats:[["Définition","P(A | B) = P(A ∩ B)/P(B), pour P(B) > 0."],["Probabilités totales","Si B₁, …, Bₙ partagent l'univers, P(A) = Σ P(A | Bᵢ) P(Bᵢ)."],["Indépendance","A et B sont indépendants si P(A ∩ B) = P(A)P(B)."]],
exo:{q:"Dans une classe, 40 % des élèves font du sport, et 30 % font du sport et de la musique. Quelle est la probabilité qu'un sportif fasse de la musique ?",a:"P(musique | sport) = 0,30/0,40 = 0,75."},
test:"Explique pourquoi P(A | B) et P(B | A) sont en général différents (pense à « être pape » et « être catholique »).",
info:"Filtres anti-spam et systèmes de recommandation estiment des probabilités conditionnelles à partir des données.",
essai:"Règle la part de fumeurs et le taux de malades dans chaque groupe : la grille de 100 personnes donne P(malade) et P(malade | fumeur). Si les deux taux sont égaux, les deux événements sont indépendants.",
demo(b,M){
  const F=M.slider(b,{label:'Part de fumeurs',min:0,max:100,val:30,fmt:v=>v+' %'},up),A=M.slider(b,{label:'Malades parmi les fumeurs',min:0,max:100,val:40,fmt:v=>v+' %'},up),Bq=M.slider(b,{label:'Malades parmi les non-fumeurs',min:0,max:100,val:10,fmt:v=>v+' %'},up);
  const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(10,minmax(0,1fr))';M.note(b,'Chaque case est une personne. F : fumeur. Case rouge : malade.');
  const[k1,k2,k3]=M.kf(b,['P(malade)','P(malade | fumeur)','P(fumeur | malade)']);const o=M.out(b);
  function up(){const f=F.v,mf=Math.round(f*A.v/100),mn=Math.round((100-f)*Bq.v/100);let s='';for(let i=0;i<100;i++){const fu=i<f,ma=fu?i<mf:(i-f)<mn;s+=`<span class="${ma?'r':''}" style="min-height:28px">${fu?'F':''}</span>`}g.innerHTML=s;const m=mf+mn;k1.textContent=m+' %';k2.textContent=f?M.F(mf/f*100,1)+' %':'—';k3.textContent=m?M.F(mf/m*100,1)+' %':'—';o.textContent=f&&f<100?(Math.abs(mf/f-mn/(100-f))<0.005?'Les deux taux sont égaux : fumer et être malade sont indépendants ici.':'Savoir qu\'une personne fume change la probabilité qu\'elle soit malade : pas d\'indépendance.'):'Il faut des fumeurs et des non-fumeurs pour comparer.'}
  up();
}});

addFiche({id:'pr-bayes',
phrase:"La formule de Bayes retourne une probabilité conditionnelle : à partir de P(test positif | malade), elle donne P(malade | test positif), ce qui intéresse vraiment le patient.",
idee:"Thomas Bayes (texte publié en 1763) puis Laplace (1774) montrent comment mettre à jour une croyance avec une observation : P(A | B) = P(B | A) P(A) / P(B). Le cas célèbre : un test fiable à 99 % pour une maladie rare donne surtout des faux positifs, parce que les malades sont très peu nombreux au départ.",
essentiel:["P(A | B) = P(B | A) × P(A) / P(B).","La probabilité de départ (la prévalence, ou « a priori ») compte énormément : maladie rare ⇒ beaucoup de faux positifs.","Astuce : raisonner en effectifs (sur 1 000 personnes) plutôt qu'en pourcentages."],
resultats:[["Formule de Bayes","P(A | B) = P(B | A)P(A) / [P(B | A)P(A) + P(B | non A)P(non A)]."],["Valeur prédictive positive","P(malade | positif) = sensibilité × prévalence / P(test positif)."],["Mise à jour","La loi a posteriori d'aujourd'hui devient la loi a priori de demain."]],
exo:{q:"Prévalence 1 %, sensibilité 99 %, spécificité 95 %. Quelle est la probabilité d'être malade si le test est positif ?",a:"Sur 10 000 personnes : 100 malades, dont 99 positifs ; 9 900 sains, dont 495 faux positifs. P = 99/(99 + 495) ≈ 16,7 %."},
test:"Explique à quelqu'un pourquoi un test positif lors du dépistage d'une maladie rare n'est pas une certitude.",
info:"Filtres anti-spam bayésiens, diagnostic automatique, inférence en apprentissage automatique.",
essai:"Règle la prévalence et la fiabilité du test : sur 1 000 personnes, compare les vrais positifs (rouge) aux faux positifs (jaune).",
demo(b,M){
  const P=M.slider(b,{label:'Prévalence (part de malades)',min:0.1,max:30,step:0.1,val:1,fmt:v=>M.F(v,1)+' %'},up),Se=M.slider(b,{label:'Sensibilité (malades détectés)',min:50,max:100,step:0.5,val:99,fmt:v=>M.F(v,1)+' %'},up),Sp=M.slider(b,{label:'Spécificité (sains reconnus sains)',min:50,max:100,step:0.5,val:95,fmt:v=>M.F(v,1)+' %'},up);
  const cnt=()=>{const m=Math.round(10*P.v),vp=Math.round(m*Se.v/100),s=1000-m,fp=Math.round(s*(1-Sp.v/100));return{vp,fn:m-vp,fp,vn:s-fp}};
  const sc=M.fixed(b,500,313,()=>{const c=cnt();let s='',i=0;const put=(n,col)=>{for(let j=0;j<n;j++,i++)s+=`<rect x="${(i%40)*12.5+1}" y="${Math.floor(i/40)*12.5+1}" width="10.5" height="10.5" fill="${col}"/>`};put(c.vp,'var(--R)');put(c.fn,'var(--rl)');put(c.fp,'var(--Y)');put(c.vn,'var(--line)');return s});
  M.note(b,'Rouge : malades détectés. Rose : malades ratés. Jaune : sains testés positifs. Gris : sains testés négatifs.');
  const[k1,k2,k3]=M.kf(b,['Tests positifs','Vraiment malades parmi eux','P(malade | positif)']);
  function up(){const c=cnt(),p=P.v/100,se=Se.v/100,sp=Sp.v/100;k1.textContent=c.vp+c.fp;k2.textContent=c.vp;k3.textContent=M.F(se*p/(se*p+(1-sp)*(1-p))*100,1)+' %';sc.redraw()}
  up();
}});

addFiche({id:'pr-va',
phrase:"Une variable aléatoire associe un nombre à chaque issue (un gain, une durée). Son espérance est sa moyenne à long terme, et sa variance mesure à quel point elle s'en écarte.",
idee:"Huygens (1657) définit l'« espérance » d'un jeu comme la mise équitable. On y ajoute ensuite la variance pour mesurer le risque : deux jeux de même espérance peuvent être très différents, l'un sûr, l'autre très risqué. Les assureurs fixent leurs primes ainsi : l'espérance des remboursements, plus une marge pour le risque.",
essentiel:["Espérance E[X] = Σ xᵢ P(X = xᵢ) : la moyenne pondérée par les probabilités.","Variance V(X) = E[(X − E[X])²] ; écart-type σ = √V, dans la même unité que X.","Linéarité : E[aX + b] = aE[X] + b et E[X + Y] = E[X] + E[Y], toujours."],
resultats:[["Linéarité","E[X + Y] = E[X] + E[Y], même si X et Y sont dépendantes."],["Variance","V(aX + b) = a²V(X) ; si X et Y sont indépendantes, V(X + Y) = V(X) + V(Y)."],["König-Huygens","V(X) = E[X²] − E[X]²."]],
exo:{q:"Un ticket coûte 2 € ; on gagne 50 € avec probabilité 1/40, rien sinon. Quel est le gain moyen par ticket ?",a:"E = 50 × 1/40 − 2 = 1,25 − 2 = −0,75 € : on perd 75 centimes par ticket en moyenne."},
test:"Explique pourquoi un jeu d'espérance négative peut quand même faire des gagnants.",
info:"Complexité en moyenne d'un algorithme (tri rapide), fonctions de perte en apprentissage : ce sont des espérances.",
essai:"Règle le prix du ticket, le gain et la chance de gagner : la courbe donne le gain moyen observé au fil de 1 000 parties ; elle se rapproche de l'espérance (jaune).",
demo(b,M){
  let seed=4;
  const C=M.slider(b,{label:'Prix du ticket',min:1,max:10,val:2,fmt:v=>v+' €'},up),G=M.slider(b,{label:'Gain si on gagne',min:5,max:200,val:50,fmt:v=>v+' €'},up),P=M.slider(b,{label:'Chance de gagner',min:0.5,max:50,step:0.5,val:2.5,fmt:v=>M.F(v,1)+' %'},up);
  const st=()=>{const p=P.v/100,E=p*G.v-C.v,s=G.v*Math.sqrt(p*(1-p));return{p,E,s,R:Math.max(1,2*s/Math.sqrt(50))}};
  const sim=()=>{const r=M.rng(seed),p=P.v/100;let t=0;const a=[];for(let i=1;i<=1000;i++){t+=(r()<p?G.v:0)-C.v;a.push(t/i)}return a};
  const pl=M.plot(b,{x:[1,1000],y:()=>{const s=st();return[s.E-s.R,s.E+s.R]},xs:200,ys:()=>HZ.step(2*st().R),h:230,xf:v=>M.F(v,0)},g=>{const s=st(),a=sim();return g.hline(s.E,'var(--Y)',3,'')+`<polyline points="${a.map((v,i)=>g.X(i+1).toFixed(1)+','+g.Y(HZ.clamp(v,s.E-s.R,s.E+s.R)).toFixed(1)).join(' ')}" fill="none" stroke="var(--R)" stroke-width="2"/>`});
  const w=M.row(b);M.btn(w,'Rejouer 1 000 parties',()=>{seed++;up()});
  const[k1,k2,k3]=M.kf(b,['Espérance par partie','Écart-type','Moyenne observée']);
  function up(){const s=st(),a=sim();k1.textContent=M.F(s.E,2)+' €';k2.textContent=M.F(s.s,2)+' €';k3.textContent=M.F(a[999],2)+' €';pl.redraw()}
  up();
}});

addFiche({id:'pr-lois',
phrase:"Quelques lois de probabilité reviennent partout : la binomiale compte des succès, la loi de Poisson des événements rares, la loi normale des erreurs et des moyennes.",
idee:"Jacques Bernoulli (1713) étudie le nombre de succès en n essais (la binomiale) ; De Moivre (1733) remarque que pour n grand elle prend la forme d'une cloche ; Gauss (1809) en fait la loi des erreurs de mesure (la normale) ; Poisson (1837) décrit les événements rares. Connaître ces lois, c'est avoir des modèles prêts à l'emploi.",
essentiel:["Binomiale B(n, p) : nombre de succès en n essais indépendants ; moyenne np, variance np(1 − p).","Poisson de paramètre λ : nombre d'événements rares dans un intervalle ; moyenne et variance égales à λ.","Normale N(μ, σ²) : cloche symétrique ; 68 % des valeurs à ±1σ de la moyenne, 95 % à ±2σ."],
resultats:[["Binomiale","P(X = k) = C(n, k) pᵏ(1 − p)ⁿ⁻ᵏ."],["Poisson","P(X = k) = e<sup>−λ</sup> λᵏ/k! ; c'est la limite de B(n, λ/n) quand n grandit."],["Normale","Densité e<sup>−(x − μ)²/(2σ²)</sup>/(σ√(2π)) ; règle des 68-95-99,7 %."]],
exo:{q:"Un standard reçoit en moyenne 3 appels par minute (loi de Poisson). Quelle est la probabilité de ne recevoir aucun appel pendant une minute ?",a:"P(X = 0) = e⁻³ ≈ 0,050, soit environ 5 %."},
test:"Explique dans quel cas tu choisirais une loi de Poisson plutôt qu'une binomiale.",
info:"Dimensionnement de serveurs (arrivées de requêtes), tests de charge, initialisation aléatoire des réseaux de neurones.",
essai:"Choisis une loi et règle ses paramètres : regarde où se trouve le centre et à quel point elle s'étale. La bande jaune va de μ − 2σ à μ + 2σ.",
demo(b,M){
  let k='b',S={};
  M.seg(b,[['b','Binomiale'],['p','Poisson'],['n','Normale']],k,v=>{k=v;mk()});const ctl=M.html(b);
  const pmf=j=>k==='b'?HZ.bin(S.n.v,j,S.p.v):k==='p'?Math.exp(-S.l.v+j*Math.log(S.l.v)-HZ.lf(j)):Math.exp(-((j-S.m.v)**2)/(2*S.s.v*S.s.v))/(S.s.v*Math.sqrt(2*Math.PI));
  const ms=()=>k==='b'?[S.n.v*S.p.v,Math.sqrt(S.n.v*S.p.v*(1-S.p.v))]:k==='p'?[S.l.v,Math.sqrt(S.l.v)]:[S.m.v,S.s.v];
  const ym=()=>{let m=0;for(let j=0;j<=40;j+=k==='n'?0.25:1)m=Math.max(m,pmf(j));return m*1.15||1};
  const pl=M.plot(b,{x:[-0.5,40.5],y:()=>[0,ym()],xs:5,ys:()=>HZ.step(ym()),h:240,yf:v=>M.F(v,3)},g=>{const[mu,sd]=ms();let o=g.vband(Math.max(-0.5,mu-2*sd),Math.min(40.5,mu+2*sd));if(k==='n')o+=g.area(pmf,0,40,'var(--B)',.3)+g.path(pmf,0,40,300,'var(--B)',3);else for(let j=0;j<=40;j++)o+=g.rect(j-0.4,0,0.8,pmf(j),'var(--B)',.75);return o+g.vline(mu,'var(--R)',2.5,'')});
  const[k1,k2,k3]=M.kf(b,['Moyenne μ','Écart-type σ','P(μ − 2σ ≤ X ≤ μ + 2σ)']);const o=M.out(b);
  function mk(){ctl.innerHTML='';S={};if(k==='b'){S.n=M.slider(ctl,{label:'Nombre d\'essais n',min:1,max:40,val:20},up);S.p=M.slider(ctl,{label:'Probabilité de succès p',min:0,max:1,step:0.01,val:0.3,fmt:v=>M.F(v,2)},up)}else if(k==='p'){S.l=M.slider(ctl,{label:'Nombre moyen λ',min:0.5,max:20,step:0.5,val:3,fmt:v=>M.F(v,1)},up)}else{S.m=M.slider(ctl,{label:'Moyenne μ',min:5,max:35,step:0.5,val:20,fmt:v=>M.F(v,1)},up);S.s=M.slider(ctl,{label:'Écart-type σ',min:1,max:8,step:0.1,val:4,fmt:v=>M.F(v,1)},up)}up()}
  function up(){const[mu,sd]=ms();k1.textContent=M.F(mu,2);k2.textContent=M.F(sd,2);let q=0;if(k==='n')q=0.9545;else for(let j=0;j<=60;j++)if(j>=mu-2*sd-1e-9&&j<=mu+2*sd+1e-9)q+=pmf(j);k3.textContent=M.F(q*100,1)+' %';o.textContent=k==='b'?`Exemple : nombre de pièces défectueuses parmi ${S.n.v}, chacune défectueuse avec probabilité ${M.F(S.p.v,2)}.`:k==='p'?`Exemple : nombre d'appels reçus en une minute, quand il en arrive ${M.F(S.l.v,1)} en moyenne.`:'Exemple : erreur d\'une mesure, taille d\'un adulte, moyenne d\'un grand échantillon.';pl.redraw()}
  mk();
}});

addFiche({id:'pr-tcl',
phrase:"Additionne beaucoup de petits hasards indépendants : quelle que soit leur forme, la somme finit par suivre une courbe en cloche.",
idee:"De Moivre (1733) le constate pour les pièces, Laplace (1810) le généralise et Lyapunov (1901) le prouve rigoureusement : la somme de n variables indépendantes de même loi, de moyenne μ et d'écart-type σ, se comporte comme une loi normale de moyenne nμ et d'écart-type σ√n. C'est pour ça que la loi normale apparaît partout, et qu'on peut calculer des marges d'erreur.",
essentiel:["Somme de n variables indépendantes de même loi ≈ loi normale de moyenne nμ et d'écart-type σ√n.","La moyenne a donc une erreur typique de σ/√n : diviser l'erreur par 2 demande 4 fois plus de données.","Ça marche quelle que soit la loi de départ, du moment qu'elle a une variance finie."],
resultats:[["Théorème central limite","(Sₙ − nμ)/(σ√n) converge en loi vers N(0, 1)."],["Marge d'erreur","Une moyenne d'échantillon est à ±1,96σ/√n de la vraie moyenne avec environ 95 % de chances."],["Berry-Esseen","L'écart à la loi normale décroît comme 1/√n."]],
exo:{q:"On lance 100 dés. Entre quelles valeurs la somme se trouve-t-elle avec environ 95 % de chances ?",a:"Pour un dé, μ = 3,5 et σ ≈ 1,708. Pour 100 dés : moyenne 350, écart-type 1,708 × 10 ≈ 17,1. Intervalle 350 ± 2 × 17,1, soit environ [316 ; 384]."},
test:"Explique pourquoi la taille des adultes suit à peu près une loi normale.",
info:"Tests A/B, intervalles de confiance des métriques, bruit de mesure dans les benchmarks.",
essai:"Choisis un dé (même très truqué), puis augmente le nombre de lancers additionnés : la loi de la somme (barres) épouse de plus en plus la cloche (courbe rouge).",
demo(b,M){
  const D={e:['Dé équilibré',[1,2,3,4,5,6],[1,1,1,1,1,1].map(x=>x/6)],t:['Dé truqué (le 6 sort 3 fois sur 4)',[1,2,3,4,5,6],[0.05,0.05,0.05,0.05,0.05,0.75]],p:['Pièce (0 ou 1)',[0,1],[0.5,0.5]]};let k='t';
  M.seg(b,Object.entries(D).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const N=M.slider(b,{label:'Nombre de lancers additionnés',min:1,max:40,val:1},up);
  const dist=()=>{const[,V,P]=D[k],lo=Math.min(...V),hi=Math.max(...V);let d=[1];for(let i=0;i<N.v;i++){const nd=new Array(d.length+hi-lo).fill(0);d.forEach((q,a)=>V.forEach((v,j)=>{nd[a+v-lo]+=q*P[j]}));d=nd}return{d,off:N.v*lo}};
  const mom=()=>{const[,V,P]=D[k],m=V.reduce((s,v,j)=>s+v*P[j],0),s2=V.reduce((s,v,j)=>s+(v-m)**2*P[j],0);return[m*N.v,Math.sqrt(s2*N.v)]};
  const pl=M.plot(b,{x:()=>{const{d,off}=dist();return[off-0.5,off+d.length-0.5]},y:()=>[0,Math.max(...dist().d)*1.15],xs:()=>HZ.step(dist().d.length),ys:()=>HZ.step(Math.max(...dist().d)),h:250,yf:v=>M.F(v,3)},g=>{const{d,off}=dist(),[mu,sd]=mom();let o='';d.forEach((q,a)=>{o+=g.rect(off+a-0.4,0,0.8,q,'var(--B)',.7)});if(N.v>1)o+=g.path(x=>Math.exp(-((x-mu)**2)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI)),off-0.5,off+d.length-0.5,300,'var(--R)',3);return o});
  const[k1,k2]=M.kf(b,['Moyenne nμ','Écart-type σ√n']);
  function up(){const[mu,sd]=mom();k1.textContent=M.F(mu,2);k2.textContent=M.F(sd,2);pl.redraw()}
  up();
}});

addFiche({id:'pr-markov',
phrase:"Une chaîne de Markov saute d'un état à l'autre au hasard, et la suite ne dépend que de l'état présent, pas du passé.",
idee:"Markov (1906) veut montrer que la loi des grands nombres marche aussi sans indépendance ; il étudiera ensuite l'alternance des voyelles et des consonnes dans Eugène Onéguine. Le modèle : une matrice de transition donne la probabilité de passer de chaque état à chaque autre. Après longtemps, la chaîne oublie son point de départ et se stabilise sur une loi stationnaire.",
essentiel:["L'avenir ne dépend que du présent : P(Xₙ₊₁ | tout le passé) = P(Xₙ₊₁ | Xₙ).","La matrice de transition P donne les probabilités de passage ; la loi au temps n vaut loi initiale × Pⁿ.","Une chaîne finie irréductible et apériodique converge vers une loi stationnaire π, qui vérifie π = πP."],
resultats:[["Loi stationnaire","π = πP : c'est un vecteur propre (à gauche) de P pour la valeur propre 1."],["Convergence","Pour une chaîne finie irréductible et apériodique, la loi de Xₙ tend vers π, quel que soit le départ."],["Ergodicité","La proportion du temps passé dans chaque état tend vers π."]],
exo:{q:"Quand il fait beau, il refait beau le lendemain avec probabilité 0,8 ; quand il pleut, il repleut avec probabilité 0,6. Quelle part de jours de soleil à long terme ?",a:"Équilibre des flux : π<sub>S</sub> × 0,2 = π<sub>P</sub> × 0,4, avec π<sub>S</sub> + π<sub>P</sub> = 1. Donc π<sub>S</sub> = 2/3 ≈ 67 %."},
test:"Explique pourquoi, dans ce modèle, la météo dans un an ne dépend pas de celle d'aujourd'hui.",
info:"PageRank de Google (un surfeur qui clique au hasard), génération de texte, algorithmes MCMC.",
essai:"Règle les probabilités de garder le même temps : les deux courbes (départ au soleil ou sous la pluie) convergent vers la même proportion à long terme.",
demo(b,M){
  let seed=2;
  const A=M.slider(b,{label:'P(soleil → soleil)',min:0,max:1,step:0.05,val:0.8,fmt:v=>M.F(v,2)},up),C=M.slider(b,{label:'P(pluie → pluie)',min:0,max:1,step:0.05,val:0.6,fmt:v=>M.F(v,2)},up);
  const sc=M.fixed(b,420,160,()=>{const a=A.v,c=C.v,w=p=>(1+6*p).toFixed(1),t=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${s}</text>`;return `<defs><marker id="mkv-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>`+
    `<path d="M140 60 Q210 12 280 60" fill="none" stroke="var(--ink)" stroke-width="${w(1-a)}" marker-end="url(#mkv-ah)"/><path d="M280 104 Q210 152 140 104" fill="none" stroke="var(--ink)" stroke-width="${w(1-c)}" marker-end="url(#mkv-ah)"/>`+
    `<path d="M80 64 C24 30 24 134 80 100" fill="none" stroke="var(--ink)" stroke-width="${w(a)}" marker-end="url(#mkv-ah)"/><path d="M340 64 C396 30 396 134 340 100" fill="none" stroke="var(--ink)" stroke-width="${w(c)}" marker-end="url(#mkv-ah)"/>`+
    `<circle cx="110" cy="82" r="36" fill="var(--Y)" stroke="var(--ink)" stroke-width="2"/><circle cx="310" cy="82" r="36" fill="var(--B)" stroke="var(--ink)" stroke-width="2"/><text x="110" y="87" text-anchor="middle" font-size="15" font-weight="700" fill="#111318">Soleil</text><text x="310" y="87" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">Pluie</text>`+
    t(210,28,M.F(1-a,2))+t(210,152,M.F(1-c,2))+t(22,86,M.F(a,2))+t(400,86,M.F(c,2))});
  const pl=M.plot(b,{x:[0,20],y:[0,1],xs:5,ys:0.25,h:200,yf:v=>M.F(v*100,0)+' %'},g=>{const a=A.v,c=C.v,run=s0=>{let s=s0;const r=[s];for(let n=1;n<=20;n++){s=s*a+(1-s)*(1-c);r.push(s)}return r},pi=2-a-c>1e-9?(1-c)/(2-a-c):NaN,pp=(S,col)=>`<polyline points="${S.map((v,n)=>g.X(n)+','+g.Y(v)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.5"/>`;return (isFinite(pi)?g.hline(pi,'var(--Y)',3,''):'')+pp(run(1),'var(--B)')+pp(run(0),'var(--R)')});
  M.note(b,'Probabilité qu\'il fasse beau au jour n. Bleu : départ au soleil. Rouge : départ sous la pluie. Jaune : la limite.');
  const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(15,minmax(0,1fr))';const w=M.row(b);M.btn(w,'Simuler 30 nouveaux jours',()=>{seed++;up()});
  const[k1,k2]=M.kf(b,['Soleil à long terme','Pluie à long terme']);const o=M.out(b);
  function up(){const a=A.v,c=C.v,r=M.rng(seed);let s=1,h='';for(let i=0;i<30;i++){h+=`<span class="${s?'y':'b'}">${s?'S':'P'}</span>`;s=s?(r()<a?1:0):(r()<c?0:1)}g.innerHTML=h;const d=2-a-c;if(d<1e-9){k1.textContent='—';k2.textContent='—';o.textContent='La chaîne reste bloquée dans son état de départ : pas de loi limite unique.'}else{const pi=(1-c)/d;k1.textContent=M.F(pi*100,1)+' %';k2.textContent=M.F((1-pi)*100,1)+' %';o.textContent=a+c<1e-9?'Le temps alterne exactement chaque jour : la chaîne est périodique, elle ne converge pas.':'Les deux courbes oublient leur point de départ.'}sc.redraw();pl.redraw()}
  up();
}});

addFiche({id:'pr-kolmo',
phrase:"Kolmogorov a donné aux probabilités des règles précises : une probabilité est une mesure de taille totale 1 sur un ensemble d'issues.",
idee:"Au XIXᵉ siècle, « au hasard » reste flou. Bertrand (1889) le montre par un paradoxe : la probabilité qu'une corde tirée au hasard dans un cercle soit plus longue que le côté du triangle équilatéral inscrit vaut 1/3, 1/2 ou 1/4 selon la façon de tirer. Kolmogorov (1933) règle le problème : on fixe un espace (Ω, 𝓕, P) et trois axiomes, et une probabilité devient une mesure au sens de Lebesgue.",
essentiel:["Un espace probabilisé : un univers Ω, une famille d'événements 𝓕, une probabilité P.","Axiomes : P(A) ≥ 0, P(Ω) = 1, et la probabilité d'une union dénombrable disjointe est la somme des probabilités.","« Au hasard » n'a de sens qu'une fois la loi précisée : c'est la leçon du paradoxe de Bertrand."],
resultats:[["Axiomes de Kolmogorov","Positivité, P(Ω) = 1, σ-additivité."],["Variable aléatoire","Une fonction mesurable de Ω dans ℝ ; son espérance est une intégrale de Lebesgue."],["Borel-Cantelli","Si Σ P(Aₙ) < ∞, alors presque sûrement, seul un nombre fini des Aₙ se produit."]],
exo:{q:"Pourquoi ne peut-on pas choisir un entier naturel « uniformément au hasard » ?",a:"Il faudrait P({n}) = c pour tout n. Par σ-additivité, P(ℕ) = Σ c vaut 0 si c = 0, et l'infini sinon : jamais 1."},
test:"Explique pourquoi la question de Bertrand a trois réponses différentes.",
info:"Les langages de programmation probabilistes et la vérification de programmes aléatoires reposent sur ce cadre.",
essai:"Choisis une façon de tirer une corde « au hasard » : la proportion de cordes plus longues que le côté du triangle (rouges) change avec la méthode.",
demo(b,M){
  let k='a',seed=5;
  M.seg(b,[['a','Deux points sur le cercle'],['r','Un point sur un rayon'],['m','Un milieu dans le disque']],k,v=>{k=v;up()});
  const gen=()=>{const r=M.rng(seed*7+k.charCodeAt(0)),C=[];for(let i=0;i<200;i++){let P,Q,d;if(k==='a'){const t1=2*Math.PI*r(),t2=2*Math.PI*r();P=[Math.cos(t1),Math.sin(t1)];Q=[Math.cos(t2),Math.sin(t2)];d=Math.abs(Math.cos((t1-t2)/2))}else{const f=2*Math.PI*r();d=k==='r'?r():Math.sqrt(r());const h=Math.sqrt(1-d*d),mx=d*Math.cos(f),my=d*Math.sin(f);P=[mx-h*Math.sin(f),my+h*Math.cos(f)];Q=[mx+h*Math.sin(f),my-h*Math.cos(f)]}C.push([P,Q,d<0.5])}return C};
  const sc=M.fixed(b,300,300,()=>{const R=130,X=v=>150+R*v[0],Y=v=>150-R*v[1];let s=`<circle cx="150" cy="150" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;gen().forEach(([P,Q,l])=>{s+=`<line x1="${X(P).toFixed(1)}" y1="${Y(P).toFixed(1)}" x2="${X(Q).toFixed(1)}" y2="${Y(Q).toFixed(1)}" stroke="${l?'var(--R)':'var(--mut)'}" stroke-width="${l?1.6:1}" opacity="${l?.85:.35}"/>`});const T=[0,1,2].map(i=>[Math.cos(Math.PI/2+i*2*Math.PI/3),Math.sin(Math.PI/2+i*2*Math.PI/3)]);return s+`<polygon points="${T.map(v=>X(v)+','+Y(v)).join(' ')}" fill="none" stroke="var(--B)" stroke-width="2.5"/>`});
  const w=M.row(b);M.btn(w,'Tirer 200 nouvelles cordes',()=>{seed++;up()});
  const[k1,k2]=M.kf(b,['Cordes longues (observé)','Valeur théorique']);
  function up(){const C=gen();k1.textContent=M.F(C.filter(c=>c[2]).length/C.length*100,1)+' %';k2.textContent={a:'1/3 ≈ 33,3 %',r:'1/2 = 50 %',m:'1/4 = 25 %'}[k];sc.redraw()}
  up();
}});

addFiche({id:'pr-martingale',
phrase:"Une martingale modélise un jeu équitable : en moyenne, ta fortune de demain est égale à celle d'aujourd'hui. Aucune stratégie de mise ne peut changer ça.",
idee:"La « martingale » des casinos consiste à doubler sa mise après chaque perte : on finit par gagner… sauf si l'argent manque avant. Lévy (1934) puis Doob (1940-1953) en font une théorie : un processus dont l'espérance future, sachant le passé, est la valeur présente. Le théorème d'arrêt de Doob prouve qu'aucune règle d'arrêt raisonnable ne transforme un jeu équitable en jeu gagnant.",
essentiel:["Martingale : E[Xₙ₊₁ | passé] = Xₙ ; un jeu défavorable donne une surmartingale (l'espérance baisse).","Théorème d'arrêt : pour un temps d'arrêt borné T, E[X<sub>T</sub>] = E[X₀]. Pas de stratégie miracle.","Doubler la mise gagne souvent un peu et perd rarement beaucoup : l'espérance reste la même."],
resultats:[["Théorème d'arrêt de Doob","Si T est un temps d'arrêt borné et X une martingale, E[X<sub>T</sub>] = E[X₀]."],["Convergence","Une martingale bornée dans L¹ converge presque sûrement."],["Inégalité maximale de Doob","Pour une sous-martingale positive, P(max Xₖ ≥ a) ≤ E[Xₙ]/a."]],
exo:{q:"À la roulette, miser sur rouge gagne avec probabilité 18/37. Quel est le gain moyen pour 1 € misé ?",a:"18/37 × 1 − 19/37 × 1 = −1/37 ≈ −0,027 € : on perd 2,7 centimes par euro misé, quelle que soit la stratégie."},
test:"Explique pourquoi la stratégie du doublement semble infaillible, et où se cache le piège.",
info:"Analyse d'algorithmes randomisés (inégalité d'Azuma), apprentissage en ligne, convergence de l'optimisation stochastique.",
essai:"Compare la mise fixe et le doublement après chaque perte, à la roulette : le doublement donne de jolies courbes qui montent… jusqu'à la ruine (en rouge).",
demo(b,M){
  let k='d',seed=3;
  M.seg(b,[['f','Mise fixe de 1 €'],['d','Doubler après chaque perte']],k,v=>{k=v;up()});
  const C0=M.slider(b,{label:'Capital de départ',min:10,max:200,step:10,val:100,fmt:v=>v+' €'},up),N=M.slider(b,{label:'Nombre de tours',min:20,max:400,step:10,val:200},up);
  const run=r=>{let c=C0.v,bet=1;const tr=[c];for(let i=0;i<N.v;i++){if(c>0){const m=Math.min(bet,c);if(r()<18/37){c+=m;bet=1}else{c-=m;bet=k==='d'?bet*2:1}}tr.push(c)}return tr};
  const pl=M.plot(b,{x:()=>[0,N.v],y:()=>[0,C0.v+N.v*0.6],xs:()=>HZ.step(N.v),ys:()=>HZ.step(C0.v+N.v*0.6),h:250,xf:v=>M.F(v,0)},g=>{const r=M.rng(seed);let o=g.hline(C0.v,'var(--Y)',2.5,'');for(let j=0;j<25;j++){const t=run(r),ruin=t[t.length-1]<=0;o+=`<polyline points="${t.map((v,i)=>g.X(i).toFixed(1)+','+g.Y(v).toFixed(1)).join(' ')}" fill="none" stroke="${ruin?'var(--R)':'var(--B)'}" stroke-width="1.4" opacity=".75"/>`}return o});
  const w=M.row(b);M.btn(w,'Rejouer',()=>{seed++;up()});
  const[k1,k2,k3]=M.kf(b,['Ruinés (sur 2 000 joueurs)','Capital final moyen','Finissent gagnants']);
  function up(){const r=M.rng(seed*13+1);let ru=0,s=0,gw=0;for(let j=0;j<2000;j++){const t=run(r),f=t[t.length-1];if(f<=0)ru++;if(f>C0.v)gw++;s+=f}k1.textContent=M.F(ru/20,1)+' %';k2.textContent=M.F(s/2000,1)+' €';k3.textContent=M.F(gw/20,1)+' %';pl.redraw()}
  up();
}});

addFiche({id:'pr-stoch',
phrase:"Le calcul stochastique décrit des quantités qui bougent au hasard en continu, comme un grain de pollen dans l'eau ou le cours d'une action.",
idee:"Brown observe en 1827 le mouvement erratique du pollen ; Bachelier (1900) l'utilise pour la Bourse, Einstein (1905) pour prouver l'existence des atomes, et Wiener (1923) le construit rigoureusement. Ses trajectoires sont continues mais nulle part dérivables : le calcul classique ne marche plus. Itô (1944) invente un calcul adapté, avec un terme de correction ½ f″ dt ; Black, Scholes et Merton (1973) s'en servent pour calculer le prix des options.",
essentiel:["Mouvement brownien Wₜ : accroissements indépendants et gaussiens, de variance égale à la durée ; l'écart typique croît comme √t.","Équation différentielle stochastique : dXₜ = μ dt + σ dWₜ, une tendance plus un bruit.","Formule d'Itô : df(Wₜ) = f′(Wₜ) dWₜ + ½ f″(Wₜ) dt ; le terme ½ f″ n'existe pas en calcul classique."],
resultats:[["Variation quadratique","(dWₜ)² = dt : c'est l'origine du terme de correction d'Itô."],["Brownien géométrique","dSₜ = μSₜ dt + σSₜ dWₜ a pour solution Sₜ = S₀ exp((μ − σ²/2)t + σWₜ)."],["Black-Scholes","Le prix d'une option vérifie une équation aux dérivées partielles de type équation de la chaleur."]],
exo:{q:"Un brownien sans tendance et de volatilité σ = 1 : quel est son écart typique après 4 unités de temps ? Après 100 ?",a:"σ√t : 2 après 4 unités, 10 après 100. Pour doubler l'écart, il faut quadrupler le temps."},
test:"Explique pourquoi la médiane d'une action modélisée par un brownien géométrique monte moins vite que sa moyenne.",
info:"Les modèles de diffusion (IA générative d'images) ajoutent un bruit brownien puis apprennent à l'enlever ; la dynamique de Langevin sert à échantillonner.",
essai:"Règle la tendance et la volatilité : la plupart des trajectoires restent dans l'enveloppe jaune, qui s'élargit comme √t.",
demo(b,M){
  let k='b',seed=1,Wp=[];
  M.seg(b,[['b','Mouvement brownien'],['g','Brownien géométrique (une action)']],k,v=>{k=v;up()});
  const Mu=M.slider(b,{label:'Tendance μ',min:-1,max:1,step:0.05,val:0.2,fmt:v=>M.F(v,2)},up),S=M.slider(b,{label:'Volatilité σ',min:0.1,max:1.5,step:0.05,val:0.6,fmt:v=>M.F(v,2)},up),Np=M.slider(b,{label:'Nombre de trajectoires',min:1,max:30,val:12},up);
  const gen=()=>{const r=M.rng(seed);Wp=Array.from({length:30},()=>{let w=0;const a=[0];for(let i=0;i<200;i++){w+=HZ.g(r)*Math.sqrt(1/200);a.push(w)}return a})};gen();
  const val=(w,t)=>k==='b'?Mu.v*t+S.v*w:Math.exp((Mu.v-S.v*S.v/2)*t+S.v*w);
  const pl=M.plot(b,{x:[0,1],y:()=>k==='b'?[-4,4]:[0,4],xs:0.25,ys:1,h:260},g=>{const lo=k==='b'?-4:0,hi=4,m=Mu.v,s=S.v,env=sg=>Array.from({length:101},(_,i)=>{const t=i/100,e=k==='b'?m*t+sg*2*s*Math.sqrt(t):Math.exp((m-s*s/2)*t+sg*2*s*Math.sqrt(t));return[t,HZ.clamp(e,lo,hi)]});const up2=env(1),dn=env(-1).reverse();let o=`<polygon points="${[...up2,...dn].map(([t,v])=>g.X(t).toFixed(1)+','+g.Y(v).toFixed(1)).join(' ')}" fill="var(--Y)" fill-opacity=".3"/>`;
    for(let j=0;j<Np.v;j++)o+=`<polyline points="${Wp[j].map((w,i)=>g.X(i/200).toFixed(1)+','+g.Y(HZ.clamp(val(w,i/200),lo,hi)).toFixed(1)).join(' ')}" fill="none" stroke="var(--B)" stroke-width="1.3" opacity=".8"/>`;
    if(k==='g')o+=g.path(t=>Math.exp(m*t),0,1,60,'var(--R)',2.5,'stroke-dasharray="6 4"')+g.path(t=>Math.exp((m-s*s/2)*t),0,1,60,'var(--ink)',2.5,'stroke-dasharray="6 4"');return o});
  const w=M.row(b);M.btn(w,'Nouvelles trajectoires',()=>{seed++;gen();up()});
  const[k1,k2]=M.kf(b,['—','—']);const lab=[...b.querySelectorAll('.kf span')].slice(-2);const o=M.out(b);
  function up(){const m=Mu.v,s=S.v;if(k==='b'){lab[0].textContent='Écart typique à t = 1';lab[1].textContent='Trajectoires dans l\'enveloppe à t = 1';k1.textContent=M.F(s,2);const n=Wp.slice(0,Np.v).filter(a=>Math.abs(s*a[200])<=2*s).length;k2.textContent=`${n} sur ${Np.v}`;o.textContent='Enveloppe jaune : μt ± 2σ√t.'}else{lab[0].textContent='Moyenne à t = 1 (rouge)';lab[1].textContent='Médiane à t = 1 (noir)';k1.textContent=M.F(Math.exp(m),3);k2.textContent=M.F(Math.exp(m-s*s/2),3);o.textContent='Le cours part de 1. La moyenne est tirée vers le haut par quelques trajectoires qui s\'envolent.'}pl.redraw()}
  up();
}});

addFiche({id:'st-desc',
phrase:"Les statistiques descriptives résument une liste de nombres par un centre (moyenne, médiane) et une dispersion (écart-type, quartiles).",
idee:"Quételet (1835) applique la moyenne aux populations humaines ; Galton (fin du XIXᵉ siècle) popularise la médiane et les quantiles pour décrire des données asymétriques, et Pearson (1894) nomme l'écart-type. On découvre vite que la moyenne est sensible aux valeurs extrêmes, alors que la médiane y résiste.",
essentiel:["Moyenne : somme ÷ effectif. Médiane : la valeur du milieu, une fois les données triées.","Écart-type : écart typique à la moyenne. Quartiles : 25 % et 75 % des données sont en dessous.","Une valeur extrême déplace beaucoup la moyenne mais presque pas la médiane : pour des salaires, regarder la médiane."],
resultats:[["Moyenne","x̄ = (x₁ + … + xₙ)/n minimise la somme des carrés des écarts."],["Médiane","Elle minimise la somme des écarts absolus et résiste aux valeurs extrêmes."],["Écart-type","s = √(Σ (xᵢ − x̄)²/n) ; pour des données à peu près normales, 95 % des valeurs sont à ±2s de la moyenne."]],
exo:{q:"Salaires : 1 800, 1 900, 2 000, 2 100 et 12 000 €. Quelles sont la moyenne et la médiane ?",a:"Moyenne : 19 800/5 = 3 960 € ; médiane : 2 000 €. La médiane décrit mieux le salaire typique."},
test:"Explique pourquoi le salaire moyen d'un pays est plus élevé que son salaire médian.",
info:"Pour surveiller les temps de réponse d'un serveur, on suit la médiane et le 99ᵉ centile plutôt que la moyenne.",
essai:"Augmente le salaire du patron : la moyenne (rouge) s'envole, la médiane (bleue) ne bouge pas.",
demo(b,M){
  const base=[1600,1700,1800,1900,2000,2100,2200,2400];
  const X=M.slider(b,{label:'Salaire du patron',min:2500,max:30000,step:500,val:2500,fmt:v=>M.F(v,0)+' €'},up);
  const st=()=>{const d=[...base,X.v].sort((a,c)=>a-c),n=d.length,m=d.reduce((a,c)=>a+c)/n;return{d,m,med:d[(n-1)/2],s:Math.sqrt(d.reduce((a,c)=>a+(c-m)**2,0)/n)}};
  const pl=M.plot(b,{x:()=>[1000,Math.max(3200,X.v*1.06)],y:[-1,1.2],xs:()=>HZ.step(Math.max(3200,X.v*1.06)-1000),ys:0,h:160,L:20,xf:v=>M.F(v,0)},g=>{const s=st();let o=g.vline(s.m,'var(--R)',3,'')+g.vline(s.med,'var(--B)',3,'')+g.text(s.m,1,'moyenne','middle','var(--R)')+g.text(s.med,0.55,'médiane','middle','var(--B)');base.forEach((v,i)=>{o+=g.dot(v,-0.3+0.15*(i%3),'var(--ink)',6)});return o+g.dot(X.v,-0.3,'var(--Y)',9)});
  const[k1,k2,k3]=M.kf(b,['Moyenne','Médiane','Écart-type']);const o=M.out(b);
  function up(){const s=st();k1.textContent=M.F(s.m,0)+' €';k2.textContent=M.F(s.med,0)+' €';k3.textContent=M.F(s.s,0)+' €';o.textContent=`La moyenne dépasse la médiane de ${M.F(s.m-s.med,0)} €.`;pl.redraw()}
  up();
}});

addFiche({id:'st-echant',
phrase:"Un sondage interroge un échantillon pour estimer une proportion dans toute la population. L'intervalle de confiance dit de combien on peut se tromper.",
idee:"Laplace (1786) estime la population française à partir d'un échantillon de communes. Neyman (1937) formalise l'intervalle de confiance : une méthode qui, appliquée à de nombreux échantillons, contient la vraie valeur dans 95 % des cas. Grâce au théorème central limite, la marge d'erreur d'une proportion vaut environ 1,96 √(p(1 − p)/n).",
essentiel:["La proportion observée p̂ dans l'échantillon estime la vraie proportion p.","Intervalle à 95 % : p̂ ± 1,96 √(p̂(1 − p̂)/n), soit au pire environ ± 1/√n.","« 95 % » décrit la méthode : environ 5 intervalles sur 100 ratent la vraie valeur."],
resultats:[["Marge d'erreur","Pour une proportion, la demi-largeur à 95 % vaut au plus 1/√n environ."],["Biais et variance","p̂ est sans biais et a pour variance p(1 − p)/n."],["Taille d'échantillon","Diviser la marge par 2 demande 4 fois plus de personnes interrogées."]],
exo:{q:"Un sondage sur 1 000 personnes donne 52 % de oui. Quelle est la marge d'erreur à 95 % ?",a:"1,96 × √(0,52 × 0,48/1 000) ≈ 0,031, soit ± 3,1 points. L'intervalle [48,9 % ; 55,1 %] contient 50 % : le résultat reste incertain."},
test:"Explique pourquoi un sondage de 1 000 personnes est à peu près aussi précis en France qu'aux États-Unis.",
info:"Tests A/B : on compare deux taux de clic avec leurs intervalles de confiance.",
essai:"Règle la vraie proportion et la taille des sondages : sur 40 sondages, environ 95 % des intervalles contiennent la vraie valeur (ligne jaune). Les ratés sont en rouge.",
demo(b,M){
  let seed=9;
  const P=M.slider(b,{label:'Vraie proportion p',min:0.05,max:0.95,step:0.01,val:0.52,fmt:v=>M.F(v*100,0)+' %'},up),N=M.slider(b,{label:'Personnes par sondage',min:20,max:3000,step:10,val:1000},up);
  const sim=()=>{const r=M.rng(seed);return Array.from({length:40},()=>{let c=0;for(let i=0;i<N.v;i++)if(r()<P.v)c++;const ph=c/N.v;return[ph,1.96*Math.sqrt(ph*(1-ph)/N.v)]})};
  const pl=M.plot(b,{x:[0,1],y:[0,41],xs:0.1,ys:0,h:320,L:16,xf:v=>M.F(v*100,0)+' %'},g=>{const S=sim();let o=g.vline(P.v,'var(--Y)',4,'');S.forEach(([ph,h],i)=>{const ok=Math.abs(ph-P.v)<=h;o+=g.line(ph-h,i+1,ph+h,i+1,ok?'var(--B)':'var(--R)',ok?2.5:3.5)+g.dot(ph,i+1,ok?'var(--B)':'var(--R)',3)});return o});
  const w=M.row(b);M.btn(w,'40 nouveaux sondages',()=>{seed++;up()});
  const[k1,k2]=M.kf(b,['Intervalles qui contiennent p','Marge d\'erreur typique']);
  function up(){const S=sim();k1.textContent=`${S.filter(([ph,h])=>Math.abs(ph-P.v)<=h).length} sur 40`;k2.textContent='± '+M.F(196*Math.sqrt(P.v*(1-P.v)/N.v),1)+' points';pl.redraw()}
  up();
}});

addFiche({id:'st-tests',
phrase:"Un test d'hypothèse répond à la question : ce résultat est-il trop surprenant pour n'être dû qu'au hasard ?",
idee:"Arbuthnot (1710) remarque qu'à Londres, les naissances de garçons ont dépassé celles de filles 82 années de suite, ce qui aurait une probabilité de (1/2)⁸² si c'était le hasard. Fisher (1925) généralise : on suppose une hypothèse nulle, puis on calcule la p-valeur, la probabilité d'un résultat au moins aussi extrême. Si elle est très petite (souvent moins de 5 %), on rejette l'hypothèse.",
essentiel:["Hypothèse nulle H₀ : « rien de spécial » (la pièce est équilibrée, le médicament n'a pas d'effet).","p-valeur : probabilité, si H₀ est vraie, d'observer un résultat au moins aussi extrême.","p < 5 % : on rejette H₀. Mais une p-valeur n'est pas la probabilité que H₀ soit vraie."],
resultats:[["Deux erreurs","Première espèce : rejeter H₀ à tort (probabilité α) ; seconde espèce : ne pas la rejeter alors qu'elle est fausse."],["Puissance","La probabilité de détecter un vrai effet augmente avec la taille de l'échantillon."],["Tests multiples","Avec 20 tests au seuil de 5 %, on attend en moyenne un faux positif."]],
exo:{q:"On lance une pièce 10 fois et on obtient 9 piles. Quelle est la p-valeur bilatérale ?",a:"P(X ≥ 9) = (10 + 1)/1 024 ≈ 1,07 % ; bilatérale : 2 × 1,07 % ≈ 2,1 %. C'est moins de 5 % : on rejette l'hypothèse d'une pièce équilibrée."},
test:"Explique pourquoi « p = 0,03 » ne veut pas dire « 3 % de chances que la pièce soit équilibrée ».",
info:"Tests A/B en ligne, détection d'anomalies, validation des générateurs aléatoires.",
essai:"Règle le nombre de lancers et la proportion de piles observée : les barres rouges sont les résultats au moins aussi extrêmes, et leur somme est la p-valeur.",
demo(b,M){
  const N=M.slider(b,{label:'Nombre de lancers',min:10,max:200,val:50},up),F=M.slider(b,{label:'Proportion de piles observée',min:0,max:1,step:0.01,val:0.62,fmt:v=>M.F(v*100,0)+' %'},up);
  const kk=()=>Math.round(F.v*N.v),ym=()=>HZ.bin(N.v,Math.floor(N.v/2),0.5)*1.15;
  const pl=M.plot(b,{x:()=>[-0.5,N.v+0.5],y:()=>[0,ym()],xs:()=>HZ.step(N.v),ys:()=>HZ.step(ym()),h:240,yf:v=>M.F(v,3),xf:v=>M.F(v,0)},g=>{const n=N.v,dk=Math.abs(kk()-n/2);let o='';for(let j=0;j<=n;j++){const ex=Math.abs(j-n/2)>=dk-1e-9;o+=g.rect(j-0.4,0,0.8,HZ.bin(n,j,0.5),ex?'var(--R)':'var(--B)',ex?.85:.4)}return o+g.vline(kk(),'var(--ink)',2,'')});
  const[k1,k2,k3]=M.kf(b,['Piles observés','p-valeur','Verdict au seuil de 5 %']);
  function up(){const n=N.v,k=kk(),dk=Math.abs(k-n/2);let pv=0;for(let j=0;j<=n;j++)if(Math.abs(j-n/2)>=dk-1e-9)pv+=HZ.bin(n,j,0.5);pv=Math.min(1,pv);k1.textContent=`${k} sur ${n}`;k2.textContent=pv<0.001?'< 0,1 %':M.F(pv*100,pv<0.1?2:1)+' %';k3.textContent=pv<0.05?'Pièce suspecte':'Rien d\'anormal';pl.redraw()}
  up();
}});

addFiche({id:'st-reg',
phrase:"La régression trace la droite qui colle le mieux à un nuage de points : celle qui rend la plus petite possible la somme des carrés des écarts.",
idee:"Legendre (1805) et Gauss (1809) inventent les moindres carrés pour calculer les orbites des comètes et des planètes à partir d'observations imprécises. Galton (1886) étudie la taille des enfants en fonction de celle des parents et parle de « régression vers la moyenne ». La meilleure droite a une formule explicite : sa pente est la covariance divisée par la variance.",
essentiel:["On cherche y ≈ ax + b en minimisant Σ (yᵢ − axᵢ − b)².","Solution : a = cov(x, y)/var(x) et b = ȳ − ax̄ ; la droite passe par le point moyen.","R² mesure la part de la variation expliquée par la droite (entre 0 et 1)."],
resultats:[["Équations normales","En dimension quelconque, les coefficients vérifient XᵀXβ = Xᵀy."],["Gauss-Markov","Avec un bruit centré, non corrélé et de même variance, les moindres carrés donnent le meilleur estimateur linéaire sans biais."],["Corrélation","R² = r², où r est le coefficient de corrélation linéaire."]],
exo:{q:"Quelle est la droite des moindres carrés pour les points (1 ; 2), (2 ; 3) et (3 ; 5) ?",a:"x̄ = 2, ȳ = 10/3. Σ(xᵢ − x̄)(yᵢ − ȳ) = 4/3 + 0 + 5/3 = 3 et Σ(xᵢ − x̄)² = 2, donc a = 1,5 et b = 10/3 − 3 = 1/3 : y = 1,5x + 1/3."},
test:"Explique pourquoi une corrélation forte ne prouve pas une relation de cause à effet.",
info:"C'est le premier modèle d'apprentissage automatique ; on l'entraîne aussi par descente de gradient.",
essai:"Ajuste la pente et l'ordonnée à l'origine à la main pour réduire la somme des carrés des écarts rouges, puis compare avec la meilleure droite (pointillés bleus).",
demo(b,M){
  const r0=M.rng(21),XS=Array.from({length:25},(_,i)=>0.4*i+0.2*r0()),Z=XS.map(()=>HZ.g(r0));
  const Sg=M.slider(b,{label:'Bruit des données',min:0,max:3,step:0.1,val:1,fmt:v=>M.F(v,1)},up),A=M.slider(b,{label:'Ta pente a',min:-1,max:3,step:0.01,val:0.3,fmt:v=>M.F(v,2)},up),B=M.slider(b,{label:'Ton ordonnée à l\'origine b',min:-3,max:8,step:0.05,val:4,fmt:v=>M.F(v,2)},up);
  const Y=()=>XS.map((x,i)=>1.5+0.8*x+Sg.v*Z[i]);
  const ls=()=>{const y=Y(),n=y.length,mx=XS.reduce((a,c)=>a+c)/n,my=y.reduce((a,c)=>a+c)/n;let sxy=0,sxx=0,syy=0;XS.forEach((x,i)=>{sxy+=(x-mx)*(y[i]-my);sxx+=(x-mx)**2;syy+=(y[i]-my)**2});const a=sxy/sxx;return{a,b:my-a*mx,r2:syy?sxy*sxy/(sxx*syy):1}};
  const sse=(a,c)=>Y().reduce((s,y,i)=>s+(y-a*XS[i]-c)**2,0);
  const pl=M.plot(b,{x:[0,10],y:[-3,15],xs:2,ys:3,h:280},g=>{const y=Y(),L=ls();let o='';XS.forEach((x,i)=>{o+=g.line(x,y[i],x,A.v*x+B.v,'var(--R)',1.5)});o+=g.line(0,L.b,10,10*L.a+L.b,'var(--B)',2.5,'stroke-dasharray="6 4"')+g.line(0,B.v,10,10*A.v+B.v,'var(--R)',3);XS.forEach((x,i)=>{o+=g.dot(x,y[i],'var(--ink)',4.5)});return o});
  const w=M.row(b);M.btn(w,'Placer la meilleure droite',()=>{const L=ls();A.set(Math.round(L.a*100)/100);B.set(Math.round(L.b*20)/20)});
  const[k1,k2,k3]=M.kf(b,['Somme des carrés (ta droite)','Somme des carrés (meilleure)','R²']);
  function up(){const L=ls();k1.textContent=M.F(sse(A.v,B.v),1);k2.textContent=M.F(sse(L.a,L.b),1);k3.textContent=M.F(L.r2,3);pl.redraw()}
  up();
}});

addFiche({id:'st-mv',
phrase:"Le maximum de vraisemblance choisit les paramètres qui rendent les données observées les plus probables.",
idee:"Fisher (1912-1922) propose une méthode générale : pour chaque valeur possible du paramètre, on calcule la probabilité des données observées (la vraisemblance), puis on prend la valeur qui la maximise. On travaille avec le logarithme, qui transforme les produits en sommes. Avec beaucoup de données, cet estimateur est le plus précis possible.",
essentiel:["Vraisemblance L(θ) = P(données | θ), vue comme une fonction du paramètre θ.","On maximise log L : les produits deviennent des sommes, plus faciles à dériver.","Pour k piles sur n lancers, le maximum est en p̂ = k/n ; plus n est grand, plus la courbe est pointue."],
resultats:[["Pile ou face","L(p) = pᵏ(1 − p)ⁿ⁻ᵏ est maximale en p̂ = k/n."],["Loi normale","Les estimateurs du maximum de vraisemblance de μ et σ² sont la moyenne et la variance empirique (divisée par n)."],["Efficacité asymptotique","Pour n grand, l'estimateur est presque normal, de variance proche de la borne de Cramér-Rao 1/(n I(θ))."]],
exo:{q:"On observe 7 piles sur 10 lancers. Quel p maximise la vraisemblance ? Que vaut log L en ce point ?",a:"p̂ = 0,7 et log L = 7 ln 0,7 + 3 ln 0,3 ≈ −2,497 − 3,612 = −6,109."},
test:"Explique pourquoi la courbe de vraisemblance se resserre quand on a plus de données.",
info:"Entraîner un classifieur avec la perte d'entropie croisée, c'est maximiser une vraisemblance.",
essai:"Règle les données (nombre de lancers et proportion de piles), puis déplace le paramètre p : la vraisemblance, rapportée à son maximum, culmine en k/n.",
demo(b,M){
  const N=M.slider(b,{label:'Nombre de lancers n',min:5,max:200,val:10},up),F=M.slider(b,{label:'Proportion de piles observée',min:0,max:1,step:0.01,val:0.7,fmt:v=>M.F(v*100,0)+' %'},up),P=M.slider(b,{label:'Paramètre testé p',min:0.01,max:0.99,step:0.01,val:0.5,fmt:v=>M.F(v,2)},up);
  const t=(c,x)=>c===0?0:c*Math.log(x),kk=()=>Math.round(F.v*N.v),ll=p=>{const n=N.v,k=kk();return t(k,p)+t(n-k,1-p)},ph=()=>kk()/N.v;
  const pl=M.plot(b,{x:[0,1],y:[0,1.1],xs:0.1,ys:0.25,h:240},g=>{const m=ll(Math.min(0.9999,Math.max(1e-4,ph())));return g.area(p=>Math.exp(ll(p)-m),0.001,0.999,'var(--B)',.2,300)+g.path(p=>Math.exp(ll(p)-m),0.001,0.999,400,'var(--B)',3)+g.vline(ph(),'var(--Y)',3,'')+g.dot(P.v,Math.exp(ll(P.v)-m),'var(--R)',8)});
  const[k1,k2,k3]=M.kf(b,['p̂ = k/n','L(p)/L(p̂)','log L(p)']);
  function up(){const m=ll(Math.min(0.9999,Math.max(1e-4,ph())));k1.textContent=`${kk()}/${N.v} = ${M.F(ph(),3)}`;k2.textContent=M.F(Math.exp(ll(P.v)-m),4);k3.textContent=M.F(ll(P.v),3);pl.redraw()}
  up();
}});

addFiche({id:'st-bayes',
phrase:"En statistique bayésienne, un paramètre inconnu a sa propre loi de probabilité, qu'on met à jour à chaque nouvelle donnée.",
idee:"Laplace (1774) se demande avec quelle probabilité le soleil se lèvera demain, sachant qu'il s'est levé chaque jour jusqu'ici : il part d'une loi a priori uniforme et la met à jour par la formule de Bayes. Longtemps critiquée pour son côté subjectif, l'approche revient en force avec les ordinateurs (méthodes MCMC, années 1990), qui permettent de calculer des lois a posteriori compliquées.",
essentiel:["A posteriori ∝ vraisemblance × a priori : on combine ce qu'on croyait et ce qu'on observe.","Pour une proportion, une loi Beta(a, b) a priori devient Beta(a + succès, b + échecs) : il suffit de compter.","Avec beaucoup de données, l'a priori compte peu et le résultat rejoint la statistique classique."],
resultats:[["Formule de Bayes","p(θ | données) = p(données | θ) p(θ) / p(données)."],["Conjugaison Beta-binomiale","Beta(a, b), puis s succès et f échecs, donne Beta(a + s, b + f), de moyenne (a + s)/(a + b + s + f)."],["Règle de succession de Laplace","Avec un a priori uniforme et s succès sur n essais, la probabilité du prochain succès vaut (s + 1)/(n + 2)."]],
exo:{q:"A priori uniforme, Beta(1, 1), puis 8 succès et 2 échecs. Quelle est la moyenne a posteriori ?",a:"Beta(9, 3), de moyenne 9/12 = 0,75, contre 0,8 pour la proportion brute."},
test:"Explique pourquoi un a priori très affirmé demande beaucoup de données pour changer d'avis.",
info:"Optimisation bayésienne des hyperparamètres, bandits manchots (échantillonnage de Thompson), filtres de Kalman.",
essai:"Choisis ta croyance de départ (pointillés bleus), puis ajoute des succès et des échecs : la loi a posteriori (rouge) se resserre autour des données.",
demo(b,M){
  const A=M.slider(b,{label:'A priori : a',min:0.5,max:20,step:0.5,val:2,fmt:v=>M.F(v,1)},up),Bb=M.slider(b,{label:'A priori : b',min:0.5,max:20,step:0.5,val:2,fmt:v=>M.F(v,1)},up),S=M.slider(b,{label:'Succès observés',min:0,max:60,val:8},up),Fl=M.slider(b,{label:'Échecs observés',min:0,max:60,val:2},up);
  const dens=(a,c)=>{const lb=HZ.lgam(a)+HZ.lgam(c)-HZ.lgam(a+c);return x=>x<=0||x>=1?NaN:Math.exp((a-1)*Math.log(x)+(c-1)*Math.log(1-x)-lb)};
  let ym=5;
  const pl=M.plot(b,{x:[0,1],y:()=>[0,ym],xs:0.1,ys:()=>HZ.step(ym),h:250},g=>{const pr=dens(A.v,Bb.v),po=dens(A.v+S.v,Bb.v+Fl.v),c=f=>x=>Math.min(f(x),ym*1.4);return g.area(c(po),0.002,0.998,'var(--R)',.2,300)+g.path(c(pr),0.002,0.998,300,'var(--B)',2.5,'stroke-dasharray="6 4"')+g.path(c(po),0.002,0.998,400,'var(--R)',3)});
  const[k1,k2,k3]=M.kf(b,['Moyenne a priori','Moyenne a posteriori','Intervalle à 95 % (a posteriori)']);
  function up(){const a=A.v+S.v,c=Bb.v+Fl.v,po=dens(a,c),pr=dens(A.v,Bb.v);let m=0,cum=0,lo=NaN,hi=NaN;const n=2000,P=[];for(let i=1;i<n;i++){const x=i/n;m=Math.max(m,Math.min(po(x),40),Math.min(pr(x),40));cum+=po(x)/n;P.push([x,cum])}const tot=cum;for(const[x,cc] of P){if(isNaN(lo)&&cc/tot>=0.025)lo=x;if(isNaN(hi)&&cc/tot>=0.975)hi=x}ym=m*1.1;k1.textContent=M.F(A.v/(A.v+Bb.v),3);k2.textContent=M.F(a/(a+c),3);k3.textContent=`[${M.F(lo,2)} ; ${M.F(hi,2)}]`;pl.redraw()}
  up();
}});

addFiche({id:'st-acp',
phrase:"L'analyse en composantes principales trouve les directions où les données varient le plus, pour les résumer avec moins de dimensions.",
idee:"Pearson (1901) cherche la droite qui passe au plus près d'un nuage de points ; Hotelling (1933) la redéfinit comme la direction de variance maximale. Le calcul revient à diagonaliser la matrice de covariance : ses vecteurs propres sont les axes principaux, et ses valeurs propres la variance le long de chacun.",
essentiel:["Première composante : la direction où la projection des points a la plus grande variance.","Les axes principaux sont les vecteurs propres de la matrice de covariance, rangés par valeur propre décroissante.","Garder les k premiers axes compresse les données en perdant le moins d'information possible, au sens des moindres carrés."],
resultats:[["Diagonalisation","La matrice de covariance est symétrique : elle se diagonalise en base orthonormée (théorème spectral)."],["Part de variance","L'axe k explique la part λₖ / Σ λᵢ de la variance totale."],["Lien avec la SVD","Les axes principaux sont les vecteurs singuliers de la matrice des données centrées."]],
exo:{q:"Matrice de covariance [[4, 0], [0, 1]]. Quelle part de la variance la première composante capte-t-elle ?",a:"Valeurs propres 4 et 1 : 4/5 = 80 % de la variance, le long de l'axe des abscisses."},
test:"Explique pourquoi l'ACP échoue sur des données en forme d'anneau.",
info:"Visualisation de données en grande dimension, compression, prétraitement avant un modèle d'apprentissage.",
essai:"Fais tourner l'axe rouge : la variance des points projetés change. Elle est maximale sur la première composante principale (pointillés bleus).",
demo(b,M){
  const r0=M.rng(8),Z=Array.from({length:90},()=>[HZ.g(r0),HZ.g(r0)]);
  const Rh=M.slider(b,{label:'Corrélation entre les deux variables',min:-0.95,max:0.95,step:0.05,val:0.7,fmt:v=>M.F(v,2)},up),T=M.slider(b,{label:'Angle de l\'axe rouge',min:0,max:179,val:10,fmt:v=>v+'°'},up);
  const pts=()=>{const r=Rh.v,c=Math.sqrt(1-r*r),P=Z.map(([u,v])=>[u,r*u+c*v]),mx=P.reduce((s,p)=>s+p[0],0)/P.length,my=P.reduce((s,p)=>s+p[1],0)/P.length;return P.map(([x,y])=>[x-mx,y-my])};
  const cov=P=>{let a=0,c=0,d=0;P.forEach(([x,y])=>{a+=x*x;c+=x*y;d+=y*y});const n=P.length;return[a/n,c/n,d/n]};
  const eig=([a,c,d])=>{const m=(a+d)/2,q=Math.sqrt(((a-d)/2)**2+c*c);return{l1:m+q,l2:m-q,th:0.5*Math.atan2(2*c,a-d)}};
  const pl=M.plot(b,{eq:[3.4,2.6],xs:1,ys:1,h:300},g=>{const P=pts(),E=eig(cov(P)),t=T.v*Math.PI/180,u=[Math.cos(t),Math.sin(t)];let o=g.line(-6*Math.cos(E.th),-6*Math.sin(E.th),6*Math.cos(E.th),6*Math.sin(E.th),'var(--B)',2.5,'stroke-dasharray="6 4"')+g.line(-6*u[0],-6*u[1],6*u[0],6*u[1],'var(--R)',3);P.forEach(([x,y])=>{const s=x*u[0]+y*u[1];o+=g.line(x,y,s*u[0],s*u[1],'var(--rl)',1)});P.forEach(([x,y])=>{const s=x*u[0]+y*u[1];o+=g.dot(x,y,'var(--ink)',3.5)+g.dot(s*u[0],s*u[1],'var(--R)',3)});return o});
  const w=M.row(b);M.btn(w,'Aligner sur la 1ʳᵉ composante',()=>{const E=eig(cov(pts()));T.set(Math.round(((E.th*180/Math.PI)%180+180)%180))});
  const[k1,k2,k3]=M.kf(b,['Variance sur l\'axe rouge','Variance maximale (λ₁)','Part de la variance totale']);
  function up(){const P=pts(),C=cov(P),E=eig(C),t=T.v*Math.PI/180,c=Math.cos(t),s=Math.sin(t),v=C[0]*c*c+2*C[1]*c*s+C[2]*s*s;k1.textContent=M.F(v,3);k2.textContent=M.F(E.l1,3);k3.textContent=M.F(v/(E.l1+E.l2)*100,1)+' %';pl.redraw()}
  up();
}});

addFiche({id:'st-ml',
phrase:"Apprendre, c'est trouver un modèle qui marche aussi sur des données jamais vues. Trop simple, il rate la tendance ; trop complexe, il apprend le bruit par cœur.",
idee:"Vapnik et Chervonenkis (années 1970) fondent la théorie de l'apprentissage statistique : on ajuste un modèle sur des données d'entraînement, mais ce qui compte est son erreur sur de nouvelles données. Entre les deux se glisse le surapprentissage. D'où les pratiques devenues standard : garder des données de test à part, régulariser, valider par validation croisée.",
essentiel:["On sépare les données : entraînement (pour ajuster) et test (pour juger).","Sous-apprentissage : modèle trop simple. Surapprentissage : erreur d'entraînement presque nulle, mais grosse erreur de test.","On choisit la complexité qui minimise l'erreur sur des données de validation."],
resultats:[["Compromis biais-variance","Erreur de test attendue = biais² + variance + bruit irréductible."],["Borne de généralisation","L'écart entre erreur d'entraînement et erreur de test se contrôle par la complexité du modèle (dimension VC) et la quantité de données."],["Régularisation","Pénaliser les grands coefficients (ridge, lasso) réduit la variance au prix d'un peu de biais."]],
exo:{q:"Avec 12 points et un polynôme de degré 11, quelle est l'erreur d'entraînement ? Est-ce une bonne nouvelle ?",a:"Elle est nulle : le polynôme passe par les 12 points. Mauvaise nouvelle : il a appris le bruit, et son erreur de test sera en général grande."},
test:"Explique pourquoi on ne doit jamais régler un modèle en regardant les données de test.",
info:"C'est le quotidien de l'apprentissage automatique : découpage entraînement, validation et test, arrêt précoce, régularisation.",
essai:"Augmente le degré du polynôme : l'erreur d'entraînement (bleu) baisse toujours, mais l'erreur de test (rouge) remonte après un certain point.",
demo(b,M){
  let seed=3,D,fits;
  const mk=()=>{const r=M.rng(seed),f=x=>Math.sin(Math.PI*x);const tr=Array.from({length:12},(_,i)=>{const x=-1+(i+0.5)/6+0.04*(r()-0.5);return[x,f(x)+0.3*HZ.g(r)]}),te=Array.from({length:80},()=>{const x=2*r()-1;return[x,f(x)+0.3*HZ.g(r)]});D={tr,te,f};
    fits=[];for(let d=0;d<=11;d++){const A=tr.map(([x])=>Array.from({length:d+1},(_,j)=>HZ.leg(j,x))),AtA=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>A.reduce((s,r2)=>s+r2[i]*r2[j],0)+(i===j?1e-10:0))),Aty=Array.from({length:d+1},(_,i)=>A.reduce((s,r2,q)=>s+r2[i]*tr[q][1],0)),c=HZ.solve(AtA,Aty),p=x=>c.reduce((s,cc,j)=>s+cc*HZ.leg(j,x),0),rm=S=>Math.sqrt(S.reduce((s,[x,y])=>s+(p(x)-y)**2,0)/S.length);fits.push({p,tr:rm(tr),te:rm(te)})}};mk();
  const Dg=M.slider(b,{label:'Degré du polynôme',min:0,max:11,val:3},up);
  const p1=M.plot(b,{x:[-1,1],y:[-2.5,2.5],xs:0.5,ys:1,h:250},g=>{let o=g.path(D.f,-1,1,200,'var(--ink)',2,'stroke-dasharray="5 4"')+g.path(fits[Dg.v].p,-1,1,500,'var(--R)',3);D.te.forEach(([x,y])=>{o+=g.dot(x,y,'var(--mut)',2.5)});D.tr.forEach(([x,y])=>{o+=g.dot(x,y,'var(--B)',6)});return o});
  M.note(b,'Points bleus : entraînement. Points gris : test. Pointillés : la vraie tendance.');
  const p2=M.plot(b,{x:[0,11],y:[0,1.2],xs:1,ys:0.25,h:170},g=>{const pp=(k,c)=>`<polyline points="${fits.map((f,d)=>g.X(d).toFixed(1)+','+g.Y(Math.min(1.2,f[k])).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5"/>`;return g.vline(Dg.v,'var(--Y)',3,'')+pp('tr','var(--B)')+pp('te','var(--R)')});
  M.note(b,'Erreur selon le degré. Bleu : entraînement. Rouge : test.');
  const w=M.row(b);M.btn(w,'Nouvelles données',()=>{seed++;mk();up()});
  const[k1,k2]=M.kf(b,['Erreur d\'entraînement','Erreur de test']);
  function up(){const f=fits[Dg.v];k1.textContent=M.F(f.tr,3);k2.textContent=M.F(f.te,3);p1.redraw();p2.redraw()}
  up();
}});

addFiche({id:'st-deep',
phrase:"Un réseau de neurones empile des couches de petites fonctions simples. En ajustant ses poids par descente de gradient, il apprend des frontières très complexes.",
idee:"Le perceptron de Rosenblatt (1958) ne sait séparer les données que par une droite ; Minsky et Papert (1969) montrent qu'il échoue sur le OU exclusif. La solution : des couches cachées, entraînées par rétropropagation du gradient (Rumelhart, Hinton et Williams, 1986). Avec les GPU et de grandes bases de données, les réseaux profonds s'imposent en vision (2012), puis en traduction et en langage.",
essentiel:["Un neurone : une somme pondérée des entrées, puis une fonction non linéaire (tanh, ReLU).","Empiler des couches permet de tordre l'espace pour séparer ce qu'une droite ne sépare pas.","Entraînement : rétropropagation (dérivation en chaîne) et descente de gradient sur une fonction de perte."],
resultats:[["Approximation universelle","Un réseau à une couche cachée assez large approche toute fonction continue sur un compact."],["Rétropropagation","Le gradient de la perte par rapport à tous les poids se calcule en un seul passage arrière, par la règle de dérivation en chaîne."],["Intérêt de la profondeur","Certaines fonctions demandent exponentiellement plus de neurones avec une seule couche qu'avec plusieurs."]],
exo:{q:"Pourquoi un réseau sans fonction non linéaire, même très profond, ne fait-il pas mieux qu'un modèle linéaire ?",a:"Une composée de fonctions linéaires est linéaire : W₃W₂W₁x = Wx. Toutes les couches se réduisent à une seule."},
test:"Explique pourquoi une droite ne peut pas séparer les deux anneaux, alors qu'un réseau à couches cachées y arrive.",
info:"Assistants conversationnels, reconnaissance d'images et traduction automatique reposent sur ces réseaux.",
essai:"Choisis un jeu de données et entraîne le réseau (deux couches cachées) : la frontière de décision, en couleur de fond, se déforme pour séparer les points bleus et rouges.",
demo(b,M){
  let ds='r',seed=1,Wt,opt,steps=0;
  const gen=()=>{const r=M.rng(77+ds.charCodeAt(0)),P=[];for(let i=0;i<200;i++){let x,y,c;if(ds==='r'){c=i%2;const a=2*Math.PI*r(),rad=c?0.65+0.25*r():0.4*Math.sqrt(r());x=rad*Math.cos(a);y=rad*Math.sin(a)}else if(ds==='x'){x=2*r()-1;y=2*r()-1;c=x*y>0?1:0}else{c=i%2;const t=0.25+3.2*r(),rad=t/3.7,a=1.9*t+c*Math.PI;x=rad*Math.cos(a)+0.03*HZ.g(r);y=rad*Math.sin(a)+0.03*HZ.g(r)}P.push([x,y,c])}return P};
  let data=gen();
  M.seg(b,[['r','Deux anneaux'],['x','OU exclusif'],['s','Spirales']],ds,v=>{ds=v;data=gen();init()});
  const H=M.slider(b,{label:'Neurones par couche cachée',min:2,max:16,val:8},()=>init());
  const ctx=M.canvas(b,240,240);
  const w=M.row(b);M.btn(w,'Entraîner 300 pas',()=>{train(300);draw()});M.btn(w,'Réinitialiser les poids',()=>{seed++;init()});
  const[k1,k2,k3]=M.kf(b,['Pas d\'entraînement','Perte (entropie croisée)','Points bien classés']);
  function init(){const r=M.rng(seed*31+H.v),h=H.v,sz=[2,h,h,1];Wt=[];for(let l=0;l<3;l++){const i=sz[l],o=sz[l+1];Wt.push({W:Array.from({length:i*o},()=>HZ.g(r)*Math.sqrt(1/i)),b:new Float64Array(o),i,o})}opt=Wt.map(L=>({mW:new Float64Array(L.W.length),vW:new Float64Array(L.W.length),mb:new Float64Array(L.o),vb:new Float64Array(L.o)}));steps=0;draw()}
  function fwd(x,y,keep){let a=[x,y];const acts=[a];for(let l=0;l<3;l++){const L=Wt[l],z=new Array(L.o);for(let j=0;j<L.o;j++){let s=L.b[j];for(let i=0;i<L.i;i++)s+=L.W[j*L.i+i]*a[i];z[j]=l<2?Math.tanh(s):1/(1+Math.exp(-s))}a=z;acts.push(a)}return keep?acts:a[0]}
  function train(n){const lr=0.03,b1=0.9,b2=0.999,m=data.length;for(let it=0;it<n;it++){const gW=Wt.map(L=>new Float64Array(L.W.length)),gb=Wt.map(L=>new Float64Array(L.o));for(const[x,y,c] of data){const A=fwd(x,y,true);let d=[A[3][0]-c];for(let l=2;l>=0;l--){const L=Wt[l],ai=A[l];for(let j=0;j<L.o;j++){gb[l][j]+=d[j];for(let i=0;i<L.i;i++)gW[l][j*L.i+i]+=d[j]*ai[i]}if(l>0){const nd=new Array(L.i);for(let i=0;i<L.i;i++){let s=0;for(let j=0;j<L.o;j++)s+=L.W[j*L.i+i]*d[j];nd[i]=s*(1-ai[i]*ai[i])}d=nd}}}steps++;const t=steps,c1=1-Math.pow(b1,t),c2=1-Math.pow(b2,t);Wt.forEach((L,l)=>{const O=opt[l];for(let q=0;q<L.W.length;q++){const g=gW[l][q]/m;O.mW[q]=b1*O.mW[q]+(1-b1)*g;O.vW[q]=b2*O.vW[q]+(1-b2)*g*g;L.W[q]-=lr*(O.mW[q]/c1)/(Math.sqrt(O.vW[q]/c2)+1e-8)}for(let q=0;q<L.o;q++){const g=gb[l][q]/m;O.mb[q]=b1*O.mb[q]+(1-b1)*g;O.vb[q]=b2*O.vb[q]+(1-b2)*g*g;L.b[q]-=lr*(O.mb[q]/c1)/(Math.sqrt(O.vb[q]/c2)+1e-8)}})}}
  function draw(){const S=240,G=60,c=S/G,sc=v=>-1.1+2.2*v/S;for(let i=0;i<G;i++)for(let j=0;j<G;j++){const p=fwd(sc((j+0.5)*c),-sc((i+0.5)*c)),R=Math.round(220+(249-220)*p),Gc=Math.round(231+(214-231)*p),B=Math.round(245+(214-245)*p);ctx.fillStyle=`rgb(${R},${Gc},${B})`;ctx.fillRect(j*c,i*c,c+0.5,c+0.5)}let loss=0,ok=0;data.forEach(([x,y,cl])=>{const p=Math.min(1-1e-9,Math.max(1e-9,fwd(x,y)));loss-=cl?Math.log(p):Math.log(1-p);if((p>0.5)===(cl===1))ok++;ctx.beginPath();ctx.arc((x+1.1)/2.2*S,(1.1-y)/2.2*S,3.6,0,2*Math.PI);ctx.fillStyle=cl?'#d62828':'#1d4e89';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#fff';ctx.stroke()});k1.textContent=steps;k2.textContent=M.F(loss/data.length,4);k3.textContent=M.F(ok/data.length*100,1)+' %'}
  init();
}});
