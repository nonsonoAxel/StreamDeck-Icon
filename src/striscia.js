// Sfondo della striscia touch (800x100): alba d'eclissi dietro ogni manopola
const {Resvg}=require('@resvg/resvg-js'),fs=require('fs'),path=require('path');
const C=['#FB4D6A','#FFC82C','#A855F7','#F472B6'];
let s='',d='';C.forEach((c,i)=>{const x=100+i*200;d+=`<radialGradient id="g${i}" gradientUnits="userSpaceOnUse" cx="${x}" cy="190" r="150"><stop offset=".7" stop-color="${c}" stop-opacity=".85"/><stop offset=".8" stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><linearGradient id="l${i}"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
  s+=`<rect width="800" height="100" fill="url(#g${i})"/><circle cx="${x}" cy="190" r="105" fill="#07060C" stroke="url(#l${i})" stroke-width="2.5"/>`});
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="100"><defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#17141F"/><stop offset="1" stop-color="#0A090F"/></linearGradient>${d}</defs><rect width="800" height="100" fill="url(#b)"/>${s}</svg>`;
fs.writeFileSync(path.join(__dirname,'..','icone','penumbra','sfondo_striscia.png'),new Resvg(svg,{font:{loadSystemFonts:false}}).render().asPng());
