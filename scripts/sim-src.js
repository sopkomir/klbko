/* ---------- simulácie (podoba Simulácia) ---------- */
// Zdroj sa vkladá do public/studio.js medzi značky simulácie (scripts/vloz_sim.mjs). Každá simulácia je
// opísaná dátami: parametre (posuvníky, prepínače), výpočty, kresba a voliteľne hodiny, akcie a klikanie.
const nf=(x,d=2)=>{if(x==null||!isFinite(x))return'–';const k=10**d,r=Math.round(x*k)/k;return r.toLocaleString('sk-SK',{maximumFractionDigits:d,minimumFractionDigits:0}).replace(/ /g,' ')};
const nfx=(x,d)=>{const k=10**d;return(Math.round(x*k)/k).toLocaleString('sk-SK',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/ /g,' ')};
const clampN=(x,a,b)=>Math.min(b,Math.max(a,x));
const niceMax=x=>{if(x<=0)return 1;const e=10**Math.floor(Math.log10(x)),m=x/e;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*e};
const SV='font-family="Bricolage Grotesque,Segoe UI,sans-serif"';
const tx=(x,y,s,o={})=>`<text x="${x}" y="${y}" ${SV} font-size="${o.fs||14}" font-weight="${o.fw||600}" fill="${o.c||'#16214d'}" text-anchor="${o.a||'start'}"${o.extra||''}>${s}</text>`;
const arrowHead=(x,y,ang,c,s=10)=>{const p=(r,t)=>`${(x+Math.cos(ang+t)*r).toFixed(1)},${(y+Math.sin(ang+t)*r).toFixed(1)}`;return`<polygon points="${p(0,0)} ${p(-s,.45)} ${p(-s,-.45)}" fill="${c}"/>`};
const arrow=(x1,y1,x2,y2,c,w=4)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return'';return`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${(x2-Math.cos(a)*8).toFixed(1)} ${(y2-Math.sin(a)*8).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`+arrowHead(x2,y2,a,c,12)};
// graf: os x a y s mriežkou, čiary a body
function plot(o){const{x,y,w,h,xr,yr}=o,X=v=>x+(v-xr[0])/(xr[1]-xr[0])*w,Y=v=>y+h-(v-yr[0])/(yr[1]-yr[0])*h;let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#c4cfe3"/>`;
 const tk=(r,n)=>{const st=niceMax((r[1]-r[0])/n),a=[];for(let v=Math.ceil(r[0]/st)*st;v<=r[1]+1e-9;v+=st)a.push(+v.toFixed(6));return a};
 for(const v of tk(xr,o.nx||5)){s+=`<path d="M${X(v)} ${y}V${y+h}" stroke="#e3eaf5"/>`+tx(X(v),y+h+15,nf(v,2),{fs:11,fw:500,a:'middle',c:'#55608a'})}
 for(const v of tk(yr,o.ny||4)){s+=`<path d="M${x} ${Y(v)}H${x+w}" stroke="#e3eaf5"/>`+tx(x-5,Y(v)+4,nf(v,2),{fs:11,fw:500,a:'end',c:'#55608a'})}
 if(xr[0]<0&&xr[1]>0)s+=`<path d="M${X(0)} ${y}V${y+h}" stroke="#55608a" stroke-width="1.5"/>`;if(yr[0]<0&&yr[1]>0)s+=`<path d="M${x} ${Y(0)}H${x+w}" stroke="#55608a" stroke-width="1.5"/>`;
 s+=`<defs><clipPath id="pc${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#pc${x}${y})">`;
 for(const l of o.lines||[])s+=`<polyline points="${l.p.map(([a,b])=>X(a).toFixed(1)+','+Y(b).toFixed(1)).join(' ')}" fill="none" stroke="${l.c}" stroke-width="${l.w||3}"${l.dash?' stroke-dasharray="7 6"':''} stroke-linejoin="round"/>`;
 for(const p of o.pts||[])s+=`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${p[3]||6}" fill="${p[2]}" stroke="#fff" stroke-width="2"/>`;
 s+='</g>';if(o.xl)s+=tx(x+w,y+h+30,o.xl,{fs:12,a:'end',c:'#55608a'});if(o.yl)s+=tx(x,y-8,o.yl,{fs:12,c:'#55608a'});return s}

const SIM={};
/* --- Ohmov zákon --- */
SIM.ohm={live:true,
 p:[{k:'U',n:'Napätie zdroja',s:'U',u:'V',min:0,max:12,step:.5,v:6},{k:'R',n:'Odpor rezistora',s:'R',u:'Ω',min:2,max:60,step:1,v:12}],
 out:v=>{const I=v.U/v.R;return[['Prúd',nf(I,3)+' A',`I = U : R = ${nf(v.U,1)} V : ${nf(v.R,0)} Ω`],['Príkon rezistora',nf(v.U*I,2)+' W','P = U · I']]},
 draw(v,st,t){const I=v.U/v.R,P=v.U*I,heat=clampN(P/40,0,1);
  const pts=[[60,170],[60,60],[400,60],[400,300],[60,300],[60,190]],seg=[];let L=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);seg.push([a,b,L,d]);L+=d}
  const at=s=>{s=((s%L)+L)%L;for(const[a,b,l0,d]of seg)if(s<=l0+d){const k=(s-l0)/d;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}return pts[0]};
  st.s=(st.s||0)+(t-(st.t0??t))*I*60;st.t0=t;let dots='';if(I>0)for(let i=0;i<22;i++){const[x,y]=at(st.s+i*L/22);dots+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#ff8f00"/>`}
  const g=`rgb(${Math.round(255)},${Math.round(236-150*heat)},${Math.round(179-150*heat)})`;
  const Imax=niceMax(12/v.R);
  return`<rect width="640" height="360" fill="#fbfdff"/><path d="M60 170V60H190M270 60H400V158M400 202V300H60V190" fill="none" stroke="#37474f" stroke-width="5" stroke-linejoin="round"/>${dots}
  <path d="M190 60V130H205M255 130H270V60" fill="none" stroke="#78909c" stroke-width="3"/>
  <rect x="190" y="47" width="80" height="26" rx="4" fill="${g}" stroke="#37474f" stroke-width="3"/>${tx(230,40,'R = '+nf(v.R,0)+' Ω',{a:'middle',fs:15})}
  <circle cx="230" cy="130" r="25" fill="#fff" stroke="#1e88e5" stroke-width="3"/>${tx(230,136,'V',{a:'middle',fs:18,fw:800,c:'#1e88e5'})}${tx(230,176,nf(v.U,1)+' V',{a:'middle',fs:15,c:'#1e88e5'})}
  <circle cx="400" cy="180" r="25" fill="#fff" stroke="#e53935" stroke-width="3"/>${tx(400,186,'A',{a:'middle',fs:18,fw:800,c:'#e53935'})}${tx(350,186,nf(I,2)+' A',{a:'end',fs:15,c:'#e53935'})}
  <path d="M40 170H80" stroke="#16214d" stroke-width="5"/><path d="M50 190H70" stroke="#16214d" stroke-width="9"/>${tx(28,168,'+',{fs:18,a:'middle'})}${tx(28,196,'−',{fs:18,a:'middle'})}${tx(92,186,nf(v.U,1)+' V',{fs:15})}
  ${tx(230,330,'Bodky: dohodnutý smer prúdu od + k −',{a:'middle',fs:12,fw:500,c:'#55608a'})}
  ${plot({x:455,y:40,w:165,h:250,xr:[0,12],yr:[0,Imax],nx:4,ny:4,xl:'U (V)',yl:'I (A)',lines:[{p:[[0,0],[12,12/v.R]],c:'#e53935'}],pts:[[v.U,I,'#e53935']]})}`}};
/* --- Rovnomerný pohyb --- */
SIM.pohyb={clock:{max:20,u:'s',v:6},
 p:[{k:'v1',n:'Rýchlosť cyklistu',s:'v₁',u:'m/s',min:0,max:15,step:.5,v:5},{k:'v2',n:'Rýchlosť auta',s:'v₂',u:'m/s',min:0,max:25,step:.5,v:15}],
 out:(v,st,t)=>[['Čas',nf(t,1)+' s',''],['Dráha cyklistu',nf(v.v1*t,1)+' m',`s = v · t = ${nf(v.v1,1)} m/s · ${nf(t,1)} s`],['Dráha auta',nf(v.v2*t,1)+' m',`s = ${nf(v.v2,1)} m/s · ${nf(t,1)} s`],['Rýchlosti v km/h',nf(v.v1*3.6,1)+' a '+nf(v.v2*3.6,1)+' km/h','1 m/s = 3,6 km/h']],
 draw(v,st,t){const X=m=>40+Math.min(m,400)*1.4;let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="30" y="40" width="590" height="110" rx="8" fill="#cfd8dc"/><path d="M30 95H620" stroke="#fff" stroke-width="4" stroke-dasharray="24 18"/>`;
  for(let m=0;m<=400;m+=50)s+=`<path d="M${X(m)} 150v8" stroke="#55608a" stroke-width="2"/>`+tx(X(m),172,m+' m',{fs:11,fw:500,a:'middle',c:'#55608a'});
  const s1=v.v1*t,s2=v.v2*t;
  s+=`<g transform="translate(${X(s1)} 70)"><circle cx="-14" cy="10" r="11" fill="none" stroke="#2e7d32" stroke-width="4"/><circle cx="14" cy="10" r="11" fill="none" stroke="#2e7d32" stroke-width="4"/><path d="M-14 10L-2 -8H12L14 10M-2 -8L-6 -14M12 -8L8 -18" stroke="#2e7d32" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="2" cy="-26" r="7" fill="#2e7d32"/></g>`;
  s+=`<g transform="translate(${X(s2)} 128)"><path d="M-30 6v-14q2-8 12-10l8-8h22l12 10q10 2 10 12v10z" fill="#e53935"/><circle cx="-16" cy="8" r="7" fill="#263238"/><circle cx="18" cy="8" r="7" fill="#263238"/></g>`;
  if(s1>400)s+=tx(600,58,'cyklista je v cieli',{fs:12,a:'end'});if(s2>400)s+=tx(600,116,'auto je v cieli',{fs:12,a:'end',c:'#b71c1c'});
  s+=plot({x:70,y:200,w:540,h:120,xr:[0,20],yr:[0,400],nx:10,ny:4,xl:'t (s)',yl:'s (m)',lines:[{p:[[0,0],[20,v.v1*20]],c:'#2e7d32'},{p:[[0,0],[20,v.v2*20]],c:'#e53935'}],pts:[[t,Math.min(s1,400),'#2e7d32'],[t,Math.min(s2,400),'#e53935']]});
  return s}};
/* --- Tlak --- */
SIM.tlak={p:[{k:'m',n:'Hmotnosť telesa',s:'m',u:'kg',min:10,max:100,step:5,v:50},{k:'S',n:'Na čom stojí',opts:[['dve topánky',.05],['snežnice',.3],['lyže',.4],['tenké opätky',.002]],v:0}],
 out:v=>{const F=v.m*10,p=F/v.S;return[['Tlaková sila',nf(F,0)+' N','F = m · g = '+nf(v.m,0)+' kg · 10 N/kg'],['Plocha',nf(v.S,3)+' m²',v.S_n],['Tlak',nf(p,0)+' Pa = '+nf(p/1000,1)+' kPa','p = F : S']]},
 draw(v){const F=v.m*10,p=F/v.S,dep=clampN(12*Math.log2(p/500),2,115),w=v.S>=.4?320:v.S>=.3?190:v.S>=.05?110:14,thin=v.S>=.4?8:14;
  let s=`<rect width="640" height="360" fill="#e8f3fb"/><rect y="200" width="640" height="160" fill="#ffffff"/><path d="M0 200h640" stroke="#b3cde0" stroke-width="3"/>`;
  const by=200+dep;s+=`<path d="M${320-w/2-6} 200v${dep}h${w+12}v${-dep}" fill="#dde9f2"/>`;
  if(v.S<.01)s+=`<rect x="300" y="${by-thin-40}" width="40" height="40" fill="#8d6e63"/><path d="M306 ${by-thin}l8 ${thin} M334 ${by-thin}l-8 ${thin}" stroke="#4e342e" stroke-width="5"/>`;
  else s+=`<rect x="${320-w/2}" y="${by-thin}" width="${w}" height="${thin}" rx="4" fill="${v.S>=.3?'#1e88e5':'#5d4037'}"/>`;
  const H=40+v.m*1.1;s+=`<rect x="270" y="${by-thin-H}" width="100" height="${H}" rx="8" fill="#90a4ae" stroke="#455a64" stroke-width="3"/>`+tx(320,by-thin-H/2+6,nf(v.m,0)+' kg',{a:'middle',fs:18,c:'#fff',fw:800});
  s+=arrow(320,by-thin-H-60,320,by-thin-H-6,'#e53935',5)+tx(334,by-thin-H-40,'F = '+nf(F,0)+' N',{fs:15,c:'#c62828'});
  s+=tx(20,30,'Čím menšia plocha, tým väčší tlak',{fs:13,fw:500,c:'#55608a'})+tx(20,48,'a teleso sa viac zaborí.',{fs:13,fw:500,c:'#55608a'});
  const G=x=>470+Math.log10(x/1000)/3*130;s+=`<path d="M470 70H600" stroke="#c4cfe3" stroke-width="14" stroke-linecap="round"/><path d="M470 70H${clampN(G(p),470,600).toFixed(1)}" stroke="#e53935" stroke-width="14" stroke-linecap="round"/>`;
  for(const[k,l]of[[1000,'1'],[10000,'10'],[100000,'100'],[1000000,'1 000']])s+=`<path d="M${G(k)} 80v8" stroke="#55608a" stroke-width="2"/>`+tx(G(k),104,l,{fs:11,fw:500,a:'middle',c:'#55608a'});
  return s+tx(470,52,'tlak v kPa',{fs:12,c:'#55608a'})+tx(470,124,'každý dielik 10-krát viac',{fs:11,fw:500,c:'#55608a'})}};
/* --- Hydrostatický tlak --- */
SIM.hydro={p:[{k:'h',n:'Hĺbka',s:'h',u:'m',min:0,max:10,step:.5,v:3},{k:'r',n:'Kvapalina',opts:[['voda',1000],['morská voda',1025],['olej',920],['lieh',790]],v:0}],
 out:v=>{const p=v.r*10*v.h;return[['Hydrostatický tlak',nf(p,0)+' Pa = '+nf(p/1000,1)+' kPa',`p = ρ · g · h = ${nf(v.r,0)} kg/m³ · 10 N/kg · ${nf(v.h,1)} m`],['Spolu s tlakom vzduchu','asi '+nf(100+p/1000,0)+' kPa','vzduch nad hladinou pridáva asi 100 kPa']]},
 draw(v){const p=v.r*10*v.h,col={1000:'#4fa9e0',1025:'#2f84b8',920:'#e0b84a',790:'#b5dcf2'}[v.r];const y=40+v.h*28;
  let s=`<rect width="640" height="360" fill="#fbfdff"/><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}"/></linearGradient></defs><rect x="60" y="40" width="300" height="290" fill="url(#hg)"/><path d="M60 20V330H360V20" fill="none" stroke="#455a64" stroke-width="5"/>`;
  for(let m=0;m<=10;m+=2)s+=`<path d="M360 ${40+m*28}h10" stroke="#455a64" stroke-width="2"/>`+tx(376,44+m*28,m+' m',{fs:11,fw:500,c:'#55608a'});
  const L=8+p/100000*60;s+=`<circle cx="210" cy="${y}" r="9" fill="#fff" stroke="#16214d" stroke-width="3"/>`;for(const a of[0,Math.PI/2,Math.PI,-Math.PI/2])s+=arrow(210+Math.cos(a)*(L+12),y+Math.sin(a)*(L+12),210+Math.cos(a)*11,y+Math.sin(a)*11,'#c62828',4);
  s+=tx(210,y-L-20,nf(p/1000,1)+' kPa',{a:'middle',fs:14,c:'#c62828'});
  s+=plot({x:445,y:40,w:170,h:270,xr:[0,10],yr:[0,110],nx:5,ny:5,xl:'h (m)',yl:'p (kPa)',lines:[{p:[[0,0],[10,100]],c:'#90a4ae',dash:1},{p:[[0,0],[10,v.r/10]],c:'#c62828'}],pts:[[v.h,p/1000,'#c62828']]});
  return s+tx(445,345,'sivá čiarkovaná: voda',{fs:11,fw:500,c:'#55608a'})}};
