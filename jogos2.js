/* Mais oito joguinhos da central, em versão simples.
   Cada um: ini (começo), passo (movimento), pinta (desenho), controles e demo (a cena do cartão). x é medido a partir do meio da tela. */
(()=>{
const M_=()=>W/2, topo=()=>J.demo?10:128/K, fl=Math.floor, sorteia=a=>a[fl(R()*a.length)];
const CORES=['#ff5f6d','#ffb52e','#4fb8ff','#8f6bff','#3fc47a','#ff7fc0'];
const eu=(x,y,z,o)=>boneco(g,S.ch,S.cor,M_()+x,y,z,G.t,{ac:J.demo?null:S.ac,p:0,lx:0,ly:0,noite:0,...o});
const premio=()=>({ev:!!EVENTO&&R()<.5});
const pintaPr=(x,y,o)=>{if(o.ev)pecaD(M_()+x,y);else g.drawImage(perolaS(0),M_()+x-14,y-14,28,28)};
const pegaPr=(x,y,o)=>(o.ev?pecaJ:perJ)(x,y);
const ceuJ=(a,b)=>{g.fillStyle=EVENTO?grad(0,H,...EVENTO.ceu):grad(0,H,a,b);g.fillRect(0,0,W,H);if(EVENTO){g.save();g.globalAlpha=.4;EVENTO.fundo();g.restore()}};
const lados=()=>{const m=(W-PW)/2;if(m<3)return;g.fillStyle='#07143c70';g.fillRect(0,0,m,H);g.fillRect(W-m,0,m,H);g.fillStyle='#ffffff88';g.fillRect(m-2,0,2,H);g.fillRect(W-m,0,2,H)};
const caixa=(x,y,w,h,r,c,s='#07143c',l=2)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}};
const figs={};
/* bichinho pronto em imagem, para desenhar muitos sem pesar */
const fig=(ch,cor,x,y,z)=>{const k=ch+cor+z,n=Math.ceil(140*z);let c=figs[k];if(!c){c=figs[k]=el('canvas');c.width=c.height=n*2;const o=g;g=c.getContext('2d');g.scale(2,2);try{boneco(g,ch,cor,n/2,n/2,z,1,{ac:null,p:0,lx:0,ly:0,noite:0})}finally{g=o}}g.drawImage(c,M_()+x-n/2,y-n/2,n,n)};
const umBicho=()=>{const ch=sorteia(Object.keys(CHARS));return[ch,sorteia(Object.keys(CHARS[ch].cores))]};
function peixe(x,y,r,c,dir,mau){
  g.save();g.translate(M_()+x,y);g.scale(dir<0?-1:1,1);if(mau)disc(g,0,0,r*1.16,'#ff2b4d22','#ff4f6dcc',2);
  const e=esc(c,.45),b=Math.sin(G.t*8+x*.05)*r*.12;g.lineJoin='round';poli(g,[[-r*.62,0],[-r*1.12,-r*.5+b],[-r*1.02,b],[-r*1.12,r*.5+b]],c,e,1.5);poli(g,[[-r*.2,-r*.5],[r*.1,-r*.86],[r*.34,-r*.48]],c,e,1.5);
  oval(g,0,0,r*.84,r*.6,c,e,0,1.8);oval(g,r*.05,r*.24,r*.55,r*.26,cla(c,.45));disc(g,r*.42,-r*.14,r*.17,'#fff',e,1);disc(g,r*.47,-r*.13,r*.085,'#07143c');
  if(mau){g.strokeStyle='#07143c';g.lineWidth=Math.max(1.5,r*.07);g.beginPath();g.moveTo(r*.24,-r*.42);g.lineTo(r*.58,-r*.27);g.stroke();for(let i=0;i<3;i++)poli(g,[[r*(.34+i*.14),r*.14],[r*(.46+i*.14),r*.14],[r*(.4+i*.14),r*.32]],'#fff',e,.8)}
  else{g.strokeStyle=e;g.lineWidth=1.6;g.beginPath();g.arc(r*.52,r*.06,r*.16,.3,1.9);g.stroke()}
  g.restore();
}
const coracao=(x,y,r,c)=>{g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.8,y-r*1.3,x,y-r*.4);g.bezierCurveTo(x+r*.8,y-r*1.3,x+r*1.7,y-r*.2,x,y+r);g.fillStyle=c;g.fill();g.strokeStyle='#07143c';g.lineWidth=2;g.stroke()};
const vidas=n=>{for(let i=0;i<3;i++)coracao(M_()+PW/2-22-i*27,J.demo?22:84/K,9,i<n?'#ff4f6d':'#07143c55')};
/* teclas seguradas, para os jogos de arrastar no computador */
const tec=new Set(),eixo=()=>[(tec.has('ArrowRight')||tec.has('d')?1:0)-(tec.has('ArrowLeft')||tec.has('a')?1:0),(tec.has('ArrowDown')||tec.has('s')?1:0)-(tec.has('ArrowUp')||tec.has('w')?1:0)];
const arrasta={move(x,y,dx){J.x=clamp(J.x+dx*1.25,-PW/2+30,PW/2-30)},mouse(x){J.x=clamp(x,-PW/2+30,PW/2-30)}};

