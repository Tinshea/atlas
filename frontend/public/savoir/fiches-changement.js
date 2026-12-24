/* Changement et continu : analyse complexe, équations différentielles, mesure et analyse fonctionnelle */

addFiche({id:'ac-holo',
phrase:"Une fonction holomorphe, c'est une fonction de nombres complexes qu'on peut dériver. Cette simple condition la rend d'une rigidité incroyable.",
idee:"Cauchy (1825) et Riemann (1851) étudient les fonctions dérivables au sens complexe. Ils découvrent qu'être dérivable une fois suffit pour l'être une infinité de fois, et que la fonction est entièrement déterminée par ses valeurs sur un petit morceau. Pour les visualiser, on colorie le plan selon l'angle de f(z) : chaque couleur est une direction.",
essentiel:["f est holomorphe si la limite (f(z + h) − f(z))/h existe quand h → 0 dans toutes les directions du plan complexe.","Conditions de Cauchy-Riemann : en écrivant f = u + iv, on a ∂u/∂x = ∂v/∂y et ∂u/∂y = −∂v/∂x.","Une fonction holomorphe est analytique (somme de sa série de Taylor) et se prolonge de façon unique."],
resultats:[["Cauchy-Riemann","f = u + iv est holomorphe si et seulement si u, v sont différentiables et vérifient les équations de Cauchy-Riemann."],["Analyticité","Holomorphe ⇒ infiniment dérivable et développable en série entière."],["Liouville","Une fonction holomorphe sur tout ℂ et bornée est constante."]],
exo:{q:"f(z) = z̄ (le conjugué) est-elle holomorphe ?",a:"Non : u = x, v = −y, donc ∂u/∂x = 1 alors que ∂v/∂y = −1. Les équations de Cauchy-Riemann échouent partout."},
test:"Explique ce que représentent les points où toutes les couleurs se rejoignent sur l'image.",
info:"Ces images (coloration de domaine) servent à visualiser les fonctions complexes en traitement du signal et en physique.",
essai:"Choisis une fonction : chaque couleur indique l'angle de f(z). Autour d'un zéro, les couleurs tournent dans un sens ; autour d'un pôle, dans l'autre.",
demo(b,M){
  const FN={z2:['z²',(x,y)=>[x*x-y*y,2*x*y]],inv:['1/z',(x,y)=>{const d=x*x+y*y;return[x/d,-y/d]}],cub:['z³ − 1',(x,y)=>[x*x*x-3*x*y*y-1,3*x*x*y-y*y*y]],exp:['exp z',(x,y)=>[Math.exp(x)*Math.cos(y),Math.exp(x)*Math.sin(y)]],mob:['(z − 1)/(z + 1)',(x,y)=>{const d=(x+1)**2+y*y;return[((x-1)*(x+1)+y*y)/d,(y*(x+1)-(x-1)*y)/d]}]};let k='cub';
  M.seg(b,Object.entries(FN).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});const ctx=M.canvas(b,260,260);M.note(b,'Plan de −2 à 2 dans chaque direction. Rouge : angle 0 ; puis jaune, vert, bleu en tournant. Les anneaux sombres suivent le module.');
  function up(){const im=ctx.createImageData(260,260),f=FN[k][1];for(let i=0;i<260;i++)for(let j=0;j<260;j++){const x=-2+4*j/259,y=2-4*i/259,[u,v]=f(x,y),h=(Math.atan2(v,u)/(2*Math.PI)+1)%1,m=Math.hypot(u,v),l=isFinite(m)?0.35+0.3*((Math.log2(m+1e-9)%1+1)%1):1;const c=hsl(h,0.85,l),o=(i*260+j)*4;im.data[o]=c[0];im.data[o+1]=c[1];im.data[o+2]=c[2];im.data[o+3]=255}ctx.putImageData(im,0,0)}
  function hsl(h,s,l){const a=s*Math.min(l,1-l),f=n=>{const k2=(n+h*12)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k2-3,9-k2,1))))};return[f(0),f(8),f(4)]}
  up();
}});

addFiche({id:'ac-cauchy',
phrase:"Pour une fonction holomorphe, l'intégrale le long d'un chemin fermé ne dépend que des « pôles » qu'il entoure. Chaque pôle entouré rapporte exactement 2πi fois son résidu.",
idee:"Cauchy (1825) montre que l'intégrale d'une fonction holomorphe sur un contour fermé est nulle s'il n'entoure aucune singularité. Avec des pôles, seule compte la contribution de chacun, son résidu : c'est le théorème des résidus (1831). On l'utilise pour calculer des intégrales réelles réputées impossibles.",
essentiel:["Sans singularité à l'intérieur, l'intégrale sur un contour fermé est nulle (Cauchy).","∮ 1/(z − a) dz = 2πi si le contour entoure a une fois, et 0 sinon.","Théorème des résidus : ∮ f = 2πi × (somme des résidus des pôles entourés)."],
resultats:[["Théorème de Cauchy","Si f est holomorphe sur un domaine simplement connexe, ∮ f(z) dz = 0 sur tout contour fermé."],["Formule de Cauchy","f(a) = (1/2πi) ∮ f(z)/(z − a) dz."],["Résidus","∮ f = 2πi Σ Res(f, aₖ) sur les pôles entourés."]],
exo:{q:"Calcule ∫ de −∞ à +∞ de dx/(1 + x²) avec les résidus.",a:"Sur un demi-cercle supérieur, le seul pôle est i, de résidu 1/(2i). L'intégrale vaut 2πi × 1/(2i) = π."},
test:"Explique pourquoi déformer le contour sans traverser un pôle ne change pas l'intégrale.",
info:"Calcul de transformées inverses (Laplace, Fourier) en automatique et en traitement du signal.",
essai:"f(z) = 1/z + 1/(z − 1,5) a deux pôles (croix). Déplace et agrandis le cercle : l'intégrale vaut 2πi fois le nombre de pôles entourés.",
demo(b,M){
  const p=M.plot(b,{eq:[3.2,2.4],xs:1,ys:1,h:280},g=>{const cx=X.v,cy=Y.v,r=R.v;let o=g.param(t=>cx+r*Math.cos(t),t=>cy+r*Math.sin(t),0,6.3,140,'var(--B)',3);[0,1.5].forEach(a=>{o+=g.line(a-0.12,-0.12,a+0.12,0.12,'var(--R)',3)+g.line(a-0.12,0.12,a+0.12,-0.12,'var(--R)',3)});return o});
  const X=M.slider(b,{label:'Centre : partie réelle',min:-2,max:3,step:0.05,val:0.2,fmt:v=>M.F(v,2)},up),Y=M.slider(b,{label:'Centre : partie imaginaire',min:-1.5,max:1.5,step:0.05,val:0.3,fmt:v=>M.F(v,2)},up),R=M.slider(b,{label:'Rayon',min:0.2,max:2.5,step:0.05,val:1,fmt:v=>M.F(v,2)},up);
  const[k1,k2]=M.kf(b,['∮ f(z) dz (calcul numérique)','Pôles entourés']);
  function up(){const cx=X.v,cy=Y.v,r=R.v,N=2000;let sr=0,si=0;for(let i=0;i<N;i++){const t=2*Math.PI*(i+.5)/N,zx=cx+r*Math.cos(t),zy=cy+r*Math.sin(t),dx=-r*Math.sin(t)*2*Math.PI/N,dy=r*Math.cos(t)*2*Math.PI/N;[0,1.5].forEach(a=>{const ux=zx-a,d=ux*ux+zy*zy,fx=ux/d,fy=-zy/d;sr+=fx*dx-fy*dy;si+=fx*dy+fy*dx})}const n=[0,1.5].filter(a=>Math.hypot(a-cx,cy)<r).length;k1.textContent=`${M.F(sr,3)} + ${M.F(si,3)}i`;k2.textContent=`${n} → 2πi × ${n} ≈ ${M.F(2*Math.PI*n,3)}i`;p.redraw()}
  up();
}});

