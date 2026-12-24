/* Discret : combinatoire, graphes, informatique théorique */

const DS={
  C(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)},
  fact(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r},
  node:(x,y,l,fill='var(--bg)',col='var(--ink)',r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${col}">${l}</text>`,
  lbl:(x,y,t,col='var(--ink)')=>`<rect x="${x-13}" y="${y-11}" width="26" height="20" rx="4" fill="var(--bg)"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">${t}</text>`,
  toggle(btn,on){btn.setAttribute('aria-pressed',String(!!on))}
};

addFiche({id:'di-comb',
phrase:"Compter les façons de ranger ou de choisir des objets : quand l'ordre compte, ce sont des arrangements ; quand il ne compte pas, des combinaisons.",
idee:"Les mathématiciens indiens (Bhaskara II, XIIᵉ siècle) puis Mersenne et Pascal (XVIIᵉ siècle) établissent les formules. Ranger n objets se fait de n! façons (n choix pour la première place, n − 1 pour la deuxième…). Choisir k objets parmi n en tenant compte de l'ordre : n!/(n − k)!. Sans tenir compte de l'ordre, chaque groupe a été compté k! fois : on divise par k!.",
essentiel:["Permutations de n objets : n! = n × (n − 1) × … × 1.","Arrangements (l'ordre compte) : n!/(n − k)!. Exemple : un podium de 3 parmi 10 coureurs.","Combinaisons (l'ordre ne compte pas) : C(n, k) = n!/(k!(n − k)!). Exemple : une main de cartes."],
resultats:[["Symétrie","C(n, k) = C(n, n − k) : choisir ceux qu'on prend revient à choisir ceux qu'on laisse."],["Somme","Σ C(n, k) = 2ⁿ : c'est le nombre total de sous-ensembles."],["Stirling","n! ≈ √(2πn)(n/e)ⁿ pour n grand."]],
exo:{q:"Combien de mains de 5 cartes peut-on former avec un jeu de 52 cartes ?",a:"C(52, 5) = 52 × 51 × 50 × 49 × 48 / 120 = 2 598 960."},
test:"Explique pourquoi on divise par k! pour passer des arrangements aux combinaisons.",
info:"Estimer le nombre de cas à tester, la taille d'un espace de recherche ou la force d'un mot de passe.",
essai:"Choisis le type de comptage, puis n et k : le nombre s'affiche avec sa formule, et la liste montre les premiers cas avec les lettres A, B, C…",
demo(b,M){
  let k='a';M.seg(b,[['p','Permutations'],['a','Arrangements'],['c','Combinaisons']],k,v=>{k=v;up()});
  const N=M.slider(b,{label:'Nombre d\'objets n',min:1,max:10,val:4},up),K=M.slider(b,{label:'Objets choisis k',min:0,max:10,val:2},up);
  const o=M.out(b),L=M.note(b,'','mono');
  const list=(n,kk,ord)=>{const A='ABCDEFGHIJ'.slice(0,n).split(''),R=[];const rec=(cur,start,used)=>{if(R.length>=36)return;if(cur.length===kk){R.push(cur.join(''));return}for(let i=ord?0:start;i<n;i++){if(used[i])continue;used[i]=1;cur.push(A[i]);rec(cur,i+1,used);cur.pop();used[i]=0}};rec([],0,[]);return R};
  function up(){const n=N.v,kk=k==='p'?n:K.v;if(kk>n){o.textContent='k ne peut pas dépasser n.';L.textContent='';return}const v=k==='p'?DS.fact(n):k==='a'?DS.fact(n)/DS.fact(n-kk):DS.C(n,kk);o.textContent=k==='p'?`${n}! = ${M.F(v,0)} façons de ranger ${n} objets`:k==='a'?`${n}!/(${n} − ${kk})! = ${M.F(v,0)} arrangements`:`C(${n}, ${kk}) = ${M.F(v,0)} combinaisons`;const R=list(n,kk,k!=='c');L.textContent=R.join('  ')+(v>R.length?'  …':'')}
  up();
}});

addFiche({id:'di-binom',
phrase:"Le triangle de Pascal range les nombres C(n, k) : chaque nombre est la somme des deux au-dessus. Ce sont aussi les coefficients du développement de (a + b)ⁿ.",
idee:"Le triangle est connu en Inde (Pingala), en Perse (al-Karaji, Omar Khayyam), en Chine (Yang Hui, 1261), puis étudié par Pascal (1654). Il donne d'un coup les coefficients de (a + b)ⁿ, le nombre de façons de choisir k objets parmi n, et les probabilités de la loi binomiale. Colorié selon la parité, il fait apparaître une figure fractale, le triangle de Sierpiński.",
essentiel:["Règle de Pascal : C(n, k) = C(n − 1, k − 1) + C(n − 1, k).","Binôme de Newton : (a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ.","La ligne n a pour somme 2ⁿ ; elle est symétrique."],
resultats:[["Binôme","(a + b)ⁿ = Σ de k = 0 à n de C(n, k) aⁿ⁻ᵏbᵏ."],["Lucas","C(n, k) est impair si et seulement si chaque bit de k est inférieur ou égal au bit de n correspondant."],["Vandermonde","C(m + n, k) = Σ C(m, i) C(n, k − i)."]],
exo:{q:"Développe (x + 2)⁴.",a:"Coefficients 1, 4, 6, 4, 1 : x⁴ + 4 × 2x³ + 6 × 4x² + 4 × 8x + 16 = x⁴ + 8x³ + 24x² + 32x + 16."},
test:"Explique pourquoi la somme de la ligne n du triangle vaut 2ⁿ.",
info:"Le motif de Sierpiński apparaît aussi dans certains automates cellulaires (règle 90) et dans le ET bit à bit de deux entiers.",
essai:"Ajoute des lignes et colorie le triangle selon le reste de la division par 2, 3 ou 5 : des motifs fractals apparaissent. En bas, développe (a + b)ⁿ.",
demo(b,M){
  let md='2';M.seg(b,[['v','Valeurs'],['2','Pairs ou impairs'],['3','Modulo 3'],['5','Modulo 5']],md,v=>{md=v;up()});
  const R=M.slider(b,{label:'Nombre de lignes',min:4,max:32,val:16},up);
  const sc=M.fixed(b,460,330,()=>{const n=R.v,s=Math.min(440/n,320/n),T=[[1]];for(let r=1;r<n;r++){const p=T[r-1];T.push(Array.from({length:r+1},(_,k)=>(p[k-1]||0)+(p[k]||0)))}const COL=['var(--bg)','var(--B)','var(--R)','var(--Y)','var(--ink)'];let o='';T.forEach((row,r)=>row.forEach((v,k)=>{const x=230+(k-r/2)*s,y=6+r*s;const m=md==='v'?null:v%(+md);const f=m===null?'var(--pan)':COL[m];o+=`<rect x="${(x-s/2+0.5).toFixed(1)}" y="${y.toFixed(1)}" width="${(s-1).toFixed(1)}" height="${(s-1).toFixed(1)}" fill="${f}" stroke="${n<=12?'var(--line)':'none'}"/>`;if(n<=12)o+=`<text x="${x.toFixed(1)}" y="${(y+s/2+4).toFixed(1)}" text-anchor="middle" font-size="${Math.min(14,s*0.42).toFixed(0)}" fill="${m&&m!==3?'#fff':'var(--ink)'}">${v}</text>`}));return o});
  const N=M.slider(b,{label:'Puissance n de (a + b)ⁿ',min:0,max:10,val:4},up);const o=M.out(b);
  function up(){const n=N.v,t=[];for(let k=0;k<=n;k++){const c=DS.C(n,k),pa=n-k?('a'+(n-k>1?M.sup(n-k):'')):'',pb=k?('b'+(k>1?M.sup(k):'')):'';t.push((c>1?c:'')+pa+pb||'1')}o.textContent=`(a + b)${M.sup(n)} = ${t.join(' + ')}`;sc.redraw()}
  up();
}});

addFiche({id:'di-tiroirs',
phrase:"Si on range plus de chaussettes que de tiroirs, un tiroir contient au moins deux chaussettes. Évident, mais redoutablement utile pour prouver qu'une chose existe.",
idee:"Dirichlet (1834) l'utilise pour prouver des résultats d'approximation des nombres réels par des fractions (son « Schubfachprinzip »). Le principe ne dit pas où se trouve la collision, seulement qu'elle existe. Son cousin probabiliste, le paradoxe des anniversaires, montre qu'une collision arrive bien plus tôt qu'on ne le croit : dès 23 personnes, il y a plus d'une chance sur deux que deux aient le même anniversaire.",
essentiel:["n + 1 objets dans n tiroirs : un tiroir en contient au moins 2.","Version générale : N objets dans k tiroirs, un tiroir en contient au moins ⌈N/k⌉.","Paradoxe des anniversaires : avec n personnes, P(collision) ≈ 1 − e<sup>−n²/730</sup>, plus de 50 % dès 23."],
resultats:[["Principe des tiroirs","Une application d'un ensemble à n + 1 éléments vers un ensemble à n éléments n'est pas injective."],["Approximation de Dirichlet","Pour tout réel x et tout N, il existe q ≤ N et p tels que |qx − p| < 1/N."],["Anniversaires","Avec N valeurs possibles, une collision devient probable après environ 1,18√N tirages."]],
exo:{q:"Montre que parmi 5 points placés dans un carré de côté 2, deux sont à distance au plus √2.",a:"Découpe le carré en 4 carrés de côté 1. Cinq points dans quatre carrés : deux sont dans le même petit carré, donc à distance au plus sa diagonale, √2."},
test:"Explique pourquoi aucun logiciel de compression ne peut rétrécir tous les fichiers.",
info:"Collisions de hachage (attaque des anniversaires) : une empreinte de 64 bits se fait percer après environ 2³² essais.",
essai:"Choisis la taille du groupe : la courbe donne la probabilité qu'au moins deux personnes partagent leur anniversaire. Le calendrier montre un groupe tiré au hasard ; les collisions sont en rouge.",
demo(b,M){
  let seed=1;const pb=n=>{let q=1;for(let i=0;i<n;i++)q*=(365-i)/365;return 1-q};
  const N=M.slider(b,{label:'Nombre de personnes',min:2,max:80,val:23},up);
  const pl=M.plot(b,{x:[0,80],y:[0,1],xs:10,ys:0.25,h:190,yf:v=>M.F(v*100,0)+' %'},g=>g.hline(0.5,'var(--mut)')+g.path(x=>pb(Math.round(x)),1,80,79,'var(--B)',3)+g.dot(N.v,pb(N.v),'var(--R)',8));
  const sc=M.fixed(b,400,240,()=>{const r=M.rng(seed*101+N.v),c=new Array(365).fill(0);for(let i=0;i<N.v;i++)c[Math.floor(r()*365)]++;let s='';for(let d=0;d<365;d++){const x=(d%25)*16,y=Math.floor(d/25)*16;s+=`<rect x="${x+1}" y="${y+1}" width="14" height="14" fill="${c[d]>1?'var(--R)':c[d]?'var(--B)':'var(--line)'}"/>`}return s});
  const w=M.row(b);M.btn(w,'Nouveau groupe',()=>{seed++;up()});
  const[k1,k2]=M.kf(b,['Probabilité d\'une collision','Dans ce groupe']);
  function up(){k1.textContent=M.F(pb(N.v)*100,1)+' %';const r=M.rng(seed*101+N.v),c=new Array(365).fill(0);for(let i=0;i<N.v;i++)c[Math.floor(r()*365)]++;const d=c.filter(x=>x>1).length;k2.textContent=d?`${d} jour${d>1?'s':''} partagé${d>1?'s':''}`:'aucune collision';pl.redraw();sc.redraw()}
  up();
}});