const novos={
/* ---------- corrida em três faixas ---------- */
corre:{n:'Corre, Leco!',r:'Pule, role e desvie',u:'metro',us:'metros',d:'Deslize para os lados, para cima e para baixo',df:'Setas: desviar, pular e rolar',clima:'floresta',ch:['leco','verde'],
  ini(){Object.assign(J,{l:0,x:0,y:0,vy:0,rola:0,ag:0,fase:0,zc:null,zt:null,dist:0,ob:[],prox:800})},
  dir(dx,dy){if(dy<0){if(J.y<=0){J.vy=620;J.y=.1;J.rola=0;Som.fx('pulo',S.ch)}}else if(dy>0){J.rola=.62;if(J.y>0)J.vy=-900;Som.fx('vento')}else{J.l=clamp(J.l+dx,-1,1);Som.fx('toque')}},
  passo(d){if(J.morto)return;const q=Math.min(1,J.dist/15000),v=mix(330,680,q),pe=Math.sign(Math.sin(J.fase));
    J.fase+=d*(J.ini?9+v/52:9);J.ag+=((J.rola>.1&&J.y<=0?1:0)-J.ag)*(1-Math.exp(-20*d));if(!J.ini)return;
    /* poeirinha a cada passada */if(J.y<=0&&Math.sign(Math.sin(J.fase))!=pe)puff(J.x*PW*.27+pe*9,H*.8,J.ag>.5?4:2,'#fff3d6',55);J.dist+=v*d;J.x+=(J.l-J.x)*(1-Math.exp(-16*d));J.rola=Math.max(0,J.rola-d);
    if(J.y>0){J.vy-=2000*d;J.y=Math.max(0,J.y+J.vy*d)}
    while(J.prox<J.dist+1500){let f=[0,1,2].map(()=>R()<mix(.4,.72,q)?sorteia(['pula','rola','muro','muro']):0);if(f.every(k=>k=='muro'))f[fl(R()*3)]=0;if(f.every(k=>!k))f[fl(R()*3)]='muro';
      f.forEach((k,i)=>k&&J.ob.push({Z:J.prox,l:i-1,k,c:fl(R()*3)}));const gap=v*mix(1.25,.98,q);if(R()<.55){const l=fl(R()*3)-1,p=premio();J.ob.push({Z:J.prox+gap*.5,l,k:'per',...p})}J.prox+=gap}
    for(const o of J.ob){const z=o.Z-J.dist;if(o.fim||Math.abs(z)>20||Math.abs(J.x-o.l)>.52)continue;
      if(o.k=='per'){if(J.y<70){o.fim=1;pegaPr(J.x*PW*.27,H*.8-40,o)}}else if(o.k=='muro'||o.k=='pula'&&J.y<24||o.k=='rola'&&!(J.rola>0)){puff(J.x*PW*.27,H*.8-30,14,'#fff',200);return morreJ('dor')}}
    J.ob=J.ob.filter(o=>o.Z>J.dist-130&&!(o.fim&&o.k=='per'));const m=fl(J.dist/50);if(m>J.pts){const a=CORRIDA.idx(J.pts),b=CORRIDA.idx(m);if(a!=b){aviso(CORRIDA.em(m*50).n);Som.fx('zona')}pontoJ(m)}},
  pinta(){const Yh=H*.36,Yg=H*.8,LW=PW*.27,E=M_(),s=z=>230/(z+230),Y=z=>Yh+(Yg-Yh)*s(z);
    const l=CORRIDA.cena({E,LW,Yh,Yg,s,Y});for(const o of J.ob)l.push({...o,z:o.Z-J.dist});
    l.push({z:0,k:'eu'});l.sort((a,b)=>b.z-a.z);
    for(const o of l){if(o.z<-140||o.z>1400)continue;const k=s(o.z),x=E+(o.l||0)*LW*k,y=Y(o.z);
      if(o.k=='eu'){const ar=J.y>0,bal=ar?0:Math.abs(Math.sin(J.fase))*3*(1-J.ag);oval(g,E+J.x*LW,Yg+3,(ar?24:30)+J.ag*8,7,'#0004');eu(J.x*LW,Yg-21-J.y-bal,.64,{corre:{f:J.fase,ag:J.ag,ar},p:0,ly:-.25-J.ag*.3,rot:(J.l-J.x)*.3,tonto:J.morto});continue}
      g.save();g.translate(x,y);g.scale(k,k);g.lineWidth=2.5;const w=LW*.84;
      const zn=o.Z!=null?CORRIDA.em(o.Z):0;if(o.k=='deco')CORRIDA.poe(o.n,o.v)
      else if(o.k=='per'){if(o.ev)pecaD(0,-26);else g.drawImage(perolaS(0),-16,-42,32,32)}
      else if(o.k=='pula'){oval(g,0,0,w*.52,7,'#0004');caixa(-w/2,-26,w,24,12,zn.t[0],zn.t[1]);oval(g,w/2-9,-14,7,11,zn.t[2],zn.t[1],0,1.5);g.strokeStyle=esc(zn.t[0],.25);g.beginPath();g.moveTo(-w*.36,-17);g.lineTo(w*.28,-17);g.stroke()}
      else if(o.k=='rola'){for(const q of[-1,1])caixa(q*w*.46-5,-118,10,118,4,'#dfe6f5');caixa(-w/2,-122,w,66,10,'#ff5f6d');g.fillStyle='#fff';for(let i=0;i<3;i++)poli(g,[[-22+i*22-8,-98],[-22+i*22+8,-98],[-22+i*22,-82]],'#fff')}
      else{oval(g,0,0,w*.54,9,'#0004');caixa(-w/2,-92,w,92,18,zn.m[o.c]);oval(g,-w*.2,-70,w*.16,9,'#ffffff44');disc(g,w*.18,-34,8,'#00000022');disc(g,-w*.12,-22,5,'#00000022')}
      g.restore()}},
  demo(){Object.assign(J,{x:0,l:0,y:34,ag:0,fase:0,zc:null,zt:null,dist:0,ob:[{Z:95,l:1,k:'muro',c:1},{Z:40,l:0,k:'pula'},{Z:330,l:-1,k:'rola'},{Z:150,l:-1,k:'per'},{Z:620,l:1,k:'pula'}]})}},

/* ---------- torre de blocos ---------- */
torre:{n:'Empilha, Pipo!',r:'Solte na hora certa',u:'andar',us:'andares',d:'Toque para soltar o bloco',df:'Clique ou aperte espaço para soltar',clima:'doce',ch:['pipo','azul'],
  ini(){const w=PW*.44;Object.assign(J,{bs:[{x:0,w,c:0}],f:-Math.PI/2,w,cai:[],sumiu:0,cam2:0,combo:0,brilha:0})},
  desce(){if(J.morto)return;const a=J.bs[J.bs.length-1],x=this.bx(),n=J.bs.length;let dx=x-a.x,w=J.w-Math.abs(dx);
    if(w<=4){J.cai.push({x,w:J.w,y:this.y(n),vy:0,c:n});J.sumiu=1;return morreJ('cai')}
    const y=this.y(n);if(Math.abs(dx)<6){dx=0;w=J.w;J.combo++;J.brilha=.4;Som.fx('mosca',J.combo);if(J.combo%3==0){J.w=w=Math.min(PW*.44,w+16);pegaPr(a.x,y,premio())}else voa(a.x,y-30,'Perfeito!','#ffe27a')}
    else{J.combo=0;Som.fx('pisa');J.cai.push({x:dx>0?a.x+a.w/2+dx/2:a.x-a.w/2+dx/2,w:Math.abs(dx),y,vy:0,c:n})}
    vibra(10);J.bs.push({x:a.x+dx/2,w,c:n});J.w=w;J.f=n%2?Math.PI/2:-Math.PI/2;pontoJ(n)},
  bx(){return Math.sin(J.f)*(PW/2-16)},y(n){return H*.72-n*34+J.cam2},
  passo(d){J.brilha=Math.max(0,J.brilha-d);if(J.ini&&!J.morto)J.f+=mix(1.7,3.5,Math.min(1,J.bs.length/55))*d;const alvo=Math.max(0,(J.bs.length-3)*34);J.cam2+=(alvo-J.cam2)*(1-Math.exp(-6*d));for(const c of J.cai){c.vy+=1300*d;c.y+=c.vy*d}J.cai=J.cai.filter(c=>c.y<H+60)},
  bloco(x,y,w,c){const q=CORES[c%6];caixa(M_()+x-w/2,y-17,w,34,7,q);g.fillStyle='#ffffff55';if(w>14){g.beginPath();g.roundRect(M_()+x-w/2+6,y-12,w-12,5,3);g.fill()}g.fillStyle=esc(q,.18);g.fillRect(M_()+x-w/2+2,y+8,Math.max(0,w-4),7)},
  pinta(){const k=Math.min(1,J.cam2/1500);ceuJ(mixc('#5cc0f5','#1b1550',k),mixc('#dff6ff','#8a5fc8',k));if(!EVENTO)for(let i=0;i<5;i++)nuvem(mod(i*131+G.t*5,W+160)-80,mod(i*173+J.cam2*.4,H+120)-60,.6+i%3*.2,'#ffffff','#dff2ff');
    const yb=this.y(0)+17;g.fillStyle=EVENTO?GRA[1]:'#7ccc54';if(yb<H)g.fillRect(0,yb,W,H-yb);
    J.bs.forEach((b,i)=>{const y=this.y(i);if(y<H+40)this.bloco(b.x,y,b.w,b.c)});for(const c of J.cai)this.bloco(c.x,c.y,c.w,c.c);
    const n=J.bs.length,t=J.bs[n-1];if(J.brilha>0){g.globalAlpha=J.brilha/.4;caixa(M_()+t.x-t.w/2-5,this.y(n-1)-22,t.w+10,44,10,'#ffffff55','#fff',4);g.globalAlpha=1}
    const x=this.bx(),y=this.y(n);if(!J.sumiu||J.demo)this.bloco(x,y,J.w,n);eu(x,y-45+(J.morto?J.morto*J.morto*700:0),.6,{lx:Math.cos(J.f)*.5,ly:.5,tonto:J.morto});lados()},
  demo(){Object.assign(J,{bs:[{x:0,w:170,c:0},{x:8,w:150,c:1},{x:2,w:138,c:2},{x:10,w:120,c:3}],w:120,f:.32,cam2:34,sumiu:0})}},

/* ---------- crescer comendo ---------- */
come:{n:'Cresce, Joca!',r:'Coma os menores',u:'bocada',us:'bocadas',d:'Arraste para nadar. Coma os menores e fuja do círculo vermelho!',df:'Leve o mouse ou use as setas. Coma os menores!',clima:'mar',ch:['joca','verde'],
  /* J.r é metade do comprimento em cm; nv = maior bicho que ele já consegue comer */
  ini(){Object.assign(J,{px:0,py:0,r:6,zo:4,vx:0,vy:0,ax:0,ay:0,os:[],ang:0,vira:1,lado:1,nhac:0,sumiu:0,nv:OCEANO.nivel(12),era:0,ev:0,et:-9,qb:0,aro:0});for(let i=0;i<16;i++)this.nasce(1)},
  nasce(perto){const a=R()*TAU,vw=Math.hypot(W,H)/2/J.zo,D=perto?vw*(.35+R()*.6):vw*(1.05+R()*.3),q=Math.min(1,J.pts/70),mau=!perto&&R()<mix(.26,.48,q),u=R(),i=mau?J.nv+(R()<mix(.12,.35,q)?2:1):Math.max(0,J.nv-(u<.4?0:u<.8?1:2)),per=!mau&&R()<.08;
    J.os.push({x:J.px+Math.cos(a)*D,y:J.py+Math.sin(a)*D,i,r:per?J.r*.5:OCEANO.tam(i)/2,a:R()*TAU,v:(26+R()*46)/J.zo,c:fl(R()*6),...(per?{per:1,...premio()}:0)})},
  move(x,y){J.ax=x;J.ay=y-H/2},mouse(x,y){J.ax=x;J.ay=y-H/2},desce(x,y){J.ax=x;J.ay=y-H/2},
  passo(d){if(!J.ini)return;const[ex,ey]=eixo();if(ex||ey){J.ax=ex*90;J.ay=ey*90}J.nhac=Math.max(0,J.nhac-d);J.aro=Math.max(0,J.aro-d);
    if(!J.morto){const m=Math.hypot(J.ax,J.ay),v=m<8?0:Math.min(1,m/60)*165/J.zo,k=1-Math.exp(-7*d);J.vx+=((m?J.ax/m*v:0)-J.vx)*k;J.vy+=((m?J.ay/m*v:0)-J.vy)*k;J.px+=J.vx*d;J.py+=J.vy*d;
      /* o corpo inteiro aponta para onde ele nada */
      if(Math.hypot(J.vx,J.vy)*J.zo>14){const b=Math.atan2(J.vy,J.vx),e=Math.atan2(Math.sin(b-J.ang),Math.cos(b-J.ang));J.ang+=e*(1-Math.exp(-11*d))}
      const c=Math.cos(J.ang);if(c*J.lado<-.12)J.lado=-J.lado;J.vira+=(J.lado-J.vira)*(1-Math.exp(-18*d))}
    /* a câmera só se afasta quando muda de mar: dentro de cada um, ele cresce na tela */
    const zA=24*J.r*2/OCEANO.ini(J.era)/J.r;J.zo+=(zA-J.zo)*(1-Math.exp(-2.4*d));const lim=Math.hypot(W,H)/2/J.zo*1.5;
    for(const o of J.os){const dx=J.px-o.x,dy=J.py-o.y,D=Math.hypot(dx,dy),mau=o.i>J.nv;if(o.per)continue;if(!J.morto&&mau&&D<(o.r+J.r)*2.6){const b=Math.atan2(dy,dx);o.a+=Math.sin(b-o.a)*1.5*d}else o.a+=Math.sin(G.t+o.c)*.5*d;o.x+=Math.cos(o.a)*o.v*d;o.y+=Math.sin(o.a)*o.v*d;
      if(J.morto)continue;if(mau&&D<o.r*.72+J.r*.5){puff(0,H/2,18,'#fff',200);J.sumiu=1;return morreJ('morde')}}
    if(!J.morto){J.os=J.os.filter(o=>{const D=Math.hypot(J.px-o.x,J.py-o.y);if(D>lim||o.i<J.nv-4)return false;if((o.per||o.i<=J.nv)&&D<J.r+o.r*.35){const x=(o.x-J.px)*J.zo,y=H/2+(o.y-J.py)*J.zo;if(o.per)pegaPr(x,y,o);else{J.r*=1.03+.035*Math.min(1,o.r/J.r);J.nhac=.18;Som.fx('mosca',1+J.pts%5);puff(x,y,6,CORES[o.c],90);pontoJ(J.pts+1)}return false}return true});
      const T=J.r*2,n=OCEANO.nivel(T),e=OCEANO.era(T);
      if(n>J.nv){J.nv=n;J.aro=.7;J.qb=0;Som.fx('zona');vibra(15);if(e==J.era)aviso('Cresceu!','Agora você come '+OCEANO.nome(n))}
      if(e>J.era){J.ev=J.era;J.era=e;J.et=G.t;J.aro=.7;Som.fx('zona');aviso(OCEANO.ERA[e%8][0],'Você já tem '+OCEANO.txt(T))}}
    while(J.os.length<24)this.nasce()},
  pinta(){OCEANO.fundo();
    const l=J.os.slice().sort((a,b)=>a.r-b.r);for(const o of l){const x=(o.x-J.px)*J.zo,y=H/2+(o.y-J.py)*J.zo,r=o.r*J.zo;if(Math.abs(x)>W/2+r*1.3||y<-r*1.3||y>H+r*1.3)continue;if(o.per)pintaPr(x,y,o);else OCEANO.bicho(o.i,M_()+x,y,r,o.a,o.i>J.nv)}
    if(J.aro>0){const q=1-J.aro/.7;g.globalAlpha=1-q;disc(g,M_(),H/2,J.r*J.zo*(1+q*1.6),null,'#ffe27a',6*(1-q)+1);g.globalAlpha=1}
    /* vistos de cima só giram; os de lado também viram, para não nadar de cabeça para baixo */
    if(!J.sumiu){const z=J.r*J.zo/40*(1+J.nhac*.9),cima=['leco','lili','joca'].includes(S.ch);g.save();g.translate(M_(),H/2);g.rotate(J.ang);g.scale(z,z*(cima?1:J.vira));boneco(g,S.ch,S.cor,0,0,1,G.t,{nado:1,ac:J.demo?null:S.ac,p:J.nhac>0?.8:0,lx:.7,ly:0,noite:0});g.restore()}
    if(!J.demo)OCEANO.barra(J.r*2,topo()+4)},
  demo(){Object.assign(J,{px:0,py:0,r:46,zo:1,nv:5,era:1,ev:1,et:-9,ang:.12,vira:1,lado:1,nhac:0,aro:0,sumiu:0,os:[{x:-136,y:-66,i:1,r:24,a:0,c:1},{x:108,y:80,i:4,r:25,a:.2,c:3},{x:-112,y:86,i:3,r:25,a:.2,c:5},{x:128,y:-62,i:9,r:58,a:3.1,c:0}]})}},

/* ---------- fila de filhotes ---------- */
cobra:{n:'Junta, Lili!',r:'Uma fila que só cresce',u:'amigo',us:'amigos',d:'Deslize para virar. Junte a turma sem bater!',df:'Use as setas para virar',clima:'floresta',ch:['lili','verde'],
  ini(){const C=J.demo?50:PW/11,y0=topo()+6,L=fl((H-y0-16)/C);Object.assign(J,{C,y0,L,cp:[[5,fl(L*.6)],[5,fl(L*.6)+1],[5,fl(L*.6)+2]],quem:[umBicho(),umBicho()],d:[0,-1],fl:[],k:0,com:null,pr:null,tp:5});this.poe()},
  livre(){for(let i=0;i<300;i++){const p=[fl(R()*11),fl(R()*J.L)];if(!J.cp.some(c=>c[0]==p[0]&&c[1]==p[1])&&!(J.com&&J.com.p[0]==p[0]&&J.com.p[1]==p[1]))return p}return null},
  poe(){J.com=null;const p=this.livre();if(p)J.com={p,q:umBicho()}},
  dir(dx,dy){const u=J.fl[J.fl.length-1]||J.d;if(J.fl.length<2&&(dx!=-u[0]||dy!=-u[1])&&(dx!=u[0]||dy!=u[1])){J.fl.push([dx,dy]);Som.fx('toque')}},
  passo(d){if(!J.ini||J.morto)return;if(!J.pr&&(J.tp-=d)<0){const p=this.livre();if(p)J.pr={p,t:7,...premio()}}else if(J.pr&&(J.pr.t-=d)<0){J.pr=null;J.tp=5}
    J.k+=d/mix(.23,.11,Math.min(1,J.pts/45));if(J.k<1)return;J.k-=1;if(J.fl.length)J.d=J.fl.shift();const[a,b]=J.cp[0],n=[a+J.d[0],b+J.d[1]],come=J.com&&J.com.p[0]==n[0]&&J.com.p[1]==n[1];
    if(n[0]<0||n[0]>10||n[1]<0||n[1]>=J.L||J.cp.some((c,i)=>(come||i<J.cp.length-1)&&c[0]==n[0]&&c[1]==n[1])){J.k=0;puff(this.X(a),this.Y(b),12,'#fff',180);return morreJ('dor')}
    J.cp.unshift(n);if(come){J.quem.push(J.com.q);pontoJ(J.pts+1);Som.fx('item');vibra(14);puff(this.X(n[0]),this.Y(n[1]),10,'#ffe27a',140);this.poe()}else J.cp.pop();
    if(J.pr&&J.pr.p[0]==n[0]&&J.pr.p[1]==n[1]){pegaPr(this.X(n[0]),this.Y(n[1]),J.pr);J.pr=null;J.tp=5}},
  X(c){return(c-5)*J.C},Y(r){return J.y0+(r+.5)*J.C},
  pinta(){const C=J.C,E=M_(),A=EVENTO?GRA[0]:'#8fd866',B=EVENTO?GRA[1]:'#7ccc54';g.fillStyle=EVENTO?esc(GRA[1],.45):'#2f7a46';g.fillRect(0,0,W,H);
    for(let r=0;r<J.L;r++)for(let c=0;c<11;c++){g.fillStyle=(r+c)%2?A:B;g.fillRect(E+(c-5.5)*C,J.y0+r*C,C+.5,C+.5)}g.strokeStyle='#4a2c12';g.lineWidth=7;g.strokeRect(E-5.5*C,J.y0,11*C,J.L*C);g.strokeStyle='#d9a05c';g.lineWidth=3.5;g.strokeRect(E-5.5*C,J.y0,11*C,J.L*C);
    const z=C/122;if(J.com){const x=this.X(J.com.p[0]),y=this.Y(J.com.p[1]);disc(g,E+x,y,C*.62+Math.sin(G.t*5)*2,'#ffffff77');fig(...J.com.q,x,y-Math.abs(Math.sin(G.t*4))*3,z)}if(J.pr&&(J.pr.t>2||G.t*6%2<1.3))pintaPr(this.X(J.pr.p[0]),this.Y(J.pr.p[1]),J.pr);
    for(let i=J.cp.length-1;i>=0;i--){const a=J.cp[i],b=J.cp[i-1]||[a[0]+J.d[0],a[1]+J.d[1]],k=J.morto?0:J.k,x=this.X(mix(a[0],b[0],k)),y=this.Y(mix(a[1],b[1],k));oval(g,E+x,y+C*.38,C*.34,C*.1,'#0003');if(i)fig(...J.quem[i-1],x,y,z);else eu(x,y-2,z*1.25,{lx:J.d[0],ly:J.d[1],tonto:J.morto})}},
  demo(){Object.assign(J,{cp:[[6,2],[5,2],[4,2],[3,2],[3,3],[3,4],[4,4]],quem:[['pipo','azul'],['caco','vermelho'],['zeca','verde'],['pipo','laranja'],['joca','verde'],['caco','laranja']].map(([a,b])=>[a,CHARS[a].cores[b]?b:Object.keys(CHARS[a].cores)[0]]),d:[1,0],com:{p:[8,2],q:['caco','vermelho']},k:0})}},

/* ---------- pegar o que cai ---------- */
pega:{n:'Pega, Caco!',r:'Encha a cesta',u:'item pego',us:'itens pegos',d:'Arraste para pegar tudo. Fuja das bombas!',df:'Leve o mouse ou use as setas',clima:'doce',ch:['caco','vermelho'],
  ini(){Object.assign(J,{x:0,ca:[],prox:.3,vid:3,pisca:0})},...arrasta,
  passo(d){if(!J.ini||J.morto)return;J.pisca=Math.max(0,J.pisca-d);J.x=clamp(J.x+eixo()[0]*420*d,-PW/2+30,PW/2-30);const q=Math.min(1,J.pts/90);
    if((J.prox-=d)<0){J.prox=mix(1,.43,q)*(.8+R()*.4);const u=R(),k=u<mix(.16,.34,q)?'bomba':u>.94?'per':sorteia(['estrela','concha','peixe','bola']);J.ca.push({x:(R()-.5)*(PW-76),y:-30,v:mix(175,330,q)*(.9+R()*.25),k,c:fl(R()*6),g:R()*6,...(k=='per'?premio():0)})}
    const Y=H*.8;for(const o of J.ca){o.y+=o.v*d;if(o.fim)continue;if(o.y>Y-62&&o.y<Y-22&&Math.abs(o.x-J.x)<44){o.fim=1;if(o.k=='bomba')this.perde(o.x,Y-50,1);else if(o.k=='per')pegaPr(o.x,Y-50,o);else{pontoJ(J.pts+1);Som.fx('mosca',1+J.pts%5);vibra(8);puff(o.x,Y-50,6,CORES[o.c],100)}}
      else if(o.y>H-44){o.fim=1;if(o.k!='bomba'&&o.k!='per')this.perde(o.x,H-50)}if(J.morto)return}J.ca=J.ca.filter(o=>!o.fim)},
  perde(x,y,b){J.vid--;J.pisca=.5;puff(x,y,b?18:8,b?'#ffb52e':'#fff',b?240:120);if(J.vid<=0)return morreJ(b?'quebra':'cai');Som.fx(b?'quebra':'nega');vibra(40);treme(b?.3:.12)},
  coisa(o,x,y){g.save();g.translate(M_()+x,y);g.rotate(Math.sin(G.t*2+o.g)*.35);const c=CORES[o.c];
    if(o.k=='bomba'){g.strokeStyle='#8a5a2c';g.lineWidth=4;g.beginPath();g.moveTo(8,-15);g.quadraticCurveTo(14,-28,22,-24);g.stroke();disc(g,23,-24,5+Math.sin(G.t*22)*2,'#ffb52e');disc(g,23,-24,2.4,'#fff6b0');disc(g,0,0,19,'#2b2f45','#07143c',2.5);oval(g,-7,-7,5,3.5,'#ffffff77',null,-.6);g.strokeStyle='#ff5f6d';g.lineWidth=3.5;for(const q of[-1,1]){g.beginPath();g.moveTo(-6,-6*q+3);g.lineTo(6,6*q+3);g.stroke()}}
    else if(o.k=='estrela'){forma('estrela',0,0,21,esc(c,.45));forma('estrela',0,0,17,c)}
    else if(o.k=='concha'){g.beginPath();g.moveTo(0,15);g.quadraticCurveTo(-26,2,-17,-10);g.quadraticCurveTo(0,-26,17,-10);g.quadraticCurveTo(26,2,0,15);g.fillStyle=c;g.fill();g.strokeStyle=esc(c,.45);g.lineWidth=2;g.stroke();for(const a of[-10,0,10]){g.beginPath();g.moveTo(0,13);g.lineTo(a,-13);g.stroke()}}
    else if(o.k=='peixe'){g.translate(-M_(),0);peixe(0,0,20,c,1)}
    else{disc(g,0,0,17,'#fff','#07143c',2);g.beginPath();g.moveTo(0,0);g.arc(0,0,16,0,2.1);g.fillStyle=c;g.fill();g.beginPath();g.moveTo(0,0);g.arc(0,0,16,3.1,5.2);g.fill();disc(g,0,0,4,'#fff')}g.restore()},
  pinta(){ceuJ('#7ccbf7','#ffeec2');if(!EVENTO)for(let i=0;i<4;i++)nuvem(mod(i*150+G.t*7,W+160)-80,H*(.14+i*.13),.7+i%2*.25,'#ffffff','#dff2ff');const Y=H*.8;g.fillStyle=EVENTO?GRA[1]:'#eebf72';g.fillRect(0,Y+30,W,H);g.fillStyle=EVENTO?GRA[0]:'#ffe3a0';g.fillRect(0,Y+30,W,9);
    for(const o of J.ca)if(o.k=='per')pintaPr(o.x,o.y,o);else this.coisa(o,o.x,o.y);
    const x=M_()+J.x;oval(g,x,Y+36,42,8,'#0003');eu(J.x,Y+2,.7,{ly:-.8,tonto:J.morto||J.pisca>0?J.morto||.1:0});
    poli(g,[[x-42,Y-62],[x+42,Y-62],[x+31,Y-30],[x-31,Y-30]],'#c98a4a','#4a2c12',2.5);g.strokeStyle='#8a5a2c';g.lineWidth=2;for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(x+a*72,Y-60);g.lineTo(x+a*54,Y-32);g.stroke()}caixa(x-46,Y-67,92,10,5,'#e0a860','#4a2c12');vidas(J.vid);lados()},
  demo(){Object.assign(J,{x:-8,vid:3,ca:[{x:-30,y:92,k:'estrela',c:1,g:0},{x:78,y:72,k:'concha',c:5,g:1},{x:-120,y:60,k:'bomba',c:0,g:2},{x:138,y:160,k:'peixe',c:2,g:3},{x:20,y:34,k:'bola',c:0,g:1}]})}},

