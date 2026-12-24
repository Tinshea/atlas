/* Nombres et structures : algèbre linéaire, algèbre abstraite */

const LA={tr:(m,x,y)=>[m[0]*x+m[1]*y,m[2]*x+m[3]*y]};

addFiche({id:'li-vect',
phrase:"Un vecteur, c'est une flèche : une direction et une longueur. On les additionne en les mettant bout à bout.",
idee:"Au XIXᵉ siècle, Grassmann et Hamilton formalisent ces flèches pour décrire forces et vitesses ; Gibbs et Heaviside en tirent le calcul vectoriel des physiciens. En repère, un vecteur est simplement une liste de nombres (x ; y), et toute combinaison λu + μv se calcule coordonnée par coordonnée.",
essentiel:["Additionner deux vecteurs : on les met bout à bout (règle du parallélogramme).","Multiplier par un nombre λ : même direction, longueur multipliée par λ (sens inversé si λ < 0).","Avec deux vecteurs non alignés du plan, on atteint n'importe quel point par λu + μv : c'est une base."],
resultats:[["Coordonnées","u + v = (u₁ + v₁ ; u₂ + v₂) et λu = (λu₁ ; λu₂)."],["Colinéarité","u et v sont alignés si et seulement si u₁v₂ − u₂v₁ = 0."],["Chasles","AB + BC = AC pour tous points A, B, C."]],
exo:{q:"Avec u = (2 ; 1) et v = (−1 ; 1), trouve λ et μ tels que λu + μv = (1 ; 2).",a:"2λ − μ = 1 et λ + μ = 2, donc 3λ = 3 : λ = 1 et μ = 1."},
test:"Explique pourquoi deux vecteurs alignés ne permettent pas d'atteindre tous les points du plan.",
info:"Positions et vitesses en jeu vidéo, embeddings de mots en IA : des vecteurs, partout.",
essai:"Règle λ et μ : le point rouge λu + μv parcourt tout le plan. Passe en mode « alignés » : il reste coincé sur une droite.",
demo(b,M){
  let al=false;M.seg(b,[['n','u et v non alignés'],['a','u et v alignés']],'n',v=>{al=v==='a';up()});
  const p=M.plot(b,{eq:[4,3],xs:1,ys:1,h:300},g=>{const u=[2,1],v=al?[-1,-0.5]:[-1,1.5],l=L.v,m=Mu.v,a=[l*u[0],l*u[1]],r=[a[0]+m*v[0],a[1]+m*v[1]];let o='';if(al)o+=g.line(-8,-4,8,4,'var(--Y)',8,'opacity=".35"');return o+g.arrow(0,0,u[0],u[1],'var(--B)')+g.arrow(0,0,v[0],v[1],'var(--ink)')+g.line(0,0,a[0],a[1],'var(--B)',2,'stroke-dasharray="5 4"')+g.line(a[0],a[1],r[0],r[1],'var(--mut)',2,'stroke-dasharray="5 4"')+g.dot(r[0],r[1],'var(--R)',8)});
  const L=M.slider(b,{label:'λ',min:-2,max:2,step:0.1,val:1,fmt:v=>M.F(v,1)},up),Mu=M.slider(b,{label:'μ',min:-2,max:2,step:0.1,val:1,fmt:v=>M.F(v,1)},up);const o=M.out(b);
  function up(){const v=al?[-1,-0.5]:[-1,1.5],r=[2*L.v+Mu.v*v[0],L.v+Mu.v*v[1]];o.textContent=`λu + μv = (${M.F(r[0],2)} ; ${M.F(r[1],2)})`;p.redraw()}
  up();
}});

addFiche({id:'li-mat',
phrase:"Une matrice, c'est un tableau de nombres qui range un système d'équations. Le pivot de Gauss le résout en éliminant les inconnues une à une.",
idee:"Les Neuf chapitres chinois utilisent déjà des tableaux de bâtonnets ; Gauss (1810) systématise la méthode pour calculer des orbites. On fait apparaître des zéros sous la diagonale en combinant les lignes, puis on remonte : chaque étape est une opération réversible qui ne change pas les solutions.",
essentiel:["Trois opérations autorisées : échanger deux lignes, multiplier une ligne par un nombre non nul, ajouter à une ligne un multiple d'une autre.","On descend (zéros sous les pivots), puis on remonte (substitution).","Environ n³/3 opérations pour n inconnues : rapide jusqu'à des milliers d'équations."],
resultats:[["Équivalence","Les opérations élémentaires sur les lignes conservent l'ensemble des solutions."],["Rang","Le nombre de pivots non nuls est le rang : il dit combien d'équations sont vraiment indépendantes."],["Inversibilité","Une matrice carrée est inversible si et seulement si l'élimination donne n pivots non nuls."]],
exo:{q:"Résous x + y = 3 et 2x − y = 0 par élimination.",a:"L₂ ← L₂ − 2L₁ donne −3y = −6, donc y = 2, puis x = 1."},
test:"Explique pourquoi échanger deux lignes ne change pas les solutions.",
info:"numpy.linalg.solve et les bibliothèques LAPACK appliquent le pivot de Gauss (sous forme de factorisation LU).",
essai:"Avance étape par étape : chaque opération fait apparaître un zéro, jusqu'à lire la solution.",
demo(b,M){
  let seed=1,steps=[],k=0;const w=M.html(b,'scroll'),o=M.out(b);o.style.fontSize='18px';const r=M.row(b);M.btn(r,'Étape suivante',()=>{k=Math.min(steps.length-1,k+1);draw()});M.btn(r,'Recommencer',()=>{k=0;draw()});M.btn(r,'Autre système',()=>{seed++;build();draw()});
  function build(){const R=M.rng(seed*7919),ri=(a,c)=>a+Math.floor(R()*(c-a+1));let A,x;do{A=[0,1,2].map(()=>[0,1,2].map(()=>ri(-3,3)));x=[ri(-3,3),ri(-3,3),ri(-3,3)]}while(Math.abs(A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]))<1||!A[0][0]);if(seed===1){A=[[2,1,-1],[-3,-1,2],[-2,1,2]];x=[2,3,-1]}
    let m=A.map((row,i)=>[...row,row.reduce((s,a,j)=>s+a*x[j],0)]);steps=[{m:m.map(r2=>[...r2]),t:'Le système de départ (dernière colonne : les seconds membres).',p:[-1,-1]}];
    for(let c=0;c<3;c++){let pv=c;for(let i=c+1;i<3;i++)if(Math.abs(m[i][c])>Math.abs(m[pv][c]))pv=i;if(pv!==c){[m[c],m[pv]]=[m[pv],m[c]];steps.push({m:m.map(r2=>[...r2]),t:`On échange L${c+1} et L${pv+1} pour avoir un plus grand pivot.`,p:[c,c]})}
      for(let i=c+1;i<3;i++){const f=m[i][c]/m[c][c];if(Math.abs(f)<1e-12)continue;m[i]=m[i].map((v,j)=>v-f*m[c][j]);steps.push({m:m.map(r2=>[...r2]),t:`L${i+1} ← L${i+1} − (${M.F(f,3)}) × L${c+1} : un zéro sous le pivot.`,p:[c,c]})}}
    const s=[0,0,0];for(let i=2;i>=0;i--){s[i]=(m[i][3]-m[i].slice(i+1,3).reduce((a,v,j)=>a+v*s[i+1+j],0))/m[i][i]}
    steps.push({m:m.map(r2=>[...r2]),t:`On remonte : z = ${M.F(s[2],3)}, puis y = ${M.F(s[1],3)}, puis x = ${M.F(s[0],3)}.`,p:[-1,-1],sol:s});k=0}
  function draw(){const st=steps[k];w.innerHTML='<table class="mt"><thead><tr><th>x</th><th>y</th><th>z</th><th>=</th></tr></thead><tbody>'+st.m.map((row,i)=>'<tr>'+row.map((v,j)=>`<td class="${i===st.p[0]&&j===st.p[1]?'y':Math.abs(v)<1e-9&&j<i?'b':''}">${M.F(v,2)}</td>`).join('')+'</tr>').join('')+'</tbody></table>';o.textContent=`Étape ${k+1} sur ${steps.length} · ${st.t}`}
  build();draw();
}});

