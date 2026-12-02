/* ---------- zvuky: hudobné nástroje, príroda a hudobné ukážky ---------- */
// Zdroj sa vkladá do public/studio.js medzi značky zvukov (scripts/vloz_sim.mjs).
// Nástroje sú krátke nahrávky tónov zo sady MusyngKite (Gleitz, midi-js-soundfonts, CC BY-SA 3.0) v public/zvuky,
// iné výšky sa dopočítajú zrýchlením alebo spomalením nahrávky. Bicie, prírodu a signály skladá prehliadač (Web Audio).
// Téma pridá zvuky poľom snd: { 'Popiska': 'id zvuku' }. Ťuknutím na popisku, uzol alebo obrázok sa zvuk prehrá.
const SND={on:true,ctx:null,out:null,buf:{},live:new Set(),seq:0};
try{SND.on=localStorage.getItem('klbko-zvuk')!=='0'}catch(e){}
const midiOf=n=>{if(typeof n==='number')return n;const m=/^([A-G])(b|#)?(-?\d)$/.exec(n);return 12*(+m[3]+1)+'C D EF G A B'.indexOf(m[1])+(m[2]==='b'?-1:m[2]==='#'?1:0)};
const hzOf=m=>440*2**((midiOf(m)-69)/12);
// nástroj: súbor sady a tóny, ktoré sú nahraté (ostatné sa dopočítajú z najbližšieho)
const INST={
 klavir:['acoustic_grand_piano','C3 C4 C5'],husle:['violin','A4 E5'],violoncelo:['cello','C3 G3'],kontrabas:['contrabass','E2 A2'],
 flauta:['flute','C5 G5'],zobcova:['recorder','C5 G5'],hoboj:['oboe','A4 E5'],klarinet:['clarinet','D4 A4'],fagot:['bassoon','C3 G3'],
 lesnyroh:['french_horn','C4 G4'],trubka:['trumpet','G4 C5'],pozauna:['trombone','C3 G3'],tuba:['tuba','C2 G2'],tympany:['timpani','F2 C3'],
 harfa:['orchestral_harp','C4 C5'],gitara:['acoustic_guitar_nylon','G3 C4'],xylofon:['xylophone','C5 G5'],zvonkohra:['glockenspiel','C6'],
 metalofon:['vibraphone','C5'],zvoncek:['tinkle_bell','C5'],zvony:['tubular_bells','C5'],gajdy:['bagpipe','D4 A4'],cimbal:['dulcimer','C4 C5'],
 heligonka:['accordion','C4 G4'],piscala:['whistle','C5 G5'],fujara:['shakuhachi','A3 E4'],drievka:['woodblock','C5'],vtak:['bird_tweet','C5 G5'],
 telefon:['telephone_ring','C5'],more:['seashore','C4'],tom:['melodic_tom','C3'],marimba:['marimba','C4']};
function sndCtx(){if(!SND.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;SND.ctx=new C();const comp=SND.ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;SND.out=SND.ctx.createGain();SND.out.gain.value=.9;SND.out.connect(comp).connect(SND.ctx.destination);sndBuf('woodblock-C5')}
 if(SND.ctx.state==='suspended')SND.ctx.resume();return SND.ctx}
function sndBuf(file){if(!SND.buf[file])SND.buf[file]=fetch('/zvuky/'+file+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>SND.ctx.decodeAudioData(a,ok,no))).catch(()=>{delete SND.buf[file];return null});return SND.buf[file]}
function sndKeep(n){SND.live.add(n);n.onended=()=>SND.live.delete(n);return n}
function sndStop(){SND.seq++;for(const n of SND.live){try{n.stop()}catch(e){}}SND.live.clear()}
// jeden tón nástroja v čase t (sekundy podľa hodín zvuku), dur = dĺžka, vol = hlasitosť 0–1
function rootOf(name,m){return INST[name][1].split(' ').reduce((a,b)=>Math.abs(midiOf(b)-m)<Math.abs(midiOf(a)-m)?b:a)}
async function sndNoteAt(name,note,t,dur=.6,vol=.8){const c=sndCtx();if(!c||!INST[name])return;const m=midiOf(note),root=rootOf(name,m),seq=SND.seq;
 const b=await sndBuf(INST[name][0]+'-'+root);if(!b||seq!==SND.seq)return;t=Math.max(t,c.currentTime);
 const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=2**((m-midiOf(root))/12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.setValueAtTime(vol,t+dur);g.gain.exponentialRampToValueAtTime(.001,t+dur+.35);
 s.connect(g).connect(SND.out);s.start(t);s.stop(t+dur+.4);sndKeep(s)}
const sndNote=(name,note,at=0,dur=.6,vol=.8)=>{const c=sndCtx();if(c)sndNoteAt(name,note,c.currentTime+at,dur,vol)};
// melódia: [[tón alebo null (pauza), dĺžka v dobách, hlasitosť?], …]; nahrávky sa najprv načítajú, potom zaznie celá naraz. Vráti dĺžku v s.
function sndMelody(name,notes,bpm=100,vol=.8){const c=sndCtx();if(!c||!INST[name])return 0;const b=60/bpm,total=notes.reduce((a,n)=>a+n[1]*b,0),seq=SND.seq;
 const roots=[...new Set(notes.filter(n=>n[0]!=null).map(n=>rootOf(name,midiOf(n[0]))))];
 Promise.all(roots.map(r=>sndBuf(INST[name][0]+'-'+r))).then(()=>{if(seq!==SND.seq)return;let t=c.currentTime+.04;for(const [n,d,v] of notes){if(n!=null)sndNoteAt(name,n,t,Math.max(.12,d*b*.92),v??vol);t+=d*b}});
 return total+.3}
// šum na syntézu (dážď, vietor, bicie)
function noiseBuf(c,sec=2){const k=c.sampleRate*sec,b=c.createBuffer(1,k,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<k;i++)d[i]=Math.random()*2-1;return b}
function sndNoise(c,t,dur,{type='bandpass',f=1000,q=1,vol=.5,a=.005,r=.1,f2}={}){const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=SND.nb||(SND.nb=noiseBuf(c));s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(0,t+dur);s.connect(fl).connect(g).connect(SND.out);s.start(t);s.stop(t+dur+.05);sndKeep(s);return g}
function sndTone(c,t,dur,{f=440,f2,type='sine',vol=.3,a=.01,r=.08,vib=0}={}){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+dur+.05);sndKeep(l)}
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g).connect(SND.out);o.start(t);o.stop(t+dur+.05);sndKeep(o)}
// bicie zložené z tónov a šumu
const DRUM={
 bubon:(c,t,v=1)=>{sndTone(c,t,.45,{f:120,f2:48,vol:.9*v,a:.003,r:.4});sndNoise(c,t,.06,{type:'lowpass',f:900,vol:.25*v,r:.05})},
 maly:(c,t,v=1)=>{sndTone(c,t,.15,{f:220,f2:160,vol:.35*v,a:.002,r:.12});sndNoise(c,t,.18,{type:'highpass',f:1500,vol:.45*v,r:.16})},
 triangel:(c,t,v=1)=>{[1,2.76,5.4,8.93].forEach((k,i)=>sndTone(c,t,2.2-i*.4,{f:1180*k,vol:.09*v/(i+1),a:.002,r:2-i*.4}))},
 tlesk:(c,t,v=1)=>{[0,.011,.024].forEach(d=>sndNoise(c,t+d,.03,{f:1300,q:1.2,vol:.7*v,a:.001,r:.025}));sndNoise(c,t+.03,.14,{f:1100,q:.9,vol:.25*v,r:.13})},
 tamburina:(c,t,v=1)=>{for(let i=0;i<5;i++)sndNoise(c,t+i*.018,.09,{type:'highpass',f:6500,vol:.32*v,a:.001,r:.08});sndTone(c,t,.08,{f:300,vol:.12*v,r:.07})},
 drievka:(c,t,v=1)=>sndNoteAt('drievka','C5',t,.12,.9*v),
 klik:(c,t,v=1)=>sndTone(c,t,.035,{f:1800,vol:.25*v,a:.001,r:.03}),
 klik1:(c,t,v=1)=>sndTone(c,t,.04,{f:2600,vol:.35*v,a:.001,r:.035})};
