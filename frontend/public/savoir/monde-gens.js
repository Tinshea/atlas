/* Les gens : à chaque étape d'un parcours, celle ou celui qui a buté sur le problème vient le raconter.
   Les répliques sont inventées ; les faits, les dates et les lieux sont réels.
   Une fiche : n nom, d repère, c allure (voir monde-moi.js), x accessoires, l répliques ('m' = toi). */
window.GENS=(()=>{
const{sin,cos,PI}=Math;
const c=(peau,cheveux,teinte,haut,bas)=>({peau,cheveux,teinte,haut,bas,plus:[]});
const D={
'lo-quant':{n:'Karl Weierstrass',d:'Berlin, vers 1860',c:c(0,'court',5,6,6),x:['barbe','col'],l:[
 'J\'ai été prof de lycée pendant près de quinze ans. J\'enseignais même la gymnastique. Le soir, je réparais l\'analyse.',
 ['m','Elle était cassée ?'],
 'Des gens brillants démontraient des choses fausses, parce qu\'ils mélangeaient « pour chaque point, il existe » et « il existe, pour tous les points ». Regarde ces portes : tout est là.']},
'lo-preuve':{n:'Hippase de Métaponte',d:'Grande-Grèce, Vᵉ siècle av. J.-C.',c:c(2,'boucle',1,7,7),x:['barbe','toge'],l:[
 'Chez les pythagoriciens, tout était rapport de nombres entiers. C\'était presque une religion.',
 ['m','Et toi, tu as cherché le rapport de la diagonale ?'],
 'La légende dit qu\'on m\'a jeté à la mer pour ce que j\'ai montré. Personne ne sait si c\'est vrai. Essaie donc de trouver ce rapport. Prends ton temps.']},
'lo-rec':{n:'Blaise Pascal',d:'Paris, 1654',c:c(0,'long',1,6,6),x:['moustache','col'],l:[
 'J\'avais un triangle de nombres qui ne finit jamais, et une propriété à prouver pour chacune de ses lignes.',
 ['m','Il t\'aurait fallu l\'éternité.'],
 'Il m\'a fallu deux phrases. La première ligne a la propriété. Et si une ligne l\'a, la suivante l\'a aussi. Pousse un domino, tu vas comprendre.']},
'en-app':{n:'Georg Cantor',d:'Halle, 1874',c:c(0,'rase',1,6,6),x:['barbe','col'],l:[
 'Comment sais-tu qu\'il y a autant de chaises que d\'invités, sans compter ni les uns ni les autres ?',
 ['m','Je les fais asseoir. Une chaise chacun.'],
 'Voilà. J\'ai fait asseoir des infinis, et certains sont restés debout. Mais commence par ces quatre archers.']},
'en-rel':{n:'Emmy Noether',d:'Göttingen, 1915',c:c(0,'chignon',1,5,6),x:['lunettes','robe'],l:[
 'À Göttingen, on refusait un poste à une femme. Mes cours étaient annoncés sous le nom de Hilbert, et je n\'étais pas payée.',
 ['m','Et tu as continué ?'],
 'J\'avais trop à faire. Mon astuce préférée : quand deux objets se comportent pareil, je décide que c\'est le même. On range, on oublie les détails, et la structure apparaît.']},
'ar-mod':{n:'Carl Friedrich Gauss',d:'Brunswick, 1801',c:c(0,'court',5,4,6),x:['bonnet','col'],l:[
 'J\'ai publié ce livre à 24 ans. À la première page, j\'invente un signe : trois petites barres, pour dire « égaux, à des tours complets près ».',
 ['m','Comme les heures sur une horloge ?'],
 'Exactement comme. Un enfant le sait, et personne n\'en avait fait un calcul. Lis donc cette horloge.']},
'aa-groupe':{n:'Évariste Galois',d:'Paris, 1832 · 20 ans',c:c(0,'epis',1,4,6),x:['col'],l:[
 'Demain matin, je me bats en duel. J\'annote mes papiers, et je manque de temps.',
 ['m','Qu\'est-ce qui est si important ?'],
 'Tout le monde s\'acharne sur les équations. Moi, je regarde les façons de permuter leurs solutions. Oublie les nombres, regarde les gestes. Ce triangle suffit pour commencer.']},
'li-mat':{n:'Liu Hui',d:'Royaume de Wei, 263',c:c(1,'chignon',0,0,6),x:['bouc','robe'],l:[
 'Je commente un livre déjà ancien : « Les Neuf Chapitres ». Des gerbes de blé, trois qualités, trois pesées. Combien pèse chacune ?',
 ['m','Trois équations, trois inconnues !'],
 'On pose les nombres en colonnes avec des baguettes, et on retranche jusqu\'à ce qu\'il n\'en reste qu\'une. En Europe, vous donnerez à cela le nom de Gauss. Quinze siècles plus tard.']},
'li-ev':{n:'Hermann Grassmann',d:'Stettin, 1844',c:c(0,'court',2,3,6),x:['barbe','lunettes'],l:[
 'Professeur d\'école le jour. La nuit, j\'ai écrit une géométrie à autant de dimensions qu\'on veut.',
 ['m','Les gens ont adoré ?'],
 'Presque personne ne l\'a lue. L\'éditeur a fini par vendre le stock au poids du papier. Et pourtant l\'idée est simple : l\'arbre est là, mais son adresse dépend de tes règles.']},
'li-applin':{n:'Arthur Cayley',d:'Londres, 1858',c:c(0,'rase',5,6,6),x:['col'],l:[
 'J\'ai été avocat quatorze ans. Entre deux dossiers, j\'écrivais des mathématiques.',
 ['m','Et tu as inventé quoi ?'],
 'De calculer avec un tableau de nombres comme si c\'était un seul nombre. Multiplier deux tableaux, c\'est enchaîner deux transformations. Vois ce qu\'elles font à cette lettre.']},
'li-det':{n:'Seki Takakazu',d:'Edo, 1683',c:c(1,'chignon',0,4,6),x:['robe'],l:[
 'Au Japon, on affichait les beaux problèmes de géométrie dans les temples, sur des tablettes de bois.',
 ['m','Et le tien ?'],
 'Savoir si un système a une solution, avant de le résoudre. Un seul nombre répond. Leibniz le découvrira de son côté dix ans après moi, sans que nous nous soyons jamais parlé.']},
'li-diag':{n:'Sophie Germain',d:'Paris, 1816',c:c(0,'chignon',2,3,3),x:['robe','col'],l:[
 'L\'École polytechnique était interdite aux femmes. J\'ai étudié avec les cours des autres, et signé mes lettres « Monsieur Le Blanc ».',
 ['m','Et personne n\'a rien vu ?'],
 'Lagrange, si. Il est venu me féliciter. J\'ai travaillé sur les plaques qui vibrent : parmi tous les mouvements, quelques-uns gardent leur forme. Trouve-les, et tout le reste en découle.']},
'li-eucl':{n:'Josiah Willard Gibbs',d:'Yale, 1881',c:c(0,'court',5,6,6),x:['barbe','col'],l:[
 'L\'université m\'a employé neuf ans sans salaire. J\'ai eu le temps de simplifier les notations.',
 ['m','Tu as simplifié quoi ?'],
 'Longueurs, angles, projections : on calculait tout séparément. Une seule opération les contient, et je l\'ai notée avec un simple point. Fais tourner ce bâton, regarde son ombre.']},
'li-vect':{n:'William Rowan Hamilton',d:'Dublin, 1843',c:c(0,'rase',1,4,6),x:['col'],l:[
 'Pendant des années, mes fils m\'ont demandé au petit déjeuner : « Papa, sais-tu multiplier les triplets ? »',
 ['m','Et alors ?'],
 'J\'ai trouvé en marchant, et j\'ai gravé la formule sur un pont. En chemin, j\'ai donné un nom aux grandeurs qui ont une direction : les vecteurs. Va donc en conduire deux.']},
'an-lim':{n:'Augustin-Louis Cauchy',d:'Paris, 1821',c:c(0,'court',1,6,6),x:['col'],l:[
 'Depuis 150 ans, on calculait avec des quantités « infiniment petites ». Nulles quand ça arrangeait, non nulles quand il fallait diviser.',
 ['m','C\'est tricher !'],
 'Oui. Alors j\'ai banni l\'infiniment petit. Je dis seulement : donne-moi une tolérance, aussi sévère que tu veux, et je tiendrai dedans. Regarde cette grenouille.']},
'an-cont':{n:'Bernard Bolzano',d:'Prague, 1817',c:c(0,'boucle',2,6,6),x:['robe','col'],l:[
 'Tout le monde me disait : « C\'est évident, une courbe continue qui passe de dessous à dessus coupe l\'axe. »',
 ['m','Ben… oui ?'],
 'Alors prouve-le. Sans dessin. J\'étais prêtre, on m\'a retiré ma chaire pour mes idées, et ma preuve est restée presque inconnue pendant des décennies. Va marcher sur cette route.']},
'an-tfa':{n:'Gottfried Leibniz',d:'Paris, octobre 1675',c:c(0,'long',0,0,6),x:['perruque','col'],l:[
 'Ce soir, j\'écris un S très allongé. S comme « summa ». Il veut dire : additionne une infinité de tranches.',
 ['m','Et l\'autre signe, le petit d ?'],
 'Il fait le contraire : il mesure une différence. Deux signes, deux gestes, et chacun défait l\'autre. Ouvre ce robinet, tu verras les deux à la fois.']},
'an-taylor':{n:'Madhava de Sangamagrama',d:'Kerala, vers 1400',c:c(4,'court',0,1,7),x:['bouc','toge','turban'],l:[
 'Pour suivre les astres, il me fallait des sinus très précis. Sans machine, seulement avec des additions et des multiplications.',
 ['m','Comment on additionne jusqu\'à obtenir une courbe ?'],
 'Terme après terme, chacun corrigeant le précédent. Mes livres sont perdus, mais mes élèves ont recopié la série. En Europe, on la retrouvera plus de deux siècles après.']},
'an-series':{n:'Nicole Oresme',d:'Paris, vers 1350',c:c(0,'court',1,5,5),x:['bonnet','robe'],l:[
 'Une infinité de morceaux, chacun plus petit que le précédent. Tu crois que ça tient dans une boîte ?',
 ['m','S\'ils deviennent minuscules, oui !'],
 'Parfois. Et parfois non. J\'ai trouvé une somme de poussières qui déborde de tout. J\'ai simplement groupé les termes. Deux séries t\'attendent : une seule est sage.']},
'an-plusvar':{n:'Maria Gaetana Agnesi',d:'Milan, 1748',c:c(1,'long',1,0,0),x:['robe','col'],l:[
 'J\'étais l\'aînée d\'une fratrie immense. On raconte que mon traité est né des leçons que je donnais à mes frères.',
 ['m','Mille pages, pour des petits frères ?'],
 'Je voulais un seul livre qui parte des bases et monte jusqu\'au calcul différentiel, dans une langue claire. Un peu comme toi, non ? Viens, grimpons cette colline.']},
'ed-lin':{n:'Isaac Newton',d:'Londres, 1701',c:c(0,'long',5,0,6),x:['perruque','col'],l:[
 'J\'ai chauffé un bloc de fer au rouge, je l\'ai posé dans un courant d\'air, et j\'ai attendu.',
 ['m','Tu as regardé un truc refroidir ?'],
 'Et j\'ai publié sans signer. Plus l\'écart avec l\'air est grand, plus il refroidit vite. Je ne connais que cette règle, et elle me donne la température à chaque instant. Prends ce café.']},
'af-fourier':{n:'Joseph Fourier',d:'Grenoble, 1807',c:c(0,'boucle',1,4,6),x:['col'],l:[
 'J\'étais préfet de l\'Isère. Entre deux routes à construire, j\'étudiais la chaleur dans une barre de métal.',
 ['m','Quel rapport avec la musique ?'],
 'J\'ai affirmé que toute courbe est une somme de vagues. Lagrange n\'y a pas cru une seconde. Il avait raison sur la rigueur, et moi sur l\'idée. Compose donc ce signal carré.']},
'pr-cond':{n:'Thomas Bayes',d:'Tunbridge Wells, vers 1760',c:c(0,'court',0,6,6),x:['col','robe'],l:[
 'Je suis pasteur. J\'ai laissé dans mes papiers une question que personne ne posait à l\'endroit : voyant l\'effet, que dire de la cause ?',
 ['m','Tu l\'as publiée ?'],
 'Non. Je suis mort avant. Mon ami Richard Price l\'a trouvée et envoyée en 1763. Regarde ces villageois, et demande-toi toujours : parmi qui est-ce que je compte ?']},
'pr-va':{n:'Christiaan Huygens',d:'La Haye, 1657',c:c(0,'long',2,3,6),x:['perruque','col','moustache'],l:[
 'De passage à Paris, j\'entends parler d\'un problème de jeu : une partie est interrompue, comment partager la mise ?',
 ['m','Celui qui mène prend tout ?'],
 'Injuste. Il faut donner à chacun ce que sa position <b>vaut</b>. J\'en ai tiré le premier livre imprimé sur le calcul des chances. Voici une balance, pèse ton ticket.']},
'pr-lgn':{n:'Jacques Bernoulli',d:'Bâle, vers 1700',c:c(0,'long',1,6,6),x:['perruque','col'],l:[
 'Même le plus borné des hommes sent que plus on observe, moins on risque de se tromper. J\'ai mis vingt ans à le prouver.',
 ['m','Vingt ans pour une évidence ?'],
 'Les évidences sont les pires. Mon livre a paru en 1713, huit ans après ma mort. Lance ce dé. Une fois, puis dix mille.']},
'pr-tcl':{n:'Abraham de Moivre',d:'Londres, 1733',c:c(0,'long',5,4,6),x:['perruque','col'],l:[
 'Chassé de France pour ma religion, j\'ai vécu à Londres de leçons particulières et de conseils aux joueurs, dans les cafés.',
 ['m','Tu calculais leurs chances ?'],
 'Oui, et pour mille lancers, le calcul était inhumain. J\'ai cherché un raccourci, et une courbe en cloche est sortie. Ajoute des dés un par un, elle va venir toute seule.']},
'st-mv':{n:'Daniel Bernoulli',d:'Bâle, 1778',c:c(0,'long',2,4,6),x:['perruque','col'],l:[
 'Plusieurs astronomes mesurent la même étoile et trouvent des valeurs différentes. Laquelle croire ?',
 ['m','La moyenne ?'],
 'J\'ai posé la question autrement : quelle vérité rendrait ces mesures-là les plus plausibles ? On part de ce qu\'on voit, et on cherche le monde qui l\'explique le mieux.']},
'st-reg':{n:'Adrien-Marie Legendre',d:'Paris, 1805',c:c(0,'boucle',5,4,6),x:['col'],l:[
 'Je cherchais l\'orbite des comètes. Trop de mesures, toutes un peu fausses, et aucune courbe ne passait par toutes.',
 ['m','Donc on en choisit une au hasard ?'],
 'On choisit celle qui a la plus petite somme de carrés d\'erreurs. J\'ai publié. Gauss a répondu qu\'il le faisait depuis dix ans. J\'en suis resté fâché.']},
'st-ml':{n:'Guillaume d\'Ockham',d:'Angleterre, vers 1320',c:c(0,'court',1,5,5),x:['robe'],l:[
 'Je suis moine. On m\'a prêté un rasoir, mais il ne coupe que les explications inutiles.',
 ['m','C\'est quoi, une explication inutile ?'],
 'Celle qui colle à tout, même aux accidents. Entre deux explications, garde la plus simple qui suffit. Vos machines devront réapprendre ça à la dure. Regarde cette courbe trop zélée.']},
'st-deep':{n:'Frank Rosenblatt',d:'États-Unis, 1958',c:c(0,'court',1,6,6),x:['lunettes','col'],l:[
 'Ma machine apprenait à distinguer des formes en réglant ses propres boutons. Les journaux ont promis qu\'elle marcherait et parlerait.',
 ['m','Et elle l\'a fait ?'],
 'Non. Une seule couche ne pouvait pas tout séparer, et les crédits ont disparu. Il manquait des couches, et un moyen de leur dire qui s\'est trompé. À toi de l\'entraîner.']}
};
/* une figure du passé : l'enfant de monde-moi.js, grandi et costumé */
function figure(X,f){
  const{T3,K}=X,P=new Set(f.x),cf={...f.c,plus:P.has('lunettes')?['lunettes']:[]},g=window.MOI.corps(X,cf),u=g.userData,hx=s=>parseInt(s.slice(1),16),S=K.SPH;
  const CH=['#1b1512','#4b2d1b','#8a5426','#d9a441','#b5452c','#e9e4dc'],TE=['#d62839','#f08a24','#f4c430','#3f9b5c','#2f7de1','#6a4bc4','#22252f','#f2ede2'];
  const ch=hx(CH[f.c.teinte]),ha=hx(TE[f.c.haut]),pt=(p,ge,co,x,y,z,a=1,b=a,d=a)=>K.put(p,ge,co,x,y,z,a,b,d),T=u.tete,B=u.tro;
  if(P.has('barbe'))for(let i=0;i<15;i++){const a=(i%5-2)*.42,r=Math.floor(i/5);pt(T,S,ch,sin(a)*.215,.1-r*.065,cos(a)*.2-r*.012,.078-r*.008)}
  if(P.has('bouc')){for(let i=0;i<4;i++)pt(T,S,ch,0,.03-i*.055,.215-i*.006,.042-i*.006,.05,.035)}
  if(P.has('barbe')||P.has('bouc')||P.has('moustache'))[-1,1].forEach(s=>{const m=pt(T,S,ch,s*.05,.142,.238,.058,.022,.025);m.rotation.z=-s*.28});
  if(P.has('perruque'))[-1,1].forEach(s=>{for(let i=0;i<7;i++)pt(T,S,ch,s*(.27+.02*sin(i)),.3-i*.085,-.02+.05*sin(i*2),.088)});
  if(P.has('bonnet')){const t=pt(T,new T3.CylinderGeometry(.285,.29,.13,20),0x2a1d3a,0,.44,-.02);t.rotation.x=-.1;pt(T,S,0x2a1d3a,0,.5,-.03,.28,.09,.27)}
  if(P.has('turban')){for(let i=0;i<4;i++){const t=pt(T,new T3.TorusGeometry(.25-i*.035,.07,8,22),i%2?0xf6ead0:0xffffff,0,.38+i*.065,-.02);t.rotation.x=PI/2+(i%2?.16:-.12)}pt(T,S,0xf6ead0,0,.56,-.02,.17,.09,.17)}
  if(P.has('col')){const t=pt(B,new T3.TorusGeometry(.13,.045,8,18),0xfaf6ea,0,.45,.01);t.rotation.x=PI/2;[-1,1].forEach(s=>pt(B,K.rbox(.055,.12,.03),0xfaf6ea,s*.03,.36,.175))}
  const jupe=co=>{const j=pt(B,K.lathe([[.215,.12],[.25,0],[.3,-.2],[.325,-.33],[.3,-.335]],22),co,0,0,0);j.material=j.material.clone();j.material.side=2};
  if(P.has('robe'))jupe(ha);
  if(P.has('toge')){jupe(ha);const t=pt(B,new T3.TorusGeometry(.225,.05,8,24),0xe8c98a,0,.24,0);t.rotation.set(.5,.75,0)}
  K.bake(T);K.bake(B);return g}
/* hauteur de voix, propre à chacun */
const TON=f=>(f.x.includes('robe')&&/chignon|long/.test(f.c.cheveux)&&!f.x.includes('bouc')?285:150)*(1+([...f.n].reduce((a,x)=>a+x.charCodeAt(0),0)%9)*.045);
/* place les deux personnages et mène la conversation. fin(ouverte) est appelée à la fin */
function monte(X){
  const{T3,K,sc,root,id,moi,nom,calm,fin,deja,esc}=X,f=D[id];if(!f)return null;
  const a=figure(X,f),b=window.MOI.corps(X,moi),st=root.querySelector('.mo-stage');a.scale.setScalar(1.78);b.scale.setScalar(1.42);sc.add(a,b);
  const pl=on=>{if(on){a.position.set(.95,0,6.1);a.rotation.y=-.62;b.position.set(-1.05,0,6.35);b.rotation.y=.95}else{a.position.set(-6.25,0,3.1);a.rotation.y=.75;b.position.set(-5.35,0,4.45);b.rotation.y=.62}};
  let i=-1,joie=0,car=0,txt='',box=null,dit=0;const ton=TON(f);const ui={on:false};
  const L=f.l.map(x=>Array.isArray(x)?{moi:1,t:x[1]}:{t:x});
  const suite=()=>{if(car<txt.length){car=1e9;montre();return}if(++i>=L.length){ferme();return}
    const r=L[i],q=box.querySelector('.ge-t');box.classList.toggle('moi',!!r.moi);box.querySelector('.ge-n b').textContent=r.moi?(nom||'Toi'):f.n;box.querySelector('.ge-n small').textContent=r.moi?'':f.d;
    dit=0;q.setAttribute('aria-label',r.t.replace(/<[^>]+>/g,''));txt=r.t;car=calm?1e9:0;box.querySelector('.ge-s').textContent=i===L.length-1?'Faire mon pari':'Suite';montre()};
  let vu=-1;const montre=()=>{const n=Math.min(txt.length,Math.floor(car));if(n===vu&&n!==txt.length)return;vu=n;let h=txt.slice(0,n);if(h.lastIndexOf('<')>h.lastIndexOf('>'))h=h.slice(0,h.lastIndexOf('<'));box.querySelector('.ge-t').innerHTML=h+`<span class="ge-i">${txt.slice(n).replace(/<[^>]*>?/g,'')}</span>`};
  const cle=e=>{if((e.key==='Enter'||e.key===' ')&&!e.target.closest('button,a,select,input')){e.preventDefault();e.stopPropagation();suite()}else if(e.key==='Escape')ferme()};
  function ouvre(){if(ui.on)return;ui.on=true;pl(true);i=-1;txt='';car=0;root.classList.add('dia');box=document.createElement('section');box.className='ge';box.setAttribute('aria-label','Conversation avec '+f.n);
    box.innerHTML=`<p class="ge-n"><b></b><small></small></p><p class="ge-t" role="group"></p><div class="ge-b"><small>Répliques imaginées, faits réels</small><button type="button" class="ge-p">Passer</button><button type="button" class="btn pri ge-s">Suite</button></div>`;
    st.append(box);box.querySelector('.ge-s').addEventListener('click',suite);box.querySelector('.ge-p').addEventListener('click',ferme);box.querySelector('.ge-t').addEventListener('click',suite);addEventListener('keydown',cle,true);suite();box.querySelector('.ge-s').focus({preventScroll:true})}
  function ferme(){if(!ui.on)return;ui.on=false;removeEventListener('keydown',cle,true);box.remove();box=null;root.classList.remove('dia');pl(false);fin()}
  pl(false);if(!deja)ouvre();
  return Object.assign(ui,{nom:f.n,ouvre,cam:{c:[0,1.12,6.2],d:5.3,th:.03,ph:1.5},
    joie(){joie=3.2},end(){if(box){ui.on=false;removeEventListener('keydown',cle,true);box.remove();box=null}root.classList.remove('dia')},
    tick(dt,t){dt=Math.max(0,dt);const T=calm?0:Math.floor(t*12)/12;if(box&&car<txt.length){car+=dt*52;montre();const n=Math.floor(car/3);if(n!==dit&&car<txt.length){dit=n;window.SON.voix(txt[Math.floor(car)],L[i].moi?430:ton)}}const r=box&&L[i],parle=box&&car<txt.length&&!calm;joie=Math.max(0,joie-dt);
      [[a,!(r&&r.moi),0],[b,!!(r&&r.moi),1.7]].forEach(([g,sien,d])=>{const h=joie&&!calm?Math.abs(sin((T+d)*5))*.55:0;g.position.y=h;g.userData.pose(0,0,h>.12,T+d);if(!d&&/robe|toge/.test(f.x))g.userData.jam.forEach(j=>j.rotation.x=0);if(parle&&sien){const u=g.userData;u.bras[1].rotation.set(-1.05+sin(T*6)*.32,0,.35);u.tete.rotation.x+=sin(T*9)*.05}})}})}
return{D,monte,figure,TON}})();
