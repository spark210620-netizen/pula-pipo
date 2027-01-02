/* Central de jogos e os joguinhos extras. Todos dividem personagem, acessório e pérolas com o Pula, Pipo! */
const JOGOS={
  trav:{n:'Travessia Maluca',u:'travessia',us:'travessias',d:'Toque para avançar. Deslize para os lados ou para trás.',df:'Use as setas para andar',clima:'floresta',ini:()=>iniciaTrav(),passo:d=>passoTrav(d),pinta:()=>pintaTrav()},
  voa:{n:'Aperto no Recife',u:'coral',us:'corais',d:'Toque para nadar para cima',df:'Aperte espaço para nadar para cima',clima:'mar',ini:()=>iniciaVoa(),passo:d=>passoVoa(d),pinta:()=>pintaVoa()}
};
const J={};const ehMini=m=>Object.hasOwn(JOGOS,m);
const perJ=(x,y)=>{J.per++;$('hp').textContent=J.per;Som.fx('perola',J.per%8);vibra(6);puff(x,y,6,'#fff')};
function iniciaJ(id){
  volta();Som.faixa.para();delete J.sim;delete J.erro;delete J.fim;G.antes=null;G.tutor=null;
  Object.assign(G,{modo:id,t:0,fx:[],treme:0,mapa:EVENTO&&id!='voa'?4:0,cam:0,zoom:1});
  Object.assign(J,{id,rec0:S.jg[id]||0,pts:0,per:0,morto:0,ini:0,guardou:0});
  JOGOS[id].ini();Som.liga(S.mus&&!JOGOS[id].semMusica,S.som);
  telas('hud');$('hud').classList.add('mini');$('m').textContent='0';$('hp').textContent='0';placar(0,J.rec0);
  $('mao').hidden=true;$('zona').classList.remove('vai');$('dica').textContent=fino?JOGOS[id].df:JOGOS[id].d;$('dica').style.opacity=1;$('dica').style.top=id=='ritmo'?'44%':id=='come'?'31%':'';$('zona').style.top=id=='come'?'29%':'';
  Som.clima(EVENTO?EVENTO.clima:JOGOS[id].clima);Som.abafa(0);
}
/* guarda pérolas e recorde uma vez só, no fim ou ao sair no meio */
const pecaJ=(x,y)=>pegaEv({x,y},(i,n)=>{J.per+=n;$('hp').textContent=J.per},1);
function guardaJ(){if(J.guardou)return false;J.guardou=1;const r=!J.perdeu&&J.pts>(S.jg[J.id]||0);S.jg[J.id]=r?J.pts:S.jg[J.id]||0;S.per+=J.per;save();return r}
function morreJ(som){if(J.morto)return;J.morto=.001;treme(.35);Som.fx(som);vibra([50,40,80])}
function fimJ(){
  const r=guardaJ(),j=JOGOS[J.id];G.modo='fim';Som.liga(S.mus,S.som);Som.abafa(1);
  $('jT').textContent=r&&J.pts?'Novo recorde!':j.n;$('jM').textContent=J.pts;$('jR').textContent=(J.pts==1?j.u:j.us)+'. Seu recorde é '+S.jg[J.id]+'.'+(j.extra?.()||'');
  $('jP').textContent='+'+J.per+(J.per==1?' pérola':' pérolas');telas('fimJ');if(r&&J.pts)Som.fx('recorde');
  $('jS').hidden=$('jV').hidden=true;j.fecha?.(r);
}
function quadroJ(d){
  if(G.modo=='hub')return pintaHub(d);
  const n=Math.max(1,Math.ceil(d*120));for(let i=0;i<n&&ehMini(G.modo);i++){
    if(J.morto){J.morto+=d/n;if(J.morto>1)return fimJ()}
    JOGOS[J.id].passo(d/n)}
  for(const f of G.fx){f.x+=f.vx*d;f.y+=f.vy*d;if(f.gr)f.vy+=f.gr*d;f.l-=d*1.5}G.fx=G.fx.filter(f=>f.l>0);
  pintaJ();
}
function pintaJ(){
  g.save();if(G.treme>0){const k=G.treme*22;g.translate((R()-.5)*k,(R()-.5)*k)}
  JOGOS[J.id].pinta();
  for(const f of G.fx){g.globalAlpha=clamp(f.l,0,1)*.9;if(f.s){g.font='400 19px "Lilita One",sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#07143c';g.strokeText(f.s,W/2+f.x,f.y-G.cam);g.fillStyle=f.c;g.fillText(f.s,W/2+f.x,f.y-G.cam)}else disc(g,W/2+f.x,f.y-G.cam,f.r,f.c)}g.globalAlpha=1;g.restore();
}
const pontoJ=n=>{J.pts=n;$('m').textContent=n;placar(n,J.rec0);if(J.rec0&&n==J.rec0+1){aviso('Novo recorde!');Som.fx('recorde')}};
const comecaJ=()=>{if(!J.ini){J.ini=1;$('dica').style.opacity=0}};