// zvuky prírody a okolia (zjednodušené napodobnenie)
const FX={
 dazd:(c,t)=>{sndNoise(c,t,4,{type:'highpass',f:2500,vol:.22,a:.6,r:.8});sndNoise(c,t,4,{type:'lowpass',f:700,vol:.12,a:.8,r:.8});for(let i=0;i<40;i++){const d=Math.random()*3.6;sndTone(c,t+d,.03,{f:1800+Math.random()*2400,f2:900,vol:.05,a:.001,r:.025})}return 4},
 burka:(c,t)=>{FX.dazd(c,t);sndNoise(c,t+.8,3.2,{type:'lowpass',f:140,vol:.9,a:.05,r:2.6,f2:60});sndNoise(c,t+.8,.25,{type:'lowpass',f:2000,vol:.4,a:.002,r:.2});return 4},
 kvapky:(c,t)=>{for(let i=0;i<8;i++){const d=i*.38+Math.random()*.1;sndTone(c,t+d,.09,{f:900+Math.random()*500,f2:2200,vol:.22,a:.002,r:.07})}return 3.2},
 potok:(c,t)=>{sndNoise(c,t,4,{f:900,q:.6,vol:.28,a:.6,r:.8});for(let i=0;i<30;i++)sndTone(c,t+Math.random()*3.6,.05,{f:500+Math.random()*700,f2:1400,vol:.05,a:.004,r:.04});return 4},
 vietor:(c,t)=>{const g=sndNoise(c,t,4,{f:420,q:3,vol:.4,a:1,r:1.2,f2:900});return 4},
 kukucka:(c,t)=>{for(const d of [0,.9]){sndTone(c,t+d,.24,{f:740,f2:700,vol:.32,a:.03,r:.1});sndTone(c,t+d+.3,.4,{f:600,f2:575,vol:.3,a:.03,r:.2})}return 1.8},
 sova:(c,t)=>{sndTone(c,t,.5,{f:390,f2:370,vol:.35,a:.08,r:.25,vib:[5,6]});sndTone(c,t+.85,.18,{f:380,vol:.25,a:.04,r:.1});sndTone(c,t+1.1,.75,{f:385,f2:350,vol:.32,a:.06,r:.4,vib:[5,6]});return 2},
 datel:(c,t)=>{for(let i=0;i<16;i++)DRUM.drievka(c,t+i*.055*(1+i*.02),.7-i*.025);return 1.4},
 vcela:(c,t)=>{const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(215,t);o.frequency.linearRampToValueAtTime(235,t+1.2);o.frequency.linearRampToValueAtTime(210,t+2.4);
  l.frequency.value=22;lg.gain.value=.05;l.connect(lg).connect(g.gain);f.type='bandpass';f.frequency.value=600;f.Q.value=1.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.4);g.gain.setValueAtTime(.16,t+2);g.gain.linearRampToValueAtTime(0,t+2.5);
  o.connect(f).connect(g).connect(SND.out);o.start(t);o.stop(t+2.6);l.start(t);l.stop(t+2.6);sndKeep(o);sndKeep(l);return 2.6},
 cvrcek:(c,t)=>{for(let k=0;k<5;k++)for(let i=0;i<3;i++)sndTone(c,t+k*.42+i*.045,.03,{f:4300,vol:.12,a:.003,r:.02});return 2.2},
 hasici:(c,t)=>{for(let i=0;i<4;i++){sndTone(c,t+i*.9,.45,{f:440,type:'triangle',vol:.22,a:.02,r:.03});sndTone(c,t+i*.9+.45,.45,{f:587,type:'triangle',vol:.22,a:.02,r:.03})}return 3.6},
 sanitka:(c,t)=>{for(let i=0;i<3;i++){sndTone(c,t+i*1.2,.6,{f:650,f2:1300,type:'triangle',vol:.2,a:.03,r:.02});sndTone(c,t+i*1.2+.6,.6,{f:1300,f2:650,type:'triangle',vol:.2,a:.02,r:.04})}return 3.6},
 policia:(c,t)=>{for(let i=0;i<9;i++)sndTone(c,t+i*.36,.36,{f:700,f2:1500,type:'triangle',vol:.18,a:.01,r:.03});return 3.3},
 auto:(c,t)=>{for(const d of [0,.42]){sndTone(c,t+d,.3,{f:415,type:'square',vol:.07,a:.01,r:.03});sndTone(c,t+d,.3,{f:523,type:'square',vol:.07,a:.01,r:.03})}return .8},
 motor:(c,t)=>{const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(45,t);o.frequency.linearRampToValueAtTime(90,t+1.6);o.frequency.linearRampToValueAtTime(70,t+2.4);f.type='lowpass';f.frequency.value=500;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.3);g.gain.setValueAtTime(.35,t+2.1);g.gain.linearRampToValueAtTime(0,t+2.5);o.connect(f).connect(g).connect(SND.out);o.start(t);o.stop(t+2.6);sndKeep(o);return 2.5},
 budik:(c,t)=>{for(let k=0;k<3;k++)for(let i=0;i<4;i++)sndTone(c,t+k*.8+i*.1,.06,{f:2100,type:'square',vol:.06,a:.002,r:.01});return 2.4},
 hodiny:(c,t)=>{for(let i=0;i<4;i++){sndTone(c,t+i,.03,{f:2400,vol:.25,a:.001,r:.02});sndTone(c,t+i+.5,.03,{f:1700,vol:.25,a:.001,r:.02})}return 4},
 zvoncekdvere:(c,t)=>sndMelody('metalofon',[['E5',1],['C5',2]],100),
 kefka:(c,t)=>{for(let i=0;i<8;i++)sndNoise(c,t+i*.22,.18,{type:'highpass',f:3000,f2:5000,vol:.18,a:.03,r:.08});return 1.8},
 voda:(c,t)=>{sndNoise(c,t,3,{f:1400,q:.5,vol:.3,a:.3,r:.5});for(let i=0;i<20;i++)sndTone(c,t+Math.random()*2.6,.04,{f:700+Math.random()*900,f2:1800,vol:.06,a:.003,r:.03});return 3},
 kroky:(c,t)=>{for(let i=0;i<6;i++)sndNoise(c,t+i*.45,.12,{type:'lowpass',f:500,vol:.6,a:.004,r:.1});return 2.7},
 lopta:(c,t)=>{let d=0;for(let i=0,h=.55;i<6;i++,h*=.68){sndTone(c,t+d,.08,{f:150,f2:70,vol:.6*h/.55,a:.002,r:.07});d+=h*.9}return d+.2},
 hojdacka:(c,t)=>{for(let i=0;i<3;i++){sndTone(c,t+i*1.1,.35,{f:900,f2:1100,type:'triangle',vol:.06,a:.05,r:.15});sndTone(c,t+i*1.1+.55,.35,{f:1050,f2:850,type:'triangle',vol:.06,a:.05,r:.15})}return 3.3},
 mlyn:(c,t)=>{for(let i=0;i<8;i++){sndNoise(c,t+i*.4,.3,{type:'lowpass',f:300,vol:.45,a:.05,r:.2});DRUM.drievka(c,t+i*.4+.2,.3)}return 3.3},
 piecka:(c,t)=>{sndNoise(c,t,2.5,{type:'lowpass',f:900,vol:.18,a:.3,r:.5});for(let i=0;i<14;i++)sndNoise(c,t+Math.random()*2.3,.02,{type:'highpass',f:2500,vol:.3,a:.001,r:.015});return 2.6}};