addFiche({id:'ac-conf',
phrase:"Une application conforme déforme les formes en conservant les angles : les petits carrés deviennent de petits carrés tordus, mais toujours à angles droits.",
idee:"Riemann (1851) montre qu'on peut transformer presque n'importe quelle région en disque en conservant les angles. Joukowski (1906) utilise la transformation w = z + 1/z, qui envoie un cercle sur un profil d'aile d'avion : l'écoulement de l'air autour d'un cylindre, facile à calculer, se transporte autour de l'aile.",
essentiel:["Une fonction holomorphe de dérivée non nulle conserve les angles (et leur orientation).","On résout un problème sur une forme simple (disque, demi-plan), puis on le transporte sur la forme compliquée.","Joukowski : w = z + 1/z transforme un cercle passant par 1 en profil d'aile."],
resultats:[["Conformité","Si f est holomorphe et f′(z₀) ≠ 0, f conserve les angles en z₀."],["Théorème de Riemann","Tout ouvert simplement connexe non vide du plan, différent de ℂ, est conformément équivalent au disque unité."],["Kutta-Joukowski","La portance d'une aile est proportionnelle à la circulation de l'air autour d'elle."]],
exo:{q:"Que devient le cercle unité par w = z + 1/z ?",a:"Pour z = e<sup>iθ</sup>, w = 2 cos θ : le cercle s'aplatit sur le segment [−2, 2]. Il faut décaler le cercle pour obtenir un vrai profil."},
test:"Explique pourquoi décaler le cercle vers le haut donne une aile cambrée.",
info:"Cartographie (Mercator est conforme), génération de maillages, aérodynamique.",
essai:"Décale le cercle (bleu) : son image par Joukowski (rouge) devient un profil d'aile, plus épais ou plus cambré.",
demo(b,M){
  const p=M.plot(b,{eq:[2.6,1.5],xs:1,ys:1,h:260},g=>{const cx=-E.v,cy=C.v,r=Math.hypot(1-cx,cy);let ci=g.param(t=>cx+r*Math.cos(t),t=>cy+r*Math.sin(t),0,6.3,160,'var(--B)',2);const J=t=>{const x=cx+r*Math.cos(t),y=cy+r*Math.sin(t),d=x*x+y*y;return[x+x/d,y-y/d]};return ci+g.param(t=>J(t)[0],t=>J(t)[1],0,6.3,400,'var(--R)',3)+g.dot(1,0,'var(--ink)',4)});
  const E=M.slider(b,{label:'Épaisseur (décalage horizontal)',min:0,max:0.3,step:0.01,val:0.1,fmt:v=>M.F(v,2)},up),C=M.slider(b,{label:'Cambrure (décalage vertical)',min:0,max:0.4,step:0.01,val:0.15,fmt:v=>M.F(v,2)},up);
  const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent=E.v<0.005&&C.v<0.005?'Cercle centré : l\'image s\'aplatit en un segment.':'Le cercle passe par z = 1, qui devient le bord de fuite pointu de l\'aile.';p.redraw()}
  up();
}});

addFiche({id:'ed-lin',
phrase:"Une équation différentielle donne la règle du changement : « plus le café est chaud, plus il refroidit vite ». La résoudre, c'est trouver toute l'évolution.",
idee:"Newton (1701) énonce sa loi du refroidissement : la vitesse de refroidissement est proportionnelle à l'écart avec la pièce, T′ = −k(T − Tₐ). Les équations linéaires de ce type se résolvent exactement : la solution est une exponentielle, et la constante se fixe avec la condition initiale.",
essentiel:["y′ = ay a pour solutions y = Ceᵃᵗ ; C se fixe avec la valeur initiale.","y′ = ay + b : on ajoute une solution particulière (constante −b/a) à la solution générale.","Le temps de demi-écart vaut ln 2 / k : chaque intervalle de ce temps, l'écart est divisé par 2."],
resultats:[["Solution de y′ = ay","y(t) = y(0)·eᵃᵗ."],["Structure","Solutions de l'équation complète = solution particulière + solutions de l'équation homogène."],["Ordre 2 à coefficients constants","y″ + py′ + qy = 0 se résout avec les racines de r² + pr + q = 0."]],
exo:{q:"Un café à 90 °C dans une pièce à 20 °C est à 55 °C au bout de 10 minutes. Quand sera-t-il à 37,5 °C ?",a:"L'écart passe de 70 à 35 en 10 minutes : il est divisé par 2 toutes les 10 minutes. 37,5 °C correspond à un écart de 17,5, soit encore 10 minutes : à t = 20 min."},
test:"Explique pourquoi le café refroidit vite au début, puis de plus en plus lentement.",
info:"Charge d'un condensateur, désintégration radioactive, amortissement d'un signal : la même équation.",
essai:"Règle la température de la pièce, celle de départ et la vitesse de refroidissement : la courbe s'approche toujours de la température de la pièce.",
demo(b,M){
  const K=M.slider(b,{label:'Constante k',min:0.01,max:0.2,step:0.005,val:0.07,fmt:v=>M.F(v,3)+' /min'},up),Ta=M.slider(b,{label:'Température de la pièce',min:0,max:30,val:20,fmt:v=>v+' °C'},up),T0=M.slider(b,{label:'Température de départ',min:40,max:100,val:90,fmt:v=>v+' °C'},up);
  const T=t=>Ta.v+(T0.v-Ta.v)*Math.exp(-K.v*t);
  const p=M.plot(b,{x:[0,60],y:[0,100],xs:10,ys:20,h:240,xf:v=>v+' min',yf:v=>v+'°'},g=>{const h=Math.log(2)/K.v;let o=g.hline(Ta.v,'var(--B)')+g.path(T,0,60,200,'var(--R)',3);for(let i=1;i*h<=60;i++)o+=g.dot(i*h,T(i*h),'var(--Y)',5);return o});
  const[k1,k2]=M.kf(b,['Demi-écart tous les','Buvable (60 °C) à']);
  function up(){const h=Math.log(2)/K.v,t60=T0.v>60&&Ta.v<60?Math.log((T0.v-Ta.v)/(60-Ta.v))/K.v:NaN;k1.textContent=M.F(h,1)+' min';k2.textContent=isFinite(t60)?M.F(t60,1)+' min':'—';p.redraw()}
  up();
}});

