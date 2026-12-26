// Forme animate condivise dai due set. P = colori: {fg, ac, bg, ...}
const {TAU,sin,cos,cl,seg,eio,eo,bump,mix,f,shake}=require('./base');
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mixHex=(a,b,k)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(mix(v,y[i],cl(k))).toString(16).padStart(2,'0')).join('')};
// disegna s (tela 144x144) scalato k attorno a (cx,cy), centrato sul tasto
const at=(k,s,cx=72,cy=72)=>`<g transform="translate(72 72) scale(${f(k)}) translate(${-cx} ${-cy})">${s}</g>`;

// PC con la faccia: felice -> glitch -> schermata blu -> riavvio
const faccia=(t,P)=>{
  const bsod=t>=.50&&t<.72, off=t>=.72&&t<.80, boot=t>=.80&&t<.93;
  const gl=t>=.43&&t<.50, sx=gl?5*sin(t*TAU*31):0;
  const scr=bsod?P.blu:P.schermo;let in_='';
  if(bsod){ // :(
    in_=`<g fill="#fff"><circle cx="50" cy="51" r="6"/><circle cx="50" cy="73" r="6"/></g><path d="M80 42C68 50 68 74 80 82" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M93 78h9" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${Math.floor(t*50)%2?1:.2}"/>`;
  }else if(off){const k=seg(t,.72,.77);in_=`<rect x="${f(72-40*(1-eio(k)))}" y="59.5" width="${f(80*(1-eio(k)))}" height="5" rx="2.5" fill="#fff"/>`;
  }else if(boot){const k=seg(t,.80,.92);in_=`<rect x="44" y="57" width="56" height="10" rx="5" fill="${P.fg}" opacity=".22"/><rect x="44" y="57" width="${f(mix(10,56,eio(k)))}" height="10" rx="5" fill="${P.fg}"/>`;
  }else{
    const blink=Math.max(bump(t,.05,.09),bump(t,.36,.40),t>.92?1-eo(seg(t,.93,.99)):0);
    const lx=t<.5?-7*eio(seg(t,.12,.16))+14*eio(seg(t,.22,.27))-7*eio(seg(t,.32,.36)):0;
    const h=17*(1-.86*blink),e=x=>`<rect x="${f(x-5+lx)}" y="${f(54-h/2)}" width="10" height="${f(h)}" rx="${f(Math.min(5,h/2))}"/>`;
    in_=`<g fill="${P.fg}">${e(54)}${e(90)}</g><path d="M${f(60+lx*.7)} 72Q${f(72+lx*.7)} 83 ${f(84+lx*.7)} 72" fill="none" stroke="${P.fg}" stroke-width="6" stroke-linecap="round"/>`;
    if(gl)in_=`<g transform="translate(-4 0)" opacity=".7">${in_.replaceAll(P.fg,'#FF3B6B')}</g><g transform="translate(4 0)" opacity=".7">${in_.replaceAll(P.fg,'#35E5FF')}</g>${in_}<rect x="26" y="${f(38+((t*400)%40))}" width="92" height="5" fill="${P.schermo}"/>`;
  }
  return `<g transform="translate(${f(sx)} 0)"><path d="M72 96v18M50 117h44" stroke="${P.ac}" stroke-width="9" stroke-linecap="round"/>
  <rect x="22" y="26" width="100" height="72" rx="14" fill="${scr}" stroke="${P.ac}" stroke-width="8"/>${in_}</g>`};

// REC: si preme, il cerchio diventa quadrato, l'anello conta il tempo, poi scatta
const rec=(t,P)=>{
  const k=eio(seg(t,.07,.15))*(1-eio(seg(t,.84,.92))),prog=seg(t,.12,.82),end=seg(t,.82,.96);
  const press=1-.14*bump(t,.02,.12)+.16*bump(t,.82,.94)+(k>.99?.035*sin(TAU*t*8):0);
  const R=43,C=TAU*R,a=-Math.PI/2+TAU*prog,on=t>.12&&t<.97?1:0,w=mix(54,35,k),rx=mix(27,8,k);
  return `<circle cx="72" cy="72" r="${R}" fill="none" stroke="${P.traccia}" stroke-width="8"/>
  ${on?`<g opacity="${f(1-end)}"><circle cx="72" cy="72" r="${f(R+12*eo(end))}" transform="rotate(-90 72 72)" fill="none" stroke="${P.ac}" stroke-width="${f(8*(1-.6*end))}" ${prog<1?`stroke-dasharray="${f(C*prog)} ${f(C+5)}" stroke-linecap="round"`:''}/>${prog<1?`<circle cx="${f(72+R*cos(a))}" cy="${f(72+R*sin(a))}" r="6.5" fill="#fff"/>`:''}</g>`:''}
  <g transform="translate(72 72) scale(${f(press)})"><rect x="${f(-w/2)}" y="${f(-w/2)}" width="${f(w)}" height="${f(w)}" rx="${f(rx)}" fill="${P.ac}"/></g>`};