// krátke ukážky nástrojov: melódia v rozsahu nástroja
const MOTIF={vys:[[0,.5],[4,.5],[7,.5],[12,1],[7,.5],[4,.5],[0,1.5]],str:[[0,1],[2,.5],[4,.5],[5,1],[7,2]],bas:[[0,1],[7,1],[5,1],[0,2]]};
const DEMO={klavir:['C4','vys',110],husle:['D5','str',84],violoncelo:['C3','str',76],kontrabas:['E2','bas',72],flauta:['C5','vys',104],zobcova:['C5','str',96],hoboj:['A4','str',88],
 klarinet:['D4','vys',100],fagot:['C3','bas',80],lesnyroh:['C4','str',80],trubka:['C5','vys',112],pozauna:['C3','str',84],tuba:['C2','bas',72],harfa:['C4','vys',120],gitara:['C4','vys',104],
 xylofon:['C5','vys',132],zvonkohra:['C6','vys',120],metalofon:['C5','vys',104],gajdy:['D4','str',96],cimbal:['C5','vys',128],heligonka:['C4','str',100],piscala:['C5','vys',112],fujara:['A3','str',66],marimba:['C4','vys',120]};
// výška tónu: rovnaký tón vysoko a nízko; sila: potichu, nahlas, crescendo; tempo
function sndDemo(id){const c=sndCtx();if(!c)return 0;sndStop();const t=c.currentTime+.06;
 if(id.startsWith('ono:')){say(id.slice(4),true);return 1.6}
 if(DEMO[id]){const [r,m,bpm]=DEMO[id];return sndMelody(id,MOTIF[m].map(([s,d])=>[midiOf(r)+s,d]),bpm)}
 if(DRUM[id]){const pat=id==='triangel'?[0,1.2]:id==='bubon'?[0,.5,1,1.25,1.5]:[0,.25,.5,1,1.25,1.5];pat.forEach(d=>DRUM[id](c,t+d));return 2.4}
 if(FX[id])return FX[id](c,t);
 if(id==='tympany')return sndMelody('tympany',[['C3',1],['G2',1],['C3',.5],['C3',.5],['G2',.5],['G2',.5],['C3',2]],120,.9)
 if(id==='zvony'){sndMelody('zvony',[['G4',1],['E4',1],['C4',2]],70);return 3.4}
 if(id==='vtak'){sndMelody('vtak',[['C5',.5],['G5',.5],['E5',.5],['C6',1]],120,.6);return 1.8}
 if(id==='telefon'||id==='more'){sndMelody(id,[[id==='more'?'C4':'C5',4]],90);return 3}
 if(id==='zvoncek'){sndMelody('zvoncek',[['C5',.5],['C5',.5],['C5',1]],120);return 1.8}
 if(id==='drievka'){[0,.5,1,1.5,1.75,2].forEach(d=>DRUM.drievka(c,t+d));return 2.4}
 // hudobné vlastnosti tónu
 const P='klavir',up=[0,2,4,5,7];
 const H={vysoky:()=>sndMelody('zvonkohra',up.map(s=>[84+s,.5]),110),nizky:()=>sndMelody('kontrabas',up.map(s=>[40+s,.75]),90),
  potichu:()=>sndMelody(P,up.map(s=>[60+s,.5,.12]),100),nahlas:()=>sndMelody(P,up.map(s=>[60+s,.5,1]),100),
  pp:()=>sndMelody(P,MOTIF.vys.map(([s,d])=>[60+s,d,.08]),100),ff:()=>sndMelody(P,MOTIF.vys.map(([s,d])=>[60+s,d,1]),100),
  cresc:()=>sndMelody(P,Array.from({length:12},(_,i)=>[60+[0,4,7,12][i%4],.5,.06+i*.08]),110),decresc:()=>sndMelody(P,Array.from({length:12},(_,i)=>[60+[12,7,4,0][i%4],.5,.94-i*.08]),110),
  pomaly:()=>sndMelody(P,up.map(s=>[60+s,1]),50),rychlo:()=>sndMelody(P,[...up,...up.slice(0,-1).reverse()].map(s=>[60+s,.5]),180),
  kratky:()=>{[0,.5,1,1.5].forEach(d=>DRUM.drievka(c,t+d));return 2},dlhy:()=>{DRUM.triangel(c,t);return 2.4},
  metronom:()=>{for(let i=0;i<8;i++)(i%4?DRUM.klik:DRUM.klik1)(c,t+i*60/96);return 8*60/96},
  cela:()=>rytm([[60,4]]),polova:()=>rytm([[60,2],[60,2]]),stvrtova:()=>rytm([[60,1],[60,1],[60,1],[60,1]]),osminova:()=>rytm(Array(8).fill([60,.5])),
  pomlcka:()=>rytm([[60,1],[null,1],[60,1],[null,1]]),takt:()=>{for(let i=0;i<8;i++)DRUM[i%4?'drievka':'bubon'](c,t+i*.6,i%4?.6:1);return 4.8},
  tlieskanie:()=>{[[0],[1],[2],[2.5],[3]].forEach(([d])=>DRUM.tlesk(c,t+d*.6));return 2.4},
  stupnica:()=>sndMelody(P,[0,2,4,5,7,9,11,12].map(s=>[60+s,.5]).concat([[72,1]]),110),durakord:()=>{sndMelody(P,[[60,1],[64,1],[67,1],[72,2]],140);return 2.6},
  molakord:()=>{sndMelody(P,[[57,1],[60,1],[64,1],[69,2]],140);return 2.6},
  sopran:()=>sndMelody('flauta',MOTIF.str.map(([s,d])=>[72+s,d]),90),bas:()=>sndMelody('violoncelo',MOTIF.str.map(([s,d])=>[48+s,d]),80)};
 function rytm(n){for(let i=0;i<4;i++)DRUM.klik(c,t+i*.6,.6);return sndMelody(P,n,100)}
 return H[id]?H[id]():0}