addFiche({id:'di-graphe',
phrase:"Un graphe, ce sont des points (sommets) reliés par des traits (arêtes). Ce dessin simple modélise routes, réseaux, amitiés ou dépendances.",
idee:"Les habitants de Königsberg se demandaient s'il était possible de traverser les 7 ponts de la ville une seule fois chacun. Euler (1736) remplace la carte par un graphe et compte les arêtes qui touchent chaque sommet (le degré). Un tel parcours existe seulement si 0 ou 2 sommets ont un degré impair ; à Königsberg, les 4 sont impairs : c'est impossible. C'est la naissance de la théorie des graphes.",
essentiel:["Un graphe : des sommets et des arêtes ; le degré d'un sommet est son nombre d'arêtes.","Lemme des poignées de main : la somme des degrés vaut deux fois le nombre d'arêtes.","Euler : un graphe connexe a un parcours passant une fois par chaque arête si et seulement s'il a 0 ou 2 sommets de degré impair."],
resultats:[["Poignées de main","Σ deg(v) = 2|E| ; le nombre de sommets de degré impair est donc pair."],["Théorème d'Euler","Circuit eulérien ⇔ connexe et tous les degrés pairs ; chemin eulérien ⇔ connexe et exactement 0 ou 2 degrés impairs."],["Arbres","Un arbre à n sommets a exactement n − 1 arêtes."]],
exo:{q:"Peut-on dessiner l'enveloppe ouverte (un carré, ses deux diagonales et un toit) sans lever le crayon ni repasser sur un trait ?",a:"Oui : seuls les deux coins du bas sont de degré impair (3). Il faut partir de l'un et finir à l'autre."},
test:"Explique pourquoi, dans un groupe, le nombre de personnes ayant serré un nombre impair de mains est toujours pair.",
info:"Graphes de dépendances (compilation, paquets), réseaux sociaux, routage : tout se modélise en graphes.",
essai:"Choisis un graphe : chaque sommet affiche son degré. Clique sur une arête pour l'enlever ou la remettre, et regarde quand un parcours eulérien devient possible.",
demo(b,M){
  const G={k:{n:'Ponts de Königsberg',V:[['N',230,35],['S',230,225],['I',140,130],['E',330,130]],E:[[0,2],[0,2],[1,2],[1,2],[2,3],[0,3],[1,3]]},
    m:{n:'Enveloppe',V:[['A',150,225],['B',310,225],['C',150,115],['D',310,115],['T',230,35]],E:[[0,1],[0,2],[1,3],[2,3],[0,3],[1,2],[2,4],[3,4]]},
    c:{n:'Carré et diagonales',V:[['A',150,215],['B',310,215],['C',150,55],['D',310,55]],E:[[0,1],[1,3],[3,2],[2,0],[0,3],[1,2]]},
    p:{n:'Pentagone étoilé',V:[0,1,2,3,4].map(i=>['ABCDE'[i],230+100*Math.cos(-Math.PI/2+i*2*Math.PI/5),135+100*Math.sin(-Math.PI/2+i*2*Math.PI/5)]),E:[[0,1],[1,2],[2,3],[3,4],[4,0],[0,2],[2,4],[4,1],[1,3],[3,0]]}};
  let k='k',on=G[k].E.map(()=>true);
  M.seg(b,Object.entries(G).map(([a,v])=>[a,v.n]),k,v=>{k=v;on=G[k].E.map(()=>true);up()});
  const deg=()=>{const d=G[k].V.map(()=>0);G[k].E.forEach(([a,c],i)=>{if(on[i]){d[a]++;d[c]++}});return d};
  const euler=()=>{const g=G[k],d=deg(),odd=d.map((x,i)=>x%2?i:-1).filter(i=>i>=0),act=g.E.map((e,i)=>on[i]?i:-1).filter(i=>i>=0);if(!act.length)return{odd,path:null,conn:true};const seen=new Set(),st=[g.E[act[0]][0]];while(st.length){const v=st.pop();if(seen.has(v))continue;seen.add(v);act.forEach(i=>{const[a,c]=g.E[i];if(a===v)st.push(c);if(c===v)st.push(a)})}const conn=d.every((x,i)=>!x||seen.has(i));if(!conn||(odd.length!==0&&odd.length!==2))return{odd,path:null,conn};const used=new Set(),stack=[odd.length?odd[0]:g.E[act[0]][0]],path=[];while(stack.length){const v=stack[stack.length-1],e=act.find(i=>!used.has(i)&&(g.E[i][0]===v||g.E[i][1]===v));if(e===undefined)path.push(stack.pop());else{used.add(e);stack.push(g.E[e][0]===v?g.E[e][1]:g.E[e][0])}}return{odd,path:path.reverse(),conn}};
  const sc=M.fixed(b,460,260,()=>{const g=G[k],d=deg(),cnt={};let s='';g.E.forEach(([a,c],i)=>{const key=Math.min(a,c)+'-'+Math.max(a,c);cnt[key]=(cnt[key]||0)+1});const seen={};g.E.forEach(([a,c],i)=>{const key=Math.min(a,c)+'-'+Math.max(a,c),m=cnt[key],j=seen[key]=(seen[key]||0)+1,off=(j-(m+1)/2)*46,[,x1,y1]=g.V[a],[,x2,y2]=g.V[c],mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1),qx=mx-(y2-y1)/L*off,qy=my+(x2-x1)/L*off,dd=`M${x1} ${y1}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x2} ${y2}`;s+=`<path d="${dd}" fill="none" stroke="${on[i]?'var(--B)':'var(--line)'}" stroke-width="${on[i]?4:2.5}" ${on[i]?'':'stroke-dasharray="6 5"'}/><path d="${dd}" fill="none" stroke="transparent" stroke-width="18" data-e="${i}" style="cursor:pointer"/>`});g.V.forEach(([l,x,y],i)=>{s+=DS.node(x,y,l,d[i]%2?'var(--R)':'var(--bg)',d[i]%2?'#fff':'var(--ink)')+`<text x="${x+24}" y="${y-14}" font-size="13" fill="var(--mut)">${d[i]}</text>`});return s});
  sc.el.addEventListener('click',e=>{const t=e.target.closest('[data-e]');if(!t)return;const i=+t.dataset.e;on[i]=!on[i];up()});
  M.note(b,'Rouge : sommet de degré impair. Le petit nombre gris est le degré.');
  const w=M.row(b);M.btn(w,'Remettre toutes les arêtes',()=>{on=G[k].E.map(()=>true);up()});
  const[k1,k2]=M.kf(b,['Arêtes','Sommets de degré impair']);const o=M.out(b);
  function up(){const r=euler(),g=G[k];k1.textContent=on.filter(Boolean).length;k2.textContent=r.odd.length;o.textContent=!r.conn?'Le graphe est coupé en morceaux : pas de parcours qui prend toutes les arêtes.':r.path?`${r.odd.length?'Chemin':'Circuit'} eulérien : ${r.path.map(i=>g.V[i][0]).join(' → ')}`:on.some(Boolean)?`${r.odd.length} sommets impairs : impossible de passer une seule fois par chaque arête.`:'Plus aucune arête.';sc.redraw()}
  up();
}});