addFiche({id:'li-ev',
phrase:"Un espace vectoriel, c'est n'importe quel monde où l'on peut additionner des objets et les multiplier par des nombres. Une base, c'est un jeu de directions qui permet d'y repérer chaque objet.",
idee:"Peano (1888) donne la définition abstraite : les mêmes règles valent pour les flèches, les polynômes, les fonctions ou les signaux. Une base est une famille libre (aucun vecteur n'est combinaison des autres) et génératrice (elle atteint tout) ; toutes les bases ont le même nombre d'éléments, la dimension.",
essentiel:["Libre : aucun vecteur de la famille ne s'obtient avec les autres. Génératrice : on obtient tout l'espace.","Base = libre et génératrice ; chaque vecteur a alors des coordonnées uniques dans cette base.","Changer de base change les coordonnées, pas le vecteur : bien choisir sa base simplifie le problème."],
resultats:[["Dimension","Toutes les bases d'un espace de dimension finie ont le même nombre de vecteurs."],["Base incomplète","Toute famille libre se complète en une base."],["Exemples","ℝⁿ est de dimension n ; les polynômes de degré ≤ n forment un espace de dimension n + 1."]],
exo:{q:"(1, x, x²) est une base des polynômes de degré ≤ 2. Quelles sont les coordonnées de 3 − 2x + 5x² ?",a:"(3 ; −2 ; 5). Dans la base (1, x − 1, (x − 1)²), le même polynôme aurait d'autres coordonnées."},
test:"Explique pourquoi les coordonnées d'un vecteur changent quand on change de base, alors que le vecteur, lui, ne bouge pas.",
info:"Compression JPEG : on change de base (cosinus) pour que la plupart des coordonnées deviennent quasi nulles.",
essai:"Tourne les deux vecteurs de base : les coordonnées du point rouge changent, mais le point ne bouge pas. Aligne-les : ce n'est plus une base.",
demo(b,M){
  const V=[2.2,1.4];
  const p=M.plot(b,{eq:[3.6,2.6],xs:1,ys:1,h:290},g=>{const a=A1.v*Math.PI/180,c=A2.v*Math.PI/180,e1=[Math.cos(a),Math.sin(a)],e2=[Math.cos(c),Math.sin(c)],det=e1[0]*e2[1]-e1[1]*e2[0];let o=g.arrow(0,0,e1[0],e1[1],'var(--B)')+g.arrow(0,0,e2[0],e2[1],'var(--ink)');if(Math.abs(det)>0.03){const al=(V[0]*e2[1]-V[1]*e2[0])/det,be=(e1[0]*V[1]-e1[1]*V[0])/det;o+=g.line(0,0,al*e1[0],al*e1[1],'var(--B)',2,'stroke-dasharray="5 4"')+g.line(al*e1[0],al*e1[1],V[0],V[1],'var(--mut)',2,'stroke-dasharray="5 4"')}return o+g.dot(V[0],V[1],'var(--R)',8)});
  const A1=M.slider(b,{label:'Direction du 1ᵉʳ vecteur de base',min:-90,max:90,val:0,fmt:v=>v+'°'},up),A2=M.slider(b,{label:'Direction du 2ᵉ vecteur de base',min:0,max:180,val:90,fmt:v=>v+'°'},up);
  const o=M.out(b);
  function up(){const a=A1.v*Math.PI/180,c=A2.v*Math.PI/180,e1=[Math.cos(a),Math.sin(a)],e2=[Math.cos(c),Math.sin(c)],det=e1[0]*e2[1]-e1[1]*e2[0];o.textContent=Math.abs(det)<0.03?'Les deux vecteurs sont alignés : ce n\'est plus une base, on ne peut pas repérer le point.':`Coordonnées du point rouge dans cette base : (${M.F((V[0]*e2[1]-V[1]*e2[0])/det,2)} ; ${M.F((e1[0]*V[1]-e1[1]*V[0])/det,2)})`;p.redraw()}
  up();
}});

addFiche({id:'li-applin',
phrase:"Une application linéaire transforme le plan sans le tordre : les droites restent des droites, les parallèles restent parallèles, et l'origine ne bouge pas.",
idee:"Cayley (1858) remarque qu'une transformation linéaire est entièrement décrite par ce qu'elle fait aux vecteurs de base : les colonnes de sa matrice. Composer deux transformations revient à multiplier leurs matrices, ce qui explique la règle, d'abord étrange, du produit matriciel.",
essentiel:["Linéaire : f(u + v) = f(u) + f(v) et f(λu) = λf(u).","La matrice a pour colonnes les images des vecteurs de base : regarde où vont (1 ; 0) et (0 ; 1).","Composer = multiplier les matrices ; l'ordre compte, car AB ≠ BA en général."],
resultats:[["Matrice d'une application","Les colonnes de la matrice sont les images des vecteurs de la base."],["Composition","La matrice de g ∘ f est le produit (matrice de g) × (matrice de f)."],["Rang et noyau","dim(noyau) + rang = dimension de départ (théorème du rang)."]],
exo:{q:"Quelle est la matrice de la rotation d'angle 90° du plan ?",a:"(1 ; 0) va en (0 ; 1) et (0 ; 1) va en (−1 ; 0) : la matrice a pour colonnes (0 ; 1) et (−1 ; 0), soit [[0, −1], [1, 0]]."},
test:"Explique pourquoi une translation n'est pas une application linéaire.",
info:"Les cartes graphiques multiplient des matrices 4 × 4 des milliards de fois par seconde pour afficher la 3D.",
essai:"Choisis une transformation toute faite ou règle les quatre coefficients : regarde où vont le carré bleu et la lettre F.",
demo(b,M){
  const PS={id:[1,0,0,1],ro:[Math.cos(.6),-Math.sin(.6),Math.sin(.6),Math.cos(.6)],ci:[1,1,0,1],sy:[-1,0,0,1],pr:[1,0,0,0],ag:[1.5,0,0,1.5]};
  const r=M.row(b);[['id','Identité'],['ro','Rotation'],['ci','Cisaillement'],['sy','Symétrie'],['pr','Projection'],['ag','Agrandissement']].forEach(([k,l])=>M.btn(r,l,()=>{S.forEach((s,i)=>s.set(+PS[k][i].toFixed(2)))}));
  const F=[[0,0],[0,2],[1.2,2],[1.2,1.7],[0.35,1.7],[0.35,1.15],[1,1.15],[1,0.85],[0.35,0.85],[0.35,0]];
  const p=M.plot(b,{eq:[4,3],xs:1,ys:1,h:300},g=>{const m=S.map(s=>s.v),T=(x,y)=>LA.tr(m,x,y);let o='';for(let k=-4;k<=4;k++){const a=T(k,-4),c=T(k,4),d=T(-4,k),e=T(4,k);o+=g.line(a[0],a[1],c[0],c[1],'var(--line)',1)+g.line(d[0],d[1],e[0],e[1],'var(--line)',1)}
    const sq=[[0,0],[1,0],[1,1],[0,1]].map(q=>T(...q));o+=`<polygon points="${sq.map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="var(--B)" fill-opacity=".35" stroke="var(--B)" stroke-width="2"/>`;
    o+=`<polygon points="${F.map(q=>T(q[0]-1.6,q[1]-1)).map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="var(--R)" fill-opacity=".8"/>`;const e1=T(1,0),e2=T(0,1);return o+g.arrow(0,0,e1[0],e1[1],'var(--ink)')+g.arrow(0,0,e2[0],e2[1],'var(--Y)')});
  const S=['a (haut gauche)','b (haut droite)','c (bas gauche)','d (bas droite)'].map((l,i)=>M.slider(b,{label:l,min:-2,max:2,step:0.05,val:[1,0.5,0,1][i],fmt:v=>M.F(v,2)},up));
  const o=M.out(b);
  function up(){const[a,c,d,e]=S.map(s=>s.v);o.textContent=`Matrice [[${M.F(a,2)}, ${M.F(c,2)}], [${M.F(d,2)}, ${M.F(e,2)}]] · flèche noire = image de (1 ; 0), jaune = image de (0 ; 1)`;p.redraw()}
  up();
}});