/* ---------- blocos de encaixar ---------- */
blocos:{n:'Encaixa, Lili!',r:'Complete as linhas',u:'ponto',us:'pontos',d:'Arraste as peças e complete linhas',df:'Arraste as peças e complete linhas',clima:'doce',ch:['lili','verde'],
  F:['1','11','1/1','111','1/1/1','1111','1/1/1/1','11/11','111/111/111','10/11','01/11','11/10','11/01','100/100/111','111/100/100','111/010','010/111','110/011','011/110','11111','10/10/11'].map(s=>s.split('/').flatMap((l,y)=>[...l].map((v,x)=>v=='1'?[x,y]:0).filter(Boolean))),
  ini(){const s=(J.demo?280:Math.min(PW-24,H-topo()-190))/8;Object.assign(J,{s,y0:topo()+(J.demo?0:8),gr:Array(64).fill(-1),pe:[],peg:null,limpa:[],seq:0,fest:0});this.repoe()},
  tam:f=>[Math.max(...f.map(p=>p[0]))+1,Math.max(...f.map(p=>p[1]))+1],
  cabe:(f,c,r)=>f.every(([x,y])=>c+x>=0&&c+x<8&&r+y>=0&&r+y<8&&J.gr[(r+y)*8+c+x]<0),
  algum(f){for(let i=0;i<64;i++)if(this.cabe(f,i%8,i>>3))return true;return false},
  repoe(){for(let t=0;t<60;t++){J.pe=[0,1,2].map(()=>({f:sorteia(this.F),c:fl(R()*6)}));if(J.pe.some(p=>this.algum(p.f)))break}},
  px:i=>(i-1)*PW/3.1,py(){return(J.y0+J.s*8+H)/2+4},
  desce(x,y){if(J.morto)return;const i=[0,1,2].find(i=>J.pe[i]&&Math.abs(x-this.px(i))<PW/6.2);if(i==null||y<J.y0+J.s*8)return;J.peg={i,x,y};Som.fx('toque')},
  move(x,y){if(J.peg){J.peg.x=x;J.peg.y=y}},cancela(){J.peg=null},
  onde(){const p=J.pe[J.peg.i],[w,h]=this.tam(p.f);return[Math.round((J.peg.x+4*J.s-w*J.s/2)/J.s),Math.round((J.peg.y-46-h*J.s-J.y0)/J.s)]},
  solta(){if(!J.peg)return;const p=J.pe[J.peg.i],[c,r]=this.onde(),i=J.peg.i;J.peg=null;if(J.morto||!this.cabe(p.f,c,r))return;
    for(const[x,y]of p.f)J.gr[(r+y)*8+c+x]=p.c;J.pe[i]=null;Som.fx('pisa');vibra(12);let pts=p.f.length;
    const L=[...Array(8).keys()].filter(y=>J.gr.slice(y*8,y*8+8).every(v=>v>=0)),Cc=[...Array(8).keys()].filter(x=>[...Array(8).keys()].every(y=>J.gr[y*8+x]>=0)),n=L.length+Cc.length;
    if(n){J.seq++;pts+=10*n*n+5*(J.seq-1);const t=new Set();L.forEach(y=>{for(let x=0;x<8;x++)t.add(y*8+x)});Cc.forEach(x=>{for(let y=0;y<8;y++)t.add(y*8+x)});for(const k of t){J.limpa.push({k,c:J.gr[k],t:.35});J.gr[k]=-1}J.fest=.5;Som.fx(n>1?'vence':'item');voa(0,J.y0+J.s*4,n>1?n+' linhas!':'Linha!','#ffe27a');for(let q=0;q<Math.min(3,n);q++)pegaPr((q-1)*50,J.y0+J.s*4+46,premio())}else J.seq=0;
    pontoJ(J.pts+pts);if(J.pe.every(p=>!p))this.repoe();if(!J.pe.some(p=>p&&this.algum(p.f)))morreJ('nega')},
  passo(d){J.fest=Math.max(0,J.fest-d);for(const l of J.limpa)l.t-=d;J.limpa=J.limpa.filter(l=>l.t>0)},
  cub(x,y,s,c){const q=CORES[c];caixa(x+1,y+1,s-2,s-2,s*.2,q,esc(q,.4),1.6);g.fillStyle='#ffffff66';g.beginPath();g.roundRect(x+s*.18,y+s*.14,s*.5,s*.13,s*.06);g.fill()},
  pinta(){ceuJ('#6a5be0','#c89bf5');const s=J.s,E=M_(),x0=E-4*s,y0=J.y0;if(!J.demo)eu(PW*.3,y0-27-Math.sin(J.fest*TAU)*8,.46,{ly:.6,p:J.fest>0?-.7:0,tonto:J.morto});caixa(x0-7,y0-7,8*s+14,8*s+14,14,'#1c1450','#ffffff88',2.5);
    for(let i=0;i<64;i++){const x=x0+i%8*s,y=y0+(i>>3)*s;if(J.gr[i]>=0)this.cub(x,y,s,J.gr[i]);else caixa(x+1.5,y+1.5,s-3,s-3,s*.18,'#2f2578',null)}
    if(J.peg){const p=J.pe[J.peg.i],[c,r]=this.onde();if(this.cabe(p.f,c,r)){g.globalAlpha=.45;for(const[x,y]of p.f)this.cub(x0+(c+x)*s,y0+(r+y)*s,s,p.c);g.globalAlpha=1}}
    for(const l of J.limpa){g.globalAlpha=l.t/.35;const k=s*(1+(.35-l.t));this.cub(x0+(l.k%8+.5)*s-k/2,y0+((l.k>>3)+.5)*s-k/2,k,l.c);g.globalAlpha=1}
    J.pe.forEach((p,i)=>{if(!p)return;const[w,h]=this.tam(p.f),pg=J.peg?.i==i,z=pg?s:s*.5,X=pg?J.peg.x-w*z/2:this.px(i)-w*z/2,Y=pg?J.peg.y-46-h*z:this.py()-h*z/2;g.globalAlpha=pg||this.algum(p.f)?1:.4;for(const[x,y]of p.f)this.cub(E+X+x*z,Y+y*z,z,p.c);g.globalAlpha=1})},
  demo(){const l=['........','........','.5......','.55..1..','44.3311.','4422331.','00022555','00.11155'];J.gr=l.join('').split('').map(c=>c=='.'?-1:+c);J.pe=[null,{f:this.F[9],c:2},null];J.peg={i:1,x:-20,y:165}}},