addFiche({id:'ed-sys',
phrase:"Quand plusieurs quantités évoluent en s'influençant, comme des lapins et des renards, on écrit un système d'équations différentielles. Les populations se mettent souvent à osciller.",
idee:"Lotka (1925) et Volterra (1926) modélisent proies et prédateurs : les proies x se multiplient et se font manger (x′ = αx − βxy), les prédateurs y meurent sans nourriture et prospèrent en mangeant (y′ = δxy − γy). Le système n'a pas de formule simple, mais on le résout numériquement et on l'étudie dans le plan des phases.",
essentiel:["Un système : plusieurs inconnues, chacune avec sa vitesse qui dépend des autres.","Plan des phases : on trace y en fonction de x ; une orbite fermée signifie un cycle qui se répète.","Les systèmes linéaires X′ = AX se résolvent avec les valeurs propres de A."],
resultats:[["Système linéaire","X′ = AX a pour solution X(t) = e<sup>tA</sup>X(0)."],["Stabilité","Si toutes les valeurs propres ont une partie réelle négative, l'équilibre est stable."],["Lotka-Volterra","Les trajectoires sont des courbes fermées autour de l'équilibre (γ/δ ; α/β)."]],
exo:{q:"Quel est l'équilibre non nul de x′ = x − 0,5xy, y′ = 0,25xy − 0,75y ?",a:"x′ = 0 donne y = 2 ; y′ = 0 donne x = 3. L'équilibre est (3 ; 2)."},
test:"Explique pourquoi le pic des prédateurs arrive toujours après celui des proies.",
info:"Épidémiologie (modèle SIR), réseaux de neurones à temps continu, cinétique chimique.",
essai:"Règle la natalité des proies et la mortalité des prédateurs : les deux populations oscillent, décalées. Passe en vue « phases » pour voir le cycle.",
demo(b,M){
  let v='t';M.seg(b,[['t','Évolution dans le temps'],['p','Plan des phases']],v,x=>{v=x;up()});
  const A=M.slider(b,{label:'Natalité des proies α',min:0.4,max:1.6,step:0.05,val:1,fmt:x=>M.F(x,2)},up),G=M.slider(b,{label:'Mortalité des prédateurs γ',min:0.3,max:1.5,step:0.05,val:0.75,fmt:x=>M.F(x,2)},up);
  const sim=()=>{const be=0.5,de=0.25,f=([x,y])=>[A.v*x-be*x*y,de*x*y-G.v*y];let s=[4,1],dt=0.02,out=[[0,...s]];for(let i=1;i<=2500;i++){const k1=f(s),k2=f(s.map((q,j)=>q+dt/2*k1[j])),k3=f(s.map((q,j)=>q+dt/2*k2[j])),k4=f(s.map((q,j)=>q+dt*k3[j]));s=s.map((q,j)=>q+dt/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j]));if(i%5===0)out.push([i*dt,...s])}return out};
  const p=M.plot(b,{x:()=>v==='t'?[0,50]:[0,14],y:()=>[0,v==='t'?14:8],xs:()=>v==='t'?10:2,ys:2,h:260},g=>{const S=sim(),pl=(fx,fy,c)=>`<polyline points="${S.map(r=>g.X(fx(r)).toFixed(1)+','+g.Y(fy(r)).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5"/>`;return v==='t'?pl(r=>r[0],r=>r[1],'var(--B)')+pl(r=>r[0],r=>r[2],'var(--R)'):pl(r=>r[1],r=>r[2],'var(--ink)')+g.dot(G.v/0.25,A.v/0.5,'var(--Y)',7)});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent=v==='t'?'Bleu : les proies. Rouge : les prédateurs. Le pic des prédateurs suit celui des proies.':`Le cycle tourne autour de l'équilibre (jaune) : ${M.F(G.v/0.25,2)} proies pour ${M.F(A.v/0.5,2)} prédateurs.`;p.redraw()}
  up();
}});

addFiche({id:'ed-cl',
phrase:"Le théorème de Cauchy-Lipschitz garantit que, si la règle du changement est assez régulière, chaque point de départ donne une seule évolution possible.",
idee:"Cauchy (vers 1820) puis Lipschitz (1868) démontrent que si f est assez régulière (lipschitzienne en y), l'équation y′ = f(t, y) avec y(t₀) = y₀ a une solution unique. Sans cette régularité, l'unicité peut tomber : y′ = 3y<sup>2/3</sup> partant de 0 admet une infinité de solutions. La preuve repose sur le point fixe de Banach (itérations de Picard).",
essentiel:["Si f est lipschitzienne en y, il y a existence et unicité locales de la solution.","Conséquence : deux trajectoires distinctes ne se croisent jamais.","Sans régularité, l'avenir peut ne pas être déterminé : y′ = 3y<sup>2/3</sup> peut rester à 0 puis décoller à n'importe quel moment."],
resultats:[["Cauchy-Lipschitz","Si f est continue et localement lipschitzienne en y, le problème de Cauchy a une unique solution maximale."],["Picard","La solution est la limite des itérées y<sub>n+1</sub>(t) = y₀ + ∫ f(s, yₙ(s)) ds."],["Explosion","Une solution maximale non globale sort de tout compact (exemple : y′ = y², qui explose en temps fini)."]],
exo:{q:"Trouve deux solutions différentes de y′ = 3y<sup>2/3</sup> avec y(0) = 0.",a:"y = 0 et y = t³ (car (t³)′ = 3t² = 3(t³)<sup>2/3</sup>). Et plus généralement : y = 0 jusqu'à c, puis (t − c)³."},
test:"Explique pourquoi, dans un champ de directions régulier, deux courbes solutions ne peuvent pas se croiser.",
info:"Les simulateurs numériques supposent cette unicité : sans elle, le résultat dépendrait de choix arbitraires.",
essai:"Dans le champ de directions de y′ = y − t, chaque point de départ donne une seule courbe. Passe à y′ = 3y<sup>2/3</sup> en partant de 0 : une infinité de courbes en partent.",
demo(b,M){
  let k='l';M.seg(b,[['l','y′ = y − t (régulière)'],['n','y′ = 3y^(2/3) (pas lipschitzienne en 0)']],k,v=>{k=v;up()});
  const f=(t,y)=>k==='l'?y-t:3*Math.cbrt(y*y);
  const p=M.plot(b,{x:[-2,3],y:[-2,4],xs:1,ys:1,h:280},g=>{let o='';for(let t=-2;t<=3;t+=0.25)for(let y=-2;y<=4;y+=0.3){const s=f(t,y),l=0.1/Math.sqrt(1+s*s);o+=g.line(t-l,y-s*l,t+l,y+s*l,'var(--mut)',1.2)}
    if(k==='l'){const y0=Y0.v;let t=0,y=y0,d=`M${g.X(0)} ${g.Y(y0)}`;for(let i=0;i<300;i++){y+=0.01*f(t,y);t+=0.01;d+=`L${g.X(t).toFixed(1)} ${g.Y(Math.max(-50,Math.min(50,y))).toFixed(1)}`}t=0;y=y0;let d2=`M${g.X(0)} ${g.Y(y0)}`;for(let i=0;i<200;i++){y-=0.01*f(t,y);t-=0.01;d2+=`L${g.X(t).toFixed(1)} ${g.Y(Math.max(-50,Math.min(50,y))).toFixed(1)}`}o+=`<path d="${d}" fill="none" stroke="var(--R)" stroke-width="3"/><path d="${d2}" fill="none" stroke="var(--R)" stroke-width="3"/>`}
    else{o+=g.line(-2,0,3,0,'var(--R)',3);[0,0.5,1,1.5].forEach(c=>{o+=g.path(t=>t<c?NaN:(t-c)**3,c,3,100,'var(--R)',2.5)})}
    return o+g.dot(0,k==='l'?Y0.v:0,'var(--ink)',7)});
  const Y0=M.slider(b,{label:'Valeur de départ y(0)',min:-1,max:3,step:0.05,val:1.2,fmt:v=>M.F(v,2)},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent=k==='l'?'Une seule courbe passe par le point de départ : l\'avenir et le passé sont déterminés.':'Depuis y(0) = 0, la solution peut rester à 0 aussi longtemps qu\'elle veut, puis décoller : une infinité de solutions.';p.redraw()}
  up();
}});

