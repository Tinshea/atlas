/* Appliquées : analyse numérique et optimisation */

const AP={
  cl:(v,a,b)=>Math.max(a,Math.min(b,v)),
  dig:e=>!isFinite(e)?0:e===0?16:AP.cl(Math.floor(-Math.log10(Math.abs(e))),0,16),
  pl:(g,P,col,w=2.5,ex='')=>`<polyline points="${P.map(([x,y])=>g.X(x).toFixed(1)+','+g.Y(y).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" ${ex}/>`
};

addFiche({id:'nu-approx',
phrase:"Un ordinateur stocke les réels avec un nombre fini de chiffres. Chaque calcul arrondit un peu, et certaines formules amplifient ces erreurs au point de donner n'importe quoi.",
idee:"Les premiers ordinateurs calculent chacun à leur façon ; Kahan pilote la norme IEEE 754 (1985), qui fixe le format des nombres à virgule flottante : un signe, un exposant et 52 bits de mantisse en double précision, soit environ 16 chiffres significatifs. Les erreurs d'arrondi sont minuscules, mais soustraire deux nombres très proches efface les chiffres exacts : c'est la cancellation. On apprend alors à réécrire les formules pour qu'elles restent stables.",
essentiel:["Double précision : environ 16 chiffres significatifs ; un arrondi fait une erreur relative d'au plus ε ≈ 1,1 × 10⁻¹⁶.","0,1 n'a pas d'écriture binaire finie : 0,1 + 0,2 donne 0,30000000000000004.","Soustraire deux nombres presque égaux fait perdre des chiffres : on réécrit la formule (par exemple 1 − cos x = 2 sin²(x/2))."],
resultats:[["Modèle d'arrondi","fl(a ∘ b) = (a ∘ b)(1 + δ) avec |δ| ≤ ε, pour chaque opération."],["Conditionnement","Erreur relative sur le résultat ≈ conditionnement × erreur relative sur les données."],["Sommation de Kahan","Une petite correction à chaque addition rend la somme de n nombres presque aussi précise qu'une seule opération."]],
exo:{q:"Pourquoi ne faut-il pas tester x == 0,3 après x = 0,1 + 0,2 ?",a:"Parce que 0,1 et 0,2 sont arrondis en binaire : la somme vaut 0,30000000000000004. On teste plutôt |x − 0,3| < une tolérance."},
test:"Explique pourquoi (1 − cos x)/x² donne 0 pour x très petit, alors que la vraie valeur est 1/2.",
info:"Comparaisons de flottants, astuce log-sum-exp pour les probabilités, formats réduits (float16, bfloat16) pour les réseaux de neurones.",
essai:"Fais diminuer x : la formule naïve (1 − cos x)/x² perd ses chiffres exacts quand cos x devient trop proche de 1, alors que la formule réécrite reste juste.",
demo(b,M){
  const sci=v=>{const e=Math.floor(v+1e-9);return `${M.F(10**(v-e),2)} × 10${M.sup(e)}`};
  const X=M.slider(b,{label:'x',min:-9,max:-1,step:0.1,val:-4,fmt:sci},up);
  const nv=x=>(1-Math.cos(x))/(x*x),st=x=>2*Math.sin(x/2)**2/(x*x),dg=lx=>{const x=10**lx,a=nv(x),e=st(x);return a===e?16:AP.cl(-Math.log10(Math.abs(a-e)/e),0,16)};
  const pl=M.plot(b,{x:[-9,-1],y:[0,17],xs:1,ys:4,h:220,xf:v=>'10'+M.sup(v)},g=>g.hline(16,'var(--B)',2.5,'')+g.path(dg,-9,-1,400,'var(--R)',2.5)+g.vline(X.v,'var(--ink)',2,''));
  M.note(b,'Chiffres exacts selon x. Rouge : formule naïve. Bleu : formule réécrite (toujours environ 16).');
  const[k1,k2,k3]=M.kf(b,['(1 − cos x)/x²','2 sin²(x/2)/x²','Chiffres exacts (naïve)']);
  M.note(b,`0,1 en mémoire : ${(0.1).toPrecision(30)}<br>0,1 + 0,2 = ${0.1+0.2}`,'mono');
  function up(){const x=10**X.v;k1.textContent=String(nv(x));k2.textContent=String(st(x));k3.textContent=M.F(dg(X.v),1);pl.redraw()}
  up();
}});