/* ---------- Atravessa: rua e rio, uma casa por vez ---------- */
const COL=7;let CS=57;
const LIM=()=>COL*CS/2;
const colX=c=>(c-(COL-1)/2)*CS, xCol=x=>clamp(Math.round(x/CS+(COL-1)/2),0,COL-1);
function iniciaTrav(){CS=Math.min(PW,440)/COL;Object.assign(J,{fs:[],livre:3,tipo:'grama',resta:4,x:0,r:0,pulo:0,x0:0,x1:0,r0:0,r1:0,camR:0,olha:1,dir:1,fila:null});for(let i=-5;i<22;i++)novaFila(i)}
function novaFila(r){
  const f={r,k:'grama',arv:[],o:[],per:-1};
  if(r<0){f.arv=[0,1,2,3,4,5,6].filter(c=>r<-2||c<1||c>5)}
  else{
    if(J.resta<=0){J.tipo=J.tipo=='grama'?(R()<.58?'rua':'rio'):'grama';J.resta=J.tipo=='grama'?1+(R()<.5):1+Math.floor(R()*(J.tipo=='rua'?2+Math.min(2,r/30):1+Math.min(2,r/25)))}
    J.resta--;f.k=J.tipo;
    if(f.k=='grama'){ // sempre sobra uma coluna livre ligada à da fila anterior
      const a=J.livre,b=clamp(a+Math.floor(R()*3)-1,0,COL-1);J.livre=b;if(r>1)for(let c=0;c<COL;c++)if(c!=a&&c!=b&&R()<.3)f.arv.push(c);
      if(r>2&&R()<.4){const l=[...Array(COL).keys()].filter(c=>!f.arv.includes(c));f.per=l[Math.floor(R()*l.length)];f.ev=EVENTO&&R()<.5}
    }else{
      const q=Math.min(1,r/90),rio=f.k=='rio';J.dir=-J.dir;f.v=J.dir*(rio?mix(32,62,q)+R()*18:mix(60,125,q)+R()*45);
      let x=0;while(x<Math.max(W,PW)+190){const w=rio?CS*(1.7+R()*mix(1,.5,q)):R()<.2?CS*1.7:CS*1.05,v=rio?CS*(.7+R()*mix(.5,1,q)):CS*(mix(2.4,1.7,q)+R()*2);f.o.push({x:x+w/2,w,c:Math.floor(R()*5)});x+=w+v}f.P=x;f.a=R()*x;
      if(!rio&&R()<.25)f.per=Math.floor(R()*COL);
    }}
  J.fs.push(f);
}
const filaR=r=>J.fs.find(f=>f.r==r), objX=(f,o)=>mod(o.x+f.a,f.P)-f.P/2;
function andaTrav(dx,dr){
  if(G.modo!='trav'||J.morto)return;if(J.pulo>0){J.fila=[dx,dr];return}
  const r=J.r+dr,f=filaR(r);if(!f)return;comecaJ();let x=J.x+dx*CS;if(dx)J.olha=dx;
  if(Math.abs(x)>LIM()-10){J.bate=.3;J.lado=Math.sign(x);Som.fx('toque');vibra(12);return}
  if(f.k!='rio')x=colX(xCol(x));if(f.k=='grama'&&f.arv.includes(xCol(x))){Som.fx('toque');return}
  Object.assign(J,{pulo:.0001,x0:J.x,x1:x,r0:J.r,r1:r});Som.fx('pulo',S.ch);vibra(8);
}
function passoTrav(d){
  for(const f of J.fs)if(f.v)f.a+=f.v*d;if(J.bate>0)J.bate-=d;
  if(J.morto)return;
  if(J.pulo>0){J.pulo+=d/.13;const k=Math.min(1,J.pulo);J.x=mix(J.x0,J.x1,k);J.r=k<.5?J.r0:J.r1;
    if(k>=1){J.pulo=0;J.r=J.r1;J.x=J.x1;if(J.r>J.pts){const a=zonaT(J.pts),b=zonaT(J.r);if(a!=b){aviso(b.n);Som.fx('zona')}pontoJ(J.r)}
      const f=filaR(J.r);if(f.per>=0&&Math.abs(colX(f.per)-J.x)<CS*.6){f.per=-1;(f.ev?pecaJ:perJ)(J.x,yTrav(J.r))}
      if(f.k=='rio'&&!f.o.some(o=>Math.abs(objX(f,o)-J.x)<o.w/2+5)){puff(J.x,yTrav(J.r),22,'#dff8ff',240,500);J.agua=1;morreJ('splash');return}
      if(J.fila){const q=J.fila;J.fila=null;andaTrav(...q)}}
  }
  const f=filaR(J.r);
  if(f.k=='rio'&&!J.pulo){J.x+=f.v*d;if(Math.abs(J.x)>LIM()-4){J.agua=1;puff(J.x,yTrav(J.r),22,'#dff8ff',240,500);return morreJ('splash')}}
  if(f.k=='rua'&&f.o.some(o=>Math.abs(objX(f,o)-J.x)<o.w/2+10)){J.agua=0;puff(J.x,yTrav(J.r),12,'#fff',220);return morreJ('dor')}
  if(J.ini)J.camR+=Math.min(.75,.3+J.pts*.004)*d;J.camR=mix(J.camR,Math.max(J.camR,J.r),1-Math.exp(-5*d));
  while(J.fs[J.fs.length-1].r<J.camR+18)novaFila(J.fs[J.fs.length-1].r+1);while(J.fs[0].r<J.camR-7)J.fs.shift();
  if(yTrav(J.r)>H+14){J.agua=0;morreJ('cai')}
}
const yTrav=r=>H*.66-(r-J.camR)*CS;
/* durante um evento, o chão e os enfeites mudam junto */
const GRA=EVENTO?.id=='natal'?['#cfe2f4','#bcd5ec']:EVENTO?[cla(EVENTO.chao[0],.16),EVENTO.chao[0]]:['#7ccc54','#70c24a'];
const NATAL=EVENTO?.id=='natal';
const ZT=[{n:'Campo',g:GRA,rio:'#2f9fe0',rua:'#4a5168'},{n:'Deserto',g:['#f2d08a','#e9c274'],rio:'#2fb5c9',rua:'#8a6a50',p:'cacto'},{n:'Neve',g:['#e6f1fb','#d3e5f5'],rio:'#4f8fd8',rua:'#5d6b86',p:'pinho'},{n:'Terra dos Doces',g:['#ffc4de','#ffb0d2'],rio:'#8a4a2c',rua:'#a86ac9',p:'pirulito'},{n:'Cidade à Noite',g:['#2f4a78','#284069'],rio:'#1b2f7a',rua:'#1d2238',p:'poste'}];
const zonaT=r=>ZT[Math.floor(Math.max(0,r)/30)%ZT.length];
const pecaD=(x,y)=>{g.save();g.translate(x,y);disc(g,0,0,19,'#ffffff55');const k=1+Math.sin(G.t*5)*.07;g.scale(k,k);EVENTO.peca1();g.restore()};
const arbusto=(x,y,i,p)=>{if(p)return planta(x,y,i,p);oval(g,x,y+CS*.32,CS*.36,CS*.11,'#1f5a2855');if(i%3==2){disc(g,x,y+4,CS*.32,'#8f98a8','#4f586a',1.6);disc(g,x-6,y-4,CS*.1,'#ffffff55');return}g.fillStyle='#7a4a26';g.fillRect(x-4,y+4,8,CS*.3);for(const[a,b,q]of[[-.17,.04,.24],[.17,.04,.24],[0,-.16,.3]])disc(g,x+a*CS,y+b*CS,CS*q,i%2?'#3aa04a':'#2f8f5a','#1c5a2c',1.4);disc(g,x-5,y-CS*.24,3,'#ffffff55')};
function planta(x,y,i,p){const s=CS/57;g.save();g.translate(x,y);g.scale(s,s);oval(g,0,18,19,6,'#0003');const E='#07143c';
  if(i%3==2){const c=p=='pinho'?'#b9cbe0':p=='cacto'?'#c98a5a':p=='poste'?'#56648f':'#fff0f6';disc(g,0,5,17,c,esc(c,.5),1.6);oval(g,-5,-3,6,3,'#ffffff77',null,-.4)}
  else if(p=='cacto'){for(const[w,c]of[[15,'#1c5a2c'],[11.5,'#4fae5a']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(0,16);g.lineTo(0,-20);g.stroke();g.lineWidth=w*.72;g.beginPath();g.moveTo(0,3);g.lineTo(-15,1);g.lineTo(-15,-9);g.moveTo(0,-3);g.lineTo(15,-5);g.lineTo(15,-15);g.stroke()}g.strokeStyle='#ffffff66';g.lineWidth=1.6;g.beginPath();g.moveTo(-3,12);g.lineTo(-3,-18);g.stroke();disc(g,2,-25,4,'#ff6fa8','#a8305a',1)}
  else if(p=='pinho'){g.fillStyle='#6a4226';g.fillRect(-3.5,8,7,11);for(let k=0;k<3;k++){const q=20-k*4,Y=10-k*13;poli(g,[[-q,Y],[0,Y-19],[q,Y]],'#3a8f78','#1a4a48',1.5);poli(g,[[-q*.5,Y-9],[0,Y-19],[q*.5,Y-9],[q*.2,Y-7],[0,Y-10],[-q*.2,Y-7]],'#fff')}}
  else if(p=='pirulito'){g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(0,18);g.lineTo(0,-8);g.stroke();const c=i%2?'#ff5f9a':'#8f6bff';disc(g,0,-14,16,cla(c,.2),esc(c,.45),1.6);g.strokeStyle='#ffffffcc';g.lineWidth=3;g.beginPath();for(let t=0;t<TAU*1.9;t+=.3)g.lineTo(Math.cos(t)*t*1.15,-14+Math.sin(t)*t*1.15);g.stroke()}
  else{disc(g,0,-16,24,'#ffe27a22');g.strokeStyle=E;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(0,18);g.lineTo(0,-10);g.stroke();g.strokeStyle='#8fa0c8';g.lineWidth=3;g.stroke();disc(g,0,-16,9,'#ffe27a',E,2);disc(g,-3,-19,3,'#fff')}
  g.restore()}
function carro(x,y,o,dir){
  const w=o.w,c=['#ff5f6d','#ffb52e','#4fb8ff','#8f6bff','#5fd07a'][o.c],h=CS*.6;g.save();g.translate(x,y);g.scale(dir,1);oval(g,0,h*.5,w*.48,6,'#0005');
  g.strokeStyle='#07143c';g.lineWidth=2;
  if(w>CS*1.5){g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2,-h*.75,w*.68,h*1.15,5);g.fill();g.stroke();g.fillStyle=c;g.fillRect(-w/2+5,-h*.3,w*.68-10,7);g.beginPath();g.roundRect(w*.2,-h*.45,w*.3,h*.85,[4,10,4,4]);g.fill();g.stroke();g.fillStyle='#cfeeff';g.fillRect(w*.33,-h*.32,w*.12,h*.3)}
  else{g.fillStyle=c;g.beginPath();g.roundRect(-w*.27,-h*.68,w*.5,h*.6,[9,11,0,0]);g.fill();g.stroke();g.fillStyle='#cfeeff';g.fillRect(-w*.2,-h*.55,w*.16,h*.32);g.fillRect(w*.01,-h*.55,w*.15,h*.32);g.fillStyle=c;g.beginPath();g.roundRect(-w/2,-h*.2,w,h*.58,9);g.fill();g.stroke();disc(g,w*.43,h*.02,3.5,'#fff6b0')}
  for(const q of[-.28,.3])roda(w*q,h*.4,7.5,'#dfe6f5');g.restore();
}
function pintaTrav(){
  g.fillStyle=zonaT(J.r).g[1];g.fillRect(0,0,W,H);const t=G.t,fs=J.fs.slice().sort((a,b)=>b.r-a.r),E=W/2;
  for(const f of fs){const y=yTrav(f.r),c=y-CS/2;if(y<-CS*2||y>H+CS)continue;
    const zt=zonaT(f.r);if(f.k=='grama'){g.fillStyle=zt.g[f.r%2?0:1];g.fillRect(0,c,W,CS+1);g.fillStyle='#ffffff66';for(let i=0;i<4;i++)g.fillRect(mod(f.r*71+i*113,W),c+10+i*9,3,3)}
    else if(f.k=='rua'){g.fillStyle=zt.rua;g.fillRect(0,c,W,CS+1);if(filaR(f.r+1)?.k=='rua'){g.fillStyle='#ffffff88';for(let x=-10;x<W;x+=46)g.fillRect(x,c-1.5,24,3)}else{g.fillStyle='#c9d2e4';g.fillRect(0,c,W,4)}}
    else{g.fillStyle=zt.rio;g.fillRect(0,c,W,CS+1);g.strokeStyle='#ffffff55';g.lineWidth=2;for(let i=0;i<4;i++){const x=mod(f.r*53+i*130+t*f.v*.6,W+60)-30,q=c+14+i%3*14;g.beginPath();g.moveTo(x,q);g.quadraticCurveTo(x+8,q-5,x+16,q);g.stroke()}}}
  const eu=()=>{const k=J.pulo||0,y=mix(yTrav(k?J.r0:J.r),yTrav(k?J.r1:J.r),Math.min(1,k))-Math.sin(Math.min(1,k)*Math.PI)*CS*.45,q=J.morto;if(q&&J.agua){if(q>.35)return;g.globalAlpha=1-q/.35}
    oval(g,E+J.x,yTrav(J.r)+CS*.33,CS*.34,CS*.1,'#0004');boneco(g,S.ch,S.cor,E+J.x,y-2,CS/104,t,{ac:S.ac,p:k?-.8:0,lx:J.olha*.4,ly:0,tonto:q,sy:q&&!J.agua?.45:1,sx:q&&!J.agua?1.25:1,noite:0});g.globalAlpha=1};
  for(const f of fs){const y=yTrav(f.r);if(y<-CS*2||y>H+CS)continue;
    if(f.k=='rio')for(const o of f.o){const x=E+objX(f,o);if(x<-o.w||x>W+o.w)continue;const h=CS*.62;g.beginPath();g.roundRect(x-o.w/2,y-h/2,o.w,h,h/2);g.fillStyle='#a8713c';g.fill();g.strokeStyle='#4a2c12';g.lineWidth=2;g.stroke();g.strokeStyle='#8a5a2c';for(const q of[-.16,.14]){g.beginPath();g.moveTo(x-o.w*.36,y+h*q);g.lineTo(x+o.w*.3,y+h*q);g.stroke()}oval(g,x+o.w/2-h*.3,y,h*.22,h*.38,'#e0b47a','#4a2c12',0,1.3)}
    if(f.per>=0){if(f.ev)pecaD(E+colX(f.per),y);else g.drawImage(perolaS(0),E+colX(f.per)-13,y-13+Math.sin(t*4)*2,26,26)}
    if(f.r==J.r)eu();
    if(f.k=='rua')for(const o of f.o){const x=E+objX(f,o);if(x>-o.w&&x<W+o.w)carro(x,y,o,Math.sign(f.v))}
    for(const c of f.arv){const i=c+f.r+9;if(EVENTO&&i%3==2){oval(g,E+colX(c),y+CS*.34,CS*.34,CS*.1,'#0003');g.save();g.translate(E+colX(c),y+CS*.32);g.scale(CS/74,CS/74);EVENTO.solo(0,i);g.restore()}else arbusto(E+colX(c),y,i,zonaT(f.r).p)}}
  cerca();
}
/* fora das 7 colunas não se anda: mata escura atrás de uma cerca */
function cerca(){
  const m=W/2-LIM();if(m<3)return;
  for(const s of[-1,1]){const x=W/2+s*LIM(),b=J.bate>0&&J.lado==s?Math.sin(J.bate*60)*4*J.bate/.3:0;
    g.fillStyle='#0b2a1ecc';g.fillRect(s<0?0:x,0,m,H);if(m<12)continue;
    const p0=Math.floor(J.camR-7),xx=x+s*6+b;
    for(let r=p0+24;r>=p0;r--)for(let c=0;c*CS<m-CS*.4;c++)arbusto(x+s*(CS*.85+c*CS),yTrav(r),mod(r*3+c*5,2),zonaT(r).p);
    g.fillStyle='#07265c55';g.fillRect(s<0?0:x+12,0,m-12,H);
    g.fillStyle='#4a2c12';g.fillRect(xx-5.5,0,11,H);g.fillStyle=J.bate>0&&J.lado==s?'#ffd76a':'#d9a05c';g.fillRect(xx-3.5,0,7,H);
    for(let r=p0;r<p0+24;r++){const y=yTrav(r);g.beginPath();g.roundRect(xx-8,y-CS*.3,16,CS*.5,5);g.fillStyle='#f2c98a';g.fill();g.strokeStyle='#4a2c12';g.lineWidth=2;g.stroke()}}
}