/* --- Teplo --- */
SIM.teplo={p:[{k:'c',n:'Látka',opts:[['voda',4200],['olej',2000],['hliník',900],['železo',450]],v:0},{k:'m',n:'Hmotnosť',s:'m',u:'kg',min:.2,max:3,step:.1,v:1},{k:'t1',n:'Počiatočná teplota',s:'t₁',u:'°C',min:0,max:100,step:1,v:20},{k:'t2',n:'Konečná teplota',s:'t₂',u:'°C',min:0,max:100,step:1,v:80},{k:'P',n:'Príkon variča',s:'P',u:'W',min:500,max:3000,step:100,v:2000}],
 out:v=>{const d=v.t2-v.t1,Q=v.m*v.c*d;return[['Zmena teploty',nf(d,0)+' °C','Δt = t₂ − t₁'],[Q>=0?'Prijaté teplo':'Odovzdané teplo',nf(Math.abs(Q),0)+' J = '+nf(Math.abs(Q)/1000,1)+' kJ',`Q = m · c · Δt = ${nf(v.m,1)} kg · ${nf(v.c,0)} J/(kg·°C) · ${nf(Math.abs(d),0)} °C`],['Čas ohrevu bez strát',Q>0?nf(Q/v.P/60,1)+' min':'–','t = Q : P']]},
 draw(v){const d=v.t2-v.t1,Q=v.m*v.c*d,liq=v.c>=2000,col=v.c===4200?'#4fa9e0':v.c===2000?'#e8c34a':v.c===900?'#cfd8dc':'#8d8d8d';
  let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="80" y="300" width="240" height="30" rx="6" fill="#455a64"/><rect x="110" y="294" width="180" height="8" fill="${v.t2>v.t1?'#ff7043':'#90a4ae'}"/>`;
  const hh=30+v.m*35;s+=`<path d="M100 170V292H300V170" fill="#eceff1" stroke="#455a64" stroke-width="5"/><path d="M80 170h20M300 170h20" stroke="#455a64" stroke-width="6"/>`;
  s+=liq?`<rect x="103" y="${292-hh}" width="194" height="${hh}" fill="${col}"/>`:`<rect x="${200-hh/2}" y="${292-hh}" width="${hh}" height="${hh}" rx="4" fill="${col}" stroke="#607d8b" stroke-width="3"/>`;
  const T=t=>290-t*2.2;s+=`<rect x="380" y="60" width="22" height="240" rx="11" fill="#fff" stroke="#455a64" stroke-width="3"/><circle cx="391" cy="300" r="20" fill="#e53935"/><rect x="386" y="${T(v.t2)}" width="10" height="${300-T(v.t2)}" fill="#e53935"/><path d="M372 ${T(v.t1)}h38" stroke="#1e88e5" stroke-width="3" stroke-dasharray="5 4"/>`;
  for(let t=0;t<=100;t+=20)s+=`<path d="M402 ${T(t)}h8" stroke="#455a64" stroke-width="2"/>`+tx(414,T(t)+4,t+' °C',{fs:11,fw:500,c:'#55608a'});
  const B=Math.min(260,Math.abs(Q)/1260000*260);s+=`<rect x="520" y="${300-B}" width="50" height="${B}" fill="${Q>=0?'#ff7043':'#42a5f5'}"/><path d="M500 300H590" stroke="#455a64" stroke-width="2"/>`+tx(545,322,'teplo Q',{a:'middle',fs:13})+tx(545,292-B,nf(Math.abs(Q)/1000,0)+' kJ',{a:'middle',fs:14});
  return s+tx(380,40,'modrá čiarka: t₁, červená: t₂',{fs:11,fw:500,c:'#55608a'})}};
/* --- Zvuk --- */
let AUD=null;
SIM.zvuk={live:true,p:[{k:'f',n:'Frekvencia',s:'f',u:'Hz',min:100,max:1000,step:10,v:440},{k:'A',n:'Hlasitosť (výchylka)',s:'A',u:'',min:.1,max:1,step:.1,v:.6},{k:'c',n:'Prostredie',opts:[['vzduch',340],['voda',1500],['oceľ',5000]],v:0}],
 act:[['Prehrať tón (1 s)',(st,v)=>{try{AUD=AUD||new(window.AudioContext||window.webkitAudioContext)();const o=AUD.createOscillator(),g=AUD.createGain();o.frequency.value=v.f;g.gain.setValueAtTime(0,AUD.currentTime);g.gain.linearRampToValueAtTime(.12*v.A,AUD.currentTime+.05);g.gain.setValueAtTime(.12*v.A,AUD.currentTime+.9);g.gain.linearRampToValueAtTime(0,AUD.currentTime+1);o.connect(g).connect(AUD.destination);o.start();o.stop(AUD.currentTime+1.05)}catch(e){}}]],
 out:v=>[['Perióda',nf(1000/v.f,2)+' ms','T = 1 : f'],['Vlnová dĺžka',nf(v.c/v.f,2)+' m',`λ = v : f, v = ${nf(v.c,0)} m/s (${v.c_n})`],['Tón',v.f<250?'nízky':v.f<600?'stredne vysoký':'vysoký','čím väčšia frekvencia, tým vyšší tón']],
 draw(v,st,t){let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="120" y="30" width="500" height="220" rx="10" fill="#10302b"/>`;
  for(let i=0;i<=10;i++)s+=`<path d="M${120+i*50} 30v220" stroke="#2c5c55"/>`;for(let j=0;j<=4;j++)s+=`<path d="M120 ${30+j*55}h500" stroke="#2c5c55"/>`;
  const ph=t*2.2;let d='';for(let i=0;i<=500;i+=2){const ms=i/50,y=140-v.A*95*Math.sin(2*Math.PI*v.f*ms/1000-ph);d+=(i?'L':'M')+(120+i)+' '+y.toFixed(1)}
  s+=`<path d="${d}" fill="none" stroke="#9fe3c4" stroke-width="3"/>`+tx(620,270,'čas: 0 až 10 ms (dieliky po 1 ms)',{a:'end',fs:12,fw:500,c:'#55608a'});
  const mv=Math.sin(t*14)*v.A*5;s+=`<g transform="translate(55 140)"><rect x="-35" y="-30" width="30" height="60" fill="#455a64"/><path d="M-5 -30L${30+mv} -60V60L-5 30z" fill="#78909c"/><path d="M${38+mv} -30q14 30 0 60M${50+mv} -45q22 45 0 90" stroke="#90a4ae" stroke-width="4" fill="none"/></g>`;
  const lam=v.c/v.f,px=Math.min(480,lam*120);s+=arrow(120,310,120+px,310,'#e53935',3)+arrow(120+px,310,120,310,'#e53935',3)+tx(120,300,'λ = '+nf(lam,2)+' m'+(lam*120>480?' (dlhšia, než sa zmestí)':''),{fs:14,c:'#c62828'})+tx(120,340,'mierka: 1 m = 120 px',{fs:11,fw:500,c:'#55608a'});
  return s}};
