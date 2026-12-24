/* Fiches complètes : Analyse réelle. Chaque fiche : phrase, idee, essentiel (80/20), resultats, exo, test, info, essai, demo(box, M). */

addFiche({id:'an-fonc',
phrase:"Une fonction, c'est une machine : tu mets un nombre, elle en ressort un autre, toujours le même pour la même entrée.",
idee:"Au XVIIᵉ siècle, on décide de traiter la relation elle-même comme un objet : une règle f qui associe à chaque x une seule valeur f(x). Avec le repère de Descartes, cette règle devient une courbe qu'on lit d'un coup d'œil.",
essentiel:["Une fonction associe à chaque entrée <b>une seule</b> sortie. Son domaine, c'est l'ensemble des entrées permises.","La courbe se lit comme un relief : où elle monte, où elle descend, où elle culmine, où elle coupe l'axe.","Cinq familles couvrent l'essentiel des modèles : affines, puissances, inverse, exponentielle et logarithme, sinus et cosinus."],
resultats:[["Fonction affine","f(x) = ax + b a pour courbe une droite de pente a."],["Composition","(g ∘ f)(x) = g(f(x)) : on enchaîne deux machines."],["Réciproque","Si f est une bijection, f⁻¹ défait ce que fait f ; sa courbe est la symétrique de celle de f par rapport à la droite y = x."]],
exo:{q:"Un taxi facture 4 € de prise en charge puis 1,50 € par kilomètre. Écris le prix f(x) pour x kilomètres, puis calcule f(12).",a:"f(x) = 1,5x + 4, une fonction affine de pente 1,5. Donc f(12) = 18 + 4 = 22 €."},
test:"Explique pourquoi un cercle entier n'est pas la courbe d'une fonction de x.",
info:"Une fonction pure, en programmation : même entrée, même sortie, aucun effet de bord.",
essai:"Choisis une fonction et déplace l'entrée x. Regarde ce qui arrive à √x quand x devient négatif, et à 1/x en 0.",
demo(b,M){
  const FN={aff:['2x + 1',x=>2*x+1],car:['x²',x=>x*x],inv:['1/x',x=>x===0?NaN:1/x],rac:['√x',x=>x<0?NaN:Math.sqrt(x)],sin:['sin x',x=>Math.sin(x)]};
  let k='car';
  M.seg(b,Object.keys(FN).map(a=>[a,'f(x) = '+FN[a][0]]),k,v=>{k=v;up()});
  const p=M.plot(b,{x:[-4,4],y:[-3,6],xs:1,ys:1,h:260},g=>{const f=FN[k][1],x=s.v,y=f(x);let o=g.path(f,-4,4,400);if(isFinite(y))o+=g.line(x,0,x,y,'var(--mut)',1.5,'stroke-dasharray="4 4"')+g.line(0,y,x,y,'var(--mut)',1.5,'stroke-dasharray="4 4"')+g.dot(x,y);return o});
  const s=M.slider(b,{label:'Entrée x',min:-4,max:4,step:0.1,val:1.5,fmt:v=>M.F(v,1)},up);
  const o=M.out(b);
  function up(){const f=FN[k][1],x=s.v,y=f(x);o.textContent=isFinite(y)?`Sortie : f(${M.F(x,1)}) = ${M.F(y,3)}`:`f(${M.F(x,1)}) n'existe pas : ${k==='rac'?"pas de racine carrée d'un nombre négatif":'on ne divise pas par 0'}`;p.redraw()}
  up();
}});

addFiche({id:'an-suites',
phrase:"Une suite, c'est une liste de nombres fabriqués étape par étape : chaque terme se calcule à partir du précédent.",
idee:"On donne un nom à chaque étape (u₀, u₁, u₂…) et une règle pour passer de l'une à la suivante. Deux règles simples couvrent énormément de situations : ajouter toujours la même quantité, ou multiplier toujours par le même nombre.",
essentiel:["Arithmétique : on ajoute r à chaque étape, uₙ = u₀ + n·r. Croissance en ligne droite.","Géométrique : on multiplie par q à chaque étape, uₙ = u₀·qⁿ. Explosion si q > 1, extinction si 0 < q < 1.","Une récurrence uₙ₊₁ = f(uₙ), c'est exactement une boucle d'algorithme."],
resultats:[["Somme géométrique","1 + q + q² + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q) pour q ≠ 1."],["Somme des entiers","1 + 2 + … + n = n(n + 1)/2."],["Convergence monotone","Une suite croissante et majorée converge."]],
exo:{q:"1 000 € sont placés à 3 % d'intérêts composés par an. Combien y a-t-il au bout de 10 ans ?",a:"C'est une suite géométrique de raison 1,03 : u₁₀ = 1 000 × 1,03¹⁰ ≈ 1 343,92 €."},
test:"Explique pourquoi des intérêts composés finissent toujours par dépasser des intérêts simples, quel que soit le taux.",
info:"Boucles, algorithmes itératifs, suite de Fibonacci, coût des algorithmes récursifs.",
essai:"On place 1 000 €. Monte le taux et la durée : regarde l'écart se creuser entre ajouter (bleu) et multiplier (rouge).",
demo(b,M){
  const S=k=>1000*(1+r.v/100*k),G=k=>1000*(1+r.v/100)**k;
  const p=M.plot(b,{x:()=>[-0.8,n.v+0.8],y:()=>[0,G(n.v)*1.1],xs:()=>n.v>20?10:5,ys:()=>M.nice(G(n.v)*1.1/4),h:250,L:60,yf:v=>M.F(v,0)},g=>{let o='';for(let k=0;k<=n.v;k++)o+=g.rect(k-0.42,0,0.4,S(k),'var(--B)',.9)+g.rect(k+0.02,0,0.4,G(k),'var(--R)',.9);return o});
  const r=M.slider(b,{label:'Taux annuel',min:0.5,max:15,step:0.5,val:5,fmt:v=>M.F(v,1)+' %'},up);
  const n=M.slider(b,{label:'Durée',min:1,max:40,step:1,val:20,fmt:v=>v+' ans'},up);
  const o=M.out(b);
  M.note(b,'Bleu : on ajoute chaque année 1 000 × taux (suite arithmétique). Rouge : on multiplie chaque année par 1 + taux (suite géométrique).');
  function up(){o.innerHTML=`Après ${n.v} ans : <span style="color:var(--bt)">${M.F(S(n.v),0)} €</span> en ajoutant, <span style="color:var(--rt)">${M.F(G(n.v),0)} €</span> en multipliant.`;p.redraw()}
  up();
}});

