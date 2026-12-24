/* Le son du monde : tout est fabriqué ici, à la volée, sans un seul fichier audio.
   AIR (monde-moi.js) joue la musique ; SON s'occupe du reste : mer, vent, oiseaux, grillons, feu, pas, voix. */
window.SON=(()=>{
let ac=null,bus,rev,N={},but={},tm=0,ois=0,gri=0,cra=0;const{max,min,random:R,pow}=Math;
const on=()=>{try{return localStorage.getItem('carte-son')!=='0'}catch(e){return true}};
function bruit(brun){const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=R()*2-1;if(brun){l=(l+.02*w)/1.02;d[i]=l*3.4}else d[i]=w}const k=ac.sampleRate*.1;for(let i=0;i<k;i++){const a=i/k;d[i]=d[i]*a+d[n-Math.floor(k)+i]*(1-a)}return b}
let blanc,brun;
function init(){
  if(ac)return true;const x=window.AIR&&window.AIR.ctx();if(!x)return false;ac=x.ac;bus=ac.createGain();bus.gain.value=on()?1:0;bus.connect(ac.destination);rev=ac.createGain();rev.gain.value=.35;rev.connect(x.rev2);
  blanc=bruit(false);brun=bruit(true);
  const nappe=(buf,type,fq,q,lfoF,lfoA)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),v=ac.createGain(),o=ac.createOscillator(),a=ac.createGain();s.buffer=buf;s.loop=true;f.type=type;f.frequency.value=fq;f.Q.value=q;v.gain.value=.6;o.frequency.value=lfoF;a.gain.value=lfoA;o.connect(a).connect(v.gain);g.gain.value=0;s.connect(f).connect(v).connect(g).connect(bus);s.start();o.start();return g};
  N={mer:nappe(brun,'lowpass',620,.2,.11,.36),vent:nappe(blanc,'bandpass',420,.7,.07,.34),feu:nappe(brun,'lowpass',240,.4,1.3,.2)};
  return true}
const pret=()=>on()&&init()&&ac.state==='running';
/* règle le fond sonore : {mer,vent,feu,oiseaux,grillons} entre 0 et 1 ; ce qu'on ne cite pas s'éteint */
const VOL={mer:.34,vent:.05,feu:.2};
function lieu(o){but=o||{};if(!ac&&!Object.keys(but).length)return;if(!init())return;for(const k in N){N[k].gain.setTargetAtTime((but[k]||0)*VOL[k],ac.currentTime,.9)}if(!tm)tm=setInterval(vit,220)}
function vit(){if(!pret()||document.hidden)return;const t=ac.currentTime+.02;
  if(but.oiseaux&&(ois-=.22)<=0){ois=1.6+R()*5/but.oiseaux;const p=R()*1.6-.8,b=2100+R()*1500,n=2+Math.floor(R()*4);for(let i=0;i<n;i++)siffle(b*(1+R()*.25),b*(.8+R()*.5),t+i*(.09+R()*.05),.06+R()*.05,.022*but.oiseaux,p)}
  if(but.grillons&&(gri-=.22)<=0){gri=.7+R()*1.5;const p=R()*1.6-.8,b=4100+R()*500;for(let i=0;i<3;i++)siffle(b,b*1.01,t+i*.055,.034,.011*but.grillons,p)}
  if(but.feu&&(cra-=.22)<=0){cra=.2+R()*1.3;eclat(1800+R()*2600,t,.018,.05*but.feu,3)}}
function siffle(a,b,t,d,v,p=0){const o=ac.createOscillator(),g=ac.createGain(),s=ac.createStereoPanner?ac.createStereoPanner():null;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.25);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);if(s){s.pan.value=p;g.connect(s);s.connect(bus);s.connect(rev)}else{g.connect(bus);g.connect(rev)}o.start(t);o.stop(t+d+.02)}
function eclat(fq,t,d,v,q=1,type='bandpass',buf=blanc){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type=type;f.frequency.value=fq;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0003,t+d);s.connect(f).connect(g).connect(bus);s.start(t,R()*3,d+.05)}
function coup(a,b,d,v,type='sine'){const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d+.02)}
const secoue=ms=>{try{navigator.vibrate&&on()&&navigator.vibrate(ms)}catch(e){}};
/* un clic ou une touche suffit au navigateur pour autoriser le son */
['pointerdown','keydown'].forEach(n=>addEventListener(n,()=>{if(on()&&ac&&ac.state==='suspended')ac.resume()},true));
return{on,lieu,
  regle(v){try{localStorage.setItem('carte-son',v?'1':'0')}catch(e){}if(v){init();if(ac){ac.resume();bus.gain.setTargetAtTime(1,ac.currentTime,.2);lieu(but)}}else if(ac)bus.gain.setTargetAtTime(0,ac.currentTime,.08);window.AIR.joue(v)},
  reveille(){if(on()&&init())ac.resume()},
  arrete(){but={};if(tm){clearInterval(tm);tm=0}if(ac)for(const k in N)N[k].gain.setTargetAtTime(0,ac.currentTime,.2)},
  pas(sol,v=1){if(!pret())return;const t=ac.currentTime;if(sol==='bois'){coup(150+R()*40,70,.09,.16*v);eclat(900,t,.05,.07*v,1.5)}else if(sol==='sable')eclat(2300+R()*500,t,.12,.045*v,.6);else{eclat(700+R()*250,t,.07,.07*v,.9);eclat(3600,t+.012,.05,.016*v,.8)}},
  saut(){if(pret())coup(230,520,.2,.06,'triangle')},
  chute(){if(!pret())return;coup(120,45,.16,.2);eclat(500,ac.currentTime,.12,.09,.7);secoue(10)},
  trame(){if(!pret())return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=blanc;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(380,t);f.frequency.exponentialRampToValueAtTime(3200,t+.34);f.frequency.exponentialRampToValueAtTime(500,t+.75);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075,t+.24);g.gain.linearRampToValueAtTime(0,t+.75);s.connect(f).connect(g).connect(bus);s.start(t,R()*2,.8)},
  boum(){if(!pret())return;coup(170,38,.5,.3);eclat(1500,ac.currentTime,.28,.12,.5);secoue([14,40,22])},
  /* une voix par personnage, faite de syllabes brèves : on entend qui parle sans comprendre un mot */
  voix(car,h,s=.05){if(!pret()||!/[a-zà-ÿ0-9]/i.test(car))return;const t=ac.currentTime,c=car.toLowerCase().charCodeAt(0),b=h*pow(2,((c*7)%9-4)/14),d=.075;const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(b,t);o.frequency.linearRampToValueAtTime(b*(.94+(c%5)*.035),t+d);f.type='bandpass';f.Q.value=2.4;f.frequency.value=/[aàâoô]/.test(car)?850:/[eéèêiy]/.test(car)?1900:1200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(s*3,t+.012);g.gain.linearRampToValueAtTime(0,t+d);o.connect(f).connect(g).connect(bus);g.connect(rev);o.start(t);o.stop(t+d+.01)}}
})();