addFiche({id:'ed-chaos',
phrase:"Un système chaotique obéit à des règles parfaitement précises, mais une erreur minuscule au départ finit par tout changer. C'est l'effet papillon.",
idee:"Poincaré (1890) découvre en étudiant trois corps en gravitation que des trajectoires très proches peuvent diverger. Lorenz (1963), avec un modèle météo simplifié, redécouvre cette sensibilité aux conditions initiales. La suite logistique xₙ₊₁ = r xₙ(1 − xₙ), un simple modèle de population, montre le même phénomène dès que r dépasse environ 3,57.",
essentiel:["Déterministe ne veut pas dire prévisible : une erreur ε au départ croît comme ε·e<sup>λn</sup> (λ > 0 : exposant de Lyapunov).","La suite logistique passe d'un équilibre à des cycles (2, 4, 8…), puis au chaos quand r augmente.","On ne prédit plus la trajectoire, mais on peut prédire des statistiques (climat plutôt que météo)."],
resultats:[["Sensibilité","Deux conditions initiales distantes de ε s'écartent exponentiellement dans un régime chaotique."],["Feigenbaum","Les doublements de période s'accumulent selon un rapport universel δ ≈ 4,669."],["Li-Yorke","« Une période 3 implique le chaos » pour les applications continues de l'intervalle."]],
exo:{q:"Avec un exposant de Lyapunov λ = 0,7 par jour, combien de temps pour qu'une erreur de 10⁻⁶ atteigne 1 ?",a:"e<sup>0,7n</sup> = 10⁶ donne n = ln(10⁶)/0,7 ≈ 13,8/0,7 ≈ 20 jours."},
test:"Explique pourquoi on prévoit mieux le climat de l'an prochain que la météo du mois prochain.",
info:"Générateurs pseudo-aléatoires, chiffrement chaotique, limite de prévisibilité des modèles météo (environ deux semaines).",
essai:"Deux trajectoires partent à un millionième d'écart. Avec r petit, elles restent collées ; au-delà de 3,57, elles se séparent complètement.",
demo(b,M){
  const R=M.slider(b,{label:'Paramètre r',min:2.5,max:4,step:0.01,val:3.9,fmt:v=>M.F(v,2)},up),X0=M.slider(b,{label:'Départ x₀',min:0.05,max:0.95,step:0.01,val:0.3,fmt:v=>M.F(v,2)},up);
  const run=x=>{const a=[x];for(let i=0;i<60;i++){x=R.v*x*(1-x);a.push(x)}return a};
  const p=M.plot(b,{x:[0,60],y:[0,1],xs:10,ys:0.25,h:250},g=>{const A=run(X0.v),B=run(X0.v+1e-6),pl=(S,c,w)=>`<polyline points="${S.map((v,i)=>g.X(i)+','+g.Y(v)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;return pl(A,'var(--B)',3)+pl(B,'var(--R)',1.8)});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const A=run(X0.v),B=run(X0.v+1e-6),n=A.findIndex((v,i)=>Math.abs(v-B[i])>0.1);o.textContent=n<0?'Les deux trajectoires restent collées : pas de chaos.':`Les trajectoires se séparent à l'étape ${n}, à partir d'un écart initial d'un millionième.`;p.redraw()}
  up();
}});

addFiche({id:'ed-edp',
phrase:"Une équation aux dérivées partielles décrit une grandeur qui change à la fois dans l'espace et dans le temps, comme la chaleur qui se répand dans une barre.",
idee:"Fourier (1807-1822) écrit l'équation de la chaleur, ∂T/∂t = D ∂²T/∂x² : la température monte là où elle est plus basse que la moyenne de ses voisines, et descend ailleurs. Avec l'équation des ondes et celle de Laplace, c'est l'un des trois modèles fondamentaux, qu'on résout avec des séries de Fourier ou numériquement.",
essentiel:["Chaleur : ∂T/∂t = D ∂²T/∂x². Les bosses s'aplatissent, les creux se comblent.","Ondes : ∂²u/∂t² = c² ∂²u/∂x². Les perturbations se propagent sans s'étaler.","Laplace : Δu = 0, l'état d'équilibre (potentiel électrique, température stationnaire)."],
resultats:[["Solution de la chaleur","Sur une barre, T(x, t) = Σ bₙ e<sup>−D n²π² t</sup> sin(nπx) : les détails fins disparaissent les premiers."],["Principe du maximum","Pour la chaleur, le maximum de température ne peut pas augmenter."],["Condition de stabilité","Le schéma numérique explicite demande D Δt / Δx² ≤ 1/2."]],
exo:{q:"Dans l'équation de la chaleur, pourquoi un profil en zigzag s'efface-t-il beaucoup plus vite qu'une seule grande bosse ?",a:"Chaque mode sin(nπx) décroît comme e<sup>−Dn²π²t</sup> : les hautes fréquences (n grand) disparaissent bien plus vite."},
test:"Explique avec l'image des voisins pourquoi la chaleur va du chaud vers le froid.",
info:"Météo, simulation de crashs, flou gaussien des images (c'est une équation de la chaleur), modèles de diffusion en IA générative.",
essai:"Choisis la répartition de chaleur de départ, puis avance dans le temps : les pics s'étalent et la barre tend vers une température uniforme.",
demo(b,M){
  const IN={p:['Un point chaud',x=>Math.exp(-(((x-0.5)/0.05)**2))],d:['Deux points chauds',x=>Math.exp(-(((x-0.3)/0.04)**2))+0.7*Math.exp(-(((x-0.75)/0.04)**2))],c:['Un créneau',x=>x>0.35&&x<0.65?1:0],z:['Un zigzag',x=>0.5+0.5*Math.sin(12*Math.PI*x)]};let k='p';
  M.seg(b,Object.entries(IN).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const N=60,dx=1/N,dt=0.4*dx*dx,sim=()=>{let u=Array.from({length:N+1},(_,i)=>IN[k][1](i*dx));const steps=Math.round(Tt.v/dt);for(let s=0;s<steps;s++){const w=u.slice();for(let i=1;i<N;i++)w[i]=u[i]+dt/(dx*dx)*(u[i+1]-2*u[i]+u[i-1]);w[0]=w[1];w[N]=w[N-1];u=w}return u};
  const p=M.plot(b,{x:[0,1],y:[-0.05,1.1],xs:0.25,ys:0.25,h:240},g=>{const u0=Array.from({length:N+1},(_,i)=>IN[k][1](i*dx)),u=sim(),pl=(S,c,w,ex='')=>`<polyline points="${S.map((v,i)=>g.X(i*dx)+','+g.Y(v)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" ${ex}/>`;return pl(u0,'var(--mut)',1.5,'stroke-dasharray="4 4"')+pl(u,'var(--R)',3)});
  const Tt=M.slider(b,{label:'Temps écoulé',min:0,max:0.05,step:0.0005,val:0.004,fmt:v=>M.F(v,4)},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent='Pointillés : la répartition de départ. Rouge : la répartition au temps choisi.';p.redraw()}
  up();
}});

addFiche({id:'ed-ns',
phrase:"Les équations de Navier-Stokes décrivent comment l'eau ou l'air s'écoulent. On s'en sert tous les jours, mais on ne sait toujours pas prouver qu'elles ont toujours une solution sans singularité.",
idee:"Navier (1822) et Stokes (1845) écrivent la loi de Newton pour un fluide visqueux : l'accélération d'une parcelle de fluide vient de la pression, de la viscosité et des forces extérieures. Selon le nombre de Reynolds (inertie divisée par viscosité), l'écoulement est calme et régulier (laminaire) ou tourbillonnant (turbulent). L'existence de solutions régulières en 3D est l'un des sept problèmes du millénaire de l'Institut Clay.",
essentiel:["Équation : ρ(∂v/∂t + (v·∇)v) = −∇p + μΔv + forces, avec ∇·v = 0 pour un fluide incompressible.","Nombre de Reynolds Re = ρvD/μ : en dessous d'environ 2 300 dans un tuyau, laminaire ; au-dessus d'environ 4 000, turbulent.","En régime laminaire, le profil de vitesse dans un tuyau est une parabole (Poiseuille)."],
resultats:[["Poiseuille","Dans un tuyau en régime laminaire, v(r) = <sub>max</sub> (1 − r²/R²) et le débit est proportionnel à R⁴."],["Similitude","Deux écoulements de même nombre de Reynolds se ressemblent : on teste des maquettes en soufflerie."],["Problème ouvert","L'existence et la régularité globales des solutions en 3D ne sont pas démontrées."]],
exo:{q:"Quel est le nombre de Reynolds de l'eau (ρ = 1 000 kg/m³, μ = 0,001 Pa·s) à 1 m/s dans un tuyau de 2 cm ?",a:"Re = 1 000 × 1 × 0,02 / 0,001 = 20 000 : écoulement turbulent."},
test:"Explique pourquoi le miel coule de façon laminaire alors que l'eau d'un robinet ouvert à fond est turbulente.",
info:"Simulation de l'aérodynamique des voitures et des avions, prévision météo, effets spéciaux (fumée, eau).",
essai:"Choisis le fluide, la vitesse et le diamètre du tuyau : le nombre de Reynolds décide du régime et de la forme du profil de vitesse.",
demo(b,M){
  const FL={e:['Eau',1000,0.001],a:['Air',1.2,1.8e-5],m:['Miel',1400,10],h:['Huile',900,0.1]};let k='e';
  M.seg(b,Object.entries(FL).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const V=M.slider(b,{label:'Vitesse moyenne',min:-3,max:1,step:0.05,val:-1,fmt:v=>M.F(10**v,3)+' m/s'},up),D=M.slider(b,{label:'Diamètre du tuyau',min:0.5,max:20,step:0.5,val:2,fmt:v=>M.F(v,1)+' cm'},up);
  const Re=()=>FL[k][1]*10**V.v*D.v/100/FL[k][2];
  const p=M.plot(b,{x:[0,1.25],y:[-1.15,1.15],xs:0.25,h:240,L:20},g=>{const re=Re(),lam=re<2300,prof=r=>lam?1-r*r:Math.pow(Math.max(0,1-Math.abs(r)),1/7)*0.82;let o=g.line(0,1,1.25,1,'var(--ink)',3)+g.line(0,-1,1.25,-1,'var(--ink)',3);for(let r=-0.95;r<=0.96;r+=0.1)o+=g.arrow(0.1,r,0.1+prof(r),r,lam?'var(--B)':'var(--R)');return o+`<polyline points="${Array.from({length:61},(_,i)=>{const r=-1+i/30;return g.X(0.1+prof(r))+','+g.Y(r)}).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2"/>`});
  const o=M.out(b);
  function up(){const re=Re();o.textContent=`Re ≈ ${M.F(re,re<10?2:0)} : ${re<2300?'laminaire, profil parabolique (bleu)':re<4000?'transition, instable':'turbulent, profil aplati (rouge)'}.`;p.redraw()}
  up();
}});

addFiche({id:'af-fourier',
phrase:"Tout signal qui se répète peut s'écrire comme une somme de vibrations pures, des sinusoïdes, de fréquences de plus en plus élevées.",
idee:"Fourier (1807) affirme, pour résoudre l'équation de la chaleur, que toute fonction périodique est somme d'une série de sinus et de cosinus. L'affirmation choque, mais Dirichlet (1829) la prouve pour une large classe de fonctions. Les coefficients se calculent par des intégrales : chacun mesure la quantité d'une fréquence dans le signal.",
essentiel:["f(x) = a₀ + Σ (aₙ cos nx + bₙ sin nx), avec des coefficients obtenus par intégrales.","Les sauts se reconstruisent mal : il reste un dépassement d'environ 9 % de la hauteur du saut (phénomène de Gibbs).","Les premières harmoniques portent l'essentiel : c'est le principe de la compression du son et des images."],
resultats:[["Coefficients","bₙ = (1/π) ∫ f(x) sin(nx) dx sur une période."],["Dirichlet","Pour f régulière par morceaux, la série converge vers f là où f est continue, et vers la moyenne des deux valeurs aux sauts."],["Parseval","L'énergie du signal est la somme des carrés de ses coefficients."]],
exo:{q:"Le signal carré valant 1 sur ]0, π[ et −1 sur ]−π, 0[ a pour série (4/π)(sin x + sin 3x/3 + sin 5x/5 + …). Que vaut-elle en x = π/2 ?",a:"(4/π)(1 − 1/3 + 1/5 − …) = (4/π)(π/4) = 1, la valeur du signal. On retrouve au passage la série de Leibniz pour π/4."},
test:"Explique pourquoi un son de violon et un son de flûte à la même note n'ont pas la même série de Fourier.",
info:"MP3, JPEG, égaliseurs audio, IRM : tous découpent le signal en fréquences.",
essai:"Ajoute des harmoniques : la somme (rouge) se rapproche du signal (noir). Près des sauts, un petit dépassement persiste toujours.",
demo(b,M){
  const W={c:['Carré',x=>Math.sign(Math.sin(x)),(x,n)=>{let s=0;for(let k=1;k<=n;k++)if(k%2)s+=4/Math.PI*Math.sin(k*x)/k;return s}],s:['Dents de scie',x=>{const y=((x+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return y/Math.PI},(x,n)=>{let s=0;for(let k=1;k<=n;k++)s+=2/Math.PI*(k%2?1:-1)*Math.sin(k*x)/k;return s}],t:['Triangle',x=>{const y=((x%(2*Math.PI))+2*Math.PI)%(2*Math.PI);return y<Math.PI?1-2*y/Math.PI:-1+2*(y-Math.PI)/Math.PI},(x,n)=>{let s=0;for(let k=1;k<=n;k+=2)s+=8/(Math.PI**2)*Math.cos(k*x)/(k*k);return s}]};let k='c';
  M.seg(b,Object.entries(W).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const p=M.plot(b,{x:[-Math.PI,Math.PI*2],y:[-1.4,1.4],xs:1,ys:0.5,h:250},g=>g.path(W[k][1],-Math.PI,2*Math.PI,800,'var(--ink)',2)+g.path(x=>W[k][2](x,N.v),-Math.PI,2*Math.PI,800,'var(--R)',2.5));
  const N=M.slider(b,{label:'Nombre d\'harmoniques',min:1,max:60,val:5},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){let mx=0;for(let i=0;i<=400;i++){const x=0.001+i*Math.PI/400;mx=Math.max(mx,W[k][2](x,N.v))}o.textContent=`Valeur maximale de la somme : ${M.F(mx,3)}${k==='c'?' (le signal vaut 1 et saute de −1 à 1 : le dépassement tend vers 0,18, soit 9 % de ce saut de hauteur 2)':''}`;p.redraw()}
  up();
}});

addFiche({id:'af-normes',
phrase:"Une norme mesure la taille d'un vecteur. Il en existe plusieurs, et la « boule unité » de chacune a une forme différente : disque, losange, carré, et tout entre les deux.",
idee:"Riesz et Banach (début du XXᵉ siècle) étendent la notion de longueur aux espaces de fonctions. La famille des normes ℓᵖ, ‖x‖ₚ = (Σ |xᵢ|ᵖ)<sup>1/p</sup>, contient la norme euclidienne (p = 2), la norme de Manhattan (p = 1) et la norme du maximum (p → ∞). Le choix de la norme change ce qu'on appelle « petit ».",
essentiel:["Une norme : positive, nulle seulement pour 0, ‖λx‖ = |λ|‖x‖, et ‖x + y‖ ≤ ‖x‖ + ‖y‖.","‖x‖ₚ = (Σ |xᵢ|ᵖ)<sup>1/p</sup> : p = 1 donne un losange, p = 2 un disque, p → ∞ un carré.","En dimension finie, toutes les normes sont équivalentes ; en dimension infinie, non."],
resultats:[["Équivalence","En dimension finie, il existe a, b > 0 avec a‖x‖ ≤ ‖x‖′ ≤ b‖x‖."],["Hölder","Σ |xᵢyᵢ| ≤ ‖x‖ₚ‖y‖<sub>q</sub> avec 1/p + 1/q = 1."],["Minkowski","‖x + y‖ₚ ≤ ‖x‖ₚ + ‖y‖ₚ pour p ≥ 1."]],
exo:{q:"Calcule les normes 1, 2 et ∞ de (3 ; −4).",a:"‖·‖₁ = 7, ‖·‖₂ = 5, ‖·‖∞ = 4."},
test:"Explique pourquoi la régularisation L1 en apprentissage pousse des coefficients à valoir exactement 0.",
info:"Régularisation L1 (Lasso) et L2 (Ridge) en apprentissage automatique ; normes d'erreur en calcul numérique.",
essai:"Fais varier p : la boule unité passe du losange (p = 1) au disque (p = 2), puis au carré. La norme du vecteur rouge change avec.",
demo(b,M){
  const p=M.plot(b,{eq:[1.8,1.35],xs:0.5,ys:0.5,h:270},g=>{const q=P.v>=20?60:P.v,e=2/q;let o=g.param(t=>Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**e,t=>Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**e,0,6.3,400,'var(--B)',3);return o+g.arrow(0,0,X.v,Y.v,'var(--R)')});
  const P=M.slider(b,{label:'p',min:1,max:20,step:0.1,val:2,fmt:v=>v>=20?'∞':M.F(v,1)},up),X=M.slider(b,{label:'Vecteur : x',min:-1.5,max:1.5,step:0.05,val:0.8,fmt:v=>M.F(v,2)},up),Y=M.slider(b,{label:'Vecteur : y',min:-1.2,max:1.2,step:0.05,val:0.6,fmt:v=>M.F(v,2)},up);
  const[k1,k2,k3]=M.kf(b,['‖v‖ₚ','‖v‖₁','‖v‖∞']);
  function up(){const q=P.v,x=Math.abs(X.v),y=Math.abs(Y.v);k1.textContent=q>=20?M.F(Math.max(x,y),3):M.F((x**q+y**q)**(1/q),3);k2.textContent=M.F(x+y,3);k3.textContent=M.F(Math.max(x,y),3);p.redraw()}
  up();
}});

addFiche({id:'af-mesure',
phrase:"Riemann découpe l'aire sous une courbe en bandes verticales. Lebesgue la découpe en tranches horizontales : pour chaque hauteur, il mesure l'ensemble des points où la fonction la dépasse.",
idee:"L'intégrale de Riemann échoue sur des fonctions très irrégulières et se marie mal avec les limites. Lebesgue (1902) change de point de vue : il commence par définir la mesure (la « longueur ») d'ensembles très généraux, puis intègre en sommant hauteur × mesure de l'ensemble où f dépasse cette hauteur. Les théorèmes de convergence deviennent alors simples et puissants.",
essentiel:["Une mesure attribue une taille aux ensembles, de façon additive pour les unions dénombrables disjointes.","Lebesgue : ∫ f = ∫ de 0 à ∞ de la mesure de {f > y} dy, en découpant les valeurs plutôt que les abscisses.","Convergence dominée : si fₙ → f et |fₙ| ≤ g intégrable, alors ∫ fₙ → ∫ f."],
resultats:[["Convergence monotone","Si 0 ≤ fₙ croît vers f, alors ∫ fₙ → ∫ f."],["Convergence dominée","Si fₙ → f presque partout et |fₙ| ≤ g intégrable, alors ∫ fₙ → ∫ f."],["Ensembles négligeables","ℚ est de mesure nulle : l'indicatrice des rationnels a une intégrale de Lebesgue nulle, mais pas d'intégrale de Riemann."]],
exo:{q:"Quelle est l'intégrale de Lebesgue sur [0, 1] de la fonction qui vaut 1 sur les rationnels et 0 ailleurs ?",a:"0 : l'ensemble des rationnels est dénombrable, donc de mesure nulle. Riemann, lui, ne sait pas intégrer cette fonction."},
test:"Explique la différence entre les deux découpages avec une image : compter des pièces une par une, ou les trier par valeur avant de compter.",
info:"C'est la base rigoureuse des probabilités : une espérance est une intégrale de Lebesgue.",
essai:"Compare les deux découpages : bandes verticales (Riemann) ou tranches horizontales (Lebesgue). Les deux sommes tendent vers la même aire.",
demo(b,M){
  let k='l';M.seg(b,[['r','Riemann : bandes verticales'],['l','Lebesgue : tranches horizontales']],k,v=>{k=v;up()});
  const f=x=>0.55+0.35*Math.sin(7*x)+0.1*Math.cos(19*x),ex=(()=>{let s=0;for(let i=0;i<20000;i++)s+=f((i+.5)/20000);return s/20000})();
  const lev=(y)=>{let c=0;for(let i=0;i<2000;i++)if(f((i+.5)/2000)>y)c++;return c/2000};
  const p=M.plot(b,{x:[0,1],y:[0,1.1],xs:0.25,ys:0.25,h:260},g=>{const n=N.v;let o='';if(k==='r'){for(let i=0;i<n;i++)o+=g.rect(i/n,0,1/n,f(i/n),'var(--B)',.35,'var(--B)')}else{const dy=1.05/n;for(let j=0;j<n;j++){const y=j*dy;let inS=false,st=0;for(let i=0;i<=400;i++){const x=i/400,ins=i<400&&f(x)>y+dy/2;if(ins&&!inS){st=x;inS=true}if(!ins&&inS){o+=g.rect(st,y,x-st,dy,'var(--R)',.35,'var(--R)');inS=false}}}}return o+g.path(f,0,1,400,'var(--ink)',2.5)});
  const N=M.slider(b,{label:'Nombre de bandes ou de tranches',min:2,max:40,val:8},up);const[k1,k2]=M.kf(b,['Somme approchée','Aire exacte']);
  function up(){const n=N.v;let s=0;if(k==='r'){for(let i=0;i<n;i++)s+=f(i/n)/n}else{const dy=1.05/n;for(let j=0;j<n;j++)s+=dy*lev(j*dy+dy/2)}k1.textContent=M.F(s,4);k2.textContent=M.F(ex,4);p.redraw()}
  up();
}});

addFiche({id:'af-hilbert',
phrase:"Un espace de Hilbert, c'est un espace (souvent de fonctions) où l'on dispose d'angles et de projections comme dans le plan. On peut y chercher la meilleure approximation d'une fonction par projection.",
idee:"Hilbert (1906-1910) étudie des équations intégrales dans un espace de suites de carré sommable. Riesz et Fischer (1907) montrent que les fonctions de carré intégrable forment un tel espace (L²), avec le produit scalaire ⟨f, g⟩ = ∫ fg. La géométrie euclidienne s'y transporte : orthogonalité, projection, Pythagore, même en dimension infinie.",
essentiel:["⟨f, g⟩ = ∫ f(x)g(x) dx fait de L² un espace où l'on parle d'angles entre fonctions.","La meilleure approximation de f dans un sous-espace est sa projection orthogonale.","Avec une base orthonormée (sinus de Fourier, polynômes de Legendre), on projette coefficient par coefficient."],
resultats:[["Projection","Dans un Hilbert, tout point a une unique projection sur un sous-espace fermé, qui minimise la distance."],["Riesz-Fischer","L² est complet : c'est un espace de Hilbert."],["Bessel et Parseval","Σ |⟨f, eₙ⟩|² ≤ ‖f‖², avec égalité si (eₙ) est une base hilbertienne."]],
exo:{q:"Pourquoi la meilleure approximation de f par une constante, au sens de L² sur [a, b], est-elle sa moyenne ?",a:"Projeter f sur les constantes donne c = ⟨f, 1⟩/⟨1, 1⟩ = (∫ f)/(b − a), exactement la moyenne."},
test:"Explique pourquoi l'erreur d'approximation ne peut que diminuer quand on ajoute des polynômes de degré supérieur.",
info:"Mécanique quantique (les états sont des vecteurs d'un Hilbert), compression, méthodes à noyaux en apprentissage.",
essai:"Choisis une fonction et un degré : sa projection sur les polynômes (rouge) est la meilleure approximation au sens des moindres carrés.",
demo(b,M){
  const FN={a:['|x|',x=>Math.abs(x)],s:['Créneau',x=>x>0?1:0],e:['eˣ',Math.exp]};let k='a';
  M.seg(b,Object.entries(FN).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});
  const Lg=(n,x)=>{let p0=1,p1=x;if(n===0)return 1;for(let k2=2;k2<=n;k2++){const p2=((2*k2-1)*x*p1-(k2-1)*p0)/k2;p0=p1;p1=p2}return p1};
  const coef=()=>{const f=FN[k][1],c=[];for(let n=0;n<=12;n++){let s=0;const m=2000;for(let i=0;i<m;i++){const x=-1+(i+.5)*2/m;s+=f(x)*Lg(n,x)}c.push(s*2/m*(2*n+1)/2)}return c};
  let C=coef();
  const proj=x=>C.slice(0,N.v+1).reduce((s,c,n)=>s+c*Lg(n,x),0);
  const p=M.plot(b,{x:[-1,1],y:()=>k==='e'?[0,3]:[-0.3,1.3],xs:0.5,ys:0.5,h:250},g=>g.path(FN[k][1],-1,1,400,'var(--ink)',2.5)+g.path(proj,-1,1,400,'var(--R)',2.5));
  const N=M.slider(b,{label:'Degré maximal des polynômes',min:0,max:12,val:2},up);const o=M.out(b);
  function up(){C=coef();let e=0;const m=1000;for(let i=0;i<m;i++){const x=-1+(i+.5)*2/m;e+=(FN[k][1](x)-proj(x))**2}o.textContent=`Erreur quadratique ‖f − projection‖ = ${M.F(Math.sqrt(e*2/m),4)}`;p.redraw()}
  up();
}});

addFiche({id:'af-tf',
phrase:"La transformée de Fourier dit de quelles fréquences un signal est fait, même s'il ne se répète pas. Plus un signal est court, plus son spectre est large.",
idee:"Fourier passe des séries aux intégrales pour les signaux non périodiques : f̂(ξ) = ∫ f(x) e<sup>−2iπxξ</sup> dx. On découvre une loi profonde : un signal ne peut pas être à la fois très court et très pur en fréquence. C'est le principe d'incertitude, qui en mécanique quantique devient celui de Heisenberg. L'algorithme FFT (Cooley et Tukey, 1965) rend son calcul extrêmement rapide.",
essentiel:["f̂(ξ) mesure la quantité de fréquence ξ dans f ; on revient à f par la transformée inverse.","Un signal étroit a un spectre large, et inversement (principe d'incertitude).","La transformée change les convolutions en produits : filtrer devient multiplier."],
resultats:[["Inversion","f(x) = ∫ f̂(ξ) e<sup>2iπxξ</sup> dξ pour f assez régulière."],["Plancherel","La transformée conserve l'énergie : ∫ |f|² = ∫ |f̂|²."],["Convolution","La transformée de f ∗ g est le produit f̂ · ĝ."]],
exo:{q:"Que vaut la transformée de Fourier d'un créneau de largeur a et de hauteur 1 ?",a:"f̂(ξ) = sin(πaξ)/(πξ), un sinus cardinal ; son premier zéro est en ξ = 1/a, donc plus le créneau est étroit, plus le spectre est large."},
test:"Explique pourquoi un claquement de mains bref contient presque toutes les fréquences.",
info:"Compression audio, analyse spectrale, IRM, multiplication rapide de grands nombres par FFT.",
essai:"Rétrécis l'impulsion (en haut) : son spectre (en bas) s'élargit, et inversement.",
demo(b,M){
  let k='r';M.seg(b,[['r','Créneau'],['g','Gaussienne']],k,v=>{k=v;up()});
  M.note(b,'Le signal :','cap');
  const p1=M.plot(b,{x:[-3,3],y:[-0.1,1.2],xs:1,ys:0.5,h:150},g=>{const a=A.v;return g.path(x=>k==='r'?(Math.abs(x)<a/2?1:0):Math.exp(-Math.PI*(x/a)**2),-3,3,600,'var(--B)',3)});
  M.note(b,'Son spectre (module de la transformée) :','cap');
  const p2=M.plot(b,{x:[-4,4],y:[-0.1,3.2],xs:1,ys:1,h:150},g=>{const a=A.v;return g.path(xi=>k==='r'?Math.abs(xi===0?a:Math.sin(Math.PI*a*xi)/(Math.PI*xi)):a*Math.exp(-Math.PI*(a*xi)**2),-4,4,800,'var(--R)',3)});
  const A=M.slider(b,{label:'Largeur du signal',min:0.2,max:3,step:0.05,val:1,fmt:v=>M.F(v,2)},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent=`Largeur du signal × largeur du spectre ≈ constante : ici ${M.F(A.v,2)} × ${M.F(1/A.v,2)} = 1.`;p1.redraw();p2.redraw()}
  up();
}});

addFiche({id:'af-banach',
phrase:"Dans un espace de Banach, les fonctions sont des points, et les équations sur des fonctions deviennent des problèmes de point fixe, qu'on résout en itérant.",
idee:"Banach (1922) étudie les espaces vectoriels normés complets, où les suites de Cauchy convergent. Son théorème du point fixe, appliqué à l'opérateur T(y)(x) = y₀ + ∫ f(t, y(t)) dt, résout les équations différentielles : les itérées de Picard convergent vers la solution. Pour y′ = y, y(0) = 1, elles redonnent un à un les termes de la série de eˣ.",
essentiel:["Espace de Banach : espace vectoriel normé complet (par exemple les fonctions continues avec la norme du sup).","Un opérateur contractant sur un Banach a un unique point fixe, limite des itérées.","Les itérées de Picard pour y′ = y donnent 1, 1 + x, 1 + x + x²/2… : la série de eˣ."],
resultats:[["Point fixe de Banach","Une contraction d'un espace complet a un unique point fixe."],["Hahn-Banach","Une forme linéaire continue sur un sous-espace se prolonge sans augmenter sa norme."],["Banach-Steinhaus","Une famille d'opérateurs bornée point par point est uniformément bornée."]],
exo:{q:"Calcule les deux premières itérées de Picard pour y′ = y, y(0) = 1, en partant de y₀ = 1.",a:"y₁(x) = 1 + ∫₀ˣ 1 dt = 1 + x ; y₂(x) = 1 + ∫₀ˣ (1 + t) dt = 1 + x + x²/2."},
test:"Explique pourquoi on peut voir une fonction comme un point dans un espace.",
info:"Les preuves de convergence des algorithmes d'apprentissage par renforcement (itération de la valeur) utilisent ce théorème.",
essai:"Chaque itération applique l'opérateur de Picard à la fonction précédente : les courbes rouges convergent vers eˣ (noir).",
demo(b,M){
  const it=n=>{const c=[1];for(let k=1;k<=n;k++)c.push(c[k-1]/k);return x=>c.reduce((s,a,k)=>s+a*x**k,0)};
  const p=M.plot(b,{x:[0,2],y:[0,8],xs:0.5,ys:2,h:250},g=>{let o=g.path(Math.exp,0,2,200,'var(--ink)',3);for(let k=0;k<=N.v;k++)o+=g.path(it(k),0,2,100,k===N.v?'var(--R)':'var(--rl)',k===N.v?3:1.5);return o});
  const N=M.slider(b,{label:'Nombre d\'itérations',min:0,max:10,val:3},up);const o=M.out(b);
  function up(){const f=it(N.v);let e=0;for(let i=0;i<=100;i++){const x=1.5*i/100;e=Math.max(e,Math.abs(Math.exp(x)-f(x)))}o.textContent=`Écart maximal avec eˣ sur [0 ; 1,5] : ${M.F(e,5)}`;p.redraw()}
  up();
}});

addFiche({id:'af-distrib',
phrase:"Une distribution généralise les fonctions. La plus célèbre, le Dirac, représente une impulsion infiniment brève, concentrée en un seul point, mais d'aire 1.",
idee:"Les physiciens (Heaviside, Dirac en 1927) utilisent des « fonctions » nulles partout sauf en 0, d'intégrale 1, ce qui n'a aucun sens classique. Laurent Schwartz (1945-1950) les définit rigoureusement : une distribution est définie par son action sur des fonctions test lisses, δ(φ) = φ(0). On peut alors dériver n'importe quoi, même une fonction qui saute.",
essentiel:["Le Dirac δ est la limite de bosses de plus en plus étroites et hautes, d'aire 1.","On ne le regarde qu'à travers son action : ∫ δ(x) φ(x) dx = φ(0).","Dérivée au sens des distributions : la dérivée de la marche de Heaviside est δ."],
resultats:[["Définition","Une distribution est une forme linéaire continue sur l'espace des fonctions test."],["Dérivation","T′(φ) = −T(φ′) : toute distribution est infiniment dérivable."],["Convolution","f ∗ δ = f : le Dirac est l'élément neutre de la convolution."]],
exo:{q:"Que vaut ∫ δ(x − 2) cos(πx) dx ?",a:"cos(2π) = 1 : le Dirac décalé en 2 « lit » la valeur de la fonction en 2."},
test:"Explique pourquoi on ne peut pas définir δ comme une vraie fonction.",
info:"Réponse impulsionnelle d'un filtre, échantillonnage d'un signal (peigne de Dirac), charges ponctuelles en physique.",
essai:"Rétrécis la bosse (bleue) en gardant son aire égale à 1 : l'intégrale de f × bosse tend vers f(0).",
demo(b,M){
  const f=x=>Math.cos(2*x)+0.5*x+0.3,E=M.slider(b,{label:'Largeur ε de la bosse',min:-2,max:0,step:0.02,val:-0.3,fmt:v=>M.F(10**v,3)},up);
  const phi=x=>{const e=10**E.v;return Math.exp(-((x/e)**2)/2)/(e*Math.sqrt(2*Math.PI))};
  const p=M.plot(b,{x:[-2,2],y:[-1,6],xs:0.5,ys:1,h:250},g=>g.path(phi,-2,2,1200,'var(--B)',3)+g.path(f,-2,2,200,'var(--ink)',2)+g.dot(0,f(0),'var(--Y)',7));
  const[k1,k2]=M.kf(b,['∫ f × bosse','f(0)']);
  function up(){let s=0;const n=4000;for(let i=0;i<n;i++){const x=-2+(i+.5)*4/n;s+=f(x)*phi(x)*4/n}k1.textContent=M.F(s,5);k2.textContent=M.F(f(0),5);p.redraw()}
  up();
}});