/* --- Hustota --- */
SIM.hustota={p:[{k:'m',n:'Hmotnosť telesa',s:'m',u:'g',min:10,max:600,step:10,v:300},{k:'V',n:'Objem telesa',s:'V',u:'cm³',min:50,max:600,step:10,v:400},{k:'r',n:'Kvapalina',opts:[['voda',1],['slaná voda',1.03],['olej',.92],['lieh',.79]],v:0}],
 out:v=>{const r=v.m/v.V,k=r/v.r;return[['Hustota telesa',nfx(r,2)+' g/cm³ = '+nf(r*1000,0)+' kg/m³',`ρ = m : V = ${nf(v.m,0)} g : ${nf(v.V,0)} cm³`],['Hustota kvapaliny',nfx(v.r,2)+' g/cm³',v.r_n],['Teleso',Math.abs(k-1)<.01?'sa vznáša':k<1?'pláva, ponorená je asi '+nf(k*100,0)+' %':'klesne ku dnu','porovnáme hustotu telesa a kvapaliny']]},
 draw(v){const r=v.m/v.V,k=r/v.r,a=Math.cbrt(v.V)*13,lvl=150,bot=320;let y;if(Math.abs(k-1)<.01)y=(lvl+bot)/2-a/2;else if(k<1)y=lvl-a*(1-k);else y=bot-a;
  const col={1:'#4fa9e0',1.03:'#2f84b8',.92:'#e8c34a',.79:'#bfe3f7'}[v.r];
  let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="83" y="${lvl}" width="294" height="${bot-lvl}" fill="${col}" opacity=".75"/><path d="M80 60V323H380V60" fill="none" stroke="#455a64" stroke-width="5"/>`;
  s+=`<rect x="${230-a/2}" y="${y.toFixed(1)}" width="${a.toFixed(1)}" height="${a.toFixed(1)}" rx="5" fill="${r<.95?'#c49a6c':r<1.5?'#a1887f':r<4?'#b0bec5':'#78909c'}" stroke="#37474f" stroke-width="3"/>`;
  s+=`<rect x="83" y="${lvl}" width="294" height="6" fill="#fff" opacity=".5"/>`;
  const Y=x=>320-Math.log10(clampN(x,.1,12)/.1)/Math.log10(120)*250;s+=`<path d="M440 70V320" stroke="#c4cfe3" stroke-width="3"/>`;s+=tx(440,44,'hustota (g/cm³)',{fs:12,c:'#55608a'})+tx(440,60,'mierka nie je rovnomerná',{fs:11,fw:500,c:'#55608a'});
  for(const[n,d]of[['korok',.24],['drevo smreku',.45],['voda',1],['hliník',2.7],['železo',7.8]]){const yy=Y(d);s+=`<path d="M440 ${yy.toFixed(1)}h14" stroke="#55608a" stroke-width="2"/>`+tx(460,yy+4,n+' '+nf(d,2),{fs:11,fw:500,c:'#55608a'})}
  const yy=Y(r);s+=`<path d="M425 ${yy.toFixed(1)}h30" stroke="#e53935" stroke-width="4"/>`+tx(420,yy+5,'teleso',{fs:12,a:'end',c:'#c62828'});
  return s}};
/* --- Elektrická energia v domácnosti --- */
SIM.spotreba={p:[{k:'P',n:'Spotrebič',opts:[['LED žiarovka 8 W',8],['klasická žiarovka 60 W',60],['notebook 50 W',50],['televízor 100 W',100],['rýchlovarná kanvica 2 000 W',2000],['elektrický ohrievač 2 000 W',2000]],v:3},{k:'h',n:'Zapnutý denne',s:'t',u:'h',min:0,max:24,step:.25,v:3},{k:'c',n:'Cena 1 kWh',s:'cena',u:'€',min:.1,max:.4,step:.01,v:.2}],
 out:v=>{const E=v.P*v.h/1000;return[['Energia za deň',nf(E,2)+' kWh',`W = P · t = ${nf(v.P/1000,3)} kW · ${nf(v.h,2)} h`],['Za mesiac (30 dní)',nf(E*30,1)+' kWh',''],['Cena za mesiac',nf(E*30*v.c,2)+' €',`${nf(E*30,1)} kWh · ${nf(v.c,2)} €`],['Cena za rok',nf(E*365*v.c,0)+' €','']]},
 draw(v){const E=v.P*v.h/1000*30,L=8*v.h/1000*30,max=niceMax(Math.max(E,1));let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=plot({x:90,y:40,w:300,h:260,xr:[0,2],yr:[0,max],nx:1,ny:4,yl:'kWh za mesiac'});
  const bx=(i,val,c,lab)=>{const h=val/max*260;return`<rect x="${110+i*150}" y="${300-h}" width="110" height="${h}" fill="${c}"/>`+tx(165+i*150,318,lab,{fs:12,a:'middle'})+tx(165+i*150,292-h,nf(val,1),{fs:14,a:'middle'})};
  s+=bx(0,E,'#ff7043','zvolený spotrebič')+bx(1,L,'#66bb6a','LED 8 W');
  s+=`<g transform="translate(520 150)"><rect x="-80" y="-90" width="160" height="180" rx="12" fill="#eceff1" stroke="#455a64" stroke-width="4"/><rect x="-62" y="-60" width="124" height="40" rx="4" fill="#263238"/>${tx(0,-32,nfx(E,1).padStart(6,' ')+' kWh',{fs:17,a:'middle',c:'#9fe3c4'})}<circle cy="30" r="28" fill="#fff" stroke="#455a64" stroke-width="3"/><path d="M0 30L${(18*Math.cos(v.P/300)).toFixed(1)} ${(30+18*Math.sin(v.P/300)).toFixed(1)}" stroke="#e53935" stroke-width="4"/>${tx(0,82,'elektromer',{fs:12,a:'middle',c:'#55608a'})}</g>`;
  return s}};
/* --- Roztoky --- */
SIM.roztok={p:[{k:'L',n:'Látka',opts:[['kuchynská soľ',36],['cukor',200]],v:0},{k:'ms',n:'Hmotnosť látky',s:'m(l)',u:'g',min:0,max:120,step:2,v:20},{k:'mv',n:'Hmotnosť vody',s:'m(v)',u:'g',min:50,max:300,step:10,v:100}],
 out:v=>{const max=v.L/100*v.mv,d=Math.min(v.ms,max),w=d/(d+v.mv);return[['Rozpustí sa',nf(d,1)+' g','pri 20 °C sa v 100 g vody rozpustí asi '+v.L+' g ('+v.L_n+')'],['Nerozpustené',nf(v.ms-d,1)+' g',''],['Hmotnostný zlomok',nf(w*100,1)+' %',`w = m(látky) : m(roztoku) = ${nf(d,1)} g : ${nf(d+v.mv,1)} g`],['Roztok',v.ms>=max-1e-9?'nasýtený':'nenasýtený','nasýtený: viac látky sa už nerozpustí']]},
 draw(v){const max=v.L/100*v.mv,d=Math.min(v.ms,max),w=d/(d+v.mv),ex=v.ms-d,hh=40+v.mv*.75;let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  const sat=v.L===36?`rgba(30,136,229,${(.25+w*2).toFixed(2)})`:`rgba(255,179,0,${(.15+w*.9).toFixed(2)})`;
  s+=`<rect x="123" y="${320-hh}" width="254" height="${hh}" fill="${sat}"/><path d="M120 40V323H380V40" fill="none" stroke="#455a64" stroke-width="5"/>`;
  for(let ml=50;ml<=300;ml+=50)s+=`<path d="M380 ${320-40-ml*.75}h-14" stroke="#455a64" stroke-width="2"/>`;
  let cr='';const n=Math.round(ex/1.5);for(let i=0;i<n;i++){const x=140+(i*37)%220,y=314-Math.floor(i/6)*5-(i*13)%5;cr+=`<rect x="${x}" y="${y}" width="7" height="6" fill="#fff" stroke="#90a4ae" transform="rotate(${i*23%40} ${x} ${y})"/>`}s+=cr;
  s+=`<g transform="translate(500 120)"><path d="M-50 70h100l-14-60h-72z" fill="#eceff1" stroke="#455a64" stroke-width="3"/>${tx(0,52,nf(v.ms,0)+' g',{a:'middle',fs:16})}${tx(0,100,v.L_n,{a:'middle',fs:13,c:'#55608a'})}</g>`;
  s+=tx(250,30,v.ms>=max-1e-9&&v.ms>0?'nasýtený roztok':'nenasýtený roztok',{a:'middle',fs:16,c:v.ms>=max-1e-9&&v.ms>0?'#c62828':'#2e7d32'});return s}};
/* --- Rýchlosť chemickej reakcie (model) --- */
SIM.reakcia={live:true,p:[{k:'T',n:'Teplota',s:'t',u:'°C',min:10,max:60,step:5,v:20},{k:'c',n:'Ocot',opts:[['zriedený 1 : 2',1],['zriedený 1 : 1',1.5],['nezriedený',3]],v:1},{k:'a',n:'Škrupina',opts:[['jeden kúsok',1],['malé kúsky',2],['rozdrvená na prášok',4]],v:0}],
 act:[['Začať znova',st=>{st.p=0;st.bub=[]}]],
 k:v=>.012*v.c*v.a*2**((v.T-20)/10),
 out:(v,st)=>{const k=SIM.reakcia.k(v),k0=.012*1.5;return[['Rýchlosť',nf(k/k0,1)+' ×','oproti 20 °C, octu 1 : 1 a jednému kúsku; v modeli o 10 °C teplejšie ≈ 2-krát rýchlejšie'],['Zreagovaná škrupina',nf((st.p||0)*100,0)+' %',''],['Čas do zreagovania v modeli',nf(1/k,1)+' s','modelový čas, skutočný závisí od množstva škrupiny']]},
 tick(st,v,dt){const k=SIM.reakcia.k(v);st.p=Math.min(1,(st.p||0)+k*dt);st.bub=st.bub||[];st.acc=(st.acc||0)+(st.p<1?Math.min(k,.3)*dt*400:0);while(st.acc>1){st.acc--;st.bub.push({x:160+Math.random()*180,y:300,v:40+Math.random()*40})}st.bub.forEach(b=>{b.y-=b.v*dt});st.bub=st.bub.filter(b=>b.y>110)},
 draw(v,st,t){let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="123" y="110" width="254" height="210" fill="#e3f0d0" opacity=".8"/><path d="M120 60V323H380V60" fill="none" stroke="#455a64" stroke-width="5"/>`;
  const left=1-(st.p||0),n=v.a===1?1:v.a===2?6:30;for(let i=0;i<n;i++){const r=(v.a===1?38:v.a===2?15:5)*Math.sqrt(left);if(r<.5)continue;const x=250+(n===1?0:((i*53)%200)-100),y=318-r;s+=`<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="${(r*1.3).toFixed(1)}" ry="${r.toFixed(1)}" fill="#f5efe0" stroke="#bfae8a" stroke-width="2"/>`}
  const sp=Math.sqrt((v.T+273)/293);for(let i=0;i<Math.round(14*v.c);i++){const x=130+((i*97+t*60*sp*(1+i%3))%240),y=120+((i*61+t*45*sp*(1+(i+1)%2))%190);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#e53935" opacity=".7"/>`}
  for(const b of st.bub||[])s+=`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="5" fill="none" stroke="#546e7a" stroke-width="2"/>`;
  const T=v.T;s+=`<rect x="470" y="70" width="18" height="220" rx="9" fill="#fff" stroke="#455a64" stroke-width="3"/><circle cx="479" cy="292" r="16" fill="#e53935"/><rect x="475" y="${(280-T*3.6).toFixed(1)}" width="8" height="${(T*3.6+12).toFixed(1)}" fill="#e53935"/>`+tx(500,286-T*3.6,T+' °C',{fs:14});
  s+=tx(130,50,'červené bodky: častice kyseliny, krúžky: bublinky oxidu uhličitého',{fs:12,fw:500,c:'#55608a'});
  s+=`<rect x="570" y="70" width="30" height="220" fill="#eceff1" stroke="#455a64" stroke-width="2"/><rect x="570" y="${(290-(st.p||0)*220).toFixed(1)}" width="30" height="${((st.p||0)*220).toFixed(1)}" fill="#66bb6a"/>`+tx(585,310,'zreagované',{a:'middle',fs:11,fw:500});
  return s}};
/* --- Dedičnosť --- */
SIM.dedicnost={p:[{k:'z',n:'Znak hrachu',opts:[['farba semien',0],['farba kvetu',1]],v:0},{k:'a',n:'Rodič 1',opts:[['AA',2],['Aa',1],['aa',0]],v:1},{k:'b',n:'Rodič 2',opts:[['AA',2],['Aa',1],['aa',0]],v:1}],
 g:x=>x===2?['A','A']:x===1?['A','a']:['a','a'],
 out(v){const A=SIM.dedicnost.g(v.a),B=SIM.dedicnost.g(v.b),c={AA:0,Aa:0,aa:0};A.forEach(x=>B.forEach(y=>{const k=[x,y].sort().join('');c[k==='aA'?'Aa':k]++}));const dom=v.z?'fialový kvet':'žlté semená',rec=v.z?'biely kvet':'zelené semená';
  return[['Genotypy potomkov',`AA ${c.AA*25} %, Aa ${c.Aa*25} %, aa ${c.aa*25} %`,'každé políčko tabuľky je 25 %'],['Fenotypy potomkov',`${dom} ${(c.AA+c.Aa)*25} %, ${rec} ${c.aa*25} %`,'A je dominantná alela, a recesívna'],['Štiepny pomer',`${c.AA+c.Aa} : ${c.aa}`,'dominantný : recesívny znak']]},
 draw(v){const A=SIM.dedicnost.g(v.a),B=SIM.dedicnost.g(v.b),dc=v.z?'#8e44ad':'#f9c74f',rc=v.z?'#ffffff':'#7cb342';
  const icon=(x,y,g)=>{const d=g.includes('A'),c=d?dc:rc;return v.z?`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-14" rx="9" ry="14" fill="${c}" stroke="#7e57c2" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#ffd54f"/></g>`:`<circle cx="${x}" cy="${y}" r="18" fill="${c}" stroke="#558b2f" stroke-width="2"/><circle cx="${x-6}" cy="${y-6}" r="5" fill="#fff" opacity=".5"/>`};
  let s=`<rect width="640" height="360" fill="#fbfdff"/>`+tx(250,30,'Rodič 2: '+B.join(''),{a:'middle',fs:15})+`<g transform="translate(20 180) rotate(-90)">${tx(0,0,'Rodič 1: '+A.join(''),{a:'middle',fs:15})}</g>`;
  B.forEach((g,j)=>{s+=`<rect x="${150+j*100}" y="40" width="100" height="40" fill="#e3eaf5" stroke="#c4cfe3"/>`+tx(200+j*100,67,g,{a:'middle',fs:20,fw:800})});
  A.forEach((g,i)=>{s+=`<rect x="50" y="${80+i*120}" width="100" height="120" fill="#e3eaf5" stroke="#c4cfe3"/>`+tx(100,147+i*120,g,{a:'middle',fs:20,fw:800});
   B.forEach((h,j)=>{const k=[g,h].sort().join('').replace('aA','Aa');s+=`<rect x="${150+j*100}" y="${80+i*120}" width="100" height="120" fill="#fff" stroke="#c4cfe3"/>`+tx(200+j*100,108+i*120,k,{a:'middle',fs:18})+icon(200+j*100,155+i*120,k)})});
  const dom=[...A].flatMap(x=>B.map(y=>x==='A'||y==='A')).filter(Boolean).length;
  s+=`<rect x="420" y="80" width="60" height="240" fill="#eceff1"/><rect x="420" y="${320-dom*60}" width="60" height="${dom*60}" fill="${dc}" stroke="#90a4ae"/><rect x="420" y="80" width="60" height="${(4-dom)*60}" fill="${rc}" stroke="#90a4ae"/>`+tx(450,345,'potomstvo',{a:'middle',fs:12,fw:500});
  s+=icon(530,140,'A')+tx(560,145,'A_',{fs:15})+icon(530,230,'aa')+tx(560,235,'aa',{fs:15});return s}};
/* --- Populácie: dravec a korisť (zjednodušený model) --- */
SIM.populacie={clock:{max:50,u:'rokov',v:50,speed:4},p:[{k:'H',n:'Zajace na začiatku',s:'',u:'',min:10,max:150,step:5,v:40},{k:'L',n:'Rysy na začiatku',s:'',u:'',min:1,max:30,step:1,v:6},{k:'K',n:'Potrava pre zajace (najviac zajacov)',s:'',u:'',min:60,max:300,step:10,v:250},{k:'a',n:'Úspešnosť lovu',s:'',u:'×',min:.5,max:2,step:.1,v:1}],
 run(v){let H=v.H,L=v.L;const r=[[H,L]];for(let i=0;i<50;i++){const e=.02*v.a*H*L/(1+.01*H),H2=Math.max(.5,H+.7*H*(1-H/v.K)-e),L2=Math.max(.2,L+.3*e-.25*L);H=H2;L=L2;r.push([H,L])}return r},
 out:(v,st,t)=>{const r=SIM.populacie.run(v),i=Math.floor(t),p=r[i];return[['Rok',String(i),''],['Zajace',nf(p[0],0),''],['Rysy',nf(p[1],0),''],['Najviac zajacov za 50 rokov',nf(Math.max(...r.map(x=>x[0])),0),'']]},
 draw(v,st,t){const r=SIM.populacie.run(v),i=Math.floor(t),m=niceMax(Math.max(...r.map(x=>x[0]),...r.map(x=>x[1]*4)));
  return`<rect width="640" height="360" fill="#fbfdff"/>`+plot({x:60,y:30,w:560,h:280,xr:[0,50],yr:[0,m],nx:10,ny:5,xl:'roky',yl:'počet jedincov',lines:[{p:r.slice(0,i+1).map((x,j)=>[j,x[0]]),c:'#ef6c00'},{p:r.slice(0,i+1).map((x,j)=>[j,x[1]]),c:'#455a64'}],pts:[[i,r[i][0],'#ef6c00'],[i,r[i][1],'#455a64']]})+tx(70,352,'oranžová: zajace',{fs:13,c:'#ef6c00'})+tx(240,352,'sivá: rysy',{fs:13,c:'#455a64'})}};
/* --- Obeh Zeme okolo Slnka --- */
const MES=['januára','februára','marca','apríla','mája','júna','júla','augusta','septembra','októbra','novembra','decembra'],MD=[31,28,31,30,31,30,31,31,30,31,30,31];
const dateOf=n=>{let m=0;while(n>MD[m]){n-=MD[m];m++}return n+'. '+MES[m]};
SIM.obeh={p:[{k:'n',n:'Deň v roku',s:'',u:'',min:1,max:365,step:1,v:172,fmt:n=>dateOf(n)},{k:'f',n:'Miesto',opts:[['Slovensko (48,7° s. š.)',48.7],['rovník (0°)',0],['severný polárny kruh (66,6° s. š.)',66.6]],v:0}],
 dec:n=>-23.44*Math.cos(2*Math.PI*(n+10)/365),
 out(v){const d=SIM.obeh.dec(v.n),h=90-v.f+d,c=-Math.tan(v.f*Math.PI/180)*Math.tan(d*Math.PI/180),L=c>=1?0:c<=-1?24:2*Math.acos(c)*12/Math.PI;
  return[['Dátum',dateOf(v.n),''],['Výška Slnka na poludnie',nf(Math.min(h,180-h),1)+' °','h = 90° − φ + δ, δ = '+nf(d,1)+' °'],['Dĺžka dňa (približne)',Math.floor(L)+' h '+Math.round((L%1)*60)+' min','bez vplyvu atmosféry, skutočný deň je o pár minút dlhší']]},
 draw(v){const d=SIM.obeh.dec(v.n),th=2*Math.PI*(v.n-172)/365,ex=170+130*Math.cos(th),ey=180+55*Math.sin(th),h=Math.min(90-v.f+d,180-(90-v.f+d));
  let s=`<rect width="640" height="360" fill="#0f1a3a"/><ellipse cx="170" cy="180" rx="130" ry="55" fill="none" stroke="#5c6bc0" stroke-dasharray="6 6"/><circle cx="170" cy="180" r="26" fill="#ffd54f"/>${tx(170,232,'Slnko',{a:'middle',fs:12,c:'#ffe082'})}`;
  s+=`<g transform="translate(${ex.toFixed(1)} ${ey.toFixed(1)})"><circle r="16" fill="#1e3a8a"/><path d="M0 -16A16 16 0 0 1 0 16z" fill="#42a5f5" transform="rotate(${(Math.atan2(180-ey,170-ex)*180/Math.PI).toFixed(1)})"/><path d="M-10.4 -23.9L10.4 23.9" stroke="#fff" stroke-width="2"/>${tx(-14,-28,'S',{a:'middle',fs:11,c:'#fff'})}</g>`;
  s+=tx(20,30,'Zemská os je stále naklonená rovnako (asi 23,4°)',{fs:12,fw:500,c:'#c5cae9'});
  s+=`<rect x="340" y="0" width="300" height="360" fill="#bfe3f7"/><rect x="340" y="290" width="300" height="70" fill="#8cc65f"/>`;
  const ox=420,R=170;if(h>0){const sx=ox+R*Math.cos(h*Math.PI/180),sy=290-R*Math.sin(h*Math.PI/180);s+=`<path d="M${ox} 290L${sx.toFixed(1)} ${sy.toFixed(1)}" stroke="#ffb300" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="18" fill="#ffd54f"/>`;const sh=Math.min(80,50/Math.tan(h*Math.PI/180));s+=`<path d="M${ox} 291H${(ox-sh).toFixed(1)}" stroke="#33691e" stroke-width="8" stroke-linecap="round"/>`}
  s+=`<path d="M${ox} 290v-50" stroke="#5d4037" stroke-width="6"/><circle cx="${ox}" cy="236" r="12" fill="#43a047"/>`+tx(630,320,'juh',{a:'end',fs:12})+tx(350,320,'sever',{fs:12})+tx(490,24,'Slnko na poludnie: '+nf(Math.max(h,0),0)+' °',{a:'middle',fs:14});
  if(h<=0)s+=tx(490,150,'Slnko nevyjde (polárna noc)',{a:'middle',fs:14,c:'#c62828'});
  return s}};
/* --- Časové pásma --- */
const WORLD640='M105 291l4 0-3 1-4-1zM144 288l4 0-3 1-4 0-3-1 3 0zM198 286l-2 3-5 0-3 0-1-2 3-1 2 1 0-3 3-2 1 2 2 1zM200 256l2 1 2 1-3 0-2 1-3-1-4-1-2-1-3-2 4 1 3 1 1-2 2-1 2 1zM216 251l-2 2-3-1 2-1 2 1zM578 233l3 0 3 0-1 2-2 3-2-2-2-3zM628 233l2 1-2 2-2 2-2 2-1 2-2 1-3-1-1-2 2-2 3-1 2-1 1-2 2-2zM630 224l2 2 2 1 3 0-1 3-2 1-1 2-2 1 1-2-3-2 2-2-1-3-2-2-1-2 2 1zM617 199l-3 0-2-3 2 1 2 2zM409 184l1 3-2 1 0 4-1 2-1 2-1 4-1 4-2 1-4-1-1-4 1-2 1-2-1-3 1-3 2-2 2-1 2-1 2-3zM575 184l1 2 2 1 1 2 1 3 2 3 3 1 1 4 2 2 2 1 2 2 0 3 1 2-1 4-1 4-2 2-1 3-1 2-1 2-4 1-2 1-2-1-3 1-2-1-3 0-1-2-1-2-2-1-3 0 1-2 1-3-1 2-2 1-2-1-2-2-2-1-3-1-3 0-2 1-4 0-2 1-2 2-3 0-3 0-2 1-2 1-3 0-2-1 1-2 0-3-1-2-1-3-1-2-1-2 0-3 0-3 1-2 2-1 2-1 3-1 2-1 3 0 1-2 1-2 2-2 2-1 2-2 2-1 3 1 2 1 1-3 1-2 4 0-2-2 3 1 4 1 2-1-1 3-1 2 1 2 3 1 2 1 2 1 2-1 1-3 0-3 0-3 1-2 1 2 1 2zM538 174l-2 2-3 0 2-1zM513 172l4 0 3 0 1 2 3 0 2 1-2 1-2-1-4 0-3-1-3 0-3-1-2-1 2-2 2 1zM590 170l-2 1-3 0 2-2 3-1zM552 165l1 2-2-1-4 0 3-1zM558 162l1 3 2 1 1-2 2-1 3 1 4 1 3 1 3 1 2 2 3 2 1 3 1 2 3 1 1 2-2-1-3 0-2-2-1-2-3 0-2 1-1 2-3-1-2-1-2-1-2 1 2-2-1-2-4-3-4-2-2 1-1-2 2-1-3-1-2-1 2-1 4 0zM543 157l-2 2-3 0-3 0-2 2 2 2 4-2-1 2 0 3 1 2-1 2-2-1-1-3-1 4-1-2-1-2 0-4 1-2 2-2 4 0 3-1zM549 158l-2 2 1 2-1-2-1-2 1-2 2 1zM508 170l-3-1-3-1-2-3-2-4-2-1-1-3-2-3-2-1-1-2 3 0 2 1 1 2 3 2 3 2 3 2 1 2 2 2 0 4zM530 157l2 1-3 1-2 4-1 4-3-1-4 0-2-1-1-2-2-2 0-3 1-2 3 1 1-2 2-1 2-2 2-2 2-1 3 1 2 1-2 2 0 3zM545 145l-1 4-3 0-1-3-2 1 1-2 3 0 1-2 2 1zM464 149l-2-1 0-3 2-1 1 3zM536 127l2 3-2 2 0 3 4 0 1 2-2-1-2-1-2 1-1-2-1-3 1-2 1-2zM191 125l3 0 2 1 3 1-3 0-3 2-2-1-3-1 3 0-2-2zM178 120l3 0 2 1 2 1 2 1-1 2-4 0-1-2-2-1-2-1-3-1-2 1-3 0 2-2 3 0 3 0zM348 92l-1 2-5-1 2-1zM571 94l-1 2-1 2-5 0-3 3-1-3-3 1-2 1-2 4-2-2 1-2 2-2 2-1 3-1 2 1 2-3 4-1 2-3 0-3 2-1 1 3-1 3zM576 81l3 2-3 1-4 0-1 2-2-2 2-1 1-3 2 1zM210 73l-3-1-2-1 3 1zM100 74l-3-1-3-1-2-1 2-1 2 1 2 1 2 1zM220 70l1 2 4 0-1 2 2-1 0 4-2-2-2 2-2-2-5 0 1-2 2-3 3-2zM575 70l2 3-2-1-2 3 2 2-2 1-1-3 1-3 0-3-1-4 2-1 1 2zM308 67l-3 1-3 0 2-2-1-2 2-1 2-1 3 1-1 3zM315 56l-2 2 2-1 1 2-2 1 2 1 2 2 2 2 3 1-1 2-1 2-5 0-2 1-3 0 1-2 0-3 3-1-1-2-3 0 1-2-2 1-1-3 1-2 3-1zM15 47l3 0 2 1-3 0-2-1zM169 43l2 1 2 1 2 1 3 1-5 0-3 0-2 1-3-1 2-2zM294 42l2 2-3 2-5 1-4 0-4-1-3-1 4-1-4-1 4-1 2 1 3-1 2 1 3-1zM407 87l2 1-1 2-1 2 2 2 4 1 3-1 0-3-2-1 0-3 2 1 0-3-2 1-1-2-2-1-2-2 2-1 2-1 2-1-2-1-2-1-2 1-2 1-2 1-2 2 2 1-1 2 2 2zM640 44l-2 1-3 0 2 1 1 2-3 1-5 1-4 2-3 1-3-1-4 2-3 0-3 1-2 1 2 2-2 2-1 2-2 1-1 2-2 1-1 2-2 1-2-4-1-3 1-3 2-1 3-1 3-2 3-2 3-2 1-2-3 1-4 2-2-2-4 1-5 3 2 1-4 0-3 0-3-1-2 1-5 0-6 0-6 4-7 4 3 0 3 1 3 0 2 2-1 3-1 5-3 2-3 4-2 2-4 2-2-1-2 1-2 1-1 3-3 1 1 2 2 2 0 4-2 1-2 1-1-2-1-2 2-1-2-1-2-1 1-2-2-1-3 1-3 1 1-2-3 0-3 1 1 3 2 1 2-1 3 0-3 2-2 2 1 2 2 3 1 2-1 2 1 2-1 2-2 2-1 2-2 2-3 2-2 1-2 1-3 1-2 1-3 2-1-2-2-1-3 2-2 2 1 3 2 2 3 3 0 3 0 3-3 3-2 1-2 2 0-3-2-1-2-1-1-2-3 0 1-2-2 2-1 3-1 3 2 1 1 2 2 1 2 2 1 3 1 3-1 2-2-1-2-2-1-2-1-2-1-3-1-2-2-1 1-3 1-2-1-3-1-3 0-3-4 1-3-1 1-2-2-3-2-3-1-2-2-2-1 2-3 0-2 1-1 2-3 1-2 2-1 2-2 1-2 2-2 1 1 2-1 4 0 3-2 1-1 2-3-1-1-2-1-3-1-2-1-3-1-2-1-4-1-2 0-4-2 1-4-2-2-3-2-2-4-1-3 0-3 0-3 0-2-1-3-2-4 1-2-1-2-1-3-2-1-3-3 1 1 4 2 2 1 2 2-1-1 2 2 1 3 0 3-2 1-2 0 3 2 2 3 1 1 2-2 3-1 2-2 1-2 1-2 2-3 0-1 2-2 1-3 1-2 1-2 1-3 0-2 1-2 1 0-3-1-2 0-3-2-2-1-3-2-1-1-2-1-2-1-2-2-2-1-2-2-3-1-2-1 2-2-2-1-2 1 4 2 3 2 3 2 4 1 2 1 4 2 3 1 2 3 2 2 2 2 1-1 2 2 2 3 0 3-1 3 0 2-1 2 1-1 2-1 4-1 2-2 3-3 4-2 1-3 2-3 4-2 2-2 2-1 2-1 3 1 2 0 3 1 2 1 3 0 4-1 4-2 1-2 1-2 2-2 2 0 3 0 3-1 3-3 1-1 3-1 3-2 2-2 2-2 2-2 2-2 1-3 0-3 0-3 1-2 1-2-1-2-1 0-4-2-3-1-2-1-2-1-3-1-4-1-3-1-2-1-2-2-3 0-4 1-2 1-3 1-2 0-3-1-2 0-4-1-2-2-3-2-2-2-3 1-2 0-4 0-3-2-1-3 0-2-1-2-2-3 0-3 0-3 1-2 2-2-1-3 0-4 1-4-1-2-1-2-2-2-1-1-2-1-2-2-1-1-2-2-1-1-2 0-3 1-3 0-3 0-3-1-2 1-2 1-3 1-2 1-2 2-1 1-2 2-1 2-1 2-2 0-4 2-2 3-2 1-3 3 1 3 0 3 0 2-1 3-1 3 0 3-1 4 0 4 0 3 0-1 2-1 3 2 2 3 1 4 1 3 2 4 1 2-1 1-3 4 0 2 1 2 1 4 0 2 1 3-1 3 1 3 0 2-2 1-3 1-2 0-3-4 1-4-1-2 1-3-1-3-2-1-3 1-2 3 0 4-1 3-1 2-1 3 0 3 2 4 0 4-1-1-2-2-1-2-2-4-1 3-2 2-2-3 0-2 1-3 1 3 1-2 1-3 1-2-2 2-1-4 0-3 1-2 1-1 3 0 3 2 1-3 0-2 2-1-2-4 1-1 3 2 1-2 1-1 2-2-2-1-2-1-2-2-1 1-2-2-2-3-1-3-2-2-1-2-1-1 2 2 2 3 2 2 1 2 1 2 1-3 0 1 2-2 2-1-2-2-2-2-1-2-1-2-1-2-3-2-1-2 1-2 1-4 0-3 1-1 3-3 0-1 2-1 3-2 1-1 2-4 0-2 1-2-2-2 1-2-1-1-2 1-3 0-3-1-2 3-2 2 1 4 0 5 0 1-5-2-2-4-1 2-2 3 1 1-2 4-1 1-2 3 0 2-3 3-1 3-1 1-2-1-3 3-1 2-1-1 2-1 2 1 2 3 1 3 0 5-1 2-1 2 1 2-1 3 0-1-2 1-2 2-1 1 2 2-2-2-2 3-1 4 0 4-1-2-1-3 1-3 0-3 1-3-2-1-3 3-2 4-2 1-2-3 0-3 0-1 2-3 2-3 1-2 3 2 1 0 3-2 1-1 3-3 1-3 2-1-2-1-2-1-3-2-1-3 2-2 1-3-1-1-2 0-4 2-1 4-2 4-2 3-2 4-4 3-1 5-2 4-1 3 0 3-1 3 0 3-1 6 2-3 0 2 1 5 1 5 0 7 2 1 2-2 1-3 1-8-2 2 2 2 3 2-2 4 1 5-3 3 1 1-2-2-3 5 1-1 2 4 0 4-2 6-1 2 1 2-1 3 0 3 0 2 1 2-2-2-1 6 0 2 1 7 2-1-2-2-3 3-2 2-2 5 1-1 2 1 2 2 3-1 2-3 2 4-1 2-1 0-3-2-1 1-2-2-1 3-1 1-2 0 3 2 1-1-2 3 0 4-1 3 1-2-1 3-2 5 0 3 0 1-3 5 0 5-1 5 0 6-1 3 0 2-1 5-1 3 0-3 1 4 0 2 1 5 0 4 0 2 1-3 2-4 1 3 1 2-1 1 2 3-1 6 0 8 1 4-1 3 0 3 1-1 2 3 1 2 1 2-2 3 1 3 0 3 0 5 0-2-2 3-1 16 2 6 2 7 0 4 0 1 2 2 1 2-1 4 0 3 0 3 0 3 2 3-1-2-1 7 0 3 0 6 1 2 7zM0 37l4 2 5 2 5 0 4 2-5 1-2 2-4-1-2-1-3-1-2 1 0-7zM150 37l-4 0-3 0 2-2 2 1zM159 36l2 1 3 1 1 3 2-2 1-3 5 0 3 1-2 2 2 1-4 2-3 0-2 1-2 1-2 2-3 0-1 2-5 2-2 2 0 3 3 2 1 2 2-1 4 1 3 1 2 1 2 1 3 0 2 3 1 2 3 2 2-2-1-3 2-2 2-1 1-2-1-2-3-2 3-1-1-2-1-3 4 0 4 0 4 2 3 0 1 4 3 2 2-1 2-2 3 0 2 3 2 2 2 2 4 1 2 2 2 1-1 3-2 1-5 2-3 0-4 0-4 0-2 1-2 1-2 2-2 2 4-3 4-1 2-1 2 1-2 2 1 3 3 1 3-1 1-2 1 2-2 2-3 1-4 2-2-1 3-3-2 1-4 1-2 1-3 2 1 2-3 1-3 0 3 0-2 1-2 1-1 2-2 3-1-2 1 2 0 3-3 2-2 1-3 2-2 2 0 3 2 2 1 3-1 3-2-1-1-2-1-2-2-3-3 0-2-1-3 0-2 1-3 1-2-1-3 0-3 2-2 1-1 3 0 3-1 3 1 3 1 3 2 2 2 1 2-1 3-1 2-1 1-2 3-1 3 0-1 2-1 2-1 2 0 3 2 1 3 0 3 0 1 2-1 3 0 3 1 2 2 2 3 0 2-1 2 1 2 1 2-2 1-2 2-1 3-1 2-1-1 2 1 4 1-2 1-2 1-2 2 2 2 1 3 1 3 0 2-1 3 1 1 3 3 1 1 2 2 1 3 1 3 0 4 2 1 2 1 3 0 3 4 0 3 2 3 1 1 2 2-1 3 1 3 0 3 2 2 2 3 0 1 3 0 4-4 4-1 2-2 1 0 5-1 3-1 4-1 2-1 2-2 2-4 1-4 1-2 1-1 2-1 4-1 2-2 3-2 1-2 3-2 2-2 1-4-1-2-1 2 3 1 2-2 3-2 1-4 0-2 2-1 2-3 0-1 2 3 0-3 2-1 3-3 1 2 3 1 2-2 1-2 2-2 1 1 2-2 1-2 1-1 2-2-1-2-1-2-1-1-3 0-3 2-4-1-2 1-3 2 1 1-4-2 2-1-3 1-3 0-3 1-2 1-3 1-3 1-2 0-3 0-4 1-2 0-3 1-4 0-4 0-3-2-3-4-3-3-2-2-2-1-3-2-4-2-3-1-2-2-2-1-3 2-2 1-2-2-1 1-2 1-2 2-1 1-3 2-2-1-3 0-3-1-2-2-1-2 1 1 2-2-1-2-1-3 0-1-2-2-1-1-2-1-2-2-1-2-1-3-1-3-1-2-2-2-1-3 1-3-1-3-1-2-1-2-1-3-1-3-1-1-2 1-2-1-2-2-2-2-2-2-1-1-2-2-3-2-1-2-2-1-3-2-1 0 3 2 2 2 3 2 2 1 2 1 2 1 2-2-2-2-1-1-2-2-2-3-1 2-1-1-2-2-2-2-2-1-3-2-1-3-1-1-2-3-4-2-2-1-3 0-3 0-3 1-3-1-2-1-3 3 1 2 1-1-2-4-3-5-1-1-2-2-2-2-3-3-2-2-3-3-1-3 0-2-1-4-2-4-1-3 0-3 0-3-1-2 1-2 1-4 1 1-3 2-1-3 1-4 2 0 3-4 1-3 2-3 1-3 1-3 1-3 0 2-1 3-1 3-1 3-1 2-1 1-3-2 1-3-1-3 1-1-2-3 0-2-1-1-2 1-2 2-1 3-1 2-1-3-1-4 0-3 0-3-2 3 0 4-1 5 0-2-1-3-1-2-1-2-1 4-1 2-1 2-1 5-1 5-1 2 1 5 0 3 1 6 0 3 0 4 0 2 1 6 0 2 1 2 1 2-1 2-1 3 0 5-1 3 1 4 0 3-1 2 1 3 0 3 1 4 0 2 1 2-1 3 1-3 1 3 1 5-1 3 1 2-1 2-1 3 0 2 1 5 1 2-1 3 0 4 0 3 0-1-3-3-1 1-2 2-1 4 1 2 2zM117 30l3 0 3 1 2-1 3 3-1-3 4 0 2 1 1 2 3 2 3 1-3 0 2 1-4 0-3 0-6 1-5 0-3-1-3 0-4-1 2-1 5 0-5 0-3 0 4-2-3 0-3 0 1-2 6-1zM184 30l-3 0-2 1-3-1 5-1zM166 30l2 1 6-2 3 2 3 0 6 1 2 1 4 0 6 2 3 2-3 1 4 1 3 0 2 2 3 0-4 3-5-2-2 1 2 1 2 1 2 2-1 2-2-1-4-1 2 1 2 1-4 0-4-1-2-1-2-1-3-1-5 1-2-1 2-1 3 0 4 0 2-4-4-2-4 0-2-2-6 0-6 0-4-1-3 0 1-2-3 0 1-3 2-1 4 0zM142 29l5 0 1 2-3 2-3-1-4-1 3 0-2-1zM575 30l-6 0 4-1zM154 31l-2 1-3-2 3-2 4 0 3 1-3 1zM106 33l-5 1-5-2 2-2 2-1-2-1 6 0 7 0 2 1-5 2-2 1zM588 27l-5 0-3-1 4 0zM578 26l-8 1-3 0-3-1 3-1 5 0zM145 24l0 3-4 0-3-1 2-2 5 0zM128 25l4 0-1 2-6 0-5 1-2-1 3-1-8 1-2-1 2-1 2-1 5 1 3 1 3 0-2-2 3 0zM422 34l-7 0-3-1 1-2 4-2 2-2 4-1 6-2 6 0 3-1 3 0-6 2-6 1-5 2-3 2-2 1zM152 23l2 1 3 0 3 1 4 1 5-1 4 0 3 0 2 1-4 2-2-1-5 1-4 0-3 0-4-1-1-2-2-1-4 0zM113 22l-1 2-5 1-3 0 1-2 3-1 3 0zM124 22l-3 0-3 0 2-1 5 0zM364 22l-4 0-3 0 4-1zM125 20l-2 1-3 0 2-1zM150 21l-3 1-2-1 2-1 3 1zM142 21l-5 0-4 0 2-1-3-1 4 0 5 1zM507 21l-10 0 3-2 3 0 4 1zM352 18l6 2-4 0-1 2-3 1-2 1-4-2-4-2-1-2 4 0 4 0 3 0zM365 17l4 1-3 1-5 0-5 0-3-1-2-1 5 0 3 0zM411 17l-4 0-2 1-2-1-3 0 3-1 3 0 3 0 3 1zM498 20l-4 0-5-1-3 0-4-2 5-1 4 0 3 0 4 2zM165 18l2 1-5 2-3 0-4 0-2-1-2-1-2-1 2-2 5 0 5 1 3 0zM198 12l5 0 4 1 3 0-4 1-5 1 3 0-5 1-2 1-4 1-3 0-7 1 3 0-2 1-2 2-4 1 3 0-4 2-5-1-5 0-3 0-3 0 3-1 5-1-2-1-3 0 4-1-2-2 4-1 2 1 2-1-4 0-6 0-3-1-3-1 2-1 5 0 3-1 4 1 4-2 3 0 5 0 7 0 3 0zM272 12l11 1-3 1-7 0-10 0 7 0 6 1 3-1 2 1-2 1 4-1 9-1 5 1-6 2-7 0 4 1-2 1-1 3 2 1-3 0-3 1 4 1-2 1 3 2-4 0 2 1-3 1-3 0 2 1-3 0 4 2-3 2-3-2-2 2 5 0-2 2-5 1-6 1-3 1-3 1-4 2-3 0-3 1-1 2-4 3-1 4-3 0-2-1-4 0-2-1-1-2-3-2-1-3-2-2 1-4 3-1-4 0-2-1 2-2 4 1-3-2-4 0 1-2-3-2-2-2-2-1-5-1-4 0-4 0-5 0-2-1-3-1 5 0 3-1-7 0-4-1 7-1 6-1-4-1 2-1 6-1 2-1 4-1 5 0 6 0 6-1 5 1 6 1-4-1 6-2 6 0 2-1 7 0z';
const CITY=[['Los Angeles',-118,34,-8,7,14],['New York',-74,41,-5,7,-6],['Rio de Janeiro',-43,-23,-3,7,-6],['Londýn',0,51.5,0,-7,-8,1],['Bratislava',17,48,1,6,16],['Moskva',37.6,55.7,3,7,-8],['Dubaj',55,25,4,-7,14,1],['Dillí',77,28.6,5.5,7,14],['Peking',116,40,8,-7,-8,1],['Tokio',140,35.7,9,-4,20,1],['Sydney',151,-34,10,-7,-8,1]];
const hm=x=>{const d=Math.floor(x/24);x=((x%24)+24)%24;return String(Math.floor(x)).padStart(2,'0')+':'+String(Math.round((x%1)*60)).padStart(2,'0')+(d>0?' (+1 deň)':d<0?' (−1 deň)':'')};
SIM.pasma={p:[{k:'t',n:'Čas v Bratislave',s:'',u:'',min:0,max:23.5,step:.5,v:12,fmt:x=>hm(x)}],
 out:v=>CITY.map(([n,,,o])=>[n,hm(v.t-1+o),'UTC'+(o>=0?'+':'−')+Math.floor(Math.abs(o))+(o%1?':30':'')]),
 draw(v){const utc=v.t-1,sub=(12-utc)*15;let s=`<rect width="640" height="360" fill="#a9d4ef"/><g transform="translate(0 0)">`;
  if(typeof WORLD640==='string')s+=`<path d="${WORLD640}" fill="#8cc65f" stroke="#6a9e45" stroke-width=".6"/>`;
  for(let L=-180;L<=180;L+=15)s+=`<path d="M${((L+180)/360*640).toFixed(1)} 0V320" stroke="#ffffff" stroke-opacity=".45" stroke-dasharray="3 4"/>`;
  for(let x=0;x<640;x+=4){const L=x/640*360-180;let dl=((L-sub+540)%360)-180;if(Math.abs(dl)>90)s+=`<rect x="${x}" y="0" width="4" height="320" fill="#0d1b3e" opacity=".42"/>`}
  for(const[n,lo,la,o,dx,dy,end]of CITY){const x=(lo+180)/360*640,y=(90-la)/180*320;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${n==='Bratislava'?'#e53935':'#fff'}" stroke="#16214d" stroke-width="2"/>`+tx(x+dx,y+dy,n+' '+hm(utc+o).slice(0,5),{fs:11,fw:700,c:'#0d1b3e',a:end?'end':'start',extra:' paint-order="stroke" stroke="#fff" stroke-width="3"'})}
  return s+`</g><rect y="320" width="640" height="40" fill="#fbfdff"/>`+tx(8,345,'Tmavé: noc. Slnko práve stojí najvyššie nad poludníkom '+nf(Math.abs(((sub+540)%360)-180),0)+'° '+(((sub+540)%360)-180>=0?'v. d.':'z. d.'),{fs:12,fw:500,c:'#55608a'})}};
/* --- Lineárna funkcia --- */
SIM.linear={p:[{k:'k',n:'Smernica',s:'k',u:'',min:-3,max:3,step:.5,v:1},{k:'q',n:'Posun',s:'q',u:'',min:-5,max:5,step:1,v:2}],
 out(v){const f=x=>v.k*x+v.q;return[['Predpis',`y = ${nf(v.k,1)}x ${v.q<0?'−':'+'} ${nf(Math.abs(v.q),0)}`,''],['Priesečník s osou y','[0; '+nf(v.q,1)+']',''],['Priesečník s osou x',v.k===0?(v.q===0?'celá os x':'nemá'):'['+nf(-v.q/v.k,2)+'; 0]','y = 0 ⇒ x = −q : k'],['Funkcia je',v.k>0?'rastúca':v.k<0?'klesajúca':'konštantná',''],['Tabuľka',[-2,-1,0,1,2].map(x=>`${x} → ${nf(f(x),1)}`).join(', '),'x → y']]},
 draw(v){return`<rect width="640" height="360" fill="#fbfdff"/>`+plot({x:170,y:20,w:320,h:320,xr:[-6,6],yr:[-6,6],nx:12,ny:12,lines:[{p:[[-6,-6*v.k+v.q],[6,6*v.k+v.q]],c:'#1e88e5'}],pts:[[0,v.q,'#e53935'],...(v.k?[[-v.q/v.k,0,'#2e7d32']]:[]),...[-2,-1,1,2].map(x=>[x,v.k*x+v.q,'#1e88e5',4])]})+tx(500,40,'červený: [0; q]',{fs:12,c:'#c62828'})+tx(500,60,'zelený: priesečník s x',{fs:12,c:'#2e7d32'})}};
/* --- Pravdepodobnosť --- */
const DIE=(x,y,n,s=34)=>{const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];return`<rect x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" rx="6" fill="#fff" stroke="#16214d" stroke-width="2"/>`+P.map(([a,b])=>`<circle cx="${x+a*s*.27}" cy="${y+b*s*.27}" r="${s*.08}" fill="#16214d"/>`).join('')};
SIM.pravd={p:[{k:'m',n:'Pokus',opts:[['hod kockou',0],['súčet dvoch kociek',1],['hod mincou',2]],v:0,reset:true}],
 init:st=>{st.c={};st.n=0;st.last=null},
 roll(st,v,N){for(let i=0;i<N;i++){const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6),r=v.m===0?a:v.m===1?a+b:(Math.random()<.5?'hlava':'znak');st.c[r]=(st.c[r]||0)+1;st.n++;st.last=v.m===1?[a,b]:v.m===0?[a]:[r]}},
 act:[['Hoď 1-krát',(st,v)=>SIM.pravd.roll(st,v,1)],['10-krát',(st,v)=>SIM.pravd.roll(st,v,10)],['100-krát',(st,v)=>SIM.pravd.roll(st,v,100)],['1 000-krát',(st,v)=>SIM.pravd.roll(st,v,1000)],['Vynulovať',st=>SIM.pravd.init(st)]],
 keys:v=>v.m===0?[1,2,3,4,5,6]:v.m===1?[2,3,4,5,6,7,8,9,10,11,12]:['hlava','znak'],
 th:(v,k)=>v.m===0?1/6:v.m===1?(6-Math.abs(7-k))/36:.5,
 out(v,st){const ev=v.m===0?6:v.m===1?7:'hlava',c=st.c[ev]||0,lab=v.m===0?'šestka':v.m===1?'súčet 7':'hlava';return[['Počet pokusov',nf(st.n,0),''],[`Relatívna početnosť (${lab})`,st.n?nf(c/st.n*100,1)+' %':'–',`${c} z ${st.n}`],['Teoretická pravdepodobnosť',nf(SIM.pravd.th(v,ev)*100,1)+' %',v.m===0?'1 : 6':v.m===1?'6 : 36':'1 : 2']]},
 draw(v,st){const K=SIM.pravd.keys(v),w=440/K.length,mx=Math.max(.2,...K.map(k=>st.n?(st.c[k]||0)/st.n:0),...K.map(k=>SIM.pravd.th(v,k)))*1.15;let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=plot({x:60,y:30,w:440,h:270,xr:[0,K.length],yr:[0,mx],nx:1,ny:5,yl:'relatívna početnosť'});
  K.forEach((k,i)=>{const f=st.n?(st.c[k]||0)/st.n:0,h=f/mx*270,th=SIM.pravd.th(v,k)/mx*270;s+=`<rect x="${60+i*w+w*.15}" y="${300-h}" width="${w*.7}" height="${h}" fill="#42a5f5"/><path d="M${60+i*w+w*.08} ${300-th}h${w*.84}" stroke="#e53935" stroke-width="3" stroke-dasharray="6 4"/>`+tx(60+i*w+w/2,318,String(k),{fs:13,a:'middle'})});
  s+=tx(60,345,'modré: výsledky pokusov, červená čiarka: teoretická pravdepodobnosť',{fs:12,fw:500,c:'#55608a'});
  if(st.last){if(v.m===2)s+=`<circle cx="570" cy="90" r="34" fill="#ffd54f" stroke="#c49000" stroke-width="3"/>`+tx(570,96,st.last[0],{a:'middle',fs:14});else st.last.forEach((n,i)=>{s+=DIE(550+i*46,90,n)})}
  return s+tx(570,150,'posledný hod',{a:'middle',fs:12,fw:500,c:'#55608a'})}};