/* ---------- pescaria ---------- */
pesca:{n:'Pesca, Joca!',r:'Desça até o fundo',u:'peixe',us:'peixes',d:'Arraste para pegar os peixes. Cuidado com as águas-vivas!',df:'Leve o mouse ou use as setas',clima:'mar',ch:['joca','verde'],
  ini(){Object.assign(J,{x:0,ob:[],dist:0,prox:H*.5,rx:0})},...arrasta,
  passo(d){J.rx+=(J.x-J.rx)*(1-Math.exp(-5*d));if(!J.ini||J.morto)return;J.x=clamp(J.x+eixo()[0]*380*d,-PW/2+30,PW/2-30);const q=Math.min(1,J.dist/12000),v=mix(150,330,q);J.dist+=v*d;
    while(J.prox<J.dist+H){J.prox+=mix(112,84,q)*(.8+R()*.4);const u=R(),k=u<mix(.2,.48,q)?(R()<.6?'viva':'mina'):u>.95?'per':'peixe';J.ob.push({Y:J.prox+60,x:(R()-.5)*(PW-70),k,c:fl(R()*6),vx:k=='peixe'?(R()<.5?-1:1)*(30+R()*50):k=='viva'?(R()<.5?-1:1)*mix(0,46,q):0,f:R()*6,...(k=='per'?premio():0)})}
    const Y=H*.34;for(const o of J.ob){o.x+=o.vx*d;if(Math.abs(o.x)>PW/2-28)o.vx=-Math.sign(o.x)*Math.abs(o.vx);if(o.fim)continue;const y=o.Y-J.dist,D=Math.hypot(o.x-J.x,y-Y);
      if(o.k=='peixe'?D<48:o.k=='per'?D<46:D<38){o.fim=1;if(o.k=='per')pegaPr(o.x,y,o);else if(o.k=='peixe'){pontoJ(J.pts+1);Som.fx('bolha');vibra(8);puff(o.x,y,7,CORES[o.c],110)}else{puff(J.x,Y,16,'#fff',220);return morreJ(o.k=='mina'?'quebra':'raio')}}}
    J.ob=J.ob.filter(o=>!o.fim&&o.Y-J.dist>-60)},
  pinta(){const k=Math.min(1,J.dist/9000);ceuJ(mixc('#35b6ef','#0c2a74',k),mixc('#0f5fc0','#050d33',k));if(EVENTO){g.fillStyle='#0b4fae88';g.fillRect(0,0,W,H)}for(let i=0;i<22;i++)disc(g,mod(i*97,W),mod(i*131-J.dist*(.3+i%3*.15)-G.t*14,H+20)-10,2+i%4,'#ffffff22','#ffffff55',1);
    for(const o of J.ob){const y=o.Y-J.dist,x=M_()+o.x;if(y>H+50)continue;if(o.k=='per')pintaPr(o.x,y,o);else if(o.k=='peixe')peixe(o.x,y,22,CORES[o.c],o.vx);
      else if(o.k=='mina'){g.strokeStyle='#07143c';g.lineWidth=5;for(let a=0;a<8;a++){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a*TAU/8)*29,y+Math.sin(a*TAU/8)*29);g.stroke()}disc(g,x,y,20,'#4a5168','#ff4f6d',2.5);oval(g,x-7,y-8,5,3.5,'#ffffff66',null,-.6);disc(g,x,y,5,Math.sin(G.t*9+o.f)>0?'#ff4f6d':'#7a1f33')}
      else{g.strokeStyle='#ffb3f2';g.lineWidth=3;g.lineCap='round';for(const a of[-13,-4,5,14]){g.beginPath();g.moveTo(x+a,y+2);g.quadraticCurveTo(x+a+Math.sin(G.t*5+a+o.f)*7,y+16,x+a+Math.sin(G.t*5+a+o.f+1)*5,y+30);g.stroke()}g.beginPath();g.arc(x,y+2,22,Math.PI,TAU);g.quadraticCurveTo(x,y+10,x-22,y+2);g.fillStyle='#e45fd0';g.fill();g.strokeStyle='#7a1f7a';g.lineWidth=2;g.stroke();for(const q of[-7,7])disc(g,x+q,y-6,3.2,'#fff');for(const q of[-7,7])disc(g,x+q,y-5.5,1.6,'#07143c')}}
    const Y=H*.34;g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(M_()+J.rx*.6,0);g.quadraticCurveTo(M_()+J.rx,Y*.5,M_()+J.x,Y-34);g.stroke();eu(J.x,Y,.6,{ly:.8,lx:clamp((J.x-J.rx)/60,-1,1),rot:clamp((J.rx-J.x)/220,-.4,.4),tonto:J.morto});lados()},
  demo(){Object.assign(J,{x:0,rx:20,ob:[{Y:180,x:-95,k:'peixe',c:1,vx:1},{Y:214,x:62,k:'peixe',c:5,vx:-1},{Y:84,x:118,k:'viva',f:0},{Y:252,x:-20,k:'peixe',c:2,vx:1},{Y:246,x:-140,k:'mina',f:0}]})}},