addFiche({id:'li-det',
phrase:"Le déterminant d'une matrice, c'est le facteur par lequel elle multiplie les aires. S'il vaut 0, elle écrase le plan sur une droite.",
idee:"Leibniz et Seki Kōwa (vers 1680) le découvrent en cherchant quand un système a une solution unique ; Cramer (1750) en donne les formules. On comprend plus tard sa signification géométrique : c'est l'aire (ou le volume) signée de l'image du carré unité.",
essentiel:["En 2D : det [[a, b], [c, d]] = ad − bc, l'aire signée du parallélogramme image du carré unité.","det = 0 ⇔ la matrice écrase l'espace ⇔ pas d'inverse ⇔ le système n'a pas de solution unique.","det(AB) = det(A)·det(B) : les facteurs d'aire se multiplient."],
resultats:[["Inversibilité","A est inversible si et seulement si det(A) ≠ 0."],["Multiplicativité","det(AB) = det(A) det(B)."],["Changement de variables","Dans une intégrale double, dx dy devient |det J| du dv."]],
exo:{q:"Calcule le déterminant de [[3, 1], [2, 4]] et interprète-le.",a:"3 × 4 − 1 × 2 = 10 : la transformation multiplie toutes les aires par 10 et conserve l'orientation."},
test:"Explique pourquoi un déterminant négatif signifie que la transformation « retourne » le plan.",
info:"Le jacobien, un déterminant, intervient dans les flots normalisants en IA générative.",
essai:"Règle la matrice : l'aire du parallélogramme vaut |det|. Rends-le plat : le déterminant tombe à 0.",
demo(b,M){
  const p=M.plot(b,{eq:[3.4,2.6],xs:1,ys:1,h:280},g=>{const[a,c,d,e]=S.map(s=>s.v),det=a*e-c*d,pts=[[0,0],[a,d],[a+c,d+e],[c,e]];return `<polygon points="${pts.map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="${det>=0?'var(--B)':'var(--R)'}" fill-opacity=".4" stroke="${det>=0?'var(--B)':'var(--R)'}" stroke-width="2.5"/>`+`<polygon points="${[[0,0],[1,0],[1,1],[0,1]].map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="none" stroke="var(--ink)" stroke-dasharray="4 4"/>`+g.arrow(0,0,a,d,'var(--ink)')+g.arrow(0,0,c,e,'var(--Y)')});
  const S=['a','b','c','d'].map((l,i)=>M.slider(b,{label:l,min:-2,max:2,step:0.05,val:[1.5,0.5,0.3,1][i],fmt:v=>M.F(v,2)},up));
  const o=M.out(b);
  function up(){const[a,c,d,e]=S.map(s=>s.v),det=a*e-c*d;o.textContent=`det = ${M.F(a,2)} × ${M.F(e,2)} − ${M.F(c,2)} × ${M.F(d,2)} = ${M.F(det,3)}`+(Math.abs(det)<0.02?' : le plan est écrasé, pas d\'inverse.':det<0?' : aire × '+M.F(-det,2)+', et le plan est retourné.':' : aire × '+M.F(det,2)+'.');p.redraw()}
  up();
}});

addFiche({id:'li-diag',
phrase:"Une transformation a souvent des directions privilégiées, qu'elle se contente d'étirer. Ce sont ses vecteurs propres ; le facteur d'étirement est la valeur propre.",
idee:"Euler et Lagrange les rencontrent en étudiant les rotations des solides et les vibrations ; Cauchy (1829) montre qu'une matrice symétrique a toujours des axes propres perpendiculaires. Dans la base des vecteurs propres, la matrice devient diagonale : la transformation se résume à des étirements indépendants.",
essentiel:["Av = λv : v est un vecteur propre, λ sa valeur propre.","Les valeurs propres sont les racines de det(A − λI) = 0.","Diagonaliser, c'est passer dans la base des vecteurs propres ; alors Aⁿ se calcule tout seul, étirement par étirement."],
resultats:[["Polynôme caractéristique","λ est valeur propre si et seulement si det(A − λI) = 0."],["Théorème spectral","Une matrice symétrique réelle se diagonalise dans une base orthonormée."],["Puissances","Si A = PDP⁻¹, alors Aⁿ = PDⁿP⁻¹."]],
exo:{q:"Trouve les valeurs propres de [[2, 1], [1, 2]].",a:"det(A − λI) = (2 − λ)² − 1 = 0, donc λ = 1 ou λ = 3 ; vecteurs propres (1 ; −1) et (1 ; 1)."},
test:"Explique pourquoi calculer A¹⁰⁰ devient facile une fois la matrice diagonalisée.",
info:"PageRank de Google est un vecteur propre ; l'analyse en composantes principales aussi.",
essai:"Tourne le vecteur noir : son image (rouge) n'est alignée avec lui que dans deux directions, les directions propres (jaunes).",
demo(b,M){
  const p=M.plot(b,{eq:[4,3],xs:1,ys:1,h:300},g=>{const[a,c,d]=[S[0].v,S[1].v,S[2].v],m=[a,c,c,d],t=T.v*Math.PI/180,v=[Math.cos(t),Math.sin(t)],Av=LA.tr(m,...v);let o=g.param(s=>Math.cos(s),s=>Math.sin(s),0,7,100,'var(--line)',1.5)+g.param(s=>LA.tr(m,Math.cos(s),Math.sin(s))[0],s=>LA.tr(m,Math.cos(s),Math.sin(s))[1],0,7,160,'var(--mut)',1.5);
    const tr=a+d,de=a*d-c*c,dl=Math.sqrt(tr*tr/4-de);[tr/2+dl,tr/2-dl].forEach(l=>{const e=Math.abs(c)>1e-9?[c,l-a]:(Math.abs(l-a)<1e-9?[1,0]:[0,1]),n=Math.hypot(...e);o+=g.line(-5*e[0]/n,-5*e[1]/n,5*e[0]/n,5*e[1]/n,'var(--Y)',3,'opacity=".7"')});return o+g.arrow(0,0,v[0],v[1],'var(--ink)')+g.arrow(0,0,Av[0],Av[1],'var(--R)')});
  const S=[M.slider(b,{label:'a',min:-2,max:2.5,step:0.05,val:2,fmt:v=>M.F(v,2)},up),M.slider(b,{label:'b (symétrique)',min:-1.5,max:1.5,step:0.05,val:0.8,fmt:v=>M.F(v,2)},up),M.slider(b,{label:'d',min:-2,max:2.5,step:0.05,val:1,fmt:v=>M.F(v,2)},up)];
  const T=M.slider(b,{label:'Direction du vecteur noir',min:0,max:180,val:20,fmt:v=>v+'°'},up);const o=M.out(b);
  function up(){const[a,c,d]=S.map(s=>s.v),tr=a+d,de=a*d-c*c,dl=Math.sqrt(tr*tr/4-de),t=T.v*Math.PI/180,v=[Math.cos(t),Math.sin(t)],Av=LA.tr([a,c,c,d],...v),cr=v[0]*Av[1]-v[1]*Av[0];o.textContent=`Valeurs propres : ${M.F(tr/2+dl,3)} et ${M.F(tr/2-dl,3)}${Math.abs(cr)<0.03?' · le vecteur noir est propre !':''}`;p.redraw()}
  up();
}});