/* --- Priama a nepriama úmernosť --- */
SIM.umernost={p:[{k:'d',n:'Úmernosť',opts:[['priama: cena rožkov',0],['nepriama: čas práce',1]],v:0},{k:'c',n:'Cena 1 rožka',s:'k',u:'€',min:.1,max:.5,step:.05,v:.15,show:v=>v.d===0},{k:'w',n:'Práca 1 robotníka',s:'k',u:'h',min:12,max:48,step:6,v:24,show:v=>v.d===1},{k:'x',n:'Počet (rožkov / robotníkov)',s:'x',u:'',min:1,max:12,step:1,v:4}],
 f:(v,x)=>v.d===0?v.c*x:v.w/x,
 out(v){const y=SIM.umernost.f(v,v.x);return v.d===0?[['Cena',nf(y,2)+' €',`y = k · x = ${nf(v.c,2)} € · ${v.x}`],['Podiel y : x',nf(y/v.x,2)+' €','pri priamej úmernosti je stále rovnaký'],['Keď x zdvojnásobíme','aj y sa zdvojnásobí','']]:[['Čas práce',nf(y,2)+' h',`y = k : x = ${nf(v.w,0)} h : ${v.x}`],['Súčin x · y',nf(y*v.x,0)+' h','pri nepriamej úmernosti je stále rovnaký'],['Keď x zdvojnásobíme','y klesne na polovicu','']]},
 draw(v){const ys=Array.from({length:12},(_,i)=>SIM.umernost.f(v,i+1)),m=niceMax(Math.max(...ys));const line=[];for(let x=v.d?1:0;x<=12;x+=.25)line.push([x,SIM.umernost.f(v,x)]);
  let s=`<rect width="640" height="360" fill="#fbfdff"/>`+plot({x:60,y:30,w:380,h:280,xr:[0,12],yr:[0,m],nx:12,ny:5,xl:v.d?'počet robotníkov':'počet rožkov',yl:v.d?'čas (h)':'cena (€)',lines:[{p:line,c:'#90caf9',w:2,dash:1}],pts:ys.map((y,i)=>[i+1,y,i+1===v.x?'#e53935':'#1e88e5',i+1===v.x?8:5])});
  s+=`<rect x="470" y="30" width="150" height="${24*7+8}" fill="#fff" stroke="#c4cfe3"/>`+tx(490,50,'x',{fs:13})+tx(560,50,'y',{fs:13});
  for(let i=0;i<6;i++){const x=[1,2,3,4,6,12][i];s+=tx(490,76+i*24,String(x),{fs:13,fw:500,c:x===v.x?'#c62828':'#16214d'})+tx(560,76+i*24,nf(SIM.umernost.f(v,x),2),{fs:13,fw:500,c:x===v.x?'#c62828':'#16214d'})}
  return s}};