addFiche({id:'di-chemin',
phrase:"Trouver le plus court chemin dans un réseau, ou relier tous les points au moindre coût : deux problèmes qu'on résout en choisissant, à chaque étape, l'option la moins chère.",
idee:"Dijkstra (1956, publié en 1959) invente en vingt minutes, à la terrasse d'un café, l'algorithme des plus courts chemins : on fixe un par un les sommets les plus proches, en mettant à jour les distances de leurs voisins. La même année, Kruskal (1956) puis Prim (1957) construisent l'arbre couvrant de poids minimal en ajoutant les arêtes les moins chères qui ne créent pas de cycle. Ces algorithmes « gloutons » sont prouvés optimaux.",
essentiel:["Dijkstra : on fixe le sommet non visité le plus proche, puis on met à jour ses voisins. Poids positifs obligatoires.","Kruskal : on trie les arêtes par poids et on prend chacune si elle ne crée pas de cycle.","Les deux sont rapides : environ (sommets + arêtes) × log(sommets) opérations."],
resultats:[["Dijkstra","Avec des poids positifs, la distance d'un sommet est définitive au moment où on le fixe."],["Propriété de coupe","L'arête la plus légère qui traverse une coupe appartient à un arbre couvrant minimal."],["Bellman-Ford","Avec des poids négatifs (sans cycle négatif), on relâche toutes les arêtes n − 1 fois."]],
exo:{q:"Pourquoi Dijkstra peut-il se tromper si une arête a un poids négatif ?",a:"Un sommet fixé pourrait ensuite être atteint par un chemin plus court passant par l'arête négative ; or l'algorithme ne revient jamais sur un sommet fixé."},
test:"Explique pourquoi l'arbre couvrant minimal ne donne pas forcément le plus court chemin entre deux sommets.",
info:"GPS, routage Internet (protocole OSPF), câblage au moindre coût, regroupement de données (clustering).",
essai:"Choisis un algorithme et avance étape par étape : Dijkstra fixe les distances depuis A ; Kruskal ajoute les arêtes les moins chères sans faire de boucle.",
demo(b,M){
  const V=[['A',50,130],['B',170,45],['C',170,215],['D',300,45],['E',300,215],['F',420,130]],E=[[0,1,4],[0,2,2],[2,1,1],[1,3,5],[2,3,8],[2,4,10],[3,4,2],[3,5,6],[4,5,3]];
  let md='d',st=0,S=[];
  M.seg(b,[['d','Dijkstra (plus courts chemins)'],['k','Kruskal (arbre couvrant)']],md,v=>{md=v;mk()});
  const mk=()=>{S=[];if(md==='d'){const d=V.map(()=>Infinity),par=V.map(()=>-1),fix=V.map(()=>false);d[0]=0;S.push({d:d.slice(),fix:fix.slice(),tree:[],msg:'Départ : A est à distance 0, les autres à ∞.'});for(let it=0;it<V.length;it++){let u=-1;d.forEach((x,i)=>{if(!fix[i]&&(u<0||x<d[u]))u=i});fix[u]=true;const ch=[];E.forEach(([a,c,w],ei)=>{const v=a===u?c:c===u?a:-1;if(v>=0&&!fix[v]&&d[u]+w<d[v]){ch.push(`${V[v][0]} : ${d[v]===Infinity?'∞':d[v]} → ${d[u]+w}`);d[v]=d[u]+w;par[v]=ei}});S.push({d:d.slice(),fix:fix.slice(),tree:par.filter(x=>x>=0),cur:u,msg:`On fixe ${V[u][0]} (distance ${d[u]}).`+(ch.length?` Mises à jour : ${ch.join(', ')}.`:' Aucune mise à jour.')})}}else{const o=E.map((e,i)=>i).sort((x,y)=>E[x][2]-E[y][2]),uf=V.map((_,i)=>i),f=x=>uf[x]===x?x:(uf[x]=f(uf[x])),tree=[],rej=[];S.push({tree:[],rej:[],msg:'On trie les arêtes par poids croissant.'});o.forEach(i=>{const[a,c,w]=E[i],ra=f(a),rc=f(c);if(ra!==rc){uf[ra]=rc;tree.push(i);S.push({tree:tree.slice(),rej:rej.slice(),cur:i,msg:`${V[a][0]}–${V[c][0]} (${w}) : ajoutée.`})}else{rej.push(i);S.push({tree:tree.slice(),rej:rej.slice(),cur:i,msg:`${V[a][0]}–${V[c][0]} (${w}) : refusée, elle fermerait une boucle.`})}})}st=0;up()};
  const sc=M.fixed(b,470,260,()=>{const s0=S[st];let o='';E.forEach(([a,c,w],i)=>{const[,x1,y1]=V[a],[,x2,y2]=V[c],t=s0.tree.includes(i),rj=s0.rej&&s0.rej.includes(i),cu=s0.cur===i;o+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${t?'var(--R)':rj?'var(--line)':'var(--mut)'}" stroke-width="${t?5:2}" ${rj?'stroke-dasharray="5 5"':''}/>`+DS.lbl((x1+x2)/2,(y1+y2)/2,w,cu?'var(--R)':'var(--ink)')});V.forEach(([l,x,y],i)=>{const fx=s0.fix&&s0.fix[i];o+=DS.node(x,y,l,fx?'var(--Y)':'var(--bg)','var(--ink)',18);if(s0.d)o+=`<text x="${x}" y="${y+(y>130?40:-26)}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--B)">${s0.d[i]===Infinity?'∞':s0.d[i]}</text>`});return o});
  const w=M.row(b);M.btn(w,'Étape suivante',()=>{if(st<S.length-1){st++;up()}});M.btn(w,'Recommencer',()=>{st=0;up()});
  const o=M.out(b);o.style.fontSize='18px';const k1=M.kf(b,['Étape'])[0];
  function up(){const s0=S[st];o.textContent=s0.msg+(st===S.length-1?(md==='d'?' Terminé : les arêtes rouges forment l\'arbre des plus courts chemins.':` Terminé : poids total ${s0.tree.reduce((t,i)=>t+E[i][2],0)}.`):'');k1.textContent=`${st} sur ${S.length-1}`;sc.redraw()}
  mk();
}});

addFiche({id:'di-flots',
phrase:"Un flot, c'est ce qui circule dans un réseau de tuyaux de capacités limitées. Le débit maximal est exactement la capacité du plus petit goulot d'étranglement.",
idee:"En 1955, l'armée américaine veut savoir combien de trains le réseau ferré soviétique peut acheminer, et où le couper au moindre coût. Ford et Fulkerson (1956) donnent un algorithme : tant qu'il existe un chemin de la source au puits avec de la place, on y pousse du flot. Leur théorème : le flot maximal est égal à la capacité de la coupe minimale. Les problèmes d'affectation (couplages) en deviennent des cas particuliers.",
essentiel:["Chaque arête a une capacité ; en chaque sommet intermédiaire, ce qui entre ressort.","Algorithme : chercher un chemin augmentant dans le réseau résiduel (on peut aussi annuler du flot), et recommencer.","Flot max = coupe min : le débit est limité par l'ensemble d'arêtes le moins capacitaire qui sépare la source du puits."],
resultats:[["Flot max, coupe min","La valeur d'un flot maximal est égale à la capacité minimale d'une coupe."],["Edmonds-Karp","En prenant à chaque fois le plus court chemin augmentant, l'algorithme fait O(VE²) opérations."],["Kőnig et Hall","Dans un graphe biparti, couplage maximal = nombre minimal de sommets couvrant toutes les arêtes."]],
exo:{q:"Une source s envoie vers a (capacité 5) et b (capacité 3) ; a et b envoient vers t avec des capacités 2 et 7. Quel est le flot maximal ?",a:"Par a : min(5, 2) = 2 ; par b : min(3, 7) = 3. Total 5, et la coupe {a→t, s→b} a bien pour capacité 2 + 3 = 5."},
test:"Explique pourquoi on autorise l'algorithme à « annuler » du flot déjà envoyé.",
info:"Affectation de tâches, segmentation d'images (coupes de graphe), ordonnancement, réseaux de transport.",
essai:"Change trois capacités : le flot maximal se recalcule. Les arêtes rouges forment la coupe minimale, le goulot d'étranglement.",
demo(b,M){
  const V=[['s',35,130],['a',160,45],['b',160,215],['c',300,45],['d',300,215],['t',425,130]];
  const S1=M.slider(b,{label:'Capacité s → a',min:0,max:15,val:10},up),S2=M.slider(b,{label:'Capacité b → d',min:0,max:15,val:9},up),S3=M.slider(b,{label:'Capacité c → t',min:0,max:15,val:8},up);
  const E=()=>[[0,1,S1.v],[0,2,8],[1,2,2],[1,3,6],[1,4,4],[2,4,S2.v],[4,3,3],[3,5,S3.v],[4,5,7]];
  const solve=()=>{const e=E(),n=6,cap=Array.from({length:n},()=>new Array(n).fill(0));e.forEach(([a,c,w])=>{cap[a][c]+=w});const f=Array.from({length:n},()=>new Array(n).fill(0));let tot=0;for(;;){const par=new Array(n).fill(-1);par[0]=0;const q=[0];while(q.length&&par[5]<0){const u=q.shift();for(let v=0;v<n;v++)if(par[v]<0&&cap[u][v]-f[u][v]>0){par[v]=u;q.push(v)}}if(par[5]<0)break;let m=Infinity;for(let v=5;v!==0;v=par[v])m=Math.min(m,cap[par[v]][v]-f[par[v]][v]);for(let v=5;v!==0;v=par[v]){f[par[v]][v]+=m;f[v][par[v]]-=m}tot+=m}const R=new Set([0]),q=[0];while(q.length){const u=q.shift();for(let v=0;v<n;v++)if(!R.has(v)&&cap[u][v]-f[u][v]>0){R.add(v);q.push(v)}}return{tot,flow:e.map(([a,c])=>Math.max(0,Math.min(f[a][c],cap[a][c]))),cut:e.map(([a,c])=>R.has(a)&&!R.has(c)),e}};
  const sc=M.fixed(b,460,260,()=>{const r=solve();let o=`<defs><marker id="flw-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>`;r.e.forEach(([a,c,w],i)=>{const[,x1,y1]=V[a],[,x2,y2]=V[c],L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,fl=r.flow[i];o+=`<line x1="${x1+ux*19}" y1="${y1+uy*19}" x2="${x2-ux*21}" y2="${y2-uy*21}" stroke="${r.cut[i]?'var(--R)':fl>0?'var(--B)':'var(--mut)'}" stroke-width="${r.cut[i]?5:1.5+fl*0.5}" marker-end="url(#flw-ah)"/>`;const mx=(x1+x2)/2,my=(y1+y2)/2;o+=`<rect x="${mx-21}" y="${my-11}" width="42" height="20" rx="4" fill="var(--bg)"/><text x="${mx}" y="${my+4}" text-anchor="middle" font-size="13" font-weight="700" fill="${r.cut[i]?'var(--R)':'var(--ink)'}">${fl}/${w}</text>`});V.forEach(([l,x,y],i)=>{o+=DS.node(x,y,l,i===0||i===5?'var(--Y)':'var(--bg)','var(--ink)',18)});return o});
  M.note(b,'Sur chaque arête : flot / capacité. Bleu : arête utilisée. Rouge : coupe minimale.');
  const[k1,k2]=M.kf(b,['Flot maximal','Capacité de la coupe minimale']);
  function up(){const r=solve();k1.textContent=r.tot;k2.textContent=r.e.reduce((s,[,,w],i)=>s+(r.cut[i]?w:0),0);sc.redraw()}
  up();
}});

addFiche({id:'di-color',
phrase:"Colorier un graphe, c'est donner une couleur à chaque sommet sans que deux voisins aient la même. Le minimum de couleurs nécessaire est le nombre chromatique.",
idee:"En 1852, Guthrie remarque que 4 couleurs semblent suffire pour toute carte de géographie. Il faudra plus d'un siècle et un ordinateur pour le prouver (Appel et Haken, 1976). Le même problème modélise les emplois du temps : les sommets sont des examens, les arêtes relient ceux qui ont des étudiants en commun, les couleurs sont des créneaux. Trouver le minimum est difficile en général, mais des méthodes gloutonnes donnent de bonnes solutions.",
essentiel:["Coloriage propre : deux sommets reliés ont des couleurs différentes ; le minimum est le nombre chromatique χ.","Glouton : on prend les sommets dans un ordre et on donne à chacun la plus petite couleur libre. L'ordre change le résultat.","Graphes planaires (dessinables sans croisement) : 4 couleurs suffisent toujours."],
resultats:[["Théorème des quatre couleurs","Tout graphe planaire est coloriable avec 4 couleurs (Appel et Haken, 1976)."],["Borne gloutonne","χ ≤ Δ + 1, où Δ est le plus grand degré."],["Kuratowski","Un graphe est planaire si et seulement s'il ne contient pas de subdivision de K₅ ni de K₃,₃."]],
exo:{q:"Quel est le nombre chromatique d'un cycle à 5 sommets ? À 6 sommets ?",a:"Un cycle pair se colorie en alternant 2 couleurs : χ = 2 pour 6 sommets. Un cycle impair en demande 3 : χ = 3 pour 5 sommets."},
test:"Explique pourquoi l'ordre dans lequel on colorie les sommets change le nombre de couleurs utilisées par la méthode gloutonne.",
info:"Allocation de registres dans les compilateurs, attribution de fréquences radio, planification d'examens.",
essai:"Les sommets sont des examens, une arête signifie « des étudiants en commun ». Change l'ordre de coloriage glouton : le nombre de créneaux utilisés varie, parfois au-dessus du minimum.",
demo(b,M){
  const NM=['Maths','Physique','Chimie','Info','Bio','Histoire','Anglais','Philo'],Ed=[[0,1],[0,2],[1,2],[1,3],[0,3],[2,4],[4,5],[5,7],[7,6],[6,3],[3,4],[5,6],[2,6]];
  const adj=NM.map((_,i)=>Ed.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]));
  const COL=['var(--Y)','var(--B)','var(--R)','#6b7a3a','#7a4fa0','var(--ink)'],TX=['#111318','#fff','#fff','#fff','#fff','var(--bg)'];
  let md='a',seed=3;
  const order=()=>{const I=NM.map((_,i)=>i);if(md==='a')return I.sort((x,y)=>NM[x].localeCompare(NM[y],'fr'));if(md==='w')return I.sort((x,y)=>adj[y].length-adj[x].length);const r=M.rng(seed);for(let i=I.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[I[i],I[j]]=[I[j],I[i]]}return I};
  const greedy=()=>{const c=NM.map(()=>-1);order().forEach(v=>{let k=0;while(adj[v].some(u=>c[u]===k))k++;c[v]=k});return c};
  const chi=(()=>{for(let k=1;k<=8;k++){const c=NM.map(()=>-1),bt=i=>{if(i===NM.length)return true;for(let q=0;q<k;q++)if(!adj[i].some(u=>c[u]===q)){c[i]=q;if(bt(i+1))return true}c[i]=-1;return false};if(bt(0))return k}return 8})();
  M.seg(b,[['a','Ordre alphabétique'],['w','Plus de conflits d\'abord'],['h','Ordre au hasard']],md,v=>{md=v;up()});
  const P=NM.map((_,i)=>[230+170*Math.cos(-Math.PI/2+i*2*Math.PI/8),135+110*Math.sin(-Math.PI/2+i*2*Math.PI/8)]);
  const sc=M.fixed(b,460,270,()=>{const c=greedy();let s='';Ed.forEach(([a,d])=>{s+=`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[d][0]}" y2="${P[d][1]}" stroke="var(--mut)" stroke-width="2"/>`});NM.forEach((n,i)=>{const[x,y]=P[i];s+=`<rect x="${x-38}" y="${y-15}" width="76" height="30" rx="15" fill="${COL[c[i]]}" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="700" fill="${TX[c[i]]}">${n}</text>`});return s});
  const w=M.row(b);M.btn(w,'Autre ordre au hasard',()=>{md='h';seed++;b.querySelectorAll('.seg button').forEach((x,i)=>x.setAttribute('aria-pressed',String(i===2)));up()});
  const[k1,k2]=M.kf(b,['Créneaux utilisés','Minimum possible (χ)']);const o=M.out(b);
  function up(){const c=greedy(),n=Math.max(...c)+1;k1.textContent=n;k2.textContent=chi;o.textContent='Ordre suivi : '+order().map(i=>NM[i]).join(', ')+'.';sc.redraw()}
  up();
}});

addFiche({id:'di-gen',
phrase:"Une série génératrice range une suite de nombres comme coefficients d'un polynôme infini. Les calculs sur les polynômes font alors le comptage à notre place.",
idee:"De Moivre (1730) l'utilise pour résoudre des récurrences ; Euler (1748) pour compter les partitions des entiers. Le principe : pour compter les façons de payer n centimes avec des pièces de 1, 2 et 5, on multiplie (1 + x + x² + …)(1 + x² + x⁴ + …)(1 + x⁵ + x¹⁰ + …) ; le coefficient de xⁿ dans le produit est la réponse. Chaque facteur se simplifie en 1/(1 − xᶜ).",
essentiel:["On code la suite a₀, a₁, a₂… par A(x) = a₀ + a₁x + a₂x² + …","Multiplier des séries combine des choix indépendants : les exposants s'additionnent.","Exemple : Fibonacci a pour série x/(1 − x − x²), ce qui donne sa formule explicite."],
resultats:[["Pièces de monnaie","Le nombre de façons de payer n avec des pièces c₁, …, cₖ est le coefficient de xⁿ dans Π 1/(1 − x<sup>cᵢ</sup>)."],["Partitions d'Euler","Σ p(n)xⁿ = Π 1/(1 − xᵏ) pour k ≥ 1."],["Fibonacci","Σ Fₙxⁿ = x/(1 − x − x²), d'où Fₙ = (φⁿ − ψⁿ)/√5."]],
exo:{q:"De combien de façons peut-on payer 10 centimes avec des pièces de 1, 2 et 5 centimes ?",a:"Sans pièce de 5 : 6 façons (0 à 5 pièces de 2). Avec une : il reste 5, soit 3 façons. Avec deux : 1. Total 10, le coefficient de x¹⁰."},
test:"Explique pourquoi multiplier deux séries revient à combiner deux choix.",
info:"Analyse de la complexité moyenne des algorithmes (Knuth, Flajolet et Sedgewick), dénombrement de structures de données.",
essai:"Choisis les pièces disponibles et le montant : les barres montrent le nombre de façons de payer chaque montant, c'est-à-dire les coefficients de la série.",
demo(b,M){
  const CO=[1,2,5,10,20,50];let on=new Set([1,2,5]);
  M.note(b,'Pièces disponibles (en centimes) :','cap');const w=M.row(b);const bt=CO.map(c=>{const x=M.btn(w,c+' c',()=>{if(on.has(c))on.delete(c);else on.add(c);DS.toggle(x,on.has(c));up()});DS.toggle(x,on.has(c));return x});
  const N=M.slider(b,{label:'Montant à payer',min:0,max:100,val:10,fmt:v=>v+' centimes'},up);
  const ser=()=>{const a=new Array(101).fill(0);a[0]=1;[...on].forEach(c=>{for(let n=c;n<=100;n++)a[n]+=a[n-c]});return a};
  const pl=M.plot(b,{x:[-0.5,100.5],y:()=>[0,Math.max(1,...ser())*1.1],xs:10,ys:()=>HZ.step(Math.max(1,...ser())),h:220,xf:v=>M.F(v,0),yf:v=>M.F(v,0)},g=>{const a=ser();let o='';a.forEach((v,n)=>{o+=g.rect(n-0.4,0,0.8,v,n===N.v?'var(--R)':'var(--B)',n===N.v?1:.55)});return o});
  const o=M.out(b),o2=M.note(b,'','mono');
  function up(){const a=ser(),cs=[...on].sort((x,y)=>x-y);o.textContent=cs.length?`${M.F(a[N.v],0)} façon${a[N.v]>1?'s':''} de payer ${N.v} centimes.`:'Choisis au moins une pièce.';o2.textContent=cs.length?'Série : 1/('+cs.map(c=>'(1 − x'+(c>1?M.sup(c):'')+')').join('')+') = '+a.slice(0,8).map((v,n)=>(v===1&&n?'':v)+(n?'x'+(n>1?M.sup(n):''):'')).filter((t,n)=>a[n]).join(' + ')+' + …':'';pl.redraw()}
  up();
}});

addFiche({id:'di-ramsey',
phrase:"Le désordre complet est impossible : dans toute structure assez grande, on trouve forcément un petit morceau parfaitement ordonné.",
idee:"Ramsey (1930) démontre, en marge d'un travail de logique, que pour tout k, si l'on colorie en deux couleurs les arêtes d'un graphe complet assez grand, on trouve k sommets tous reliés de la même couleur. Le plus petit cas : parmi 6 personnes, il y en a toujours 3 qui se connaissent toutes ou 3 qui ne se connaissent pas du tout. Erdős (1947) montre, en tirant un coloriage au hasard, que ces nombres grandissent exponentiellement : c'est la naissance de la méthode probabiliste.",
essentiel:["R(3, 3) = 6 : tout coloriage en 2 couleurs des arêtes de K₆ contient un triangle unicolore ; K₅ peut l'éviter.","Ramsey : pour tout k, il existe R(k, k) fini. Mais on ne connaît même pas R(5, 5) exactement.","Méthode probabiliste : si un objet aléatoire a la propriété avec une probabilité > 0, alors un tel objet existe."],
resultats:[["Ramsey","Pour tous k, l, il existe R(k, l) tel que tout coloriage en deux couleurs des arêtes du graphe complet à R(k, l) sommets contient k sommets reliés en rouge ou l sommets reliés en bleu."],["Erdős (1947)","R(k, k) > 2<sup>k/2</sup> pour k ≥ 3, prouvé sans construire le coloriage."],["Valeurs connues","R(3, 3) = 6, R(4, 4) = 18 ; R(5, 5) est seulement encadré (entre 43 et 46)."]],
exo:{q:"Pourquoi y a-t-il toujours un triangle unicolore dans K₆ ?",a:"Un sommet a 5 arêtes, dont au moins 3 de la même couleur, disons rouge, vers u, v, w. Si une arête entre u, v, w est rouge, elle forme un triangle rouge avec le sommet ; sinon u, v, w forment un triangle bleu."},
test:"Explique en quoi la méthode probabiliste prouve l'existence d'un objet sans le construire.",
info:"Bornes inférieures en complexité, construction de réseaux et de codes, tests aléatoires.",
essai:"Colorie les arêtes en cliquant dessus (rouge ou bleu). Avec 5 sommets, on peut éviter tout triangle unicolore ; à partir de 6, c'est impossible.",
demo(b,M){
  let seed=2,col={};
  const N=M.slider(b,{label:'Nombre de sommets',min:3,max:8,val:5},()=>{rnd();up()});
  const rnd=()=>{const r=M.rng(seed*17+N.v);col={};for(let i=0;i<N.v;i++)for(let j=i+1;j<N.v;j++)col[i+'-'+j]=r()<0.5?1:0};
  const P=()=>Array.from({length:N.v},(_,i)=>[230+110*Math.cos(-Math.PI/2+i*2*Math.PI/N.v),130+110*Math.sin(-Math.PI/2+i*2*Math.PI/N.v)]);
  const tri=()=>{const T=[],n=N.v;for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let d=c+1;d<n;d++){const x=col[a+'-'+c];if(x===col[a+'-'+d]&&x===col[c+'-'+d])T.push([a,c,d,x])}return T};
  const sc=M.fixed(b,460,260,()=>{const p=P(),T=tri();let s='';T.forEach(([a,c,d,x])=>{s+=`<polygon points="${[a,c,d].map(i=>p[i].join(',')).join(' ')}" fill="${x?'var(--R)':'var(--B)'}" fill-opacity=".14"/>`});for(let i=0;i<N.v;i++)for(let j=i+1;j<N.v;j++){const k=i+'-'+j,x=col[k];s+=`<line x1="${p[i][0]}" y1="${p[i][1]}" x2="${p[j][0]}" y2="${p[j][1]}" stroke="${x?'var(--R)':'var(--B)'}" stroke-width="3"/><line x1="${p[i][0]}" y1="${p[i][1]}" x2="${p[j][0]}" y2="${p[j][1]}" stroke="transparent" stroke-width="16" data-k="${k}" style="cursor:pointer"/>`}p.forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="9" fill="var(--ink)"/>`});return s});
  sc.el.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;col[t.dataset.k]^=1;up()});
  const w=M.row(b);M.btn(w,'Coloriage au hasard',()=>{seed++;rnd();up()});M.btn(w,'5 sommets sans triangle',()=>{N.set(5);col={};for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)col[i+'-'+j]=(j-i===1||j-i===4)?1:0;up()});
  const[k1]=M.kf(b,['Triangles unicolores']);const o=M.out(b);
  function up(){const T=tri();k1.textContent=T.length;o.textContent=N.v>=6?(T.length?'Comme toujours avec 6 sommets ou plus : au moins un triangle unicolore (R(3, 3) = 6).':'Impossible : vérifie, il y en a forcément un.'):T.length?'Il y a un triangle unicolore. Avec 5 sommets ou moins, on peut l\'éviter : essaie !':'Aucun triangle unicolore : avec 5 sommets, c\'est possible.';sc.redraw()}
  rnd();up();
}});

addFiche({id:'it-algo',
phrase:"Un algorithme est une recette précise : une suite finie d'instructions sans ambiguïté, qui transforme une entrée en résultat.",
idee:"Le mot vient d'al-Khwarizmi, mathématicien de Bagdad (IXᵉ siècle) ; l'algorithme d'Euclide pour le PGCD a plus de 2 000 ans. Ada Lovelace écrit en 1843 le premier programme pour une machine, et Turing (1936) donne une définition précise de ce qu'est un calcul. Trois questions se posent pour tout algorithme : s'arrête-t-il, donne-t-il le bon résultat, et combien d'étapes lui faut-il ?",
essentiel:["Un algorithme : des étapes finies, précises, qui s'arrêtent et donnent le bon résultat.","Pour prouver qu'il est correct, on trouve un invariant : une propriété vraie à chaque tour de boucle.","On mesure son coût en nombre d'opérations, en fonction de la taille de l'entrée."],
resultats:[["Tri par insertion","Il fait environ n²/4 comparaisons en moyenne : rapide sur de petites listes ou des listes presque triées."],["Borne des tris par comparaison","Tout tri par comparaisons fait au moins log₂(n!) ≈ n log₂ n comparaisons dans le pire cas."],["Algorithme d'Euclide","PGCD(a, b) = PGCD(b, a mod b) ; il fait au plus environ 5 fois le nombre de chiffres du plus petit nombre en étapes."]],
exo:{q:"Quel invariant prouve que le tri par insertion est correct ?",a:"Au début du tour i, les i premiers éléments sont triés (et ce sont ceux de départ). À la fin, i = n : tout est trié."},
test:"Explique pourquoi le tri par insertion est très rapide sur une liste déjà triée.",
info:"Tout programme est un algorithme ; les bibliothèques de tri utilisent l'insertion pour les petites portions (Timsort, introsort).",
essai:"Avance pas à pas dans le tri par insertion : l'élément jaune glisse vers la gauche tant qu'il est plus petit que son voisin. Compte les comparaisons.",
demo(b,M){
  let seed=4,S=[],st=0;
  const N=M.slider(b,{label:'Taille de la liste',min:4,max:14,val:8},()=>{mk();up()});
  const mk=()=>{const r=M.rng(seed*7+N.v),a=Array.from({length:N.v},()=>1+Math.floor(r()*20));S=[{a:a.slice(),i:1,j:-1,c:0,s:0,msg:'Liste de départ. La partie triée (bleue) contient le premier élément.'}];let c=0,s=0;for(let i=1;i<a.length;i++){let j=i;for(;;){if(j===0){S.push({a:a.slice(),i,j,c,s,msg:`${a[j]} est arrivé au début : partie triée agrandie.`});break}c++;if(a[j-1]>a[j]){[a[j-1],a[j]]=[a[j],a[j-1]];s++;j--;S.push({a:a.slice(),i,j,c,s,msg:`${a[j+1]} > ${a[j]} : on échange.`})}else{S.push({a:a.slice(),i,j,c,s,msg:`${a[j-1]} ≤ ${a[j]} : ${a[j]} est à sa place.`});break}}}S.push({a:a.slice(),i:a.length,j:-1,c,s,msg:'Liste triée.'});st=0};
  const sc=M.fixed(b,460,210,()=>{const f=S[st],n=f.a.length,w=440/n;let o='';f.a.forEach((v,i)=>{const h=v*8,x=10+i*w,cur=i===f.j,sorted=i<f.i&&!cur||f.i>=n;o+=`<rect x="${(x+2).toFixed(1)}" y="${190-h}" width="${(w-4).toFixed(1)}" height="${h}" fill="${cur?'var(--Y)':sorted?'var(--B)':'var(--line)'}"/><text x="${(x+w/2).toFixed(1)}" y="${184-h}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${v}</text>`});return o});
  const w=M.row(b);M.btn(w,'Étape',()=>{if(st<S.length-1)st++;up()});M.btn(w,'Tout trier',()=>{st=S.length-1;up()});M.btn(w,'Mélanger',()=>{seed++;mk();up()});
  const[k1,k2,k3]=M.kf(b,['Comparaisons','Échanges','Repère : n²/4']);const o=M.out(b);o.style.fontSize='18px';
  function up(){const f=S[st];k1.textContent=f.c;k2.textContent=f.s;k3.textContent=M.F(N.v*N.v/4,1);o.textContent=f.msg;sc.redraw()}
  mk();up();
}});

addFiche({id:'it-binaire',
phrase:"En binaire, on compte avec deux chiffres seulement, 0 et 1. Chaque position vaut le double de la précédente : 1, 2, 4, 8, 16…",
idee:"Leibniz (1703) décrit l'arithmétique binaire et la trouve d'une élégance philosophique. Deux siècles plus tard, elle devient le langage des machines : un circuit distingue facilement deux états (courant ou pas), et Shannon (1937) montre que les circuits peuvent calculer en binaire. Toute donnée, texte, image ou son, est stockée comme une suite de bits.",
essentiel:["Écriture positionnelle en base 2 : 1011₂ = 8 + 2 + 1 = 11.","Avec n bits, on code 2ⁿ valeurs : 8 bits (un octet) vont de 0 à 255.","Hexadécimal : un chiffre (0 à F) pour 4 bits ; complément à 2 pour les nombres négatifs."],
resultats:[["Conversion","On obtient les bits d'un nombre en divisant par 2 et en lisant les restes de bas en haut."],["Complément à 2","Sur n bits, −x s'écrit 2ⁿ − x : on inverse les bits et on ajoute 1."],["Toute base","Tout entier s'écrit de façon unique en base b ≥ 2."]],
exo:{q:"Écris 2 026 en binaire.",a:"2 026 = 1 024 + 512 + 256 + 128 + 64 + 32 + 8 + 2, donc 11111101010₂."},
test:"Explique pourquoi ajouter un 0 à droite d'un nombre binaire le multiplie par 2.",
info:"Masques de bits, permissions de fichiers (chmod 755), couleurs en hexadécimal (#d62828), adresses IP.",
essai:"Clique sur les bits pour les allumer : la valeur décimale, hexadécimale et signée se recalcule. Ou règle directement le nombre décimal.",
demo(b,M){
  let v=164;const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(8,minmax(0,1fr))';
  const W=[128,64,32,16,8,4,2,1];W.forEach(x=>{const s=M.el('span','',String(x));s.style.cssText='border:none;color:var(--mut);font-size:13px;min-height:22px';g.append(s)});
  const B=W.map((x,i)=>{const bt=M.el('button','',''),f=()=>{v^=x;S.set(v)};bt.type='button';bt.style.cssText='font:inherit;font-size:22px;min-height:52px;cursor:pointer;border:1.5px solid var(--ink)';bt.addEventListener('click',f);g.append(bt);return bt});
  const S=M.slider(b,{label:'Valeur décimale',min:0,max:255,val:164},x=>{v=x;up()});
  const[k1,k2,k3,k4]=M.kf(b,['Décimal','Hexadécimal','Avec signe (complément à 2)','Caractère ASCII']);const o=M.out(b);
  function up(){B.forEach((bt,i)=>{const on=(v&W[i])>0;bt.textContent=on?'1':'0';bt.setAttribute('aria-pressed',String(on));bt.setAttribute('aria-label',`Bit de poids ${W[i]} : ${on?1:0}`);bt.style.background=on?'var(--B)':'var(--bg)';bt.style.color=on?'#fff':'var(--ink)'});k1.textContent=v;k2.textContent='0x'+v.toString(16).toUpperCase().padStart(2,'0');k3.textContent=v>127?v-256:v;k4.textContent=v>=32&&v<127?`« ${String.fromCharCode(v)} »`:'non imprimable';o.textContent=v?W.filter(x=>v&x).join(' + ')+' = '+v:'Tous les bits sont éteints : 0.'}
  up();
}});

addFiche({id:'it-boole',
phrase:"L'algèbre de Boole calcule avec vrai et faux (1 et 0) à l'aide de ET, OU et NON. Avec ces trois opérations, on construit tous les circuits d'un ordinateur.",
idee:"Boole (1847, 1854) transforme la logique en calcul algébrique sur 0 et 1. En 1937, Shannon montre dans son mémoire de master que les circuits à relais réalisent exactement cette algèbre : on peut donc concevoir des circuits par le calcul. En combinant des portes logiques, on fabrique un additionneur, puis une unité de calcul, puis un processeur entier.",
essentiel:["ET (1 si les deux valent 1), OU (1 si au moins un vaut 1), NON (inverse), OU exclusif (1 si exactement un vaut 1).","Lois de De Morgan : NON(A ET B) = NON A OU NON B, et NON(A OU B) = NON A ET NON B.","Additionneur : somme = A ⊕ B, retenue = A ET B ; on enchaîne ces blocs pour additionner des nombres binaires."],
resultats:[["De Morgan","¬(A ∧ B) = ¬A ∨ ¬B et ¬(A ∨ B) = ¬A ∧ ¬B."],["Complétude de NAND","Toute fonction booléenne s'écrit avec la seule porte NON-ET (NAND)."],["Forme normale","Toute fonction booléenne s'écrit comme un OU de ET (forme normale disjonctive)."]],
exo:{q:"Comment fabriquer NON A avec une seule porte NAND ?",a:"En branchant A sur les deux entrées : A NAND A = NON(A ET A) = NON A."},
test:"Explique pourquoi l'additionneur complet a besoin d'une entrée de retenue.",
info:"Processeurs, conditions dans les programmes (if, &&, ||), requêtes de recherche, solveurs SAT.",
essai:"Allume ou éteins les entrées : les fils à 1 passent en rouge, et la ligne correspondante de la table de vérité s'allume.",
demo(b,M){
  let md='h',A=1,B=1,Ci=0;
  M.seg(b,[['h','Demi-additionneur'],['f','Additionneur complet']],md,v=>{md=v;up()});
  const w=M.row(b),ba=M.btn(w,'',()=>{A^=1;up()}),bb=M.btn(w,'',()=>{B^=1;up()}),bc=M.btn(w,'',()=>{Ci^=1;up()});
  const C=x=>x?'var(--R)':'var(--mut)',W=(pts,x)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${C(x)}" stroke-width="${x?4:2.5}"/>`,G=(x,y,w,h,l)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--pan)" stroke="var(--ink)" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${l}</text>`,T=(x,y,t,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>`;
  const sc=M.fixed(b,460,215,()=>{if(md==='h'){const S=A^B,Cr=A&B;return W([[30,70],[120,70],[120,60],[200,60]],A)+W([[110,70],[110,150],[200,150]],A)+W([[30,160],[140,160],[140,80],[200,80]],B)+W([[140,160],[140,170],[200,170]],B)+G(200,40,70,60,'XOR')+G(200,130,70,60,'AND')+W([[270,70],[420,70]],S)+W([[270,160],[420,160]],Cr)+T(8,75,'A')+T(8,165,'B')+T(426,75,'S = '+S)+T(426,165,'C = '+Cr)}
    const P=A^B,Gg=A&B,S=P^Ci,H=P&Ci,Co=Gg|H;return W([[30,50],[110,50]],A)+W([[90,50],[90,120],[110,120]],A)+W([[30,110],[75,110],[75,70],[110,70]],B)+W([[75,110],[75,140],[110,140]],B)+W([[30,190],[240,190],[240,90],[260,90]],Ci)+W([[240,170],[260,170]],Ci)+G(110,35,60,50,'XOR')+G(110,105,60,50,'AND')+W([[170,60],[220,60],[220,70],[260,70]],P)+W([[220,60],[220,150],[260,150]],P)+G(260,55,60,50,'XOR')+G(260,135,60,50,'AND')+W([[170,130],[360,130]],Gg)+W([[320,160],[360,160]],H)+G(360,115,55,60,'OR')+W([[320,80],[440,80]],S)+W([[415,145],[440,145]],Co)+T(6,55,'A')+T(6,115,'B')+T(2,195,'Cᵢ')+T(372,72,'S = '+S)+T(380,205,'Cₒ = '+Co)});
  const tb=M.html(b);const o=M.out(b);
  function up(){ba.textContent='A = '+A;bb.textContent='B = '+B;bc.textContent='Cᵢ = '+Ci;bc.hidden=md==='h';[ba,bb,bc].forEach((x,i)=>DS.toggle(x,[A,B,Ci][i]));const rows=md==='h'?[[0,0],[0,1],[1,0],[1,1]]:[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0],[1,1,1]];tb.innerHTML=`<table class="mt"><tr><th>A</th><th>B</th>${md==='f'?'<th>Cᵢ</th>':''}<th>Somme S</th><th>Retenue</th></tr>${rows.map(r=>{const s=r.reduce((x,y)=>x+y,0),cur=r[0]===A&&r[1]===B&&(md==='h'||r[2]===Ci);return `<tr>${[...r,s&1,s>>1].map(x=>`<td class="${cur?'y':''}">${x}</td>`).join('')}</tr>`}).join('')}</table>`;const s=A+B+(md==='f'?Ci:0);o.textContent=`${A} + ${B}${md==='f'?' + '+Ci:''} = ${s} = ${(s>>1)}${s&1} en binaire`;sc.redraw()}
  up();
}});

addFiche({id:'it-complex',
phrase:"La complexité mesure comment le temps de calcul grandit avec la taille des données. Un algorithme en n² devient 100 fois plus lent quand les données sont 10 fois plus grosses.",
idee:"Dans les années 1960, les ordinateurs progressent vite, mais certains programmes restent désespérément lents. Hartmanis et Stearns (1965) fondent la théorie de la complexité ; Knuth popularise la notation grand O (due à Bachmann et Landau) pour décrire l'ordre de croissance en ignorant les constantes. On comprend alors qu'un meilleur algorithme bat n'importe quelle machine plus rapide.",
essentiel:["On compte les opérations en fonction de la taille n de l'entrée, en ne gardant que le terme dominant : O(n), O(n²)…","Hiérarchie : 1 < log n < n < n log n < n² < n³ < 2ⁿ < n!.","Polynomial, c'est faisable ; exponentiel, c'est vite impossible, même avec des machines bien plus puissantes."],
resultats:[["Grand O","f = O(g) s'il existe C et n₀ tels que f(n) ≤ C g(n) pour tout n ≥ n₀."],["Recherche dichotomique","Chercher dans une liste triée de n éléments prend O(log n) comparaisons."],["Théorème maître","T(n) = aT(n/b) + O(nᵈ) se résout selon la comparaison de d et log<sub>b</sub> a (par exemple : tri fusion en O(n log n))."]],
exo:{q:"Un programme en O(n²) traite 10 000 éléments en 1 seconde. Combien de temps pour 100 000 ?",a:"10 fois plus de données, 10² = 100 fois plus de temps : environ 100 secondes."},
test:"Explique pourquoi un ordinateur mille fois plus rapide ne sauve pas un algorithme exponentiel.",
info:"Choisir une table de hachage plutôt qu'une liste, un tri en n log n plutôt qu'en n² : c'est le quotidien du développeur.",
essai:"Fais grandir n : le tableau donne le temps de calcul à un milliard d'opérations par seconde. Regarde à quel moment chaque complexité devient impraticable.",
demo(b,M){
  const N=M.slider(b,{label:'Taille des données n',min:0,max:6,step:0.1,val:2,fmt:v=>M.F(Math.round(10**v),0)},up);
  const L=[['O(1)',n=>0,'var(--mut)'],['O(log n)',n=>Math.log10(Math.max(1,Math.log2(n))),'var(--B)'],['O(n)',n=>Math.log10(n),'var(--B)'],['O(n log n)',n=>Math.log10(n*Math.max(1,Math.log2(n))),'var(--Y)'],['O(n²)',n=>2*Math.log10(n),'var(--R)'],['O(n³)',n=>3*Math.log10(n),'var(--R)'],['O(2ⁿ)',n=>n*Math.log10(2),'var(--ink)']];
  const tm=lg=>{const s=lg-9;if(s<-6)return M.F(10**(s+9),0)+' ns';if(s<-3)return M.F(10**(s+6),1)+' µs';if(s<0)return M.F(10**(s+3),1)+' ms';if(s<Math.log10(60))return M.F(10**s,1)+' s';if(s<Math.log10(3600))return M.F(10**s/60,1)+' min';if(s<Math.log10(86400))return M.F(10**s/3600,1)+' h';if(s<Math.log10(31557600))return M.F(10**s/86400,1)+' jours';const y=s-Math.log10(31557600);return y<6?M.F(10**y,0)+' ans':`10${M.sup(Math.floor(y))} ans`};
  const tb=M.html(b);
  const pl=M.plot(b,{x:[1,40],y:[0,13],xs:5,ys:3,h:220,yf:v=>'10'+M.sup(v)},g=>{let o=g.band(9+Math.log10(3600),13,'var(--R)',.12);L.slice(1).forEach(([,f,c])=>{o+=g.path(x=>Math.min(13.5,f(x)),1,40,200,c,2.5)});const n=Math.round(10**N.v);if(n<=40)o+=g.vline(n,'var(--ink)',2);return o});
  M.note(b,'Nombre d\'opérations (échelle logarithmique) pour n de 1 à 40. Zone rouge : plus d\'une heure de calcul.');
  function up(){const n=Math.round(10**N.v);tb.innerHTML=`<table class="mt"><tr><th>Complexité</th><th>Opérations</th><th>Temps</th></tr>${L.map(([l,f])=>{const lg=f(n);return `<tr><td>${l}</td><td>${lg<15?M.F(10**lg,0):'10'+M.sup(Math.floor(lg))}</td><td class="${lg-9>Math.log10(3600)?'r':''}">${tm(lg)}</td></tr>`}).join('')}</table>`;pl.redraw()}
  up();
}});

addFiche({id:'it-auto',
phrase:"Un automate fini lit un mot lettre par lettre en changeant d'état ; à la fin, il dit oui ou non. Avec une mémoire minuscule, il reconnaît déjà beaucoup de choses.",
idee:"McCulloch et Pitts (1943) modélisent les neurones par des machines à états finis ; Kleene (1951-1956) montre que ces automates reconnaissent exactement les langages décrits par des expressions régulières ; Rabin et Scott (1959) étudient les automates non déterministes. Chomsky (1956) classe les langages en une hiérarchie : réguliers, algébriques… L'automate ci-dessous vérifie qu'un nombre écrit en binaire est multiple de 3, en ne retenant que le reste.",
essentiel:["Un automate : des états, un état de départ, des états acceptants, et une transition pour chaque état et chaque lettre.","Langages réguliers = reconnus par automate = décrits par une expression régulière (Kleene).","Mémoire finie : un automate ne sait pas compter sans limite ; aⁿbⁿ n'est pas régulier."],
resultats:[["Kleene","Un langage est reconnu par un automate fini si et seulement s'il est décrit par une expression régulière."],["Déterminisation","Tout automate non déterministe à n états équivaut à un automate déterministe à au plus 2ⁿ états."],["Lemme de l'étoile","Tout mot assez long d'un langage régulier contient un morceau qu'on peut répéter à volonté sans sortir du langage."]],
exo:{q:"Pourquoi aucun automate fini ne reconnaît-il les mots de la forme aⁿbⁿ ?",a:"Il faudrait se souvenir de n, aussi grand que l'on veut, avec un nombre fini d'états. Deux valeurs de n différentes mèneraient au même état, et l'automate confondrait aⁱbⁱ et aʲbⁱ."},
test:"Explique pourquoi il suffit de retenir le reste modulo 3 pour lire un nombre binaire de gauche à droite.",
info:"Expressions régulières (grep, validation de formulaires), analyse lexicale des compilateurs, protocoles réseau.",
essai:"Tape des 0 et des 1 : l'automate passe d'état en état (le reste de la division par 3). Le mot est accepté s'il finit dans l'état 0.",
demo(b,M){
  let w='1001';
  const r=M.row(b);M.btn(r,'Ajouter 0',()=>{if(w.length<16)w+='0';up()});M.btn(r,'Ajouter 1',()=>{if(w.length<16)w+='1';up()});M.btn(r,'Effacer une lettre',()=>{w=w.slice(0,-1);up()});M.btn(r,'Tout effacer',()=>{w='';up()});
  const run=()=>{const s=[0];for(const c of w)s.push((2*s[s.length-1]+(+c))%3);return s};
  const sc=M.fixed(b,460,200,()=>{const s=run(),cur=s[s.length-1],last=w.length?[s[s.length-2],+w[w.length-1]]:null,X=[90,230,370],y=110;const tr=[[0,0,'loop'],[0,1,1],[1,1,0],[1,0,2],[2,0,1],[2,1,'loop']];let o=`<defs><marker id="aut-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>`;
    const hl=(a,c)=>last&&last[0]===a&&last[1]===c;
    o+=`<path d="M70 86 C40 30 140 30 110 86" fill="none" stroke="${hl(0,0)?'var(--R)':'var(--ink)'}" stroke-width="${hl(0,0)?4:2}" marker-end="url(#aut-ah)"/><text x="90" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">0</text>`;
    o+=`<path d="M350 86 C320 30 420 30 390 86" fill="none" stroke="${hl(2,1)?'var(--R)':'var(--ink)'}" stroke-width="${hl(2,1)?4:2}" marker-end="url(#aut-ah)"/><text x="370" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">1</text>`;
    const arc=(a,c,bit,up2)=>{const x1=X[a],x2=X[c],dy=up2?-1:1,h=hl(a,bit);return `<path d="M${x1+(x2>x1?20:-20)} ${y+dy*12} Q${(x1+x2)/2} ${y+dy*58} ${x2+(x2>x1?-22:22)} ${y+dy*12}" fill="none" stroke="${h?'var(--R)':'var(--ink)'}" stroke-width="${h?4:2}" marker-end="url(#aut-ah)"/><text x="${(x1+x2)/2}" y="${y+dy*42+5}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${bit}</text>`};
    o+=arc(0,1,1,true)+arc(1,0,1,false)+arc(1,2,0,true)+arc(2,1,0,false);
    X.forEach((x,i)=>{o+=`<circle cx="${x}" cy="${y}" r="24" fill="${i===cur?'var(--Y)':'var(--bg)'}" stroke="var(--ink)" stroke-width="2.5"/>`+(i===0?`<circle cx="${x}" cy="${y}" r="19" fill="none" stroke="var(--ink)" stroke-width="2"/>`:'')+`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="700" fill="#111318">${i}</text>`});return o+`<path d="M20 ${y} H62" stroke="var(--ink)" stroke-width="2" marker-end="url(#aut-ah)"/>`});
  M.note(b,'États : reste de la division par 3. Double cercle : état acceptant. Jaune : état courant. Rouge : dernière transition.');
  const o=M.out(b),o2=M.note(b,'','mono');
  function up(){const s=run(),n=w?parseInt(w,2):0,f=s[s.length-1];o.textContent=w?`Mot ${w} (${n} en décimal) : ${f===0?'accepté, c\'est un multiple de 3':'refusé, reste '+f}.`:'Mot vide : on reste dans l\'état 0.';o2.textContent='États parcourus : '+s.join(' → ');sc.redraw()}
  up();
}});

addFiche({id:'it-turing',
phrase:"Une machine de Turing est un modèle d'ordinateur réduit à l'essentiel : un ruban, une tête de lecture et une table de règles. Tout ce qui se calcule, elle peut le calculer.",
idee:"En 1936, Turing répond à une question de Hilbert : existe-t-il une méthode mécanique pour décider de la vérité de tout énoncé mathématique ? Il définit ce qu'est un calcul avec sa machine, imagine une machine universelle qui simule toutes les autres (l'idée de l'ordinateur programmable), puis prouve qu'aucune machine ne peut décider si un programme quelconque s'arrêtera. Church arrive à la même conclusion avec le λ-calcul.",
essentiel:["Une machine : un ruban infini de cases, une tête, un état, et des règles « si je lis x dans l'état q, j'écris y, je bouge, je passe dans l'état q′ ».","Thèse de Church-Turing : tout ce qui est calculable par une méthode effective l'est par une machine de Turing.","Problème de l'arrêt : aucun programme ne peut décider, pour tout programme et toute entrée, s'il s'arrêtera."],
resultats:[["Machine universelle","Une machine U prend en entrée la description d'une machine M et une donnée x, et simule M sur x."],["Indécidabilité de l'arrêt","Il n'existe pas de machine qui décide l'arrêt de toutes les machines (preuve par diagonalisation)."],["Rice","Toute propriété non triviale du comportement des programmes est indécidable."]],
exo:{q:"Esquisse pourquoi le problème de l'arrêt est indécidable.",a:"Si H(P, x) décidait l'arrêt, on construirait D(P) : « si H(P, P) dit que P s'arrête sur lui-même, boucle ; sinon, arrête-toi ». Alors D(D) s'arrête si et seulement s'il ne s'arrête pas : contradiction."},
test:"Explique pourquoi un antivirus parfait, qui détecterait tout comportement malveillant, est impossible.",
info:"Tout langage de programmation usuel est « Turing-complet » ; le théorème de Rice limite l'analyse automatique de programmes.",
essai:"Choisis un nombre : la machine lui ajoute 1 en binaire. Avance pas à pas : la tête (jaune) va au bout du nombre, puis propage la retenue vers la gauche.",
demo(b,M){
  let tape,head,state,steps,last;
  const R=[['D','0','0','→','D'],['D','1','1','→','D'],['D','_','_','←','R'],['R','1','0','←','R'],['R','0','1','·','Fin'],['R','_','1','·','Fin']];
  const X=M.slider(b,{label:'Nombre sur le ruban',min:0,max:63,val:11},()=>{init();up()});
  const g=M.html(b,'cg');g.style.gridTemplateColumns='repeat(12,minmax(0,1fr))';
  const w=M.row(b);M.btn(w,'Étape',()=>{step();up()});M.btn(w,'Exécuter jusqu\'à l\'arrêt',()=>{for(let i=0;i<60&&state!=='Fin';i++)step();up()});M.btn(w,'Recommencer',()=>{init();up()});
  const[k1,k2]=M.kf(b,['État','Pas']);const tb=M.html(b);const o=M.out(b);o.style.fontSize='18px';
  function init(){const bin=X.v.toString(2);tape=new Array(12).fill('_');const st=12-bin.length-2;[...bin].forEach((c,i)=>tape[st+i]=c);head=st;state='D';steps=0;last=-1}
  function step(){if(state==='Fin')return;const s=tape[head],i=R.findIndex(r=>r[0]===state&&r[1]===s);if(i<0){state='Fin';return}const r=R[i];tape[head]=r[2];head+=r[3]==='→'?1:r[3]==='←'?-1:0;state=r[4];steps++;last=i}
  function up(){g.innerHTML=tape.map((c,i)=>`<span class="${i===head?'y':''}" style="font-size:20px;min-height:48px">${c==='_'?'':c}</span>`).join('');k1.textContent=state==='D'?'D (aller à droite)':state==='R'?'R (retenue)':'Fin';k2.textContent=steps;tb.innerHTML=`<table class="mt"><tr><th>État</th><th>Lu</th><th>Écrit</th><th>Bouge</th><th>Nouvel état</th></tr>${R.map((r,i)=>`<tr>${r.map(x=>`<td class="${i===last?'y':''}">${x==='_'?'vide':x}</td>`).join('')}</tr>`).join('')}</table>`;const val=parseInt(tape.join('').replace(/_/g,''),2)||0;o.textContent=state==='Fin'?`La machine s'arrête : ${X.v.toString(2)} + 1 = ${(X.v+1).toString(2)} (${X.v} + 1 = ${val}).`:'La machine calcule…'}
  init();up();
}});

addFiche({id:'it-pnp',
phrase:"P, ce sont les problèmes qu'on sait résoudre vite ; NP, ceux dont on sait vérifier vite une solution. Personne ne sait si ce sont les mêmes.",
idee:"Cook (1971) et Levin (1973) montrent que certains problèmes de NP, comme SAT (satisfaire une formule logique), sont « NP-complets » : si l'un d'eux se résout en temps polynomial, tous les problèmes de NP aussi. Karp (1972) en ajoute 21, dont le voyageur de commerce et le sac à dos. La question P = NP est l'un des sept problèmes du millénaire, doté d'un million de dollars.",
essentiel:["P : résoluble en temps polynomial. NP : une solution proposée se vérifie en temps polynomial.","NP-complet : aussi difficile que tout NP. Somme de sous-ensembles, SAT, coloriage en 3 couleurs…","En pratique : face à un problème NP-complet, on vise des heuristiques, des approximations ou des cas particuliers."],
resultats:[["Cook-Levin","SAT est NP-complet."],["Réductions","Si A se ramène polynomialement à B et que B est dans P, alors A est dans P."],["Problème ouvert","P = NP ? La plupart des chercheurs pensent que non, mais aucune preuve n'existe."]],
exo:{q:"Pour 40 nombres, combien de sous-ensembles un algorithme naïf doit-il essayer, au pire, pour trouver une somme donnée ?",a:"2⁴⁰ ≈ 1,1 × 10¹², soit environ 18 minutes à un milliard d'essais par seconde ; pour 80 nombres, environ 38 millions d'années."},
test:"Explique la différence entre trouver une solution et vérifier une solution, avec un sudoku.",
info:"La cryptographie suppose que certains problèmes sont difficiles ; les solveurs SAT résolvent pourtant d'énormes instances industrielles.",
essai:"Clique sur des nombres pour atteindre la cible : vérifier ta somme est instantané. Puis lance la recherche par force brute et regarde combien de sous-ensembles elle essaie.",
demo(b,M){
  let seed=6,nums=[],tgt=0,sel=new Set(),bf=null;
  const N=M.slider(b,{label:'Nombre de nombres',min:6,max:22,val:10},()=>{mk();up()});
  const box=M.html(b);box.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:10px 0';
  const w=M.row(b);M.btn(w,'Chercher par force brute',()=>{brute();up()});M.btn(w,'Nouveau problème',()=>{seed++;mk();up()});
  const[k1,k2,k3]=M.kf(b,['Ta somme','Cible','Sous-ensembles possibles (2ⁿ)']);const o=M.out(b);
  function mk(){const r=M.rng(seed*13+N.v);nums=Array.from({length:N.v},()=>3+Math.floor(r()*97));tgt=nums.filter(()=>r()<0.4).reduce((a,c)=>a+c,0)||nums[0];sel=new Set();bf=null;box.innerHTML='';nums.forEach((v,i)=>{const bt=M.btn(box,String(v),()=>{sel.has(i)?sel.delete(i):sel.add(i);up()});bt.dataset.i=i})}
  function brute(){const n=nums.length,t0=performance.now();let tried=0,found=-1;for(let m=0;m<(1<<n);m++){tried++;let s=0;for(let i=0;i<n;i++)if(m>>i&1)s+=nums[i];if(s===tgt){found=m;break}}bf={tried,found,ms:performance.now()-t0};if(found>=0){sel=new Set();for(let i=0;i<n;i++)if(found>>i&1)sel.add(i)}}
  function up(){const s=[...sel].reduce((a,i)=>a+nums[i],0);box.querySelectorAll('button').forEach(x=>DS.toggle(x,sel.has(+x.dataset.i)));k1.textContent=s;k2.textContent=tgt;k3.textContent=M.F(2**nums.length,0);o.textContent=bf?(bf.found>=0?`Force brute : solution trouvée après ${M.F(bf.tried,0)} essais (${M.F(bf.ms,1)} ms).`:`Force brute : aucune solution après ${M.F(bf.tried,0)} essais.`):s===tgt?`Bravo : vérifier ta solution a demandé ${sel.size} additions.`:'Clique sur des nombres pour atteindre la cible.'}
  mk();up();
}});

addFiche({id:'it-shannon',
phrase:"L'entropie mesure la quantité d'information d'un message, en bits. Elle fixe la limite de la compression : on ne peut pas faire plus court en moyenne.",
idee:"Shannon (1948) se demande combien de bits il faut, au minimum, pour transmettre un message. Sa réponse : l'entropie H = −Σ p log₂ p, où p est la fréquence de chaque symbole. Un texte prévisible contient peu d'information et se compresse bien ; un texte aléatoire, non. Huffman (1952), étudiant, trouve le code optimal : des codes courts pour les symboles fréquents, longs pour les rares.",
essentiel:["Entropie H = −Σ pᵢ log₂ pᵢ bits par symbole ; maximale quand tous les symboles sont équiprobables.","Théorème du codage de source : on ne peut pas compresser sans perte en dessous de H bits par symbole en moyenne.","Huffman : on fusionne sans cesse les deux symboles les plus rares ; on obtient un code préfixe optimal."],
resultats:[["Codage de source","La longueur moyenne d'un code sans perte vérifie H ≤ L < H + 1 pour le code de Huffman."],["Capacité d'un canal","Sur un canal bruité, on transmet sans erreur à tout débit inférieur à la capacité C, et pas au-delà."],["Entropie maximale","Avec k symboles, H ≤ log₂ k, avec égalité si et seulement s'ils sont équiprobables."]],
exo:{q:"Quelle est l'entropie d'un lancer de pièce équilibrée ? D'un dé équilibré ?",a:"Pièce : −2 × ½ log₂ ½ = 1 bit. Dé : log₂ 6 ≈ 2,585 bits."},
test:"Explique pourquoi on ne peut pas compresser un fichier déjà compressé.",
info:"ZIP, PNG, MP3 ; la perte d'entropie croisée utilisée pour entraîner les modèles de langage vient de la même formule.",
essai:"Tape un texte : on calcule son entropie et le code de Huffman de chaque caractère. Compare au codage fixe sur 8 bits.",
demo(b,M){
  const i=M.el('textarea');i.id=M.id();i.rows=3;i.value='abracadabra, un message très prévisible';i.style.cssText='width:100%;font:inherit;font-size:17px;padding:8px 10px;border:2px solid var(--ink);background:var(--bg);color:var(--ink)';const lab=M.el('label','sl','<span>Ton texte</span>');lab.htmlFor=i.id;b.append(lab,i);i.addEventListener('input',up);
  const[k1,k2,k3]=M.kf(b,['Entropie','Huffman','Taille comparée à 8 bits par caractère']);const tb=M.html(b);
  function huff(f){const ent=Object.entries(f);if(ent.length===1)return{[ent[0][0]]:'0'};let q=ent.map(([c,n])=>({n,c}));while(q.length>1){q.sort((a,b2)=>a.n-b2.n);const a=q.shift(),c=q.shift();q.push({n:a.n+c.n,l:a,r:c})}const code={},walk=(t,p)=>{if(t.c!==undefined){code[t.c]=p;return}walk(t.l,p+'0');walk(t.r,p+'1')};walk(q[0],'');return code}
  function up(){const s=[...i.value];if(!s.length){k1.textContent=k2.textContent=k3.textContent='—';tb.innerHTML='';return}const f={};s.forEach(c=>f[c]=(f[c]||0)+1);const n=s.length,H=-Object.values(f).reduce((a,c)=>a+c/n*Math.log2(c/n),0),code=huff(f),L=s.reduce((a,c)=>a+code[c].length,0);k1.textContent=M.F(H,3)+' bits/caractère';k2.textContent=M.F(L/n,3)+' bits/caractère';k3.textContent=M.F(L/(8*n)*100,1)+' %';const rows=Object.entries(f).sort((a,c)=>c[1]-a[1]).slice(0,10);tb.innerHTML=`<table class="mt"><tr><th>Caractère</th><th>Fréquence</th><th>Code de Huffman</th></tr>${rows.map(([c,m])=>`<tr><td>${c===' '?'espace':c.replace(/[<&]/g,x=>x==='<'?'&lt;':'&amp;')}</td><td>${M.F(m/n*100,1)} %</td><td class="mono">${code[c]}</td></tr>`).join('')}</table>`}
  up();
}});

addFiche({id:'it-codes',
phrase:"Un code correcteur ajoute des bits de contrôle bien choisis à un message. Si un bit est abîmé en route, le récepteur le repère et le répare tout seul.",
idee:"Hamming (1950), lassé que ses calculs du week-end échouent à cause d'erreurs de lecture des cartes perforées, invente un code qui corrige lui-même les erreurs. Son code (7, 4) ajoute 3 bits de parité à 4 bits de données ; chaque bit de parité surveille un groupe de positions, et les contrôles qui échouent donnent, écrits en binaire, la position de l'erreur. Reed et Solomon (1960) généralisent l'idée ; leurs codes protègent CD, QR codes et sondes spatiales.",
essentiel:["On ajoute de la redondance : 3 bits de parité pour 4 bits de données dans le code de Hamming (7, 4).","Le syndrome (les contrôles qui échouent) donne directement la position du bit faux.","Distance minimale d : on détecte d − 1 erreurs et on en corrige ⌊(d − 1)/2⌋. Hamming (7, 4) : d = 3, une erreur corrigée."],
resultats:[["Correction","Un code de distance minimale d corrige jusqu'à ⌊(d − 1)/2⌋ erreurs."],["Borne de Hamming","Le code (7, 4) est parfait : les boules de rayon 1 autour des mots de code remplissent exactement l'espace (16 × 8 = 2⁷)."],["Shannon","Sur un canal bruité, il existe des codes de taux proche de la capacité avec une probabilité d'erreur aussi faible qu'on veut."]],
exo:{q:"Le code (7, 4) peut-il corriger deux erreurs ?",a:"Non : sa distance minimale est 3. Avec deux erreurs, le mot reçu est plus proche d'un autre mot de code, et le décodeur « corrige » vers le mauvais."},
test:"Explique pourquoi les positions 1, 2 et 4 sont réservées aux bits de parité.",
info:"Mémoire ECC des serveurs, QR codes (Reed-Solomon), stockage RAID, communications spatiales.",
essai:"Choisis 4 bits de données, puis clique sur un bit reçu pour simuler une erreur de transmission : le syndrome localise l'erreur et le décodeur la corrige. Essaie avec deux erreurs.",
demo(b,M){
  let d=[1,0,1,1],err=new Set();
  M.note(b,'Données (4 bits) :','cap');const w=M.row(b);const DB=d.map((_,i)=>M.btn(w,'',()=>{d[i]^=1;up()}));
  const g=M.html(b,'cg');g.style.gridTemplateColumns='minmax(80px,auto) repeat(7,minmax(0,1fr))';
  const[k1,k2,k3]=M.kf(b,['Syndrome','Position de l\'erreur','Message décodé']);const o=M.out(b);
  const enc=()=>{const[d1,d2,d3,d4]=d;return[d1^d2^d4,d1^d3^d4,d1,d2^d3^d4,d2,d3,d4]};
  function up(){DB.forEach((x,i)=>{x.textContent='d'+(i+1)+' = '+d[i];DS.toggle(x,d[i])});const c=enc(),r=c.map((x,i)=>x^(err.has(i)?1:0)),s1=r[0]^r[2]^r[4]^r[6],s2=r[1]^r[2]^r[5]^r[6],s3=r[3]^r[4]^r[5]^r[6],syn=s1+2*s2+4*s3,cr=r.slice();if(syn)cr[syn-1]^=1;const dec=[cr[2],cr[4],cr[5],cr[6]],ok=dec.every((x,i)=>x===d[i]);
    const lab=['p1','p2','d1','p3','d2','d3','d4'];g.innerHTML='<span style="border:none"></span>'+lab.map((l,i)=>`<span style="border:none;color:var(--mut);font-size:13px;min-height:22px">${i+1} · ${l}</span>`).join('')+'<span style="border:none;justify-content:start">Envoyé</span>'+c.map(x=>`<span>${x}</span>`).join('')+'<span style="border:none;justify-content:start">Reçu</span>'+r.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${err.has(i)}" style="font:inherit;font-weight:700;min-height:44px;cursor:pointer;border:1.5px solid var(--ink);background:${err.has(i)?'var(--R)':'var(--bg)'};color:${err.has(i)?'#fff':'var(--ink)'}">${x}</button>`).join('')+'<span style="border:none;justify-content:start">Corrigé</span>'+cr.map((x,i)=>`<span class="${syn===i+1?'y':''}">${x}</span>`).join('');
    k1.textContent=`${s3}${s2}${s1} (binaire)`;k2.textContent=syn?syn:'aucune';k3.textContent=dec.join('')+(ok?' ✓':' ✗');o.textContent=err.size===0?'Clique sur un bit reçu pour simuler une erreur.':err.size===1?'Une erreur : localisée et corrigée.':ok?'Plusieurs erreurs, mais le message est retombé juste par chance.':`${err.size} erreurs : le décodeur se trompe. Ce code ne corrige qu'une erreur.`}
  g.addEventListener('click',e=>{const t=e.target.closest('button[data-i]');if(!t)return;const i=+t.dataset.i;err.has(i)?err.delete(i):err.add(i);up()});
  up();
}});

addFiche({id:'it-lambda',
phrase:"Le λ-calcul ne contient que des fonctions : on les écrit, on les applique, et c'est tout. Pourtant, il peut calculer tout ce qu'un ordinateur calcule.",
idee:"Church (1932-1936) cherche un fondement des mathématiques à base de fonctions. Son λ-calcul a trois ingrédients : des variables, des fonctions λx.M et l'application M N. Le calcul consiste à remplacer le paramètre par l'argument (la β-réduction). Même les nombres sont des fonctions : n est « appliquer f n fois ». Church et Turing montrent que ce modèle calcule exactement les mêmes choses que les machines de Turing.",
essentiel:["Trois constructions : variable x, fonction λx.M, application M N.","β-réduction : (λx.M) N se réduit en M où x est remplacé par N.","Entiers de Church : n = λf.λx. f(f(…f(x))) avec n fois f ; l'addition et la multiplication s'écrivent en une ligne."],
resultats:[["Church-Rosser","Si un terme se réduit de deux façons, les deux résultats peuvent se réduire vers un même terme : le résultat final est unique."],["Équivalence","Les fonctions définissables en λ-calcul sont exactement celles calculables par machine de Turing."],["Combinateur Y","Y = λf.(λx.f(x x))(λx.f(x x)) vérifie Y g = g (Y g) : il permet la récursion."]],
exo:{q:"Réduis PLUS 1 1, avec PLUS = λm.λn.λf.λx. m f (n f x).",a:"PLUS 1 1 → λf.λx. 1 f (1 f x) → λf.λx. 1 f (f x) → λf.λx. f (f x) = 2."},
test:"Explique pourquoi « appliquer f n fois » suffit à représenter le nombre n.",
info:"Les fonctions anonymes (lambdas) de JavaScript, Python ou Java viennent de là ; Haskell et OCaml en sont des descendants directs.",
essai:"Choisis une opération et deux entiers de Church : le résultat est calculé avec de vraies fonctions JavaScript, puis reconverti en nombre en comptant les f.",
demo(b,M){
  let op='plus';
  const ch=n=>f=>x=>{for(let i=0;i<n;i++)x=f(x);return x},toInt=c=>c(x=>x+1)(0),OP={succ:['SUCC',n=>f=>x=>f(n(f)(x)),'λn.λf.λx. f (n f x)'],plus:['PLUS',m=>n=>f=>x=>m(f)(n(f)(x)),'λm.λn.λf.λx. m f (n f x)'],mult:['MULT',m=>n=>f=>m(n(f)),'λm.λn.λf. m (n f)'],exp:['EXP',m=>n=>n(m),'λm.λn. n m']};
  M.seg(b,[['succ','Successeur'],['plus','Addition'],['mult','Multiplication'],['exp','Puissance']],op,v=>{op=v;up()});
  const A=M.slider(b,{label:'Premier entier m',min:0,max:5,val:2},up),B=M.slider(b,{label:'Second entier n',min:0,max:5,val:3},up);
  const L=M.note(b,'','mono');const o=M.out(b);const J=M.note(b,'','mono');
  const term=n=>n>10?`λf.λx. f (f (… x)) avec ${n} fois f`:'λf.λx. '+(n?'f ('.repeat(n-1)+'f x'+')'.repeat(n-1):'x');
  function up(){const m=A.v,n=B.v,[nm,f,def]=OP[op];const res=op==='succ'?f(ch(m)):f(ch(m))(ch(n)),v=toInt(res);B.el.disabled=op==='succ';L.innerHTML=`${nm} = ${def}<br>${m} = ${term(m)}`+(op==='succ'?'':`<br>${n} = ${term(n)}`);o.textContent=`${nm} ${m}${op==='succ'?'':' '+n} → ${v}`;J.textContent=`En JavaScript : const deux = f => x => f(f(x)) ; résultat ici : ${term(v)}`}
  up();
}});

addFiche({id:'it-types',
phrase:"Un type dit quelle sorte de valeur une expression produit. La correspondance de Curry-Howard va plus loin : un type est une proposition, et un programme de ce type en est une preuve.",
idee:"Russell (1908) invente les types pour éviter les paradoxes ; Church (1940) les ajoute au λ-calcul. Curry (1934) puis Howard (1969) remarquent que les règles de typage sont exactement celles de la logique : A → B est à la fois le type des fonctions et l'implication, une paire est un « et », une alternative un « ou ». Martin-Löf (1971) puis les assistants de preuve (Coq, devenu Rocq, et Lean) en font un outil : vérifier une preuve, c'est vérifier qu'un programme est bien typé.",
essentiel:["Un programme bien typé ne peut pas faire certaines erreurs (additionner un nombre et une fonction).","Curry-Howard : proposition = type, preuve = programme, A → B = fonction, A ∧ B = paire, A ∨ B = choix étiqueté.","Logique intuitionniste : prouver, c'est construire. ¬¬A → A est vrai en logique classique mais n'a pas de programme pur."],
resultats:[["Curry-Howard","Les preuves en déduction naturelle intuitionniste correspondent exactement aux termes du λ-calcul typé."],["Normalisation","Dans le λ-calcul simplement typé, tout programme termine (Tait, 1967)."],["Preuves vérifiées","Le théorème des quatre couleurs (Gonthier, 2005) et la conjecture de Kepler (Hales, 2014) ont été vérifiés par assistant de preuve."]],
exo:{q:"Quel programme prouve (A → B) → (B → C) → (A → C) ?",a:"La composition : f ⇒ g ⇒ x ⇒ g(f(x)). Elle prend une preuve de A → B et une de B → C, et fabrique une preuve de A → C."},
test:"Explique pourquoi il n'existe aucun programme de type A → B pour A et B quelconques.",
info:"TypeScript, Rust et Haskell exploitent les types pour attraper des erreurs à la compilation ; Lean sert à vérifier des mathématiques.",
essai:"Choisis une proposition : on vérifie si elle est vraie dans tous les cas (table de vérité), puis on montre le programme qui la prouve, s'il existe.",
demo(b,M){
  const PR=[['A → A',v=>!v.A||v.A,'(x: A) => x','L\'identité : rendre ce qu\'on reçoit.'],['A ∧ B → B ∧ A',v=>!(v.A&&v.B)||(v.B&&v.A),'([a, b]: [A, B]) => [b, a]','Échanger les deux éléments d\'une paire.'],['(A → B) → (B → C) → (A → C)',v=>!(!v.A||v.B)||(!(!v.B||v.C)||(!v.A||v.C)),'(f: (a: A) => B) => (g: (b: B) => C) => (x: A) => g(f(x))','La composition de fonctions.'],['A → (B → A)',v=>!v.A||(!v.B||v.A),'(a: A) => (b: B) => a','Ignorer le second argument (combinateur K).'],['A ∨ B → B ∨ A',v=>!(v.A||v.B)||(v.B||v.A),'(e: Ou<A, B>) => e.gauche ? { droite: e.valeur } : { gauche: e.valeur }','Changer l\'étiquette du choix.'],['A → B',v=>!v.A||v.B,null,'Pas une tautologie : avec A vrai et B faux, elle est fausse. Aucun programme.'],['A → ¬¬A',v=>!v.A||v.A,'(a: A) => (k: (a: A) => never) => k(a)','¬A, c\'est A → ⊥ : on applique la réfutation à la preuve.'],['¬¬A → A',v=>v.A||!v.A,null,'Vraie en logique classique, mais aucun programme pur ne fabrique un A à partir d\'une réfutation de ¬A (il faut des opérateurs de contrôle comme call/cc).']];
  let k=0;
  M.seg(b,PR.map((p,i)=>[i,p[0]]),0,v=>{k=v;up()});
  const tb=M.html(b);const[k1,k2]=M.kf(b,['Vraie dans tous les cas','Programme qui la prouve']);const L=M.note(b,'','mono');const o=M.out(b);o.style.fontSize='18px';
  function up(){const[p,f,prog,com]=PR[k],vars=['A','B','C'].filter(x=>p.includes(x)),rows=[];for(let m=0;m<(1<<vars.length);m++){const v={};vars.forEach((x,i)=>v[x]=!!(m>>(vars.length-1-i)&1));rows.push([v,!!f(v)])}tb.innerHTML=`<table class="mt"><tr>${vars.map(x=>`<th>${x}</th>`).join('')}<th>${p}</th></tr>${rows.map(([v,r])=>`<tr>${vars.map(x=>`<td>${v[x]?'V':'F'}</td>`).join('')}<td class="${r?'b':'r'}">${r?'V':'F'}</td></tr>`).join('')}</table>`;k1.textContent=rows.every(r=>r[1])?'oui':'non';k2.textContent=prog?'oui':'non';L.textContent=prog?'Programme (TypeScript) : '+prog:'Aucun programme.';o.textContent=com}
  up();
}});
