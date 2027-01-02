/* Música e efeitos feitos na hora com Web Audio, sem arquivos */
const Som=(()=>{
  let ac,mst,mus,fx,ruido,tm,prox=0,passo=0,clima='mar',ligM=true,ligS=true,toca=false,abafa,geral,mot,volume=.36;
  const hz=n=>440*2**((n-69)/12);
  function abre(){
    if(ac){if(ac.state!='running')ac.resume().catch(()=>{});return}
    try{
      ac=new(window.AudioContext||window.webkitAudioContext)();
      const c=ac.createDynamicsCompressor();mst=ac.createGain();mst.gain.value=.9;geral=ac.createGain();geral.gain.value=volume;mst.connect(c).connect(geral).connect(ac.destination);
      abafa=ac.createBiquadFilter();abafa.type='lowpass';abafa.frequency.value=9000;
      mus=ac.createGain();mus.gain.value=ligM?.34:0;mus.connect(abafa).connect(mst);fx=ac.createGain();fx.gain.value=ligS?.9:0;fx.connect(mst);
      ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      ac.resume().catch(()=>{});
    }catch{ac=null}
  }
  function nota(dst,f,t,d,tipo,v,f2){
    const o=ac.createOscillator(),q=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    q.gain.setValueAtTime(.0001,t);q.gain.linearRampToValueAtTime(v,t+.008);q.gain.exponentialRampToValueAtTime(.0008,t+d);
    o.connect(q).connect(dst);o.start(t);o.stop(t+d+.03);
  }
  function chia(dst,t,d,v,f,tipo='bandpass',f2){
    const s=ac.createBufferSource(),q=ac.createGain(),b=ac.createBiquadFilter();s.buffer=ruido;b.type=tipo;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);
    q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(q).connect(dst);s.start(t,Math.random()*.5);s.stop(t+d);
  }
  /* cada clima: andamento, acordes (raiz + intervalos) e melodia de 4 compassos em colcheias; '.' = pausa */
  const M=[0,4,7,11],m=[0,3,7,10],D=[0,4,7,10];
  const CL={
    mar:{bpm:106,ac:[[48,M],[45,m],[53,M],[55,D]],mel:['7..47.9.','7.4.2...','9..79.C.','B.9.7...'],lead:'triangle',v:.2,perc:.6},
    ceu:{bpm:118,ac:[[53,M],[55,D],[52,m],[45,m]],mel:['C.9.C.E.','D.B.9.7.','B..9B.C.','9.7.4...'],lead:'triangle',v:.2,perc:1},
    noite:{bpm:92,ac:[[45,m],[53,M],[48,M],[55,D]],mel:['4...7.9.','....9.7.','4...2.0.','2.......'],lead:'sine',v:.24,perc:.35},
    espaco:{bpm:124,ac:[[45,m],[43,M],[53,M],[52,m]],mel:['9.9C.9E.','D.B.7.B.','C.C9.5C.','B.7.B...'],lead:'square',v:.075,perc:1.1}};
  CL.chefe={bpm:146,ac:[[45,m],[45,m],[41,M],[43,D]],mel:['9.99C.B.','9.99E.C.','9.97.9C.','B.B8B...'],mel2:['C.CCE.D.','C.CCG.E.','C.C9.CE.','D.DBD...'],lead:'square',v:.07,perc:1.3};
  CL.nebula={bpm:100,ac:[[50,m],[46,M],[53,M],[48,D]],mel:['9...5.2.','....5.7.','9...C.9.','7.......'],mel2:['E...C.9.','D...A...','C...9.5.','7...4...'],lead:'sine',v:.22,perc:.6};
  CL.mar.mel2=['C.B.9.7.','4.7.9...','5.9.C.9.','7.B.D...'];CL.ceu.mel2=['9.C.F.E.','D...B.7.','7.9.B.G.','E.C.9...'];CL.noite.mel2=['C...B.9.','7...4...','7.4.0.4.','B...7...'];CL.espaco.mel2=['E.EC9.C.','B.7B.D..','C.C9.5.9','B...G...'];
  CL.pantano={bpm:98,ac:[[45,m],[50,m],[43,D],[45,m]],mel:['9.C.9.7.','5.9.7.5.','7.B.9.7.','9...4...'],mel2:['4.7.9.C.','E.C.9.5.','7.5.2.5.','4.7.9...'],lead:'triangle',v:.2,perc:.9};
  CL.floresta={bpm:112,ac:[[43,M],[48,M],[50,D],[43,M]],mel:['7.B.E.B.','C.G.E.C.','E.C.9.6.','7...B...'],mel2:['E.B.7.B.','G.E.C.E.','9.C.E.C.','B.7.7...'],lead:'triangle',v:.19,perc:.8};
  CL.gelo={bpm:90,ac:[[52,m],[48,M],[43,M],[50,D]],mel:['B...E.B.','C...G.E.','B...7...','9.C.9...'],mel2:['G...E...','E.C.7...','E.B.7.B.','C...9...'],lead:'sine',v:.24,perc:.3};
  CL.doce={bpm:132,ac:[[48,M],[53,M],[50,m],[55,D]],mel:['7.7.C.E.','C.9.5.9.','E.C.9.5.','7.B.D...'],mel2:['G.E.C.E.','C.C.9.C.','9.C.E.9.','B.D.7...'],lead:'square',v:.07,perc:1};
  CL.neon={bpm:128,ac:[[45,m],[41,M],[48,M],[43,M]],mel:['9.99C.9.','9.C.E.C.','7.77C.E.','E.D.B...'],mel2:['G.GGE.C.','C.9.5.9.','E.C.7.C.','B.BBD...'],lead:'square',v:.07,perc:1.4};
  CL.lava={bpm:138,ac:[[40,m],[40,m],[43,M],[47,D]],mel:['4.44B.7.','4.47B.E.','7.B.E.B.','B.9.6...'],mel2:['E.EGE.B.','G.E.B.7.','E.B.7.B.','6.9.B...'],lead:'square',v:.07,perc:1.4};
  const tom=c=>'0123456789ABCDEFG'.indexOf(c);
  function agenda(){
    if(!ac||ac.state!='running')return;
    if(prox<ac.currentTime)prox=ac.currentTime+.06;
    while(prox<ac.currentTime+.18){
      const c=CL[clima],d=60/c.bpm/2,i=passo%32,b=i>>3,e=i&7,[r,tp]=c.ac[b],t=prox+(e&1?d*.12:0),volta=(passo>>5)%4;
      if(ligM){
        if(e==0||e==3||e==6)nota(mus,hz(r-12+(e==6?7:0)),t,d*1.7,'sine',.42);
        nota(mus,hz(r+12+tp[[0,2,1,3,2,1,3,2][e]]),t,d*1.3,'triangle',.07);
        if(e==0)for(const q of tp)nota(mus,hz(r+12+q),t,d*7,'sine',.045);
        const q=tom((volta==1?c.mel2:c.mel)[b][e]);if(q>=0&&volta!=3){nota(mus,hz(72+q),t,d*1.8,c.lead,c.v);if(volta==2)nota(mus,hz(60+q),t,d*1.6,'triangle',c.v*.5)}
        if(volta==2&&(e==2||e==5))nota(mus,hz(r+24+tp[(e+b)%4]),t,d*.8,'sine',.07);
        if(c.perc&&volta==3&&b==3&&e>3)chia(mus,t,.08,.16*c.perc,1500+e*200);
        if(volta==3&&!(e&1))nota(mus,hz(84+tp[(e/2+b)%4]-12),t,d*2.2,'sine',.1);
        if(c.perc){if(e==0||e==4)nota(mus,130,t,.13,'sine',.4*c.perc,45);if(e==2||e==6)chia(mus,t,.09,.13*c.perc,1900);chia(mus,t,.03,.05*c.perc,8500,'highpass')}
      }
      prox+=d;passo++;
    }
  }
  const E={
    pulo:(t,c)=>{const q={pipo:1,caco:1.25,leco:.9,lili:1.4,joca:.7,zeca:.8}[c]||1;nota(fx,290*q,t,.13,c=='zeca'||c=='joca'?'triangle':'sine',.2,560*q)},
    bolha:t=>{nota(fx,500,t,.1,'sine',.2,1500);chia(fx,t,.05,.08,4000)},
    mola:t=>{nota(fx,220,t,.34,'triangle',.28,1050);nota(fx,330,t+.05,.3,'sine',.15,1500)},
    perola:(t,n=0)=>{const q=[0,2,4,7,9,12,14,16][Math.min(n,7)];nota(fx,hz(81+q),t,.1,'triangle',.16);nota(fx,hz(88+q),t+.05,.16,'sine',.13)},
    mosca:(t,n=1)=>{const q=[0,2,4,7,9][(n-1)%5]+12*Math.min(1,Math.floor((n-1)/5));nota(fx,hz(69+q),t,.14,'sine',.2);if(n%5==0)[0,4,7].forEach((z,i)=>nota(fx,hz(81+z),t+.06+i*.05,.25,'triangle',.16))},
    pisa:t=>{nota(fx,480,t,.16,'square',.07,120);chia(fx,t,.1,.2,900)},
    dor:t=>{nota(fx,380,t,.5,'sawtooth',.13,65);chia(fx,t,.25,.25,500)},
    cai:t=>nota(fx,620,t,.7,'triangle',.18,90),
    jato:t=>{chia(fx,t,.95,.4,500,'bandpass',2600);nota(fx,130,t,.8,'sawtooth',.1,620)},
    casco:t=>{[0,4,7].forEach((q,i)=>nota(fx,hz(60+q),t+i*.05,.35,'triangle',.18))},
    quebra:t=>{chia(fx,t,.3,.4,2500);nota(fx,900,t,.25,'triangle',.18,200)},
    rabo:t=>{for(let i=0;i<4;i++)nota(fx,240+i*120,t+i*.06,.14,'triangle',.2,480+i*180)},
    gruda:t=>{nota(fx,700,t,.2,'sine',.2,350);nota(fx,350,t+.15,.3,'sine',.2,900)},
    morde:t=>{for(const a of[0,.11]){chia(fx,t+a,.05,.5,1500);nota(fx,190,t+a,.07,'square',.12,90)}},
    /* comendo: cada personagem tem a sua mordida */
    come:(t,c)=>{const n=.9+Math.random()*.2,croc=(a,f,v=.42)=>{chia(fx,a,.045,v,f*n,'bandpass',f*.5);nota(fx,f*.14*n,a,.06,'triangle',.2,f*.06)};
      if(c=='caco'){for(const a of[0,.1]){chia(fx,t+a,.022,.5,4200,'highpass');nota(fx,1900*n,t+a,.03,'square',.07,900)}croc(t+.2,2100,.3)}
      else if(c=='pipo'){nota(fx,260*n,t,.11,'sine',.3,900);chia(fx,t,.1,.14,800,'bandpass',2600);nota(fx,190,t+.13,.09,'sine',.26,90)}
      else if(c=='zeca'){nota(fx,900*n,t,.07,'sine',.2,260);nota(fx,150*n,t+.09,.13,'sine',.34,70);nota(fx,420,t+.22,.05,'sine',.16,760)}
      else if(c=='joca'){nota(fx,120*n,t,.1,'sawtooth',.16,55);croc(t,900,.6);croc(t+.13,1200);croc(t+.25,1000,.34)}
      else{const f=c=='lili'?2300:1600;croc(t,f);croc(t+.1,f*1.15,.34);croc(t+.19,f*.95,.26)}},
    lingua:t=>{nota(fx,200,t,.17,'sine',.28,1300);nota(fx,1300,t+.17,.16,'sine',.18,300)},
    item:t=>[0,4,7,12].forEach((q,i)=>nota(fx,hz(72+q),t+i*.055,.18,'triangle',.18)),
    voo:t=>{chia(fx,t,1.6,.3,400,'bandpass',3200);[0,7,12,16].forEach((q,i)=>nota(fx,hz(64+q),t+i*.09,.3,'triangle',.15))},
    zona:t=>[0,7,12,16,19].forEach((q,i)=>nota(fx,hz(67+q),t+i*.09,.45,'triangle',.15)),
    splash:t=>{chia(fx,t,.55,.5,900,'bandpass',3500);chia(fx,t+.08,.4,.25,5000,'highpass')},
    recorde:t=>[0,0,0,4,7,12].forEach((q,i)=>nota(fx,hz(72+q),t+[0,.1,.2,.3,.42,.56][i],.35,'triangle',.22)),
    libera:t=>{[0,4,7,12,16,19,24].forEach((q,i)=>nota(fx,hz(67+q),t+i*.07,.5,'triangle',.17));chia(fx,t+.45,.7,.1,9000,'highpass')},
    toque:t=>nota(fx,660,t,.06,'sine',.12,880),
    nega:t=>{nota(fx,220,t,.12,'square',.06);nota(fx,175,t+.12,.18,'square',.06)},
    chefe:t=>{[0,0,-1,0].forEach((q,i)=>nota(fx,hz(45+q),t+i*.16,.3,'sawtooth',.1));chia(fx,t,.5,.2,300)},
    vence:t=>[0,4,7,12,7,12,16].forEach((q,i)=>nota(fx,hz(69+q),t+i*.085,.35,'triangle',.2)),
    vento:t=>chia(fx,t,.4,.16,700,'bandpass',2400),
    bau:t=>{nota(fx,140,t,.15,'square',.08,260);[0,4,7,11,14].forEach((q,i)=>nota(fx,hz(74+q),t+.12+i*.06,.3,'triangle',.18))},
    tiro:t=>nota(fx,760,t,.16,'triangle',.14,240),
    raio:t=>{chia(fx,t,.3,.3,3500,'bandpass',500);nota(fx,90,t,.3,'sawtooth',.1,45)},
    racha:t=>[0,1,2].forEach(i=>nota(fx,150-i*30,t+i*.05,.07,'square',.06)),
    compra:t=>[0,5,9,12].forEach((q,i)=>nota(fx,hz(76+q),t+i*.06,.22,'triangle',.18)),
    tom:(t,n=0)=>{const q=[0,2,4,7,9,12,14,16][n];nota(fx,hz(69+q),t,.28,'triangle',.26);nota(fx,hz(81+q),t,.14,'sine',.1)},
    erra:t=>{nota(fx,150,t,.09,'triangle',.12,95);chia(fx,t,.04,.07,700)},
    batida:t=>{nota(fx,150,t,.13,'sine',.34,48);chia(fx,t,.03,.08,6000,'highpass')},
    pronto:t=>{nota(fx,hz(79),t,.12,'triangle',.16);nota(fx,hz(86),t+.1,.25,'triangle',.16)}
  };
  /* música gravada (jogo de dança): o relógio do áudio manda no andamento das notas */
  const faixa=(()=>{let no,gn,buf,url,t0=0,p0=0,vb,vn;return{
    /* vaia da plateia: carrega junto com a música e toca quando a pessoa é eliminada */
    async preparaVaia(u){if(vb||!ac)return;try{const r=await fetch(u);if(r.ok)vb=await ac.decodeAudioData(await r.arrayBuffer())}catch{}},
    vaia(){if(no){const o=no,h=gn;no=null;try{o.playbackRate.setTargetAtTime(.25,ac.currentTime,.22);h.gain.setTargetAtTime(0,ac.currentTime+.25,.16);o.stop(ac.currentTime+1.1);o.onended=()=>{o.disconnect();h.disconnect()}}catch{}}if(!ac)return;const t=ac.currentTime+.25;if(vb){vn=ac.createBufferSource();vn.buffer=vb;vn.connect(fx);vn.start(t);return}
      /* sem o arquivo: 22 vozes fazendo "uuuu" um pouco desencontradas, mais o rumor da plateia */
      const sr=ac.sampleRate,n=Math.floor(sr*3.3),q=ac.createBuffer(1,n,sr),x=q.getChannelData(0),vz=Array.from({length:22},(_,i)=>({f:95+Math.random()*150,i:Math.random()*.35,d:2+Math.random()*.9,v:4+Math.random()*2,p:0,a:.5+Math.random()*.5}));
      for(const v of vz){let a=0,b=0,c=0,e=0;const k1=2*Math.PI*340/sr,k2=2*Math.PI*760/sr;for(let i=0;i<n;i++){const s=i/sr-v.i;if(s<0)continue;if(s>v.d)break;v.p+=v.f*(1.12-.2*Math.min(1,s/v.d)+.012*Math.sin(s*v.v*6.28))/sr;const w=2*(v.p%1)-1;a+=k1*(w-a-.35*b);b+=k1*a;c+=k2*(w-c-.3*e);e+=k2*c;x[i]+=(b+.22*c)*v.a*Math.min(1,s*6)*Math.min(1,(v.d-s)*2.2)}}
      let r=0,m=0;for(let i=0;i<n;i++){r+=.07*(Math.random()*2-1-r);x[i]+=r*2.4*Math.min(1,i/sr*4)*Math.min(1,(n-i)/sr*1.5);m=Math.max(m,Math.abs(x[i]))}for(let i=0;i<n;i++)x[i]*=.75/m;
      vn=ac.createBufferSource();vn.buffer=q;vn.connect(fx);vn.start(t)},
    async carrega(u){abre();if(!ac)return null;if(url==u&&buf)return true;try{const r=await fetch(u);if(!r.ok)return false;const b=await ac.decodeAudioData(await r.arrayBuffer());buf=b;url=u;return true}catch{return false}},
    toca(t,som){this.para();if(!ac||!buf)return;gn=ac.createGain();gn.gain.value=som?.85:0;gn.connect(mst);no=ac.createBufferSource();no.buffer=buf;no.connect(gn);t0=ac.currentTime+.05;p0=t;no.start(t0+Math.max(0,-t),Math.max(0,t));this.som=som},
    para(){if(vn){try{vn.stop()}catch{}vn=null}if(no){try{no.stop()}catch{}no.disconnect();gn.disconnect();no=null}},
    falha(v){if(no&&this.som)gn.gain.setTargetAtTime(v?.3:.85,ac.currentTime,v?.02:.05)},
    agora(){return no&&ac.state=='running'?ac.currentTime-t0+p0-(ac.outputLatency||ac.baseLatency||0):null}}})();
  return{abre,faixa,
    fx(n,a){if(ligS&&ac&&ac.state=='running')try{E[n](ac.currentTime+.002,a)}catch{}},
    /* ronco do carrinho: precisa ser chamado a cada instante; se parar de chamar, ele some sozinho */
    motor(v){if(!ligS||!ac||ac.state!='running')return;const t=ac.currentTime;if(!mot){const o=ac.createOscillator(),p=ac.createOscillator(),f=ac.createBiquadFilter(),q=ac.createGain();o.type='sawtooth';p.type='square';f.type='lowpass';q.gain.value=0;o.connect(f);p.connect(f);f.connect(q).connect(fx);o.start();p.start();mot={o,p,f,q,t:0}}if(t-mot.t<.04)return;mot.t=t;
      mot.o.frequency.setTargetAtTime(38+v*95,t,.06);mot.p.frequency.setTargetAtTime(19+v*47,t,.06);mot.f.frequency.setTargetAtTime(220+v*620,t,.06);const q=mot.q.gain;q.cancelScheduledValues(t);q.setTargetAtTime(v?.035+v*.05:0,t,.04);q.setTargetAtTime(0,t+.15,.05)},
    clima(c){if(c!=clima){clima=c;passo-=passo%32}},
    toca(){abre();if(!toca){toca=true;tm=setInterval(agenda,60)}},
    dorme(v){if(!ac)return;v?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})},
    abafa(v){if(ac)abafa.frequency.setTargetAtTime(v?700:9000,ac.currentTime,.12)},
    /* o ouvido percebe o volume em curva, por isso o quadrado */
    vol(v){volume=v*v;if(ac)geral.gain.setTargetAtTime(volume,ac.currentTime,.03)},
    liga(m,s){ligM=m;ligS=s;if(ac){mus.gain.setTargetAtTime(m?.34:0,ac.currentTime,.05);fx.gain.setTargetAtTime(s?.9:0,ac.currentTime,.02)}},
    estado:()=>({vol:ac?+geral.gain.value.toFixed(3):volume,ac:ac?.state,passo,clima})};
})();