addFiche({id:'an-lim',
phrase:"Une limite, c'est la valeur dont on s'approche autant qu'on veut, sans forcément jamais l'atteindre.",
idee:"Au XIXᵉ siècle, Cauchy puis Weierstrass remplacent les « infiniment petits » par un défi. « uₙ tend vers L » veut dire : quelle que soit la marge ε qu'on impose, à partir d'un certain rang N, tous les termes restent à moins de ε de L. Plus d'infini mystérieux, seulement des inégalités.",
essentiel:["La définition est un jeu : tu choisis ε, je dois trouver N. Si je gagne à tous les coups, la limite existe.","Limites de référence : 1/n → 0 ; qⁿ → 0 si |q| < 1 ; et la hiérarchie ln n ≪ nᵃ ≪ eⁿ.","Les formes indéterminées (∞ − ∞, 0 × ∞, ∞/∞, 0/0) se lèvent en factorisant par le terme qui domine."],
resultats:[["Théorème des gendarmes","Si aₙ ≤ uₙ ≤ bₙ et si aₙ et bₙ tendent vers L, alors uₙ tend vers L."],["Opérations","Les limites de sommes, produits et quotients (dénominateur non nul) se calculent à partir des limites de chaque morceau."],["Croissances comparées","(ln n)ᵃ / nᵇ → 0 et nᵇ / eⁿ → 0 pour a, b > 0."]],
exo:{q:"Calcule la limite de (3n² + n) / (n² − 5) quand n tend vers l'infini.",a:"On factorise par n² en haut et en bas : (3 + 1/n) / (1 − 5/n²) → 3/1 = 3."},
test:"Explique avec la bande jaune ce que veut dire « uₙ tend vers 1 », sans écrire un seul symbole.",
info:"Convergence d'un algorithme itératif et critère d'arrêt « |xₙ₊₁ − xₙ| < ε ».",
essai:"Les points sont les termes de uₙ = 1 + (−1)ⁿ/n. Rétrécis la bande ε : il faut aller plus loin, mais on trouve toujours un rang N.",
demo(b,M){
  const u=n=>1+(-1)**n/n,NM=60,Nof=e=>Math.floor(1/e+1e-9)+1;
  const p=M.plot(b,{x:[0,NM+1],y:[0,2.1],xs:10,ys:0.5,h:250},g=>{const eps=e.v,N=Nof(eps);let o=g.band(1-eps,1+eps)+g.hline(1);if(N<=NM)o+=g.vline(N,'var(--ink)',1.5,'');for(let k=1;k<=NM;k++)o+=g.dot(k,u(k),k>=N?'var(--B)':'var(--R)',3.6);return [o,N<=NM?g.text(N,2.02,'N = '+N,'start','var(--ink)',4,5):'']});
  const e=M.slider(b,{label:'Marge ε',min:0.02,max:0.5,step:0.01,val:0.1,fmt:v=>M.F(v,2)},up);
  const o=M.out(b);
  function up(){const N=Nof(e.v);o.textContent=`À partir du rang N = ${N}, tous les termes restent à moins de ${M.F(e.v,2)} de 1.`;p.redraw()}
  up();
}});