/* ---------- Nada: toques para passar entre os corais ---------- */
const ZV=[['Recife',0],['Fim de tarde','#ff8a4a',.34],['Mar profundo','#07184f',.62],['Mar de gelo','#d8f2ff',.42],['Fossa de lava','#6a1020',.55]];
const VX=()=>-PW*.2;
function iniciaVoa(){G.cam=-(H-46);Object.assign(J,{y:H*.42,vy:0,cs:[],dist:0,meio:H*.42,gira:0});
  /* os primeiros corais já estão na tela antes do primeiro toque */
  const fim=Math.max(W,PW)/2+50;let x=PW*.3;for(let i=0;x<fim;i++,x+=235)J.cs.push(novoCoral(x,i?205:235,i));J.prox=x-fim}
const novoCoral=(x,a,anda=1)=>{if(anda){/* nunca dois buracos na mesma altura: cada um sobe ou desce bastante, e mais ainda depois do começo */const n=J.cs.length+J.pts,lo=a/2+44,hi=H-46-a/2-26,p=mix(70,mix(130,215,Math.min(1,n/14)),R());let s=R()<.5?-1:1;if(J.meio+s*p<lo||J.meio+s*p>hi)s=-s;J.meio=clamp(J.meio+s*p,lo,hi)};const mv=J.pts>18&&R()<Math.min(.6,(J.pts-10)/70)?mix(16,38,Math.min(1,J.pts/70)):0;return{x,m:J.meio,m0:J.meio,mv,f:R()*6,a,c:Math.floor(R()*5),per:R()<.45,ev:EVENTO&&R()<.5}};
function nada(){if(G.modo!='voa'||J.morto)return;comecaJ();J.vy=-345;Som.fx('pulo',S.ch);vibra(6);puff(VX(),G.cam+J.y+20,3,'#e8fbff',50)}
function passoVoa(d){
  if(!J.ini){J.y=H*.42+Math.sin(G.t*3)*8;return}
  J.vy=Math.min(J.vy+1050*d,520);J.y+=J.vy*d;if(J.morto){J.y=Math.min(J.y,H-60);J.gira+=d*6;return}
  const q=Math.min(1,J.pts/50),v=mix(135,195,q);J.dist+=v*d;
  if(J.dist>J.prox){J.prox+=mix(235,215,q);J.cs.push(novoCoral(Math.max(W,PW)/2+50,mix(205,160,q)))}
  for(const c of J.cs){c.x-=v*d;if(c.mv)c.m=clamp(c.m0+Math.sin(J.dist*.011+c.f)*c.mv,c.a/2+30,H-46-c.a/2-14);
    if(!c.ok&&c.x<VX()){c.ok=1;pontoJ(J.pts+1);Som.fx('toque');if(J.pts%15==0){aviso(ZV[J.pts/15%ZV.length][0]);Som.fx('zona');J.zv=0}}
    if(c.per&&Math.hypot(c.x-VX(),c.m-J.y)<36){c.per=0;(c.ev?pecaJ:perJ)(VX()+10,G.cam+J.y)}
    if(Math.abs(c.x-VX())<29+15&&Math.abs(J.y-c.m)>c.a/2-16){puff(VX(),G.cam+J.y,14,'#fff',200);return morreJ('dor')}}
  J.cs=J.cs.filter(c=>c.x>-Math.max(W,PW)/2-60);
  if(J.y<14){J.y=14;J.vy=Math.max(0,J.vy)}if(J.y>H-62){J.y=H-62;puff(VX(),G.cam+J.y+14,12,'#ffe9b0',180);morreJ('cai')}
}
function pilar(x,y0,y1,c,cima){
  const cor=CC[c],w=58;if(y1-y0<4)return;const q=g.createLinearGradient(x-w/2,0,x+w/2,0);q.addColorStop(0,cla(cor,.25));q.addColorStop(.45,cor);q.addColorStop(1,esc(cor,.4));
  const b=cima?y1:y0,s=cima?-1:1;g.lineJoin='round';
  for(const[e,k]of[['#07143c',7],['#ffffff',3.5]]){g.strokeStyle=e;g.lineWidth=k;g.beginPath();g.roundRect(x-w/2+5,y0,w-10,y1-y0,8);g.stroke();g.beginPath();g.roundRect(x-w/2,cima?b-24:b,w,24,11);g.stroke()}
  g.fillStyle=q;g.beginPath();g.roundRect(x-w/2+5,y0,w-10,y1-y0,8);g.fill();
  for(let i=0;i*34<y1-y0-44;i++){const y=b+s*(44+i*34);disc(g,x+(i%2?11:-11),y,5.5,esc(cor,.25));disc(g,x+(i%2?10:-12),y-1.5,3,cla(cor,.35))}
  g.fillStyle=q;g.beginPath();g.roundRect(x-w/2,cima?b-24:b,w,24,11);g.fill();g.fillStyle='#ffffff55';g.beginPath();g.roundRect(x-w/2+7,(cima?b-24:b)+5,w*.45,4,2);g.fill();
}
function pintaVoa(){
  fundo();{const n=Math.floor(J.pts/15),q=J.zv=Math.min(1,(J.zv??1)+.012);for(const[i,k]of[[n-1,1-q],[n,q]]){const z=ZV[mod(i,ZV.length)];if(i>=0&&z[1]&&k>0){g.globalAlpha=z[2]*k;g.fillStyle=z[1];g.fillRect(0,0,W,H);g.globalAlpha=1}}if([2,4].includes(n%5)&&q>.3)for(let i=0;i<22;i++)disc(g,mod(i*97-J.dist*.3,W),mod(i*151+Math.sin(G.t+i)*9,H-60),1.5+Math.sin(G.t*3+i)*.8+i%3*.6,n%5==2?'#7fffe0bb':'#ffb52ebb')}if(EVENTO){g.save();g.globalAlpha=.4;EVENTO.fundo();g.restore();for(let i=0;i<12;i++)disc(g,mod(i*97-G.t*14,W+20)-10,mod(i*131-G.t*(26+i%4*9),H-50),2+i%3*1.6,'#ffffff33','#ffffff88',1)}for(const c of J.cs){const x=W/2+c.x;pilar(x,-20,c.m-c.a/2,c.c,1);pilar(x,c.m+c.a/2,H-40,c.c,0);if(c.per){if(c.ev)pecaD(x,c.m);else g.drawImage(perolaS(0),x-14,c.m-14,28,28)}}
  const fino3=['leco','lili','joca'].includes(S.ch);boneco(g,S.ch,S.cor,W/2+VX()-(fino3?5:0),J.y,fino3?.7:.6,G.t,{nado:S.ch!='pipo',ac:S.ac,p:clamp(-J.vy/500,-1,1),lx:.7,ly:clamp(J.vy/500,-1,1),tonto:J.morto,rot:J.morto?J.gira:clamp(J.vy/1100,-.3,.45),noite:0});
}

