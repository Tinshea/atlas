/* Espace et forme : géométrie, topologie, géométrie différentielle */

addFiche({id:'ge-formes',
phrase:"Les formes de base (triangle, carré, cercle, polygones) sont les briques de toute la géométrie. Chacune a des règles simples, comme la somme de ses angles.",
idee:"Les arpenteurs égyptiens et babyloniens utilisent des formes simples pour mesurer les terres. Les Grecs, avec Euclide, en font un système : à partir de quelques définitions et axiomes, on démontre leurs propriétés. Par exemple, la somme des angles d'un triangle vaut 180°, et celle d'un polygone à n côtés (n − 2) × 180°.",
essentiel:["Un polygone à n côtés se découpe en n − 2 triangles depuis un sommet.","Somme des angles intérieurs : (n − 2) × 180° ; pour un polygone régulier, chaque angle vaut (n − 2) × 180° ÷ n.","Quand n grandit, le polygone régulier ressemble de plus en plus à un cercle."],
resultats:[["Triangle","La somme des angles d'un triangle vaut 180° (en géométrie euclidienne)."],["Polygone","La somme des angles intérieurs d'un polygone convexe à n côtés vaut (n − 2) × 180°."],["Angles extérieurs","Leur somme vaut toujours 360°."]],
exo:{q:"Quel est l'angle intérieur d'un hexagone régulier ?",a:"(6 − 2) × 180° ÷ 6 = 720° ÷ 6 = 120°. C'est pour ça que les hexagones pavent le plan : trois angles de 120° font 360°."},
test:"Explique pourquoi on peut découper n'importe quel polygone convexe en n − 2 triangles.",
info:"Les moteurs 3D découpent toutes les surfaces en triangles avant de les afficher.",
essai:"Change le nombre de côtés : le polygone se découpe en triangles, et la somme des angles suit la formule.",
demo(b,M){
  const N=M.slider(b,{label:'Nombre de côtés',min:3,max:14,val:6},up);
  const sc=M.fixed(b,300,280,()=>{const n=N.v,cx=150,cy=145,R=115,P=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]});let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="var(--Y)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2.5"/>`;for(let i=2;i<n-1;i++)s+=`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[i][0]}" y2="${P[i][1]}" stroke="var(--R)" stroke-width="1.5"/>`;return s+`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-dasharray="4 4"/>`});
  const NAMES={3:'triangle',4:'carré',5:'pentagone',6:'hexagone',7:'heptagone',8:'octogone',9:'ennéagone',10:'décagone',11:'hendécagone',12:'dodécagone'};const[k1,k2,k3]=M.kf(b,['Forme','Triangles','Somme des angles']);const o=M.out(b);o.style.fontSize='18px';
  function up(){const n=N.v;k1.textContent=NAMES[n]||n+' côtés';k2.textContent=n-2;k3.textContent=(n-2)*180+'°';o.textContent=`Chaque angle : ${M.F((n-2)*180/n,1)}°`;sc.redraw()}
  up();
}});

addFiche({id:'ge-mesure',
phrase:"Le périmètre, c'est la longueur du tour ; l'aire, c'est la place à l'intérieur. Deux formes de même périmètre peuvent avoir des aires très différentes.",
idee:"Pour l'impôt foncier, les Égyptiens doivent mesurer des surfaces ; les Grecs démontrent les formules : aire du rectangle (longueur × largeur), du triangle (base × hauteur ÷ 2), du disque (π r², Archimède). On découvre aussi que, à périmètre égal, le carré est le rectangle le plus vaste, et le cercle la forme la plus vaste de toutes.",
essentiel:["Rectangle : aire = L × l, périmètre = 2(L + l). Triangle : base × hauteur ÷ 2. Disque : πr².","Les aires se mesurent en unités carrées : 1 m² = 10 000 cm².","À périmètre fixé, le carré maximise l'aire des rectangles, et le cercle celle de toutes les formes."],
resultats:[["Aire du disque","A = πr², périmètre 2πr (Archimède)."],["Inégalité isopérimétrique","Pour une courbe de longueur L enfermant une aire A : 4πA ≤ L², avec égalité pour le cercle."],["Volumes","Pavé : L × l × h ; cylindre : πr²h ; boule : 4πr³/3."]],
exo:{q:"Une pièce de 4 m × 3,5 m : combien de m² de parquet faut-il, avec 10 % de marge ?",a:"4 × 3,5 = 14 m², plus 10 % : 15,4 m²."},
test:"Explique pourquoi doubler les côtés d'un carré multiplie son aire par 4.",
info:"Calcul de surfaces en CAO, de pixels couverts en rendu graphique.",
essai:"Garde le même périmètre et change la forme du rectangle : l'aire est maximale pour le carré.",
demo(b,M){
  const P=M.slider(b,{label:'Périmètre fixé',min:8,max:40,val:24,fmt:v=>v+' m'},up),L=M.slider(b,{label:'Longueur',min:0.5,max:19.5,step:0.5,val:9,fmt:v=>M.F(v,1)+' m'},up);
  const sc=M.fixed(b,460,230,()=>{const p=P.v,l=Math.min(L.v,p/2-0.25),w=p/2-l,z=Math.min(420/Math.max(l,p/4),200/Math.max(w,p/4));return `<rect x="20" y="15" width="${l*z}" height="${w*z}" fill="var(--B)" fill-opacity=".35" stroke="var(--B)" stroke-width="2.5"/><rect x="20" y="15" width="${p/4*z}" height="${p/4*z}" fill="none" stroke="var(--R)" stroke-dasharray="5 4" stroke-width="2"/>`});
  const[k1,k2]=M.kf(b,['Largeur','Aire']);M.note(b,'Pointillés rouges : le carré de même périmètre.');
  function up(){const p=P.v,l=Math.min(L.v,p/2-0.25),w=p/2-l;k1.textContent=M.F(w,2)+' m';k2.textContent=`${M.F(l*w,2)} m² (carré : ${M.F(p*p/16,2)} m²)`;sc.redraw()}
  up();
}});

addFiche({id:'ge-pyth',
phrase:"Dans un triangle rectangle, le carré construit sur le grand côté a exactement la même aire que les deux autres carrés réunis.",
idee:"Les Babyloniens connaissent des triplets comme (3, 4, 5) dès −1800 ; la tradition attribue la première preuve à Pythagore (VIᵉ siècle av. J.-C.), et Euclide en donne une démonstration par découpage d'aires. On en tire la distance entre deux points dans un repère, et un test pour savoir si un angle est droit.",
essentiel:["a² + b² = c², où c est l'hypoténuse, le côté opposé à l'angle droit.","Réciproque : si a² + b² = c², le triangle est rectangle (le truc des maçons : 3, 4, 5).","En repère, la distance entre (x₁ ; y₁) et (x₂ ; y₂) vaut √((x₂ − x₁)² + (y₂ − y₁)²)."],
resultats:[["Théorème de Pythagore","Un triangle est rectangle si et seulement si a² + b² = c²."],["Triplets","(3, 4, 5), (5, 12, 13), (8, 15, 17)… ; tous les triplets sans diviseur commun s'obtiennent par m² − n², 2mn, m² + n², et les autres sont leurs multiples."],["Généralisation","Al-Kashi : c² = a² + b² − 2ab cos C, pour un triangle quelconque."]],
exo:{q:"Quelle est la diagonale d'un écran de 48 cm sur 27 cm ?",a:"√(48² + 27²) = √(2 304 + 729) = √3 033 ≈ 55,1 cm, soit environ 22 pouces."},
test:"Explique pourquoi le théorème permet de vérifier qu'un mur est bien d'équerre.",
info:"Calculer une distance entre deux points (positions, couleurs, vecteurs) : c'est Pythagore en n dimensions.",
essai:"Change les deux côtés de l'angle droit : l'aire du carré rouge reste toujours égale à celle du bleu plus celle du jaune.",
demo(b,M){
  const A=M.slider(b,{label:'Côté a',min:1,max:6,step:0.1,val:3,fmt:v=>M.F(v,1)},up),B=M.slider(b,{label:'Côté b',min:1,max:6,step:0.1,val:4,fmt:v=>M.F(v,1)},up);
  const sc=M.fixed(b,360,360,()=>{const a=A.v,c=B.v,z=Math.min(300/(2*a+c),300/(a+2*c))*0.95,ox=a*z+20,oy=360-c*z-a*z-15,P=[ox,oy+a*z],Q=[ox+c*z,oy+a*z],R=[ox,oy];
    const sq=(p1,p2,col)=>{const dx=p2[0]-p1[0],dy=p2[1]-p1[1];return `<polygon points="${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p2[0]-dy},${p2[1]+dx} ${p1[0]-dy},${p1[1]+dx}" fill="${col}" fill-opacity=".85"/>`};
    return sq(R,P,'var(--B)')+sq(P,Q,'var(--Y)')+sq(Q,R,'var(--R)')+`<polygon points="${P.join(',')} ${Q.join(',')} ${R.join(',')}" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`});
  const o=M.out(b);
  function up(){const a=A.v,c=B.v;o.textContent=`${M.F(a,1)}² + ${M.F(c,1)}² = ${M.F(a*a,2)} + ${M.F(c*c,2)} = ${M.F(a*a+c*c,2)}, donc l'hypoténuse vaut ${M.F(Math.hypot(a,c),3)}`;sc.redraw()}
  up();
}});