addFiche({id:'an-cont',
phrase:"Une fonction continue, c'est une courbe qu'on trace sans lever le crayon.",
idee:"Bolzano (1817) puis Cauchy définissent la continuité avec les limites : f est continue en a si f(x) s'approche de f(a) quand x s'approche de a. On peut alors démontrer ce qui semblait évident, comme le fait qu'une courbe qui passe de sous l'axe à au-dessus doit le croiser.",
essentiel:["Continue = pas de saut : f(x) tend vers f(a) quand x tend vers a.","Valeurs intermédiaires : si f est continue et change de signe sur [a, b], elle s'annule entre a et b. C'est la garantie d'existence la plus utilisée.","Sur un segment [a, b], une fonction continue atteint son minimum et son maximum."],
resultats:[["Valeurs intermédiaires","f continue sur [a, b] prend toutes les valeurs comprises entre f(a) et f(b)."],["Bornes atteintes","f continue sur [a, b] est bornée et atteint ses bornes."],["Stabilité","Sommes, produits et composées de fonctions continues sont continues."]],
exo:{q:"Montre que l'équation x⁵ + x − 1 = 0 a une solution entre 0 et 1.",a:"f(x) = x⁵ + x − 1 est continue, f(0) = −1 < 0 et f(1) = 1 > 0. Par le théorème des valeurs intermédiaires, f s'annule quelque part entre 0 et 1."},
test:"Explique pourquoi le théorème ne marche plus si la courbe a un saut.",
info:"C'est la garantie qui rend correcte la recherche d'une racine par dichotomie.",
essai:"Déplace a et b pour encadrer une racine, puis passe en mode « avec un saut » : les signes changent, mais la courbe ne croise plus l'axe.",
demo(b,M){
  const fc=x=>x**3-2*x-1,fj=x=>x<0.5?-1.5+0.4*x:1+0.4*x;let k='c';
  const f=x=>(k==='c'?fc:fj)(x);
  M.seg(b,[['c','Fonction continue'],['j','Avec un saut']],k,v=>{k=v;up()});
  const roots=(a,c)=>{const R=[];let px=a,py=f(a);for(let i=1;i<=600;i++){const x=a+(c-a)*i/600,y=f(x);if(py===0)R.push(px);else if(py*y<0&&k==='c'){let l=px,h=x;for(let j=0;j<40;j++){const m=(l+h)/2;if(f(l)*f(m)<=0)h=m;else l=m}R.push((l+h)/2)}px=x;py=y}return R};
  const p=M.plot(b,{x:[-2.5,2.5],y:[-5,5],xs:1,ys:1,h:250},g=>{const a=Math.min(A.v,B.v),c=Math.max(A.v,B.v);let o=g.vband(a,c)+(k==='c'?g.path(fc):g.path(fj,-2.5,0.4999)+g.path(fj,0.5,2.5));roots(a,c).forEach(x=>{o+=g.dot(x,0,'var(--Y)',7)});o+=g.dot(a,f(a),f(a)<0?'var(--B)':'var(--R)',6)+g.dot(c,f(c),f(c)<0?'var(--B)':'var(--R)',6);return o});
  const A=M.slider(b,{label:'Borne a',min:-2.5,max:2.5,step:0.05,val:-0.5,fmt:v=>M.F(v,2)},up);
  const B=M.slider(b,{label:'Borne b',min:-2.5,max:2.5,step:0.05,val:2,fmt:v=>M.F(v,2)},up);
  const o=M.out(b,'big');
  function up(){const a=Math.min(A.v,B.v),c=Math.max(A.v,B.v),fa=f(a),fb=f(c),R=roots(a,c);
    o.textContent=fa*fb<0?(k==='c'?`f(a) = ${M.F(fa,2)} et f(b) = ${M.F(fb,2)} sont de signes contraires : la courbe traverse forcément l'axe. Racine trouvée : x ≈ ${R.map(x=>M.F(x,3)).join(' ; ')}.`:"Les signes changent, mais la courbe saute par-dessus l'axe sans le toucher : sans continuité, aucune garantie."):fa*fb>0?"f(a) et f(b) ont le même signe : le théorème ne dit rien. Il peut y avoir zéro racine, ou plusieurs.":"Une des bornes est déjà une racine.";p.redraw()}
  up();
}});

addFiche({id:'an-deriv',
phrase:"Le compteur de ton vélo indique ta vitesse maintenant, pas ta moyenne sur le trajet. La dérivée, c'est ce compteur, pour n'importe quelle quantité qui change.",
idee:"On calcule la pente moyenne entre a et a + h, puis on fait tendre h vers 0 : f′(a) = lim (f(a + h) − f(a)) / h. La sécante se colle alors à la tangente. Newton et Leibniz l'utilisent dès les années 1670 ; Cauchy la rend rigoureuse 150 ans plus tard.",
essentiel:["f′(a) est la pente de la tangente en a : le taux de variation instantané.","Le signe de f′ donne les variations (f′ > 0 : f monte). f′(a) = 0 signale un sommet ou un creux possible.","Six dérivées (xⁿ, eˣ, ln x, sin, cos, 1/x) et trois règles (somme, produit, composée) font 80 % des calculs."],
resultats:[["Règle de la chaîne","(g ∘ f)′(x) = g′(f(x)) · f′(x)."],["Accroissements finis","f(b) − f(a) = f′(c)(b − a) pour un certain c entre a et b."],["Monotonie","f′ ≥ 0 sur un intervalle ⇒ f est croissante sur cet intervalle."]],
exo:{q:"Dérive f(x) = x³ − 6x² + 9x + 1 et trouve où f est croissante.",a:"f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3). f′ est positive hors de ]1, 3[ : f croît sur ]−∞, 1] et sur [3, +∞[, et décroît sur [1, 3]."},
test:"Explique pourquoi la dérivée vaut 0 tout en haut d'une colline.",
info:"La rétropropagation des réseaux de neurones et la différentiation automatique (PyTorch, JAX).",
essai:"Réduis l'écart h : la sécante rouge se colle à la tangente bleue, et sa pente rejoint f′(a).",
demo(b,M){
  const f=x=>0.4*x**3-1.2*x+1,df=x=>1.2*x*x-1.2;
  const p=M.plot(b,{x:[-3,3],y:[-4,6],xs:1,ys:2,h:260},g=>{const a=A.v,hh=H.v,m=(f(a+hh)-f(a))/hh;return g.path(f)+g.line(-3,f(a)+df(a)*(-3-a),3,f(a)+df(a)*(3-a),'var(--B)',2,'stroke-dasharray="6 4"')+g.line(-3,f(a)+m*(-3-a),3,f(a)+m*(3-a),'var(--R)',2.5)+g.dot(a+hh,f(a+hh),'var(--R)',6)+g.dot(a,f(a),'var(--ink)',7)});
  const A=M.slider(b,{label:'Point a',min:-2.5,max:2.5,step:0.05,val:1.4,fmt:v=>M.F(v,2)},up);
  const H=M.slider(b,{label:'Écart h',min:0.01,max:2,step:0.01,val:1.5,fmt:v=>M.F(v,2)},up);
  const [k1,k2,k3]=M.kf(b,['Pente de la sécante','Dérivée f′(a)','Écart']);
  M.note(b,'f(x) = 0,4x³ − 1,2x + 1. Rouge : la sécante entre a et a + h. Bleu pointillé : la tangente en a.');
  function up(){const a=A.v,m=(f(a+H.v)-f(a))/H.v;k1.textContent=M.F(m,3);k2.textContent=M.F(df(a),3);k3.textContent=M.F(m-df(a),3);p.redraw()}
  up();
}});