addFiche({id:'nu-newton',
phrase:"Pour résoudre f(x) = 0, la méthode de Newton remplace la courbe par sa tangente et prend l'endroit où celle-ci coupe l'axe. Près de la solution, le nombre de chiffres justes double à chaque étape.",
idee:"La dichotomie coupe un intervalle en deux à chaque étape : lente mais sûre, elle gagne un chiffre décimal toutes les 3,3 étapes environ. Newton (vers 1670) et Raphson (1690) proposent mieux : xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). La convergence est quadratique, mais il faut partir assez près de la racine, sinon la méthode peut diverger.",
essentiel:["Dichotomie : si f change de signe sur [a, b], on garde la moitié où elle change de signe ; l'erreur est divisée par 2 à chaque étape.","Newton : xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ) ; près d'une racine simple, le nombre de chiffres exacts double à chaque étape.","Newton peut échouer : dérivée nulle, départ trop loin, cycles."],
resultats:[["Dichotomie","Après n étapes, l'erreur est au plus (b − a)/2ⁿ."],["Convergence quadratique","Si f(r) = 0 et f′(r) ≠ 0, alors |xₙ₊₁ − r| ≤ C|xₙ − r|² près de r."],["Héron","Newton appliqué à x² − a donne xₙ₊₁ = (xₙ + a/xₙ)/2, la méthode babylonienne pour √a."]],
exo:{q:"Fais deux étapes de Newton pour x² − 2 = 0 en partant de x₀ = 1.",a:"x₁ = 1 − (1 − 2)/2 = 1,5 ; x₂ = 1,5 − 0,25/3 ≈ 1,41667, pour √2 ≈ 1,41421."},
test:"Explique pourquoi Newton a besoin de la dérivée, alors que la dichotomie s'en passe.",
info:"Racines carrées et inverses dans les processeurs, solveurs d'équations, optimisation (Newton appliqué à la dérivée).",
essai:"Choisis une équation et un point de départ : les tangentes rouges mènent vers la racine. Le tableau compare les chiffres justes de Newton et de la dichotomie.",
demo(b,M){
  const FN={s:['x² − 2',x=>x*x-2,x=>2*x,Math.SQRT2,[-0.5,3],[-3,7],[0,2]],c:['cos x − x',x=>Math.cos(x)-x,x=>-Math.sin(x)-1,0.7390851332151607,[-1,3],[-4,2],[0,1]],n:['x³ − 2x − 5',x=>x**3-2*x-5,x=>3*x*x-2,2.0945514815423265,[0,3.5],[-10,25],[2,3]]};let k='s';
  M.seg(b,Object.entries(FN).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const X0=M.slider(b,{label:'Point de départ x₀',min:-0.5,max:3.4,step:0.05,val:2.8,fmt:v=>M.F(v,2)},up),S=M.slider(b,{label:'Nombre d\'étapes',min:1,max:6,val:3},up);
  const it=()=>{const[,f,df]=FN[k],xs=[X0.v];for(let i=0;i<S.v;i++){const x=xs[xs.length-1],d=df(x);if(Math.abs(d)<1e-12||!isFinite(x))break;xs.push(x-f(x)/d)}return xs};
  const pl=M.plot(b,{x:()=>FN[k][4],y:()=>FN[k][5],xs:0.5,ys:()=>k==='n'?5:1,h:250},g=>{const[,f,,,[a,c],[y0,y1]]=FN[k],xs=it();let o=g.path(f,a,c,300,'var(--ink)',2.5);for(let i=0;i+1<xs.length;i++){const x=xs[i],x2=xs[i+1];if(!isFinite(x2))break;o+=g.line(x,AP.cl(f(x),y0,y1),AP.cl(x2,a,c),0,'var(--R)',2)+g.line(AP.cl(x2,a,c),0,AP.cl(x2,a,c),AP.cl(f(x2),y0,y1),'var(--mut)',1.5,'stroke-dasharray="4 4"')}xs.forEach((x,i)=>{if(x>=a&&x<=c)o+=g.dot(x,AP.cl(f(x),y0,y1),i?'var(--R)':'var(--B)',5)});return o+g.dot(FN[k][3],0,'var(--Y)',6)});
  const tb=M.html(b);
  function up(){const[,f,,r,,,[a0,b0]]=FN[k],xs=it();let a=a0,c=b0,rows='';for(let n=0;n<=S.v;n++){const m=(a+c)/2,x=xs[n];rows+=`<tr><td>${n}</td><td>${x===undefined?'—':M.F(x,10)}</td><td class="${x!==undefined&&AP.dig(x-r)>=10?'b':''}">${x===undefined?'—':AP.dig(x-r)}</td><td>${M.F(m,10)}</td><td>${AP.dig(m-r)}</td></tr>`;if(f(a)*f(m)<=0)c=m;else a=m}tb.innerHTML=`<table class="mt"><tr><th>n</th><th>Newton xₙ</th><th>Chiffres justes</th><th>Dichotomie</th><th>Chiffres justes</th></tr>${rows}</table>`+(xs.length<=S.v?'<p class="note">Newton s\'arrête : la tangente est horizontale, elle ne coupe pas l\'axe.</p>':'');pl.redraw()}
  up();
}});

addFiche({id:'nu-interp',
phrase:"Interpoler, c'est faire passer une courbe par des points connus. Le polynôme qui passe par n points existe toujours, mais il peut osciller violemment entre eux.",
idee:"Newton et Lagrange (1795) donnent des formules pour le polynôme qui passe par n points. On pensait qu'ajouter des points améliorerait toujours l'approximation ; Runge (1901) montre le contraire : avec des points équidistants, le polynôme oscille de plus en plus fort près des bords. La parade : resserrer les points vers les bords (points de Tchebychev), ou utiliser des polynômes par morceaux (les splines, Schoenberg, 1946), cousins des courbes de Bézier.",
essentiel:["Par n points d'abscisses distinctes passe un unique polynôme de degré au plus n − 1.","Points équidistants : l'erreur peut exploser près des bords (phénomène de Runge).","Remèdes : points de Tchebychev, plus serrés aux bords, ou splines (polynômes par morceaux raccordés en douceur)."],
resultats:[["Lagrange","P(x) = Σ yᵢ Π<sub>j≠i</sub> (x − xⱼ)/(xᵢ − xⱼ)."],["Erreur d'interpolation","f(x) − P(x) = f⁽ⁿ⁾(ξ)/n! × Π (x − xᵢ), pour un certain ξ."],["Tchebychev","Les points xₖ = cos((2k + 1)π/(2n)) minimisent le maximum de |Π (x − xᵢ)| sur [−1, 1]."]],
exo:{q:"Trouve le polynôme de degré 2 qui passe par (0 ; 1), (1 ; 3) et (2 ; 7).",a:"P(x) = ax² + bx + 1 avec a + b = 2 et 4a + 2b = 6, d'où a = 1 et b = 1 : P(x) = x² + x + 1."},
test:"Explique pourquoi ajouter des points équidistants peut empirer l'approximation.",
info:"Courbes de Bézier et B-splines (polices de caractères, logiciels de dessin), animation par images clés, redimensionnement d'images.",
essai:"Augmente le nombre de points : avec des points équidistants, le polynôme (rouge) se met à osciller près des bords. Passe aux points de Tchebychev pour calmer l'oscillation.",
demo(b,M){
  let md='e';M.seg(b,[['e','Points équidistants'],['c','Points de Tchebychev']],md,v=>{md=v;up()});
  const N=M.slider(b,{label:'Nombre de points',min:2,max:21,val:11},up);
  const f=x=>1/(1+25*x*x),nodes=()=>{const n=N.v;return Array.from({length:n},(_,i)=>md==='e'?-1+2*i/(n-1):Math.cos((2*i+1)*Math.PI/(2*n)))};
  const P=()=>{const X=nodes(),Y=X.map(f),W=X.map((xi,i)=>1/X.reduce((p,xj,j)=>j===i?p:p*(xi-xj),1));return x=>{let s1=0,s2=0;for(let i=0;i<X.length;i++){if(x===X[i])return Y[i];const t=W[i]/(x-X[i]);s1+=t*Y[i];s2+=t}return s1/s2}};
  const pl=M.plot(b,{x:[-1,1],y:[-1,2],xs:0.5,ys:0.5,h:260},g=>{const p=P();return g.path(f,-1,1,300,'var(--ink)',2.5)+g.path(x=>AP.cl(p(x),-1,2),-1,1,800,'var(--R)',2.5)+nodes().map(x=>g.dot(x,f(x),'var(--B)',5)).join('')});
  const[k1,k2]=M.kf(b,['Degré du polynôme','Erreur maximale']);
  function up(){const p=P();let e=0;for(let i=0;i<=2000;i++){const x=-1+i/1000;e=Math.max(e,Math.abs(p(x)-f(x)))}k1.textContent=N.v-1;k2.textContent=M.F(e,e<0.01?4:2);pl.redraw()}
  up();
}});

addFiche({id:'nu-integ',
phrase:"Quand on ne sait pas calculer une intégrale à la main, on découpe l'aire en petits morceaux simples : rectangles, trapèzes ou arcs de parabole.",
idee:"Archimède approche déjà l'aire sous une parabole par des sommes. Newton et Cotes (début du XVIIIᵉ siècle) puis Simpson (1743) donnent des formules précises : remplacer la courbe par des segments donne la méthode des trapèzes, par des arcs de parabole celle de Simpson, bien plus précise. Gauss (1814) montre qu'en choisissant habilement les points, on fait encore mieux.",
essentiel:["Rectangles : erreur proportionnelle au pas h. Trapèzes : en h², diviser le pas par 2 divise l'erreur par 4.","Simpson (paraboles) : erreur en h⁴, diviser le pas par 2 divise l'erreur par 16.","Plus la fonction est régulière, plus les méthodes d'ordre élevé gagnent."],
resultats:[["Trapèzes","∫ f ≈ h[f(a)/2 + f(x₁) + … + f(xₙ₋₁) + f(b)/2], erreur −(b − a)h²f″(ξ)/12."],["Simpson","∫ f ≈ (h/3)[f(x₀) + 4f(x₁) + 2f(x₂) + … + 4f(xₙ₋₁) + f(xₙ)], erreur en h⁴."],["Gauss-Legendre","Avec n points bien placés, la formule est exacte pour tous les polynômes de degré au plus 2n − 1."]],
exo:{q:"Approche ∫₀¹ x² dx par la méthode des trapèzes avec 2 intervalles.",a:"h = 0,5 : 0,5 × (0/2 + 0,25 + 1/2) = 0,375, pour une valeur exacte de 1/3 ≈ 0,333. Simpson donne exactement 1/3."},
test:"Explique pourquoi la méthode de Simpson est exacte pour les polynômes de degré 3.",
info:"Calcul de probabilités, physique numérique, rendu d'images (intégrales d'éclairage).",
essai:"Choisis une fonction et un nombre d'intervalles : compare l'erreur des rectangles, des trapèzes et de Simpson. La dernière colonne dit par combien l'erreur est divisée quand on double n.",
demo(b,M){
  const FN={s:['sin x sur [0 ; π]',Math.sin,0,Math.PI,2],e:['eˣ sur [0 ; 1]',Math.exp,0,1,Math.E-1],a:['1/(1 + x²) sur [0 ; 1]',x=>1/(1+x*x),0,1,Math.PI/4]};let k='s';
  M.seg(b,Object.entries(FN).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const N=M.slider(b,{label:'Nombre d\'intervalles n',min:2,max:40,step:2,val:4},up);
  const Q=(n,m)=>{const[,f,a,c]=FN[k],h=(c-a)/n;let s=0;if(m==='r'){for(let i=0;i<n;i++)s+=f(a+i*h);return s*h}if(m==='t'){for(let i=1;i<n;i++)s+=f(a+i*h);return h*(s+(f(a)+f(c))/2)}for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return h/3*(s+f(a)+f(c))};
  const pl=M.plot(b,{x:()=>[FN[k][2],FN[k][3]],y:()=>[0,k==='e'?3:1.15],xs:()=>k==='s'?0.5:0.25,ys:0.5,h:240},g=>{const[,f,a,c]=FN[k],n=N.v,h=(c-a)/n;let o='';for(let i=0;i<n;i++){const x1=a+i*h,x2=x1+h;o+=`<polygon points="${g.X(x1)},${g.Y(0)} ${g.X(x1)},${g.Y(f(x1))} ${g.X(x2)},${g.Y(f(x2))} ${g.X(x2)},${g.Y(0)}" fill="var(--B)" fill-opacity=".25" stroke="var(--B)" stroke-width="1.2"/>`}return o+g.path(f,a,c,300,'var(--ink)',2.5)});
  M.note(b,'Les trapèzes bleus approchent l\'aire sous la courbe.');
  const tb=M.html(b);
  function up(){const n=N.v,ex=FN[k][4],L=[['r','Rectangles à gauche'],['t','Trapèzes'],['p','Simpson']];tb.innerHTML=`<table class="mt"><tr><th>Méthode</th><th>Valeur</th><th>Erreur</th><th>Erreur ÷ quand n double</th></tr>${L.map(([m,l])=>{const e=Math.abs(Q(n,m)-ex),e2=Math.abs(Q(2*n,m)-ex);return `<tr><td>${l}</td><td>${M.F(Q(n,m),8)}</td><td>${e<1e-14?'≈ 0':e.toExponential(2).replace('.',',').replace('e','×10^').replace(/\^\+?(-?\d+)/,(_,p)=>M.sup(p))}</td><td>${e2>1e-15?M.F(e/e2,1):'—'}</td></tr>`}).join('')}</table><p class="note">Valeur exacte : ${M.F(ex,10)}</p>`;pl.redraw()}
  up();
}});

addFiche({id:'nu-euler',
phrase:"Pour simuler une équation différentielle, on avance par petits pas de temps. La méthode d'Euler suit la tangente ; Runge-Kutta combine plusieurs pentes pour mieux viser.",
idee:"Euler (1768) propose la méthode la plus simple : yₙ₊₁ = yₙ + h f(yₙ). Elle accumule une erreur proportionnelle au pas h. Runge (1895) et Kutta (1901) combinent quatre pentes par pas, et l'erreur devient proportionnelle à h⁴. Pour un ressort, Euler fait gagner de l'énergie au système, qui part en spirale, alors que RK4 garde l'orbite presque fermée.",
essentiel:["Euler : yₙ₊₁ = yₙ + h f(tₙ, yₙ), erreur globale en h.","RK4 : quatre évaluations de pente par pas, erreur globale en h⁴.","Un schéma peut être instable : l'erreur explose si le pas est trop grand."],
resultats:[["Ordre","Une méthode d'ordre p a une erreur globale en hᵖ : p = 1 pour Euler, p = 4 pour RK4."],["Stabilité","Pour y′ = −λy, Euler explicite n'est stable que si h < 2/λ."],["Schémas symplectiques","Euler symplectique et Verlet conservent bien l'énergie sur de longues durées (mécanique céleste, jeux vidéo)."]],
exo:{q:"Applique deux pas d'Euler de pas 0,5 à y′ = y, y(0) = 1, et compare à e.",a:"y₁ = 1 + 0,5 = 1,5 ; y₂ = 1,5 × 1,5 = 2,25, contre e ≈ 2,718."},
test:"Explique pourquoi Euler fait spiraler vers l'extérieur l'orbite d'un ressort.",
info:"Moteurs physiques de jeux vidéo, simulation de circuits, intégrateurs à pas adaptatif (RK45 de SciPy).",
essai:"Simule un ressort (x″ = −x) dans le plan position-vitesse : règle le pas et la durée. Euler (rouge) part en spirale, RK4 (bleu) reste sur le cercle exact (pointillés).",
demo(b,M){
  const H=M.slider(b,{label:'Pas h',min:0.01,max:0.5,step:0.01,val:0.1,fmt:v=>M.F(v,2)},up),T=M.slider(b,{label:'Durée simulée',min:5,max:60,val:20},up);
  const sim=()=>{const h=H.v,n=Math.round(T.v/h),f=([x,v])=>[v,-x];let e=[1,0],r=[1,0];const E=[e],R=[r];for(let i=0;i<n;i++){e=[e[0]+h*e[1],e[1]-h*e[0]];const k1=f(r),k2=f(r.map((q,j)=>q+h/2*k1[j])),k3=f(r.map((q,j)=>q+h/2*k2[j])),k4=f(r.map((q,j)=>q+h*k3[j]));r=r.map((q,j)=>q+h/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j]));E.push(e);R.push(r)}return{E,R,n}};
  const pl=M.plot(b,{eq:[2.4,1.7],xs:1,ys:1,h:290},g=>{const s=sim(),c=([x,v])=>[AP.cl(x,-3,3),AP.cl(v,-2.2,2.2)];return g.param(Math.cos,Math.sin,0,6.3,120,'var(--ink)',2)+AP.pl(g,s.E.map(c),'var(--R)',2)+AP.pl(g,s.R.map(c),'var(--B)',3)+g.dot(1,0,'var(--Y)',6)});
  M.note(b,'Horizontal : position x. Vertical : vitesse. Point jaune : le départ.');
  const[k1,k2,k3]=M.kf(b,['Énergie finale (Euler)','Énergie finale (RK4)','Pas effectués']);
  function up(){const s=sim(),en=([x,v])=>(x*x+v*v)/2,eE=en(s.E[s.E.length-1])/0.5,eR=en(s.R[s.R.length-1])/0.5;k1.textContent='× '+(eE>1e6?eE.toExponential(1).replace('.',','):M.F(eE,3));k2.textContent='× '+M.F(eR,6);k3.textContent=s.n;pl.redraw()}
  up();
}});