/* ---------- ritmo ---------- */
ritmo:{n:'Dança, Pipo!',r:'Toque no ritmo',u:'ponto',us:'pontos',d:'Toque na coluna quando a nota chegar na linha',df:'Setas: esquerda, baixo e direita no ritmo',clima:'doce',ch:['pipo','rosa'],semMusica:1,
  ini(){Object.assign(J,{tm:0,tb:1.9,no:[],vid:1,n:3,seq:0,luz:[0,0,0],passoD:0})},
  coluna(l){if(J.morto)return;J.luz[l]=.18;let m=null;for(const o of J.no)if(!o.ok&&!o.k&&o.l==l&&Math.abs(o.t-J.tm)<.17&&(!m||o.t<m.t))m=o;if(!m)return;m.ok=1;const p=Math.abs(m.t-J.tm)<.075,x=(l-1)*PW/3;J.seq++;J.vid=Math.min(1,J.vid+.035);J.passoD=1;Som.fx('tom',m.n);vibra(8);puff(x,H*.82,p?12:6,CORES[[0,2,4][l]],160);
    if(m.pr)pegaPr(x,H*.82,m.pr);pontoJ(J.pts+(p?2:1));if(p)voa(x,H*.76,J.seq>9?'Perfeito x'+J.seq:'Perfeito!','#ffe27a')},
  desce(x){if(J.ini>1||J.tm>.05)this.coluna(clamp(Math.round(x/(PW/3)),-1,1)+1)},tecla(k){const l={ArrowLeft:0,a:0,ArrowDown:1,ArrowUp:1,s:1,' ':1,ArrowRight:2,d:2}[k];if(l!=null)this.coluna(l)},
  passo(d){J.luz=J.luz.map(v=>Math.max(0,v-d));J.passoD=Math.max(0,J.passoD-d*3);if(!J.ini||J.morto)return;J.tm+=d;
    while(J.tb<J.tm+2.2){const q=Math.min(1,J.tb/110),b=60/mix(94,158,q);J.no.push({t:J.tb,k:1});for(const[a,p]of[[0,.86],[.5,mix(.08,.6,q)]])if(R()<p){J.n=clamp(J.n+sorteia([-2,-1,-1,1,1,2]),0,7);J.no.push({t:J.tb+a*b,n:J.n,l:J.n<3?0:J.n<5?1:2,pr:R()<.045?premio():null})}J.tb+=b}
    for(const o of J.no){if(o.k&&!o.ok&&J.tm>=o.t){o.ok=1;Som.fx('batida');J.bum=1}if(!o.k&&!o.ok&&J.tm-o.t>.17){o.ok=2;J.seq=0;J.vid-=.17;if(J.vid<=0){J.vid=0;return morreJ('cai')}}}J.bum=Math.max(0,(J.bum||0)-d*4);J.no=J.no.filter(o=>J.tm-o.t<.5&&o.ok!=1)},
  pinta(){ceuJ('#2a1060','#c2409a');const L=PW/3,x0=M_()-PW/2,yT=H*.3,yH=H*.82,cs=[0,2,4].map(i=>CORES[i]),b=J.bum||0;if(!EVENTO)for(let i=0;i<5;i++){g.globalAlpha=.16+.1*b;poli(g,[[M_(),-30],[x0+PW*(i*.28-.1)+Math.sin(G.t+i)*30,yT+40],[x0+PW*(i*.28+.05)+Math.sin(G.t+i)*30,yT+40]],CORES[i]);g.globalAlpha=1}
    for(let l=0;l<3;l++){const x=x0+l*L;g.fillStyle=l%2?'#0b0a3a99':'#0b0a3acc';g.fillRect(x,yT,L,H-yT);if(J.luz[l]>0){g.globalAlpha=J.luz[l]/.18*.5;g.fillStyle=cs[l];g.fillRect(x,yT,L,H-yT);g.globalAlpha=1}caixa(x+8,yH-22,L-16,44,22,'#ffffff18',cs[l],4)}
    g.fillStyle='#ffffff55';g.fillRect(x0+L-1,yT,2,H);g.fillRect(x0+2*L-1,yT,2,H);
    g.save();g.beginPath();g.rect(x0,yT,PW,H-yT);g.clip();for(const o of J.no){if(o.k)continue;const y=yH-(o.t-J.tm)*(yH-yT)/1.6;if(y<yT-30||y>H+30)continue;const x=x0+o.l*L;g.globalAlpha=o.ok==2?.3:1;caixa(x+13,y-16,L-26,32,16,cs[o.l],'#fff',3);if(o.pr)pintaPr(x+L/2-M_(),y,o.pr);g.globalAlpha=1}g.restore();
    oval(g,M_(),yT-8,62,10,'#ffffff44');eu(Math.sin(G.t*5)*6*(J.ini?1:0),yT-48-J.passoD*16,.8,{rot:Math.sin(G.t*6)*.1*(J.ini?1:0),p:J.passoD*-.8,wave:1,sy:1+b*.05,tonto:J.morto});
    const w=PW-28;caixa(M_()-w/2,yT+6,w,11,6,'#07143c','#ffffff99',2);if(J.vid>0)caixa(M_()-w/2+2,yT+8,Math.max(6,(w-4)*J.vid),7,4,J.vid<.35?'#ff4f6d':'#5fe08a',null);lados()},
  demo(){Object.assign(J,{tm:0,ini:0,bum:1,passoD:.3,luz:[.12,0,0],no:[{t:0,l:0,n:1},{t:.55,l:1,n:1},{t:.95,l:2,n:1},{t:1.3,l:0,n:1}]})}}
};
Object.assign(JOGOS,novos);