addFiche({id:'li-eucl',
phrase:"Le produit scalaire mesure à quel point deux vecteurs vont dans la même direction. S'il vaut zéro, ils sont perpendiculaires.",
idee:"Grassmann et Hamilton l'introduisent au XIXᵉ siècle ; il donne d'un coup longueurs et angles, dans n'importe quelle dimension : u · v = |u||v| cos θ. On en tire la projection orthogonale, la meilleure approximation d'un vecteur dans une direction, et la méthode des moindres carrés.",
essentiel:["u · v = u₁v₁ + u₂v₂ + … = |u|·|v|·cos θ.","u · v = 0 ⇔ u et v sont orthogonaux ; |u|² = u · u.","La projection de v sur u vaut (u · v / u · u) u : c'est la meilleure approximation de v le long de u."],
resultats:[["Cauchy-Schwarz","|u · v| ≤ |u|·|v|, avec égalité si et seulement si u et v sont alignés."],["Pythagore généralisé","Si u · v = 0, |u + v|² = |u|² + |v|²."],["Gram-Schmidt","Toute base se transforme en base orthonormée."]],
exo:{q:"Calcule l'angle entre u = (1 ; 0) et v = (1 ; 1).",a:"u · v = 1, |u| = 1, |v| = √2, donc cos θ = 1/√2 et θ = 45°."},
test:"Explique pourquoi la projection orthogonale est le point de la droite le plus proche de v.",
info:"La similarité cosinus compare des documents ou des embeddings en IA : c'est un produit scalaire normalisé.",
essai:"Tourne les deux vecteurs : le produit scalaire s'annule quand ils sont perpendiculaires, et la projection (jaune) suit.",
demo(b,M){
  const p=M.plot(b,{eq:[3,2.4],xs:1,ys:1,h:280},g=>{const a=A.v*Math.PI/180,c=C.v*Math.PI/180,u=[2*Math.cos(a),2*Math.sin(a)],v=[1.6*Math.cos(c),1.6*Math.sin(c)],k=(u[0]*v[0]+u[1]*v[1])/4,pr=[k*u[0],k*u[1]];return g.line(-3*u[0],-3*u[1],3*u[0],3*u[1],'var(--line)',1.5)+g.line(v[0],v[1],pr[0],pr[1],'var(--mut)',1.5,'stroke-dasharray="4 4"')+g.arrow(0,0,pr[0],pr[1],'var(--Y)')+g.arrow(0,0,u[0],u[1],'var(--B)')+g.arrow(0,0,v[0],v[1],'var(--R)')});
  const A=M.slider(b,{label:'Direction de u (bleu)',min:0,max:180,val:10,fmt:v=>v+'°'},up),C=M.slider(b,{label:'Direction de v (rouge)',min:0,max:180,val:70,fmt:v=>v+'°'},up);
  const[k1,k2]=M.kf(b,['u · v','Angle']);
  function up(){const a=A.v*Math.PI/180,c=C.v*Math.PI/180,d=3.2*Math.cos(c-a);k1.textContent=M.F(d,3);k2.textContent=Math.abs(C.v-A.v)+'°'+(Math.abs(d)<0.05?' : perpendiculaires':'');p.redraw()}
  up();
}});

