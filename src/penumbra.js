// Set "Penumbra": tasti pieni nella palette del tema. Viola = azione, scuro = sistema, verde = attivo, rosso = mutato.
const {TAU,sin,cos,cl,seg,eio,eo,bump,mix,f,shake,mic,band,cups,slashed}=require('./base');
const G=require('./glifi'),{at,mixHex}=G;
// Sullo schermo dello Stream Deck i viola tendono al blu: questi sono piu' scuri e piu' rossi apposta.
const V='#56127A',ROSSO='#E5304F',ROSSO_VIVO='#FF4D6A',VERDE='#12A05C',FG='#F2F5FA',DISCO='#15121F',BUIO='#1C1F28',LILLA='#D9A0F2';
// I tasti Discord invece restano sul viola-blu, vicino al suo colore
const DISCORD='#6D28D9',LILLA_D='#C99BFF';
// tasto pieno: c colore di sfondo, disegno ingrandito per riempire il tasto
const tasto=(t,{c=V},dentro)=>`<rect width="144" height="144" fill="${c}"/><g transform="translate(72 72) scale(1.3) translate(-72 -72)">${dentro}</g>`;
const con=(sec,fn)=>Object.assign(fn,{sec});
const batti=(t,n)=>Math.pow(.5+.5*cos(TAU*t*n),3);
const barrato=(t,g,id,o,gap)=>at(.72,slashed(t,g,id,o,gap).replace(/(stroke="#fff")(?= stroke-width="[\d.]+" stroke-linecap="round"\/><\/g>$)/,`stroke="#fff"`));
const muto=()=>({c:ROSSO});
const sm7=c=>`<rect x="50" y="20" width="44" height="47" rx="18" fill="${c}"/><path d="M54 73H90V89a7 7 0 0 1-7 7H61a7 7 0 0 1-7-7Z" fill="${c}"/><path d="M41 77V93a14 14 0 0 0 14 14H89a14 14 0 0 0 14-14V77M72 107V122" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const T='stroke-linecap="round" stroke-linejoin="round" fill="none"';
const HDR='M22 52V92M22 72H45M45 52V92M60 52V92M60 52H68C82 52 87 60 87 72S82 92 68 92H60M102 92V52H112C126 52 126 74 112 74H102M112 74L123 92';
const ventola=(x,y,r,a,c)=>`<g transform="translate(${x} ${y}) scale(${r/21})"><g transform="rotate(${f(a)})" fill="${c}">${[...Array(7)].map((_,i)=>`<path transform="rotate(${f(i*360/7)})" d="M-2-5C-8-11-7-18-1-20.5C5-21 8-19 9-17C4-15 3-10 3-5Z"/>`).join('')}</g><circle r="6" fill="${FG}"/></g>`;
const monitor=`<rect x="28" y="34" width="88" height="60" rx="10" fill="${FG}"/><path d="M72 94v15M52 112h40" stroke="${FG}" stroke-width="8" ${T}/>`;

module.exports={
 // ---- pagina principale ----
 pc:con(5,t=>{const b=t>=.5&&t<.72;return tasto(t,{c:BUIO},at(.66,G.faccia(t,{ac:b?'#8DBBFF':LILLA,fg:FG,schermo:'#1A1326',blu:'#1458C8'}),72,73))}),
 screenshot(t){
  const c=t<.46?eio(seg(t,.34,.44)):1-eo(seg(t,.48,.66)),fl=t<.45?0:1-eo(seg(t,.45,.8));
  const hx='M'+[0,1,2,3,4,5].map(i=>{const r=Math.max(.01,11*(1-c)),a=i*TAU/6+c*1.6+Math.PI/6;return `${f(r*cos(a))} ${f(r*sin(a))}`}).join('L')+'Z';
  const ink=mixHex(FG,DISCO,fl);
  return tasto(t,{e:.6-.35*c*(t<.46?1:0)+.95*fl,luce:1+.7*fl},at(1-.05*bump(t,.4,.56),`<path d="M44 53h11l6-9h22l6 9h11a7 7 0 0 1 7 7v33a7 7 0 0 1-7 7H44a7 7 0 0 1-7-7V60a7 7 0 0 1 7-7Z" fill="${FG}" fill-opacity="${f(fl)}" stroke="${FG}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(72 76)"><circle r="15" fill="none" stroke="${mixHex(LILLA,DISCO,fl)}" stroke-width="4.5"/><path d="${hx}" fill="${ink}"/></g>`,72,73))},
 playpause(t){
  const env=Math.min(eio(seg(t,.06,.2)),1-eio(seg(t,.74,.9))),b=batti(t,6)*env,h=(p,n)=>mix(44,18+36*(sin(TAU*(n*t+p))*.5+.5),env);
  const bar=(x,H)=>`<rect x="${x}" y="${f(72-H/2)}" width="10" height="${f(H)}" rx="5" fill="${LILLA}"/>`;
  return tasto(t,{e:.55+.5*b,giro:-.36+eio(t)},`<g transform="translate(54 72) scale(${f(1+.09*b)}) translate(-54 -72)"><path d="M41 53v38l31-19Z" fill="${FG}" stroke="${FG}" stroke-width="8" stroke-linejoin="round"/></g>${bar(84,h(.1,5))}${bar(100,h(.55,7))}`)},
 rec:con(4,t=>tasto(t,{c:BUIO},at(.8,G.rec(t,{ac:'#FF4D5E',traccia:'#3A2A38'})))),
 discord_mic_attivo(t){const w=k=>{const p=((t*2-k*.17)%1+1)%1;return f(.18+.82*Math.pow(sin(Math.PI*cl(p/.75)),2))};
  return tasto(t,{c:DISCORD,},at(.74,`${mic}<g stroke="${LILLA_D}" stroke-width="6.5" ${T}><path d="M36 48a26 26 0 0 0 0 26M108 48a26 26 0 0 1 0 26" opacity="${w(0)}"/><path d="M24 40a44 44 0 0 0 0 42M120 40a44 44 0 0 1 0 42" opacity="${w(1)}"/></g>`,72,71))},
 discord_mic_mutato:t=>tasto(t,muto(t),barrato(t,mic,'m')),
 discord_audio_attivo(t){const b=batti(t,4);
  const bars=[[63,3,.1],[72,5,.4],[81,4,.75]].map(([x,n,p])=>{const h=8+22*(sin(TAU*(n*t+p))*.5+.5);return `<rect x="${x-3}" y="${f(88-h/2)}" width="6" height="${f(h)}" rx="3" fill="${LILLA_D}"/>`}).join('');
  return tasto(t,{c:DISCORD,e:.5+.5*b},at(.8,`<g transform="rotate(${f(5*sin(TAU*t*2))} 72 96)">${band}${cups(2.5*b)}</g>${bars}`,72,76))},
 discord_audio_mutato:t=>tasto(t,muto(t),barrato(t,band+cups(0),'h',5,17)),
 discord_stream_off(t){const o=eio(seg(t,.3,.48)),n=eo(seg(t,.5,.72)),x=t<.49?o*66:-66*(1-n);
  return tasto(t,{c:DISCORD,e:.5+.6*bump(t,.4,.7)},at(.76,`${monitor}<clipPath id="c"><rect x="28" y="34" width="88" height="60" rx="10"/></clipPath><g clip-path="url(#c)"><g transform="translate(${f(x-4*bump(t,.18,.34))} ${f(-Math.abs(x)*.12)})"><path d="M54 80c0-14 7-21 19-21h6" stroke="#9333EA" stroke-width="9" ${T}/><path d="M78 45l17 14-17 14Z" fill="#9333EA" stroke="#9333EA" stroke-width="4" stroke-linejoin="round"/></g></g>`,72,74))},
 discord_stream_live(t){const w=k=>{const p=((t*2-k*.18)%1+1)%1;return f(.2+.8*Math.pow(sin(Math.PI*cl(p/.8)),2))};
  const arc=(r,o)=>{const c=r*cos(.8),s=r*sin(.8);return `<path opacity="${o}" d="M${f(72-c)} ${f(64-s)}A${r} ${r} 0 0 0 ${f(72-c)} ${f(64+s)}M${f(72+c)} ${f(64-s)}A${r} ${r} 0 0 1 ${f(72+c)} ${f(64+s)}"/>`};
  return tasto(t,{c:VERDE,e:.55+.5*batti(t,2),giro:-.36+t},at(.76,`${monitor}<circle cx="72" cy="64" r="7.5" fill="#0C9A5B"/><g stroke="#0C9A5B" stroke-width="6.5" ${T}>${arc(18,w(0))}${arc(31,w(1))}</g>`,72,74))},
 shure_acceso(t){const v=.62+.38*sin(TAU*t*2-.6)*sin(TAU*t),bar=(d,n,p,H)=>{const h=f(6+H*v*(sin(TAU*(n*t+p))*.5+.5));return [72-d,72+d].map(x=>`<path d="M${x} ${f(50-h/2)}V${f(50+h/2)}"/>`).join('')};
  return tasto(t,{c:VERDE,e:.3+.85*v*(.6+.4*batti(t,4))},at(.72,sm7(FG)+`<g stroke="#fff" stroke-width="7" stroke-linecap="round">${bar(38,4,0,26)}${bar(53,3,.35,14)}</g>`,72,72))},
 shure_spento:t=>tasto(t,muto(t),barrato(t,sm7(FG),'z',0,25)),
 // ---- seconda pagina ----
 indietro(t){const k=eio(seg(t,.12,.34)),y=-8*bump(t,.34,.5)+3*bump(t,.5,.6),len=78,base=t<.12,h=base?1:eo(seg(t,.28,.38)),L='M96 98H68a8 8 0 0 1-8-8V52',H='M42 64L60 45L78 64';
  return tasto(t,{c:BUIO},at(.92,`<g stroke="${FG}" stroke-width="10" ${T}><g opacity=".22"><path d="${L}"/><path d="${H}"/></g><g transform="translate(0 ${f(y)})"><path d="${L}" stroke-dasharray="${len} 200" stroke-dashoffset="${f(base?0:len*(1-k))}" opacity="${!base&&k<.01?0:1}"/><path d="${H}" opacity="${f(h)}"/></g></g>`,69,72))},
 // il carico scalda la corona da viola a rosso
 valori_pc(t){const v=cl(.45+.34*sin(TAU*t-1.2)+.10*sin(TAU*t*3)+.04*sin(TAU*t*5+1),.05,.98),c=v<.5?LILLA:v<.75?mixHex(LILLA,'#FFB52E',(v-.5)*4):mixHex('#FFB52E',ROSSO_VIVO,(v-.75)*4);
  let s='';for(let i=0;i<13;i++){const p=i/12,a=(-225+270*p)*Math.PI/180,on=cl(v*13-i),L=(q,o)=>`<path d="M${f(72+34*cos(a))} ${f(76+34*sin(a))}L${f(72+42*cos(a))} ${f(76+42*sin(a))}" stroke="${q}" stroke-width="6" stroke-linecap="round" opacity="${o}"/>`;s+=L('#2D3340',1)+(on?L(c,f(on)):'')}
  const a=(-225+270*v)*Math.PI/180;
  return tasto(t,{c:BUIO},s+`<path d="M72 76L${f(72+25*cos(a))} ${f(76+25*sin(a))}" stroke="${FG}" stroke-width="7" stroke-linecap="round"/><circle cx="72" cy="76" r="8" fill="${FG}"/>`)},
 uscita_cuffie(t){const p=batti(t,2),k=(t*2)%1;
  return tasto(t,{},at(.74,`<g transform="rotate(${f(4.5*sin(TAU*t*2))} 66 116)"><path d="M50 110V94C40 86 36 76 36 66C36 48 50 35 68 35C87 35 98 48 99 63L106 75c1 2 0 5-3 5h-4v10a8 8 0 0 1-8 8H83v12Z" fill="${FG}" stroke="${FG}" stroke-width="4" stroke-linejoin="round"/><path d="M64 34V54" stroke="#7A1FA8" stroke-width="11"/><circle cx="64" cy="67" r="${f(mix(14,30,eo(k)))}" fill="none" stroke="#7A1FA8" stroke-width="4" opacity="${f(.7*(1-k))}"/><circle cx="64" cy="67" r="${f(11+1.5*p)}" fill="${FG}" stroke="#7A1FA8" stroke-width="8"/></g>`,70,73))},
 uscita_casse(t){const sp=(x,ph)=>{const b=Math.pow(Math.max(0,cos(TAU*(t*4+ph))),2);return `<g transform="translate(${x} ${f(-3*b)})"><rect x="-19" y="36" width="38" height="74" rx="9" fill="${FG}"/><circle cy="54" r="${f(6+.8*b)}" fill="#7A1FA8"/><circle cy="86" r="${f(9.5+2*b)}" fill="${FG}" stroke="#7A1FA8" stroke-width="7"/></g>`};
  return tasto(t,{},at(.78,sp(49,0)+sp(95,.5),72,73))},
 task_manager(t){
  const H=27,y0=32,grow=eio(seg(t,.12,.38)),kill=eo(seg(t,.46,.56)),up=eio(seg(t,.58,.74)),e=eio(seg(t,.74,.98)),b=[56,40,64,46],to=[56,64,46,40];
  const row=(y,w,c,o,x='')=>`<g opacity="${f(o)}"><rect x="14" y="${f(y-9.5)}" width="19" height="19" rx="6" fill="${c}"/><rect x="41" y="${f(y-6.5)}" width="89" height="13" rx="6.5" fill="#2D3340"/><rect x="41" y="${f(y-6.5)}" width="${f(w)}" height="13" rx="6.5" fill="${c}"/>${x}</g>`;
  // righe 0,2,3 e la nuova che entra dal basso
  let s=row(y0,mix(b[0],to[0],e),LILLA,1)+row(y0+(2-up)*H,mix(b[2],b[1],e),LILLA,1)+row(y0+(3-up)*H,mix(b[3],b[2],e),LILLA,1)+row(y0+(4-up)*H,46,LILLA,up);
  if(t<.58){const y=y0+H,c=mixHex(LILLA,ROSSO_VIVO,grow);s+=`<g transform="translate(${f((grow>.9&&!kill?2*sin(t*TAU*18):0)+30*kill)} 0)">${row(y,mix(b[1],89,grow),c,1-kill,grow>.6?`<path d="M19 ${y-4.5}l9 9m0-9l-9 9" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${f(seg(grow,.6,1))}"/>`:'')}</g>`}
  const q=grow*(1-eio(seg(t,.5,.66)));
  return tasto(t,{c:BUIO},at(.66,s,72,72.5))},
 show_desktop:con(4,t=>{const s=eo(seg(t,.34,.52))*(1-eio(seg(t,.74,.9)));return tasto(t,{c:BUIO},at(.73,G.desktop(t,{fg:FG,carta:'#E9E4F7',w1:'#7A1FA8',w2:'#D9A0F2',w3:'#9C4FC0',cielo1:'#0D0A16',cielo2:'#4A2380',monte:'#241539',colle:'#170E26',barra:'#0B0812',
  astro:(x,y,s)=>`<circle cx="${x}" cy="${y}" r="17" fill="${LILLA}" opacity="${f(.15+.35*s)}"/><circle cx="${x}" cy="${y}" r="13" fill="#fff"/><circle cx="${x}" cy="${y}" r="10.5" fill="#07060C"/>`}),72,73))}),
 hdr_on(t){const st=['#D9A0F2','#FF7AC8','#FFB35C','#5BE8A5','#5CCBFF','#D9A0F2'].map((c,i)=>`<stop offset="${i/5}" stop-color="${c}"/>`).join(''),o=-220*t;
  return tasto(t,{c:BUIO},`<defs><linearGradient id="arc" gradientUnits="userSpaceOnUse" x1="${f(o)}" y1="0" x2="${f(o+220)}" y2="0" spreadMethod="repeat">${st}</linearGradient></defs>`+at(.76,`<path d="${HDR}" stroke="url(#arc)" stroke-width="10.5" ${T}/>`,72.5,72))},
 // spento: la scritta si schiarisce appena, ogni tanto
 hdr_off:t=>tasto(t,{c:BUIO},at(.76,`<path d="${HDR}" stroke="${mixHex('#4A5160','#8A93A5',bump(t,.3,.7))}" stroke-width="10.5" ${T}/>`,72.5,72)),
 // ---- Valori PC ----
 cpu(t){const ord=[4,1,6,2,8,3,0,5,7],heat=eio(seg(t,.44,.56)),H=heat*(1-eio(seg(t,.66,.88)));
  let s='',load=0;for(let i=0;i<9;i++){const r=Math.floor(i/3),at0=.06+ord.indexOf(i)*.038,on=eo(seg(t,at0,at0+.07))*(1-eio(seg(t,.66+r*.06,.76+r*.06))),w=17+2.5*bump(t,at0,at0+.1);load+=on/9;
   s+=`<rect x="${f(51+i%3*21-w/2)}" y="${f(51+r*21-w/2)}" width="${f(w)}" height="${f(w)}" rx="4" fill="${mixHex('#2D3340',mixHex(LILLA,ROSSO_VIVO,heat),on)}"/>`}
  const rim=mixHex(FG,ROSSO_VIVO,H),pins=[51,72,93].map(k=>`M${k} 28V21M${k} 116V123M28 ${k}H21M116 ${k}H123`).join('');
  return tasto(t,{c:BUIO},at(.66,`<g transform="translate(${f(t>.5&&t<.68?2.2*sin(t*TAU*20)*bump(t,.5,.68):0)} 0)"><path d="${pins}" stroke="${rim}" stroke-width="8" stroke-linecap="round"/><rect x="34" y="34" width="76" height="76" rx="12" fill="#14121D" stroke="${rim}" stroke-width="7"/>${s}</g>`))},
 gpu(t){const v=eio(seg(t,.10,.42))*(1-eio(seg(t,.62,.90))),hot=eio(seg(v,.6,1)),q=seg(t,.14,.92),a=12*360/7*q*q*(3-2*q),c=mixHex(LILLA,ROSSO_VIVO,hot);
  return tasto(t,{c:BUIO},at(.61,`<g transform="translate(${f(hot>.6?1.4*sin(t*TAU*20):0)} 0)"><path d="M9 38H15V112" stroke="${FG}" stroke-width="7" ${T}/><rect x="34" y="104" width="46" height="11" rx="3" fill="#FFC82C"/><rect x="19" y="40" width="114" height="64" rx="11" fill="#14121D" stroke="${FG}" stroke-width="6"/>${ventola(50,72,22,a,c)}${ventola(103,72,22,a,c)}</g>`,71,75))},
};
// ---- manopole: fondo nel colore del canale ----
for(const [n,g,c,fg] of [['giochi','gamepad','#E5304F',FG],['chat_vocali','chat','#FFC82C','#241C05'],['browser','globo','#7D1FA6',FG],['musica','nota','#DB3F98',FG]])
 module.exports['manopola_'+n]=t=>tasto(t,{c},at(.72,G[g](t,{fg,bg:c}),72,73));