addFiche({id:'an-integ',
phrase:"L'intégrale, c'est l'aire sous une courbe : on la remplit de bandes très fines, et on les additionne.",
idee:"On découpe [a, b] en n bandes, on remplace chaque bande par un rectangle, on additionne, puis on fait tendre n vers l'infini. Archimède le faisait déjà pour la parabole ; Riemann en donne la définition générale en 1854.",
essentiel:["∫<sub>a</sub><sup>b</sup> f(x) dx est l'aire signée entre la courbe et l'axe : comptée négativement sous l'axe.","C'est une accumulation : vitesse → distance, débit → volume, densité → probabilité.","En pratique on ne découpe pas : on calcule avec une primitive (théorème fondamental), plus l'intégration par parties et le changement de variable."],
resultats:[["Linéarité","∫(αf + βg) = α∫f + β∫g."],["Relation de Chasles","∫<sub>a</sub><sup>b</sup> f + ∫<sub>b</sub><sup>c</sup> f = ∫<sub>a</sub><sup>c</sup> f."],["Intégration par parties","∫<sub>a</sub><sup>b</sup> u′v = [uv]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> uv′."]],
exo:{q:"Une voiture accélère : sa vitesse vaut v(t) = 2t m/s. Quelle distance parcourt-elle pendant les 10 premières secondes ?",a:"Distance = ∫<sub>0</sub><sup>10</sup> 2t dt = [t²]<sub>0</sub><sup>10</sup> = 100 m. C'est l'aire d'un triangle de base 10 et de hauteur 20."},
test:"Explique pourquoi les rectangles pris au milieu se trompent beaucoup moins que ceux pris à gauche.",
info:"Intégration numérique, calcul de probabilités, rendu 3D (la lumière reçue par une surface est une intégrale).",
essai:"Augmente le nombre de rectangles et compare les deux méthodes : l'écart avec l'aire exacte fond.",
demo(b,M){
  const f=x=>0.5*x*x+1;let md='g';
  M.seg(b,[['g','Rectangles à gauche'],['m','Rectangles au milieu']],md,v=>{md=v;up()});
  const sum=()=>{const n=N.v,w=Bb.v/n;let s=0;for(let i=0;i<n;i++)s+=w*f(i*w+(md==='m'?w/2:0));return s};
  const p=M.plot(b,{x:[0,4.2],y:[0,10],xs:1,ys:2,h:250,L:36},g=>{const n=N.v,w=Bb.v/n;let o='';for(let i=0;i<n;i++)o+=g.rect(i*w,0,w,f(i*w+(md==='m'?w/2:0)),'var(--B)',.3,'var(--B)');return o+g.path(f,0,4.2)+g.vline(Bb.v)});
  const N=M.slider(b,{label:'Nombre de rectangles',min:1,max:50,step:1,val:6},up);
  const Bb=M.slider(b,{label:'Borne b',min:1,max:4,step:0.5,val:3,fmt:v=>M.F(v,1)},up);
  const [k1,k2,k3]=M.kf(b,['Somme des rectangles','Aire exacte','Écart']);
  M.note(b,'f(x) = x²/2 + 1, aire exacte entre 0 et b : b³/6 + b.');
  function up(){const s=sum(),ex=Bb.v**3/6+Bb.v;k1.textContent=M.F(s,3);k2.textContent=M.F(ex,3);k3.textContent=M.F(s-ex,3);p.redraw()}
  up();
}});

addFiche({id:'an-exp',
phrase:"L'exponentielle, c'est ce qui double, puis redouble, à intervalles réguliers. Le logarithme répond à la question inverse : combien de doublements faut-il ?",
idee:"En 1614, Napier publie des tables de logarithmes : ln(ab) = ln a + ln b, donc une multiplication devient une addition, et les astronomes gagnent des mois de calcul. L'exponentielle fait l'inverse : elle transforme les additions en multiplications. Euler la relie au nombre e ≈ 2,718.",
essentiel:["Croissance exponentielle = taux constant : chaque période multiplie par le même facteur, donc le temps de doublement est constant.","e<sup>a+b</sup> = eᵃ·eᵇ et ln(ab) = ln a + ln b : l'une transforme + en ×, l'autre × en +.","Temps de doublement : T = ln 2 ÷ ln(1 + r), environ 72 ÷ (taux en %). C'est la règle de 72."],
resultats:[["Équation caractéristique","exp est la seule fonction égale à sa dérivée et valant 1 en 0."],["Réciprocité","ln(eˣ) = x pour tout x, et e<sup>ln y</sup> = y pour y > 0."],["Croissances comparées","ln x ≪ xᵃ ≪ eˣ quand x tend vers +∞."]],
exo:{q:"Combien de fois faut-il couper en deux une liste triée d'un million d'éléments pour isoler un seul élément ?",a:"Il faut k avec 2ᵏ ≥ 10⁶, soit k ≥ log₂(10⁶) ≈ 19,9 : 20 étapes. C'est pour ça que la recherche dichotomique est en O(log n)."},
test:"Explique pourquoi une épidémie qui double chaque semaine paraît calme, puis explose d'un coup.",
info:"Complexité en O(log n), entropie, échelles logarithmiques, décroissance du taux d'apprentissage.",
essai:"On part de 1 000. Change le taux : les points rouges marquent chaque doublement, toujours espacés du même temps.",
demo(b,M){
  const V=t=>1000*(1+R.v/100)**t,Tm=()=>Math.log(2)/Math.log(1+R.v/100);
  const p=M.plot(b,{x:[0,40],y:()=>[0,V(40)*1.05],xs:10,ys:()=>M.nice(V(40)*1.05/4),h:250,L:64,yf:v=>M.F(v,0)},g=>{let o=g.path(V,0,40),d='';const T=Tm();for(let k=1;k*T<=40;k++){o+=g.line(k*T,0,k*T,V(k*T),'var(--mut)',1.2,'stroke-dasharray="3 4"')+g.dot(k*T,V(k*T),'var(--R)',5)}return o});
  const R=M.slider(b,{label:'Taux de croissance',min:1,max:15,step:0.5,val:7,fmt:v=>M.F(v,1)+' % par an'},up);
  const o=M.out(b);
  function up(){const T=Tm();o.textContent=`À ${M.F(R.v,1)} % par an, la valeur double tous les ${M.F(T,1)} ans (règle de 72 : ${M.F(72/R.v,1)} ans). En 40 ans, elle est multipliée par ${M.F((1+R.v/100)**40,1)}.`;p.redraw()}
  up();
}});