addFiche({id:'li-svd',
phrase:"La décomposition en valeurs singulières découpe un tableau de nombres en couches, de la plus importante à la plus négligeable. Garder les premières couches suffit souvent.",
idee:"Beltrami et Jordan (1873-1874) montrent que toute matrice s'écrit A = UΣVᵀ : une rotation, des étirements, une rotation. Eckart et Young (1936) prouvent que garder les k plus grandes valeurs singulières donne la meilleure approximation possible de rang k. Golub et Kahan (1965) la rendent calculable par ordinateur.",
essentiel:["A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ + … : une somme de couches de rang 1, classées par importance σᵢ.","Garder les k premières couches donne la meilleure approximation de rang k (Eckart-Young).","Souvent, quelques valeurs singulières concentrent presque toute l'énergie : c'est la loi de Pareto des données."],
resultats:[["Existence","Toute matrice réelle s'écrit UΣVᵀ, avec U et V orthogonales."],["Eckart-Young","La troncature au rang k minimise l'erreur parmi toutes les matrices de rang k."],["Lien spectral","Les σᵢ² sont les valeurs propres de AᵀA."]],
exo:{q:"Une image 1000 × 1000 est approchée au rang 20. Combien de nombres faut-il stocker ?",a:"20 × (1000 + 1000 + 1) = 40 020 nombres au lieu d'un million, soit 4 % de la taille."},
test:"Explique pourquoi l'image reste reconnaissable avec seulement quelques couches.",
info:"Systèmes de recommandation (le prix Netflix), compression, réduction de bruit, analyse sémantique latente.",
essai:"Augmente le rang k : l'image se reconstruit couche par couche, et quelques couches suffisent à la reconnaître.",
demo(b,M){
  const n=32,A=[];for(let i=0;i<n;i++){A.push([]);for(let j=0;j<n;j++){const x=(j-15.5)/14,y=(i-15.5)/14,r=Math.hypot(x,y);let v=r<1&&r>0.82?1:0;if(Math.hypot(x+.35,y+.3)<.14||Math.hypot(x-.35,y+.3)<.14)v=1;if(r>.38&&r<.56&&y>.12)v=1;if(Math.abs(x)<.06&&y>-.05&&y<.2)v=.7;A[i].push(v)}}
  const B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let s=0;for(let k=0;k<n;k++)s+=A[k][i]*A[k][j];return s})),V=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
  for(let sw=0;sw<12;sw++)for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(Math.abs(B[p][q])<1e-10)continue;const th=(B[q][q]-B[p][p])/(2*B[p][q]),t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),s=t*c;for(let k=0;k<n;k++){const bp=B[k][p],bq=B[k][q];B[k][p]=c*bp-s*bq;B[k][q]=s*bp+c*bq}for(let k=0;k<n;k++){const bp=B[p][k],bq=B[q][k];B[p][k]=c*bp-s*bq;B[q][k]=s*bp+c*bq}for(let k=0;k<n;k++){const vp=V[k][p],vq=V[k][q];V[k][p]=c*vp-s*vq;V[k][q]=s*vp+c*vq}}
  const ord=[...Array(n).keys()].sort((x,y)=>B[y][y]-B[x][x]),sg=ord.map(k=>Math.sqrt(Math.max(0,B[k][k]))),tot=sg.reduce((s,x)=>s+x*x,0);
  const row=M.html(b);row.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:12px';const c1=M.canvas(row,128,128),c2=M.canvas(row,128,128);
  const paint=(ctx,F)=>{const im=ctx.createImageData(128,128);for(let i=0;i<128;i++)for(let j=0;j<128;j++){const v=Math.max(0,Math.min(1,F[i>>2][j>>2])),o=(i*128+j)*4,c=255-Math.round(v*230);im.data[o]=c;im.data[o+1]=c;im.data[o+2]=c+Math.round(v*40);im.data[o+3]=255}ctx.putImageData(im,0,0)};paint(c1,A);
  const K=M.slider(b,{label:'Rang k (nombre de couches)',min:1,max:32,val:3},up);const[k1,k2]=M.kf(b,['Énergie conservée','Nombres stockés']);M.note(b,'À gauche l\'original 32 × 32, à droite l\'approximation de rang k.');
  function up(){const k=K.v,R=Array.from({length:n},()=>new Array(n).fill(0));for(let t=0;t<k;t++){const vi=ord[t],s=sg[t];if(s<1e-9)continue;const v=V.map(r=>r[vi]),u=A.map(r=>r.reduce((a,x,j)=>a+x*v[j],0)/s);for(let i=0;i<n;i++)for(let j=0;j<n;j++)R[i][j]+=s*u[i]*v[j]/1}paint(c2,R);let e=0;for(let t=0;t<k;t++)e+=sg[t]**2;k1.textContent=M.F(100*e/tot,1)+' %';k2.textContent=`${k*(2*n+1)} au lieu de ${n*n}`}
  up();
}});

addFiche({id:'li-tens',
phrase:"Un tenseur, c'est un tableau de nombres à plusieurs entrées : un nombre (0 entrée), une liste (1), un tableau (2), un cube de nombres (3), et ainsi de suite.",
idee:"Ricci et Levi-Civita (1900) développent le calcul tensoriel pour décrire des grandeurs qui dépendent de plusieurs directions, comme les contraintes dans un matériau ; Einstein l'utilise pour la relativité générale. En informatique, le mot désigne aujourd'hui tout tableau multidimensionnel, comme une image couleur hauteur × largeur × 3.",
essentiel:["Ordre d'un tenseur = nombre d'indices : scalaire, vecteur, matrice, puis au-delà.","Une image couleur est un tenseur hauteur × largeur × 3 (rouge, vert, bleu).","Contracter, c'est sommer sur un indice : passer en niveaux de gris, c'est contracter l'indice couleur avec des poids."],
resultats:[["Produit tensoriel","dim(U ⊗ V) = dim U × dim V."],["Contraction","Sommer sur un indice partagé généralise le produit matriciel (notation d'Einstein)."],["Changement de base","Les composantes d'un tenseur se transforment selon une règle fixée par son type."]],
exo:{q:"Un lot de 32 images couleur de 64 × 64 pixels : quelle est la forme du tenseur, et combien de nombres contient-il ?",a:"32 × 64 × 64 × 3, soit 393 216 nombres."},
test:"Explique pourquoi une matrice est un tenseur d'ordre 2.",
info:"PyTorch et TensorFlow manipulent des tenseurs : chaque couche d'un réseau de neurones est une contraction de tenseurs.",
essai:"L'image est un tenseur 12 × 12 × 3. Règle le poids de chaque canal de couleur, ou contracte l'indice couleur pour passer en niveaux de gris.",
demo(b,M){
  const n=12,T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{const r=Math.hypot(i-4,j-4)<3.2?1:0,g=j>6&&i>5?.9:.15,bb=(i+j)/22;return[r,g,bb]}));
  let gray=false;M.seg(b,[['c','Couleur'],['g','Niveaux de gris (contraction)']],'c',v=>{gray=v==='g';up()});
  const ctx=M.canvas(b,240,240);const W=['Rouge','Vert','Bleu'].map((l,i)=>M.slider(b,{label:'Poids du canal '+l.toLowerCase(),min:0,max:1,step:0.05,val:1,fmt:v=>M.F(v,2)},up));
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const w=W.map(s=>s.v);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let[r,g,bb]=T[i][j].map((v,k)=>v*w[k]);if(gray){const y=0.299*r+0.587*g+0.114*bb;r=g=bb=y}ctx.fillStyle=`rgb(${Math.round(r*255)},${Math.round(g*255)},${Math.round(bb*255)})`;ctx.fillRect(j*20,i*20,20,20)}o.textContent=gray?'Contraction sur l\'indice couleur : 12 × 12 × 3 → 12 × 12 (gris = 0,30 R + 0,59 V + 0,11 B).':`Tenseur de forme 12 × 12 × 3 = ${12*12*3} nombres.`}
  up();
}});