addFiche({id:'ge-trigo',
phrase:"La trigonométrie relie les angles et les longueurs : connaître un angle et une distance suffit pour calculer une hauteur ou une distance inaccessible.",
idee:"Hipparque (IIᵉ siècle av. J.-C.) dresse des tables de cordes pour l'astronomie ; les mathématiciens indiens inventent le sinus, les savants arabes le cosinus et la tangente. Sur le cercle de rayon 1, un angle θ donne un point de coordonnées (cos θ ; sin θ) : c'est la définition qui marche pour tous les angles.",
essentiel:["Dans un triangle rectangle : cos = adjacent ÷ hypoténuse, sin = opposé ÷ hypoténuse, tan = opposé ÷ adjacent.","Sur le cercle unité, le point d'angle θ a pour coordonnées (cos θ ; sin θ), donc cos² θ + sin² θ = 1.","Hauteur inaccessible : h = d × tan θ, avec d la distance au pied et θ l'angle sous lequel on voit le sommet."],
resultats:[["Identité fondamentale","cos² θ + sin² θ = 1."],["Formules d'addition","cos(a + b) = cos a cos b − sin a sin b ; sin(a + b) = sin a cos b + cos a sin b."],["Loi des sinus","a/sin A = b/sin B = c/sin C dans tout triangle."]],
exo:{q:"Depuis 30 m du pied d'un arbre, on voit son sommet sous un angle de 35°. Quelle est sa hauteur (yeux à 1,6 m) ?",a:"h = 30 × tan 35° + 1,6 ≈ 30 × 0,700 + 1,6 ≈ 22,6 m."},
test:"Explique pourquoi cos² θ + sin² θ = 1 est le théorème de Pythagore déguisé.",
info:"Rotations en 2D et 3D, synthèse sonore, GPS : sinus et cosinus partout.",
essai:"Tourne l'angle : le point du cercle a pour coordonnées (cos θ ; sin θ). Puis règle la distance pour calculer une hauteur.",
demo(b,M){
  const p=M.plot(b,{eq:[1.5,1.25],xs:0.5,ys:0.5,h:280},g=>{const t=T.v*Math.PI/180,c=Math.cos(t),s=Math.sin(t);return g.param(Math.cos,Math.sin,0,6.3,120,'var(--line)',2)+g.line(0,0,c,0,'var(--B)',4)+g.line(c,0,c,s,'var(--R)',4)+g.line(0,0,c,s,'var(--ink)',2.5)+g.param(u=>0.25*Math.cos(u),u=>0.25*Math.sin(u),0,t,40,'var(--Y)',3)+g.dot(c,s,'var(--ink)',7)});
  const T=M.slider(b,{label:'Angle θ',min:0,max:360,val:35,fmt:v=>v+'°'},up);const[k1,k2,k3]=M.kf(b,['cos θ (bleu)','sin θ (rouge)','tan θ']);
  const D=M.slider(b,{label:'Distance au pied de l\'arbre',min:5,max:80,val:30,fmt:v=>v+' m'},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){const t=T.v*Math.PI/180;k1.textContent=M.F(Math.cos(t),3);k2.textContent=M.F(Math.sin(t),3);k3.textContent=Math.abs(Math.cos(t))<1e-6?'∞':M.F(Math.tan(t),3);o.textContent=T.v>0&&T.v<90?`Hauteur visée sous ${T.v}° à ${D.v} m : ${D.v} × tan θ ≈ ${M.F(D.v*Math.tan(t),1)} m`:'Pour viser une hauteur, choisis un angle entre 0° et 90°.';p.redraw()}
  up();
}});

addFiche({id:'ge-repere',
phrase:"Un repère, c'est une grille qui donne une adresse (x ; y) à chaque point. Les figures deviennent alors des équations, et la géométrie devient du calcul.",
idee:"Descartes (La Géométrie, 1637) et Fermat ont la même idée : repérer chaque point par des nombres. Une droite devient y = mx + p, un cercle (x − a)² + (y − b)² = r², et des problèmes de construction se résolvent par l'algèbre. C'est la naissance de la géométrie analytique.",
essentiel:["Distance AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²), milieu = moyenne des coordonnées.","Droite : y = mx + p, avec m = (y<sub>B</sub> − y<sub>A</sub>)/(x<sub>B</sub> − x<sub>A</sub>) la pente.","Deux droites sont parallèles si elles ont la même pente, perpendiculaires si le produit des pentes vaut −1."],
resultats:[["Équation de droite","Toute droite a une équation ax + by + c = 0."],["Cercle","Le cercle de centre (a ; b) et de rayon r a pour équation (x − a)² + (y − b)² = r²."],["Perpendicularité","Deux droites de pentes m et m′ sont perpendiculaires si mm′ = −1."]],
exo:{q:"Donne l'équation de la droite passant par A(1 ; 2) et B(3 ; 6).",a:"Pente m = (6 − 2)/(3 − 1) = 2, puis 2 = 2 × 1 + p donne p = 0 : y = 2x."},
test:"Explique pourquoi la pente est la même quel que soit le couple de points choisis sur une droite.",
info:"Tout le graphisme sur écran (pixels, SVG, jeux vidéo) repose sur des coordonnées.",
essai:"Déplace A et B : la distance, le milieu et l'équation de la droite se recalculent.",
demo(b,M){
  const S=[['A : x',-1],['A : y',-1],['B : x',3],['B : y',2]].map(([l,v])=>M.slider(b,{label:l,min:-4,max:4,step:0.5,val:v,fmt:x=>M.F(x,1)},up));
  const p=M.plot(b,{eq:[5,3.6],xs:1,ys:1,h:280},g=>{const[x1,y1,x2,y2]=S.map(s=>s.v);let o='';if(x1!==x2){const m=(y2-y1)/(x2-x1),q=y1-m*x1;o+=g.line(-6,m*-6+q,6,m*6+q,'var(--line)',2)}else o+=g.vline(x1,'var(--line)',2,'');return o+g.line(x1,y1,x2,y1,'var(--B)',2,'stroke-dasharray="4 4"')+g.line(x2,y1,x2,y2,'var(--R)',2,'stroke-dasharray="4 4"')+g.line(x1,y1,x2,y2,'var(--ink)',3)+g.dot(x1,y1,'var(--B)',7)+g.dot(x2,y2,'var(--R)',7)+g.dot((x1+x2)/2,(y1+y2)/2,'var(--Y)',6)});
  const[k1,k2,k3]=M.kf(b,['Distance AB','Milieu','Droite (AB)']);
  function up(){const[x1,y1,x2,y2]=S.map(s=>s.v);k1.textContent=M.F(Math.hypot(x2-x1,y2-y1),3);k2.textContent=`(${M.F((x1+x2)/2,2)} ; ${M.F((y1+y2)/2,2)})`;if(x1===x2)k3.textContent=`x = ${M.F(x1,1)}`;else{const m=(y2-y1)/(x2-x1),q=y1-m*x1;k3.textContent=`y = ${M.F(m,2)}x ${q<0?'−':'+'} ${M.F(Math.abs(q),2)}`}p.redraw()}
  up();
}});

addFiche({id:'ge-transf',
phrase:"Les transformations déplacent une figure sans la déformer (translation, rotation, symétrie), ou en l'agrandissant sans changer sa forme (homothétie).",
idee:"Felix Klein (programme d'Erlangen, 1872) propose de définir chaque géométrie par ses transformations : la géométrie euclidienne étudie ce qui ne change pas par translations, rotations et symétries (les isométries). Les longueurs et les angles se conservent ; avec les homothéties, seuls les angles et les rapports restent.",
essentiel:["Isométries (translation, rotation, symétrie) : elles conservent longueurs, angles et aires.","Homothétie de rapport k : longueurs × |k|, aires × k², angles conservés.","Composer deux symétries axiales donne une translation (axes parallèles) ou une rotation (axes sécants)."],
resultats:[["Classification","Toute isométrie du plan est une translation, une rotation, une symétrie axiale ou une symétrie glissée."],["Composition","Deux symétries d'axes sécants en O, faisant un angle α, donnent la rotation de centre O et d'angle 2α."],["Programme d'Erlangen","Une géométrie, c'est l'étude des propriétés invariantes par un groupe de transformations."]],
exo:{q:"Quelle transformation obtient-on en appliquant deux rotations de 90° de même centre ?",a:"Une rotation de 180°, qui est aussi la symétrie centrale de ce centre."},
test:"Explique pourquoi une symétrie axiale inverse le sens de lecture d'une lettre, alors qu'une rotation ne le fait pas.",
info:"Animation, sprites de jeux vidéo, transformations CSS : translate, rotate, scale.",
essai:"Choisis une transformation et règle-la : la lettre F bleue est l'original, la rouge son image.",
demo(b,M){
  let k='r';M.seg(b,[['t','Translation'],['r','Rotation'],['s','Symétrie axiale'],['h','Homothétie']],k,v=>{k=v;up()});
  const F=[[0,0],[0,2],[1.2,2],[1.2,1.7],[0.35,1.7],[0.35,1.15],[1,1.15],[1,0.85],[0.35,0.85],[0.35,0]].map(([x,y])=>[x+0.6,y+0.3]);
  const tf=([x,y])=>{const v=P.v;if(k==='t')return[x+v,y+v/2];if(k==='r'){const t=v*Math.PI/180*45;return[x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)]}if(k==='s'){const t=v*Math.PI/8,c=Math.cos(2*t),s=Math.sin(2*t);return[c*x+s*y,s*x-c*y]}return[x*v,y*v]};
  const p=M.plot(b,{eq:[4.2,3.2],xs:1,ys:1,h:300},g=>{const pg=(pts,col,op)=>`<polygon points="${pts.map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="${col}" fill-opacity="${op}" stroke="${col}" stroke-width="2"/>`;let o='';if(k==='s'){const t=P.v*Math.PI/8;o+=g.line(-6*Math.cos(t),-6*Math.sin(t),6*Math.cos(t),6*Math.sin(t),'var(--Y)',3)}return o+pg(F,'var(--B)',.5)+pg(F.map(tf),'var(--R)',.75)+g.dot(0,0,'var(--ink)',5)});
  const P=M.slider(b,{label:'Réglage',min:-2,max:2,step:0.05,val:1,fmt:v=>M.F(v,2)},up);const o=M.out(b);o.style.fontSize='18px';
  function up(){const v=P.v;o.textContent=k==='t'?`Translation de vecteur (${M.F(v,2)} ; ${M.F(v/2,2)}) : longueurs et angles conservés.`:k==='r'?`Rotation de ${M.F(v*45,1)}° autour de l'origine : longueurs et angles conservés.`:k==='s'?`Symétrie d'axe incliné à ${M.F(v*22.5,1)}° : l'image est retournée.`:`Homothétie de rapport ${M.F(v,2)} : longueurs × ${M.F(Math.abs(v),2)}, aires × ${M.F(v*v,2)}.`;p.redraw()}
  up();
}});