addFiche({id:'an-tfa',
phrase:"Si tu connais le débit d'un robinet à chaque instant, tu sais combien d'eau contient la baignoire. Et en regardant le niveau monter, tu retrouves le débit.",
idee:"Newton et Leibniz découvrent que l'aire F(x) accumulée sous f entre 0 et x a pour dérivée f(x) elle-même. Calculer une aire revient donc à trouver une fonction dont la dérivée est f, une primitive : ∫<sub>a</sub><sup>b</sup> f = F(b) − F(a).",
essentiel:["Dériver l'aire accumulée redonne la fonction : F′ = f.","Pour intégrer, on cherche une primitive F, puis on calcule F(b) − F(a).","Dériver et intégrer sont deux opérations inverses, comme multiplier et diviser."],
resultats:[["Théorème fondamental","Si f est continue, F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt est dérivable et F′ = f."],["Calcul d'intégrale","∫<sub>a</sub><sup>b</sup> f = F(b) − F(a) pour toute primitive F de f."],["Primitives usuelles","xⁿ → xⁿ⁺¹/(n + 1) ; 1/x → ln|x| ; eˣ → eˣ ; cos → sin ; sin → −cos."]],
exo:{q:"Calcule ∫<sub>0</sub><sup>π</sup> sin t dt.",a:"Une primitive de sin est −cos : [−cos t]<sub>0</sub><sup>π</sup> = −cos π + cos 0 = 1 + 1 = 2."},
test:"Explique pourquoi la courbe du bas est au plus haut exactement quand la courbe du haut repasse par 0.",
info:"Sommes cumulées (prefix sums) et différences finies : la même dualité, en discret.",
essai:"Fais glisser x : la pente de la courbe du bas (le niveau) est toujours égale à la hauteur de la courbe du haut (le débit).",
demo(b,M){
  const f=Math.sin,F=x=>1-Math.cos(x);
  M.note(b,'En haut : le débit f(t) = sin t, et l\'aire accumulée de 0 à x (comptée en négatif sous l\'axe).','cap');
  const p1=M.plot(b,{x:[0,6.4],y:[-1.3,1.3],xs:1,ys:1,h:165},g=>g.area(t=>Math.max(0,f(t)),0,X.v,'var(--B)',.35)+g.area(t=>Math.min(0,f(t)),0,X.v,'var(--R)',.35)+g.path(f,0,6.4)+g.vline(X.v)+g.dot(X.v,f(X.v),'var(--ink)',5));
  M.note(b,'En bas : le niveau F(x), c\'est-à-dire l\'aire accumulée, et sa tangente en rouge.','cap');
  const p2=M.plot(b,{x:[0,6.4],y:[-0.2,2.3],xs:1,ys:1,h:165},g=>{const x=X.v;return g.path(F,0,6.4)+g.line(x-0.9,F(x)-0.9*f(x),x+0.9,F(x)+0.9*f(x),'var(--R)',3)+g.vline(x)+g.dot(x,F(x))});
  const X=M.slider(b,{label:'Position x',min:0,max:6.28,step:0.02,val:2,fmt:v=>M.F(v,2)},up);
  const [k1,k2]=M.kf(b,['Aire accumulée F(x)','Pente de F = f(x)']);
  function up(){k1.textContent=M.F(F(X.v),3);k2.textContent=M.F(f(X.v),3);p1.redraw();p2.redraw()}
  up();
}});