/* --- Dvojková sústava --- */
SIM.bin={p:[{k:'n',n:'Číslo',s:'',u:'',min:0,max:255,step:1,v:13}],
 click(v,el){const b=el.closest('[data-bit]');if(!b)return false;v.n^=1<<+b.dataset.bit;return true},
 out(v){const bits=v.n.toString(2).padStart(8,'0'),parts=[...bits].map((b,i)=>b==='1'?2**(7-i):0).filter(Boolean);return[['Dvojkový zápis',bits,'8 bitov = 1 bajt'],['Desiatkový zápis',String(v.n),parts.length?parts.join(' + '):'0'],['Znak v tabuľke ASCII',v.n>=33&&v.n<=126?'„'+String.fromCharCode(v.n)+'“':v.n===32?'medzera':'netlačiteľný znak','napríklad 65 je A']]},
 draw(v){let s=`<rect width="640" height="360" fill="#fbfdff"/>`+tx(320,40,'Ťuknite na žiarovku a zapnite alebo vypnite bit.',{a:'middle',fs:14,fw:500,c:'#55608a'});
  for(let i=0;i<8;i++){const b=7-i,on=(v.n>>b)&1,x=60+i*72;s+=`<g data-bit="${b}" style="cursor:pointer"><rect x="${x-30}" y="70" width="60" height="190" rx="10" fill="${on?'#fff8e1':'#eceff1'}" stroke="#90a4ae" stroke-width="2"/><circle cx="${x}" cy="120" r="24" fill="${on?'#ffd54f':'#cfd8dc'}" stroke="${on?'#ffb300':'#90a4ae'}" stroke-width="3"/>${tx(x,200,String(on),{a:'middle',fs:34,fw:800,c:on?'#e65100':'#90a4ae'})}${tx(x,245,String(2**b),{a:'middle',fs:14,c:'#55608a'})}</g>`}
  return s+tx(320,300,'= '+v.n,{a:'middle',fs:30,fw:800})}};
