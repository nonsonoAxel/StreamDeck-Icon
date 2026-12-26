// Sfondo della striscia touch (800x100): fondo scuro e una linea nel colore di ogni manopola
const {Resvg}=require('@resvg/resvg-js'),fs=require('fs'),path=require('path');
const s=['#E5304F','#FFC82C','#9A2CC9','#DB3F98'].map((c,i)=>`<rect x="${i*200+16}" y="95" width="168" height="5" rx="2.5" fill="${c}"/>`).join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="100"><rect width="800" height="100" fill="#15171E"/>${s}</svg>`;
fs.writeFileSync(path.join(__dirname,'..','icone','penumbra','sfondo_striscia.png'),new Resvg(svg,{font:{loadSystemFonts:false}}).render().asPng());