addFiche({id:'nu-linsys',
phrase:"Les grands systèmes linéaires (des millions d'inconnues) se résolvent souvent par itérations : on part d'une estimation et on la corrige, équation par équation.",
idee:"Gauss résout les petits systèmes par élimination. Pour les très grands systèmes creux de la physique, Jacobi (1845) et Seidel (1874) proposent de recalculer chaque inconnue à partir de sa propre équation. La convergence est garantie si la matrice est à diagonale dominante. Aujourd'hui, on utilise la décomposition LU pour les systèmes moyens et, pour les très grands, des méthodes comme le gradient conjugué (Hestenes et Stiefel, 1952).",
essentiel:["Méthode directe : élimination de Gauss (décomposition LU), environ n³/3 opérations.","Jacobi : chaque inconnue est recalculée avec les anciennes valeurs des autres ; Gauss-Seidel utilise les valeurs déjà mises à jour.","Diagonale dominante ⇒ convergence. Le conditionnement mesure la sensibilité de la solution aux erreurs."],
resultats:[["Convergence","Une méthode itérative converge pour tout départ si et seulement si le rayon spectral de sa matrice d'itération est < 1 ; c'est le cas pour Jacobi si la diagonale est strictement dominante."],["Conditionnement","κ(A) = ‖A‖‖A⁻¹‖ : une erreur relative ε sur b peut devenir κε sur x."],["Gradient conjugué","Pour A symétrique définie positive, il converge en au plus n étapes en arithmétique exacte."]],
exo:{q:"Fais une étape de Jacobi pour 4x + y = 5 et x + 3y = 4, en partant de (0 ; 0).",a:"x = (5 − 0)/4 = 1,25 et y = (4 − 0)/3 ≈ 1,333. La solution exacte est (1 ; 1)."},
test:"Explique pourquoi Gauss-Seidel converge souvent deux fois plus vite que Jacobi.",
info:"Simulation physique (éléments finis), PageRank (une méthode itérative sur des milliards de pages), traitement d'images.",
essai:"Règle le poids de la diagonale d dans le système dx + y = d + 1, 2x + dy = d + 2 : les itérés de Jacobi (rouge) et de Gauss-Seidel (bleu) convergent vers l'intersection des droites (1 ; 1), ou s'en éloignent si d est trop petit.",
demo(b,M){
  const D=M.slider(b,{label:'Poids de la diagonale d',min:0.8,max:5,step:0.05,val:2.5,fmt:v=>M.F(v,2)},up),N=M.slider(b,{label:'Itérations',min:1,max:25,val:8},up);
  const run=gs=>{const d=D.v;let x=-2,y=3;const P=[[x,y]];for(let i=0;i<N.v;i++){const nx=(d+1-y)/d,ny=(d+2-2*(gs?nx:x))/d;if(gs){P.push([nx,y])}x=nx;y=ny;P.push([x,y])}return P};
  const pl=M.plot(b,{x:[-3,4],y:[-2,4],xs:1,ys:1,h:280},g=>{const d=D.v,c=P=>P.map(([x,y])=>[AP.cl(x,-3,4),AP.cl(y,-2,4)]);return g.path(x=>d+1-d*x,-3,4,2,'var(--mut)',2)+g.path(x=>(d+2-2*x)/d,-3,4,2,'var(--mut)',2)+AP.pl(g,c(run(false)),'var(--R)',2)+AP.pl(g,c(run(true)),'var(--B)',2.5)+g.dot(-2,3,'var(--Y)',6)+g.dot(1,1,'var(--ink)',6)});
  const[k1,k2,k3]=M.kf(b,['Erreur de Jacobi','Erreur de Gauss-Seidel','Rayon spectral de Jacobi']);
  function up(){const J=run(false).pop(),G=run(true).pop(),e=([x,y])=>Math.hypot(x-1,y-1),f=v=>v>1e4?'diverge':v<1e-4?v.toExponential(1).replace('.',','):M.F(v,4);k1.textContent=f(e(J));k2.textContent=f(e(G));const r=Math.SQRT2/D.v;k3.textContent=M.F(r,3)+(r<1?' < 1 : converge':' ≥ 1 : diverge');pl.redraw()}
  up();
}});