/* ---------- Central: uma prainha com o personagem e um lugar para cada jogo ---------- */
function hub(){
  volta();Som.faixa.para();G.casa='hub';G.antes=null;Object.assign(G,{modo:'hub',fx:[],mapa:0,treme:0,noite:0,tutor:null});telas('hub');Som.liga(S.mus,S.som);Som.clima('mar');Som.abafa(0);
  $('hP').textContent=S.per;turma();
  {const e=EVENTO?{id:EVENTO.id}:agenda()[0],b=$('evH');b.classList.toggle('on',!!EVENTO);pintaPeca(b.querySelector('canvas'),e.id);b.querySelector('strong').textContent=EVENTOS[e.id].n;b.querySelector('small').textContent=EVENTO?(S.acs.includes(EVENTO.premio)?'Prêmio ganho!':Math.min(nEv(),META_EV)+' de '+META_EV):'Dia '+e.i.getDate()+'/'+(e.i.getMonth()+1)}
  const rec=(id,t)=>$(id).querySelector('small').textContent=t;
  rec('lPula',S.best?'Recorde: '+S.best+' m':'');for(const id in JOGOS)rec({trav:'lTrav',voa:'lVoa'}[id]||'l_'+id,S.jg[id]?'Recorde: '+S.jg[id]+(JOGOS[id].u=='metro'?' m':''):'');
}
function pintaHub(d){
  if(G.mj>0)G.mj-=d*1.9;if(G.fala>0)G.fala-=d;
  const r=$('meio').getBoundingClientRect(),X=(r.x+r.width/2)/K,Y=(r.y+r.height/2)/K,z=clamp(r.height/K/124,.6,1.9);J.hx=r.x+r.width/2;J.hy=r.y+r.height/2;J.hr=60*z*K;
  const areia=Y+26*z,mar=areia-Math.max(46,H*.09),t=G.t;g.fillStyle=grad(0,mar,'#39a9ee','#c9f0ff');g.fillRect(0,0,W,mar+2);
  disc(g,W*.82,H*.13,60,'#fff7c033');disc(g,W*.82,H*.13,34,'#fff3b0');for(let i=0;i<4;i++)nuvem(mod(i*150+t*6,W+200)-100,H*(.08+i*.07),.6+i%2*.35,'#ffffff','#dff2ff');
  g.fillStyle=grad(mar,areia+20,'#1b8fdc','#5fd4ee');g.fillRect(0,mar,W,areia-mar+20);g.strokeStyle='#ffffff77';g.lineWidth=2;for(let i=0;i<9;i++){const x=mod(i*83+t*9*(i%2?1:-1),W+40)-20,y=mar+10+(i*29)%(areia-mar-10);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+9,y-5,x+18,y);g.stroke()}
  g.fillStyle='#ffffffcc';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,areia-5+Math.sin(x*.025+t)*5);g.lineTo(W+20,H);g.fill();
  g.fillStyle=grad(areia,H,'#ffe9b0','#eebf72');g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,areia+4+Math.sin(x*.025+.4)*5);g.lineTo(W+20,H);g.fill();
  SOLO.pinta(areia);oval(g,X,Y+44*z,46*z,8*z,'#a8702a44');const y=Y+4-Math.sin(clamp(G.mj||0,0,1)*Math.PI)*26*z,p=1+Math.sin(t*2.6)*.02;
  boneco(g,S.ch,S.cor,X,y,z,t,{ac:S.ac,p:0,wave:1,lx:Math.sin(t*.7)*.6,ly:0,blink:t%3.4<.13,sx:2-p,sy:p,noite:0});
  if(G.fala>0){const s=FALAS[S.ch][G.fi];g.globalAlpha=clamp(G.fala*3,0,1);g.font='400 15px "Lilita One",sans-serif';g.textAlign='center';const w=g.measureText(s).width+24,yy=Math.max(24,y-74*z);g.fillStyle='#fff';g.beginPath();g.roundRect(X-w/2,yy-17,w,28,14);g.fill();poli(g,[[X-6,yy+10],[X+6,yy+10],[X,yy+18]],'#fff');g.fillStyle='#07265c';g.fillText(s,X,yy+3);g.globalAlpha=1}
}
/* cena de cada cartão, com as peças do próprio jogo. Desenhada uma vez */
function cartoes(){
  const faz=(id,fn)=>{const c=$(id).querySelector('canvas'),o=[g,W,H,G.cam,G.t,CS];g=c.getContext('2d');W=200;H=150;G.t=1.2;g.scale(2,2);try{fn()}finally{[g,W,H,G.cam,G.t,CS]=o}};
  const fundoC=(a,b)=>{const q=g.createLinearGradient(0,0,0,150);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,200,150)};
  const bicho=(ch,cor,x,y,z,o)=>boneco(g,ch,cor,x,y,z,1.2,{ac:null,p:0,lx:.3,ly:0,noite:0,...o});
  faz('lPula',()=>{fundoC('#2b6fd8','#a9e6ff');for(const[x,y,r]of[[24,16,1.6],[70,10,1.2],[176,22,1.7],[132,12,1.2]])disc(g,x,y,r,'#fff');nuvem(30,62,.55,'#ffffff','#dff2ff');nuvem(176,92,.5,'#ffffff','#dff2ff');
    for(const[x,y,w]of[[58,126,72],[150,60,64],[46,34,48]])g.drawImage(rochaS(w,0),x-w/2-5,y-8,w+10,44);
    g.strokeStyle='#fff';g.lineWidth=3.5;g.lineCap='round';g.setLineDash([1,9]);g.beginPath();g.moveTo(62,112);g.quadraticCurveTo(82,34,140,50);g.stroke();g.setLineDash([]);
    g.drawImage(perolaS(0),138,28,22,22);bicho('pipo','azul',98,76,.78,{p:-.8,ly:-.6,lx:.5})});
  faz('lTrav',()=>{const a=Object.assign({},J);CS=38;
    J.fs=[{r:0,k:'grama',arv:[0,5],o:[],per:-1},{r:1,k:'rua',arv:[],v:1,a:0,P:400,per:-1,o:[{x:158,w:42,c:0},{x:262,w:62,c:2}]},{r:2,k:'rio',arv:[],v:1,a:0,P:400,per:-1,o:[{x:140,w:72,c:0},{x:248,w:84,c:0}]},{r:3,k:'grama',arv:[1,4],o:[],per:3}];
    J.r=-99;J.camR=.72;J.pulo=0;J.morto=0;H=150;pintaTrav();for(const k in J)delete J[k];Object.assign(J,a);
    bicho('zeca','verde',98,116,.62,{ly:-.6,lx:0})});
  faz('lVoa',()=>{fundoC('#25a5ea','#0b4fae');g.fillStyle='#ffffff18';for(const x of[20,84,150])poli(g,[[x,0],[x+22,0],[x-8,150],[x-44,150]],'#ffffff18');
    pilar(42,-20,36,0,1);pilar(42,118,170,0,0);pilar(160,-20,58,4,1);pilar(160,132,170,4,0);g.drawImage(perolaS(0),149,84,22,22);for(const[x,y,r]of[[74,112,4],[66,98,2.6],[118,28,4],[192,100,3]])disc(g,x,y,r,'#ffffff44','#ffffffcc',1.2);
    bicho('caco','vermelho',96,78,.78,{nado:1,rot:-.1,lx:.8,p:.3})});
}