addFiche({id:'an-taylor',
phrase:"Près d'un point, une courbe compliquée ressemble à une droite, puis à une parabole, puis à des polynômes de plus en plus fidèles.",
idee:"Taylor (1715) et Maclaurin montrent qu'on peut reconstruire une fonction à partir de ses dérivées en un point : f(a + h) ≈ f(a) + f′(a)h + f″(a)h²/2 + … Chaque terme ajouté corrige l'erreur laissée par le précédent.",
essentiel:["Ordre 1 = la tangente ; ordre 2 = la parabole qui colle le mieux ; et ainsi de suite.","Cinq développements usuels suffisent presque toujours : eˣ, sin x, cos x, ln(1 + x), (1 + x)ᵃ.","Pour une limite indéterminée, on remplace chaque fonction par son développement et on garde le terme dominant."],
resultats:[["Taylor-Young","f(a + h) = f(a) + f′(a)h + … + f⁽ⁿ⁾(a)hⁿ/n! + o(hⁿ)."],["Taylor-Lagrange","Si |f⁽ⁿ⁺¹⁾| ≤ M, l'erreur est au plus M·|h|ⁿ⁺¹/(n + 1)!."],["Unicité","Un développement limité, quand il existe, est unique."]],
exo:{q:"Calcule la limite de (sin x − x)/x³ quand x tend vers 0.",a:"sin x = x − x³/6 + o(x³), donc (sin x − x)/x³ = −1/6 + o(1), qui tend vers −1/6."},
test:"Explique pourquoi le développement de ln(1 + x) ne marche plus au-delà de x = 1, même avec beaucoup de termes.",
info:"Les bibliothèques mathématiques calculent sin, exp ou log avec des polynômes d'approximation de ce type.",
essai:"Monte l'ordre : le polynôme rouge épouse la courbe de plus en plus loin. Essaie ln(1 + x) au-delà de 1.",
demo(b,M){
  const fa=k=>{let r=1;for(let i=2;i<=k;i++)r*=i;return r};
  const FN={exp:['eˣ',Math.exp,(x,n)=>{let s=0;for(let k=0;k<=n;k++)s+=x**k/fa(k);return s},[-2,8]],sin:['sin x',Math.sin,(x,n)=>{let s=0;for(let k=1;k<=n;k+=2)s+=(-1)**((k-1)/2)*x**k/fa(k);return s},[-2.5,2.5]],ln:['ln(1 + x)',x=>x>-1?Math.log(1+x):NaN,(x,n)=>{let s=0;for(let k=1;k<=n;k++)s+=(-1)**(k+1)*x**k/k;return s},[-3,3]]};
  let k='exp';
  M.seg(b,Object.keys(FN).map(a=>[a,FN[a][0]]),k,v=>{k=v;up()});
  const p=M.plot(b,{x:[-4,4],y:()=>FN[k][3],xs:1,ys:1,h:260},g=>{const[,f,T]=FN[k],n=N.v;return g.path(f,-4,4,400)+g.path(x=>T(x,n),-4,4,400,'var(--R)',2.5)+g.vline(P.v)+g.dot(P.v,T(P.v,n),'var(--R)',6)+g.dot(P.v,f(P.v),'var(--ink)',6)});
  const N=M.slider(b,{label:'Ordre du polynôme',min:0,max:12,step:1,val:3},up);
  const P=M.slider(b,{label:'Point x',min:-3,max:3,step:0.1,val:1,fmt:v=>M.F(v,1)},up);
  const [k1,k2,k3]=M.kf(b,['Vraie valeur','Polynôme','Erreur']);
  function up(){const[,f,T]=FN[k],x=P.v,v=f(x),t=T(x,N.v);k1.textContent=M.F(v,4);k2.textContent=M.F(t,4);k3.textContent=isFinite(v)?M.F(t-v,4):'—';p.redraw()}
  up();
}});

addFiche({id:'an-series',
phrase:"Une série, c'est une addition qui ne s'arrête jamais. Parfois le total se stabilise, parfois il grimpe sans fin.",
idee:"On ne parle pas directement de la somme infinie : on regarde les sommes partielles Sₙ = u₁ + … + uₙ, et la série converge si Sₙ a une limite. Euler trouve ainsi en 1734 que 1 + 1/4 + 1/9 + … = π²/6.",
essentiel:["Converger = les sommes partielles ont une limite. Le terme général doit tendre vers 0, mais ça ne suffit pas : 1/n diverge.","Deux séries étalons : géométrique Σ qⁿ (converge si |q| < 1) et de Riemann Σ 1/nᵖ (converge si p > 1).","On compare aux étalons : si 0 ≤ uₙ ≤ vₙ et si Σ vₙ converge, alors Σ uₙ converge."],
resultats:[["Série géométrique","Σ qⁿ (n ≥ 0) = 1/(1 − q) si |q| < 1."],["Critère de d'Alembert","Si |uₙ₊₁/uₙ| tend vers ℓ < 1, la série converge absolument."],["Séries alternées","Si uₙ décroît vers 0, Σ (−1)ⁿuₙ converge."]],
exo:{q:"Que vaut 1/2 + 1/4 + 1/8 + 1/16 + … ?",a:"Série géométrique de premier terme 1/2 et de raison 1/2 : (1/2)/(1 − 1/2) = 1."},
test:"Explique pourquoi 1 + 1/2 + 1/3 + … dépasse n'importe quel nombre, alors que ses termes deviennent minuscules.",
info:"Analyse d'algorithmes : la série harmonique donne le coût moyen du tri rapide, environ 2n ln n comparaisons.",
essai:"Compare 1/n et 1/n² : l'une grimpe sans fin (lentement), l'autre se stabilise sur π²/6.",
demo(b,M){
  const SE={h:['1/n',n=>1/n,null,'',6.5],c:['1/n²',n=>1/(n*n),Math.PI**2/6,'π²/6',2],g:['1/2ⁿ',n=>0.5**n,1,'1',2],a:['(−1)ⁿ⁺¹/n',n=>(n%2?1:-1)/n,Math.LN2,'ln 2',2]};
  let k='h';
  M.seg(b,Object.keys(SE).map(a=>[a,'Σ '+SE[a][0]]),k,v=>{k=v;up()});
  const S=n=>{let s=0;for(let i=1;i<=n;i++)s+=SE[k][1](i);return s};
  const p=M.plot(b,{x:()=>[0,N.v+1],y:()=>[0,SE[k][4]],xs:()=>M.nice(N.v/4),ys:()=>SE[k][4]>3?1:0.5,h:250},g=>{let o='',s=0;const L=SE[k][2];if(L!=null)o+=g.hline(L,'var(--B)',2,'stroke-dasharray="6 4"');for(let i=1;i<=N.v;i++){s+=SE[k][1](i);o+=g.dot(i,s,'var(--R)',N.v>80?2.2:3.5)}return [o,L!=null?g.text(N.v+1,L,'limite '+SE[k][3],'end','var(--bt)',-8,-4):'']});
  const N=M.slider(b,{label:'Nombre de termes N',min:1,max:200,step:1,val:40},up);
  const o=M.out(b);
  function up(){const s=S(N.v),L=SE[k][2];o.textContent=L==null?`S = ${M.F(s,4)} : la somme grimpe sans fin, comme ln N + 0,577 (ici ${M.F(Math.log(N.v)+0.5772,4)}).`:`S = ${M.F(s,4)}, limite ${SE[k][3]} ≈ ${M.F(L,4)}, écart ${M.F(s-L,4)}.`;p.redraw()}
  up();
}});

