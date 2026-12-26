// Set "Classico": ogni funzione disegna un fotogramma (t = 0..1, i = numero fotogramma)
const B=require('./base');const {RD,GR,TAU,sin,cos,cl,seg,eio,eo,bump,mix,f,shake,clydePath,discord,BL,W,mic,band,cups,slashed}=B;
const HDR='M22 52V92M22 72H45M45 52V92M60 52V92M60 52H68C82 52 87 60 87 72S82 92 68 92H60M102 92V52H112C126 52 126 74 112 74H102M112 74L123 92';
const P1='#B266FF',PB='#4F3D66',P2='#7D51A8';
const BG='#0B0E14';
const sm7=c=>`<rect x="50" y="20" width="44" height="47" rx="18" fill="${c}"/><path d="M54 73H90V89a7 7 0 0 1-7 7H61a7 7 0 0 1-7-7Z" fill="${c}"/><path d="M41 77V93a14 14 0 0 0 14 14H89a14 14 0 0 0 14-14V77M72 107V122" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
module.exports={
pc(t){
  const A='#B266FF',B='#7D51A8';
  const sh=t*56; // tracciato che scorre, periodo = 56
  let d='';for(let i=-1;i<3;i++){const x=i*56-sh+34;d+=`${i<0?'M':'L'}${f(x)} 66h14l5-11 8 21 6-14 3 4h20`}
  const led=(k)=>f(.3+.7*(sin(TAU*(t*2+k))*.5+.5));
  return `<rect width="144" height="144" fill="#4F3D66"/>
  <clipPath id="s"><rect x="31" y="45" width="50" height="41" rx="4"/></clipPath>
  <g clip-path="url(#s)"><path d="${d}" stroke="${A}" stroke-width="4.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>
  <rect x="27" y="41" width="58" height="49" rx="8" fill="none" stroke="${A}" stroke-width="7.5"/>
  <path d="M56 92v11M40 105h32" stroke="${A}" stroke-width="8" stroke-linecap="round"/>
  <rect x="94" y="37" width="28" height="72" rx="7" fill="${B}"/>
  <g stroke="#D9B3FF" stroke-width="4.5" stroke-linecap="round"><path d="M102 50h12" opacity="${led(0)}"/><path d="M102 60h12" opacity="${led(.33)}"/></g>
  <g transform="translate(108 91) rotate(${f(t*720)})"><circle r="10" fill="#4F3D66"/><g fill="#D9B3FF">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M0 0C-4-3-4-8 1-8.5 4-7 3-3 0 0Z"/>`).join('')}</g></g>`},

 screenshot(t){
  const c=t<.46?eio(seg(t,.34,.44)):1-eo(seg(t,.48,.66)); // 1 = chiuso
  const fr=eio(seg(t,.12,.32))*(1-eio(seg(t,.72,.92)));
  const fl=t<.44?0:(1-eo(seg(t,.45,.72)))*(t>=.44?1:0);
  const g=mix(0,7,fr), s=1-.05*bump(t,.40,.56);
  const x0=17+g,x1=127-g,y0=22+g,y1=122-g,q=15;
  const cor=`M${x0} ${y0+q}V${y0}H${x0+q}M${x1-q} ${y0}H${x1}V${y0+q}M${x1} ${y1-q}V${y1}H${x1-q}M${x0+q} ${y1}H${x0}V${y1-q}`;
  const hex=(r,ro)=>'M'+[0,1,2,3,4,5].map(i=>`${f(r*cos(i*TAU/6+ro))} ${f(r*sin(i*TAU/6+ro))}`).join('L')+'Z';
  const body=fl*.95;
  const ink=`rgb(${[0,0,0].map(()=>Math.round(238*(1-body))).join()})`;
  return `<defs><radialGradient id="r"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect width="144" height="144" fill="#000"/><circle cx="72" cy="74" r="80" fill="url(#r)" opacity="${f(fl)}"/>
  <path d="${cor}" fill="none" stroke="#fff" stroke-opacity="${f(mix(.4,1,fr))}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(72 74) scale(${f(s)}) translate(-72 -74)">
  <path d="M43 55h12l6-9h22l6 9h12a6 6 0 0 1 6 6v33a6 6 0 0 1-6 6H43a6 6 0 0 1-6-6V61a6 6 0 0 1 6-6Z" fill="#fff" fill-opacity="${f(body)}" stroke="#EEE" stroke-width="6" stroke-linejoin="round"/>
  <g transform="translate(72 77)"><circle r="14.5" fill="none" stroke="${ink}" stroke-width="4"/><path d="${hex(Math.max(.01,10.5*(1-c)),c*1.6+Math.PI/6)}" fill="${ink}"/></g></g>`},

 playpause(t){
  const env=Math.min(eio(seg(t,.06,.2)),1-eio(seg(t,.74,.9)));
  const beat=Math.pow(Math.max(0,cos(TAU*t*6)),4)*env;
  const h=(p,n)=>mix(52,22+42*(sin(TAU*(n*t+p))*.5+.5),env);
  const h1=h(.1,5),h2=h(.55,7),A='#B266FF',B='#8A5ABA';
  const s=1+.09*beat;
  const bar=(x,H)=>`<rect x="${x}" y="${f(72-H/2)}" width="11" height="${f(H)}" rx="5.5" fill="${B}"/>`;
  return `<rect width="144" height="144" fill="#4F3D66"/>
  <g transform="translate(51 72) scale(${f(s)}) translate(-51 -72)"><path d="M36 49v46l37-23Z" fill="${A}" stroke="${A}" stroke-width="9" stroke-linejoin="round"/></g>${bar(88,h1)}${bar(106,h2)}`},

 rec(t,i){
  const v=Math.floor(i/5)%3; let seed=v*97+5;
  const j=(a=1.1)=>{seed=(seed*16807+11)%2147483647;return (seed%1000/1000-.5)*2*a};
  const P=(pts,w=6.5)=>{const q=pts.map(([x,y])=>[x+j(),y+j()]);let d=`M${f(q[0][0])} ${f(q[0][1])}`;
    for(let k=1;k<q.length;k++)d+=`L${f(q[k][0])} ${f(q[k][1])}`;return `<path d="${d}" stroke-width="${f(w+j(.4))}"/>`};
  const C=(p)=>{const q=p.map(([x,y])=>[x+j(),y+j()]);let d=`M${q[0].map(f).join(' ')}`;for(let k=1;k+2<q.length;k+=3)d+=`C${q.slice(k,k+3).map(z=>z.map(f).join(' ')).join(' ')}`;return `<path d="${d}" stroke-width="6.5"/>`};
  const pu=(cos(TAU*t*2)*.5+.5), r=mix(8.5,11.5,pu), k=(t*2)%1;
  return `<rect width="144" height="144" fill="#CBCBCB"/><g fill="none" stroke="#0B0B0B" stroke-linecap="round" stroke-linejoin="round">
  ${P([[21,49],[10,50],[11,75],[10,101],[22,100]],7)}${P([[123,49],[134,50],[133,75],[134,101],[122,100]],7)}
  ${P([[27,90],[27,63]])}${C([[27,63],[43,57],[46,72],[28,76]])}${P([[31,76],[43,90]])}
  ${P([[65,62],[52,63],[53,90],[66,89]])}${P([[53,76],[63,75]])}
  ${C([[89,66],[82,57],[73,66],[73,76],[73,88],[82,94],[90,86]])}</g>
  <circle cx="110" cy="76" r="${f(mix(10,18,eo(k)))}" fill="none" stroke="#F00" stroke-width="3" opacity="${f(.55*(1-k))}"/>
  <circle cx="110" cy="76" r="${f(r)}" fill="#F00"/>`},

 discord_mic_attivo(t){
  const w=(k)=>{const p=((t*2-k*.17)%1+1)%1;return f(.18+.82*Math.pow(sin(Math.PI*cl(p/.75)),2))};
  const s=1+.035*sin(TAU*t*2);
  return discord(BL,t,`<g transform="translate(72 72) scale(${f(s)}) translate(-72 -72)">${mic}</g>
  <g ${W} stroke-width="6"><path d="M36 48a26 26 0 0 0 0 26M108 48a26 26 0 0 1 0 26" opacity="${w(0)}"/><path d="M24 40a44 44 0 0 0 0 42M120 40a44 44 0 0 1 0 42" opacity="${w(1)}"/></g>`)},
 discord_mic_mutato:t=>discord(RD,t,slashed(t,mic,'m')),
 discord_audio_attivo(t){
  const r=5*sin(TAU*t*2),b=Math.pow(Math.max(0,cos(TAU*t*4)),3);
  const bars=[[63,3,.1],[72,5,.4],[81,4,.75]].map(([x,n,p])=>{const h=8+22*(sin(TAU*(n*t+p))*.5+.5);return `<rect x="${x-2.75}" y="${f(88-h/2)}" width="5.5" height="${f(h)}" rx="2.75" fill="#fff"/>`}).join('');
  return discord(BL,t,`<g transform="rotate(${f(r)} 72 96)">${band}${cups(2.5*b)}</g>${bars}`)},
 discord_audio_mutato:t=>discord(RD,t,slashed(t,band+cups(0),"h",5,17)),
 discord_stream_off(t){
  const o=eio(seg(t,.3,.48)),n=eo(seg(t,.5,.72)); const x=t<.49?o*62:-62*(1-n), pre=-4*bump(t,.18,.34);
  const y=-Math.abs(x)*.12;
  return discord(BL,t,`<rect x="30" y="33" width="84" height="58" rx="9" fill="#fff"/><path d="M72 92v14M54 108h36" ${W} stroke-width="8"/>
  <clipPath id="c"><rect x="30" y="33" width="84" height="58" rx="9"/></clipPath><g clip-path="url(#c)"><g transform="translate(${f(x+pre)} ${f(y)})"><path d="M55 77c0-13 7-20 19-20h6" fill="none" stroke="${BL}" stroke-width="8" stroke-linecap="round"/><path d="M78 44l16 13-16 13Z" fill="${BL}" stroke="${BL}" stroke-width="4" stroke-linejoin="round"/></g></g>`,[.82])},
 discord_stream_live(t){
  const ring=[0,.5].map(o=>{const k=(t*1+o)%1,g=mix(0,17,eo(k));return `<rect x="${f(30-g)}" y="${f(33-g)}" width="${f(84+2*g)}" height="${f(58+2*g)}" rx="${f(9+g)}" fill="none" stroke="#fff" stroke-width="4" opacity="${f(.6*(1-k))}"/>`}).join('');
  const a=k=>{const p=((t*2-k*.18)%1+1)%1;return f(.2+.8*Math.pow(sin(Math.PI*cl(p/.8)),2))};
  const arc=(r,o)=>{const c=r*cos(.8),s=r*sin(.8);return `<path opacity="${o}" d="M${f(72-c)} ${f(62-s)}A${r} ${r} 0 0 0 ${f(72-c)} ${f(62+s)}M${f(72+c)} ${f(62-s)}A${r} ${r} 0 0 1 ${f(72+c)} ${f(62+s)}"/>`};
  return discord(GR,t,`${ring}<rect x="30" y="33" width="84" height="58" rx="9" fill="#fff"/><path d="M72 92v14M54 108h36" ${W} stroke-width="8"/>
  <circle cx="72" cy="62" r="${f(6.5+.8*sin(TAU*t*2))}" fill="${GR}"/><g fill="none" stroke="${GR}" stroke-width="5.5" stroke-linecap="round">${arc(16,a(0))}${arc(27,a(1))}</g>`)},