/* --- Svetlo a tieň (1. stupeň) --- */
SIM.tien={p:[{k:'t',n:'Čas dňa',s:'',u:'',min:6,max:18,step:1,v:9,fmt:x=>x+':00'}],
 out(v){const h=60*Math.sin(Math.PI*(v.t-6)/12);const L=h<3?'veľmi dlhý':h<25?'dlhý':h<45?'stredný':'krátky';return[['Slnko je',v.t<11?'ráno nízko na východe':v.t<=13?'okolo poludnia najvyššie':'večer nízko na západe',''],['Tieň je',L,'čím nižšie je Slnko, tým dlhší je tieň'],['Tieň smeruje',v.t<12?'na západ (od Slnka)':v.t===12?'na sever':'na východ (od Slnka)','tieň je vždy na opačnej strane ako svetlo']]},
 draw(v){const a=Math.PI*(v.t-6)/12,h=60*Math.sin(a),sx=320-260*Math.cos(a),sy=280-230*Math.sin(Math.max(a,.05)),sun=h>0;
  let s=`<rect width="640" height="360" fill="${v.t<8||v.t>16?'#ffd9a8':'#bfe3f7'}"/><rect y="280" width="640" height="80" fill="#8cc65f"/><path d="M60 280A260 230 0 0 1 580 280" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8"/>`;
  s+=`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="26" fill="#ffd54f" stroke="#ffb300" stroke-width="3"/>`;
  const L=Math.min(300,90/Math.tan(Math.max(h,6)*Math.PI/180)),dir=v.t<12?1:v.t>12?-1:0;
  s+=dir?`<path d="M320 284L${(320+dir*L).toFixed(1)} 284" stroke="#3e5f2a" stroke-width="16" stroke-linecap="round" opacity=".75"/>`:`<ellipse cx="320" cy="288" rx="22" ry="7" fill="#3e5f2a" opacity=".75"/>`;
  s+=`<g transform="translate(320 280)"><rect x="-6" y="-90" width="12" height="90" fill="#8d6e63"/><circle cy="-110" r="34" fill="#43a047"/></g>`+tx(40,330,'východ',{fs:14})+tx(600,330,'západ',{a:'end',fs:14})+tx(320,350,'juh je pred nami',{a:'middle',fs:12,fw:500,c:'#33691e'});
  return s}};