// Desktop: le finestre si riducono nella barra, resta il panorama, poi tornano
const desktop=(t,P)=>{
  const W=[[31,43,52,33,P.w1,52],[62,50,50,32,P.w2,72],[42,60,48,29,P.w3,92]];
  const win=W.map(([x,y,w,h,c,tx],i)=>{
    const j=2-i,dn=eio(seg(t,.12+j*.07,.25+j*.07)),up=eio(seg(t,.72+i*.07,.85+i*.07)),k=dn*(1-up);
    if(k>.985)return '';const s=1-.9*k,cx=mix(x+w/2,tx,k),cy=mix(y+h/2,96,Math.pow(k,1.6));
    return `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(s)}) translate(${-w/2} ${-h/2})" opacity="${f(1-cl((k-.75)*4))}"><rect x="-2" y="-2" width="${w+4}" height="${h+4}" rx="6" fill="#000" opacity=".25"/><rect width="${w}" height="${h}" rx="4.5" fill="${P.carta}"/><path d="M0 9V4.5A4.5 4.5 0 0 1 4.5 0H${w-4.5}A4.5 4.5 0 0 1 ${w} 4.5V9Z" fill="${c}"/><path d="M7 17H${w-14}M7 24H${w-24}" stroke="${c}" stroke-opacity=".45" stroke-width="3.5" stroke-linecap="round"/></g>`}).join('');
  const dot=W.map(([,,,,c,tx],i)=>{const j=2-i,hit=bump(t,.22+j*.07,.32+j*.07);return `<rect x="${f(tx-5-hit*1.5)}" y="${f(92.5-hit*4)}" width="${f(10+3*hit)}" height="7" rx="3" fill="${c}"/>`}).join('');
  const s=eo(seg(t,.34,.52))*(1-eio(seg(t,.74,.9)));
  return `<defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.cielo1}"/><stop offset="1" stop-color="${P.cielo2}"/></linearGradient><clipPath id="sch"><rect x="22" y="34" width="100" height="68" rx="9"/></clipPath></defs>
  <g clip-path="url(#sch)"><rect x="22" y="34" width="100" height="68" fill="url(#cielo)"/>${P.astro(72,f(mix(82,56,s)),s)}
  <path d="M10 104L44 68L62 86L88 62L134 106Z" fill="${P.monte}"/><path d="M10 106Q50 78 90 90T140 88V110H10Z" fill="${P.colle}"/>
  <rect x="22" y="89" width="100" height="14" fill="${P.barra}"/>${dot}${win}</g>
  <rect x="22" y="34" width="100" height="68" rx="9" fill="none" stroke="${P.fg}" stroke-width="6"/><path d="M58 112H86" stroke="${P.fg}" stroke-width="6" stroke-linecap="round"/>`};

// ---- Manopole ----
const gamepad=(t,P)=>{
  const r=7*sin(TAU*t*2),p=k=>Math.pow(Math.max(0,cos(TAU*(t*2-k))),6),dx=4*sin(TAU*t*2);
  const b=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="${f(5+2.2*p(k))}"/>`;
  return `<g transform="rotate(${f(r)} 72 76)"><path d="M46 42H98C115 42 123 60 126 84C128 102 116 107 107 98L96 87H48L37 98C28 107 16 102 18 84C21 60 29 42 46 42Z" fill="${P.fg}"/>
  <g fill="${P.bg}">${b(97,56,0)}${b(107,66,.25)}${b(97,76,.5)}${b(87,66,.75)}</g><path d="M${f(47+dx*.4)} 55V77M${f(36+dx*.4)} 66H${f(58+dx*.4)}" stroke="${P.bg}" stroke-width="8" stroke-linecap="round"/></g>`};
const chat=(t,P)=>{
  const s=1+.05*bump(t,0,.12),d=i=>{const k=((t*2-i*.13)%1+1)%1;return f(-9*Math.max(0,sin(TAU*k))*(k<.5?1:0))};
  return `<g transform="translate(72 74) scale(${f(s)}) translate(-72 -74)"><path d="M42 34H102A22 22 0 0 1 124 56V74A22 22 0 0 1 102 96H70L48 114C45 116 42 114 42 111V96A22 22 0 0 1 20 74V56A22 22 0 0 1 42 34Z" fill="${P.fg}"/><g fill="${P.bg}">${[49,72,95].map((x,i)=>`<circle cx="${x}" cy="${f(67+ +d(i))}" r="7.5"/>`).join('')}</g></g>`};
const globo=(t,P)=>{
  let m='';for(let k=0;k<3;k++){const l=-Math.PI/2+Math.PI*((k/3+t*2/3)%1),x=44*sin(l);m+=`<path d="M72 28A${f(Math.max(.1,Math.abs(x)))} 44 0 0 ${x>0?1:0} 72 116"/>`}
  return `<g fill="none" stroke="${P.fg}" stroke-width="6"><g stroke-width="5">${m}<path d="M34 51H110M28 72H116M34 93H110"/></g><circle cx="72" cy="72" r="44" stroke-width="8"/></g>`};
const nota=(t,P)=>{
  const h=k=>-7*Math.pow(Math.abs(sin(TAU*(t*2+k)/1)),1.2),a=h(0),b=h(.25),r=4*sin(TAU*t*2);
  return `<g transform="rotate(${f(r)} 72 100)" fill="${P.fg}" stroke="${P.fg}"><path d="M55 ${f(100+a)}V${f(46+a)}L107 ${f(34+b)}V${f(90+b)}" fill="none" stroke-width="8" stroke-linejoin="round"/><path d="M55 ${f(46+a)}L107 ${f(34+b)}V${f(48+b)}L55 ${f(60+a)}Z" stroke-width="6" stroke-linejoin="round"/><ellipse cx="43" cy="${f(101+a)}" rx="13" ry="10" stroke-width="5"/><ellipse cx="95" cy="${f(91+b)}" rx="13" ry="10" stroke-width="5"/></g>`};
module.exports={mixHex,at,faccia,rec,desktop,gamepad,chat,globo,nota};