addFiche({id:'ge-coniques',
phrase:"Les coniques (cercle, ellipse, parabole, hyperbole) sont les courbes qu'on obtient en coupant un cône. Ce sont aussi les trajectoires des planètes et des comètes.",
idee:"Apollonius de Perge (IIIᵉ siècle av. J.-C.) les étudie en détail. Kepler (1609) découvre que les planètes décrivent des ellipses dont le Soleil occupe un foyer, et Newton explique pourquoi. Une seule équation les réunit : r = p / (1 + e cos θ), où l'excentricité e décide de la forme.",
essentiel:["e = 0 : cercle ; 0 < e < 1 : ellipse ; e = 1 : parabole ; e > 1 : hyperbole.","Ellipse : la somme des distances aux deux foyers est constante (méthode du jardinier).","Parabole : tout rayon parallèle à l'axe se réfléchit vers le foyer (antennes, phares)."],
resultats:[["Équation polaire","Une conique de foyer O s'écrit r = p/(1 + e cos θ)."],["Première loi de Kepler","Les planètes décrivent des ellipses dont le Soleil est un foyer."],["Équations cartésiennes","Ellipse x²/a² + y²/b² = 1, hyperbole x²/a² − y²/b² = 1, parabole y = ax²."]],
exo:{q:"L'orbite de la Terre a une excentricité d'environ 0,017. Est-elle très allongée ?",a:"Non : avec e ≈ 0,017, c'est presque un cercle. La distance au Soleil ne varie que d'environ 3 % sur l'année."},
test:"Explique pourquoi une antenne parabolique concentre le signal en un seul point.",
info:"Calcul de trajectoires spatiales, optique, tracés de courbes de Bézier rationnelles.",
essai:"Fais varier l'excentricité : le cercle s'étire en ellipse, s'ouvre en parabole à e = 1, puis en hyperbole.",
demo(b,M){
  const p=M.plot(b,{eq:[5,3.4],xs:1,ys:1,h:300},g=>{const e=E.v,pp=1.6,r=t=>pp/(1+e*Math.cos(t));let o='';const seg=[];let cur='';for(let i=0;i<=720;i++){const t=-Math.PI+2*Math.PI*i/720,rr=r(t);if(rr>0&&rr<40){const x=rr*Math.cos(t),y=rr*Math.sin(t);cur+=(cur?'L':'M')+g.X(x).toFixed(1)+' '+g.Y(y).toFixed(1)}else{if(cur)seg.push(cur);cur=''}}if(cur)seg.push(cur);o+=seg.map(d=>`<path d="${d}" fill="none" stroke="var(--B)" stroke-width="3"/>`).join('');return o+g.dot(0,0,'var(--Y)',8)});
  const E=M.slider(b,{label:'Excentricité e',min:0,max:2,step:0.01,val:0.5,fmt:v=>M.F(v,2)},up);const o=M.out(b);
  function up(){const e=E.v;o.textContent=(e<0.005?'Cercle':e<0.995?'Ellipse':e<1.005?'Parabole':'Hyperbole')+` (e = ${M.F(e,2)}). Le point jaune est un foyer.`;p.redraw()}
  up();
}});