indietro(t){
  const k=eio(seg(t,.12,.34)), out=eio(seg(t,.72,.9)); // la freccia si ridisegna: coda->punta
  const y=-7*bump(t,.34,.5)+3*bump(t,.5,.6);
  const len=78, off=len*(1-k), show=t<.12?0:1, base=t<.12||t>.9?1:0;
  const gh=.28;
  const L=`M96 98H68a8 8 0 0 1-8-8V52`,H=`M42 64L60 45L78 64`;
  const tail=base?0:off, head=base?1:eo(seg(t,.28,.38));
  return `<rect width="144" height="144" fill="#000"/><g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
  <g opacity="${gh}"><path d="${L}"/><path d="${H}"/></g><g transform="translate(0 ${f(y)})"><path d="${L}" stroke-dasharray="${len} 200" stroke-dashoffset="${f(tail)}" opacity="${tail>=len-.5?0:1}"/><path d="${H}" opacity="${f(head)}"/></g></g>`},
 valori_pc(t){
  // carico: sale a scatti, picco, ridiscende (ciclo chiuso)
  const v=cl(.42+.30*sin(TAU*t-1.2)+.10*sin(TAU*t*3)+.04*sin(TAU*t*5+1),.06,.97);
  const hx=(a,b,k)=>[1,3,5].map(i=>Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)));
  const st=[[0,'#35C9FF'],[.45,'#3EE58C'],[.7,'#FFC23D'],[1,'#FF4D4D']];
  const col=p=>{for(let i=1;i<st.length;i++)if(p<=st[i][0])return `rgb(${hx(st[i-1][1],st[i][1],(p-st[i-1][0])/(st[i][0]-st[i-1][0]))})`;return st[3][1]};
  const M=15,cx=72,cy=87;let s='';
  for(let i=0;i<M;i++){const p=i/(M-1),a=(-225+270*p)*Math.PI/180,on=cl(v*M-i);
   const L=(c,o)=>`<path d="M${f(cx+42*cos(a))} ${f(cy+42*sin(a))}L${f(cx+53*cos(a))} ${f(cy+53*sin(a))}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity="${o}"/>`;
   s+=L('#2A3140',1)+(on>0?L(col(p),f(on)):'')}
  const c=col(v),pins=[-10,0,10].map(k=>`M${72+k} 63v-1M${72+k} 111v1M48 ${87+k}h-1M96 ${87+k}h1`).join('');
  return `<defs><radialGradient id="q"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
  <rect width="144" height="144" fill="#0B0E14"/><circle cx="72" cy="87" r="46" fill="url(#q)" opacity="${f(.25+.75*v)}"/>${s}
  <path d="${pins}" stroke="#C9D3E0" stroke-width="5" stroke-linecap="round"/>
  <rect x="54" y="69" width="36" height="36" rx="6" fill="#161C27" stroke="#C9D3E0" stroke-width="5"/><rect x="64" y="79" width="16" height="16" rx="3" fill="${c}"/>`},
 uscita_cuffie(t){
  const r=4.5*sin(TAU*t*2),k=(t*2)%1,p=Math.pow(Math.max(0,cos(TAU*t*2)),3);
  return `<rect width="144" height="144" fill="${PB}"/><g transform="rotate(${f(r)} 66 116) translate(0 6)">
  <path d="M50 110V94C40 86 36 76 36 66C36 48 50 35 68 35C87 35 98 48 99 63L106 75c1 2 0 5-3 5h-4v10a8 8 0 0 1-8 8H83v12Z" fill="${P2}" stroke="${P2}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M64 35V54" stroke="${P1}" stroke-width="11"/>
  <circle cx="64" cy="67" r="${f(mix(14,31,eo(k)))}" fill="none" stroke="#D9B3FF" stroke-width="3.5" opacity="${f(.75*(1-k))}"/>
  <circle cx="64" cy="67" r="${f(11+1.5*p)}" fill="${PB}" stroke="${P1}" stroke-width="8"/><circle cx="64" cy="67" r="4" fill="${P1}"/></g>`},
 uscita_casse(t){
  const sp=(x,ph)=>{const b=Math.pow(Math.max(0,cos(TAU*(t*4+ph))),2),k=((t*4+ph)%1+1)%1;
   return `<g transform="translate(${x} ${f(-3*b)})"><rect x="-22" y="38" width="44" height="78" rx="9" fill="${P2}" stroke="${PB}" stroke-width="5"/>
   <circle cy="56" r="${f(6.5+.8*b)}" fill="${P1}"/><circle cy="89" r="${f(mix(12,18,eo(k)))}" fill="none" stroke="#D9B3FF" stroke-width="2.5" opacity="${f(.7*(1-k))}"/>
   <circle cy="89" r="${f(10.5+1.8*b)}" fill="${PB}" stroke="${P1}" stroke-width="7"/><circle cy="89" r="${f(2.5+1.8*b)}" fill="${P1}"/></g>`};
  return `<rect width="144" height="144" fill="${PB}"/>${sp(48,0)}${sp(95,.5)}`},
 task_manager(t){
  // 4 processi; il 2o impazzisce, diventa rosso e viene terminato; gli altri salgono
  const H=25,y0=28,grow=eio(seg(t,.12,.38)),kill=eo(seg(t,.46,.56)),up=eio(seg(t,.58,.74));
  const wob=(n,p,a)=>a*sin(TAU*(n*t+p));
  // a t=1 la riga i+1 occupa il posto i: larghezze e colori tornano uguali perche' sfumano verso il vicino
  const base=[52,38,60,44,38],bl=['#4CC2FF','#4CC2FF','#4CC2FF','#4CC2FF','#4CC2FF'];
  const to=[52,60,38,60,44],e=eio(seg(t,.74,.98));
  let s='';
  const row=(y,w,c,o,ic)=>`<g opacity="${f(o)}"><rect x="17" y="${f(y-8.5)}" width="17" height="17" rx="5" fill="${c}"/><rect x="42" y="${f(y-5.5)}" width="85" height="11" rx="5.5" fill="#222B3A"/><rect x="42" y="${f(y-5.5)}" width="${f(w)}" height="11" rx="5.5" fill="${c}"/>${ic||''}</g>`;
  const tgt=[52,38,60,44];
  for(let i=0;i<5;i++){
   if(i===1)continue;
   const slot=i-(i>1?up:0),fin=i>1?i-1:i;
   const w=mix(base[i],tgt[fin],e)+wob(2,i*.31,5)*(1-e)*seg(t,0,.1);
   const o=i===4?up:1; s+=row(y0+slot*H,w,'#4CC2FF',o)}
  if(t<.58){const r=grow,c=`rgb(${Math.round(mix(76,255,r))},${Math.round(mix(194,72,r))},${Math.round(mix(255,72,r))})`;
   const y=y0+H,sx=r>.9&&kill===0?1.8*sin(t*TAU*18):0;
   s+=`<g transform="translate(${f(sx+30*kill)} 0)">${row(y,mix(38,85,r),c,1-kill,r>.6?`<path d="M21.5 ${y-4}l8 8m0-8l-8 8" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity="${f(seg(r,.6,1))}"/>`:'')}</g>`}
  return `<rect width="144" height="144" fill="#0E131C"/>${s}`},
 show_desktop(t){
  const go=(a,b)=>eio(seg(t,a,b)); const x=-6*go(.1,.18)+12*go(.34,.43)-6*go(.6,.68);
  const bl=Math.max(bump(t,.24,.3),bump(t,.76,.82),bump(t,.84,.9)),o=1-.95*bl;
  const h=f(22*o);const eye=`M46 67Q72 ${f(67-22*o)} 98 67Q72 ${f(67+22*o)} 46 67Z`;
  return `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38BDFF"/><stop offset="1" stop-color="#FF8AD8"/></linearGradient><clipPath id="e"><path d="${eye}"/></clipPath></defs>
  <rect width="144" height="144" fill="url(#g)"/><rect x="33" y="41" width="78" height="52" rx="7" fill="none" stroke="#fff" stroke-width="7"/><path d="M61 103H83" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <g clip-path="url(#e)"><circle cx="${f(72+x)}" cy="67" r="6.5" fill="none" stroke="#fff" stroke-width="4.5"/></g><path d="${eye}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/>`},
 hdr_on(t){
  const o=-288*t,cs=['#FF5A5A','#FFC23D','#4FE08A','#3DB8FF','#B266FF','#FF5A5A'];
  const st=cs.map((c,i)=>`<stop offset="${i/5}" stop-color="${c}"/>`).join('');
  const b=.35+.2*sin(TAU*t*2);
  return `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="${f(o)}" y1="0" x2="${f(o+288)}" y2="0" spreadMethod="repeat">${st}</linearGradient></defs><rect width="144" height="144" fill="#000"/>
  <g fill="none" stroke="url(#g)" stroke-linecap="round" stroke-linejoin="round"><path d="${HDR}" stroke-width="26" opacity="${f(b*.35)}"/><path d="${HDR}" stroke-width="18" opacity="${f(b*.7)}"/></g>
  <path d="${HDR}" fill="none" stroke="#fff" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 114H120" stroke="url(#g)" stroke-width="6" stroke-linecap="round"/>`},
 hdr_off(t){
  const x=mix(-60,200,eio(seg(t,.2,.6)));
  return `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="${f(x-28)}" y1="0" x2="${f(x+28)}" y2="14"><stop offset="0" stop-color="#3A3A3A"/><stop offset=".5" stop-color="#777"/><stop offset="1" stop-color="#3A3A3A"/></linearGradient></defs><rect width="144" height="144" fill="#000"/>
  <path d="${HDR}" fill="none" stroke="url(#g)" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 114H120" stroke="#2A2A2A" stroke-width="6" stroke-linecap="round"/>`},