addFiche({id:'an-unif',
phrase:"Quand des courbes s'approchent d'une courbe limite, elles peuvent le faire point par point, chacun à son rythme, ou toutes ensemble, d'un seul bloc.",
idee:"Cauchy affirme en 1821 qu'une limite de fonctions continues est continue ; Abel lui oppose un contre-exemple. Weierstrass introduit alors la convergence uniforme : l'écart maximal sup |fₙ − f| doit tendre vers 0. Avec elle, la continuité passe à la limite.",
essentiel:["Convergence simple : pour chaque x, fₙ(x) tend vers f(x). C'est faible : la continuité peut se perdre.","Convergence uniforme : sup |fₙ(x) − f(x)| tend vers 0. Toute la courbe finit dans un tube autour de f.","L'uniforme préserve la continuité et permet d'échanger limite et intégrale sur un segment."],
resultats:[["Continuité","Une limite uniforme de fonctions continues est continue."],["Intégration","Si fₙ → f uniformément sur [a, b], alors ∫ fₙ → ∫ f."],["Convergence normale","Si Σ sup |uₙ| converge, alors Σ uₙ converge uniformément."]],
exo:{q:"La suite fₙ(x) = x/n converge-t-elle uniformément vers 0 sur [0, 1] ? Et sur ℝ tout entier ?",a:"Sur [0, 1] : sup |x/n| = 1/n, qui tend vers 0 : oui. Sur ℝ : sup |x/n| est infini pour tout n : non, la convergence n'est que simple."},
test:"Explique pourquoi xⁿ converge vers une fonction qui saute en x = 1.",
info:"Une approximation uniforme garantit une erreur bornée partout, pas seulement aux points qu'on a testés.",
essai:"Avec xⁿ, monte n : la courbe s'écrase vers 0 sauf près de 1, et l'écart maximal reste 1. Passe à sin(nx)/n pour voir l'écart fondre.",
demo(b,M){
  let k='p';
  M.seg(b,[['p','fₙ(x) = xⁿ sur [0, 1]'],['s','fₙ(x) = sin(nx)/n']],k,v=>{k=v;up()});
  const p=M.plot(b,{x:()=>k==='p'?[0,1.05]:[0,6.4],y:()=>k==='p'?[-0.1,1.15]:[-1.1,1.1],xs:()=>k==='p'?0.2:1,ys:()=>k==='p'?0.2:0.5,h:250},g=>{const n=N.v;if(k==='p'){const xm=0.9**(1/n);return g.path(x=>0,0,0.999,2,'var(--ink)',2,'stroke-dasharray="6 4"')+g.dot(1,1,'var(--ink)',5)+g.path(x=>x**n,0,1,300,'var(--R)',2.5)+g.line(xm,0,xm,0.9,'var(--Y)',4)}return g.band(-1/n,1/n)+g.hline(0,'var(--ink)',2,'stroke-dasharray="6 4"')+g.path(x=>Math.sin(n*x)/n,0,6.4,500,'var(--R)',2.5)});
  const N=M.slider(b,{label:'n',min:1,max:50,step:1,val:5},up);
  const o=M.out(b);
  M.note(b,"Pointillés noirs : la fonction limite. En jaune : l'écart entre fₙ et la limite.");
  function up(){o.textContent=k==='p'?"Écart maximal sup |xⁿ − f(x)| = 1 pour tout n : il ne tend pas vers 0. Convergence seulement simple, et la limite saute en x = 1.":`Écart maximal = 1/n = ${M.F(1/N.v,3)}, qui tend vers 0 : toute la courbe entre dans le tube. Convergence uniforme.`;p.redraw()}
  up();
}});