addFiche({id:'ge-proj',
phrase:"En perspective, les rails parallèles semblent se rejoindre à l'horizon. La géométrie projective ajoute ces points de fuite comme de vrais points.",
idee:"Les peintres de la Renaissance (Brunelleschi, Alberti, vers 1420-1435) découvrent les règles de la perspective. Desargues (1639) en fait une géométrie : on ajoute à chaque direction un point à l'infini, où se rencontrent les parallèles. Deux droites distinctes se coupent alors toujours en exactement un point.",
essentiel:["Projeter depuis un œil envoie les droites sur des droites, mais ne conserve ni longueurs ni parallélisme.","Des droites parallèles au sol convergent vers un même point de fuite sur la ligne d'horizon.","Le birapport de quatre points alignés est conservé par toute projection."],
resultats:[["Droites projectives","Deux droites distinctes du plan projectif se coupent en un point unique."],["Théorème de Desargues","Deux triangles en perspective par rapport à un point le sont par rapport à une droite."],["Birapport","Il est invariant par projection : c'est l'invariant fondamental de cette géométrie."]],
exo:{q:"Pourquoi les poteaux électriques le long d'une route droite paraissent-ils de plus en plus rapprochés ?",a:"Leur image est à une distance proportionnelle à 1/profondeur : des espacements égaux au sol deviennent de plus en plus petits sur l'image, vers le point de fuite."},
test:"Explique pourquoi les lignes horizontales d'une façade vue de face ne convergent pas.",
info:"Vision par ordinateur, réalité augmentée, calibration de caméras : on calcule avec des coordonnées homogènes.",
essai:"Change la hauteur de l'œil et le décalage : les rails et les lignes du carrelage convergent toujours vers le même point de fuite.",
demo(b,M){
  const Hc=M.slider(b,{label:'Hauteur de l\'œil',min:0.5,max:6,step:0.1,val:1.7,fmt:v=>M.F(v,1)+' m'},up),Dx=M.slider(b,{label:'Décalage latéral',min:-3,max:3,step:0.1,val:0,fmt:v=>M.F(v,1)+' m'},up);
  const sc=M.svg(b,260,(W,H)=>{const hz=70,f=W*0.55,cx=W/2,pr=(X,Z)=>[cx+f*(X-Dx.v)/Z,hz+f*Hc.v/Z/3];let s=`<rect x="0" y="0" width="${W}" height="${hz}" fill="var(--pan)"/><line x1="0" y1="${hz}" x2="${W}" y2="${hz}" stroke="var(--ink)" stroke-width="1.5"/>`;
    for(let X=-6;X<=6;X+=1){const a=pr(X,0.6),c=pr(X,400);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${X===-1||X===1?'var(--R)':'var(--line)'}" stroke-width="${X===-1||X===1?3:1}"/>`}
    for(let Z=1;Z<=40;Z*=1.35){const a=pr(-6,Z),c=pr(6,Z);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="var(--line)"/>`}
    return s+`<circle cx="${cx}" cy="${hz}" r="6" fill="var(--Y)" stroke="var(--ink)"/><text x="${cx+10}" y="${hz-8}" font-size="13" fill="var(--ink)">point de fuite</text>`});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent='Les deux rails rouges sont parallèles au sol, mais leurs images se coupent sur l\'horizon.';sc.redraw()}
  up();
}});

addFiche({id:'ge-noneucl',
phrase:"Sur une sphère, la somme des angles d'un triangle dépasse 180°. Il existe d'autres géométries, tout aussi cohérentes que celle d'Euclide.",
idee:"Pendant 2 000 ans, on tente de déduire le postulat des parallèles des autres axiomes d'Euclide. Vers 1830, Lobatchevski et Bolyai construisent une géométrie où il est faux (hyperbolique) ; Riemann (1854) décrit la géométrie sphérique et les espaces courbes. La géométrie euclidienne n'est qu'un cas parmi d'autres.",
essentiel:["Euclidienne : somme des angles = 180°. Sphérique : plus de 180°. Hyperbolique : moins de 180°.","Sur une sphère de rayon R, l'excès angulaire d'un triangle vaut son aire divisée par R².","Les « droites » deviennent les chemins les plus courts : les grands cercles sur la sphère."],
resultats:[["Girard","Aire d'un triangle sphérique = R² × (A + B + C − π)."],["Indépendance","Le postulat des parallèles ne se déduit pas des autres axiomes d'Euclide."],["Courbure","Le signe de la courbure (positive, nulle, négative) décide du type de géométrie."]],
exo:{q:"Un avion part du pôle Nord, descend jusqu'à l'équateur, longe l'équateur sur un quart de tour, puis remonte au pôle. Quelle est la somme des angles de ce triangle ?",a:"90° + 90° + 90° = 270°, soit 90° de plus qu'un triangle plat."},
test:"Explique pourquoi un petit triangle tracé sur un terrain de foot a une somme d'angles quasiment égale à 180°.",
info:"La géométrie hyperbolique sert à représenter de grands arbres et réseaux (embeddings hyperboliques).",
essai:"Écarte les deux points de l'équateur : le triangle sphérique grandit, et la somme de ses angles dépasse 180° d'autant.",
demo(b,M){
  const D=M.slider(b,{label:'Écart en longitude',min:5,max:180,val:90,fmt:v=>v+'°'},up);
  const sc=M.fixed(b,320,300,()=>{const R=125,cx=160,cy=155,tl=0.42,pr=([x,y,z])=>{const y2=y*Math.cos(tl)-z*Math.sin(tl),z2=y*Math.sin(tl)+z*Math.cos(tl);return[cx+R*x,cy-R*y2,z2]};
    const arc=(a,c,n=40)=>{const om=Math.acos(Math.max(-1,Math.min(1,a[0]*c[0]+a[1]*c[1]+a[2]*c[2])));let pts=[];for(let i=0;i<=n;i++){const t=i/n,s1=Math.sin((1-t)*om)/Math.sin(om||1e-9),s2=Math.sin(t*om)/Math.sin(om||1e-9);pts.push(pr([a[0]*s1+c[0]*s2,a[1]*s1+c[1]*s2,a[2]*s1+c[2]*s2]))}return pts};
    const N=[0,1,0],d=D.v*Math.PI/180,P1=[Math.sin(-d/2),0,Math.cos(-d/2)],P2=[Math.sin(d/2),0,Math.cos(d/2)];
    let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--pan)" stroke="var(--ink)" stroke-width="2"/>`;const eq=[];for(let i=0;i<=120;i++){const t=2*Math.PI*i/120;eq.push(pr([Math.sin(t),0,Math.cos(t)]))}s+=`<polyline points="${eq.filter(p=>p[2]>0).map(p=>p[0]+','+p[1]).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
    const tri=[...arc(N,P1),...arc(P1,P2,60),...arc(P2,N)];s+=`<polygon points="${tri.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="var(--Y)" fill-opacity=".55" stroke="var(--R)" stroke-width="3"/>`;
    return s+[N,P1,P2].map(q=>{const p=pr(q);return `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--ink)"/>`}).join('')});
  const o=M.out(b);
  function up(){o.textContent=`Angles : 90° + 90° + ${D.v}° = ${180+D.v}°, soit ${D.v}° de plus qu'un triangle plat. Sur la Terre, ce triangle couvre environ ${M.F(6371**2*D.v*Math.PI/180/1e6,1)} millions de km².`;sc.redraw()}
  up();
}});

addFiche({id:'ge-algebrique',
phrase:"La géométrie algébrique étudie les courbes et surfaces définies par des équations polynomiales, et leurs intersections, comme des objets à part entière.",
idee:"Descartes transforme les courbes en équations ; Bézout (1779) montre que deux courbes de degrés m et n se coupent en m × n points, à condition de compter les points complexes, à l'infini et avec multiplicité. Au XXᵉ siècle, Zariski puis Grothendieck refondent le domaine, qui devient l'un des plus puissants des mathématiques.",
essentiel:["Une courbe algébrique est l'ensemble des solutions d'une équation P(x, y) = 0.","Bézout : deux courbes de degrés m et n se coupent en m × n points, comptés correctement.","On étudie les solutions en même temps sur ℝ, sur ℂ et modulo p : la même équation, plusieurs mondes."],
resultats:[["Théorème de Bézout","Deux courbes projectives sans composante commune, de degrés m et n, ont m × n points d'intersection comptés avec multiplicité."],["Nullstellensatz (Hilbert)","Il fait correspondre les ensembles de solutions et les idéaux de polynômes."],["Genre","Une courbe lisse de degré d a pour genre (d − 1)(d − 2)/2."]],
exo:{q:"Combien de points d'intersection au plus entre un cercle et une parabole ?",a:"Degrés 2 et 2 : au plus 2 × 2 = 4 points réels."},
test:"Explique pourquoi une droite qui ne touche pas un cercle a quand même deux points d'intersection, mais complexes.",
info:"Robotique (positions d'un bras articulé), cryptographie, vision par ordinateur : on y résout des systèmes polynomiaux.",
essai:"Déplace la droite : elle coupe le cercle en 2, 1 ou 0 points réels. Bézout en annonce toujours 2, en comptant les points complexes.",
demo(b,M){
  const Rr=M.slider(b,{label:'Rayon du cercle',min:0.5,max:2.5,step:0.05,val:1.5,fmt:v=>M.F(v,2)},up),Mm=M.slider(b,{label:'Pente de la droite',min:-3,max:3,step:0.05,val:0.5,fmt:v=>M.F(v,2)},up),Pp=M.slider(b,{label:'Ordonnée à l\'origine',min:-4,max:4,step:0.05,val:1,fmt:v=>M.F(v,2)},up);
  const sol=()=>{const r=Rr.v,m=Mm.v,q=Pp.v,A=1+m*m,B=2*m*q,C=q*q-r*r,D=B*B-4*A*C;return{D,xs:D<0?[]:[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)],m,q,A,B}};
  const p=M.plot(b,{eq:[3.6,2.7],xs:1,ys:1,h:280},g=>{const s=sol();return g.param(t=>Rr.v*Math.cos(t),t=>Rr.v*Math.sin(t),0,6.3,120,'var(--B)',3)+g.line(-5,s.m*-5+s.q,5,s.m*5+s.q,'var(--R)',3)+s.xs.map(x=>g.dot(x,s.m*x+s.q,'var(--Y)',8)).join('')});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const s=sol();o.textContent=s.D>1e-9?'2 points réels.':s.D>-1e-9?'1 point double (droite tangente) : il compte deux fois.':`0 point réel, mais 2 points complexes : x = ${M.F(-s.B/(2*s.A),2)} ± ${M.F(Math.sqrt(-s.D)/(2*s.A),2)}i.`;p.redraw()}
  up();
}});

addFiche({id:'to-dist',
phrase:"Une distance dit à quel point deux objets sont proches. Il en existe plusieurs : à vol d'oiseau, en suivant les rues d'une ville, ou en ne regardant que le plus grand écart.",
idee:"Fréchet (1906) dégage la notion d'espace métrique : un ensemble muni d'une distance qui vérifie trois règles. La même définition s'applique aux points du plan, aux fonctions, aux mots ou aux images, et toute la théorie des limites s'y transpose.",
essentiel:["Une distance : d(x, y) ≥ 0, nulle seulement si x = y ; symétrique ; et d(x, z) ≤ d(x, y) + d(y, z).","Dans le plan : euclidienne √(Δx² + Δy²), Manhattan |Δx| + |Δy|, maximum max(|Δx|, |Δy|).","La « boule » de rayon r a une forme différente selon la distance : disque, losange ou carré."],
resultats:[["Inégalité triangulaire","d(x, z) ≤ d(x, y) + d(y, z) : le détour n'est jamais plus court."],["Équivalence en dimension finie","Toutes les normes de ℝⁿ définissent les mêmes suites convergentes."],["Distance d'édition","Le nombre minimal d'opérations pour changer un mot en un autre est une distance."]],
exo:{q:"Calcule les trois distances entre (0 ; 0) et (3 ; 4).",a:"Euclidienne : 5 ; Manhattan : 3 + 4 = 7 ; maximum : 4."},
test:"Explique pourquoi un taxi à Manhattan ne peut pas utiliser la distance à vol d'oiseau.",
info:"Recherche des plus proches voisins, clustering (k-moyennes), correction orthographique (distance d'édition).",
essai:"Choisis une distance : la « boule » de rayon r change de forme. Déplace le point pour comparer les trois distances.",
demo(b,M){
  let k='e';M.seg(b,[['e','Euclidienne'],['m','Manhattan'],['x','Maximum']],k,v=>{k=v;up()});
  const p=M.plot(b,{eq:[3.2,2.4],xs:1,ys:1,h:280},g=>{const r=R.v,x=X.v,y=Y.v;let o=k==='e'?g.param(t=>r*Math.cos(t),t=>r*Math.sin(t),0,6.3,100,'var(--B)',3):k==='m'?`<polygon points="${[[r,0],[0,r],[-r,0],[0,-r]].map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="var(--B)" fill-opacity=".15" stroke="var(--B)" stroke-width="3"/>`:`<polygon points="${[[r,r],[-r,r],[-r,-r],[r,-r]].map(q=>g.X(q[0])+','+g.Y(q[1])).join(' ')}" fill="var(--B)" fill-opacity=".15" stroke="var(--B)" stroke-width="3"/>`;return o+g.line(0,0,x,0,'var(--mut)',1.5,'stroke-dasharray="4 4"')+g.line(x,0,x,y,'var(--mut)',1.5,'stroke-dasharray="4 4"')+g.line(0,0,x,y,'var(--R)',2)+g.dot(0,0,'var(--ink)',5)+g.dot(x,y,'var(--R)',7)});
  const R=M.slider(b,{label:'Rayon r de la boule',min:0.5,max:2.2,step:0.1,val:1.5,fmt:v=>M.F(v,1)},up),X=M.slider(b,{label:'Point : x',min:-2.5,max:2.5,step:0.1,val:1.2,fmt:v=>M.F(v,1)},up),Y=M.slider(b,{label:'Point : y',min:-2,max:2,step:0.1,val:0.9,fmt:v=>M.F(v,1)},up);
  const[k1,k2,k3]=M.kf(b,['Euclidienne','Manhattan','Maximum']);
  function up(){const x=X.v,y=Y.v;k1.textContent=M.F(Math.hypot(x,y),2);k2.textContent=M.F(Math.abs(x)+Math.abs(y),2);k3.textContent=M.F(Math.max(Math.abs(x),Math.abs(y)),2);p.redraw()}
  up();
}});