addFiche({id:'nu-mc',
phrase:"La méthode de Monte-Carlo calcule une quantité en tirant des points au hasard. Pour estimer π, on compte les points qui tombent dans un quart de disque.",
idee:"Buffon (1777) estime déjà π en lançant des aiguilles sur un parquet. En 1946, Ulam, convalescent, se demande quelles sont ses chances de réussir une patience ; avec von Neumann et Metropolis, il en tire une méthode pour simuler les neutrons, baptisée du nom du casino de Monaco. Son atout : l'erreur décroît comme 1/√N quelle que soit la dimension, là où les méthodes à grille deviennent impraticables.",
essentiel:["On estime une moyenne (ou une intégrale) par la moyenne d'un échantillon aléatoire.","Erreur typique ≈ σ/√N : pour un chiffre exact de plus, il faut 100 fois plus de tirages.","Elle ne dépend pas de la dimension : imbattable pour les intégrales en très grande dimension."],
resultats:[["Loi des grands nombres","La moyenne empirique converge vers l'espérance."],["Erreur","Par le théorème central limite, l'erreur est d'environ 1,96σ/√N avec 95 % de confiance."],["Réduction de variance","Échantillonnage préférentiel, variables de contrôle : même précision avec moins de tirages."]],
exo:{q:"Sur 10 000 points tirés dans le carré [0, 1]², 7 860 tombent dans le quart de disque. Quelle estimation de π ? Quelle erreur typique ?",a:"π ≈ 4 × 0,786 = 3,144. L'écart-type vaut 4√(p(1 − p)/N) ≈ 4 × 0,0041 ≈ 0,016."},
test:"Explique pourquoi Monte-Carlo bat les méthodes à grille pour une intégrale en dimension 100.",
info:"Rendu photoréaliste (tracé de chemins), prix d'options en finance, recherche arborescente Monte-Carlo (AlphaGo), MCMC.",
essai:"Augmente le nombre de points : l'estimation de π se rapproche de la vraie valeur, mais lentement, car l'erreur suit 1/√N. La bande jaune donne la marge d'erreur attendue.",
demo(b,M){
  let seed=1;
  const N=M.slider(b,{label:'Nombre de points',min:1,max:5,step:0.1,val:3,fmt:v=>M.F(Math.round(10**v),0)},up);
  const sim=()=>{const n=Math.round(10**N.v),r=M.rng(seed),pts=[],run=[];let c=0,nx=1;for(let i=1;i<=n;i++){const x=r(),y=r(),ins=x*x+y*y<=1;if(ins)c++;if(i<=2500)pts.push([x,y,ins]);if(i>=nx){run.push([Math.log10(i),4*c/i]);nx=Math.ceil(nx*1.12)}}run.push([Math.log10(n),4*c/n]);return{n,c,pts,run}};
  const sc=M.fixed(b,260,260,()=>{const s=sim();let o=`<rect x="10" y="10" width="240" height="240" fill="var(--pan)" stroke="var(--ink)" stroke-width="2"/><path d="M10 10 A240 240 0 0 1 250 250" fill="none" stroke="var(--ink)" stroke-width="2"/>`;s.pts.forEach(([x,y,i])=>{o+=`<circle cx="${(10+240*x).toFixed(1)}" cy="${(250-240*y).toFixed(1)}" r="${s.n>1000?1.3:2.2}" fill="${i?'var(--R)':'var(--B)'}"/>`});return o});
  const pl=M.plot(b,{x:[0,5],y:[2.4,3.9],xs:1,ys:0.25,h:200,xf:v=>'10'+M.sup(v)},g=>{const s=sim(),p=Math.PI/4,e=lx=>1.96*4*Math.sqrt(p*(1-p)/10**lx);return `<polygon points="${[...Array.from({length:51},(_,i)=>{const lx=i/10;return[lx,Math.min(3.9,Math.PI+e(lx))]}),...Array.from({length:51},(_,i)=>{const lx=5-i/10;return[lx,Math.max(2.4,Math.PI-e(lx))]})].map(([x,y])=>g.X(x).toFixed(1)+','+g.Y(y).toFixed(1)).join(' ')}" fill="var(--Y)" fill-opacity=".3"/>`+g.hline(Math.PI,'var(--ink)',2,'')+AP.pl(g,s.run.map(([x,y])=>[x,AP.cl(y,2.4,3.9)]),'var(--R)',2.5)});
  M.note(b,'Estimation de π au fil des tirages (abscisse logarithmique). Noir : la vraie valeur.');
  const w=M.row(b);M.btn(w,'Nouveau tirage',()=>{seed++;up()});
  const[k1,k2,k3]=M.kf(b,['Points dans le quart de disque','Estimation de π','Erreur']);
  function up(){const s=sim(),est=4*s.c/s.n;k1.textContent=`${M.F(s.c,0)} sur ${M.F(s.n,0)}`;k2.textContent=M.F(est,5);k3.textContent=M.F(Math.abs(est-Math.PI),5);sc.redraw();pl.redraw()}
  up();
}});

addFiche({id:'nu-fem',
phrase:"La méthode des éléments finis découpe un objet en petits morceaux simples et approche la solution par des fonctions élémentaires, une par nœud du maillage.",
idee:"Courant (1943) propose d'approcher les solutions d'équations aux dérivées partielles par des fonctions affines par morceaux sur des triangles ; les ingénieurs de l'aéronautique (Turner, Clough, années 1950-1960) en font la méthode des éléments finis. L'idée : au lieu d'exiger l'équation en chaque point, on l'exige « en moyenne » contre des fonctions test (formulation faible). On obtient un système linéaire creux à résoudre.",
essentiel:["On découpe le domaine en éléments (segments, triangles, tétraèdres) et on cherche une solution qui combine des fonctions chapeau.","Formulation faible : ∫ u′v′ = ∫ f v pour toute fonction test v.","On obtient un système linéaire creux KU = F ; l'erreur diminue quand on raffine le maillage."],
resultats:[["Lemme de Céa","L'erreur de la méthode est au plus une constante fois la meilleure approximation possible dans l'espace des éléments."],["Ordre","Avec des éléments linéaires, l'erreur en norme L² est en h²."],["Matrice de rigidité","En 1D, K est tridiagonale, de coefficients (−1, 2, −1)/h ; on résout le système en O(n) opérations."]],
exo:{q:"Pour −u″ = f sur [0, 1] avec u(0) = u(1) = 0, quelle est la matrice de rigidité avec 3 nœuds intérieurs (h = 1/4) ?",a:"K = (1/h) × [[2, −1, 0], [−1, 2, −1], [0, −1, 2]], soit 4 fois cette matrice."},
test:"Explique pourquoi la matrice obtenue est presque entièrement remplie de zéros.",
info:"Calcul de structures, crash-tests virtuels, simulation thermique, modélisation d'organes.",
essai:"Résous −u″ = f sur une barre fixée à ses deux bouts. Augmente le nombre d'éléments : la solution approchée (rouge, affine par morceaux) épouse la vraie solution (noire). Affiche les fonctions chapeau pour voir de quoi elle est faite.",
demo(b,M){
  let md='s',hats=false;
  const FN={s:['Charge π² sin(πx)',x=>Math.PI*Math.PI*Math.sin(Math.PI*x),x=>Math.sin(Math.PI*x)],c:['Charge constante 8',()=>8,x=>4*x*(1-x)]};
  M.seg(b,Object.entries(FN).map(([a,v])=>[a,v[0]]),md,v=>{md=v;up()});
  const N=M.slider(b,{label:'Nombre d\'éléments',min:2,max:24,val:4},up);
  const w=M.row(b);const hb=M.btn(w,'Montrer les fonctions chapeau',()=>{hats=!hats;DS.toggle(hb,hats);up()});DS.toggle(hb,false);
  const solve=()=>{const n=N.v,h=1/n,f=FN[md][1],m=n-1,F=new Array(m).fill(0);for(let i=1;i<=m;i++){const xi=i*h,q=40;let s=0;for(let j=0;j<=q;j++){const x=xi-h+2*h*j/q,phi=1-Math.abs(x-xi)/h,wt=j===0||j===q?1:j%2?4:2;s+=wt*f(x)*phi}F[i-1]=s*(2*h/q)/3}const a=new Array(m).fill(-1/h),d=new Array(m).fill(2/h),c=new Array(m).fill(-1/h);for(let i=1;i<m;i++){const r=a[i]/d[i-1];d[i]-=r*c[i-1];F[i]-=r*F[i-1]}const U=new Array(m);for(let i=m-1;i>=0;i--)U[i]=(F[i]-(i<m-1?c[i]*U[i+1]:0))/d[i];return[0,...U,0]};
  const pl=M.plot(b,{x:[0,1],y:[-0.05,1.15],xs:0.25,ys:0.25,h:260},g=>{const U=solve(),n=N.v,h=1/n;let o='';if(hats)for(let i=1;i<n;i++)o+=`<polygon points="${g.X((i-1)*h)},${g.Y(0)} ${g.X(i*h)},${g.Y(U[i])} ${g.X((i+1)*h)},${g.Y(0)}" fill="var(--B)" fill-opacity=".12" stroke="var(--B)" stroke-width="1.2" stroke-dasharray="4 3"/>`;o+=g.path(FN[md][2],0,1,200,'var(--ink)',2.5)+AP.pl(g,U.map((u,i)=>[i*h,u]),'var(--R)',3);U.forEach((u,i)=>{o+=g.dot(i*h,u,'var(--R)',4)});return o});
  const[k1,k2]=M.kf(b,['Inconnues (nœuds intérieurs)','Erreur maximale']);
  function up(){const U=solve(),n=N.v,h=1/n,ex=FN[md][2];let e=0;for(let i=0;i<n;i++)for(let j=0;j<=20;j++){const x=(i+j/20)*h,u=U[i]+(U[i+1]-U[i])*j/20;e=Math.max(e,Math.abs(u-ex(x)))}k1.textContent=n-1;k2.textContent=M.F(e,4);pl.redraw()}
  up();
}});