/* ---------- controles: toque, deslize, arraste, mouse e teclado ---------- */
const jogoAtual=()=>novos[G.modo],pos=e=>[e.clientX/K-W/2,e.clientY/K];let p=null;
cv.addEventListener('pointerdown',e=>{const m=jogoAtual();if(!m||J.morto)return;const[x,y]=pos(e);if(!p||!m.semMusica)p={id:e.pointerId,x,y,sx:x,sy:y};const era=J.ini;comecaJ();if(era||G.modo!='torre'&&G.modo!='ritmo')m.desce?.(x,y)});
cv.addEventListener('pointermove',e=>{const m=jogoAtual();if(!m||J.morto)return;const[x,y]=pos(e);if(p&&e.pointerId==p.id){
    if(m.dir){const dx=x-p.sx,dy=y-p.sy;if(Math.hypot(dx,dy)>24){p.sx=x;p.sy=y;const h=Math.abs(dx)>Math.abs(dy);if(!p.ja||p.ja!=(h?'h'+Math.sign(dx):'v'+Math.sign(dy))){p.ja=h?'h'+Math.sign(dx):'v'+Math.sign(dy);h?m.dir(Math.sign(dx),0):m.dir(0,Math.sign(dy))}}}
    else m.move?.(x,y,x-p.x,y-p.y);p.x=x;p.y=y}
  else if(e.pointerType=='mouse'&&J.ini)m.mouse?.(x,y)});