addFiche({id:'to-ouv',
phrase:"Un ensemble est ouvert si chacun de ses points a un peu de place autour de lui, sans toucher le bord. ]0, 1[ est ouvert, [0, 1] ne l'est pas.",
idee:"Hausdorff (1914) fonde la topologie générale sur la notion de voisinage, puis on retient les ouverts comme notion de base. Leur intérêt : la continuité s'exprime sans distance (f est continue si l'image réciproque de tout ouvert est ouverte), ce qui permet de parler de proximité dans des espaces très généraux.",
essentiel:["Ouvert : autour de chaque point, une petite boule reste entièrement dans l'ensemble.","Fermé : son complémentaire est ouvert ; il contient les limites de ses suites convergentes.","Continuité topologique : l'image réciproque d'un ouvert est un ouvert."],
resultats:[["Axiomes","Toute union d'ouverts est ouverte ; toute intersection finie d'ouverts est ouverte."],["Fermés et suites","Dans un espace métrique, F est fermé si et seulement s'il contient la limite de toute suite convergente de F."],["Continuité","f est continue si et seulement si l'image réciproque de tout ouvert est un ouvert."]],
exo:{q:"L'intervalle [0, 1[ est-il ouvert ? fermé ?",a:"Ni l'un ni l'autre : aucune boule autour de 0 n'y est contenue (pas ouvert), et la suite 1 − 1/n tend vers 1 qui n'y est pas (pas fermé)."},
test:"Explique pourquoi le point 1 empêche [0, 1] d'être ouvert.",
info:"Les notions d'ouvert et de voisinage fondent l'analyse numérique, la théorie de la mesure et l'apprentissage statistique.",
essai:"Choisis l'intervalle et déplace le point : on cherche une petite marge autour de lui qui reste dans l'ensemble. Au bord d'un fermé, c'est impossible.",
demo(b,M){
  let k='o';M.seg(b,[['o',']0, 1[ (ouvert)'],['f','[0, 1] (fermé)']],k,v=>{k=v;up()});
  const X=M.slider(b,{label:'Point x',min:0,max:1,step:0.01,val:0.9,fmt:v=>M.F(v,2)},up);
  const p=M.plot(b,{x:[-0.25,1.25],y:[-1,1],xs:0.25,h:140,L:12},g=>{const x=X.v,inside=k==='o'?x>0&&x<1:true,e=Math.min(x,1-x);let o=g.line(0,0,1,0,'var(--B)',8);o+=k==='o'?g.dot(0,0,'var(--bg)',7)+g.dot(1,0,'var(--bg)',7):g.dot(0,0,'var(--B)',7)+g.dot(1,0,'var(--B)',7);if(inside&&e>0)o+=g.line(x-e*0.9,0.35,x+e*0.9,0.35,'var(--Y)',8);return o+g.dot(x,0,'var(--R)',8)});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const x=X.v,e=Math.min(x,1-x);o.textContent=k==='o'?(x>0&&x<1?`Marge possible : ε = ${M.F(e*0.9,3)} (jaune). Tout point de ]0, 1[ en a une.`:`${M.F(x,2)} n'appartient pas à ]0, 1[.`):(x>0&&x<1?`Marge possible : ε = ${M.F(e*0.9,3)}.`:`Au bord, aucune marge ne marche : toute boule autour de ${M.F(x,0)} déborde. [0, 1] n'est pas ouvert.`);p.redraw()}
  up();
}});

addFiche({id:'to-complet',
phrase:"Un espace complet n'a pas de trous : une suite dont les termes se rapprochent de plus en plus finit forcément par converger vers un point de l'espace.",
idee:"Cauchy remarque que les suites qui se resserrent (suites de Cauchy) convergent dans ℝ, mais pas dans ℚ (la suite des décimales de √2). Banach (1922) en tire le théorème du point fixe : dans un espace complet, une application contractante a un unique point fixe, que l'on atteint en itérant. C'est un outil universel pour prouver qu'une équation a une solution.",
essentiel:["Suite de Cauchy : ses termes finissent par être tous aussi proches qu'on veut les uns des autres.","Complet : toute suite de Cauchy converge. ℝ l'est, ℚ non.","Point fixe de Banach : si f multiplie toute distance par au plus k, avec k < 1 (contraction), xₙ₊₁ = f(xₙ) converge vers l'unique solution de f(x) = x."],
resultats:[["Théorème du point fixe de Banach","Une contraction d'un espace métrique complet a un unique point fixe."],["Vitesse","L'erreur est multipliée par au plus k à chaque itération, k étant le facteur de contraction."],["Complétion","Tout espace métrique se complète, comme ℚ se complète en ℝ."]],
exo:{q:"Pourquoi la suite 1 ; 1,4 ; 1,41 ; 1,414 ; … ne converge-t-elle pas dans ℚ ?",a:"Ses termes se resserrent (suite de Cauchy), mais leur limite √2 n'est pas rationnelle : ℚ a un trou à cet endroit."},
test:"Explique pourquoi taper plusieurs fois « cos » sur une calculatrice donne toujours 0,739 environ.",
info:"Les algorithmes itératifs (PageRank, apprentissage par renforcement, solveurs) convergent grâce à des arguments de point fixe.",
essai:"Choisis un point de départ : en appliquant cos encore et encore, l'escalier converge vers le point fixe x = cos x, quel que soit le départ.",
demo(b,M){
  const p=M.plot(b,{x:[-0.2,1.7],y:[-0.2,1.3],xs:0.5,ys:0.5,h:280},g=>{let x=X.v,o=g.path(Math.cos,-0.2,1.7)+g.line(-0.2,-0.2,1.7,1.7,'var(--mut)',1.5),d='M'+g.X(x)+' '+g.Y(0);for(let i=0;i<N.v;i++){const y=Math.cos(x);d+=`L${g.X(x)} ${g.Y(y)}L${g.X(y)} ${g.Y(y)}`;x=y}return o+`<path d="${d}" fill="none" stroke="var(--R)" stroke-width="2"/>`+g.dot(0.7390851,0.7390851,'var(--Y)',7)});
  const X=M.slider(b,{label:'Point de départ x₀',min:0,max:1.6,step:0.01,val:1.5,fmt:v=>M.F(v,2)},up),N=M.slider(b,{label:'Nombre d\'itérations',min:1,max:30,val:8},up);const o=M.out(b);
  function up(){let x=X.v;for(let i=0;i<N.v;i++)x=Math.cos(x);o.textContent=`x${M.sup(N.v)} = ${M.F(x,6)} ; point fixe : 0,739085… (écart ${M.F(Math.abs(x-0.7390851),6)})`;p.redraw()}
  up();
}});

addFiche({id:'to-compact',
phrase:"Un ensemble compact est « fermé et borné » : on ne peut ni s'échapper à l'infini, ni tomber dans un trou au bord. Sur un compact, une fonction continue atteint toujours son maximum.",
idee:"Weierstrass et Bolzano montrent qu'une suite bornée de réels a une sous-suite convergente. Borel et Lebesgue (vers 1900) dégagent la notion de compacité, que Fréchet nomme. Sa grande conséquence : sur un compact, toute fonction continue a un maximum et un minimum, ce qui garantit l'existence de solutions optimales.",
essentiel:["Dans ℝⁿ : compact ⇔ fermé et borné (Borel-Lebesgue).","Toute suite d'un compact a une sous-suite qui converge dans ce compact.","Une fonction continue sur un compact est bornée et atteint ses bornes."],
resultats:[["Bolzano-Weierstrass","Toute suite bornée de ℝⁿ a une sous-suite convergente."],["Bornes atteintes","Une fonction continue sur un compact atteint son maximum et son minimum."],["Heine","Une fonction continue sur un compact est uniformément continue."]],
exo:{q:"f(x) = x sur [0, 1[ a-t-elle un maximum ?",a:"Non : f prend des valeurs aussi proches de 1 qu'on veut, mais jamais 1. L'intervalle n'est pas fermé, donc pas compact."},
test:"Explique ce qui empêche f(x) = x d'avoir un maximum sur [0, +∞[.",
info:"En optimisation, on vérifie que l'ensemble des solutions admissibles est compact pour être sûr qu'un optimum existe.",
essai:"Change l'intervalle : sur [0, 1], la suite rouge atteint le maximum ; sur [0, 1[, elle s'en approche sans l'atteindre ; sur [0, +∞[, elle s'enfuit.",
demo(b,M){
  let k='c';M.seg(b,[['c','[0, 1]'],['o','[0, 1['],['i','[0, +∞[']],k,v=>{k=v;up()});
  const p=M.plot(b,{x:[-0.1,3.2],y:[-0.2,3.2],xs:0.5,ys:0.5,h:250},g=>{let o=g.path(x=>x,0,k==='i'?3.2:1,10,'var(--B)',4);if(k==='o')o+=g.dot(1,1,'var(--bg)',7);if(k==='c')o+=g.dot(1,1,'var(--Y)',9);for(let n=1;n<=12;n++){const x=k==='i'?n*0.25:1-1/(n+1);o+=g.dot(x,x,'var(--R)',4)}return o});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){o.textContent=k==='c'?'[0, 1] est fermé et borné : f(x) = x atteint son maximum 1.':k==='o'?'Borné mais pas fermé : les valeurs approchent 1 sans l\'atteindre. Pas de maximum.':'Fermé mais pas borné : f grandit sans limite. Pas de maximum.';p.redraw()}
  up();
}});