/* ---------- Controles ---------- */
let jt=null;
cv.addEventListener('pointerdown',e=>{
  if(G.modo=='voa')return nada();if(G.modo=='trav')jt={x:e.clientX,y:e.clientY,id:e.pointerId}});
const desliza=e=>{const x=e.clientX-jt.x,y=e.clientY-jt.y;if(Math.hypot(x,y)<22)return false;jt=null;Math.abs(x)>Math.abs(y)?andaTrav(Math.sign(x),0):andaTrav(0,y<0?1:-1);return true};
cv.addEventListener('pointermove',e=>{if(jt&&e.pointerId==jt.id&&G.modo=='trav')desliza(e)});
cv.addEventListener('pointerup',e=>{if(jt&&e.pointerId==jt.id){if(G.modo=='trav'&&!desliza(e))andaTrav(0,1);jt=null}});cv.addEventListener('pointercancel',()=>jt=null);
addEventListener('keydown',e=>{const a={ArrowUp:[0,1],w:[0,1],ArrowDown:[0,-1],s:[0,-1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[e.key];
  if(G.modo=='trav'&&a&&!e.repeat){e.preventDefault();andaTrav(...a)}if(G.modo=='voa'&&!e.repeat&&(e.key==' '||e.key=='ArrowUp')){e.preventDefault();nada()}});
$('meio').onclick=e=>{if(Math.hypot(e.clientX-J.hx,e.clientY-J.hy)<J.hr&&!(G.mj>0)){G.mj=1;G.fala=1.9;G.fi=((G.fi??-1)+1)%FALAS[S.ch].length;Som.fx('pulo',S.ch)}};
$('lPula').onclick=()=>{Som.fx('toque');G.casa='menu';menu()};$('lTrav').onclick=()=>iniciaJ('trav');$('lVoa').onclick=()=>iniciaJ('voa');
$('jA').onclick=()=>iniciaJ(J.id);$('jO').onclick=hub;$('bJo').onclick=()=>{Som.fx('toque');hub()};
$('evH').onclick=()=>{Som.fx('toque');pEvento()};$('troca').onclick=()=>{Som.fx('toque');hub()};
for(const[n,t,f]of[['bAc','Lojinha',pAcess],['bMi','Missões',pMissoes]]){const b=el('button');b.innerHTML=$(n).querySelector('svg').outerHTML;b.append(t);b.onclick=f;$('code').before(b)}
cartoes();

