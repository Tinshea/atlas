/* Parcours : une suite de livres avec un but, un pari, un défi et deux questions par étape.
   Dans chaque question, la bonne réponse est la première ; l'ordre est mélangé à l'affichage. */
const creerParcours=X=>{const{T,$,esc,M,V3,toggle,grade,leave,setTabs}=X,done={has:x=>X.done().has(x)};
const ML={id:'ml',nom:'Comprendre le machine learning',but:"Onze livres, dans l'ordre, pour arriver à la dernière page en sachant ce qui se passe vraiment quand un réseau de neurones apprend.",etapes:[
{id:'li-vect',role:'Une donnée devient une liste de nombres',
 test:{q:'u = (2 ; 1) et v = (0 ; 3). Que vaut 2u − v ?',o:['(4 ; −1)','(4 ; 5)','(2 ; −2)'],e:'2u = (4 ; 2), moins (0 ; 3) : (4 ; −1).'},
 pari:{q:'Le drone ne connaît que deux ordres : la flèche bleue et la flèche jaune, dosées comme tu veux, même à l\'envers. Quels points du sol peut-il atteindre ?',o:['N\'importe lequel','Seulement ceux qui sont sur les flèches','Seulement ceux situés entre les deux flèches'],e:'Deux flèches non alignées suffisent à couvrir tout le plan.'},
 defi:{t:'Pose le drone au-dessus de la <b>cible rouge</b>.',i:'Commence par la flèche bleue, en marche arrière : λ doit être négatif. Puis règle μ.',ok:c=>Math.abs(c[0]+1.5)<.11&&Math.abs(c[1]-1)<.11,e:'Il fallait λ = −1,5 et μ = 1. Une seule recette mène à la cible : ce sont ses <b>coordonnées</b>. Pour une machine, une photo, un mot ou un client, c\'est pareil : une liste de nombres, donc un point.'},
 quiz:[{q:'Pour un programme, une photo en noir et blanc de 28 × 28 pixels est un vecteur de combien de nombres ?',o:['784','56','28'],e:'Un nombre par pixel : 28 × 28 = 784.'},
  {q:'Avec u = (1 ; 2) et v = (2 ; 4), quels points peut-on atteindre ?',o:['Seulement une droite','Tout le plan','Un seul point'],e:'v = 2u : la deuxième flèche n\'apporte aucune direction nouvelle.'}]},
{id:'li-eucl',role:'Comparer deux données',
 test:{q:'Que vaut le produit scalaire (1 ; 2) · (3 ; −1) ?',o:['1','5','(3 ; −2)'],e:'1×3 + 2×(−1) = 1. Le résultat est un nombre, pas un vecteur.'},
 pari:{q:'Le bâton rouge se redresse jusqu\'à la verticale, le soleil juste au-dessus. Que devient son ombre sur la règle bleue ?',o:['Elle disparaît','Elle garde la même longueur','Elle devient aussi longue que le bâton'],e:'À 90°, l\'ombre est nulle : le produit scalaire de deux vecteurs perpendiculaires vaut 0.'},
 defi:{t:'Le bâton mesure 3,6. Trouve l\'angle où son ombre fait <b>exactement la moitié</b> : 1,80.',i:'Ombre = longueur × cos(angle). Il faut donc un cosinus de 1/2.',ok:c=>c[0]===60,presque:c=>c[0]===120?'À 120°, l\'ombre fait bien la moitié, mais du mauvais côté : elle est négative.':'',e:'À 60°, cos = 1/2. C\'est ainsi qu\'une IA mesure si deux textes se ressemblent : elle en fait deux flèches, et regarde <b>combien l\'une s\'étale sur l\'autre</b>.'},
 quiz:[{q:'Deux textes, transformés en vecteurs, ont un produit scalaire nul. Que disent ces vecteurs ?',o:['Qu\'ils sont perpendiculaires : rien en commun','Qu\'ils sont identiques, mot pour mot','Qu\'ils disent exactement le contraire'],e:'Nul = perpendiculaires. Le contraire donnerait un nombre négatif.'},
  {q:'Un neurone calcule w · x. À longueurs égales, pour quel x ce nombre est-il le plus grand ?',o:['Un x dans la même direction que w','Un x perpendiculaire à w','Un x opposé à w'],e:'L\'ombre est maximale quand les flèches sont alignées. Un neurone cherche ce qui <b>ressemble à ses poids</b>.'}]},
{id:'li-applin',role:'Une couche de réseau, c\'est une matrice',
 test:{q:'Une matrice a pour colonnes (0 ; 1) et (−1 ; 0). Que fait-elle au plan ?',o:['Elle le tourne d\'un quart de tour','Elle l\'agrandit deux fois','Elle l\'écrase sur une droite'],e:'(1 ; 0) part en (0 ; 1) et (0 ; 1) part en (−1 ; 0) : un quart de tour.'},
 pari:{q:'Une matrice déforme toute la grille. Qu\'est-ce qui reste vrai, quelle que soit la matrice ?',o:['Une ligne droite ne devient jamais courbe','Les longueurs ne changent pas','Les angles droits restent droits'],e:'Une matrice peut étirer, pencher, et même écraser une ligne en un point, mais elle ne la courbe jamais.'},
 defi:{t:'Trouve la transformation qui <b>détruit de l\'information</b> : après elle, impossible de retrouver la lettre F.',i:'Il faut écraser la lettre au point qu\'elle n\'ait plus aucune hauteur.',ok:c=>c[0]===3&&c[1]>=.99,presque:c=>c[0]===3&&c[1]>.6?'Presque plate, mais il reste un peu de hauteur : on pourrait encore la redresser.':'',e:'La lettre est à plat : deux points différents tombent au même endroit. Une couche de réseau fait ce tri volontairement : <b>garder ce qui sert, écraser le reste</b>.'},
 quiz:[{q:'Où lit-on, dans une matrice, l\'image de la flèche (1 ; 0) ?',o:['Dans la première colonne','Dans la première ligne','Sur la diagonale'],e:'Les colonnes disent où partent les flèches de base.'},
  {q:'Une couche transforme 784 nombres en 10 nombres par y = Wx. Quelle est la taille de W ?',o:['10 lignes et 784 colonnes','784 lignes et 10 colonnes','794 lignes et 1 colonne'],e:'Une colonne par entrée, une ligne par sortie : 7 840 poids à régler.'}]},
{id:'an-deriv',role:'Dans quel sens tourner un bouton ?',
 test:{q:'f(x) = x³ − 2x. Que vaut f′(2) ?',o:['10','4','8'],e:'f′(x) = 3x² − 2, donc 12 − 2 = 10.'},
 quiz:[{q:'L\'erreur d\'un modèle a une dérivée de +5 par rapport au réglage w. Pour faire baisser l\'erreur, on…',o:['diminue un peu w','augmente un peu w','ne touche plus à w'],e:'Dérivée positive : quand w monte, l\'erreur monte. On va donc dans l\'autre sens.'},
  {q:'Un réseau enchaîne les calculs : y = f(g(x)). Comment obtenir la dérivée de l\'ensemble ?',o:['f′(g(x)) × g′(x)','f′(x) + g′(x)','f′(x) × g′(x)'],e:'La règle de la chaîne. Retiens-la : c\'est elle qui fera apprendre le réseau, à la dernière étape.'}]},
{id:'an-plusvar',role:'Et avec beaucoup de boutons ?',
 test:{q:'f(x ; y) = x² + 3y. Quel est son gradient au point (1 ; 5) ?',o:['(2 ; 3)','(2 ; 15)','16'],e:'On dérive par rapport à x (2x = 2), puis par rapport à y (3).'},
 pari:{q:'La flèche rouge indique la direction où ça monte le plus vite. Que devient-elle pile au sommet ?',o:['Elle disparaît','Elle est la plus longue de toutes','Elle pointe droit vers le ciel'],e:'Au sommet, plus rien ne monte : le gradient est nul.'},
 defi:{t:'En suivant la flèche rouge, amène le marcheur au <b>sommet le plus haut</b>. Attention, il y a deux bosses.',i:'Le grand sommet est du côté des valeurs positives de « Est-ouest », sur la ligne du milieu.',ok:(c,v)=>v.l<.09&&v.y>3,presque:(c,v)=>v.l<.09&&v.y<3?'Pente nulle, mais ce n\'est que la petite colline : un <b>sommet local</b>. Le grand est ailleurs.':'',e:'Le gradient est nul : aucune direction ne monte. Un modèle fait la même chose à l\'envers : il descend vers <b>l\'erreur la plus basse</b>, et risque lui aussi de s\'arrêter dans un creux trop petit.'},
 quiz:[{q:'Tu veux descendre le plus vite possible. Dans quelle direction pars-tu ?',o:['À l\'opposé du gradient','Dans le sens du gradient','À angle droit du gradient'],e:'Le gradient monte, son opposé descend. À angle droit, tu resterais à la même altitude.'},
  {q:'Un modèle a un million de réglages. Que contient le gradient de son erreur ?',o:['Un million de nombres, un par réglage','Un seul nombre, la pente totale','Deux nombres, comme sur une carte'],e:'Chaque nombre dit dans quel sens tourner un bouton, et avec quelle force.'}]},
{id:'op-grad',role:'Descendre vers la plus petite erreur',
 test:{q:'f(x) = x². On part de x = 3 avec un pas de 0,1. Où est-on après une étape de descente ?',o:['2,4','2,9','3,6'],e:'La pente vaut 2x = 6 ; on recule de 0,1 × 6 = 0,6.'},
 quiz:[{q:'Que risque-t-on avec un pas d\'apprentissage trop grand ?',o:['Sauter d\'un versant à l\'autre sans descendre','Arriver au bon endroit, mais un peu trop vite','S\'endormir à mi-pente faute d\'élan'],e:'L\'erreur peut même augmenter. Trop petit, à l\'inverse, on n\'arrive jamais.'},
  {q:'L\'erreur ne baisse plus et le gradient est presque nul. Que peut-on conclure ?',o:['Le terrain est plat ici, rien de plus','C\'est le meilleur modèle possible','Le calcul contient forcément un bug'],e:'Ce peut être un minimum, mais rien ne garantit que ce soit le plus bas.'}]},
{id:'pr-cond',role:'Répondre avec une probabilité',
 test:{q:'On lance un dé équilibré. Sachant que le résultat est pair, quelle chance d\'avoir un 6 ?',o:['1/3','1/6','1/2'],e:'Il ne reste que 2, 4 et 6 : une chance sur trois.'},
 pari:{q:'Dans ce village, 40 % des fumeurs sont malades. Parmi les malades, quelle est la part de fumeurs ?',o:['Plus de 40 %','40 %, c\'est la même question','Moins de 40 %'],e:'12 des 19 malades fument, soit 63 %. Les deux questions ne regardent pas le même groupe.'},
 defi:{t:'Choisis le <b>bon groupe</b> pour répondre : sachant qu\'une personne est malade, quelle chance qu\'elle fume ?',i:'Ce qui vient après « sachant que » est le groupe où l\'on compte.',ok:c=>c[0]===2,presque:c=>c[0]===1?'Ici, tu sais que la personne fume. Mais on te dit qu\'elle est malade.':'',e:'12 sur 19, soit <b>63 %</b>. Un modèle de langage ne fait que ça : sachant les mots déjà écrits, quelle est la probabilité de chaque mot suivant ?'},
 quiz:[{q:'Un filtre affiche « spam : 98 % » pour un mail. Que veut-il dire ?',o:['Vu ce mail, 98 % de chances que ce soit un spam','98 % des spams ressemblent à ce mail','98 % des mails reçus sont des spams'],e:'C\'est P(spam | ce mail) : on sait le mail, on cherche la catégorie.'},
  {q:'P(A | B) et P(B | A) sont-elles égales ?',o:['Non, en général','Oui, toujours','Oui, si A et B sont indépendants'],e:'On ne compte pas dans le même groupe. Même indépendants, elles valent P(A) et P(B), qui peuvent différer.'}]},
{id:'st-mv',role:'Choisir le réglage qui explique le mieux',
 test:{q:'Une pièce donne 7 piles sur 10 lancers. Quelle probabilité de pile rend ce résultat le plus plausible ?',o:['0,7','0,5','1'],e:'Le maximum de vraisemblance est la fréquence observée.'},
 pari:{q:'Tu as mesuré sept tailles, de 168 à 184 cm. Pour les rendre les plus plausibles, l\'étalement supposé doit être…',o:['ni trop petit ni trop grand','le plus petit possible','le plus grand possible'],e:'Trop petit, les tailles extrêmes deviennent impossibles ; trop grand, tout devient possible mais rien n\'est probable.'},
 defi:{t:'Grimpe jusqu\'à au moins <b>97 %</b> de vraisemblance.',i:'Règle d\'abord la moyenne, vers 176 cm, puis réduis l\'étalement.',ok:(c,v)=>v.p>=.97,e:'Tu viens d\'<b>entraîner un modèle</b> à la main : deux réglages, des données, et on cherche la combinaison qui les explique le mieux. Un grand réseau fait pareil avec des milliards de réglages.'},
 quiz:[{q:'En pratique, on minimise −log(vraisemblance). Pourquoi est-ce la même chose ?',o:['Les deux donnent le même meilleur réglage','Parce que le logarithme vaut toujours 1','Ce n\'est pas pareil, juste une approximation'],e:'Le logarithme croît toujours : le sommet de l\'un est le creux de l\'autre. Ce −log est l\'<b>erreur</b> affichée pendant un entraînement.'},
  {q:'Vraisemblance maximale, mais avec seulement 3 données. Que faut-il craindre ?',o:['Un réglage qui ne vaut que pour ces 3 données','Rien, puisque le maximum est atteint','Un calcul qui ne se termine jamais'],e:'Coller à trop peu de données, c\'est le sujet de l\'avant-dernière étape.'}]},
{id:'st-reg',role:'Ton premier modèle complet',
 test:{q:'Un modèle prédit y = 2x + 1. Pour x = 3, la vraie valeur est 9. Quelle est l\'erreur au carré ?',o:['4','2','16'],e:'Il prédit 7, l\'écart est 2, au carré : 4.'},
 pari:{q:'L\'erreur additionne les carrés des écarts. Une maison ratée de 2 pèse combien de fois plus qu\'une maison ratée de 1 ?',o:['4 fois','2 fois','Pareil'],e:'2² = 4 et 1² = 1. Le carré punit surtout les grosses erreurs.'},
 defi:{t:'Penche la planche jusqu\'à une erreur <b>sous 4</b>.',i:'Le prix monte avec la surface, et aussi avec le calme. Règle le premier vers 0,4, puis monte le second.',ok:(c,v)=>v.s<4,e:'Des données, un modèle à deux boutons, une erreur à réduire : <b>tout le machine learning est là</b>. La suite ne change que la forme du modèle.'},
 quiz:[{q:'Pourquoi mettre les écarts au carré ?',o:['Pour que les + et les − ne s\'annulent pas','Pour que le calcul aille plus vite','Pour obtenir un résultat en mètres carrés'],e:'Et aussi pour punir les grosses erreurs plus que les petites.'},
  {q:'Un prix dix fois trop haut se glisse dans les données par erreur. Que fait la planche ?',o:['Elle est fortement attirée vers lui','Elle l\'ignore, puisqu\'il est isolé','Elle se courbe pour le contourner'],e:'Son écart au carré est énorme. On nettoie donc les données avant d\'apprendre.'}]},
{id:'st-ml',role:'Comprendre, ou réciter par cœur ?',
 test:{q:'0 % d\'erreur sur les données d\'entraînement, 40 % sur des données nouvelles. Quel est le diagnostic ?',o:['Surapprentissage','Sous-apprentissage','Le modèle est parfait'],e:'Il a appris par cœur au lieu de comprendre.'},
 pari:{q:'On rend le modèle de plus en plus complexe, jusqu\'à passer par tous les points bleus. Et l\'erreur sur les points jaunes, qu\'il n\'a jamais vus ?',o:['Elle descend, puis remonte','Elle descend jusqu\'à zéro, elle aussi','Elle ne bouge pas'],e:'À force de coller aux bleus, la courbe apprend aussi leurs hasards.'},
 defi:{t:'Trouve la complexité qui donne la <b>plus petite barre jaune</b>.',i:'Essaie tout, de 1 à 9, en ne regardant que la barre jaune. La bleue te trompe.',ok:c=>c[0]===3,presque:c=>c[0]===9?'Zéro erreur sur les bleus, et la pire de toutes sur les jaunes !':'',e:'Complexité 3 : assez souple pour suivre la tendance, trop simple pour réciter. C\'est pour ça qu\'on garde toujours des données de côté : <b>elles seules disent la vérité</b>.'},
 quiz:[{q:'Comment savoir si un modèle a vraiment appris ?',o:['Le tester sur des données jamais vues','Vérifier que son erreur d\'entraînement est nulle','Compter combien il a de réglages'],e:'Comme un élève : on lui donne un exercice nouveau, pas celui du cours.'},
  {q:'Un modèle apprend par cœur. Quel remède essayer ?',o:['Plus de données, ou un modèle plus simple','Un modèle encore plus complexe','L\'évaluer sur ses données d\'entraînement'],e:'Avec plus d\'exemples, réciter devient plus difficile que comprendre.'}]},
{id:'st-deep',role:'Tout assembler : le réseau de neurones',
 test:{q:'À quoi sert la fonction non linéaire entre deux couches ?',o:['Sans elle, dix couches n\'en valent qu\'une','À accélérer le calcul des couches','À empêcher les nombres négatifs'],e:'Un produit de matrices est encore une matrice : sans non-linéarité, la profondeur ne sert à rien.'},
 pari:{q:'Au départ, les poids du réseau sont tirés au hasard. Après une erreur, comment sait-il lesquels changer ?',o:['Il calcule la pente de l\'erreur pour chaque poids','Un humain lui indique les poids fautifs','Il essaie des poids au hasard et garde le meilleur'],e:'C\'est la descente de gradient, avec la règle de la chaîne pour calculer toutes les pentes d\'un coup.'},
 defi:{t:'Choisis « Le faire apprendre » et entraîne le réseau jusqu\'à <b>zéro faute</b> sur les 40 animaux.',i:'Choisis « Le faire apprendre », puis « Entraîner ». S\'il reste bloqué, « Tout oublier » repart d\'un autre hasard.',ok:(c,v)=>c[0]===1&&v.err===0&&v.n>0,e:'Regarde ce qui vient de se passer : des <b>vecteurs</b> entrent, des <b>matrices</b> les transforment, il sort une <b>probabilité</b>, on mesure l\'<b>erreur</b>, et le <b>gradient</b> dit comment bouger chaque poids. Tu as fait le tour.'},
 quiz:[{q:'En une phrase, que veut dire « entraîner un réseau » ?',o:['Descendre la pente de l\'erreur, poids par poids','Lui écrire les règles pour reconnaître un chat','Lui faire mémoriser tous les exemples'],e:'Personne n\'écrit de règle. Et s\'il mémorise, c\'est raté.'},
  {q:'La rétropropagation, c\'est…',o:['la règle de la chaîne, de la sortie vers l\'entrée','les données relues dans l\'ordre inverse','la suppression des neurones inutiles'],e:'On part de l\'erreur, et on remonte couche par couche pour savoir quelle part revient à chaque poids.'}]}
]};
/* Un livre commun aux deux parcours n'est écrit qu'une fois, dans la liste ci-dessus. */
const L2=PARCOURS_L2,E={};[L2,ML].forEach(p=>p.etapes.forEach(e=>E[e.id]=e));
E['pr-cond']=ML.etapes.find(e=>e.id==='pr-cond');L2.ids=L2.actes.flatMap(a=>a.l);ML.ids=ML.etapes.map(e=>e.id);
const PA={l2:L2,ml:ML},href=id=>`#${V3.includes(id)?'chapitre':'livre'}-${id}`;
let st={};try{st=JSON.parse(localStorage.getItem('carte-parcours')||'{}')||{}}catch(e){}
const put=(id,o)=>{st[id]={...st[id],...o};try{localStorage.setItem('carte-parcours',JSON.stringify(st))}catch(e){}const sto=X.store();if(sto)sto.db.doc('data/users/'+sto.uid+'/parcours').set({t:'parcours',st:JSON.parse(JSON.stringify(st))}).catch(()=>{})};
const sync=o=>{if(!o)return;for(const id in o)if(E[id]||id==='ile'||id==='moi'||id==='cur')st[id]={...o[id],...st[id]};try{localStorage.setItem('carte-parcours',JSON.stringify(st))}catch(e){}};
const mix=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* le parcours suivi : le dernier ouvert, s'il contient ce livre */
const cur=()=>PA[(st.cur||{}).p]||L2,de=id=>cur().ids.includes(id)?cur():L2.ids.includes(id)?L2:ML;
const suis=p=>{if((st.cur||{}).p!==p.id)put('cur',{p:p.id})};
const suite=id=>{const L=de(id).ids,i=L.indexOf(id);return L.slice(i+1).find(x=>!done.has(x))||L.find(x=>x!==id&&!done.has(x))||null};
const nbDone=p=>p.ids.filter(x=>done.has(x)).length;

/* une question à choix : cb(index choisi, bouton, tous les boutons) */
function ask(box,q,o,cb){
  const w=document.createElement('div');w.className='qz';w.innerHTML=`<p class="qq">${q}</p><div class="qo"></div>`;const B=[];
  mix(o.length).forEach(i=>{const b=document.createElement('button');b.type='button';b.innerHTML=o[i];b.addEventListener('click',()=>cb(i,b,w));B[i]=b;w.lastChild.append(b)});
  w.B=B;box.append(w);return w}

/* les deux questions de fin d'étape ; valide l'outil quand les deux sont justes */
function quiz(box,id){
  const e=E[id];let left=e.quiz.length,pur=true;box.innerHTML='<h3>Deux questions pour valider l\'étape</h3>';
  e.quiz.forEach(z=>{let ok=false;const w=ask(box,z.q,z.o,(i,b)=>{if(ok)return;
    if(i){pur=false;b.disabled=true;b.classList.add('no');msg.textContent='Pas celle-là. Essaie encore.';return}
    ok=true;b.classList.add('oui');w.B.forEach(x=>x.disabled=true);msg.innerHTML=z.e;if(!--left)fin()});
    const msg=document.createElement('p');msg.className='qm';msg.setAttribute('role','status');w.append(msg)});
  const f=document.createElement('div');box.append(f);if(done.has(id))fin(true);
  function fin(deja){
    if(!deja&&!done.has(id)){toggle(id);grade(id,pur)}
    const nx=suite(id);f.className='mo-bravo';f.innerHTML=nx?`<p><b>Étape ${deja?'déjà ':''}validée</b> · ${nbDone(de(id))} sur ${de(id).ids.length}</p><div class="btns"><a class="btn pri" href="${href(nx)}">Étape suivante : ${esc(T[nx].name)}</a><a class="btn" href="#parcours-${de(id).id}">Voir le parcours</a></div>`:`<p><b>Parcours terminé !</b> ${de(id)===ML?'Tu as les 11 briques du machine learning. Elles':'Ton L2 est au propre. Ces 26 livres'} reviendront dans l'onglet Réviser.</p><div class="btns"><a class="btn pri" href="#parcours-${de(id).id}">Voir le parcours</a><a class="btn" href="#monde">Retour à la bibliothèque</a></div>`;
    if(!deja)f.scrollIntoView({block:'nearest'})}
}
const barre=id=>{const p=de(id),n=p.ids.indexOf(id);return `<nav class="mo-par" aria-label="${p.nom}"><a href="#parcours-${p.id}">${p===ML?'Machine learning':'Mon L2'} · ${n+1} sur ${p.ids.length}</a><span${p.ids.length>14?' class="fin"':''}>${p.ids.map((x,i)=>`<a href="${href(x)}" class="${done.has(x)?'done':''}" title="${esc(T[x].name)}" aria-label="Étape ${i+1} : ${esc(T[x].name)}"${x===id?' aria-current="step"':''}></a>`).join('')}</span></nav>`};

/* pari puis défi, dans le panneau d'un livre. k : la maquette ; fete : confettis */
function defi(panel,id,k,fete){
  const e=E[id],pa=panel.querySelector('.mo-pari'),ap=panel.querySelector('.mo-apres'),d=panel.querySelector('.mo-defi'),br=panel.querySelector('.mo-bravo'),m=d.querySelector('.qm'),row=d.querySelector('.btns');
  let mis=(st[id]||{}).p,ok=0,gagne=false,vu=false;
  const note=()=>{pa.innerHTML=`<p class="mo-mise">Ton pari : <b>${e.pari.o[mis]}</b></p>`};
  const ouvre=()=>{ap.hidden=false;k.redraw()};
  if(mis!=null){note();ouvre()}else ask(pa,`<b>Ton pari, avant de toucher.</b> ${e.pari.q}`,e.pari.o,i=>{mis=i;put(id,{p:i});note();ouvre();d.tabIndex=-1;d.focus({preventScroll:true});ap.scrollIntoView({block:'start'})});
  const verdict=()=>`<p><b>${mis===0?'Ton pari était juste.':'Ton pari était faux, et c\'est comme ça qu\'on retient.'}</b> ${e.pari.e}</p>`;
  const montre=w=>{vu=true;br.hidden=false;br.innerHTML=`${w?'<p class="gg">Défi réussi !</p>':'<p class="gg">La réponse</p>'}<p>${e.defi.e}</p>${verdict()}`;panel.querySelector('.mo-retenir').hidden=false;row.hidden=true;m.textContent='';if(w)put(id,{d:1})};
  const ind=document.createElement('button');ind.type='button';ind.className='btn';ind.textContent='Un indice';let c=0;ind.addEventListener('click',()=>{if(c++){montre(false);br.scrollIntoView({block:'nearest'});return}m.innerHTML=e.defi.i;ind.textContent='Voir la réponse'});row.append(ind);
  let ind0='';if((st[id]||{}).d||done.has(id))panel.querySelector('.mo-retenir').hidden=false;
  return dt=>{/* le défi est gagné si la position tient une demi-seconde, sans doigt sur le curseur */
    if(ap.hidden||gagne||!k.val)return;const V=k.ctl.map(x=>x.v);let g=false;try{g=e.defi.ok(V,k.val)}catch(x){}
    if(!g&&e.defi.presque&&!vu){const p=e.defi.presque(V,k.val);if(p!==ind0){ind0=p;if(p)m.innerHTML=p;else if(!c)m.textContent=''}}
    ok=g?ok+dt:0;if(ok>.5){gagne=true;d.classList.add('ok');montre(true);fete();br.scrollIntoView({block:'nearest',behavior:window.MONDE.calm?'auto':'smooth'})}}
}

/* la page d'un parcours */
function page(pid){
  const p=PA[pid]||cur();suis(p);leave();$('home').hidden=true;$('tool').hidden=false;setTabs('parcours');scrollTo(0,0);
  const N=p.ids.length,nd=nbDone(p),nx=p.ids.find(x=>!done.has(x));let k=0;
  const noeud=x=>{const e=E[x],i=k++;return `<div class="pn ${i%2?'r':'l'}"><a class="ci full${done.has(x)?' done':''}${x===nx?' ici':''}" href="${href(x)}" aria-label="Étape ${i+1} : ${esc(T[x].name)}">${done.has(x)?'✓':i+1}</a><div class="pt"><a href="${href(x)}"><b>${e.role}</b></a><small>${esc(T[x].name)}</small></div></div>`};
  const trail=p.actes?p.actes.map((a,i)=>`<section class="acte"><p class="ac-n"><b>Acte ${i+1}. ${a.n}</b><span>${a.d}</span></p><div class="trail">${a.l.map(noeud).join('')}</div></section>`).join(''):`<div class="trail">${p.ids.map(noeud).join('')}</div>`;
  $('tool').innerHTML=`<div class="band"><div class="wrap"><nav class="pa-c" aria-label="Choisir un parcours">${[L2,ML].map(q=>`<a href="#parcours-${q.id}"${q===p?' aria-current="page"':''}><b>${q===ML?'Machine learning':'Mon L2 au propre'}</b><small>${nbDone(q)} sur ${q.ids.length}</small></a>`).join('')}</nav>
<div class="bh"><div><h1>${p.nom}</h1><p class="phrase">${p.but}</p><p>À chaque étape, quelqu'un te raconte sa galère. Tu paries, tu relèves un défi sur la maquette, puis deux questions valident.</p></div>
<div><div class="bar2"><i style="width:${nd/N*100}%"></i></div><p class="mut">${nd} étape${nd>1?'s':''} sur ${N}</p><div class="btns">${nx?`<button class="btn${nd?'':' pri'}" type="button" id="pt">${nd?'Refaire le test sur ce qui reste':'Trouver mes trous en quelques questions'}</button><a class="btn${nd?' pri':''}" href="${href(nx)}">${nd?'Continuer':'Commencer au début'} : ${esc(T[nx].name)}</a>`:'<a class="btn pri" href="#reviser">Tout est validé : réviser</a>'}</div></div></div>
<div id="pq"></div>${trail}</div></div>`;
  if($('pt'))$('pt').addEventListener('click',()=>test(p));
}
/* Le test de départ s'adapte : une bonne réponse valide aussi ce sur quoi le livre repose,
   une mauvaise laisse de côté ce qui repose dessus. On pose d'abord les questions qui départagent le plus. */
function test(p){
  const L=p.ids.filter(x=>!done.has(x)),S=new Set(L),av=x=>{const r=new Set,f=y=>T[y].pre.forEach(z=>{if(!r.has(z)){r.add(z);f(z)}});f(x);return[...r].filter(z=>S.has(z))};
  const AV=Object.fromEntries(L.map(x=>[x,av(x)])),AP=Object.fromEntries(L.map(x=>[x,L.filter(y=>AV[y].includes(x))])),et={},pose=[];
  const box=$('pq');$('pt').hidden=true;
  const libre=a=>a.filter(x=>!et[x]).length,choix=()=>L.filter(x=>!et[x]).map(x=>[Math.min(libre(AV[x]),libre(AP[x]))*3+libre(AV[x])+libre(AP[x]),x]).sort((a,b)=>b[0]-a[0]||L.indexOf(a[1])-L.indexOf(b[1]))[0];
  const rep=(x,ok)=>{pose.push([x,ok]);et[x]=ok?'su':'non';if(ok)AV[x].forEach(y=>{if(!et[y])et[y]='deduit'});else AP[x].forEach(y=>{if(!et[y])et[y]='apres'});suivant()};
  function suivant(){
    box.innerHTML='';const c=document.createElement('div');c.className='rvc';c.tabIndex=-1;box.append(c);const q=choix();if(!q)return bilan(c);const x=q[1],n=L.filter(y=>et[y]).length;
    c.innerHTML=`<p class="lvl">Question ${pose.length+1} · ${n} livre${n>1?'s':''} situé${n>1?'s':''} sur ${L.length}</p><div class="bar2"><i style="width:${n/L.length*100}%"></i></div>`;
    ask(c,E[x].test.q,E[x].test.o,r=>rep(x,r===0));
    const b=document.createElement('button');b.type='button';b.className='btn';b.textContent='Je ne sais pas';b.addEventListener('click',()=>rep(x,false));c.append(b);
    const m=document.createElement('p');m.className='mut sm';m.textContent='Ne devine pas : une bonne réponse valide aussi les livres qu\'il faut connaître avant.';c.append(m);c.focus({preventScroll:true});if(pose.length<1)box.scrollIntoView({block:'start'})}
  function bilan(c){
    const su=L.filter(x=>et[x]==='su'||et[x]==='deduit'),non=L.filter(x=>!su.includes(x)),faux=pose.filter(x=>!x[1]).map(x=>x[0]);
    c.innerHTML=`<h2>${non.length?su.length?`Il te reste ${non.length} livre${non.length>1?'s':''} sur ${L.length}`:'On part du début, et c\'est très bien':'Tu sais déjà tout ça !'}</h2>${faux.length?`<p><b>Tes trous :</b> ${faux.map(x=>esc(T[x].name)).join(', ')}.</p>`:''}${su.length?`<p><b>Déjà solide :</b> ${su.map(x=>esc(T[x].name)+(et[x]==='deduit'?'*':'')).join(', ')}.</p>`:''}${su.some(x=>et[x]==='deduit')?'<p class="mut sm">* Déduit : tu as réussi une question qui s\'appuie dessus.</p>':''}<details class="sol2"><summary>Voir les corrections</summary>${pose.map(([x,ok])=>`<p><b>${ok?'✓':'✗'} ${E[x].test.q}</b><br>${E[x].test.o[0]}. ${E[x].test.e}</p>`).join('')}</details><div class="btns"></div>`;
    const w=c.querySelector('.btns'),f=non[0];
    if(su.length){const b=M.btn(w,non.length?`Valider ce que je sais et commencer par : ${esc(T[f].name)}`:'Tout valider',()=>{su.forEach(x=>{if(!done.has(x)){toggle(x);grade(x,true)}});if(f)location.hash=href(f).slice(1);else page(p.id)});b.classList.add('pri')}
    const a=document.createElement('a');a.className='btn'+(su.length?'':' pri');a.href=href(L[0]);a.textContent=su.length?'Tout reprendre depuis le début':'Commencer le parcours';w.append(a)}
  suivant();
}
return{ML,L2,E,mix,revoir:(id,ok)=>{if(done.has(id))grade(id,ok)},put,st:()=>st,pas:id=>E[id],quiz,barre,defi,page,sync,href,cur}};