addFiche({id:'an-entieres',
phrase:"Une série entière, c'est un polynôme qui ne s'arrête jamais : a₀ + a₁x + a₂x² + … Il marche dans une zone autour de 0, et plus du tout au-delà.",
idee:"Newton manipule déjà des polynômes infinis. Abel et Cauchy montrent qu'une série Σ aₙxⁿ converge à l'intérieur d'un disque de rayon R et diverge à l'extérieur. Dans ce disque, on la dérive et on l'intègre terme à terme, comme un polynôme.",
essentiel:["Chaque série entière a un rayon de convergence R : elle converge pour |x| < R et diverge pour |x| > R.","Dans le disque de convergence, dériver et intégrer se font terme à terme.","Développements à connaître : 1/(1 − x), eˣ, sin x, cos x, ln(1 + x)."],
resultats:[["Rayon par d'Alembert","Si |aₙ₊₁/aₙ| tend vers ℓ, alors R = 1/ℓ."],["Lemme d'Abel","Si la série converge en x₀, elle converge absolument pour |x| < |x₀|."],["Unicité","Deux séries entières égales près de 0 ont les mêmes coefficients."]],
exo:{q:"Quel est le rayon de convergence de Σ xⁿ/2ⁿ ?",a:"aₙ = 1/2ⁿ et |aₙ₊₁/aₙ| = 1/2, donc R = 2. C'est la série géométrique de raison x/2."},
test:"Explique pourquoi 1 + x + x² + … ne peut pas valoir 1/(1 − x) en x = 2, alors que 1/(1 − 2) = −1 existe.",
info:"Les fonctions génératrices, en combinatoire et en analyse d'algorithmes, sont des séries entières.",
essai:"Fais varier x : dans la bande jaune (|x| < 1), la somme rouge colle à 1/(1 − x) quand N grandit ; au-delà, elle s'envole.",
demo(b,M){
  const S=(x,n)=>{let s=0,t=1;for(let k=0;k<=n;k++){s+=t;t*=x}return s},f=x=>1/(1-x);
  const p=M.plot(b,{x:[-1.6,1.6],y:[-3,8],xs:0.5,ys:2,h:260},g=>g.vband(-1,1)+g.path(f,-1.6,1.6,500)+g.path(x=>S(x,N.v),-1.6,1.6,400,'var(--R)',2.5)+g.vline(P.v)+g.dot(P.v,S(P.v,N.v),'var(--R)',6)+(Math.abs(1-P.v)>1e-9?g.dot(P.v,f(P.v),'var(--ink)',6):''));
  const N=M.slider(b,{label:'Nombre de termes N',min:0,max:30,step:1,val:5},up);
  const P=M.slider(b,{label:'Point x',min:-1.5,max:1.5,step:0.05,val:0.6,fmt:v=>M.F(v,2)},up);
  const o=M.out(b);
  function up(){const x=P.v,s=S(x,N.v);o.textContent=Math.abs(x)<1?`En x = ${M.F(x,2)} : somme ${M.F(s,4)}, 1/(1 − x) = ${M.F(f(x),4)}. On est dans le rayon de convergence : en ajoutant des termes, l'écart tend vers 0.`:`|x| ≥ 1 : les termes xⁿ ne tendent pas vers 0, la somme (${M.F(s,2)}) ne converge pas, même si la formule 1/(1 − x) ${Math.abs(1-x)<1e-9?"n'existe pas ici":'vaut '+M.F(f(x),3)}.`;p.redraw()}
  up();
}});

addFiche({id:'an-plusvar',
phrase:"Sur une carte de randonnée, les lignes de niveau relient les points de même altitude. Le gradient, c'est la flèche qui montre la direction la plus raide.",
idee:"On fait varier une seule variable à la fois : ce sont les dérivées partielles ∂f/∂x et ∂f/∂y. Rassemblées, elles forment le gradient ∇f, un vecteur qui pointe vers la plus forte montée et qui coupe les lignes de niveau à angle droit.",
essentiel:["Dérivée partielle = dérivée ordinaire en gelant les autres variables.","Le gradient ∇f pointe vers la plus forte montée ; −∇f vers la plus forte descente (c'est la descente de gradient).","En un extremum intérieur, ∇f = 0 : on cherche ces points critiques, puis on regarde les dérivées secondes."],
resultats:[["Théorème de Schwarz","Si f est assez régulière, ∂²f/∂x∂y = ∂²f/∂y∂x."],["Règle de la chaîne","La dérivée de f(x(t), y(t)) vaut ∇f · (x′(t), y′(t))."],["Condition d'extremum","Un extremum local intérieur est un point où ∇f = 0."]],
exo:{q:"Calcule le gradient de f(x, y) = x²y + 3y au point (1, 2).",a:"∂f/∂x = 2xy = 4 et ∂f/∂y = x² + 3 = 4, donc ∇f(1, 2) = (4, 4)."},
test:"Explique pourquoi le gradient est perpendiculaire aux lignes de niveau.",
info:"La descente de gradient est le moteur de l'entraînement des modèles d'IA.",
essai:"f(x, y) = x² + 2y², une cuvette. Déplace le point : la flèche rouge (gradient) coupe la ligne de niveau à angle droit ; la bleue montre la descente.",
demo(b,M){
  const f=(x,y)=>x*x+2*y*y;
  const p=M.plot(b,{eq:[2.4,1.45],xs:1,ys:1,h:290},g=>{let o='';[0.25,1,2,3.5,5.5,8].forEach(c=>{o+=g.param(t=>Math.sqrt(c)*Math.cos(t),t=>Math.sqrt(c/2)*Math.sin(t),0,2*Math.PI,160,'var(--mut)',1.2)});const x=X.v,y=Y.v,c=f(x,y),gx=2*x,gy=4*y,s=0.22;if(c>0)o+=g.param(t=>Math.sqrt(c)*Math.cos(t),t=>Math.sqrt(c/2)*Math.sin(t),0,2*Math.PI,200,'var(--Y)',3);return o+g.arrow(x,y,x+s*gx,y+s*gy,'var(--R)')+g.arrow(x,y,x-s*gx,y-s*gy,'var(--B)')+g.dot(x,y,'var(--ink)',6)});
  const X=M.slider(b,{label:'x',min:-2,max:2,step:0.05,val:1.2,fmt:v=>M.F(v,2)},up);
  const Y=M.slider(b,{label:'y',min:-1.2,max:1.2,step:0.05,val:0.6,fmt:v=>M.F(v,2)},up);
  const [k1,k2,k3]=M.kf(b,['f(x, y)','∂f/∂x = 2x','∂f/∂y = 4y']);
  M.note(b,'Jaune : la ligne de niveau qui passe par le point. Rouge : ∇f. Bleu : −∇f.');
  function up(){k1.textContent=M.F(f(X.v,Y.v),3);k2.textContent=M.F(2*X.v,2);k3.textContent=M.F(4*Y.v,2);p.redraw()}
  up();
}});