shure_acceso(t){
  const c='#35E57A',s=1+.02*sin(TAU*t*2);
  const bar=(d,n,p,H)=>{const h=f(6+H*(sin(TAU*(n*t+p))*.5+.5));return [72-d,72+d].map(x=>`<path d="M${x} ${f(46-h/2)}V${f(46+h/2)}"/>`).join('')};
  return `<rect width="144" height="144" fill="${BG}"/><g transform="translate(72 72) scale(${f(s)}) translate(-72 -72)">${sm7(c)}</g><g stroke="${c}" stroke-width="7" stroke-linecap="round">${bar(37,4,0,26)}${bar(52,3,.35,16)}</g>`},
 shure_spento:t=>`<rect width="144" height="144" fill="${BG}"/>${slashed(t,sm7('#FF4B4F'),'z',0,25).replaceAll('stroke="#fff"','stroke="#FF4B4F"')}`,
 cpu(t){
  // i core si caricano uno a uno, il chip va in surriscaldamento, trema, poi un'onda fredda lo riporta a riposo
  const ord=[4,1,6,2,8,3,0,5,7],mixc=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k))).join()})`;
  const IDLE=[34,50,72],BLUE=[76,194,255],RED=[255,72,72],GRAY=[201,211,224];
  const heat=eio(seg(t,.44,.56)),sx=t>.5&&t<.68?1.8*sin(t*TAU*20)*bump(t,.5,.68):0;
  const cool=r=>eio(seg(t,.66+r*.06,.76+r*.06));
  let s='';for(let i=0;i<9;i++){const r=Math.floor(i/3),c=i%3,at=.06+ord.indexOf(i)*.038,on=eo(seg(t,at,at+.07));
   const hot=mixc(BLUE,RED,heat).match(/\d+/g).map(Number),q=cool(r);
   const w=16+2.5*bump(t,at,at+.1);
   s+=`<rect x="${f(51+c*21-w/2)}" y="${f(37+r*21-w/2)}" width="${f(w)}" height="${f(w)}" rx="4" fill="${mixc(mixc(IDLE,hot,on).match(/\d+/g).map(Number),IDLE,q)}"/>`}
  const H=heat*(1-eio(seg(t,.68,.88))),rim=mixc(GRAY,RED,H);
  const wy=mix(14,106,seg(t,.64,.90)),wo=bump(t,.64,.90);
  const pins=[51,72,93].map(k=>`M${k} 14V8M${k} 102V108M28 ${k-14}H22M116 ${k-14}H122`).join('');
  return `<rect width="144" height="144" fill="#0E131C"/><g transform="translate(${f(sx)} 0)"><path d="${pins}" stroke="${rim}" stroke-width="7" stroke-linecap="round"/>
  <rect x="34" y="20" width="76" height="76" rx="11" fill="#161D2A" stroke="${rim}" stroke-width="6"/>${s}</g>
  <path d="M24 ${f(wy)}H120" stroke="#BFEAFF" stroke-width="4" stroke-linecap="round" opacity="${f(wo*.9)}"/>`},
 gpu(t){
  // il carico sale fino al rosso, le ventole accelerano, poi tutto si calma
  const mixc=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k))).join()})`;
  const up=eio(seg(t,.10,.42)),dn=eio(seg(t,.62,.90)),v=up*(1-dn),hot=eio(seg(v,.6,1));
  const C=mixc([178,102,255],[255,72,72],hot),sm=x=>x*x*(3-2*x);
  const ang=12*360/7*sm(seg(t,.14,.92)),sp=Math.max(0,sin(Math.PI*seg(t,.14,.92)));
  const sx=hot>.6?1.1*sin(t*TAU*20):0;
  const fan=x=>`<g transform="translate(${x} 68)"><circle r="23" fill="#0E131C"/><circle r="20" fill="${C}" opacity="${f(.35*sp)}"/><g transform="rotate(${f(ang)})" fill="${C}">${[...Array(7)].map((_,i)=>`<path transform="rotate(${f(i*360/7)})" d="M-2-5C-8-11-7-18-1-20.5C5-21 8-19 9-17C4-15 3-10 3-5Z"/>`).join('')}</g><circle r="6" fill="#C9D3E0"/></g>`;
  return `<rect width="144" height="144" fill="#0E131C"/><rect x="21" y="14" width="112" height="11" rx="5.5" fill="#222B3A"/><rect x="21" y="14" width="${f(mix(18,112,v))}" height="11" rx="5.5" fill="${C}"/>
  <g transform="translate(${f(sx)} 0)"><path d="M8 33H14V112" fill="none" stroke="#C9D3E0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="32" y="100" width="6" height="11" rx="2" fill="#FFC23D"/><rect x="42" y="100" width="40" height="11" rx="2" fill="#FFC23D"/>
  <rect x="18" y="36" width="116" height="64" rx="10" fill="#1C2433" stroke="#C9D3E0" stroke-width="5"/>${fan(49)}${fan(103)}</g>`},

};