addFiche({id:'aa-groupe',
phrase:"Un groupe, c'est un ensemble de mouvements qu'on peut enchaîner et défaire. Les symétries d'un triangle en sont l'exemple parfait.",
idee:"Galois (1832) étudie les permutations des racines d'une équation qui préservent ses relations : leur structure dit si l'équation est résoluble par radicaux. Cayley (1854) puis les mathématiciens de la fin du XIXᵉ dégagent la définition abstraite : une opération associative, un élément neutre, et un inverse pour chaque élément.",
essentiel:["Un groupe : une opération associative, un neutre e, et un inverse pour chaque élément.","L'ordre des opérations peut compter : tourner puis retourner n'est pas retourner puis tourner.","Les groupes mesurent la symétrie : un objet très symétrique a un grand groupe de symétries."],
resultats:[["Lagrange","L'ordre d'un sous-groupe divise l'ordre du groupe."],["Cayley","Tout groupe fini est un groupe de permutations."],["Ordre d'un élément","Dans un groupe fini, tout élément g vérifie g<sup>|G|</sup> = e."]],
exo:{q:"Combien de symétries a un carré ? Le groupe est-il commutatif ?",a:"8 : 4 rotations (0°, 90°, 180°, 270°) et 4 réflexions. Il n'est pas commutatif : tourner de 90° puis retourner ne donne pas le même résultat que retourner puis tourner."},
test:"Explique pourquoi faire deux fois la même réflexion revient à ne rien faire.",
info:"Le Rubik's cube est un groupe d'environ 4,3 × 10¹⁹ éléments ; les algorithmes de résolution l'exploitent.",
essai:"Applique des rotations et des retournements au triangle : il n'existe que 6 positions. Compare « rotation puis retournement » et « retournement puis rotation ».",
demo(b,M){
  let st=[1,2,3],hist=[];const rot=s=>[s[2],s[0],s[1]],flip=s=>[s[0],s[2],s[1]];
  const NM=(()=>{const m={},seq={e:[],r:['r'],'r²':['r','r'],s:['s'],'s∘r':['r','s'],'s∘r²':['r','r','s']};for(const[k,ops]of Object.entries(seq)){let x=[1,2,3];ops.forEach(o=>{x=o==='r'?rot(x):flip(x)});m[x.join('')]=k}return m})();
  const r=M.row(b);M.btn(r,'Tourner de 120°',()=>{st=rot(st);hist.push('r');up()});M.btn(r,'Retourner',()=>{st=flip(st);hist.push('s');up()});M.btn(r,'Recommencer',()=>{st=[1,2,3];hist=[];up()});
  const COL={1:'var(--B)',2:'var(--R)',3:'var(--Y)'};
  const sc=M.fixed(b,300,260,()=>{const P=[[150,30],[255,215],[45,215]];return `<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="var(--pan)" stroke="var(--ink)" stroke-width="3"/><line x1="150" y1="20" x2="150" y2="240" stroke="var(--mut)" stroke-dasharray="5 5"/>`+P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="20" fill="${COL[st[i]]}"/><text x="${p[0]}" y="${p[1]+6}" text-anchor="middle" font-size="17" font-weight="700" fill="${st[i]===3?'#111318':'#fff'}">${st[i]}</text>`).join('')});
  const o=M.out(b);o.style.fontSize='18px';M.note(b,'r = tourner de 120°, s = retourner selon l\'axe vertical, e = ne rien faire. r puis s donne s∘r ; s puis r donne r∘s = s∘r², une autre position.');
  function up(){o.textContent=`Position atteinte : ${NM[st.join('')]} · coups joués : ${hist.length?hist.join(' puis '):'aucun'}`;sc.redraw()}
  up();
}});

addFiche({id:'aa-action',
phrase:"Un groupe agit sur un ensemble quand chacun de ses mouvements déplace les éléments. Compter les objets « à symétrie près », c'est compter les orbites.",
idee:"Cauchy et Frobenius (fin XIXᵉ) établissent la formule qu'on attribue aujourd'hui à Burnside : le nombre d'orbites est la moyenne, sur tous les éléments du groupe, du nombre de points qu'ils laissent fixes. Pólya (1937) en fait un outil de comptage puissant, en chimie notamment.",
essentiel:["L'orbite d'un objet : tous les objets qu'on obtient en lui appliquant les mouvements du groupe.","Lemme de Burnside : nombre d'orbites = moyenne du nombre de points fixes.","Pour des colliers de n perles tournantes et k couleurs : (1/n) Σ φ(d) k<sup>n/d</sup>, sur les diviseurs d de n."],
resultats:[["Orbite-stabilisateur","|orbite de x| × |stabilisateur de x| = |G|."],["Lemme de Burnside","Nombre d'orbites = (1/|G|) Σ |Fix(g)|."],["Théorème de Pólya","Il généralise Burnside en comptant les colorations par type."]],
exo:{q:"Combien de colliers différents (à rotation près) avec 4 perles et 2 couleurs ?",a:"(1/4)(2⁴ + 2 + 2² + 2) = (16 + 2 + 4 + 2)/4 = 6."},
test:"Explique pourquoi on ne peut pas simplement diviser kⁿ par n.",
info:"Énumérer des molécules, des graphes ou des configurations sans doublons : c'est du dénombrement d'orbites.",
essai:"Choisis le nombre de perles et de couleurs : compare le nombre brut de coloriages et le nombre de colliers vraiment différents.",
demo(b,M){
  const N=M.slider(b,{label:'Perles',min:3,max:10,val:6},up),K=M.slider(b,{label:'Couleurs',min:2,max:4,val:2},up);let seed=3;const r=M.row(b);M.btn(r,'Autre collier',()=>{seed++;up()});
  const CL=['var(--B)','var(--R)','var(--Y)','var(--ink)'];const phi=n=>{let c=0;for(let i=1;i<=n;i++){let a=i,b2=n;while(b2)[a,b2]=[b2,a%b2];if(a===1)c++}return c};
  const sc=M.fixed(b,460,140,()=>{const n=N.v,R=M.rng(seed*131),col=Array.from({length:n},()=>Math.floor(R()*K.v));let s='';for(let t=0;t<Math.min(n,6);t++){const cx=40+t*76,cy=70;for(let i=0;i<n;i++){const a=2*Math.PI*i/n,c=col[(i+t)%n];s+=`<circle cx="${cx+26*Math.sin(a)}" cy="${cy-26*Math.cos(a)}" r="7" fill="${CL[c]}" stroke="var(--ink)" stroke-width="1"/>`}s+=`<circle cx="${cx}" cy="${cy}" r="26" fill="none" stroke="var(--line)"/>`}return s+`<text x="230" y="130" text-anchor="middle" font-size="13" fill="var(--mut)">les rotations d'un même collier : une seule orbite</text>`});
  const[k1,k2]=M.kf(b,['Coloriages bruts','Colliers différents']);
  function up(){const n=N.v,k=K.v;let s=0;for(let d=1;d<=n;d++)if(n%d===0)s+=phi(d)*k**(n/d);k1.textContent=M.F(k**n,0);k2.textContent=M.F(s/n,0);sc.redraw()}
  up();
}});

addFiche({id:'aa-anneau',
phrase:"Un anneau, c'est un monde où l'on peut additionner et multiplier, comme avec les entiers, mais où il peut se passer des choses étranges : 2 × 3 = 0 modulo 6.",
idee:"Dedekind (1871) et Hilbert étudient des ensembles de nombres où l'arithmétique change ; Emmy Noether (années 1920) dégage la notion abstraite d'anneau et d'idéal, base de l'algèbre moderne. Dans ℤ/nℤ, certains éléments ont un inverse, d'autres sont des diviseurs de zéro.",
essentiel:["Un anneau : addition (un groupe commutatif) et multiplication associative, distributive.","Unités : éléments inversibles. Diviseurs de zéro : a ≠ 0 et b ≠ 0 avec ab = 0.","Dans ℤ/nℤ, a est inversible si PGCD(a, n) = 1 ; si n est premier, tout élément non nul l'est."],
resultats:[["Unités de ℤ/nℤ","Il y en a φ(n), l'indicatrice d'Euler."],["Corps","ℤ/nℤ est un corps si et seulement si n est premier."],["Idéaux de ℤ","Ce sont les nℤ : tout idéal est engendré par un seul élément (anneau principal)."]],
exo:{q:"Dans ℤ/8ℤ, quels éléments sont inversibles ?",a:"Ceux premiers avec 8 : 1, 3, 5, 7. Chacun est d'ailleurs son propre inverse (3 × 3 = 9 ≡ 1)."},
test:"Explique pourquoi un diviseur de zéro ne peut pas avoir d'inverse.",
info:"Les entiers d'un processeur 32 bits forment l'anneau ℤ/2³²ℤ : c'est pour ça qu'ils « débordent ».",
essai:"Change n : la table de multiplication modulo n montre en rouge les produits nuls et en bleu les produits égaux à 1. Essaie un nombre premier.",
demo(b,M){
  const N=M.slider(b,{label:'n',min:2,max:14,val:6},up);const w=M.html(b,'scroll'),o=M.out(b);o.style.fontSize='18px';
  const g=(x,y)=>y?g(y,x%y):x;
  function up(){const n=N.v;w.innerHTML='<table class="mt" style="font-size:13px"><thead><tr><th>×</th>'+Array.from({length:n},(_,j)=>`<th>${j}</th>`).join('')+'</tr></thead><tbody>'+Array.from({length:n},(_,i)=>`<tr><th>${i}</th>`+Array.from({length:n},(_,j)=>{const v=i*j%n;return `<td class="${v===0&&i&&j?'r':v===1?'b':''}">${v}</td>`}).join('')+'</tr>').join('')+'</tbody></table>';
    const U=Array.from({length:n},(_,a)=>a).filter(a=>a&&g(a,n)===1),Z=Array.from({length:n},(_,a)=>a).filter(a=>a&&g(a,n)!==1);o.textContent=`Inversibles : ${U.join(', ')||'aucun'} · diviseurs de zéro : ${Z.join(', ')||'aucun'}${Z.length?'':' : c\'est un corps'}`}
  up();
}});

addFiche({id:'aa-corps',
phrase:"Un corps, c'est un monde de nombres où l'on peut toujours diviser par autre chose que zéro. Il en existe même avec un nombre fini d'éléments.",
idee:"Galois (1830) invente les corps finis en étudiant les équations modulo un nombre premier ; Moore (1893) montre qu'il en existe exactement un pour chaque taille pⁿ, et aucun autre. Dans un corps, l'équation ax = b a toujours une unique solution si a ≠ 0, ce qui en fait le terrain idéal de l'algèbre linéaire et des codes.",
essentiel:["Corps : anneau où tout élément non nul a un inverse.","ℤ/pℤ est un corps quand p est premier ; il existe un corps fini à q éléments si et seulement si q est une puissance d'un premier.","Dans un corps, ax = b (a ≠ 0) a exactement une solution : x = a⁻¹b."],
resultats:[["Classification","Pour chaque q = pⁿ, il existe un unique corps à q éléments, noté 𝔽<sub>q</sub>."],["Groupe multiplicatif","Les éléments non nuls d'un corps fini forment un groupe cyclique."],["Polynômes","Sur un corps, un polynôme de degré n a au plus n racines."]],
exo:{q:"Résous 3x = 4 dans ℤ/7ℤ.",a:"L'inverse de 3 modulo 7 est 5 (3 × 5 = 15 ≡ 1), donc x = 5 × 4 = 20 ≡ 6. Vérification : 3 × 6 = 18 ≡ 4."},
test:"Explique pourquoi ℤ/6ℤ n'est pas un corps.",
info:"Le chiffrement AES calcule dans 𝔽₂₅₆ ; les QR codes se réparent grâce aux corps finis.",
essai:"Résous ax = b modulo n : quand n est premier, il y a toujours une seule solution (si a ≠ 0) ; sinon, zéro ou plusieurs.",
demo(b,M){
  const N=M.slider(b,{label:'n',min:2,max:15,val:7},up),A=M.slider(b,{label:'a',min:1,max:14,val:3},up),B=M.slider(b,{label:'b',min:0,max:14,val:4},up);const g=M.html(b,'cg'),o=M.out(b);o.style.fontSize='18px';
  const isP=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1};
  function up(){const n=N.v,a=A.v%n,c=B.v%n,S=[];g.style.gridTemplateColumns=`repeat(${Math.min(n,15)},minmax(0,1fr))`;g.innerHTML=Array.from({length:n},(_,x)=>{const ok=a*x%n===c;if(ok)S.push(x);return `<span class="${ok?'y':''}">${x}<br><small>${a}×${x}=${a*x%n}</small></span>`}).join('');
    o.textContent=`${a}x ≡ ${c} (mod ${n}) : ${S.length?S.length+' solution'+(S.length>1?'s':'')+' : '+S.join(', '):'aucune solution'}. ${isP(n)?n+' est premier : ℤ/'+n+'ℤ est un corps.':n+' n\'est pas premier : ce n\'est pas un corps.'}`}
  up();
}});

addFiche({id:'aa-galois',
phrase:"La théorie de Galois regarde comment on peut mélanger les racines d'une équation sans que personne ne s'en aperçoive. Ce mélange dit si l'équation a une formule de résolution.",
idee:"Évariste Galois (1830-1832, mort à 20 ans) associe à chaque équation le groupe des permutations de ses racines qui respectent toutes leurs relations. Une équation est résoluble par radicaux si et seulement si ce groupe est « résoluble » ; pour le degré 5 en général, il ne l'est pas. La même théorie règle des problèmes grecs vieux de 2 000 ans.",
essentiel:["Les coefficients d'un polynôme sont des fonctions symétriques des racines : ils ne changent pas si on les permute.","Le groupe de Galois contient les permutations des racines qui respectent toutes les relations algébriques entre elles.","Résoluble par radicaux ⇔ groupe de Galois résoluble ; le groupe S₅ ne l'est pas."],
resultats:[["Correspondance de Galois","Sous-corps intermédiaires et sous-groupes du groupe de Galois se correspondent un à un."],["Abel-Ruffini","Pas de formule par radicaux pour l'équation générale de degré ≥ 5."],["Constructibilité","Doubler le cube et trisecter un angle quelconque à la règle et au compas sont impossibles."]],
exo:{q:"Pourquoi permuter les racines de x² − 5x + 6 = 0 ne change-t-il pas les coefficients ?",a:"Les racines 2 et 3 ont pour somme 5 et pour produit 6. Échanger 2 et 3 ne change ni la somme ni le produit, donc ni les coefficients."},
test:"Explique pourquoi les coefficients « ne voient pas » l'ordre des racines.",
info:"Le calcul formel (Mathematica, SageMath) calcule des groupes de Galois pour savoir si une équation se résout exactement.",
essai:"Choisis trois racines, puis permute-les : les coefficients et le discriminant restent identiques, alors que la quantité r₁ − r₂ change.",
demo(b,M){
  let R=[-1.5,0.5,2];const S=R.map((v,i)=>M.slider(b,{label:'Racine '+(i+1),min:-3,max:3,step:0.1,val:v,fmt:x=>M.F(x,1)},()=>{R=S.map(s=>s.v);up()}));
  const r=M.row(b);M.btn(r,'Permuter circulairement',()=>{const nr=[R[2],R[0],R[1]];nr.forEach((v,i)=>S[i].set(v))});M.btn(r,'Échanger r₁ et r₂',()=>{const nr=[R[1],R[0],R[2]];nr.forEach((v,i)=>S[i].set(v))});
  const w=M.html(b);
  function up(){const[a,c,d]=R,e1=a+c+d,e2=a*c+a*d+c*d,e3=a*c*d,D=((a-c)*(a-d)*(c-d))**2;w.innerHTML=`<table class="mt"><tbody><tr><th>Coefficients</th><td class="y">x³ − (${M.F(e1,2)})x² + (${M.F(e2,2)})x − (${M.F(e3,2)})</td></tr><tr><th>Discriminant</th><td class="y">${M.F(D,3)}</td></tr><tr><th>r₁ − r₂</th><td class="r">${M.F(a-c,2)}</td></tr></tbody></table><p class="note">Jaune : invariant par permutation. Rouge : change. Galois étudie ce qui reste invariant.</p>`}
  up();
}});

addFiche({id:'aa-rep',
phrase:"Représenter un groupe, c'est remplacer chacun de ses éléments par une matrice, de façon que composer les éléments revienne à multiplier les matrices.",
idee:"Frobenius (1896) invente la théorie des représentations pour comprendre les groupes finis par l'algèbre linéaire, où l'on sait calculer. Weyl et Wigner (années 1920-1930) l'appliquent à la mécanique quantique : les particules se classent selon les représentations des groupes de symétrie.",
essentiel:["Une représentation associe à chaque élément g une matrice ρ(g), avec ρ(gh) = ρ(g)ρ(h).","Le groupe des rotations d'un polygone à n côtés se représente par des matrices de rotation d'angle 2πk/n.","Toute représentation d'un groupe fini se décompose en briques irréductibles (Maschke)."],
resultats:[["Maschke","Toute représentation complexe d'un groupe fini est somme de représentations irréductibles."],["Nombre d'irréductibles","Il est égal au nombre de classes de conjugaison du groupe."],["Orthogonalité des caractères","Les traces des représentations irréductibles forment une famille orthonormée."]],
exo:{q:"Dans le groupe des rotations du carré, quelle matrice représente la rotation de 180° ?",a:"[[−1, 0], [0, −1]] : cos 180° = −1 et sin 180° = 0."},
test:"Explique pourquoi multiplier les matrices des rotations de k et de l crans donne celle de k + l crans.",
info:"Les réseaux de neurones équivariants (pour les molécules, les images tournées) utilisent les représentations de groupes.",
essai:"Choisis le polygone et le nombre de crans : la matrice de rotation représente l'élément, et deux rotations se composent en multipliant leurs matrices.",
demo(b,M){
  const N=M.slider(b,{label:'Nombre de côtés n',min:3,max:10,val:5},up),K=M.slider(b,{label:'Élément gᵏ (k crans)',min:0,max:9,val:2},up);
  const p=M.plot(b,{eq:[1.6,1.3],xs:1,ys:1,h:260},g=>{const n=N.v,k=K.v%n,t=2*Math.PI*k/n;const poly=s=>Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n+s;return g.X(Math.cos(a))+','+g.Y(Math.sin(a))}).join(' ');return `<polygon points="${poly(0)}" fill="none" stroke="var(--line)" stroke-width="2"/><polygon points="${poly(t)}" fill="var(--B)" fill-opacity=".25" stroke="var(--B)" stroke-width="2.5"/>`+g.dot(Math.cos(t),Math.sin(t),'var(--R)',7)+g.dot(1,0,'var(--ink)',5)});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const n=N.v,k=K.v%n,t=2*Math.PI*k/n;o.textContent=`ρ(g${M.sup(k)}) = [[${M.F(Math.cos(t),3)}, ${M.F(-Math.sin(t),3)}], [${M.F(Math.sin(t),3)}, ${M.F(Math.cos(t),3)}]] · rotation de ${M.F(360*k/n,1)}°`;p.redraw()}
  up();
}});

