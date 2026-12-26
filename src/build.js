// npm run build [filtro]  ->  icone/<set>/<nome>.webp
// Ogni icona gira in un worker separato, cosi' il lavoro usa piu' core.
const {Worker,isMainThread,parentPort,workerData}=require('worker_threads');
const fs=require('fs'),path=require('path'),os=require('os');
const FPS=25,DIR=path.join(__dirname,'..','icone');
const SETS=['classico','penumbra'].filter(s=>fs.existsSync(path.join(__dirname,s+'.js')));
if(isMainThread){
  const jobs=[];
  for(const s of SETS)for(const n of Object.keys(require('./'+s)))if(!process.argv[2]||`${s}/${n}`.includes(process.argv[2]))jobs.push([s,n]);
  for(const s of SETS)fs.mkdirSync(path.join(DIR,s),{recursive:true});
  let bad=0;const n=Math.min(jobs.length,Math.max(1,Math.floor(os.cpus().length/2)));
  for(let i=0;i<n;i++){const w=new Worker(__filename,{workerData:0});
    const next=()=>jobs.length?w.postMessage(jobs.shift()):w.postMessage(null);
    w.on('message',m=>{console.log(m);next()});w.on('error',e=>{bad=1;console.error(e);process.exitCode=1});next()}
}else{
  const {Resvg}=require('@resvg/resvg-js'),sharp=require('sharp');sharp.concurrency(1);
  parentPort.on('message',async job=>{
    if(!job)return parentPort.close();
    const [s,n]=job,fn=require('./'+s)[n],N=Math.round((fn.sec||3)*FPS),fr=[],px=s==='penumbra'?288:432; // la corona sfocata non guadagna nulla oltre 2x
    for(let i=0;i<N;i++){
      const body=fn(i/N,i);if(/NaN|undefined/.test(body))throw new Error(`${s}/${n}: valore non valido al fotogramma ${i}`);
      const r=new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 144 144">${body}</svg>`,{font:{loadSystemFonts:false}}).render();
      fr.push(await sharp(r.asPng()).resize(144,144,{kernel:'lanczos3'}).removeAlpha().png({compressionLevel:1}).toBuffer());
    }
    const out=path.join(DIR,s,n+'.webp');
    await sharp(fr,{join:{animated:true}}).webp({...(s==='classico'?{lossless:true}:{quality:92,smartSubsample:true}),loop:0,delay:fr.map(()=>1000/FPS),effort:4}).toFile(out);
    // le manopole hanno anche una versione fissa
    if(n.startsWith('manopola_'))fs.writeFileSync(path.join(DIR,s,n+'.png'),fr[0]);
    const m=await sharp(out,{animated:true}).metadata();
    parentPort.postMessage(`${s}/${n} ${m.width}x${m.pageHeight} ${m.pages}/${N} fotogrammi, ${Math.round(fs.statSync(out).size/1024)} KB`);
  });
}