// ---- Versioni nuove ----
const G=require('./glifi');
const con=(sec,fn)=>Object.assign(fn,{sec});
const sfondo=c=>`<rect width="144" height="144" fill="${c}"/>`;
const X=module.exports;
X.pc=con(5,t=>sfondo('#4F3D66')+G.faccia(t,{ac:'#B266FF',fg:'#EAD6FF',schermo:'#2A1F3A',blu:'#1277D9'}));
// spostato in basso: in alto c'e' il titolo F9
X.rec=con(4,t=>sfondo('#150D12')+`<g transform="translate(0 9)">${G.rec(t,{ac:'#FF3B41',traccia:'#43222A'})}</g>`);
X.show_desktop=con(4,t=>`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38BDFF"/><stop offset="1" stop-color="#FF8AD8"/></linearGradient></defs>${sfondo('url(#g)')}`+
  G.desktop(t,{fg:'#fff',carta:'#fff',w1:'#7C5CFF',w2:'#FF5C8A',w3:'#1FB6FF',cielo1:'#2B3A8C',cielo2:'#FF9E7A',monte:'#4B3B8F',colle:'#2B2560',barra:'#17143A',
  astro:(x,y,s)=>`<circle cx="${x}" cy="${y}" r="20" fill="#FFE27A" opacity="${f(.3*s)}"/><circle cx="${x}" cy="${y}" r="13" fill="#FFE27A"/>`}));
for(const [n,g,c,fg] of [['giochi','gamepad','#F0474C','#fff'],['chat_vocali','chat','#FFCF1F','#2A2100'],['browser','globo','#9B5CFF','#fff'],['musica','nota','#F255B8','#fff']])
  X['manopola_'+n]=t=>sfondo(c)+G.at(.92,G[g](t,{fg,bg:c}));