/* --- Klavír a tóny (stupnica, notový zápis) --- */
const CLEF='M434 -2Q464 103 464 170Q464 223 427 257Q390 291 337 291Q287 291 250 262Q213 232 213 190Q213 160 234 134Q254 107 284 107Q313 107 332 128Q350 150 350 178Q350 240 280 240Q298 268 338 268Q353 268 368 264Q384 259 401 248Q418 237 428 214Q439 190 439 157Q439 136 411 6Q389 12 356 12Q259 12 190 -60Q120 -132 120 -232Q120 -267 132 -303Q143 -339 158 -366Q172 -394 200 -428Q229 -463 248 -484Q268 -504 303 -539Q280 -621 280 -689Q280 -779 313 -840Q346 -900 379 -900Q389 -900 402 -887Q414 -874 426 -851Q438 -828 446 -790Q455 -753 455 -710Q455 -551 342 -447L368 -329Q384 -332 397 -332Q458 -332 500 -282Q542 -233 542 -162Q542 -44 434 -2ZM426 -746Q426 -801 394 -801Q358 -801 333 -748Q308 -695 308 -630Q308 -588 321 -557Q359 -580 392 -640Q426 -699 426 -746ZM498 -128Q498 -183 466 -216Q434 -249 383 -249L428 -23Q498 -52 498 -128ZM407 -17 361 -247Q334 -241 312 -214Q289 -187 289 -158Q289 -143 295 -128Q301 -114 310 -104Q318 -94 327 -86Q336 -78 342 -74Q348 -71 348 -71L340 -66Q307 -75 278 -106Q248 -137 248 -184Q248 -231 278 -270Q307 -310 343 -323L325 -430Q168 -299 168 -177Q168 -104 223 -55Q278 -6 348 -6Q365 -6 407 -17Z';
const KEYS=[[60,'c1','do'],[62,'d1','re'],[64,'e1','mi'],[65,'f1','fa'],[67,'g1','sol'],[69,'a1','la'],[71,'h1','si'],[72,'c2','do']];
const BKEYS=[[61,'cis1',0],[63,'dis1',1],[66,'fis1',3],[68,'gis1',4],[70,'ais1',5]];
const keyName=m=>{const w=KEYS.find(k=>k[0]===m),b=BKEYS.find(k=>k[0]===m);return w?w[1]+' ('+w[2]+')':b?b[1]:''};
SIM.klavir={p:[{k:'i',n:'Nástroj',opts:[['klavír','klavir'],['xylofón','xylofon'],['zvonkohra','zvonkohra'],['zobcová flauta','zobcova'],['husle','husle'],['gitara','gitara']],v:0},{k:'l',n:'Popisky klávesov',opts:[['do, re, mi',0],['c, d, e',1],['bez popisiek',2]],v:0}],
 init:st=>{st.seq=[];st.hi=null},
 hit(st,v,m){sndNote(v.i,m,0,.7,.85);st.hi=m;st.seq.push(m);if(st.seq.length>16)st.seq.shift()},
 play(st,v,notes,bpm=110){sndStop();const b=60/bpm;sndMelody(v.i,notes.map(m=>[m,1]),bpm);notes.forEach((m,i)=>setTimeout(()=>{if(!st._alive?.())return;st.hi=m;st._p?.()},(i*b+.05)*1000));setTimeout(()=>{st.hi=null;st._p?.()},(notes.length*b+.2)*1000)},
 act:[['▶ Prehrať, čo som zahral',(st,v)=>{if(st.seq.length)SIM.klavir.play(st,v,st.seq.slice())}],['Stupnica C dur',(st,v)=>{st.seq=KEYS.map(k=>k[0]);SIM.klavir.play(st,v,st.seq)}],['Kukučka (sol – mi)',(st,v)=>{st.seq=[67,64,67,64];SIM.klavir.play(st,v,st.seq,80)}],['Vymazať',st=>{st.seq=[];st.hi=null}]],
 press(v,st,t){const k=t.closest?.('[data-m]');if(!k)return false;SIM.klavir.hit(st,v,+k.dataset.m);return true},
 out(v,st){const m=st.seq.at(-1);return[['Posledný tón',m?keyName(m):'–','ťuknite na kláves'],['Frekvencia',m?nf(hzOf(m),1)+' Hz':'–','vyšší tón = viac kmitov za sekundu'],['Zahrané tóny',nf(st.seq.length,0),'najviac 16, potom sa staré mažú']]},
 draw(v,st){let s=`<rect width="640" height="360" fill="#fbfdff"/>`;const Y=i=>100-i*6,X0=92;
  for(let j=0;j<5;j++)s+=`<path d="M20 ${88-j*12}H620" stroke="#55608a" stroke-width="1.4"/>`;
  s+=`<path d="${CLEF}" transform="translate(16 83) scale(.074)" fill="#16214d"/>`;
  st.seq.forEach((m,i)=>{const w=KEYS.findIndex(k=>k[0]===m),b=BKEYS.find(k=>k[0]===m),idx=w>=0?w:b[2],x=X0+i*32,y=Y(idx),on=i===st.seq.length-1;
   if(idx===0)s+=`<path d="M${x-13} ${Y(0)}h26" stroke="#55608a" stroke-width="1.4"/>`;
   s+=`<ellipse cx="${x}" cy="${y}" rx="7.500" ry="5.600" transform="rotate(-20 ${x} ${y})" fill="${on?'#e5376b':'#16214d'}"/>${idx>=6?`<path d="M${x-6.600} ${y+1}v36"`:`<path d="M${x+6.600} ${y-1}v-36"`} stroke="${on?'#e5376b':'#16214d'}" stroke-width="1.6"/>`;
   if(b)s+=tx(x-16,y+5,'♯',{fs:15,c:on?'#e5376b':'#16214d'})});
  if(!st.seq.length)s+=tx(330,60,'Tu sa zapíšu tóny, ktoré zahráte.',{a:'middle',fs:14,fw:500,c:'#55608a'});
  const kw=75,x0=20,y0=150,h=190;
  KEYS.forEach(([m,a,b],i)=>{const on=st.hi===m;s+=`<g data-m="${m}" style="cursor:pointer"><rect x="${x0+i*kw}" y="${y0}" width="${kw-3}" height="${h}" rx="6" fill="${on?'#ffe1ea':'#fff'}" stroke="#16214d" stroke-width="2"/>`+(v.l<2?tx(x0+i*kw+kw/2-1.5,y0+h-16,v.l===0?b:a,{a:'middle',fs:17,fw:700,c:on?'#b0124f':'#16214d'}):'')+'</g>'});
  BKEYS.forEach(([m,a,i])=>{const on=st.hi===m,x=x0+(i+1)*kw-24;s+=`<g data-m="${m}" style="cursor:pointer"><rect x="${x}" y="${y0}" width="45" height="115" rx="5" fill="${on?'#e5376b':'#16214d'}"/>`+(v.l===1?tx(x+22.5,y0+100,a,{a:'middle',fs:11,fw:600,c:'#fff'}):'')+'</g>'});
  return s}};
/* --- Rytmus a takt (bicie nástroje) --- */
const RROW=[['bubon','Bubon','#e5376b'],['drievka','Paličky','#f08a24'],['triangel','Triangel','#1f86e8'],['tlesk','Tlieskanie','#2f9a4e']];
const tempoName=b=>b<66?'largo (veľmi pomaly)':b<76?'adagio (pomaly)':b<108?'andante (krokom)':b<120?'moderato (mierne)':'allegro (rýchlo)';
SIM.rytmus={p:[{k:'m',n:'Takt',opts:[['2/4',2],['3/4',3],['4/4',4]],v:2,reset:true},{k:'b',n:'Tempo',s:'',u:'dôb za minútu',min:50,max:160,step:2,v:96},{k:'d',n:'Dynamika (sila)',opts:[['piano – potichu',.35],['mezzoforte – stredne',.7],['forte – nahlas',1]],v:1}],
 init:(st,v)=>{const bar=(v?.m||4)*2;st.g=RROW.map(()=>Array(16).fill(0));st.g[0][0]=st.g[0][bar]=1;for(let i=0;i<bar*2;i+=2)st.g[1][i]=1;st.on=false;st.pos=-1},
 cols:v=>v.m*4,
 start(st,v){const c=sndCtx();if(!c)return;st.on=true;st.pos=-1;let step=0,next=c.currentTime+.08;const id=++SIM.rytmus.run;
  const tick=()=>{if(id!==SIM.rytmus.run||!st.on||!st._alive?.()){st.on=false;return}const vv=st._v||v,N=SIM.rytmus.cols(vv),dt=60/vv.b/2;
   while(next<c.currentTime+.12){const k=step%N;RROW.forEach(([f],r)=>{if(st.g[r][k])DRUM[f](c,next,vv.d*(k%(vv.m*2)===0?1:.75))});const at=k;setTimeout(()=>{if(st.on){st.pos=at;st._p?.()}},Math.max(0,(next-c.currentTime)*1000));next+=dt;step++}
   setTimeout(tick,25)};tick()},
 run:0,
 act:[['▶ Hrať / ■ zastaviť',(st,v)=>{if(st.on){st.on=false;st.pos=-1}else SIM.rytmus.start(st,v)}],['Vzor: pochod',(st,v)=>{st.g=RROW.map(()=>Array(16).fill(0));for(let i=0;i<16;i++){if(i%(v.m*2)===0)st.g[0][i]=1;if(i%2===0)st.g[1][i]=1}}],
  ['Vzor: hra na telo',(st,v)=>{st.g=RROW.map(()=>Array(16).fill(0));for(let i=0;i<16;i+=2)st.g[3][i]=1;st.g[2][0]=1;st.g[2][v.m*4-2]=1;st.g[3][v.m*4-1]=1}],['Vymazať',st=>{st.g=RROW.map(()=>Array(16).fill(0))}]],
 press(v,st,t){const k=t.closest?.('[data-c]');if(!k)return false;const [r,c]=k.dataset.c.split(',').map(Number);st.g[r][c]=st.g[r][c]?0:1;if(st.g[r][c]){const a=sndCtx();if(a)DRUM[RROW[r][0]](a,a.currentTime+.01,v.d)}return true},
 out(v,st){st._v=v;return[['Takt',v.m_n,v.m===2?'1 ťažká a 1 ľahká doba (pochod, polka)':v.m===3?'1 ťažká a 2 ľahké doby (valčík)':'1 ťažká, 3 ľahšie doby'],['Tempo',nf(v.b,0)+' dôb za minútu',tempoName(v.b)],['Jedna doba trvá',nf(60/v.b,2)+' s','60 s : počet dôb za minútu']]},
 draw(v,st){const N=SIM.rytmus.cols(v),L=120,W=(620-L)/N,top=60,rh=62;let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=tx(20,32,`Takt ${v.m_n} · ${nf(v.b,0)} dôb za minútu · ${v.d_n.split(' – ')[0]}`,{fs:15});
  for(let k=0;k<N;k++){const x=L+k*W,beat=k%2===0,bar=k%(v.m*2)===0;s+=`<rect x="${x}" y="${top-6}" width="${W}" height="${rh*4+12}" fill="${st.pos===k?'#ffe9a8':bar?'#eef2fb':'transparent'}"/>`;
   if(beat)s+=tx(x+W/2,top+rh*4+26,String(k/2%v.m+1),{a:'middle',fs:13,fw:700,c:bar?'#b0124f':'#55608a'});else s+=tx(x+W/2,top+rh*4+26,'a',{a:'middle',fs:11,fw:500,c:'#9aa3c0'});
   if(bar&&k)s+=`<path d="M${x} ${top-10}V${top+rh*4+8}" stroke="#16214d" stroke-width="2.500"/>`}
  RROW.forEach(([f,n,col],r)=>{const y=top+r*rh;s+=tx(20,y+rh/2+5,n,{fs:15});for(let k=0;k<N;k++){const x=L+k*W,on=st.g[r][k];
   s+=`<g data-c="${r},${k}" style="cursor:pointer"><rect x="${x+3}" y="${y+6}" width="${W-6}" height="${rh-12}" rx="8" fill="${on?col:'#fff'}" stroke="${on?col:'#c4cfe3'}" stroke-width="2"/>${on?`<circle cx="${x+W/2}" cy="${y+rh/2}" r="${Math.min(9,W/4)}" fill="#fff" opacity=".85"/>`:''}</g>`}});
  return s+tx(L,350,'ťuknite na políčko: zapne alebo vypne úder · čísla sú doby, „a“ je druhá polovica doby',{fs:12,fw:500,c:'#55608a'})}};