addFiche({id:'aa-lie',
phrase:"Un groupe de Lie, c'est un groupe de symétries continues, comme toutes les rotations possibles. On le comprend à partir de mouvements infiniment petits.",
idee:"Sophus Lie (années 1870) veut faire pour les équations différentielles ce que Galois a fait pour les équations algébriques. Il découvre qu'un groupe continu est déterminé, près de l'identité, par ses générateurs infinitésimaux (son algèbre de Lie) : une rotation finie s'obtient en enchaînant une infinité de rotations minuscules, c'est l'exponentielle.",
essentiel:["Un groupe de Lie est à la fois un groupe et un espace lisse : on peut y faire du calcul différentiel.","Près de l'identité, il est décrit par son algèbre de Lie : les « vitesses » des mouvements.","Exponentielle : exp(tJ) = lim (I + tJ/N)ᴺ ; pour J la rotation infinitésimale, on obtient la rotation d'angle t."],
resultats:[["Exponentielle","exp(tJ) = [[cos t, −sin t], [sin t, cos t]] pour J = [[0, −1], [1, 0]]."],["Crochet de Lie","[X, Y] = XY − YX mesure le défaut de commutation."],["Noether","À chaque symétrie continue d'un système physique correspond une quantité conservée."]],
exo:{q:"Quelle quantité est conservée quand les lois de la physique ne changent pas par rotation ?",a:"Le moment cinétique (théorème de Noether). L'invariance par translation dans le temps donne l'énergie."},
test:"Explique pourquoi enchaîner N rotations de t/N degrés revient à une rotation de t.",
info:"Robotique, animation 3D (quaternions) et physique des particules (groupe SU(3)) reposent sur les groupes de Lie.",
essai:"Enchaîne N petits pas « avancer perpendiculairement » : quand N grandit, la ligne brisée épouse le cercle, et (I + tJ/N)ᴺ tend vers la vraie rotation.",
demo(b,M){
  const p=M.plot(b,{eq:[1.7,1.4],xs:1,ys:1,h:270},g=>{const t=T.v,N=Nn.v;let x=1,y=0,pts=[[1,0]];for(let i=0;i<N;i++){const nx=x-t/N*y,ny=y+t/N*x;x=nx;y=ny;pts.push([x,y])}return g.param(Math.cos,Math.sin,0,t,120,'var(--B)',3)+`<polyline points="${pts.map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="none" stroke="var(--R)" stroke-width="2"/>`+g.dot(x,y,'var(--R)',6)+g.dot(Math.cos(t),Math.sin(t),'var(--B)',6)});
  const T=M.slider(b,{label:'Angle t',min:0.2,max:6.2,step:0.05,val:2,fmt:v=>M.F(v,2)+' rad'},up),Nn=M.slider(b,{label:'Nombre de petits pas N',min:1,max:60,val:4},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){const t=T.v,N=Nn.v;let x=1,y=0;for(let i=0;i<N;i++){const nx=x-t/N*y,ny=y+t/N*x;x=nx;y=ny}o.textContent=`(I + tJ/N)ᴺ envoie (1 ; 0) en (${M.F(x,3)} ; ${M.F(y,3)}) ; la rotation exacte donne (${M.F(Math.cos(t),3)} ; ${M.F(Math.sin(t),3)}).`;p.redraw()}
  up();
}});