addFiche({id:'to-connexe',
phrase:"Un ensemble connexe est « d'un seul tenant » : on peut aller de n'importe quel point à n'importe quel autre sans en sortir.",
idee:"Cantor et Jordan (fin XIXᵉ) cherchent à définir précisément ce qu'est un morceau d'un seul tenant. Une version simple : l'ensemble est connexe par arcs si deux points quelconques sont reliés par un chemin continu qui y reste. Le théorème des valeurs intermédiaires en devient un cas particulier : l'image continue d'un connexe est connexe.",
essentiel:["Connexe par arcs : deux points quelconques se relient par un chemin continu qui reste dans l'ensemble.","Les intervalles sont exactement les parties connexes de ℝ.","L'image d'un connexe par une fonction continue est connexe : c'est le théorème des valeurs intermédiaires généralisé."],
resultats:[["Parties connexes de ℝ","Ce sont les intervalles."],["Image continue","Si f est continue et A connexe, f(A) est connexe."],["Connexe par arcs","Connexe par arcs ⇒ connexe ; la réciproque est vraie pour les ouverts de ℝⁿ."]],
exo:{q:"Le cercle privé d'un point est-il connexe ? Et la droite réelle privée d'un point ?",a:"Le cercle privé d'un point reste d'un seul tenant (c'est un arc). La droite privée d'un point se coupe en deux morceaux : elle n'est pas connexe."},
test:"Explique pourquoi une fonction continue sur un intervalle ne peut pas sauter une valeur.",
info:"Planification de trajectoire en robotique : deux positions sont atteignables seulement si elles sont dans la même composante connexe.",
essai:"Choisis la forme et déplace l'arrivée : si l'ensemble est d'un seul tenant, un chemin existe ; s'il est en deux morceaux, impossible sans en sortir.",
demo(b,M){
  let k='a';M.seg(b,[['a','Un anneau'],['d','Deux disques séparés']],k,v=>{k=v;up()});
  const T=M.slider(b,{label:'Position de l\'arrivée',min:0,max:360,val:200,fmt:v=>v+'°'},up);
  const p=M.plot(b,{eq:[3.4,2.2],h:260},g=>{let o='';const t=T.v*Math.PI/180;let A,B,path='';if(k==='a'){o+=`<path d="M${g.X(1.8)} ${g.Y(0)} A ${g.X(1.8)-g.X(0)} ${g.X(1.8)-g.X(0)} 0 1 0 ${g.X(-1.8)} ${g.Y(0)} A ${g.X(1.8)-g.X(0)} ${g.X(1.8)-g.X(0)} 0 1 0 ${g.X(1.8)} ${g.Y(0)} M${g.X(0.9)} ${g.Y(0)} A ${g.X(0.9)-g.X(0)} ${g.X(0.9)-g.X(0)} 0 1 1 ${g.X(-0.9)} ${g.Y(0)} A ${g.X(0.9)-g.X(0)} ${g.X(0.9)-g.X(0)} 0 1 1 ${g.X(0.9)} ${g.Y(0)}" fill="var(--B)" fill-opacity=".3" fill-rule="evenodd" stroke="var(--B)" stroke-width="2"/>`;A=[1.35,0];B=[1.35*Math.cos(t),1.35*Math.sin(t)];o+=g.param(u=>1.35*Math.cos(u),u=>1.35*Math.sin(u),0,t,80,'var(--R)',3)}
    else{o+=g.param(u=>-1.6+0.9*Math.cos(u),u=>0.9*Math.sin(u),0,6.3,60,'var(--B)',2)+g.param(u=>1.6+0.9*Math.cos(u),u=>0.9*Math.sin(u),0,6.3,60,'var(--B)',2);A=[-1.6,0];const right=Math.cos(t)>0;B=right?[1.6+0.6*Math.cos(t),0.6*Math.sin(t)]:[-1.6+0.6*Math.cos(t),0.6*Math.sin(t)];if(!right)o+=g.line(A[0],A[1],B[0],B[1],'var(--R)',3)}
    return o+g.dot(A[0],A[1],'var(--ink)',7)+g.dot(B[0],B[1],'var(--Y)',8)});
  const o=M.out(b);o.style.fontSize='18px';
  function up(){const t=T.v*Math.PI/180;o.textContent=k==='a'?'L\'anneau est d\'un seul tenant : un chemin rouge relie toujours le départ à l\'arrivée.':Math.cos(t)>0?'L\'arrivée est dans l\'autre disque : aucun chemin ne la relie au départ sans sortir de l\'ensemble.':'Départ et arrivée sont dans le même disque : un chemin existe.';p.redraw()}
  up();
}});

addFiche({id:'to-homeo',
phrase:"Pour un topologue, deux objets sont les mêmes si on peut déformer l'un en l'autre sans déchirer ni recoller. Une tasse et un donut, c'est pareil : chacun a un trou.",
idee:"Poincaré (Analysis situs, 1895) cherche ce qui ne change pas quand on déforme continûment une forme : ce sont les invariants topologiques, comme le nombre de trous. Un homéomorphisme est une bijection continue dans les deux sens ; deux espaces homéomorphes ont les mêmes invariants.",
essentiel:["Homéomorphisme : bijection continue dont la réciproque est continue (déformer sans déchirer ni recoller).","Un invariant (nombre de trous, de morceaux, de bouts) qui diffère prouve que deux formes ne sont pas homéomorphes.","Les surfaces fermées se classent par leur nombre de trous (et leur orientabilité)."],
resultats:[["Classification des surfaces","Toute surface fermée orientable est une sphère à g anses, g étant le nombre de trous."],["Invariance du domaine","ℝⁿ et ℝᵐ ne sont homéomorphes que si n = m."],["Caractéristique d'Euler","Elle vaut 2 − 2g pour une surface orientable à g trous."]],
exo:{q:"Les lettres O et D sont-elles équivalentes en topologie ? Et O et C ?",a:"O et D : oui, chacune est une boucle fermée. O et C : non, C a deux bouts libres et aucun trou."},
test:"Explique pourquoi on ne peut pas transformer une sphère en donut sans déchirer.",
info:"L'analyse topologique des données repère les « trous » dans des nuages de points (homologie persistante).",
essai:"Tape un mot : chaque lettre est classée selon son nombre de trous, son invariant principal (en majuscules d'imprimerie).",
demo(b,M){
  const H={A:1,B:2,D:1,O:1,P:1,Q:1,R:1};
  const i=M.el('input');i.type='text';i.id=M.id();i.value='TOPOLOGIE';i.maxLength=24;i.style.cssText='width:100%;min-height:50px;font-size:22px;padding:6px 12px;border:2px solid var(--ink);background:var(--bg);color:var(--ink);text-transform:uppercase';const lab=M.el('label','sl','<span>Un mot</span>');lab.htmlFor=i.id;b.append(lab,i);i.addEventListener('input',up);
  const g=M.html(b,'cg'),o=M.out(b);o.style.fontSize='18px';
  function up(){const w=i.value.toUpperCase().normalize('NFD').replace(/[^A-Z]/g,'').slice(0,24);g.style.gridTemplateColumns=`repeat(${Math.max(1,Math.min(12,w.length))},minmax(0,1fr))`;g.innerHTML=[...w].map(c=>{const h=H[c]||0;return `<span class="${h===2?'r':h===1?'b':''}" style="font-size:22px;min-height:56px">${c}<small style="font-size:13px">${h} trou${h>1?'s':''}</small></span>`}).join('');const grp=[0,1,2].map(h=>[...new Set([...w].filter(c=>(H[c]||0)===h))].join(' ')).map((s,h)=>s?`${h} trou${h>1?'s':''} : ${s}`:'').filter(Boolean);o.textContent=grp.join(' · ')||'Tape des lettres.'}
  up();
}});