const sobe=c=>e=>{if(!p||e.pointerId!=p.id)return;p=null;const m=jogoAtual();m&&(c?(m.cancela||m.solta):m.solta)?.call(m)};
cv.addEventListener('pointerup',sobe(0));cv.addEventListener('pointercancel',sobe(1));
addEventListener('keydown',e=>{const m=jogoAtual();if(!m)return;const k=e.key.length==1?e.key.toLowerCase():e.key,s={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[k];if(!s&&k!=' ')return;e.preventDefault();tec.add(k);if(e.repeat||J.morto)return;const era=J.ini;if(G.modo!='blocos')comecaJ();
  if(s&&m.dir)m.dir(...s);else if(m.tecla){if(era)m.tecla(k)}else if(k==' '&&G.modo=='torre'&&era)m.desce()});
addEventListener('keyup',e=>tec.delete(e.key.length==1?e.key.toLowerCase():e.key));addEventListener('blur',()=>tec.clear());

/* ---------- cartões: cada um mostra uma cena do próprio jogo ---------- */
for(const id in novos){const m=novos[id],b=el('button','cj'),c=el('canvas'),s=el('span'),i=el('i','ir');c.width=400;c.height=300;b.id='l_'+id;s.append(el('strong','',m.n),el('em','',m.r),el('small'));i.innerHTML=$('lTrav').querySelector('.ir').innerHTML;b.append(c,s,i);b.onclick=()=>iniciaJ(id);$('cena').append(b);
  const o=[g,W,H,PW,K,G.t,G.cam,S.ch,S.cor],j={...J};g=c.getContext('2d');W=PW=400;H=300;K=1;G.t=1.2;G.cam=0;[S.ch,S.cor]=m.ch;if(!CHARS[S.ch].cores[S.cor])S.cor=Object.keys(CHARS[S.ch].cores)[0];
  try{J.demo=1;J.morto=J.ini=J.pts=0;m.ini();m.demo();m.pinta()}finally{[g,W,H,PW,K,G.t,G.cam,S.ch,S.cor]=o;for(const k in J)delete J[k];Object.assign(J,j);G.fx=[]}}
})();

/* começa só depois que todos os arquivos carregaram */
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));
hot?.ready?hot.ready(start):start(hot?.data??{});