/* --- Sluch: počuteľné tóny človeka a zvierat --- */
const fOf=k=>20*1000**(k/100);
const EARS=[['človek (dieťa)',20,20000],['človek (dospelý, 50 rokov)',20,12000],['pes',67,45000],['mačka',48,85000],['netopier',2000,110000],['slon',16,12000],['delfín',75,150000]];
SIM.sluch={p:[{k:'k',n:'Frekvencia tónu',s:'f',u:'Hz',min:0,max:100,step:1,v:50,fmt:k=>nf(Math.round(fOf(k)),0)+' Hz'},{k:'A',n:'Hlasitosť',s:'',u:'',min:.02,max:.2,step:.02,v:.08,fmt:a=>a<.09?'potichu':a<.15?'stredne':'nahlas'}],
 act:[['▶ Prehrať tón (2 s)',(st,v)=>{const c=sndCtx();if(!c)return;sndStop();sndTone(c,c.currentTime+.02,2,{f:fOf(v.k),vol:v.A,a:.15,r:.3})}],['■ Zastaviť',()=>sndStop()]],
 out(v){const f=fOf(v.k),who=EARS.filter(e=>f>=e[1]&&f<=e[2]).map(e=>e[0].replace(/ \(.*/,''));return[['Frekvencia',nf(Math.round(f),0)+' Hz',f<1000?'nízky alebo stredný tón':f<5000?'vysoký tón':'veľmi vysoký tón'],['Druh zvuku',f<20?'infrazvuk':f>20000?'ultrazvuk':'počuteľný zvuk','človek počuje asi 20 Hz až 20 000 Hz'],['Kto ho počuje',[...new Set(who)].join(', ')||'nikto z grafu','podľa grafu (približné hranice)']]},
 draw(v){const x0=200,x1=620,lx=f=>x0+(Math.log10(f)-1)/(Math.log10(200000)-1)*(x1-x0);let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=`<rect x="${x0}" y="20" width="${lx(20)-x0}" height="290" fill="#eef2fb"/><rect x="${lx(20000)}" y="20" width="${x1-lx(20000)}" height="290" fill="#fdf0f4"/>`+tx((x0+lx(20))/2,38,'infra',{a:'middle',fs:11,c:'#55608a'})+tx((lx(20000)+x1)/2,38,'ultrazvuk',{a:'middle',fs:12,c:'#b0124f'})+tx((lx(20)+lx(20000))/2,38,'počuteľný zvuk (pre človeka)',{a:'middle',fs:12,c:'#2f9a4e'});
  [10,100,1000,10000,100000].forEach(f=>{s+=`<path d="M${lx(f)} 46V310" stroke="#dde4f2"/>`+tx(lx(f),328,f>=1000?nf(f/1000,0)+' kHz':f+' Hz',{a:'middle',fs:11,fw:500,c:'#55608a'})});
  EARS.forEach(([n,a,b],i)=>{const y=60+i*36;s+=tx(20,y+17,n,{fs:13})+`<rect x="${lx(a)}" y="${y+4}" width="${lx(b)-lx(a)}" height="18" rx="9" fill="${['#e5376b','#f08a24','#8e5bd6','#1f86e8','#16214d','#7a5233','#1fa39a'][i]}" opacity=".85"/>`});
  const X=lx(fOf(v.k));return s+`<path d="M${X} 46V312" stroke="#e53935" stroke-width="3"/><circle cx="${X}" cy="46" r="6" fill="#e53935"/>`+tx(320,350,'približné hranice sluchu; vysoké tóny nad 15 000 Hz niektoré reproduktory neprehrajú',{a:'middle',fs:11,fw:500,c:'#55608a'})}};
/* --- Digitálny zvuk: vzorkovanie a bity --- */
const VZ_NOTES=[60,64,67,72,76,72,67,64,60];
function vzRender(rate,bits){const R=44100,dur=VZ_NOTES.length*.28+.4,n=Math.floor(R*dur),x=new Float32Array(n);
 VZ_NOTES.forEach((m,j)=>{const f=hzOf(m),t0=Math.floor(j*.28*R);for(let i=0;i<R*.6&&t0+i<n;i++){const t=i/R,e=Math.exp(-t*5)*Math.min(1,i/80);x[t0+i]+=.32*e*(Math.sin(2*Math.PI*f*t)+.5*Math.sin(4*Math.PI*f*t)+.25*Math.sin(6*Math.PI*f*t))}});
 if(rate<R||bits<16){const hold=R/rate,L=2**(bits-1);let v=0;for(let i=0;i<n;i++){if(i%hold<1||Math.floor(i/hold)!==Math.floor((i-1)/hold))v=Math.max(-L,Math.min(L-1,Math.round(x[i]*L)))/L;x[i]=v}}return x}
SIM.vzorky={p:[{k:'r',n:'Vzorkovacia frekvencia (vzorky za sekundu)',opts:[['44 100 Hz (CD)',44100],['22 050 Hz',22050],['8 000 Hz (telefón)',8000],['4 000 Hz',4000],['2 000 Hz',2000]],v:0},{k:'b',n:'Bitová hĺbka',opts:[['16 bitov',16],['8 bitov',8],['4 bity',4],['2 bity',2]],v:0}],
 act:[['▶ Prehrať melódiu v tejto kvalite',(st,v)=>{const c=sndCtx();if(!c)return;sndStop();const x=vzRender(v.r,v.b),b=c.createBuffer(1,x.length,44100);b.copyToChannel(x,0);const s=c.createBufferSource(),g=c.createGain();g.gain.value=.8;s.buffer=b;s.connect(g).connect(SND.out);s.start();sndKeep(s)}],
  ['▶ Originál (44 100 Hz, 16 bitov)',()=>{const c=sndCtx();if(!c)return;sndStop();const x=vzRender(44100,16),b=c.createBuffer(1,x.length,44100);b.copyToChannel(x,0);const s=c.createBufferSource();s.buffer=b;s.connect(SND.out);s.start();sndKeep(s)}]],
 out(v){const B=v.r*v.b/8*60;return[['Vzoriek za sekundu',nf(v.r,0),'koľkokrát za sekundu počítač zmeria zvuk'],['Úrovní hlasitosti',nf(2**v.b,0),`2 na ${v.b}, toľko rôznych hodnôt má jedna vzorka`],['Najvyšší zachytený tón',nf(v.r/2,0)+' Hz','polovica vzorkovacej frekvencie'],['Veľkosť 1 minúty (mono)',B>=1e6?nf(B/1e6,1)+' MB':nf(B/1e3,0)+' kB',`${nf(v.r,0)} · ${v.b} b : 8 · 60 s`]]},
 draw(v){const x0=40,w=580,y0=170,A=110,T=.005,f=440,sig=t=>.62*Math.sin(2*Math.PI*f*t)+.28*Math.sin(2*Math.PI*3*f*t+.6),L=2**(v.b-1);let s=`<rect width="640" height="360" fill="#fbfdff"/><path d="M${x0} ${y0}H${x0+w}" stroke="#c4cfe3"/>`;
  if(v.b<=4)for(let q=-L;q<L;q++)s+=`<path d="M${x0} ${y0-q/L*A}H${x0+w}" stroke="#eef2fb"/>`;
  let d='';for(let i=0;i<=w;i+=2){const t=i/w*T;d+=(i?'L':'M')+(x0+i)+' '+(y0-sig(t)*A).toFixed(1)}s+=`<path d="${d}" fill="none" stroke="#9aa3c0" stroke-width="2" stroke-dasharray="5 4"/>`;
  const N=Math.round(v.r*T);let st='',pts='';for(let j=0;j<=N;j++){const t=j/v.r,X=x0+t/T*w,q=Math.max(-L,Math.min(L-1,Math.round(sig(t)*L)))/L,Y=y0-q*A,X2=Math.min(x0+w,x0+(t+1/v.r)/T*w);st+=(j?'L'+X.toFixed(1)+' '+Y.toFixed(1):'M'+X.toFixed(1)+' '+Y.toFixed(1))+'L'+X2.toFixed(1)+' '+Y.toFixed(1);if(N<=60)pts+=`<path d="M${X.toFixed(1)} ${y0}V${Y.toFixed(1)}" stroke="#1f86e8" stroke-width="1.200" opacity=".5"/><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3.500" fill="#1f86e8"/>`}
  s+=pts+`<path d="${st}" fill="none" stroke="#e5376b" stroke-width="2.500"/>`;
  return s+tx(x0,34,'sivá čiarkovaná: skutočný zvuk · červená: čo si zapamätá počítač',{fs:13})+tx(x0,330,`výsek 5 milisekúnd tónu 440 Hz · ${N} vzoriek`+(v.b<=4?` · ${2**v.b} úrovní`:''),{fs:12,fw:500,c:'#55608a'})}};
/* --- vykreslenie podoby Simulácia --- */
function simForm(d,c){
 const E=SIM[d.type];if(!E)return el('p',{class:'warn'},'Táto simulácia v aplikácii zatiaľ nie je.');
 const lv=c.level,v={},st={},shown=new Set();let tc=0,playing=false,raf=0,prev=0;const t0=performance.now();
 const setOpt=(p,i)=>{v[p.k]=p.opts[i][1];v[p.k+'_i']=i;v[p.k+'_n']=p.opts[i][0]};
 const reset=()=>{for(const p of E.p){const s=d.set?.[p.k];if(p.opts)setOpt(p,s!=null?s:p.v);else v[p.k]=s!=null?s:p.v}for(const k of Object.keys(st))delete st[k];E.init?.(st,v);st._p=()=>paint();st._alive=()=>root.isConnected;tc=E.clock?(d.set?.t??E.clock.v??0):0;shown.clear()};reset();
 const fig=el('div',{class:'simfig'}),outs=el('dl',{class:'simout'});
 const tNow=()=>E.clock?tc:(performance.now()-t0)/1000;
 const draw=()=>{fig.innerHTML=`<svg viewBox="0 0 640 360" role="img" aria-label="${(d.title||'Simulácia').replace(/[<>&"]/g,'')}">${E.draw(v,st,tNow())}</svg>`};
 const outRows=()=>{const rows=E.out(v,st,tNow());outs.replaceChildren(...rows.flatMap(([a,b,f],i)=>{const hid=c.hide&&!shown.has(i)&&!c.sheet;
  const dd=el('dd',{},hid?el('button',{type:'button',class:'simq',onclick(){shown.add(i);outRows()}},'? Odkryť'):c.hide&&c.sheet?el('span',{class:'blank'}):el('b',{},b),f&&!(c.hide&&c.sheet)?el('small',{},f):null);return[el('dt',{},a),dd]}))};
 const ctrls=[];
 const paint=()=>{draw();outRows();ctrls.forEach(x=>x())};
 const root=el('div',{class:'dg sim'});
 const intro=lv===4?(d.e||d.intro):d.intro;if(intro)root.append(el('p',{class:'simintro'},intro));
 if(c.sheet){
  draw();outRows();
  root.append(el('div',{class:'simgrid'},fig,el('div',{class:'simctl'},el('h4',{},'Nastavené hodnoty'),el('ul',{},E.p.filter(p=>!p.show||p.show(v)).map(p=>el('li',{},p.n+': '+(p.opts?v[p.k+'_n']:(p.fmt?p.fmt(v[p.k]):nf(v[p.k],2)+(p.u?' '+p.u:'')))))),el('h4',{},'Výsledky'),outs)));
 }else{
  const ctl=el('div',{class:'simctl'});
  for(const p of E.p){let box;
   if(p.opts){const seg=el('div',{class:'simseg',role:'group','aria-label':p.n},p.opts.map((o,i)=>el('button',{type:'button',onclick(){setOpt(p,i);if(p.reset)E.init?.(st,v);paint()}},o[0])));
    box=el('div',{class:'simp'},el('span',{class:'simlab'},p.n),seg);ctrls.push(()=>{seg.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===v[p.k+'_i'])));box.hidden=p.show?!p.show(v):false})}
   else{const out=el('output',{}),inp=el('input',{type:'range',min:p.min,max:p.max,step:p.step,value:v[p.k],'aria-label':p.n,oninput(){v[p.k]=+inp.value;paint()}});
    box=el('div',{class:'simp'},el('label',{},el('span',{},p.n+(p.s?' '+p.s:'')),out),inp);
    ctrls.push(()=>{out.textContent=p.fmt?p.fmt(v[p.k]):nf(v[p.k],2)+(p.u?' '+p.u:'');if(+inp.value!==v[p.k])inp.value=v[p.k];box.hidden=p.show?!p.show(v):false})}
   ctl.append(box)}
  const loop=now=>{if(!root.isConnected){cancelAnimationFrame(raf);return}const dt=Math.min(.1,(now-(prev||now))/1000);prev=now;
   if(playing){tc=Math.min(E.clock.max,tc+dt*(E.clock.speed||1));if(tc>=E.clock.max){playing=false;playB.textContent='Spustiť'}}
   E.tick?.(st,v,dt);if(playing||E.live)paint();if(playing||E.live)raf=requestAnimationFrame(loop);else prev=0};
  const go=()=>{cancelAnimationFrame(raf);prev=0;raf=requestAnimationFrame(loop)};
  let playB=null;
  if(E.clock){const tin=el('input',{type:'range',min:0,max:E.clock.max,step:E.clock.max/200,value:tc,'aria-label':'Čas',oninput(){tc=+tin.value;playing=false;playB.textContent='Spustiť';paint()}}),tout=el('output',{});
   playB=el('button',{type:'button',class:'btn main',onclick(){if(playing){playing=false;playB.textContent='Spustiť'}else{if(tc>=E.clock.max)tc=0;playing=true;playB.textContent='Zastaviť';go()}}},'Spustiť');
   ctl.prepend(el('div',{class:'simp simclock'},el('label',{},el('span',{},'Čas'),tout),tin,el('div',{class:'simbtns'},playB,el('button',{type:'button',class:'btn',onclick(){tc=0;playing=false;playB.textContent='Spustiť';paint()}},'Na začiatok'))));
   ctrls.push(()=>{tout.textContent=nf(tc,1)+' '+E.clock.u;tin.value=tc})}
  if(E.act)ctl.append(el('div',{class:'simbtns'},E.act.map(([n,f])=>el('button',{type:'button',class:'btn',onclick(){f(st,v);paint();if(E.live||E.tick)go()}},n))));
  ctl.append(el('div',{class:'simbtns'},el('button',{type:'button',class:'linkbtn',onclick(){playing=false;if(playB)playB.textContent='Spustiť';reset();paint();go()}},'Pôvodné hodnoty')));
  if(E.click)fig.addEventListener('click',e=>{if(E.click(v,e.target))paint()});
  if(E.press)fig.addEventListener('pointerdown',e=>{if(E.press(v,st,e.target)){e.preventDefault();paint()}});
  paint();root.append(el('div',{class:'simgrid'},fig,el('div',{class:'simside'},ctl,el('div',{class:'simres'},el('h4',{},'Výsledky'),outs))));
  if(E.live||E.tick)requestAnimationFrame(()=>go());
 }
 const tasks=(d.tasks||[]).filter(x=>vis(x,lv));
 if(tasks.length)root.append(el('div',{class:'simtasks'},el('h4',{},'Úlohy na skúmanie'),el('ol',{},tasks.map(x=>{const q=lv===4?(x.e||x.q):x.q;
  if(c.sheet)return el('li',{},q,c.hide?el('div',{class:'lines'},el('i',{}),el('i',{})):el('div',{class:'ans'},x.a));
  const ans=el('div',{class:'ans',hidden:true},x.a);return el('li',{},el('span',{},q),' ',el('button',{type:'button',class:'linkbtn',onclick(ev){ans.hidden=!ans.hidden;ev.currentTarget.textContent=ans.hidden?'Riešenie':'Skryť riešenie'}},'Riešenie'),ans)}))));
 if(d.note)root.append(el('p',{class:'simnote'},d.note));
 return root}