addFiche({id:'to-alg',
phrase:"La topologie algébrique compte les trous d'une forme avec des nombres et des groupes. Par exemple, sommets − arêtes + faces vaut toujours 2 pour une forme sans trou.",
idee:"Euler (1758) remarque que V − A + F = 2 pour tout polyèdre convexe. Poincaré (1895) généralise : cette « caractéristique d'Euler » ne dépend que de la topologie de la surface, et vaut 2 − 2g pour une surface à g trous. Il invente aussi le groupe fondamental et l'homologie, qui transforment les questions de forme en questions d'algèbre.",
essentiel:["Caractéristique d'Euler χ = sommets − arêtes + faces ; elle ne dépend pas du découpage choisi.","Sphère : χ = 2 ; tore (un trou) : χ = 0 ; surface à g trous : χ = 2 − 2g.","Groupe fondamental et homologie comptent les boucles qu'on ne peut pas resserrer en un point."],
resultats:[["Formule d'Euler","V − A + F = 2 pour tout polyèdre convexe."],["Invariance","χ est un invariant topologique : deux surfaces homéomorphes ont la même."],["Groupe fondamental","Celui du cercle est ℤ (le nombre de tours) ; celui de la sphère est trivial."]],
exo:{q:"Un ballon de foot classique a 12 pentagones et 20 hexagones. Combien d'arêtes et de sommets ?",a:"F = 32 ; chaque arête est partagée par 2 faces : A = (12 × 5 + 20 × 6)/2 = 90. Avec χ = 2 : V = 2 + A − F = 60."},
test:"Explique pourquoi χ ne change pas quand on ajoute une arête qui coupe une face en deux.",
info:"L'homologie persistante détecte des structures (boucles, cavités) dans les données, de la biologie à la science des matériaux.",
essai:"Choisis un polyèdre : V − A + F vaut toujours 2. Puis ajoute des trous à la surface : χ diminue de 2 à chaque trou.",
demo(b,M){
  const PL={t:['Tétraèdre',4,6,4],c:['Cube',8,12,6],o:['Octaèdre',6,12,8],d:['Dodécaèdre',20,30,12],i:['Icosaèdre',12,30,20],f:['Ballon de foot',60,90,32]};let k='c';
  M.seg(b,Object.entries(PL).map(([a,v])=>[a,v[0]]),k,v=>{k=v;up()});const o=M.out(b);
  const G=M.slider(b,{label:'Nombre de trous g de la surface',min:0,max:4,val:1},up);
  const sc=M.fixed(b,460,170,()=>{const g=G.v;let s=`<ellipse cx="230" cy="85" rx="${120+g*25}" ry="70" fill="var(--B)" fill-opacity=".3" stroke="var(--B)" stroke-width="3"/>`;for(let i=0;i<g;i++){const x=230+(i-(g-1)/2)*70;s+=`<path d="M${x-24} 85 q24 18 48 0" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M${x-17} 90 q17 -12 34 0" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>`}return s});
  const o2=M.out(b);o2.style.fontSize='18px';
  function up(){const[n,V,A,F]=PL[k];o.textContent=`${n} : ${V} − ${A} + ${F} = ${V-A+F}`;const g=G.v;o2.textContent=`Surface à ${g} trou${g>1?'s':''} : χ = 2 − 2 × ${g} = ${2-2*g}`;sc.redraw()}
  up();
}});