addFiche({id:'op-lin',
phrase:"La programmation linéaire cherche la meilleure décision quand tout est proportionnel : un profit à maximiser avec des ressources limitées. L'optimum se trouve toujours sur un coin.",
idee:"Kantorovitch (1939) formule des problèmes de planification de la production ; Dantzig (1947) invente l'algorithme du simplexe pour l'armée américaine. Les contraintes délimitent un polygone (un polyèdre en grande dimension), et le profit est maximal en un sommet ; le simplexe passe de sommet en sommet en améliorant le profit. Karmarkar (1984) popularise les méthodes de points intérieurs, de complexité polynomiale.",
essentiel:["Des variables de décision, un objectif linéaire et des contraintes linéaires (inégalités).","L'ensemble des solutions possibles est un polygone convexe ; l'optimum est atteint en un sommet.","Simplexe : on passe d'un sommet à un sommet voisin tant que le profit augmente."],
resultats:[["Théorème fondamental","Si un programme linéaire a un optimum, l'un des sommets du polyèdre est optimal."],["Dualité","À chaque programme correspond un programme dual de même valeur optimale ; les variables duales sont les « prix » des ressources."],["Complexité","Le simplexe est très rapide en pratique ; les méthodes de points intérieurs sont polynomiales."]],
exo:{q:"Un atelier gagne 30 € par table et 20 € par chaise. Une table demande 2 unités de bois et 1 heure de travail, une chaise 1 unité de bois et 3 heures. Avec 100 unités de bois et 90 heures, quel plan maximise le profit ?",a:"Sommets : (50 ; 0) donne 1 500 €, (0 ; 30) donne 600 €, et l'intersection de 2x + y = 100 et x + 3y = 90, (42 ; 16), donne 1 580 €. Il faut 42 tables et 16 chaises."},
test:"Explique pourquoi l'optimum ne peut pas se trouver strictement à l'intérieur du polygone.",
info:"Planification de production, transport, logistique ; les solveurs (HiGHS, Gurobi) traitent des millions de variables.",
essai:"Change les profits unitaires : la droite de profit (pointillés rouges) pivote, et l'optimum saute d'un sommet du polygone à un autre.",
demo(b,M){
  const P1=M.slider(b,{label:'Profit par table',min:5,max:60,val:30,fmt:v=>v+' €'},up),P2=M.slider(b,{label:'Profit par chaise',min:5,max:60,val:20,fmt:v=>v+' €'},up);
  const VX=[[0,0],[50,0],[42,16],[0,30]],best=()=>{let bi=0,bv=-1;VX.forEach(([x,y],i)=>{const v=P1.v*x+P2.v*y;if(v>bv+1e-9){bv=v;bi=i}});return[bi,bv]};
  const pl=M.plot(b,{x:[0,60],y:[0,40],xs:10,ys:10,h:270},g=>{const[bi,bv]=best();let o=`<polygon points="${VX.map(([x,y])=>g.X(x)+','+g.Y(y)).join(' ')}" fill="var(--B)" fill-opacity=".2" stroke="var(--B)" stroke-width="2.5"/>`;o+=g.path(x=>100-2*x,0,60,2,'var(--mut)',1.5,'stroke-dasharray="3 3"')+g.path(x=>(90-x)/3,0,60,2,'var(--mut)',1.5,'stroke-dasharray="3 3"')+g.text(34,37,'bois','start','var(--mut)')+g.text(58,13,'heures','end','var(--mut)',-6);o+=g.path(x=>(bv-P1.v*x)/P2.v,0,60,2,'var(--R)',2.5,'stroke-dasharray="7 5"');VX.forEach(([x,y],i)=>{o+=g.dot(x,y,i===bi?'var(--R)':'var(--ink)',i===bi?9:5)});return o});
  M.note(b,'Horizontal : tables. Vertical : chaises. Polygone bleu : plans réalisables (bois : 2x + y ≤ 100 ; heures : x + 3y ≤ 90).');
  const tb=M.html(b);const[k1,k2]=M.kf(b,['Plan optimal','Profit maximal']);
  function up(){const[bi,bv]=best();tb.innerHTML=`<table class="mt"><tr><th>Sommet (tables ; chaises)</th><th>Profit</th></tr>${VX.map(([x,y],i)=>`<tr><td class="${i===bi?'y':''}">(${x} ; ${y})</td><td class="${i===bi?'y':''}">${M.F(P1.v*x+P2.v*y,0)} €</td></tr>`).join('')}</table>`;k1.textContent=`${VX[bi][0]} tables, ${VX[bi][1]} chaises`;k2.textContent=M.F(bv,0)+' €';pl.redraw()}
  up();
}});

addFiche({id:'op-lagrange',
phrase:"Pour optimiser sous une contrainte, on cherche le point où une courbe de niveau de l'objectif touche la contrainte sans la traverser : leurs gradients y sont parallèles.",
idee:"Lagrange (Mécanique analytique, 1788) introduit des multiplicateurs pour traiter les contraintes : au point optimal, ∇f = λ∇g. Le multiplicateur λ a un sens concret : c'est ce que rapporterait une unité de ressource en plus (un « prix fantôme »). Karush (1939) puis Kuhn et Tucker (1951) étendent la méthode aux contraintes d'inégalité.",
essentiel:["On optimise f(x, y) sous la contrainte g(x, y) = c : à l'optimum, ∇f = λ∇g.","Géométriquement : la courbe de niveau de f est tangente à la contrainte.","λ mesure la variation de l'optimum quand on relâche la contrainte d'une unité."],
resultats:[["Multiplicateurs de Lagrange","Si f a un extremum sous g = c et ∇g ≠ 0 en ce point, il existe λ tel que ∇f = λ∇g."],["Karush-Kuhn-Tucker","Pour des contraintes g ≤ c, on ajoute λ ≥ 0 et λ(g − c) = 0."],["Sensibilité","λ = dérivée de la valeur optimale par rapport à c."]],
exo:{q:"Maximise xy sous la contrainte x + 2y = 12.",a:"∇(xy) = (y, x) = λ(1, 2), donc y = λ et x = 2λ. Puis 2λ + 2λ = 12, soit λ = 3 : x = 6, y = 3, et xy = 18."},
test:"Explique pourquoi, si le gradient de f n'est pas parallèle à celui de la contrainte, on peut encore améliorer f en glissant le long de la contrainte.",
info:"Machines à vecteurs de support (SVM), choix du consommateur en économie, apprentissage sous contraintes.",
essai:"Un budget de 12 € se partage entre x et y, de prix px et py ; on maximise xy. Glisse le point le long de la droite de budget : l'optimum est là où la courbe de niveau rouge touche la droite, et où les deux flèches deviennent parallèles.",
demo(b,M){
  const Px=M.slider(b,{label:'Prix de x (px)',min:1,max:4,step:0.5,val:1,fmt:v=>M.F(v,1)+' €'},up),Py=M.slider(b,{label:'Prix de y (py)',min:1,max:4,step:0.5,val:2,fmt:v=>M.F(v,1)+' €'},up),T=M.slider(b,{label:'Position sur la droite de budget',min:0.05,max:0.95,step:0.01,val:0.25,fmt:v=>M.F(v*100,0)+' % pour x'},up);
  const pt=()=>[T.v*12/Px.v,(1-T.v)*12/Py.v];
  const pl=M.plot(b,{x:[0,13],y:[0,13],xs:2,ys:2,h:300},g=>{const[x,y]=pt(),f0=x*y,nf=Math.hypot(y,x),ng=Math.hypot(Px.v,Py.v),L=1.8;return g.path(u=>(12-Px.v*u)/Py.v,0,12/Px.v,2,'var(--B)',3)+g.path(u=>f0/u,0.05,14,300,'var(--R)',2)+g.arrow(x,y,x+L*y/nf,y+L*x/nf,'var(--R)')+g.arrow(x,y,x+L*Px.v/ng,y+L*Py.v/ng,'var(--B)')+g.dot(x,y,'var(--ink)',6)});
  M.note(b,'Bleu : la contrainte et son gradient. Rouge : la courbe de niveau xy = constante passant par le point, et le gradient de xy.');
  const w=M.row(b);M.btn(w,'Aller à l\'optimum',()=>T.set(0.5));
  const[k1,k2,k3]=M.kf(b,['Valeur de xy','Angle entre les gradients','λ à l\'optimum']);
  function up(){const[x,y]=pt(),a=Math.abs(Math.atan2(x,y)-Math.atan2(Py.v,Px.v))*180/Math.PI;k1.textContent=M.F(x*y,3);k2.textContent=M.F(a,1)+'°';k3.textContent=M.F(6/(Px.v*Py.v),3);pl.redraw()}
  up();
}});

