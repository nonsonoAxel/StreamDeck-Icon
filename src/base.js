// Funzioni comuni: tempo, easing, forme riusate (tela 144x144, t va da 0 a 1)
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>cl((t-a)/(b-a));
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eo=x=>1-Math.pow(1-x,3);
const bump=(t,a,b)=>sin(Math.PI*seg(t,a,b));
const mix=(a,b,k)=>a+(b-a)*k;
const f=x=>x.toFixed(2);
const shake=(t,a,b,amp,n=3)=>{const k=seg(t,a,b);return k<=0||k>=1?0:amp*sin(k*TAU*n)*(1-k)};
const clydePath='M0 63.0719V143.722C0.214 143.816 0.428 143.908 0.642 144H13.466C14.811 141.921 16.048 139.773 17.167 137.555C17.271 137.351 17.172 137.108 16.959 137.027C13.696 135.789 10.588 134.279 7.599 132.565C7.362 132.427 7.343 132.089 7.561 131.927C8.19 131.455 8.819 130.965 9.42 130.47C9.528 130.379 9.68 130.36 9.808 130.417C29.446 139.384 50.708 139.384 70.115 130.417C70.243 130.356 70.394 130.375 70.507 130.465C71.108 130.96 71.737 131.455 72.371 131.927C72.589 132.089 72.574 132.427 72.338 132.565C69.349 134.312 66.241 135.789 62.973 137.022C62.76 137.103 62.665 137.351 62.769 137.555C63.913 139.771 65.16 141.92 66.498 144H79.323C85.887 141.195 92.536 137.504 99.327 132.517C99.417 132.451 99.474 132.351 99.483 132.241C101.985 106.357 95.292 83.8719 81.741 63.9389C81.708 63.8729 81.651 63.8249 81.585 63.7969C73.937 60.2869 65.735 57.7019 57.159 56.2209C57.003 56.1919 56.847 56.2639 56.767 56.4059C55.712 58.2829 54.544 60.7299 53.725 62.6539C44.502 61.2729 35.326 61.2729 26.292 62.6539C25.473 60.6869 24.262 58.2829 23.203 56.4059C23.122 56.2679 22.966 56.1969 22.81 56.2209C14.839 57.5939 7.188 59.9259 0 63.0719ZM20.1 118.604C14.187 118.604 9.316 113.175 9.316 106.509C9.316 99.8429 14.093 94.4139 20.1 94.4139C26.154 94.4139 30.979 99.8899 30.884 106.509C30.884 113.175 26.107 118.604 20.1 118.604ZM59.974 118.604C54.061 118.604 49.189 113.175 49.189 106.509C49.189 99.8429 53.967 94.4139 59.974 94.4139C66.028 94.4139 70.853 99.8899 70.758 106.509C70.758 113.175 66.028 118.604 59.974 118.604Z';
const discord=(bg,t,body,blinks=[.62])=>{
  const shut=blinks.some(b=>t>=b&&t<b+.055);
  const eyes=shut?`<g fill="#000" fill-opacity=".15"><ellipse cx="20.1" cy="106.5" rx="11" ry="12.3"/><ellipse cx="60" cy="106.5" rx="11" ry="12.3"/></g><g stroke="${bg}" stroke-width="3.5" stroke-linecap="round"><path d="M12 108h16M52 108h16"/></g>`:'';
  return `<rect width="144" height="144" fill="${bg}"/><path fill-rule="evenodd" d="${clydePath}" fill="#000" fill-opacity=".15"/>${eyes}${body}`};
const BL='#5865F2',RD='#F23F43',GR='#23A55A';
const W='stroke="#fff" stroke-linecap="round" stroke-linejoin="round" fill="none"';

const mic=`<rect x="57" y="32" width="30" height="50" rx="15" fill="#fff"/><path d="M45 68a27 27 0 0 0 54 0M72 95v13M58 109h28" ${W} stroke-width="7"/>`;
const band=`<path d="M43 84V73a29 29 0 0 1 58 0v11" ${W} stroke-width="7.5"/>`;
const cups=k=>`<rect x="${f(37-k)}" y="${f(74-k)}" width="${f(18+k)}" height="${f(31+2*k)}" rx="7" fill="#fff"/><rect x="89" y="${f(74-k)}" width="${f(18+k)}" height="${f(31+2*k)}" rx="7" fill="#fff"/>`;
// oggetto barrato: la barra resta sempre visibile (stato leggibile), ogni ciclo "sbatte" e l'icona fa no-no
const slashed=(t,glyph,id,o=0,gap=20)=>{
  const r=shake(t,.10,.42,8), p=bump(t,.08,.2), a=39-3*p, b=105+3*p;
  const L=(w,c)=>`<path d="M${f(b+o)} ${f(a+o)}L${f(144-b+o)} ${f(144-a+o)}" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round"/>`;
  return `<g transform="rotate(${f(r)} 72 72)"><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="144" height="144"><rect width="144" height="144" fill="#fff"/>${L(gap+3*p,'#000')}</mask><g mask="url(#${id})">${glyph}</g>${L(8+2*p,'#fff')}</g>`};


module.exports={TAU,RD,GR,sin,cos,cl,seg,eio,eo,bump,mix,f,shake,clydePath,discord,BL,W,mic,band,cups,slashed};