addFiche({id:'to-noeuds',
phrase:"Un nœud mathématique, c'est une ficelle fermée enchevêtrée dans l'espace. La question : peut-on le dénouer sans couper la ficelle ?",
idee:"Kelvin (1867) imagine que les atomes sont des nœuds dans l'éther ; Tait dresse les premières tables de nœuds. Reidemeister (1927) montre que trois mouvements locaux suffisent pour passer d'un dessin à un autre du même nœud, et on invente des invariants (polynômes d'Alexander puis de Jones, 1984) pour prouver que deux nœuds sont différents.",
essentiel:["Deux nœuds sont équivalents si l'on passe de l'un à l'autre sans couper ni traverser la ficelle.","Les trois mouvements de Reidemeister suffisent à relier deux dessins d'un même nœud.","Un invariant (nombre de croisements minimal, coloriabilité, polynôme) qui diffère prouve que deux nœuds sont distincts."],
resultats:[["Reidemeister","Deux diagrammes représentent le même nœud si et seulement s'ils sont reliés par des mouvements de Reidemeister."],["Nœuds toriques","Le nœud T(p, q) (p, q premiers entre eux) a pour nombre de croisements min(p(q − 1), q(p − 1))."],["Polynôme de Jones","Il distingue le trèfle de son image dans un miroir."]],
exo:{q:"Combien de croisements a, au minimum, le nœud de trèfle T(2, 3) ?",a:"min(2 × 2, 3 × 1) = 3 croisements."},
test:"Explique pourquoi un dessin avec beaucoup de croisements peut quand même représenter le nœud trivial.",
info:"Biologie : des enzymes (topoisomérases) nouent et dénouent l'ADN ; on étudie leur action avec la théorie des nœuds.",
essai:"Règle p et q : le nœud torique s'enroule p fois autour de l'axe et q fois autour du tube.",
demo(b,M){
  const P=M.slider(b,{label:'p (tours autour de l\'axe)',min:1,max:7,val:2},up),Q=M.slider(b,{label:'q (tours autour du tube)',min:1,max:7,val:3},up);
  const sc=M.fixed(b,300,300,()=>{const p=P.v,q=Q.v,n=600,pts=[];for(let i=0;i<=n;i++){const t=2*Math.PI*i/n,r=2+Math.cos(q*t);pts.push([150+52*r*Math.cos(p*t),150+52*r*Math.sin(p*t),-Math.sin(q*t)])}let s='';for(let i=0;i<n;i++){const a=pts[i],c=pts[i+1],z=(a[2]+c[2])/2;s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${c[1].toFixed(1)}" stroke="${z>0?'var(--R)':'var(--B)'}" stroke-width="${z>0?6:4}" stroke-linecap="round" opacity="${z>0?1:.7}"/>`}return s});
  const o=M.out(b);o.style.fontSize='18px';const g=(x,y)=>y?g(y,x%y):x;
  function up(){const p=P.v,q=Q.v;o.textContent=g(p,q)!==1?`p et q ne sont pas premiers entre eux : on obtient ${g(p,q)} boucles enlacées, pas un seul nœud.`:p===1||q===1?'Nœud trivial : on peut le dénouer.':`Nœud torique T(${p}, ${q}) : au moins ${Math.min(p*(q-1),q*(p-1))} croisements${p*q===6?', c\'est le trèfle':''}.`;sc.redraw()}
  up();
}});

addFiche({id:'gd-courbes',
phrase:"La courbure dit à quel point une courbe tourne. Elle vaut 1/R, où R est le rayon du cercle qui épouse le mieux la courbe en ce point.",
idee:"Newton et Huygens étudient le rayon de courbure ; Euler (1760) et surtout Gauss (1827) l'étendent aux surfaces. Gauss découvre que la courbure d'une surface peut se mesurer sans sortir de la surface (Theorema egregium) : une fourmi sur un ballon peut savoir que le ballon est courbé.",
essentiel:["Courbure κ = 1/R, où R est le rayon du cercle osculateur (le cercle qui colle le mieux).","Pour y = f(x) : κ = |f″| / (1 + f′²)<sup>3/2</sup>.","Courbure de Gauss d'une surface : positive (sphère), nulle (cylindre, plan), négative (selle de cheval)."],
resultats:[["Cercle osculateur","En chaque point d'une courbe régulière, un cercle de rayon 1/κ la touche à l'ordre 2."],["Theorema egregium (Gauss)","La courbure de Gauss ne dépend que des mesures faites sur la surface."],["Gauss-Bonnet","L'intégrale de la courbure sur une surface fermée vaut 2π × χ."]],
exo:{q:"Quelle est la courbure d'un cercle de rayon 5 m ?",a:"κ = 1/5 = 0,2 m⁻¹, la même en tout point."},
test:"Explique pourquoi on peut aplatir une feuille enroulée en cylindre, mais pas une peau d'orange.",
info:"Tracé des routes et des voies ferrées (raccordements progressifs), conception de carrosseries et de polices de caractères.",
essai:"Déplace le point sur la courbe : le cercle osculateur rouge épouse la courbe, petit là où elle tourne fort.",
demo(b,M){
  const f=x=>Math.sin(x)+0.15*x*x,d1=x=>Math.cos(x)+0.3*x,d2=x=>-Math.sin(x)+0.3;
  const p=M.plot(b,{eq:[4.5,3],xs:1,ys:1,h:290},g=>{const x=X.v,y=f(x),a=d1(x),c=d2(x),k=c/Math.pow(1+a*a,1.5),R=1/k,n=[-a/Math.sqrt(1+a*a),1/Math.sqrt(1+a*a)];let o=g.path(f,-4.5,4.5);if(Math.abs(R)<30){const cx=x+n[0]*R,cy=y+n[1]*R;o+=g.param(t=>cx+Math.abs(R)*Math.cos(t),t=>cy+Math.abs(R)*Math.sin(t),0,6.3,160,'var(--R)',2.5)+g.line(x,y,cx,cy,'var(--R)',1.5,'stroke-dasharray="4 4"')}return o+g.dot(x,y,'var(--ink)',7)});
  const X=M.slider(b,{label:'Position sur la courbe',min:-3.5,max:3.5,step:0.05,val:1.5,fmt:v=>M.F(v,2)},up);const[k1,k2]=M.kf(b,['Courbure κ','Rayon 1/κ']);
  function up(){const x=X.v,a=d1(x),c=d2(x),k=Math.abs(c)/Math.pow(1+a*a,1.5);k1.textContent=M.F(k,3);k2.textContent=k<1e-3?'∞ (presque droite)':M.F(1/k,2);p.redraw()}
  up();
}});

addFiche({id:'gd-var',
phrase:"Une variété, c'est un espace qui ressemble à un plan quand on le regarde de près, comme la Terre, qui paraît plate à l'échelle d'un jardin.",
idee:"Riemann (1854) imagine des espaces de dimension quelconque, courbes, décrits localement par des coordonnées. Whitney (1936) donne la définition moderne : un atlas de cartes qui se recollent en douceur. On peut alors y faire du calcul différentiel, carte par carte, comme sur un globe couvert de cartes routières.",
essentiel:["Une variété de dimension n est couverte de cartes, chacune ressemblant à un morceau de ℝⁿ.","Les changements de carte sont lisses : on peut dériver de façon cohérente.","De près, la courbure est invisible : la somme des angles d'un petit triangle sur la Terre est presque 180°."],
resultats:[["Plongement de Whitney","Toute variété de dimension n se plonge dans ℝ²ⁿ."],["Espace tangent","En chaque point, une variété a un espace tangent de même dimension."],["Pas de carte globale","La sphère ne peut pas être couverte par une seule carte sans déchirure : il en faut au moins deux."]],
exo:{q:"Pourquoi toute carte plane du monde déforme-t-elle quelque chose (aires, angles ou distances) ?",a:"La sphère a une courbure de Gauss non nulle, et une carte plane a une courbure nulle : par le Theorema egregium de Gauss, aucune carte ne peut conserver toutes les distances."},
test:"Explique pourquoi on peut faire du calcul différentiel sur la Terre alors qu'elle n'est pas plate.",
info:"Les données réelles (images, sons) vivent souvent près d'une variété de petite dimension : c'est l'hypothèse de variété en apprentissage automatique.",
essai:"Agrandis le triangle tracé sur la Terre : petit, la somme de ses angles vaut quasiment 180° ; grand, la courbure apparaît.",
demo(b,M){
  const S=M.slider(b,{label:'Côté du triangle équilatéral',min:1,max:4,step:0.01,val:2,fmt:v=>M.F(Math.round(10**v),0)+' km'},up);
  const sc=M.fixed(b,320,260,()=>{const L=10**S.v,a=L/6371,R=110,cx=160,cy=130,ang=Math.min(1,a/1.2);let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--pan)" stroke="var(--ink)" stroke-width="2"/>`;const r=R*Math.min(0.95,a*0.9+0.05),bend=Math.min(1,a)*0.55,P=[0,1,2].map(i=>{const t=-Math.PI/2+i*2*Math.PI/3;return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
    for(let i=0;i<3;i++){const p1=P[i],p2=P[(i+1)%3],mx=(p1[0]+p2[0])/2,my=(p1[1]+p2[1])/2,qx=mx+(mx-cx)*bend,qy=my+(my-cy)*bend;s+=`<path d="M${p1[0]} ${p1[1]} Q${qx} ${qy} ${p2[0]} ${p2[1]}" fill="none" stroke="var(--R)" stroke-width="3"/>`}return s+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--ink)"/>`).join('')});
  const o=M.out(b);
  function up(){const L=10**S.v,a=L/6371,A=Math.acos(Math.cos(a)/(1+Math.cos(a)));const sum=3*A*180/Math.PI;o.textContent=a>=2*Math.PI/3?'Triangle trop grand pour la Terre.':`Somme des angles : ${M.F(sum,sum-180<0.01?6:3)}°, soit ${M.F(sum-180,sum-180<0.01?6:3)}° de plus que 180°.`;sc.redraw()}
  up();
}});

addFiche({id:'gd-riem',
phrase:"En géométrie riemannienne, l'espace lui-même peut être courbé, et les chemins les plus courts ne sont plus des droites. Sur la Terre, ce sont les grands cercles.",
idee:"Riemann (1854) définit une distance infinitésimale qui varie d'un point à l'autre (une métrique). Les géodésiques, chemins les plus courts, et la courbure se calculent à partir d'elle. Einstein (1915) s'en sert pour la relativité générale : la gravitation n'est pas une force, mais la courbure de l'espace-temps, et les planètes suivent des géodésiques.",
essentiel:["Une métrique riemannienne mesure longueurs et angles en chaque point, de façon variable.","Les géodésiques sont les chemins localement les plus courts ; sur une sphère, ce sont les grands cercles.","Relativité générale : la matière courbe l'espace-temps, et les corps suivent des géodésiques."],
resultats:[["Équation des géodésiques","Une géodésique est une courbe d'accélération nulle pour la métrique."],["Équations d'Einstein","G<sub>μν</sub> = (8πG/c⁴) T<sub>μν</sub> : la courbure de l'espace-temps est fixée par la matière et l'énergie."],["Hopf-Rinow","Dans une variété connexe et complète, deux points sont reliés par une géodésique minimisante."]],
exo:{q:"Pourquoi un vol Paris-Tokyo passe-t-il près de la Sibérie, et non en ligne droite sur une carte plate ?",a:"Le chemin le plus court sur la sphère est un arc de grand cercle, qui monte vers le nord ; sur une carte plate, il paraît courbé."},
test:"Explique pourquoi une ligne droite sur une carte du monde n'est généralement pas le plus court chemin.",
info:"Le GPS corrige le temps de ses horloges grâce à la relativité générale, faute de quoi il dériverait d'une dizaine de kilomètres par jour.",
essai:"Choisis un trajet : la route la plus courte (rouge, grand cercle) paraît courbée sur la carte plate, et elle est plus courte que la ligne droite de la carte (bleue).",
demo(b,M){
  const C={par:['Paris',48.86,2.35],ny:['New York',40.71,-74.01],tok:['Tokyo',35.68,139.69],syd:['Sydney',-33.87,151.21],ba:['Buenos Aires',-34.6,-58.38],nai:['Nairobi',-1.29,36.82]},TR=[['par','tok'],['par','ny'],['ny','tok'],['ba','syd'],['par','syd']];let k=0;
  M.seg(b,TR.map((t,i)=>[i,C[t[0]][0]+' → '+C[t[1]][0]]),0,v=>{k=v;up()});
  const rad=Math.PI/180,v3=(la,lo)=>[Math.cos(la*rad)*Math.cos(lo*rad),Math.cos(la*rad)*Math.sin(lo*rad),Math.sin(la*rad)],hav=(a,c)=>2*6371*Math.asin(Math.sqrt(Math.sin((c[1]-a[1])*rad/2)**2+Math.cos(a[1]*rad)*Math.cos(c[1]*rad)*Math.sin((c[2]-a[2])*rad/2)**2));
  const gc=(A,B,n=120)=>{const a=v3(A[1],A[2]),c=v3(B[1],B[2]),om=Math.acos(a[0]*c[0]+a[1]*c[1]+a[2]*c[2]);return Array.from({length:n+1},(_,i)=>{const t=i/n,s1=Math.sin((1-t)*om)/Math.sin(om),s2=Math.sin(t*om)/Math.sin(om),p=[a[0]*s1+c[0]*s2,a[1]*s1+c[1]*s2,a[2]*s1+c[2]*s2];return[Math.asin(p[2])/rad,Math.atan2(p[1],p[0])/rad]})};
  const sc=M.svg(b,250,(W,H)=>{const X=lo=>(lo+180)/360*W,Y=la=>(90-la)/180*H,[A,B]=TR[k].map(c=>C[c]);let s=`<rect x="0" y="0" width="${W}" height="${H}" fill="var(--pan)"/>`;for(let lo=-180;lo<=180;lo+=30)s+=`<line x1="${X(lo)}" y1="0" x2="${X(lo)}" y2="${H}" stroke="var(--line)"/>`;for(let la=-90;la<=90;la+=30)s+=`<line x1="0" y1="${Y(la)}" x2="${W}" y2="${Y(la)}" stroke="${la===0?'var(--mut)':'var(--line)'}"/>`;
    let d='',pl=null;gc(A,B).forEach(([la,lo])=>{if(pl!==null&&Math.abs(lo-pl)>180)d+=`M${X(lo)} ${Y(la)}`;else d+=(d?'L':'M')+X(lo).toFixed(1)+' '+Y(la).toFixed(1);pl=lo});
    s+=`<line x1="${X(A[2])}" y1="${Y(A[1])}" x2="${X(B[2])}" y2="${Y(B[1])}" stroke="var(--B)" stroke-width="2.5" stroke-dasharray="6 4"/><path d="${d}" fill="none" stroke="var(--R)" stroke-width="3"/>`;return s+[A,B].map(c=>`<circle cx="${X(c[2])}" cy="${Y(c[1])}" r="6" fill="var(--Y)" stroke="var(--ink)"/><text x="${X(c[2])+8}" y="${Y(c[1])-8}" font-size="13" font-weight="700" fill="var(--ink)">${c[0]}</text>`).join('')});
  const[k1,k2]=M.kf(b,['Grand cercle (rouge)','Ligne droite de la carte (bleu)']);M.note(b,'Carte équirectangulaire : longitude en abscisse, latitude en ordonnée.');
  function up(){const[A,B]=TR[k].map(c=>C[c]);k1.textContent=M.F(hav(A,B),0)+' km';let t=0;for(let i=0;i<200;i++){const p=[0,A[1]+(B[1]-A[1])*i/200,A[2]+(B[2]-A[2])*i/200],q=[0,A[1]+(B[1]-A[1])*(i+1)/200,A[2]+(B[2]-A[2])*(i+1)/200];t+=hav(p,q)}k2.textContent=M.F(t,0)+' km';sc.redraw()}
  up();
}});
