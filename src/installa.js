// npm run installa [penumbra|classico] [filtro]  ->  assegna le icone ai tasti del profilo "Axel".
// Con il filtro cambia solo le immagini delle icone che lo contengono nel nome, titoli esclusi.
// L'app Stream Deck deve essere chiusa: tiene il profilo in memoria e lo riscrive.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execSync}=require('child_process'),sharp=require('sharp');
const set=process.argv[2]||'penumbra',filtro=process.argv[3]||'',DIR=path.join(__dirname,'..','icone',set);
const BASE=process.env.STREAMDECK_PROFILI||path.join(process.env.APPDATA,'Elgato','StreamDeck','ProfilesV3');
const P=path.join(BASE,'BBA008C1-DD9A-463F-AADD-04D5F2F4147F.sdProfile','Profiles');
const MAN={'0,0':'manopola_giochi','1,0':'manopola_chat_vocali','2,0':'manopola_browser','3,0':'manopola_musica'};
const CANALE={PCM_OUT_00_V_06_SD4:'manopola_browser',PCM_OUT_00_V_08_SD5:'manopola_musica'}; // azioni dentro le pile di manopole
const INDIETRO={'0,0':['indietro']};
// pagina -> tasto -> icona per ogni stato
const MAPPA={
 'A0591A6A-5550-4F21-B852-480A7AB78B8D':{tasti:{'0,0':['pc'],'0,1':['rec'],'1,0':['screenshot'],'1,1':['discord_mic_attivo','discord_mic_mutato'],'2,0':['playpause'],'2,1':['discord_audio_attivo','discord_audio_mutato'],'3,0':['shure_acceso','shure_spento'],'3,1':['discord_stream_off','discord_stream_live']},manopole:MAN,striscia:true},
 '253708D7-5232-4115-A4FF-011C566C3C72':{manopole:MAN,striscia:true},
 'F6E620F7-9C23-4E61-B21A-5F41DF83B306':{tasti:{...INDIETRO,'0,1':['show_desktop'],'1,0':['valori_pc'],'2,0':['uscita_cuffie','uscita_casse'],'3,0':['task_manager'],'3,1':['hdr_on','hdr_off']}},
 '8E6627EC-EA3C-4A66-BDA6-7B6CF86E6C7D':{tasti:{...INDIETRO,'1,0':['cpu'],'2,0':['gpu']}},
 'CA2AA3B9-88E5-4248-9F03-98826F20D390':{tasti:INDIETRO},
 '91020298-80B2-4C1B-9238-1837B6CDC761':{tasti:INDIETRO},
};
(async()=>{
  if(!process.env.STREAMDECK_PROFILI&&/StreamDeck\.exe/i.test(execSync('tasklist /FI "IMAGENAME eq StreamDeck.exe"').toString()))throw Error("Chiudi prima l'app Stream Deck");
  const lavori=[];let n=0;
  for(const [pag,c] of Object.entries(MAPPA)){
    const dir=path.join(P,pag),file=path.join(dir,'manifest.json'),m=JSON.parse(fs.readFileSync(file,'utf8')),fatti={};
    const metti=async(nome,est,buf)=>{if(fatti[nome])return fatti[nome];buf=buf||fs.readFileSync(path.join(DIR,nome+est));
      const id=[...crypto.createHash('sha256').update(buf).digest()].slice(0,26).map(b=>'0123456789ABCDEFGHIJKLMNOPQRSTUV'[b&31]).join('')+'Z'+est;
      lavori.push(()=>{fs.mkdirSync(path.join(dir,'Images'),{recursive:true});fs.writeFileSync(path.join(dir,'Images',id),buf)});return fatti[nome]='Images/'+id};
    const manopola=async nome=>metti(nome,'.png',await sharp(path.join(DIR,nome+'.png')).resize(48,48).png().toBuffer());
    const ctl=t=>{const x=m.Controllers.find(x=>x.Type===t);if(!x)throw Error(`${pag}: manca ${t}`);return x};
    for(const [k,ic] of Object.entries(c.tasti||{})){const a=ctl('Keypad').Actions[k];if(!a||a.States.length!==ic.length)throw Error(`${pag} ${k}: tasto cambiato, controlla la mappa`);
      for(const [i,nome] of ic.entries()){if(!nome.includes(filtro))continue;const s=a.States[i];s.Image=await metti(nome,'.webp');if(s.ShowTitle&&!filtro)s.ShowTitle=false;n++}} // il titolo resta salvato, solo nascosto
    for(const [k,nome] of Object.entries(c.manopole||{})){if(!nome.includes(filtro))continue;const a=ctl('Encoder').Actions[k];if(!a)throw Error(`${pag} manopola ${k}: manca`);a.Encoder={...a.Encoder,Icon:await manopola(nome)};n++;
      for(const b of a.Actions||[]){const x=CANALE[b.Settings?.channelId];if(x)b.Encoder={...b.Encoder,Icon:await manopola(x)}}}
    if(c.striscia&&'sfondo_striscia'.includes(filtro)&&fs.existsSync(path.join(DIR,'sfondo_striscia.png')))ctl('Encoder').Background=await metti('sfondo_striscia','.png');
    if(Object.keys(fatti).length)lavori.push(()=>fs.writeFileSync(file,JSON.stringify(m)));
  }
  // tutto controllato: solo ora si scrive, dopo una copia di sicurezza
  if(!process.env.STREAMDECK_PROFILI){const b=path.join(process.env.USERPROFILE,'Documents','StreamDeck-backup',new Date().toISOString().replace(/[:.]/g,'-'));fs.cpSync(BASE,b,{recursive:true});console.log('Backup:',b)}
  lavori.forEach(f=>f());console.log(`Set ${set}: ${n} immagini assegnate`);
})().catch(e=>{console.error(e.message);process.exitCode=1});