// Zvuk podľa popisky v téme
function sndFor(label,topic=S.topic){const m=topic?.snd;if(!m||!label)return null;const k=String(label).trim().toLowerCase();for(const [a,b] of Object.entries(m))if(a.toLowerCase()===k)return b;return null}
function labelOf(t){return t.dataset.say||t.dataset.k||(t.classList.contains('pin')||t.classList.contains('med')?t.querySelector('span')?.textContent:t.classList.contains('card')?null:t.querySelector('b')?.textContent)||''}
function sndPlay(id){if(!id)return 0;const d=sndDemo(id);track('zvuk');return d||1}
document.addEventListener('click',e=>{if(!SND.on||!S.topic?.snd||isMS())return;const t=e.target.closest?.('.pin,.n[data-k],.pic,.med,[data-snd]');if(!t||t.closest('.sheet')||t.classList.contains('hid'))return;
 const id=t.dataset.snd||sndFor(labelOf(t));if(id){sndPlay(id);t.classList.add('playing');setTimeout(()=>t.classList.remove('playing'),900)}});
function sndToggle(){const b=el('button',{type:'button',class:'linkbtn speak-tg',id:'sndTg','aria-pressed':String(SND.on),onclick:()=>{SND.on=!SND.on;try{localStorage.setItem('klbko-zvuk',SND.on?'1':'0')}catch(e){}if(!SND.on)sndStop();paintSnd()}},ic('sound',''),el('span',{},''));paintSnd(b);return b}
function paintSnd(b=document.getElementById('sndTg')){if(!b)return;b.setAttribute('aria-pressed',String(SND.on));b.lastChild.textContent=SND.on?'Zvuky: zapnuté (ťuknite na popisku s reproduktorom)':'Zvuky: vypnuté'}
// označí popisky so zvukom a pridá tlačidlo na prehratie všetkých zvukov po rade
function sndMark(root){if(!S.topic?.snd)return;const items=[...root.querySelectorAll('.pin,.n[data-k],.pic,.med')].filter(t=>!t.closest('.sheet')&&sndFor(labelOf(t)));items.forEach(t=>t.classList.add('has-snd'));
 const uniq=[];const seen=new Set();for(const t of items){const k=labelOf(t);if(!seen.has(k)&&(t.classList.contains('pin')||t.classList.contains('pic')||t.classList.contains('med')||!items.some(x=>x!==t&&labelOf(x)===k&&x.classList.contains('pin')))){seen.add(k);uniq.push(t)}}
 if(uniq.length<2)return null;let run=0;
 const b=el('button',{type:'button',class:'btn',onclick:async()=>{if(!SND.on){SND.on=true;paintSnd()}const my=++run;b.setAttribute('aria-pressed','true');
  for(const t of uniq){if(my!==run||!t.isConnected)break;t.classList.add('playing');t.scrollIntoView?.({block:'nearest',behavior:'smooth'});const d=sndPlay(sndFor(labelOf(t)));if(isMS())setTimeout(()=>{if(my===run)say(labelOf(t))},d*1000);await new Promise(r=>setTimeout(r,(d+(isMS()?1.6:.6))*1000));t.classList.remove('playing')}
  if(my===run)b.setAttribute('aria-pressed','false')}},ic('sound',''),el('span',{},'Vypočuť všetky po rade'));
 const stop=el('button',{type:'button',class:'linkbtn',onclick:()=>{run++;sndStop();b.setAttribute('aria-pressed','false');root.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing'))}},'Stop');
 return el('div',{class:'sndbar'},b,stop)}