addFiche({id:'op-grad',
phrase:"La descente de gradient cherche le fond d'une vallée en faisant toujours un pas dans la direction de la plus forte pente vers le bas.",
idee:"Cauchy (1847) propose la méthode pour résoudre des systèmes d'équations en astronomie. Elle n'utilise que la dérivée (le gradient), ce qui la rend applicable à des fonctions de millions de variables. Dans sa version stochastique (Robbins et Monro, 1951), c'est elle qui entraîne aujourd'hui les réseaux de neurones. Tout l'art est dans le choix du pas : trop petit, c'est lent ; trop grand, ça diverge.",
essentiel:["xₙ₊₁ = xₙ − η∇f(xₙ), où η est le pas (le taux d'apprentissage).","Pas trop grand : oscillations ou divergence ; pas trop petit : convergence très lente.","Vallée allongée (mauvais conditionnement) : zigzags. Remèdes : momentum, Adam, préconditionnement."],
resultats:[["Convergence","Pour f convexe de gradient L-lipschitzien et η ≤ 1/L : f(xₙ) − f* ≤ ‖x₀ − x*‖²/(2ηn)."],["Forte convexité","La convergence devient géométrique, avec un facteur lié au conditionnement κ = L/μ."],["Stabilité","Sur une fonction quadratique, la descente diverge si η > 2/L."]],
exo:{q:"Pour f(x) = 5x², à partir de quel pas la descente diverge-t-elle ?",a:"f′(x) = 10x, donc xₙ₊₁ = (1 − 10η)xₙ. Divergence si |1 − 10η| > 1, c'est-à-dire η > 0,2."},
test:"Explique pourquoi la descente de gradient zigzague dans une vallée étroite.",
info:"Entraînement de tous les réseaux de neurones (SGD, Adam), régression logistique, ajustement de modèles.",
essai:"La vallée est f(x, y) = (x² + κy²)/2. Règle le pas et l'allongement κ : la trajectoire rouge descend vers le minimum, zigzague, ou s'échappe si le pas dépasse 2/κ.",
demo(b,M){
  const E=M.slider(b,{label:'Pas η',min:0.01,max:1.2,step:0.01,val:0.3,fmt:v=>M.F(v,2)},up),K=M.slider(b,{label:'Allongement de la vallée κ',min:1,max:10,step:0.5,val:5,fmt:v=>M.F(v,1)},up),S=M.slider(b,{label:'Nombre de pas',min:1,max:60,val:25},up);
  const run=()=>{let x=-2.8,y=1.5;const P=[[x,y]];for(let i=0;i<S.v;i++){x-=E.v*x;y-=E.v*K.v*y;P.push([x,y])}return P};
  const pl=M.plot(b,{eq:[3.2,2],xs:1,ys:1,h:270},g=>{let o='';[0.05,0.3,1,2.5,5,9].forEach(c=>{o+=g.param(t=>Math.sqrt(2*c)*Math.cos(t),t=>Math.sqrt(2*c/K.v)*Math.sin(t),0,6.3,120,'var(--line)',1.5)});const P=run().map(([x,y])=>[AP.cl(x,-4,4),AP.cl(y,-2.6,2.6)]);return o+AP.pl(g,P,'var(--R)',2)+P.map(([x,y])=>g.dot(x,y,'var(--R)',3)).join('')+g.dot(0,0,'var(--Y)',6)});
  const[k1,k2]=M.kf(b,['Valeur finale de f','Diagnostic']);
  function up(){const[x,y]=run().pop(),f=(x*x+K.v*y*y)/2,r=Math.max(Math.abs(1-E.v),Math.abs(1-E.v*K.v));k1.textContent=f>1e6?'énorme':f<1e-4?f.toExponential(1).replace('.',','):M.F(f,4);k2.textContent=r>1?'diverge (η > 2/κ)':E.v*K.v>1?'converge en zigzaguant':r>0.95?'converge très lentement':'converge';pl.redraw()}
  up();
}});

addFiche({id:'op-convexe',
phrase:"Une fonction convexe a la forme d'un bol : tout minimum local est le minimum global. C'est la propriété qui rend un problème d'optimisation « facile ».",
idee:"Jensen (1906) étudie les fonctions convexes ; Fenchel puis Rockafellar (années 1950-1970) bâtissent l'analyse convexe. Le résultat clé : pour une fonction convexe, il n'y a aucun piège, et descendre depuis n'importe quel point mène au meilleur. Nesterov et Nemirovski (1994) montrent que de vastes familles de problèmes convexes se résolvent en temps polynomial. Les problèmes non convexes, eux, peuvent avoir de nombreux minima locaux.",
essentiel:["Convexe : la corde entre deux points du graphe reste au-dessus du graphe ; en une variable, f″ ≥ 0.","Tout minimum local d'une fonction convexe est global : une descente ne peut pas rester piégée.","Non convexe : le résultat dépend du point de départ (minima locaux)."],
resultats:[["Inégalité de Jensen","f(E[X]) ≤ E[f(X)] pour f convexe."],["Minimum global","Pour f convexe et dérivable, ∇f(x*) = 0 si et seulement si x* est un minimum global."],["Opérations","Sommes, maximums et compositions avec des fonctions affines de fonctions convexes restent convexes."]],
exo:{q:"La fonction f(x) = x⁴ − 3x² + x est-elle convexe ?",a:"f″(x) = 12x² − 6 est négative pour |x| < 1/√2 : f n'est pas convexe, et elle a deux minima locaux."},
test:"Explique pourquoi la régression par moindres carrés est un problème convexe facile, alors que l'entraînement d'un réseau de neurones ne l'est pas.",
info:"Régression, SVM, optimisation de portefeuille ; les solveurs convexes garantissent de trouver l'optimum.",
essai:"Choisis la fonction et le point de départ : sur la fonction convexe, la descente atteint toujours le même minimum ; sur la non convexe, elle tombe dans le creux le plus proche. La corde jaune teste la convexité entre deux points.",
demo(b,M){
  const FN={c:['Convexe',x=>0.5*(x-0.6)**2+0.3,x=>x-0.6],n:['Non convexe',x=>0.25*x**4-x*x+0.3*x+1.5,x=>x**3-2*x+0.3]};let k='n';
  M.seg(b,Object.entries(FN).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const X0=M.slider(b,{label:'Point de départ de la descente',min:-2.4,max:2.4,step:0.05,val:1.8,fmt:v=>M.F(v,2)},up),A=M.slider(b,{label:'Corde : premier point',min:-2.4,max:2.4,step:0.05,val:-1.6,fmt:v=>M.F(v,2)},up),Bc=M.slider(b,{label:'Corde : second point',min:-2.4,max:2.4,step:0.05,val:0.8,fmt:v=>M.F(v,2)},up);
  const run=()=>{const[,,df]=FN[k];let x=X0.v;const P=[x];for(let i=0;i<300;i++){x-=0.05*df(x);if(i<40)P.push(x)}return{x,P}};
  const glob=()=>{const f=FN[k][1];let bx=0,bv=Infinity;for(let i=0;i<=4800;i++){const x=-2.4+i/1000;if(f(x)<bv){bv=f(x);bx=x}}return bx};
  const above=()=>{const f=FN[k][1],a=Math.min(A.v,Bc.v),c=Math.max(A.v,Bc.v);for(let i=1;i<50;i++){const t=i/50,x=a+(c-a)*t;if(f(x)>f(a)+(f(c)-f(a))*t+1e-9)return false}return true};
  const pl=M.plot(b,{x:[-2.5,2.5],y:[-0.5,4],xs:0.5,ys:1,h:250},g=>{const f=FN[k][1],r=run();let o=g.path(f,-2.5,2.5,300,'var(--ink)',2.5)+g.line(A.v,f(A.v),Bc.v,f(Bc.v),above()?'var(--Y)':'var(--R)',3);r.P.forEach((x,i)=>{o+=g.dot(x,f(x),'var(--R)',i?3:6)});return o+g.dot(r.x,f(r.x),'var(--B)',8)});
  const[k1,k2,k3]=M.kf(b,['Minimum trouvé','Minimum global','Corde au-dessus du graphe']);
  function up(){const r=run(),gx=glob();k1.textContent='x = '+M.F(r.x,3);k2.textContent='x = '+M.F(gx,3);k3.textContent=above()?'oui':'non : pas convexe ici';pl.redraw()}
  up();
}});

addFiche({id:'op-comb',
phrase:"L'optimisation combinatoire choisit la meilleure solution parmi un nombre fini mais astronomique de possibilités, comme la tournée la plus courte passant par n villes.",
idee:"Le problème du voyageur de commerce est étudié dès les années 1930 ; Dantzig, Fulkerson et Johnson (1954) résolvent une tournée de 49 villes. Le nombre de tournées, (n − 1)!/2, explose : 20 villes en donnent plus de 6 × 10¹⁶. Le problème est NP-difficile ; en pratique, on combine des heuristiques rapides (plus proche voisin, 2-opt) et des méthodes exactes astucieuses (séparation et évaluation), qui résolvent aujourd'hui des instances de dizaines de milliers de villes.",
essentiel:["Un espace de recherche fini mais gigantesque : (n − 1)!/2 tournées pour n villes.","Heuristiques : le plus proche voisin pour construire, 2-opt pour améliorer (on décroise deux arêtes).","Méthodes exactes : séparation et évaluation, programmation linéaire en nombres entiers."],
resultats:[["NP-difficulté","Le voyageur de commerce, en version décision, est NP-complet."],["Christofides (1976)","Si les distances vérifient l'inégalité triangulaire, on garantit une tournée au plus 1,5 fois plus longue que l'optimum."],["2-opt","Dans le plan, une tournée qu'aucun échange 2-opt n'améliore n'a aucune arête qui se croise."]],
exo:{q:"Combien de tournées différentes pour 10 villes, sans compter le point de départ ni le sens de parcours ?",a:"(10 − 1)!/2 = 362 880/2 = 181 440."},
test:"Explique pourquoi une tournée dont deux arêtes se croisent ne peut pas être optimale.",
info:"Tournées de livraison, perçage de circuits imprimés, ordonnancement, assemblage de séquences d'ADN.",
essai:"Construis une tournée avec le plus proche voisin, améliore-la avec 2-opt, puis compare avec l'optimum exact calculé par force brute (jusqu'à 10 villes).",
demo(b,M){
  let seed=3,C=[],tour=[],opt=null,lab='';
  const N=M.slider(b,{label:'Nombre de villes',min:5,max:11,val:9},()=>{mk();up()});
  const d=(i,j)=>Math.hypot(C[i][0]-C[j][0],C[i][1]-C[j][1]),len=t=>t.reduce((s,v,i)=>s+d(v,t[(i+1)%t.length]),0);
  const nn=()=>{const n=C.length,u=new Array(n).fill(false),t=[0];u[0]=true;for(let s=1;s<n;s++){const l=t[t.length-1];let bj=-1;for(let j=0;j<n;j++)if(!u[j]&&(bj<0||d(l,j)<d(l,bj)))bj=j;u[bj]=true;t.push(bj)}return t};
  const two=t=>{t=t.slice();let imp=true;while(imp){imp=false;for(let i=0;i<t.length-1;i++)for(let j=i+2;j<t.length;j++){const a=t[i],bb=t[i+1],c=t[j],e=t[(j+1)%t.length];if(e===a)continue;if(d(a,c)+d(bb,e)<d(a,bb)+d(c,e)-1e-9){t.splice(i+1,j-i,...t.slice(i+1,j+1).reverse());imp=true}}}return t};
  const exact=()=>{const n=C.length;let best=Infinity,bt=null;const p=[0],used=new Array(n).fill(false);used[0]=true;const rec=L=>{if(L>=best)return;if(p.length===n){const T=L+d(p[n-1],0);if(T<best){best=T;bt=p.slice()}return}for(let j=1;j<n;j++)if(!used[j]){used[j]=true;p.push(j);rec(L+d(p[p.length-2],j));p.pop();used[j]=false}};rec(0);return bt};
  function mk(){const r=M.rng(seed*31+N.v);C=Array.from({length:N.v},()=>[25+410*r(),20+230*r()]);opt=null;tour=nn();lab='Plus proche voisin'}
  const sc=M.fixed(b,460,270,()=>{let o=`<polygon points="${tour.map(i=>C[i].map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--R)" stroke-width="3" stroke-linejoin="round"/>`;C.forEach(([x,y],i)=>{o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i?7:9}" fill="${i?'var(--B)':'var(--Y)'}" stroke="var(--ink)" stroke-width="1.5"/>`});return o});
  const w=M.row(b);M.btn(w,'Plus proche voisin',()=>{tour=nn();lab='Plus proche voisin';up()});M.btn(w,'Améliorer avec 2-opt',()=>{tour=two(tour);lab=lab.includes('2-opt')?lab:lab+' + 2-opt';up()});M.btn(w,'Optimum exact',()=>{if(C.length>10){lab='Trop de villes pour la force brute ici';up();return}const t=exact();opt=len(t);tour=t;lab='Optimum exact';up()});M.btn(w,'Nouvelles villes',()=>{seed++;mk();up()});
  const[k1,k2,k3]=M.kf(b,['Longueur de la tournée','Optimum','Tournées possibles']);const o=M.out(b);o.style.fontSize='18px';
  function up(){const n=C.length;k1.textContent=M.F(len(tour),1);k2.textContent=opt===null?'pas encore calculé':M.F(opt,1)+(len(tour)>opt+1e-6?` (+${M.F((len(tour)/opt-1)*100,1)} %)`:'');k3.textContent=M.F(DS.fact(n-1)/2,0);o.textContent=lab+'. Ville de départ en jaune.';sc.redraw()}
  mk();up();
}});

addFiche({id:'op-jeux',
phrase:"La théorie des jeux étudie les décisions quand le résultat dépend aussi des choix des autres. Un équilibre de Nash est une situation où personne n'a intérêt à changer seul de stratégie.",
idee:"Von Neumann (1928) prouve que tout jeu à deux joueurs et à somme nulle a une stratégie optimale, éventuellement aléatoire ; avec Morgenstern (1944), il fonde la théorie des jeux. Nash (1950) montre que tout jeu fini a au moins un équilibre, en stratégies mixtes s'il le faut. Le dilemme du prisonnier (Flood et Dresher, 1950) montre qu'un équilibre peut être mauvais pour tout le monde.",
essentiel:["Une matrice de gains : pour chaque paire de choix, le gain de chaque joueur.","Équilibre de Nash : chacun joue une meilleure réponse au choix de l'autre.","Stratégie mixte : on joue au hasard, avec des probabilités qui rendent l'adversaire indifférent."],
resultats:[["Nash (1950)","Tout jeu fini a au moins un équilibre en stratégies mixtes."],["Minimax de von Neumann","Dans un jeu à deux joueurs à somme nulle, max min = min max."],["Indifférence","Dans un équilibre mixte, chaque action jouée avec une probabilité positive rapporte le même gain espéré."]],
exo:{q:"Au jeu des pièces, le joueur 1 gagne 1 si les deux pièces tombent du même côté et perd 1 sinon. Quel est l'équilibre ?",a:"Chacun joue pile ou face avec probabilité 1/2 ; il n'y a aucun équilibre en stratégies pures."},
test:"Explique pourquoi, dans le dilemme du prisonnier, les deux joueurs trahissent alors qu'ils gagneraient plus à coopérer.",
info:"Enchères de publicité en ligne, protocoles réseau, IA de poker, réseaux génératifs adverses (GAN).",
essai:"Choisis un jeu : les cases jaunes sont les équilibres de Nash en stratégies pures. La courbe donne le gain espéré du joueur 1 pour chacune de ses actions, selon la probabilité q que le joueur 2 joue sa première action.",
demo(b,M){
  const G={p:['Dilemme du prisonnier',['Coopérer','Trahir'],[[[3,3],[0,5]],[[5,0],[1,1]]]],c:['Chasse au cerf',['Cerf','Lièvre'],[[[4,4],[0,3]],[[3,0],[3,3]]]],h:['Poule mouillée',['Dévier','Foncer'],[[[0,0],[-1,1]],[[1,-1],[-10,-10]]]],m:['Jeu des pièces',['Pile','Face'],[[[1,-1],[-1,1]],[[-1,1],[1,-1]]]]};let k='p';
  M.seg(b,Object.entries(G).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const tb=M.html(b);const Q=M.slider(b,{label:'Probabilité q que le joueur 2 joue sa 1ʳᵉ action',min:0,max:1,step:0.01,val:0.5,fmt:v=>M.F(v,2)},up);
  const ev=(i,q)=>{const P=G[k][2];return q*P[i][0][0]+(1-q)*P[i][1][0]};
  const ym=()=>{const P=G[k][2].flat().map(c=>c[0]);return[Math.min(...P)-0.5,Math.max(...P)+0.5]};
  const pl=M.plot(b,{x:[0,1],y:ym,xs:0.25,ys:()=>k==='h'?2:1,h:220},g=>{const A=G[k][1];return g.path(q=>ev(0,q),0,1,2,'var(--B)',3)+g.path(q=>ev(1,q),0,1,2,'var(--R)',3)+g.vline(Q.v,'var(--ink)',2,'')+(()=>{const v0=ev(0,0.97),v1=ev(1,0.97);return g.text(0.97,v0,A[0],'end','var(--B)',v0>=v1?-8:18)+g.text(0.97,v1,A[1],'end','var(--R)',v1>v0?-8:18)})()});
  const[k1,k2,k3]=M.kf(b,['Équilibres purs','Équilibre mixte','Meilleure réponse du joueur 1']);
  function up(){const[,A,P]=G[k],nash=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++){if(P[i][j][0]>=P[1-i][j][0]&&P[i][j][1]>=P[i][1-j][1])nash.push([i,j])}tb.innerHTML=`<table class="mt"><tr><th>J1 \\ J2</th>${A.map(a=>`<th>${a}</th>`).join('')}</tr>${A.map((a,i)=>`<tr><th>${a}</th>${[0,1].map(j=>`<td class="${nash.some(([x,y])=>x===i&&y===j)?'y':''}">(${P[i][j].map(v=>M.F(v,0)).join(' ; ')})</td>`).join('')}</tr>`).join('')}</table><p class="note">Dans chaque case : (gain du joueur 1 ; gain du joueur 2).</p>`;k1.textContent=nash.length?nash.map(([i,j])=>`${A[i]} / ${A[j]}`).join(', '):'aucun';const a=P.map(r=>r.map(c=>c[0])),bb=P.map(r=>r.map(c=>c[1])),qd=a[0][0]-a[0][1]-a[1][0]+a[1][1],pd=bb[0][0]-bb[1][0]-bb[0][1]+bb[1][1],q=qd?(a[1][1]-a[0][1])/qd:NaN,p=pd?(bb[1][1]-bb[1][0])/pd:NaN;k2.textContent=q>0&&q<1&&p>0&&p<1?`J1 : ${M.F(p,2)} ; J2 : ${M.F(q,2)}`:'aucun';const e0=ev(0,Q.v),e1=ev(1,Q.v);k3.textContent=Math.abs(e0-e1)<1e-9?'indifférent':e0>e1?A[0]:A[1];pl.redraw()}
  up();
}});

addFiche({id:'op-control',
phrase:"Le contrôle optimal cherche comment piloter un système au cours du temps (une voiture, une fusée) pour atteindre un but au meilleur coût.",
idee:"Pontryagin et son équipe (1956) établissent le principe du maximum : à chaque instant, la commande optimale maximise une certaine fonction, le hamiltonien. Bellman (1953) propose en parallèle la programmation dynamique : décider au mieux maintenant, en supposant qu'on décidera au mieux ensuite. Pour aller d'un arrêt à un autre en un temps minimal avec une accélération limitée, la réponse est « tout ou rien » : accélérer à fond, puis freiner à fond.",
essentiel:["Un état (position, vitesse), une commande limitée (accélération), un coût à minimiser (temps, énergie).","Principe du maximum de Pontryagin : la commande optimale maximise le hamiltonien à chaque instant ; elle est souvent « tout ou rien ».","Programmation dynamique de Bellman : la fin d'une stratégie optimale est elle-même optimale."],
resultats:[["Temps minimal","Pour parcourir D d'un arrêt à un arrêt avec |a| ≤ aₘₐₓ, on bascule à t = √(D/aₘₐₓ) : temps total 2√(D/aₘₐₓ)."],["Équation de Bellman","V(x) = min sur u de [coût(x, u) + V(état suivant)]."],["Commande LQR","Pour un système linéaire et un coût quadratique, la commande optimale est une rétroaction linéaire u = −Kx."]],
exo:{q:"Une voiture accélère et freine à 2 m/s² au plus. Quel est le temps minimal pour parcourir 100 m d'un arrêt à un arrêt ?",a:"Bascule à t = √(100/2) ≈ 7,07 s ; temps total ≈ 14,1 s, avec une vitesse maximale d'environ 14,1 m/s."},
test:"Explique pourquoi la voiture s'arrête avant le but si l'on bascule vers le freinage trop tôt.",
info:"Atterrissage des fusées réutilisables, robotique, pilotes automatiques ; l'apprentissage par renforcement est une forme de programmation dynamique.",
essai:"Une voiture doit parcourir 100 m et s'arrêter pile au but. Règle l'instant où elle passe de l'accélération maximale au freinage maximal : trop tôt, elle s'arrête avant ; trop tard, elle dépasse.",
demo(b,M){
  const A=M.slider(b,{label:'Accélération maximale',min:1,max:5,step:0.5,val:2,fmt:v=>M.F(v,1)+' m/s²'},up),Ts=M.slider(b,{label:'Instant de bascule vers le freinage',min:1,max:12,step:0.05,val:5,fmt:v=>M.F(v,2)+' s'},up);
  const pos=t=>{const a=A.v,s=Ts.v;return t<=s?a*t*t/2:t<=2*s?a*s*s/2+a*s*(t-s)-a*(t-s)**2/2:a*s*s},vel=t=>{const a=A.v,s=Ts.v;return t<=s?a*t:t<=2*s?a*s-a*(t-s):0};
  M.note(b,'Position (m) :','cap');
  const p1=M.plot(b,{x:[0,24],y:[0,150],xs:4,ys:25,h:180},g=>{const s=Math.sqrt(100/A.v);return g.hline(100,'var(--Y)',3,'')+g.path(t=>Math.min(150,pos(t)),0,24,300,'var(--R)',3)+g.path(t=>t<=s?A.v*t*t/2:t<=2*s?100-A.v*(2*s-t)**2/2:100,0,24,300,'var(--B)',2,'stroke-dasharray="6 4"')});
  M.note(b,'Vitesse (m/s) :','cap');
  const p2=M.plot(b,{x:[0,24],y:[0,30],xs:4,ys:10,h:140},g=>g.path(vel,0,24,300,'var(--R)',3));
  M.note(b,'Rouge : ta stratégie. Pointillés bleus : la stratégie optimale. Jaune : le but.');
  const w=M.row(b);M.btn(w,'Bascule optimale',()=>Ts.set(Math.round(Math.sqrt(100/A.v)*20)/20));
  const[k1,k2,k3]=M.kf(b,['Point d\'arrêt','Temps total','Temps minimal possible']);
  function up(){const x=A.v*Ts.v*Ts.v,e=x-100;k1.textContent=M.F(x,1)+' m'+(Math.abs(e)<0.5?' : pile au but':e<0?` (${M.F(-e,1)} m trop court)`:` (${M.F(e,1)} m trop loin)`);k2.textContent=M.F(2*Ts.v,2)+' s';k3.textContent=M.F(2*Math.sqrt(100/A.v),2)+' s';p1.redraw();p2.redraw()}
  up();
}});
