/* Mais oito joguinhos da central, em versão simples.
   Cada um: ini (começo), passo (movimento), pinta (desenho), controles e demo (a cena do cartão). x é medido a partir do meio da tela. */
const MAXIMO=100,PREMIO_MAX=30; /* rações para zerar o Estica e pérolas do prêmio */
(()=>{
const M_=()=>W/2, topo=()=>J.demo?10:128/K, fl=Math.floor, sorteia=a=>a[fl(R()*a.length)];
const CORES=['#ff5f6d','#ffb52e','#4fb8ff','#8f6bff','#3fc47a','#ff7fc0'];
const eu=(x,y,z,o)=>boneco(g,S.ch,S.cor,M_()+x,y,z,G.t,{ac:J.demo?null:S.ac,p:0,lx:0,ly:0,noite:0,...o});
const RAIA=['#35c96a','#ff4f5d','#ffc62e','#3aa0ff','#ff8a2e'],DIFS=['Fácil','Médio','Difícil','Expert'],RAIAS=d=>Math.min(5,3+d);
const premio=()=>({ev:!!EVENTO&&R()<.5});
const pintaPr=(x,y,o)=>{if(o.ev)pecaD(M_()+x,y);else g.drawImage(perolaS(0),M_()+x-14,y-14,28,28)};
const pegaPr=(x,y,o)=>(o.ev?pecaJ:perJ)(x,y);
/* o evento enfeita o fundo sem tirar a cor de cada jogo; nos cartões, só a cor do jogo */
const enfeita=(q=.45)=>{if(EVENTO&&!J.demo){g.save();g.globalAlpha=q;EVENTO.fundo();g.restore()}};
const ceuJ=(a,b)=>{const c=EVENTO&&!J.demo?EVENTO.ceu:0;g.fillStyle=c?grad(0,H,mixc(a,c[0],.1),mixc(b,c[c.length-1],.06)):grad(0,H,a,b);g.fillRect(0,0,W,H);enfeita()};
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

/* nota em relevo: base de metal, corpo colorido alto e tampa brilhante */
const gema=c=>sprite('gema'+c,200,150,k=>{const X=100,Y=92,R=88,q=(a,b,...s)=>{const f=k.createLinearGradient(X-a,0,X+a,0);s.forEach((v,i)=>f.addColorStop(i/(s.length-1),v));return f};
  const cil=(y0,y1,a,b,f,tr)=>{k.beginPath();k.ellipse(X,y1,a,b,0,0,Math.PI);k.lineTo(X-a,y0);k.ellipse(X,y0,a,b,0,Math.PI,0,true);k.closePath();k.fillStyle=f;k.fill();if(tr){k.strokeStyle=tr;k.lineWidth=3;k.stroke()}};
  oval(k,X,Y+12,R+6,R*.5+4,'#0007');cil(Y-2,Y+9,R,R*.5,q(R,0,'#5a6280','#f4f7ff','#8d96b4','#ffffff','#4a5270'),'#07143c');oval(k,X,Y-2,R,R*.5,'#dfe5f6','#07143c',0,2);
  const a=R*.84,b=a*.5;cil(Y-30,Y-5,a,b,q(a,0,esc(c,.55),c,cla(c,.35),c,esc(c,.6)),esc(c,.7));const f=k.createRadialGradient(X-a*.3,Y-38,4,X,Y-28,a);f.addColorStop(0,cla(c,.75));f.addColorStop(.45,cla(c,.15));f.addColorStop(1,esc(c,.22));oval(k,X,Y-30,a,b,f,cla(c,.45),0,2.5);
  const e=a*.5;cil(Y-41,Y-32,e,e*.5,q(e,0,'#7f88a6','#ffffff','#a3acc8'),'#07143c99');const h=k.createLinearGradient(0,Y-60,0,Y-24);h.addColorStop(0,'#ffffff');h.addColorStop(1,'#c3cce4');oval(k,X,Y-41,e,e*.5,h,'#ffffff',0,2);
  k.globalAlpha=.8;k.strokeStyle='#fff';k.lineWidth=4;k.beginPath();k.ellipse(X,Y-30,a*.86,b*.84,0,Math.PI*1.08,Math.PI*1.42);k.stroke()},1.5);
const novos={
/* ---------- corrida em três faixas ---------- */
corre:{n:'Pé na Estrada',r:'Pule, role e desvie',u:'metro',us:'metros',d:'Deslize para os lados, para cima e para baixo',df:'Setas: desviar, pular e rolar',clima:'floresta',ch:['leco','verde'],
  /* dificuldade por distância, cenário a cenário até a Lua: [metros, velocidade, segundos entre obstáculos, quantidade, chance de bloco que troca de pista] */
  RITMO:[[0,400,1.12,.45,0],[100,520,1,.52,0],[250,630,.93,.58,0],[450,740,.85,.65,.12],[700,850,.78,.7,.22],[1000,960,.73,.75,.32],[1350,1070,.69,.79,.4],[1750,1180,.65,.83,.48],[2200,1350,.58,.9,.62],[3200,1540,.52,.94,.75]],
  ritmo(m){const T=this.RITMO;let i=0;while(i<T.length-2&&m>=T[i+1][0])i++;const k=clamp((m-T[i][0])/(T[i+1][0]-T[i][0]),0,1);return T[i].map((v,j)=>mix(v,T[i+1][j],k))},
  ini(){Object.assign(J,{l:0,x:0,y:0,vy:0,rola:0,ag:0,fase:0,zc:null,zt:null,dist:0,ob:[],prox:800,quer:0,esc:0,ima:0,inv:0})},
  dir(dx,dy){if(dy<0){if(J.y<=0)this.pula();else J.quer=.16}else if(dy>0){J.quer=0;J.rola=.62;if(J.y>0)J.vy=-900;Som.fx('vento')}else{J.l=clamp(J.l+dx,-1,1);Som.fx('toque')}},
  /* quanto mais rápida a corrida, mais ligeiro o pulo (mesma altura) */
  leve(){return mix(1,1.35,clamp((J.dist/50-700)/2000,0,1))},
  pula(){J.vy=620*this.leve();J.y=.1;J.rola=J.quer=0;Som.fx('pulo',S.ch)},
  passo(d){if(J.morto)return;const[,v,esp,qt,mv]=this.ritmo(J.dist/50),pe=Math.sign(Math.sin(J.fase));
    J.fase+=d*(J.ini?9+v/52:9);J.ag+=((J.rola>.1&&J.y<=0?1:0)-J.ag)*(1-Math.exp(-20*d));if(!J.ini)return;
    /* poeirinha a cada passada */if(J.y<=0&&Math.sign(Math.sin(J.fase))!=pe)puff(J.x*PW*.27+pe*9,H*.8,J.ag>.5?4:2,'#fff3d6',55);J.dist+=v*d;J.x+=(J.l-J.x)*(1-Math.exp(-16*d));J.rola=Math.max(0,J.rola-d);J.ima=Math.max(0,J.ima-d);J.inv=Math.max(0,J.inv-d);
    J.quer=Math.max(0,J.quer-d);if(J.y>0){J.vy-=2000*this.leve()**2*d;J.y=Math.max(0,J.y+J.vy*d);if(!J.y&&J.quer)this.pula()}
    for(const o of J.ob)if(o.vai!=null){/* troca de pista lá na frente e para bem antes de chegar */const k=clamp((1.5-(o.Z-J.dist)/v)/.6,0,1);o.l=mix(o.de,o.vai,k*k*(3-2*k))}
    while(J.prox<J.dist+2400){let f=[0,1,2].map(()=>R()<qt?sorteia(['pula','rola','muro','muro']):0);if(f.every(k=>k=='muro'))f[fl(R()*3)]=0;if(f.every(k=>!k))f[fl(R()*3)]='muro';
      f.forEach((k,i)=>k&&J.ob.push({Z:J.prox,l:i-1,k,c:fl(R()*3)}));
      if(R()<mv){const c=J.ob.filter(o=>o.Z==J.prox&&o.k=='muro').flatMap(o=>[-1,1].map(s=>[o,o.l+s])).filter(([o,l])=>Math.abs(l)<2&&!f[l+1]);if(c.length){const[o,l]=sorteia(c);o.vai=o.l;o.de=o.l=l}}const gap=v*esp;if(R()<.55){const l=fl(R()*3)-1,p=premio();J.ob.push({Z:J.prox+gap*.5,l,k:J.dist>4000&&R()<.1?(R()<.5?'esc':'ima'):'per',...p})}J.prox+=gap}
    for(const o of J.ob){const z=o.Z-J.dist;if(J.ima>0&&o.k=='per'&&!o.fim&&z<330)o.l+=(J.x-o.l)*(1-Math.exp(-12*d));if(o.fim||Math.abs(z)>20||Math.abs(J.x-o.l)>.52)continue;if(o.k=='esc'||o.k=='ima'){o.fim=1;J[o.k]=o.k=='esc'?1:9;Som.fx('item');vibra(14);voa(J.x*PW*.27,H*.8-90,o.k=='esc'?'Escudo!':'Ímã!','#ffe27a');continue}
      if(o.k=='per'){if(J.y<70){o.fim=1;pegaPr(J.x*PW*.27,H*.8-40,o)}}else if(o.k=='muro'||o.k=='pula'&&J.y<24||o.k=='rola'&&!(J.rola>0)){if(J.inv>0)continue;if(J.esc){J.esc=0;J.inv=1;o.fim=1;Som.fx('racha');vibra(40);treme(.25);puff(J.x*PW*.27,H*.8-40,18,'#7fe3ff',260);continue}puff(J.x*PW*.27,H*.8-30,14,'#fff',200);return morreJ('dor')}}
    J.ob=J.ob.filter(o=>o.Z>J.dist-130&&!o.fim);const m=fl(J.dist/50);if(m>J.pts){const a=CORRIDA.idx(J.pts),b=CORRIDA.idx(m);if(a!=b){aviso(CORRIDA.em(m*50).n);Som.fx('zona')}pontoJ(m)}},
  pinta(){const Yh=H*.36,Yg=H*.8,LW=PW*.27,E=M_(),s=z=>230/(z+230),Y=z=>Yh+(Yg-Yh)*s(z);
    const l=CORRIDA.cena({E,LW,Yh,Yg,s,Y});for(const o of J.ob)l.push({...o,z:o.Z-J.dist});
    l.push({z:0,k:'eu'});l.sort((a,b)=>b.z-a.z);
    for(const o of l){if(o.z<-140||o.z>2200)continue;const k=s(o.z),x=E+(o.l||0)*LW*k,y=Y(o.z);
      if(o.k=='eu'){const ar=J.y>0,bal=ar?0:Math.abs(Math.sin(J.fase))*3*(1-J.ag);oval(g,E+J.x*LW,Yg+3,(ar?24:30)+J.ag*8,7,'#0004');eu(J.x*LW,Yg-21-J.y-bal,.64,{costas:1,corre:{f:J.fase,ag:J.ag,ar},p:0,ly:-.25-J.ag*.3,rot:(J.l-J.x)*.3,tonto:J.morto});if(J.esc||J.inv>0){g.globalAlpha=J.esc?1:J.inv;disc(g,E+J.x*LW,Yg-26-J.y,40,'#7fe3ff2c','#bff2ffcc',2.5);g.globalAlpha=1}if(J.ima>0&&(J.ima>2||G.t*6%2<1.3))ima3(E+J.x*LW+34,Yg-66-J.y,.8);continue}
      g.save();g.translate(x,y);g.scale(k,k);g.lineWidth=2.5;const w=LW*.84;
      const zn=o.Z!=null?CORRIDA.em(o.Z):0;if(o.k=='deco')CORRIDA.poe(o.n,o.v)
      else if(o.k=='per'){if(o.ev)pecaD(0,-26);else g.drawImage(perolaS(0),-16,-42,32,32)}
      else if(o.k=='esc'||o.k=='ima'){const Y=-30+Math.sin(G.t*4)*3;disc(g,0,Y,21,o.k=='esc'?'#4fb8ffdd':'#ffb52edd','#fff',3);if(o.k=='ima')ima3(0,Y,1);else{g.beginPath();g.moveTo(0,Y-12);g.lineTo(10,Y-8);g.quadraticCurveTo(10,Y+6,0,Y+13);g.quadraticCurveTo(-10,Y+6,-10,Y-8);g.closePath();g.fillStyle='#fff';g.fill()}}
      else if(o.k=='pula'){oval(g,0,0,w*.52,7,'#0004');caixa(-w/2,-26,w,24,12,zn.t[0],zn.t[1]);oval(g,w/2-9,-14,7,11,zn.t[2],zn.t[1],0,1.5);g.strokeStyle=esc(zn.t[0],.25);g.beginPath();g.moveTo(-w*.36,-17);g.lineTo(w*.28,-17);g.stroke()}
      else if(o.k=='rola'){for(const q of[-1,1])caixa(q*w*.46-5,-118,10,118,4,'#dfe6f5');caixa(-w/2,-122,w,66,10,'#ff5f6d');g.fillStyle='#fff';for(let i=0;i<3;i++)poli(g,[[-22+i*22-8,-98],[-22+i*22+8,-98],[-22+i*22,-82]],'#fff')}
      else{oval(g,0,0,w*.54,9,'#0004');caixa(-w/2,-92,w,92,18,zn.m[o.c]);if(o.vai!=null){const u=o.vai-o.de;for(const q of[-1,1])poli(g,[[q*16-u*9,-66],[q*16+u*9,-52],[q*16-u*9,-38]],'#ffe14d','#07143c',2.5)}oval(g,-w*.2,-70,w*.16,9,'#ffffff44');disc(g,w*.18,-34,8,'#00000022');disc(g,-w*.12,-22,5,'#00000022')}
      g.restore()}},
  demo(){Object.assign(J,{x:0,l:0,y:34,ag:0,fase:0,zc:null,zt:null,dist:0,ob:[{Z:95,l:1,k:'muro',c:1},{Z:40,l:0,k:'pula'},{Z:330,l:-1,k:'rola'},{Z:150,l:-1,k:'per'},{Z:620,l:1,k:'pula'}]})}},

/* ---------- torre de blocos ---------- */
torre:{n:'Torre Bamba',r:'Solte na hora certa',u:'andar',us:'andares',d:'Toque para soltar o bloco',df:'Clique ou aperte espaço para soltar',clima:'doce',ch:['pipo','azul'],
  ini(){const w=PW*.44;Object.assign(J,{bs:[{x:0,w,c:0}],f:-Math.PI/2,w,cai:[],sumiu:0,cam2:0,combo:0,brilha:0})},
  desce(){if(J.morto)return;const a=J.bs[J.bs.length-1],x=this.bx(),n=J.bs.length;let dx=x-a.x,w=J.w-Math.abs(dx);
    if(w<=4){J.cai.push({x,w:J.w,y:this.y(n),vy:0,c:n});J.sumiu=1;return morreJ('cai')}
    const y=this.y(n);if(Math.abs(dx)<6){dx=0;w=J.w;J.combo++;J.brilha=.4;Som.fx('mosca',J.combo);if(J.combo%3==0){J.w=w=Math.min(PW*.44,w+16);pegaPr(a.x,y,premio())}else voa(a.x,y-30,'Perfeito!','#ffe27a')}
    else{J.combo=0;Som.fx('pisa');J.cai.push({x:dx>0?a.x+a.w/2+dx/2:a.x-a.w/2+dx/2,w:Math.abs(dx),y,vy:0,c:n})}
    vibra(10);J.bs.push({x:a.x+dx/2,w,c:n});J.w=w;J.f=n%2?Math.PI/2:-Math.PI/2;pontoJ(n)},
  bx(){return Math.sin(J.f)*(PW/2-16)},y(n){return H*.72-n*34+J.cam2},
  passo(d){J.brilha=Math.max(0,J.brilha-d);if(J.ini&&!J.morto)J.f+=mix(1.7,3.5,Math.min(1,J.bs.length/55))*d;const alvo=Math.max(0,(J.bs.length-3)*34);J.cam2+=(alvo-J.cam2)*(1-Math.exp(-6*d));for(const c of J.cai){c.vy+=1300*d;c.y+=c.vy*d}J.cai=J.cai.filter(c=>c.y<H+60)},
  bloco(x,y,w,c){const q=CORES[c%6];caixa(M_()+x-w/2,y-17,w,34,7,grad(y-17,y+17,cla(q,.38),esc(q,.16)));g.fillStyle='#ffffff55';if(w>14){g.beginPath();g.roundRect(M_()+x-w/2+6,y-12,w-12,5,3);g.fill()}g.fillStyle=esc(q,.18);g.fillRect(M_()+x-w/2+2,y+8,Math.max(0,w-4),7)},
  pinta(){const k=Math.min(1,J.cam2/1500);ceuJ(mixc('#5cc0f5','#1b1550',k),mixc('#dff6ff','#8a5fc8',k));for(let i=0;i<5;i++)nuvem(mod(i*131+G.t*5,W+160)-80,mod(i*173+J.cam2*.4,H+120)-60,.6+i%3*.2,'#ffffff','#dff2ff');
    const yb=this.y(0)+17;g.fillStyle=NATAL?GRA[1]:'#7ccc54';if(yb<H)g.fillRect(0,yb,W,H-yb);
    J.bs.forEach((b,i)=>{const y=this.y(i);if(y<H+40)this.bloco(b.x,y,b.w,b.c)});for(const c of J.cai)this.bloco(c.x,c.y,c.w,c.c);
    const n=J.bs.length,t=J.bs[n-1];if(J.brilha>0){g.globalAlpha=J.brilha/.4;caixa(M_()+t.x-t.w/2-5,this.y(n-1)-22,t.w+10,44,10,'#ffffff55','#fff',4);g.globalAlpha=1}
    const x=this.bx(),y=this.y(n);if(!J.sumiu||J.demo)this.bloco(x,y,J.w,n);eu(x,y-45+(J.morto?J.morto*J.morto*700:0),.6,{lx:Math.cos(J.f)*.5,ly:.5,tonto:J.morto});lados()},
  demo(){Object.assign(J,{bs:[{x:0,w:170,c:0},{x:8,w:150,c:1},{x:2,w:138,c:2},{x:10,w:120,c:3}],w:120,f:.32,cam2:34,sumiu:0})}},

/* ---------- crescer comendo ---------- */
come:{n:'Bocão do Mar',r:'Coma os menores',u:'bocada',us:'bocadas',d:'Arraste para nadar. Coma os menores e fuja do círculo vermelho!',df:'Leve o mouse ou use as setas. Coma os menores!',clima:'mar',ch:['joca','verde'],
  /* J.r é metade do comprimento em cm; nv = maior bicho que ele já consegue comer */
  ini(){Object.assign(J,{px:0,py:0,r:6,zo:4,vx:0,vy:0,ax:0,ay:0,os:[],giro:.42,incl:0,lado:1,nhac:0,boca:0,migas:[],sumiu:0,nv:OCEANO.nivel(12),era:0,ev:0,et:-9,qb:0,aro:0});for(let i=0;i<16;i++)this.nasce(1)},
  /* 0 nas primeiras bocadas, 1 depois de 75 */
  dif(){return clamp((J.pts-4)/71,0,1)},
  nasce(perto){const a=R()*TAU,vw=Math.hypot(W,H)/2/J.zo,D=perto?vw*(.35+R()*.6):vw*(1.05+R()*.3),q=this.dif(),mau=!perto&&R()<mix(.2,.5,q),u=R(),i=mau?J.nv+(R()<mix(.12,.35,q)?2:1):Math.max(0,J.nv-(u<.4?0:u<.8?1:2)),per=!mau&&R()<.08;
    J.os.push({x:J.px+Math.cos(a)*D,y:J.py+Math.sin(a)*D,i,r:per?J.r*.5:OCEANO.tam(i)/2,a:R()*TAU,v:(26+R()*46)/J.zo,c:fl(R()*6),...(per?{per:1,...premio()}:0)})},
  move(x,y){J.ax=x;J.ay=y-H/2},mouse(x,y){J.ax=x;J.ay=y-H/2},desce(x,y){J.ax=x;J.ay=y-H/2},
  passo(d){if(!J.ini)return;const[ex,ey]=eixo();if(ex||ey){J.ax=ex*90;J.ay=ey*90}J.nhac=Math.max(0,J.nhac-d);
    /* abre a boca (ou as garras) ao chegar perto da comida; depois mastiga */{let pt=0;if(!J.morto)for(const o of J.os)if(!o.per&&o.i<=J.nv&&(Math.hypot(J.px-o.x,J.py-o.y)-o.r*.5-J.r)*J.zo<26)pt=1;const a=J.nhac>0?Math.abs(Math.cos((.42-J.nhac)/.42*Math.PI*2.5))*.75*(J.nhac/.42):pt;J.boca+=(a-J.boca)*(1-Math.exp(-(J.nhac>0?40:13)*d))}
    for(const m of J.migas){m.x+=m.vx*d;m.y+=m.vy*d;m.vx*=1-3*d;m.vy*=1-3*d;m.l-=d*2}J.migas=J.migas.filter(m=>m.l>0);J.aro=Math.max(0,J.aro-d);
    if(!J.morto){const m=Math.hypot(J.ax,J.ay),v=m<8?0:Math.min(1,m/60)*165/J.zo,k=1-Math.exp(-7*d);J.vx+=((m?J.ax/m*v:0)-J.vx)*k;J.vy+=((m?J.ay/m*v:0)-J.vy)*k;J.px+=J.vx*d;J.py+=J.vy*d;
      /* o corpo inteiro aponta para onde ele nada */
      if(Math.hypot(J.vx,J.vy)*J.zo>14){const v=Math.hypot(J.vx,J.vy);if(J.vx*J.lado<-.12*v)J.lado=-J.lado;J.incl+=(clamp(Math.atan2(J.vy,Math.abs(J.vx)),-1.4,1.4)-J.incl)*(1-Math.exp(-10*d))}
      /* vira passando de frente para nós, em pouco menos de meio segundo */
      const e=(J.lado>0?.42:Math.PI-.42)-J.giro;J.giro+=Math.sign(e)*Math.min(Math.abs(e)*(1-Math.exp(-11*d)),7.5*d)}
    /* a câmera só se afasta quando muda de mar: dentro de cada um, ele cresce na tela */
    const zA=24*J.r*2/OCEANO.ini(J.era)/J.r;J.zo+=(zA-J.zo)*(1-Math.exp(-2.4*d));const lim=Math.hypot(W,H)/2/J.zo*1.5;
    const q=this.dif();let botes=0;for(const o of J.os)if(o.mira>0||o.bote>0)botes++;
    for(const o of J.os){const dx=J.px-o.x,dy=J.py-o.y,D=Math.hypot(dx,dy),mau=o.i>J.nv,b=Math.atan2(dy,dx),f=(D-o.r-J.r)*J.zo;if(o.per)continue;let v=o.v*J.zo;
      const gira=k=>{const e=Math.atan2(Math.sin(b-o.a),Math.cos(b-o.a));o.a+=clamp(e,-k*d,k*d)};
      if(!mau||J.morto)o.mira=o.bote=0;
      if(J.morto)o.a+=Math.sin(G.t+o.c)*.5*d;
      else if(mau){o.cansa=Math.max(0,(o.cansa||0)-d);
        /* o grande persegue; de perto, para um instante (aviso) e dá o bote em linha reta, que dá para desviar */
        if(o.bote>0){o.bote-=d;v=mix(205,310,q);if(o.bote<=0)o.cansa=mix(4,1.5,q)}
        else if(o.mira>0){o.mira-=d;v=12;gira(7);if(o.mira<=0){o.bote=.5;Som.fx('vento')}}
        else if(f<mix(110,230,q)){gira(mix(1.2,2.6,q));v=o.cansa?34:mix(44,112,q);if(!o.cansa&&J.pts>3&&f<mix(55,100,q)&&botes<(q>.6?2:1)&&Math.abs(dx)*J.zo<W/2+o.r*J.zo&&Math.abs(dy)*J.zo<H/2+o.r*J.zo){o.mira=mix(.75,.45,q);botes++}}
        else o.a+=Math.sin(G.t+o.c)*.5*d}
      /* o pequeno percebe e foge; os maiores que dá para comer são os mais espertos */
      else if(f<mix(24,62,q)&&o.i>=J.nv-2){const e=Math.atan2(Math.sin(b+Math.PI-o.a),Math.cos(b+Math.PI-o.a));o.a+=clamp(e,-4*d,4*d);v=mix(58,112,q)}
      else o.a+=Math.sin(G.t+o.c)*.5*d;
      o.x+=Math.cos(o.a)*v/J.zo*d;o.y+=Math.sin(o.a)*v/J.zo*d;
      if(J.morto)continue;if(mau&&D<o.r*.72+J.r*.5){puff(0,H/2,18,'#fff',200);J.sumiu=1;return morreJ('morde')}}
    if(!J.morto){J.os=J.os.filter(o=>{const D=Math.hypot(J.px-o.x,J.py-o.y);if(D>lim||o.i<J.nv-4)return false;if((o.per||o.i<=J.nv)&&D<J.r+o.r*.35){const x=(o.x-J.px)*J.zo,y=H/2+(o.y-J.py)*J.zo;if(o.per)pegaPr(x,y,o);else{J.r*=1.024+.03*Math.min(1,o.r/J.r);J.nhac=.42;Som.fx('come',S.ch);vibra(8);for(let i=0;i<9;i++){const a=R()*TAU,v=40+R()*90;J.migas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,r:2+R()*3.5,l:.7+R()*.5,c:i%3?CORES[o.c]:'#fff'})}pontoJ(J.pts+1)}return false}return true});
      const T=J.r*2,n=OCEANO.nivel(T),e=OCEANO.era(T);
      if(n>J.nv){J.nv=n;J.aro=.7;J.qb=0;Som.fx('zona');vibra(15);if(e==J.era)aviso('Cresceu!','Agora você come '+OCEANO.nome(n))}
      if(e>J.era){J.ev=J.era;J.era=e;J.et=G.t;J.aro=.7;Som.fx('zona');aviso(OCEANO.ERA[e%8][0],'Você já tem '+OCEANO.txt(T))}}
    while(J.os.length<24)this.nasce()},
  pinta(){OCEANO.fundo();
    const l=J.os.slice().sort((a,b)=>a.r-b.r);for(const o of l){const x=(o.x-J.px)*J.zo,y=H/2+(o.y-J.py)*J.zo,r=o.r*J.zo;if(Math.abs(x)>W/2+r*1.3||y<-r*1.3||y>H+r*1.3)continue;if(o.per)pintaPr(x,y,o);else{OCEANO.bicho(o.i,M_()+x+(o.mira>0?Math.sin(G.t*60)*2.5:0),y,r,o.a,o.i>J.nv,o);if(o.mira>0){disc(g,M_()+x,y,r*1.06+4,'#ff2b4d33','#ff2b4d',4);g.font='400 32px "Lilita One",sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#fff';const ey=Math.max(topo()+90,y-r-12);g.strokeText('!',M_()+x,ey);g.fillStyle='#ff2b4d';g.fillText('!',M_()+x,ey);g.textAlign='left'}}}
    if(J.aro>0){const q=1-J.aro/.7;g.globalAlpha=1-q;disc(g,M_(),H/2,J.r*J.zo*(1+q*1.6),null,'#ffe27a',6*(1-q)+1);g.globalAlpha=1}
    if(!J.sumiu){boneco3(g,S.ch,S.cor,M_(),H/2-(S.ch=='pipo'?J.r*J.zo*.2:0),J.r*J.zo/40*(1+J.nhac*.34),G.t,{giro:J.giro,incl:J.incl,ac:J.demo?null:S.ac,p:S.ch=='pipo'&&J.nhac>0?.8*J.nhac/.42:0,boca:S.ch=='caco'?J.nhac*1.4:J.boca,garra:S.ch=='caco'&&!J.demo?J.boca:null})}
    for(const m of J.migas||[]){g.globalAlpha=clamp(m.l*2,0,1);disc(g,M_()+m.x,m.y,m.r,m.c,'#07143c55',1)}g.globalAlpha=1;
    if(!J.demo)OCEANO.barra(J.r*2,topo()+4)},
  demo(){Object.assign(J,{px:0,py:0,r:46,zo:1,nv:5,era:1,ev:1,et:-9,giro:.42,incl:.12,lado:1,nhac:0,aro:0,sumiu:0,os:[{x:-136,y:-66,i:1,r:24,a:0,c:1},{x:108,y:80,i:4,r:25,a:.2,c:3},{x:-112,y:86,i:3,r:25,a:.2,c:5},{x:128,y:-62,i:9,r:58,a:3.1,c:0}]})}},

/* ---------- fila de filhotes ---------- */
cobra:{n:'Rabo Esticado',r:'Coma e estique o rabo',u:'ração',us:'rações',d:'Deslize para virar. Coma '+MAXIMO+' rações para chegar ao tamanho máximo!',df:'Use as setas para virar. Coma '+MAXIMO+' rações para chegar ao tamanho máximo!',clima:'floresta',ch:['lili','verde'],
  /* sem casinhas: q guarda as esquinas do caminho, da cabeça (q[0]) para trás; ele vira no ponto exato do toque */
  ini(){const y0=topo()+8,y1=H-14,x1=PW/2-7,y=mix(y0,y1,.62);Object.assign(J,{x1,y0,y1,q:[[0,y],[0,y+900]],d:[0,-1],fl:[],len:105,alvo:105,ult:99,giro:0,anda:0,bate:0,bo:[],com:[],pr:null,tp:5,nc:0,festa:0,venceu:0});this.poe();this.poe()},
  lugar(){for(let i=0;i<200;i++){const x=(R()*2-1)*(J.x1-26),y=mix(J.y0+26,J.y1-26,R());if(this.corpo(x,y,0)>34&&!J.com.some(c=>Math.hypot(c.x-x,c.y-y)<70)&&Math.hypot(J.q[0][0]-x,J.q[0][1]-y)>90)return{x,y}}return{x:(R()*2-1)*(J.x1-30),y:mix(J.y0+30,J.y1-30,R())}},
  poe(){J.nc++;J.com.push({...this.lugar(),k:fl(R()*5),n:G.t,...(J.nc%8==0?{ouro:1}:0)})},
  /* menor distância até o corpo, ignorando os primeiros 'pula' pixels atrás da cabeça */
  corpo(x,y,pula=30){let s=0,m=1e9;for(let i=0;i<J.q.length-1&&s<J.len;i++){const[a,b]=J.q[i],[c,e]=J.q[i+1],l=Math.hypot(c-a,e-b)||1e-6,t0=(pula-s)/l,t1=(J.len-4-s)/l;s+=l;if(t0>1||t1<0)continue;const t=clamp(((x-a)*(c-a)+(y-b)*(e-b))/l/l,Math.max(0,t0),Math.min(1,t1));m=Math.min(m,Math.hypot(x-a-(c-a)*t,y-b-(e-b)*t))}return m},
  bloqueio(x,y){return Math.abs(x)>J.x1-13||y<J.y0+13||y>J.y1-13||this.corpo(x,y)<13},
  dir(dx,dy){const u=J.fl[J.fl.length-1]||J.d;if(J.morto||J.festa||J.fl.length>1||dx==-u[0]&&dy==-u[1]||dx==u[0]&&dy==u[1])return;J.fl.push([dx,dy]);Som.fx('toque');this.vira()},
  /* vira na hora; só a segunda curva seguida espera a largura do corpo, para dar meia-volta sem se morder */
  vira(){if(!J.fl.length||J.ult<30)return;J.d=J.fl.shift();J.q.unshift([...J.q[0]]);J.ult=0;J.bate=0},
  passo(d){if(!J.ini||J.morto)return;if(J.festa)return this.festeja(d);if(!J.pr&&(J.tp-=d)<0)J.pr={...this.lugar(),t:8,...premio()};else if(J.pr&&(J.pr.t-=d)<0){J.pr=null;J.tp=5}
    const v=mix(150,285,Math.min(1,J.pts/60));let an=v*d;
    while(an>0){this.vira();const p=Math.min(an,J.fl.length?Math.max(.5,30-J.ult):5,5);an-=p;const[a,b]=J.q[0],X=a+J.d[0]*p,Y=b+J.d[1]*p;
      if(this.bloqueio(X,Y)){/* um instante de tolerância para virar em cima da hora */J.bate+=d;J.ult=Math.max(J.ult,30);if(J.bate>.15){puff(a,b,14,'#fff',180);return morreJ('dor')}break}
      J.bate=0;J.q[0]=[X,Y];J.ult+=p;J.anda+=p}
    let s=0;for(let i=1;i<J.q.length;i++){s+=Math.hypot(J.q[i][0]-J.q[i-1][0],J.q[i][1]-J.q[i-1][1]);if(s>J.len+80){J.q.length=i+1;break}}
    const e=Math.atan2(J.d[0],-J.d[1])-J.giro;J.giro+=Math.atan2(Math.sin(e),Math.cos(e))*(1-Math.exp(-24*d));J.len=Math.min(J.alvo,J.len+70*d);J.bo=J.bo.map(b=>b+(v+330)*d).filter(b=>b<J.len);
    const[x,y]=J.q[0];for(const c of J.com)if(Math.hypot(c.x-x,c.y-y)<27){c.fim=1;const n=c.ouro?3:1;J.alvo+=22*n;J.bo.push(0);const pa=J.pts;pontoJ(Math.min(MAXIMO,pa+n));for(const[m,s]of[[MAXIMO/2,'Metade do caminho!'],[MAXIMO-10,'Faltam só 10!']])if(pa<m&&J.pts>=m)aviso(s);if(J.pts>=MAXIMO)return this.vence();Som.fx(c.ouro?'zona':'item');vibra(14);puff(x,y,10,c.ouro?'#ffd257':'#ffe9b0',140);if(c.ouro)voa(x,y-26,'+3','#ffe27a')}
    if(J.com.some(c=>c.fim)){J.com=J.com.filter(c=>!c.fim);while(J.com.length<2)this.poe()}
    if(J.pr&&Math.hypot(J.pr.x-x,J.pr.y-y)<28){pegaPr(x,y,J.pr);J.pr=null;J.tp=5}},
  racao(x,y,c){const s=1+Math.sin(G.t*5+c.k)*.06,n=c.ouro?'#ffd23e':['#e0a050','#c97a3e','#f08a5a','#d9904a','#b8683a'][c.k],e=esc(n,.5);g.save();g.translate(M_()+x,y);oval(g,0,12,12,3.5,'#0003');if(c.ouro)disc(g,0,0,19+Math.sin(G.t*6)*2,'#fff2a055');g.scale(s,s);g.rotate(-.25);g.lineJoin='round';
    const q=[()=>{for(const[w,k]of[[1.8,e],[0,n]]){for(const[a,b]of[[-9,-4.5],[-9,4.5],[9,-4.5],[9,4.5]])disc(g,a,b,5.2+w,k);g.fillStyle=k;g.fillRect(-9,-4-w,18,8+w*2)}},()=>{disc(g,0,0,11,n,e,2);for(const[a,b]of[[-4,-3],[4,-4],[0,4],[-5,4],[5,3]])disc(g,a,b,1.7,e)},()=>{g.beginPath();g.moveTo(0,11);g.bezierCurveTo(-19,-2,-10,-14,0,-5);g.bezierCurveTo(10,-14,19,-2,0,11);g.fillStyle=n;g.fill();g.strokeStyle=e;g.lineWidth=2;g.stroke()},()=>{poli(g,[[-6,0],[-15,-7],[-15,7]],n,e,2);oval(g,2,0,11,7.5,n,e,0,2);disc(g,7,-2,1.5,e)},()=>{g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-1.57,r=i%2?6.5:12.5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle=n;g.fill();g.strokeStyle=e;g.lineWidth=2;g.stroke()}];q[c.k]();oval(g,-3,-5,3.4,1.5,'#ffffff88',null,-.4);g.restore()},
  /* final especial: no tamanho máximo o rabo estoura gomo a gomo, tudo explode e o bichinho festeja no meio */
  ponta(s){for(let i=0;i<J.q.length-1;i++){const[a,b]=J.q[i],[c,e]=J.q[i+1],l=Math.hypot(c-a,e-b);if(s<=l&&l)return[a+(c-a)*s/l,b+(e-b)*s/l];s-=l}return J.q[J.q.length-1]},
  vence(){Object.assign(J,{festa:.001,venceu:1,fl:[],bo:[],com:[],pr:null,bate:0,lf:J.len,st:0});J.per+=PREMIO_MAX;$('hp').textContent=J.per;Som.fx('recorde');vibra([40,40,40,40,90]);treme(.25)},
  festeja(d){const a=J.festa,t=J.festa+=d,cy=(J.y0+J.y1)/2,CF=['#ffd23e','#ff5f8f','#5fd0ff','#8be36b','#b98bff','#fff'];
    if(t<2.3){if(S.ch!='pipo'&&t>.6){J.len=mix(J.lf,26,clamp((t-.6)/1.6,0,1)**1.3);if((J.st-=d)<0){J.st=.07;const[x,y]=this.ponta(J.len);puff(x,y,9,CF[fl(R()*6)],230);Som.fx('item');vibra(8)}}return}
    if(a<2.3){for(const c of CF)puff(0,cy,calm?8:22,c,460);Som.fx('zona');Som.fx('recorde');if(!calm)treme(.6);vibra([120,50,160]);J.st=.5}
    if((J.st-=d)<0&&t<6){J.st=.36;const c=CF[fl(R()*6)];puff((R()*2-1)*J.x1*.8,mix(J.y0+20,J.y1-60,R()),calm?8:20,c,250);Som.fx('item')}
    if(t>6.8)fimJ()},
  pintaFesta(){const t=J.festa,E=M_(),cy=(J.y0+J.y1)/2,k=t-2.3;if(k<0)return;
    g.save();g.beginPath();g.roundRect(E-J.x1,J.y0,J.x1*2,J.y1-J.y0,16);g.clip();
    g.save();g.translate(E,cy);g.rotate(calm?0:t*.25);g.globalAlpha=.28*Math.min(1,k*2);g.fillStyle='#fff6b0';for(let i=0;i<12;i++){g.rotate(TAU/12);g.beginPath();g.moveTo(0,0);g.lineTo(-60,-700);g.lineTo(60,-700);g.fill()}g.restore();
    if(S.ch=='pipo')this.filhotes();
    const p=1+.9*Math.exp(-k*4)*Math.cos(k*13),pulo=Math.abs(Math.sin(k*4.2))*(calm?5:22),s=Math.min(1.75,J.x1/105)*Math.max(.1,p);oval(g,E,cy+44,46-pulo*.6,10,'#07143c33');boneco(g,S.ch,S.cor,E,cy+40-pulo,s,G.t,{p:0,lx:0,ly:-.2,noite:0,ac:S.ac});
    const C=['#ffd23e','#ff5f8f','#5fd0ff','#8be36b','#b98bff','#ffffff'];for(let i=0;i<70;i++){const v=90+i*37%90,y=J.y0-20+mod(i*83.7+k*v,J.y1-J.y0+40),x=E+mod(i*71.3,J.x1*2)-J.x1+Math.sin(k*2+i)*12;if(k*v<y-J.y0)continue;g.save();g.translate(x,y);g.rotate(k*3+i);g.scale(1,Math.cos(k*5+i));g.fillStyle=C[i%6];g.fillRect(-4,-2.5,8,5);g.restore()}
    g.restore();
    const z=Math.min(1,k*3)*(1+.04*Math.sin(t*6)),f=Math.min(50,J.x1*.27);g.save();g.translate(E,mix(J.y0,cy,.3));g.scale(z,z);g.rotate(-.04);g.textAlign='center';g.lineJoin='round';for(const[x,y,q]of[['TAMANHO',0,f],['MÁXIMO!',f*.98,f*1.14]]){g.font='400 '+q+'px "Lilita One",sans-serif';g.lineWidth=11;g.strokeStyle='#07143c';g.strokeText(x,0,y);g.fillStyle='#ffd23e';g.fillText(x,0,y)}g.restore();
    if(k<.35&&!calm){g.globalAlpha=1-k/.35;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=1}},
  fecha(){if(J.venceu){$('jT').textContent='Tamanho máximo!';$('jR').textContent='rações. Você zerou o Rabo Esticado com '+CHARS[S.ch].nome+'!'}},
  /* o Pipo não estica: cada ração vira um filhote que nada sozinho atrás dele, no mesmo caminho, mas cada um no seu ritmo */
  filhotes(){const E=M_(),col=CHARS[S.ch].cores[S.cor],k=tons(col,.5+.5*Math.sin(G.t*1.5)),P=[];let i=0,s0=0;
    for(let s=0;s<=J.len+40;s+=4){for(;;){const[a,b]=J.q[i],[c,e]=J.q[i+1],l=Math.hypot(c-a,e-b);if(s-s0<=l||i>=J.q.length-2){const t=l?(s-s0)/l:0;P.push([a+(c-a)*t,b+(e-b)*t]);break}s0+=l;i++}}
    const pt=s=>{const n=clamp(s,0,J.len+36)/4,w=Math.min(5,Math.floor(n)),m=Math.round(n);let x=0,y=0;for(let z=-w;z<=w;z++){const p=P[clamp(m+z,0,P.length-1)];x+=p[0];y+=p[1]}return[x/(2*w+1),y/(2*w+1)]};
    const F=[],N=Math.max(0,Math.ceil((J.len-61)/22));
    for(let n=0;n<N;n++){const h=Math.sin(n*12.9898)*43758.5453,rn=h-Math.floor(h),f=G.t*(5.2+rn*1.8)+rn*TAU,nasce=clamp((J.len-61-n*22)/20,0,1),onda=J.bo.reduce((m,b)=>Math.max(m,Math.exp(-(((70+n*22-b)/20)**2))),0);
      /* nada em arrancos: encolhe os braços, avança, abre de novo */
      const s=72+n*22-Math.sin(f)*2.2,a=pt(s-7),b=pt(s+7),c=pt(s),l=Math.hypot(a[0]-b[0],a[1]-b[1])||1,ux=(a[0]-b[0])/l,uy=(a[1]-b[1])/l,o=Math.sin(G.t*2.3+n*1.9)*5.2,vira=Math.cos(G.t*2.3+n*1.9)*.3;
      let x=c[0]-uy*o,y=c[1]+ux*o,an=Math.atan2(ux,-uy)+vira;if(J.morto){const g0=rn*TAU,D=Math.min(1,J.morto*1.6)*(36+rn*46);x+=Math.cos(g0)*D;y+=Math.sin(g0)*D;an+=Math.sin(g0)*Math.min(1,J.morto*2)}
      if(J.festa>.6){/* na festa, todos dançam em roda em volta do Pipo */let j=0,m=n;const Q=[16,22,28,40];while(m>=Q[j]&&j<3)m-=Q[j++];const ce=(J.y0+J.y1)/2,rx=J.x1*[.48,.63,.78,.91][j],ry=Math.min(rx*1.35,(J.y1-J.y0)/2-16),w=m/Math.min(Q[j],Math.max(1,N-n+m))*TAU+G.t*(j%2?-.6:.6),h0=clamp((J.festa-.6)/1.5,0,1),h=h0*h0*(3-2*h0);x=mix(x,Math.cos(w)*rx,h);y=mix(y,ce+Math.sin(w)*ry+Math.sin(G.t*7+n)*4,h);an=mix(an,Math.sin(G.t*5+n)*.4,h)}
      F.push({x,y,an,f,z:(.86-Math.min(.1,n*.004)+(rn-.5)*.12)*(nasce<1?nasce*(2.2-1.2*nasce):1)*(1+onda*.28),rn,n,onda})}
    for(const q of F)oval(g,E+q.x+2,q.y+6,8*q.z,6.5*q.z,'#07143c26');
    for(let n=F.length-1;n>=0;n--){const q=F[n],ab=.55+.45*Math.sin(q.f),c=q.n%3==1?cla(k.c,.2):q.n%3==2?cla(k.c,.08):k.c;g.save();g.translate(E+q.x,q.y);g.rotate(q.an);g.scale(q.z,q.z);g.lineCap='round';
      for(let pas=0;pas<2;pas++){g.strokeStyle=pas?c:esc(c,.42);g.lineWidth=pas?2.9:4.5;g.beginPath();for(let j=0;j<6;j++){const u=(j-2.5)/2.5,v=Math.sin(q.f-1.1+j*1.7)*1.5;g.moveTo(u*4.4,3.5);g.quadraticCurveTo(u*(5+7*ab),8+2*(1-ab),u*(3.4+9*ab)+v,11.5+4.5*(1-ab)-Math.abs(u)*3*ab)}g.stroke()}
      const ap=1+.09*Math.cos(q.f);g.scale(1/ap,ap);disc(g,0,-1,8.2,volume(g,0,-1,8.4,8.4,k,c),esc(c,.45),1);g.globalAlpha=.5;oval(g,-3,2.6,1.7,1.1,k.h);g.globalAlpha=1;
      const pisca=(G.t*.9+q.rn*7)%3.4<.13;for(const s of[-1,1]){if(pisca){g.strokeStyle=esc(c,.5);g.lineWidth=1.4;g.beginPath();g.arc(s*3.7,-4.3,2.4,.2,Math.PI-.2);g.stroke()}else{disc(g,s*3.7,-4.5,3.5,'#fff',esc(c,.45),.7);disc(g,s*3.7+Math.sin(G.t*1.3+q.n)*.7,-5.3,1.9,'#0a0a12');disc(g,s*3.7+.7,-6,.7,'#fff')}}
      g.restore();if(q.onda>.55&&!J.morto){const y=q.y-15-q.onda*4;g.fillStyle='#ff6f9f';g.globalAlpha=q.onda;g.beginPath();const X=E+q.x;g.moveTo(X,y+4);g.bezierCurveTo(X-8,y-2,X-4,y-7,X,y-3);g.bezierCurveTo(X+4,y-7,X+8,y-2,X,y+4);g.fill();g.globalAlpha=1}}
    if(J.festa>2.3)return;
    /* os braços do próprio Pipo: abrem e fecham, e atrasam um pouco nas curvas */
    const[x,y]=J.q[0],m=pt(34),f0=pt(6),b0=pt(50),gr=Math.atan2(f0[0]-b0[0],-(f0[1]-b0[1])),at=clamp(Math.atan2(Math.sin(gr-J.giro),Math.cos(gr-J.giro)),-.7,.7),ab=.72+.28*Math.sin(G.t*6);
    oval(g,E+mix(x,m[0],.5)+2,mix(y,m[1],.5)+7,19,17,'#07143c22');g.save();g.translate(E+x,y);g.rotate(J.giro);g.scale(.8,.8);for(const j of[0,7,1,6,2,5,3,4]){const u=(j-3.5)/3.5;arm(g,u*13,12-Math.abs(u)*6,Math.PI/2-u*1.02*ab+at*.7,u*.13*ab+at*.07+Math.sin(G.t*6-1+j)*.035,8,6.6,5.4,k,u>0?-1:1)}g.restore()},
  /* corrente de gomos, como no brinquedo: engorda onde a comida passa e afina no fim */
  rabo(){const E=M_(),k=tons(CHARS[S.ch].cores[S.cor],.5+.5*Math.sin(G.t*1.5)),P=[];let i=0,s0=0;const at=s=>{for(;;){const[a,b]=J.q[i],[c,e]=J.q[i+1],l=Math.hypot(c-a,e-b);if(s-s0<=l||i>=J.q.length-2){const t=l?(s-s0)/l:0;return[a+(c-a)*t,b+(e-b)*t]}s0+=l;i++}};
    for(let s=0;s<=J.len+16;s+=4)P.push(at(s));const pt=s=>{const n=s/4,w=Math.min(4,Math.floor(n));let x=0,y=0,c=0;const m=Math.round(n);for(let z=-w;z<=w;z++){const p=P[clamp(m+z,0,P.length-1)];x+=p[0];y+=p[1];c++}return[x/c,y/c]};
    const gomos=[];for(let s=12;s<J.len;){const u=(J.len-s)/Math.min(J.len*.55,190),r=10.2*clamp(.34+u*.66,.34,1)*(s<52?1.1:1)*(1+.5*J.bo.reduce((m,b)=>Math.max(m,Math.exp(-(((s-b)/15)**2))),0));gomos.push([s,r]);s+=Math.max(4,r*.82)}
    const V=gomos.map(([s,r])=>[...pt(s),r,s]);for(const[x,y,r]of V)oval(g,E+x+2,y+5,r*1.02,r*.9,'#07143c26');
    /* patinhas ou tentáculos presos no corpo, andando */
    const pares=S.ch=='pipo'?[14,24,34,44]:S.ch=='caco'?[13,22,31]:[18,50];for(const s of pares){const m=pt(s),f=pt(s-4>0?s-8:0),b=pt(s+8),an=Math.atan2(f[1]-b[1],f[0]-b[0]);for(const l of[-1,1]){g.save();g.translate(E+m[0],m[1]);g.scale(.72,.72);g.rotate(an);const w=Math.sin(J.anda*.11+s*.5+(l>0?0:Math.PI)),a=l*((S.ch=='pipo'?1.9:S.ch=='caco'?1.55:1.15)+w*.34),e=arm(g,0,l*9,a,S.ch=='pipo'?l*.14:l*-.12,S.ch=='pipo'?7:5,S.ch=='pipo'?6:4.8,S.ch=='pipo'?5.2:5.4,k,0,.5);if(pares.length==2)pezinho(g,k,e[0],e[1],e[3]-l*.4);g.restore()}}
    for(let n=V.length-1;n>=0;n--){const[x,y,r,s]=V[n];seg(g,E+x,y,r,0,k.em(clamp(s/J.len,0,1)),k.m);if(r>5)disc(g,E+x,y,r*.3,k.v+'55')}},
  pinta(){const E=M_();JARDIM.pinta(E,J.x1,J.y0,J.y1,S.ch=='pipo');
    for(const c of J.com)this.racao(c.x,c.y,c);if(J.pr&&(J.pr.t>2||G.t*6%2<1.3))pintaPr(J.pr.x,J.pr.y,J.pr);
    if(J.festa>2.3)return this.pintaFesta();if(S.ch=='pipo')this.filhotes();else this.rabo();const[x,y]=J.q[0],c=J.com.reduce((m,c)=>!m||Math.hypot(c.x-x,c.y-y)<Math.hypot(m.x-x,m.y-y)?c:m,null);let lx=0,ly=-.5;if(c&&!J.morto){const a=Math.atan2(c.y-y,c.x-x)-J.giro;lx=Math.cos(a)*.7;ly=Math.sin(a)*.7}
    const fome=c&&Math.hypot(c.x-x,c.y-y)<70&&!J.morto?1:0;g.save();g.translate(E+x,y);g.rotate(J.giro+Math.sin(J.anda*.11)*.05);g.scale(1+(J.bo.some(b=>b<40)?.1:0)+fome*.04,1);boneco(g,S.ch,S.cor,0,18,.8,G.t,{topo:1,p:0,lx,ly,noite:0,morde:fome,ac:J.demo?null:S.ac,tonto:J.morto});g.restore();if(S.ch!='pipo')JARDIM.voa(E,J.x1,J.y0,J.y1)},
  demo(){Object.assign(J,{x1:230,y0:-20,y1:330,q:[[92,84],[-96,84],[-96,166],[70,166],[70,232],[-150,232]],d:[1,0],giro:Math.PI/2,len:560,alvo:560,anda:0,bo:[190],com:[{x:146,y:84,k:0},{x:-10,y:36,k:2},{x:-150,y:120,k:3}],pr:null})}},

/* ---------- pegar o que cai ---------- */
pega:{n:'Cesta Cheia',r:'Encha a cesta',u:'item pego',us:'itens pegos',d:'Arraste para pegar tudo. Fuja das bombas!',df:'Leve o mouse ou use as setas',clima:'doce',ch:['caco','vermelho'],
  ini(){Object.assign(J,{x:0,ca:[],prox:.3,vid:3,pisca:0})},...arrasta,
  passo(d){if(!J.ini||J.morto)return;J.pisca=Math.max(0,J.pisca-d);J.x=clamp(J.x+eixo()[0]*420*d,-PW/2+30,PW/2-30);const q=Math.min(1,J.pts/90);
    if((J.prox-=d)<0){J.prox=mix(1,.43,q)*(.8+R()*.4);const u=R(),k=u<mix(.16,.34,q)?'bomba':u>.94?'per':u>.915&&J.pts>12?'ouro':u>.9&&J.vid<3?'vida':sorteia(['estrela','concha','peixe','bola']);J.ca.push({x:(R()-.5)*(PW-76),y:-30,v:mix(175,330,q)*(.9+R()*.25),k,c:fl(R()*6),g:R()*6,...(k=='per'?premio():0)})}
    const Y=H*.8;for(const o of J.ca){o.y+=o.v*d;if(o.fim)continue;if(o.y>Y-62&&o.y<Y-22&&Math.abs(o.x-J.x)<44){o.fim=1;if(o.k=='bomba')this.perde(o.x,Y-50,1);else if(o.k=='per')pegaPr(o.x,Y-50,o);else if(o.k=='vida'){J.vid=Math.min(3,J.vid+1);Som.fx('libera');voa(o.x,Y-70,'+1 vida','#ffe27a')}else{if(o.k=='ouro'){pontoJ(J.pts+4);voa(o.x,Y-70,'+5','#ffe27a');Som.fx('zona')}pontoJ(J.pts+1);Som.fx('mosca',1+J.pts%5);vibra(8);puff(o.x,Y-50,6,CORES[o.c],100)}}
      else if(o.y>H-44){o.fim=1;if(!['bomba','per','vida','ouro'].includes(o.k))this.perde(o.x,H-50)}if(J.morto)return}J.ca=J.ca.filter(o=>!o.fim)},
  perde(x,y,b){J.vid--;J.pisca=.5;puff(x,y,b?18:8,b?'#ffb52e':'#fff',b?240:120);if(J.vid<=0)return morreJ(b?'quebra':'cai');Som.fx(b?'quebra':'nega');vibra(40);treme(b?.3:.12)},
  coisa(o,x,y){g.save();g.translate(M_()+x,y);g.rotate(Math.sin(G.t*2+o.g)*.35);const c=CORES[o.c];
    if(o.k=='bomba'){g.strokeStyle='#8a5a2c';g.lineWidth=4;g.beginPath();g.moveTo(8,-15);g.quadraticCurveTo(14,-28,22,-24);g.stroke();disc(g,23,-24,5+Math.sin(G.t*22)*2,'#ffb52e');disc(g,23,-24,2.4,'#fff6b0');disc(g,0,0,19,'#2b2f45','#07143c',2.5);oval(g,-7,-7,5,3.5,'#ffffff77',null,-.6);g.strokeStyle='#ff5f6d';g.lineWidth=3.5;for(const q of[-1,1]){g.beginPath();g.moveTo(-6,-6*q+3);g.lineTo(6,6*q+3);g.stroke()}}
    else if(o.k=='vida')coracao(0,0,11,'#ff4f6d');else if(o.k=='ouro'){disc(g,0,0,27+Math.sin(G.t*7)*2,'#ffe27a66');forma('estrela',0,0,24,'#a86a00');forma('estrela',0,0,20,'#ffd23e');forma('estrela',-2,-3,9,'#fff3b0')}
    else if(o.k=='estrela'){forma('estrela',0,0,21,esc(c,.45));forma('estrela',0,0,17,c)}
    else if(o.k=='concha'){g.beginPath();g.moveTo(0,15);g.quadraticCurveTo(-26,2,-17,-10);g.quadraticCurveTo(0,-26,17,-10);g.quadraticCurveTo(26,2,0,15);g.fillStyle=c;g.fill();g.strokeStyle=esc(c,.45);g.lineWidth=2;g.stroke();for(const a of[-10,0,10]){g.beginPath();g.moveTo(0,13);g.lineTo(a,-13);g.stroke()}}
    else if(o.k=='peixe'){g.translate(-M_(),0);peixe(0,0,20,c,1)}
    else{disc(g,0,0,17,'#fff','#07143c',2);g.beginPath();g.moveTo(0,0);g.arc(0,0,16,0,2.1);g.fillStyle=c;g.fill();g.beginPath();g.moveTo(0,0);g.arc(0,0,16,3.1,5.2);g.fill();disc(g,0,0,4,'#fff')}g.restore()},
  pinta(){ceuJ('#7ccbf7','#ffeec2');for(let i=0;i<4;i++)nuvem(mod(i*150+G.t*7,W+160)-80,H*(.14+i*.13),.7+i%2*.25,'#ffffff','#dff2ff');const Y=H*.8;g.fillStyle=NATAL?GRA[1]:'#eebf72';g.fillRect(0,Y+30,W,H);g.fillStyle=NATAL?GRA[0]:'#ffe3a0';g.fillRect(0,Y+30,W,9);
    for(const o of J.ca)if(o.k=='per')pintaPr(o.x,o.y,o);else this.coisa(o,o.x,o.y);
    const x=M_()+J.x;oval(g,x,Y+36,42,8,'#0003');eu(J.x,Y+2,.7,{ly:-.8,tonto:J.morto||J.pisca>0?J.morto||.1:0});
    poli(g,[[x-42,Y-62],[x+42,Y-62],[x+31,Y-30],[x-31,Y-30]],'#c98a4a','#4a2c12',2.5);g.strokeStyle='#8a5a2c';g.lineWidth=2;for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(x+a*72,Y-60);g.lineTo(x+a*54,Y-32);g.stroke()}caixa(x-46,Y-67,92,10,5,'#e0a860','#4a2c12');vidas(J.vid);lados()},
  demo(){Object.assign(J,{x:-8,vid:3,ca:[{x:-30,y:92,k:'estrela',c:1,g:0},{x:78,y:72,k:'concha',c:5,g:1},{x:-120,y:60,k:'bomba',c:0,g:2},{x:138,y:160,k:'peixe',c:2,g:3},{x:20,y:34,k:'bola',c:0,g:1}]})}},

/* ---------- blocos de encaixar ---------- */
blocos:{n:'Tudo no Lugar',r:'Complete as linhas',u:'ponto',us:'pontos',d:'Arraste as peças e complete linhas',df:'Arraste as peças e complete linhas',clima:'doce',ch:['lili','verde'],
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
pesca:{n:'Mergulho Fundo',r:'Desça até o fundo',u:'metro',us:'metros',d:'Desça o mais fundo que puder. Pegue peixes e fuja das águas-vivas!',df:'Leve o mouse ou use as setas',clima:'mar',ch:['joca','verde'],
  /* a pontuação é a profundidade (50 px = 1 m); os peixes contam à parte e cada 5 valem uma pérola */
  ini(){Object.assign(J,{x:0,ob:[],dist:0,prox:H*.5,rx:0,px:0,pulsa:0})},...arrasta,
  extra(){const r=J.px>(S.px||0);if(r){S.px=J.px;save()}return' Peixes: '+J.px+(r?', seu recorde!':' (recorde '+(S.px||0)+').')},
  passo(d){J.rx+=(J.x-J.rx)*(1-Math.exp(-5*d));if(!J.ini||J.morto)return;J.x=clamp(J.x+eixo()[0]*380*d,-PW/2+30,PW/2-30);const q=Math.min(1,J.dist/12000),v=mix(150,330,q);J.dist+=v*d;
    while(J.prox<J.dist+H){J.prox+=mix(112,84,q)*(.8+R()*.4);const u=R(),k=u<(J.prox<H+700?0:J.prox<H+2200?.1:mix(.17,.48,q))?(R()<.6?'viva':'mina'):u>.95?'per':'peixe';J.ob.push({Y:J.prox+60,x:(R()-.5)*(PW-70),k,c:fl(R()*6),vx:k=='peixe'?(R()<.5?-1:1)*(30+R()*50):k=='viva'?(R()<.5?-1:1)*mix(0,46,q):0,f:R()*6,...(k=='per'?premio():0)})}
    const Y=H*.34;for(const o of J.ob){o.x+=o.vx*d;if(Math.abs(o.x)>PW/2-28)o.vx=-Math.sign(o.x)*Math.abs(o.vx);if(o.fim)continue;const y=o.Y-J.dist,D=Math.hypot(o.x-J.x,y-Y);
      if(o.k=='peixe'?D<48:o.k=='per'?D<46:D<38){o.fim=1;if(o.k=='per')pegaPr(o.x,y,o);else if(o.k=='peixe'){J.px++;J.pulsa=.25;if(J.px%5==0)perJ(o.x,y);Som.fx('bolha');vibra(8);puff(o.x,y,7,CORES[o.c],110)}else{puff(J.x,Y,16,'#fff',220);return morreJ(o.k=='mina'?'quebra':'raio')}}}
    J.ob=J.ob.filter(o=>!o.fim&&o.Y-J.dist>-60);J.pulsa=Math.max(0,J.pulsa-d);const m=fl(J.dist/50);if(m>J.pts)pontoJ(m)},
  pinta(){const k=Math.min(1,J.dist/9000);ceuJ(mixc('#35b6ef','#0c2a74',k),mixc('#0f5fc0','#050d33',k));for(let i=0;i<22;i++)disc(g,mod(i*97,W),mod(i*131-J.dist*(.3+i%3*.15)-G.t*14,H+20)-10,2+i%4,'#ffffff22','#ffffff55',1);
    /* régua de profundidade a cada 25 m e a marca do recorde */
    if(!J.demo){const Y=H*.34,l=(m,c,t)=>{const y=Y+m*50-J.dist;if(y<topo()+20||y>H+20)return;g.strokeStyle=c;g.lineWidth=2;g.setLineDash([8,9]);g.beginPath();g.moveTo(M_()-PW/2,y);g.lineTo(M_()+PW/2,y);g.stroke();g.setLineDash([]);g.fillStyle=c;g.font='800 14px Nunito,sans-serif';g.textAlign='right';g.textBaseline='alphabetic';g.fillText(t,M_()+PW/2-10,y-6)};
      for(let m=Math.max(25,Math.ceil((J.dist-Y)/1250)*25);Y+m*50-J.dist<H+20;m+=25)if(m!=J.rec0)l(m,'#ffffff66',m+' m');if(J.rec0)l(J.rec0,'#ffd257','Seu recorde: '+J.rec0+' m')}
    for(const o of J.ob){const y=o.Y-J.dist,x=M_()+o.x;if(y>H+50)continue;if(o.k=='per')pintaPr(o.x,y,o);else if(o.k=='peixe'){const e=[1,2,3,0,4,1][o.c];oval(g,x,y+19,15,3.5,'#0002');MAR3.pinta(e,x,y,.5,MAR3.EMPE?.[e]?(o.vx<0?2.5:.6):o.vx<0?2.72:.42,Math.sin(G.t*3+o.c)*.08)}
      else if(o.k=='mina'){g.strokeStyle='#07143c';g.lineWidth=5;for(let a=0;a<8;a++){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a*TAU/8)*29,y+Math.sin(a*TAU/8)*29);g.stroke()}disc(g,x,y,20,'#4a5168','#ff4f6d',2.5);oval(g,x-7,y-8,5,3.5,'#ffffff66',null,-.6);disc(g,x,y,5,Math.sin(G.t*9+o.f)>0?'#ff4f6d':'#7a1f33')}
      else{g.strokeStyle='#ffb3f2';g.lineWidth=3;g.lineCap='round';for(const a of[-13,-4,5,14]){g.beginPath();g.moveTo(x+a,y+2);g.quadraticCurveTo(x+a+Math.sin(G.t*5+a+o.f)*7,y+16,x+a+Math.sin(G.t*5+a+o.f+1)*5,y+30);g.stroke()}g.beginPath();g.arc(x,y+2,22,Math.PI,TAU);g.quadraticCurveTo(x,y+10,x-22,y+2);g.fillStyle='#e45fd0';g.fill();g.strokeStyle='#7a1f7a';g.lineWidth=2;g.stroke();for(const q of[-7,7])disc(g,x+q,y-6,3.2,'#fff');for(const q of[-7,7])disc(g,x+q,y-5.5,1.6,'#07143c')}}
    const Y=H*.34;g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(M_()+J.rx*.6,0);g.quadraticCurveTo(M_()+J.rx,Y*.5,M_()+J.x,Y-34);g.stroke();eu(J.x,Y,.6,{ly:.8,lx:clamp((J.x-J.rx)/60,-1,1),rot:clamp((J.rx-J.x)/220,-.4,.4),tonto:J.morto});lados();
    if(!J.demo){const x=PW/2-46,y=92/K,z=1+J.pulsa;g.beginPath();g.roundRect(M_()+x-34,y-15,70,30,15);g.fillStyle='#07265ccc';g.fill();peixe(x-15,y,12*z,CORES[1],1);g.fillStyle='#fff';g.font='400 18px "Lilita One",sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText(J.px,M_()+x+6,y+1)}},
  demo(){Object.assign(J,{x:0,rx:20,ob:[{Y:180,x:-95,k:'peixe',c:1,vx:1},{Y:214,x:62,k:'peixe',c:5,vx:-1},{Y:84,x:118,k:'viva',f:0},{Y:252,x:-20,k:'peixe',c:2,vx:1},{Y:246,x:-140,k:'mina',f:0}]})}},

/* ---------- ritmo ---------- */
ritmo:{n:'Show de Rock',r:'Escolha a música e toque',u:'ponto',us:'pontos',d:'Toque na cor quando a nota chegar no círculo. Nas compridas, segure!',df:'',clima:'doce',ch:['pipo','rosa'],semMusica:1,
  ini(){const L=RAIAS(S.dan.dif),m=this.mu=MUSICAS.find(m=>m.id==S.dan.mu)||MUSICAS[0],o=Som.faixa;
    Object.assign(J,{L,tm:-2.4,A:[2.1,1.8,1.55,1.25][S.dan.dif],jan:[.17,.14,.12,.1][S.dan.dif],no:m.nt[S.dan.dif].map(([t,l,d])=>({t:t/1e3,l,d:d/1e3,pr:EVENTO&&!d&&R()<.03?premio():null})),ib:0,bum:0,seq:0,mseq:0,ac:0,pf:0,er:0,fora:0,cred:0,luz:Array(L).fill(0),dedos:{},passoD:0,falha:0,soma:0,esp:0,som:0,pronto:0,vida:.7,perdeu:0,en:0,po:0,psol:0,pal:J.demo?3:palcoAtual(),palA:palcoMax(),estA:totalE(),rec0:S.dan.r[m.id+S.dan.dif]?.p||0});this.frases(m);
    this.df='Teclas '+[...'ASJKL'.slice(0,L)].join(' ')+'. Nas notas compridas, segure!';if(J.demo)return;
    o.para();const vez=J.vez=(J.vez||0)+1;J.carga=1;o.carrega('musicas/'+m.id+'.mp3').then(ok=>{if(J.vez!=vez||J.id!='ritmo')return;J.carga=0;if(!ok&&ok!=null){aviso('A música não abriu','Confira a internet e tente de novo');J.erro=1;return}J.pronto=1;J.ini=1;if(!S.mus||!S.vol)aviso('Som desligado','Ligue no menu de pausa')})},
  raio(l,p){return M_()+((l+.5)/J.L-.5)*this.larg()*p},larg:()=>Math.min(PW*.95,132*J.L),
  /* estrada em perspectiva: p vale 1 na linha do toque e diminui ao longe */
  p(dt){return 1/(1+2.5*dt/J.A)},y(p){const a=H*.31,b=H*.83,v=(a-b/3.5)/(1-1/3.5);return v+(b-v)*p},
  mult:()=>Math.min(4,1+fl(J.seq/10))*(J.po?2:1),
  /* trechos de notas estrela (acertar todas carrega o poder) e o solo, no pedaço mais cheio da segunda metade */
  frases(m){J.fr=[];J.so=null;if(J.demo)return;const k=[5,6,8,11][S.dan.dif],no=J.no;let i=0;for(let t=6;t<m.dur-5;t+=12.5){while(i<no.length&&no[i].t<t)i++;if(i+k>no.length)break;const f={n:k,h:0};J.fr.push(f);for(let j=0;j<k;j++)no[i+j].es=f;i+=k}
    let b=null;for(let t=m.dur*.45;t<m.dur*.78-10;t+=1){const n=no.filter(o=>o.t>=t&&o.t<t+10).length;if(!b||n>b.n)b={a:t,z:t+10,n,h:0}}if(b&&b.n>3)J.so=b},
  estrela(){if(J.en<.5||J.po||J.fim||!J.pronto||J.esp>0)return false;J.po=1;aviso('Poder estrela!','Tudo vale em dobro');Som.fx('libera');vibra([20,30,50]);treme(.2);return true},
  botaoE(){return[M_()-PW/2+40,this.y(this.p(J.A))+84,27]},
  /* ânimo da plateia: cai a cada erro, sobe a cada acerto; se zerar, o show acaba */
  vive(v){J.vida=clamp(J.vida+(J.po?v<0?v*.5:v*1.5:v)*[.07,.055,.045,.026][S.dan.dif],0,1);if(J.vida>0||J.fim)return;J.fim=1;J.perdeu=.001;J.seq=0;J.dedos={};for(const o of J.no)o.seg=null;Som.faixa.vaia();vibra(60);aviso('Fora do palco!','A plateia não gostou…')},
  conta(n){J.soma+=n;const v=Math.round(J.soma);if(v==J.pts)return;const antes=J.pts;J.pts=v;$('m').textContent=v;placar(v,J.rec0);if(J.rec0&&antes<=J.rec0&&v>J.rec0){aviso('Novo recorde!');Som.fx('recorde')}},
  aperta(id,l){if(l<0||l>=J.L||J.fim||!J.pronto||J.esp>0)return;J.dedos[id]={l};J.luz[l]=.18;let m=null;for(const o of J.no){if(o.t-J.tm>J.jan)break;if(!o.ok&&o.l==l&&Math.abs(o.t-J.tm)<=J.jan){m=o;break}}
    const x=this.raio(l,1)-M_(),y=this.y(1);if(!m){if(J.tm>0&&J.no.some(o=>o.l==l&&o.ok==1&&Math.abs(o.t-J.tm)<.25))return;if(J.tm>0){J.fora++;J.seq=0;J.soma=Math.max(0,J.soma-S.dan.dif*15);this.conta(0);this.vive(-.4);Som.fx('erra')}return}
    const p=Math.abs(m.t-J.tm)<.062;m.ok=1;J.ac++;this.vive(p?1:.8);J.seq++;J.mseq=Math.max(J.mseq,J.seq);if(p)J.pf++;if(J.so&&m.t>=J.so.a&&m.t<J.so.z)J.so.h++;const fe=m.es;if(fe&&fe.n&&++fe.h==fe.n){J.en=Math.min(1,J.en+.3);voa(0,H*.4,J.en>=.5&&!J.po?'Poder pronto!':'Energia +','#7fe3ff');Som.fx('item')}J.cred+=(p?1:.8)*(m.d?.5:1);J.passoD=1;vibra(8);Som.faixa.falha(0);
    puff(x,y,p?12:6,RAIA[l],170);this.conta((p?100:60)*this.mult());voa(x,y-46,p?'Perfeito!':'Boa!',p?'#ffe27a':'#fff');if(J.seq%10==0&&J.seq<=30)voa(0,H*.46,'Combo x'+this.mult(),'#ffe27a');
    if(m.pr)pegaPr(x,y,m.pr);if(m.d){m.seg=id;J.dedos[id].o=m}},
  larga(id){const d=J.dedos[id];delete J.dedos[id];if(d?.o)this.solta1(d.o)},
  solta1(o){if(o.seg==null)return;o.seg=null;const f=clamp((J.tm-o.t)/o.d,0,1);J.cred+=.5*(f>.85?1:f);o.feito=f;if(f>.85){const x=this.raio(o.l,1)-M_();puff(x,this.y(1),12,'#fff',170);this.conta(50*this.mult());voa(x,this.y(1)-46,'Segurou!','#ffe27a')}},
  dedo(id,x,y){if(J.erro)return menuDanca();const e=this.botaoE();if(Math.hypot(x+M_()-e[0],y-e[1])<e[2]+12&&(J.en>=.5||J.po)){this.estrela();return}this.aperta(id,clamp(fl((x/this.larg()+.5)*J.L),0,J.L-1))},
  tecla1:k=>{const l='asjkl'.slice(0,J.L).indexOf(k);return l>=0?l:J.L==3?['ArrowLeft','ArrowDown','ArrowRight'].indexOf(k):-1},
  parou(){for(const k in J.dedos)this.larga(k);Som.faixa.para();J.som=0},
  voltou(){Som.liga(false,S.som);if(J.pronto&&J.tm>0){J.esp=1.5;J.ate=performance.now()+1500}},
  passo(d){J.luz=J.luz.map(v=>Math.max(0,v-d));J.passoD=Math.max(0,J.passoD-d*3.2);J.falha=Math.max(0,J.falha-d);J.bum=Math.max(0,J.bum-d*3.5);if(!J.pronto)return;if(J.perdeu){J.perdeu+=d;if(J.perdeu>3.4)fimJ();return}
    if(J.esp>0){J.esp=(J.ate-performance.now())/1e3;if(J.esp>0)return}
    if(!J.som){J.som=1;if(!J.sim)Som.faixa.toca(J.tm,S.mus)}
    J.tm+=d;const a=J.sim?null:Som.faixa.agora();if(a!=null){const e=a-S.dan.at/1e3-J.tm;J.tm+=Math.abs(e)>.06?e:e*.08}
    if(J.po&&(J.en-=d/16)<=0){J.en=0;J.po=0}const so=J.so;if(so){const on=J.tm>=so.a-.6&&J.tm<so.z;if(on&&!so.on){so.on=1;aviso('Solo!',CHARS[S.ch].nome+' no palco');Som.fx('tom',7)}if(so.on==1&&J.tm>=so.z+.2){so.on=2;const q=so.h/so.n;if(q>=.5){this.conta(Math.round(q*100)*(5+S.dan.dif*3));voa(0,H*.42,(q==1?'Solo perfeito! ':'Solo ')+Math.round(q*100)+'%','#ffe27a');Som.fx('vence')}}}J.psol=clamp(J.psol+(so?.on==1?d*2:-d*2),0,1);
    if(J.tm>.1)$('dica').style.opacity=0;
    const bt=this.mu.bt;while(J.ib<bt.length&&bt[J.ib]/1e3<=J.tm){J.ib++;J.bum=1}
    for(const o of J.no){if(o.t>J.tm)break;if(!o.ok&&J.tm-o.t>J.jan){o.ok=2;if(o.es){const f=o.es;f.n=0;for(const q of J.no)if(q.es==f)q.es=null}J.er++;J.seq=0;J.falha=.3;Som.faixa.falha(1);this.vive(-1);if(J.fim)return}
      if(o.seg!=null){const q=Math.min(J.tm,o.t+o.d)-Math.max(o.t,J.tm-d);if(q>0)this.conta(q*100*this.mult());J.luz[o.l]=.18;if(R()<d*16)puff(this.raio(o.l,1)-M_(),this.y(1),2,RAIA[o.l],130);if(J.tm>=o.t+o.d){for(const k in J.dedos)if(J.dedos[k].o==o)J.dedos[k].o=null;this.solta1(o)}}}
    if(J.tm>this.mu.dur+.5&&!J.fim){J.fim=1;fimJ()}},
  nota(){const t=J.no.length,p=Math.max(0,Math.min(1,(J.cred-J.fora*.15)/t));return{t,p,e:[.25,.5,.7,.85,.95].filter(v=>p>=v).length}},
  /* fim da música: estrelas pelo acerto; cada música guarda o recorde de cada dificuldade */
  fecha(r){if(J.perdeu){$('jP').textContent='+'+J.per+(J.per==1?' pérola':' pérolas');$('jT').textContent='A plateia vaiou!';$('jS').innerHTML='<i>★★★★★</i>';$('jS').setAttribute('aria-label','0 de 5 estrelas');$('jS').hidden=$('jV').hidden=false;$('jR').textContent=this.mu.n+' · '+DIFS[S.dan.dif]+'. Você chegou a '+Math.round(clamp(J.tm/this.mu.dur,0,1)*100)+'% da música'+(S.dan.dif?'. Se quiser, tente uma dificuldade menor.':'. Tente de novo!');return}
    const n=this.nota(),k=this.mu.id+S.dan.dif,a=S.dan.r[k]||{p:0,e:0},novo=J.pts>a.p;S.dan.r[k]={p:Math.max(a.p,J.pts),e:Math.max(a.e,n.e)};
    const gan=n.e?n.e+S.dan.dif*(n.e>2?2:0):0;S.per+=gan;J.per+=gan;save();$('jP').textContent='+'+J.per+(J.per==1?' pérola':' pérolas');
    $('jT').textContent=!J.er&&!J.fora?'Música perfeita!':novo&&a.p?'Novo recorde!':['Tente de novo!','Foi um começo!','Bom ritmo!','Mandou bem!','Que show!','Arrasou!'][n.e];if(!r&&novo)Som.fx('recorde');
    $('jS').innerHTML='★'.repeat(n.e)+'<i>'+'★'.repeat(5-n.e)+'</i>';$('jS').setAttribute('aria-label',n.e+' de 5 estrelas');$('jS').hidden=$('jV').hidden=false;
    $('jR').innerHTML='';const pm=palcoMax(),np=pm>J.palA,nc=[...FIGURINOS,...INSTRUS].filter(c=>c[2]>J.estA&&c[2]<=totalE());if(np){S.dan.pal=pm;save();Som.fx('libera')}const q=el('span','placarD');for(const[v,t]of[[J.ac,'acertos'],[J.er,'perdidas'],[J.pf,'perfeitas'],[J.mseq,'sequência']]){const s=el('span');s.append(el('b','',v),t);q.append(s)}
    $('jR').append(this.mu.n+' · '+DIFS[S.dan.dif]+' · '+Math.round(n.p*100)+'% no ritmo',q,np||nc.length?'Liberou: '+[...(np?['palco '+PALCOS[pm][0]]:[]),...nc.map(c=>c[1].toLowerCase())].join(', ')+'!':a.p&&!novo?'Seu recorde nesta música é '+a.p+'.':J.fora?'Toques fora da hora: '+J.fora+'.':'')},
  pinta(){const{L,A}=J,yH=this.y(1),yT=this.y(this.p(A)),b=J.bum,w=this.larg(),X=(u,p)=>M_()+(u/L-.5)*w*p,pF=(H+20-this.y(0))/(yH-this.y(0));
    Show.mostra(this.mu?.bt,yT,yH,w*this.p(A)/2,w/2,{pulo:J.passoD*-.8,tonto:J.falha>0&&J.seq==0&&J.er>3});
    const pT=this.p(A);poli(g,[[X(0,pT)-5,yT],[X(L,pT)+5,yT],[X(L,pF)+12,H+20],[X(0,pF)-12,H+20]],J.falha?'#5b2350':J.po?mixc('#0b3a78','#1f6fd0',b*.6):'#0a0830');if(J.po)for(const[u,s]of[[0,-1],[L,1]]){g.globalAlpha=.55+.4*b;poli(g,[[X(u,pT),yT],[X(u,pT)+s*6,yT],[X(u,pF)+s*26,H+20],[X(u,pF),H+20]],'#7fe3ff');g.globalAlpha=1};
    for(let l=0;l<L;l++){if(l%2)poli(g,[[X(l,pT),yT],[X(l+1,pT),yT],[X(l+1,pF),H+20],[X(l,pF),H+20]],'#ffffff0d');if(J.luz[l]>0){g.globalAlpha=J.luz[l]/.18*.42;poli(g,[[X(l+.3,pT),yT],[X(l+.7,pT),yT],[X(l+1,1),yH],[X(l,1),yH]],RAIA[l]);g.globalAlpha=1}}
    g.lineCap='round';for(const t of(this.mu?.bt||[])){const dt=t/1e3-J.tm;if(dt<-.2)continue;if(dt>A)break;const p=this.p(dt),y=this.y(p);g.strokeStyle='#ffffff2e';g.lineWidth=2*p;g.beginPath();g.moveTo(X(0,p),y);g.lineTo(X(L,p),y);g.stroke()}
    for(let l=0;l<=L;l++){g.strokeStyle=l%L?'#ffffff33':'#ffffffcc';g.lineWidth=l%L?1.5:3;g.beginPath();g.moveTo(X(l,pT),yT);g.lineTo(X(l,pF),H+20);g.stroke()}
    const rx=Math.min(50,w/L*.4);for(let l=0;l<L;l++){const x=X(l+.5,1),a=J.luz[l]>0;const c=RAIA[l],ab=a?4:0;oval(g,x,yH+9,rx+6,rx*.52+6,'#0009');oval(g,x,yH+6,rx+4,rx*.52+4,'#39415c');oval(g,x,yH+6-ab*.3,rx+2,rx*.52+2,esc(c,.5));oval(g,x,yH+ab,rx+2,rx*.52+2,grad(yH-rx*.5,yH+rx*.5,cla(c,.4),esc(c,.15)),cla(c,.5),0,1.5);oval(g,x,yH+ab+1,rx-7,rx*.52-5,a?'#fff':'#0a0830',esc(c,.5),0,2);if(!a)oval(g,x,yH+ab+4,rx*.5,rx*.2,c+'55');if(fino&&!J.demo){g.fillStyle=a?'#0a0830':'#fff';g.font='400 19px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ASJKL'[l],x,yH+1)}}
    for(let i=J.no.length-1;i>=0;i--){const o=J.no[i],dt=o.t-J.tm;if(dt>A||dt+o.d<-.25)continue;if(o.ok==1&&(!o.d||o.seg==null&&o.feito>.85))continue;const mor=o.ok==2||o.ok==1&&o.d&&o.seg==null,c=RAIA[o.l];g.globalAlpha=mor?.28:clamp((A-dt)*4,0,1);
      if(o.d){const p0=this.p(o.seg!=null?0:Math.max(dt,-.25)),p1=this.p(Math.min(A,dt+o.d)),h=.13,y0=this.y(p0),y1=this.y(p1);/* tubo em relevo */const cc=o.seg!=null&&Math.sin(G.t*40)>0?'#fff8c8':c,T=(a,b,k,s)=>poli(g,[[X(o.l+.5+a,p0),y0-s*p0],[X(o.l+.5+b,p0),y0-s*p0],[X(o.l+.5+b,p1),y1-s*p1],[X(o.l+.5+a,p1),y1-s*p1]],k);T(-h-.03,h+.05,'#0008',-5);T(-h-.02,h+.02,esc(cc,.6),0);T(-h,h,esc(cc,.25),4);T(-h*.8,h*.62,cc,6);T(-h*.5,-h*.08,cla(cc,.6),7);if(o.seg!=null){g.globalAlpha=1;continue}}
      if(dt<-.25){g.globalAlpha=1;continue}const p=this.p(Math.max(dt,-.25)),x=X(o.l+.5,p),y=this.y(p),r=rx*.94*p;const z=r/88;g.drawImage(gema(c),x-100*z,y-92*z,200*z,150*z);if(o.es&&!mor){const Y=y-34*z,P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+Math.sin(G.t*4)*.12,q=(i%2?24:54)*z;P.push([x+Math.cos(a)*q,Y+Math.sin(a)*q*.72])}poli(g,P,'#fff',esc(c,.45),3.2*z);const t=mod(G.t*1.4+o.t,1);g.globalAlpha=1-t;oval(g,x,y-8*z,(70+50*t)*z,(36+26*t)*z,null,'#fff',0,3*z);g.globalAlpha=1}if(o.pr)pintaPr(x-M_(),y-40*z,o.pr);g.globalAlpha=1}
    if(J.demo)return;if(J.perdeu)Show.vaia(yT);g.textAlign='left';g.textBaseline='middle';const mx=this.mult(),x0=M_()-PW/2+14;if(J.seq>2){g.font='400 30px "Lilita One",sans-serif';g.lineWidth=5;g.strokeStyle='#07143c';g.strokeText('x'+mx,x0,yT+8);g.fillStyle=J.po?'#7fe3ff':['#fff','#7fe3ff','#ffe27a','#ff9ad5'][mx-1];g.fillText('x'+mx,x0,yT+8);g.font='800 13px Nunito,sans-serif';g.fillStyle='#fff';g.fillText(J.seq+' seguidas',x0,yT+33)}
    {const v=J.vida,X0=M_()+PW/2-100,c=v>.5?'#35c96a':v>.25?'#ffc62e':'#ff4f5d',p=v<.25&&!J.perdeu&&Math.sin(G.t*12)>0;g.textAlign='right';g.font='800 13px Nunito,sans-serif';g.fillStyle=p?'#ffb3ba':'#fff';g.fillText(v<.25?'Cuidado!':'Plateia',X0+86,yT+2);caixa(X0,yT+13,86,11,5.5,'#07143c',p?'#ff4f5d':'#ffffffaa',1.5);if(v>.02)caixa(X0+2,yT+15,Math.max(7,82*v),7,3.5,c,null)}
    {/* botão do poder estrela: enche em volta e brilha quando dá para usar */const[x,y,r]=this.botaoE(),on=J.en>=.5&&!J.po||J.po,P=[];if(on)disc(g,x,y,r+6+Math.sin(G.t*7)*3,'#7fe3ff44');disc(g,x,y+3,r,'#07143c');disc(g,x,y,r,on?'#1f6fd0':'#2a3152','#07143c',2);g.strokeStyle=on?'#bff1ff':'#3aa0ff';g.lineWidth=6;g.lineCap='butt';g.beginPath();g.arc(x,y,r-4,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,J.en));g.stroke();g.lineCap='round';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?6.5:14.5;P.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poli(g,P,on?'#ffe27a':'#6a7398',on?'#8a5a10':'#07143c',1.6);g.textAlign='center';g.font='800 12px Nunito,sans-serif';g.fillStyle='#fff';if(on)g.fillText(J.po?'Em dobro!':fino?'Espaço':'Toque!',x+2,y+r+13)}
    const wb=PW-24;caixa(M_()-wb/2,H-12,wb,6,3,'#07143c',null);caixa(M_()-wb/2,H-12,Math.max(6,wb*clamp(J.tm/this.mu.dur,0,1)),6,3,'#ffe27a',null);
    g.textAlign='center';g.fillStyle='#fff';const meio=(t,z=64)=>{g.font='400 '+z+'px "Lilita One",sans-serif';g.lineWidth=8;g.strokeStyle='#07143c';g.strokeText(t,M_(),H*.56);g.fillText(t,M_(),H*.56)};
    if(J.carga)meio('Carregando…',30);else if(J.erro)meio('Toque para voltar',28);else if(J.esp>0)meio(Math.ceil(J.esp*2));else if(J.pronto&&J.tm<0&&J.tm>-2.1)meio(Math.ceil(-J.tm/.7))},
  demo(){this.mu=null;Object.assign(J,{pal:3,psol:0,po:0,en:0,L:3,A:2,tm:0,ini:0,bum:1,ib:1,passoD:.3,seq:0,luz:[.12,0,0],no:[{t:.1,l:0,d:0},{t:.35,l:1,d:.7},{t:.8,l:2,d:0},{t:1.3,l:0,d:0}]})}}
};
Object.assign(JOGOS,novos);

/* ---------- Dança: escolha da dificuldade e da música ---------- */
const PALCOS=[['Garagem',0],['Barzinho',6],['Festival',16],['Estádio',32]];
/* camarim: figurinos e instrumentos, liberados pelas estrelas somadas em todas as músicas */
const FIGURINOS=[['','Do dia a dia',0],['estrela','Óculos estrela',4],['bandana','Bandana',10],['moicano','Moicano',20],['metal','Metaleiro',30],['astral','Coroa astral',45]],INSTRUS=[['','Instrumento clássico',0],['ouro','Instrumento de ouro',8],['neon','Instrumento neon',18],['chamas','Instrumento em chamas',28],['galaxia','Instrumento galáxia',40]];
const vale=(L,id)=>{const c=L.find(c=>c[0]==id);return c&&c[2]<=totalE()?id:''};
function figurino(){return vale(FIGURINOS,S.dan.fi)}
function acabamento(){return vale(INSTRUS,S.dan.ins)}
Object.assign(globalThis,{figurino,acabamento,totalE});
function camarim(){const te=totalE(),y=$('pC').scrollTop,era=$('pT')?.textContent=='Camarim',sec=(L,k)=>{const gr=el('div','grade');for(const[id,n,q]of L){const tem=te>=q,uso=(k=='fi'?figurino():acabamento())==id,b=el('button','ac'),c=el('canvas');c.width=210;c.height=180;Show.provar(c,k=='fi'?id:figurino(),k=='fi'?acabamento():id);if(!tem)c.style.opacity=.45;b.append(c,el('strong','',n.replace('Instrumento ','').replace(/^./,m=>m.toUpperCase())),el('small','',uso?'Usando':tem?'Usar':'Com '+q+' estrelas'));b.setAttribute('aria-pressed',uso);b.onclick=()=>{if(!tem){Som.fx('nega');aviso(n,'Libera com '+q+' estrelas');return}S.dan[k]=id;save();Som.fx('toque');camarim()};gr.append(b)}return gr};
  const v=el('button','alt','Voltar às músicas');v.onclick=()=>{Som.fx('toque');menuDanca();$('pC').scrollTop=0};painel('Camarim',v,el('p','leg','Você tem '+te+' estrelas. Elas somam de todas as músicas e dificuldades.'),el('strong','','Figurino'),sec(FIGURINOS,'fi'),el('strong','','Instrumento'),sec(INSTRUS,'ins'));$('pC').scrollTop=era?y:0;$('pX').textContent='Fechar'}
function totalE(){return Object.values(S.dan.r||{}).reduce((s,r)=>s+(r?.e||0),0)}
function palcoMax(){const t=totalE();return PALCOS.filter(p=>t>=p[1]).length-1}
function palcoAtual(){const m=palcoMax();return S.dan.pal==null?m:Math.min(m,S.dan.pal)}
const estrelas=n=>{const s=el('span','estr');s.innerHTML='★'.repeat(n)+'<i>'+'★'.repeat(5-n)+'</i>';s.setAttribute('aria-label',n+' de 5 estrelas');return s};
function menuDanca(){
  volta();Som.faixa.para();G.casa='hub';G.antes=null;G.modo='hub';Som.liga(S.mus,S.som);Som.abafa(0);
  const d=el('div','abas'),l=el('div','musicas'),y=$('pC').scrollTop,era=!$('painel').hidden;DIFS.forEach((t,i)=>{const b=el('button','',t);b.setAttribute('aria-pressed',i==S.dan.dif);b.onclick=()=>{S.dan.dif=i;save();Som.fx('toque');menuDanca()};d.append(b)});
  for(const m of MUSICAS){const r=S.dan.r[m.id+S.dan.dif],b=el('button','musica'),q=el('canvas'),t=el('span');q.width=q.height=140;retrato(q,m.c,Object.keys(CHARS[m.c].cores)[0],.8);t.append(el('strong','',m.n),el('small','',fl(m.dur/60)+':'+String(fl(m.dur%60)).padStart(2,'0')+' · '+m.nt[S.dan.dif].length+' notas'),estrelas(r?.e||0));if(r)t.append(el('small','','Recorde: '+r.p));b.append(q,t);b.setAttribute('aria-pressed',m.id==S.dan.mu);b.onclick=()=>{S.dan.mu=m.id;save();Som.toca();iniciaJ('ritmo')};l.append(b)}
  const pa=el('div','abas'),te=totalE(),pm=palcoMax(),px=PALCOS[pm+1];PALCOS.forEach(([n,q],i)=>{const b=el('button','',i<=pm?n:'★ '+q);b.setAttribute('aria-pressed',i==palcoAtual());b.setAttribute('aria-label',i<=pm?'Palco '+n:'Palco '+n+', libera com '+q+' estrelas');if(i>pm)b.style.opacity=.55;b.onclick=()=>{if(i>pm){Som.fx('nega');aviso(n,'Libera com '+q+' estrelas');return}S.dan.pal=i;save();Som.fx('toque');menuDanca()};pa.append(b)});
  const cb=el('button','alt','Camarim: figurinos e instrumentos');cb.onclick=()=>{Som.fx('toque');camarim()};
  const a=el('div','ajuste'),v=el('b','',S.dan.at+' ms'),mud=n=>()=>{S.dan.at=clamp(S.dan.at+n,-300,300);v.textContent=S.dan.at+' ms';save();Som.fx('toque')},me=el('button','alt','−'),ma=el('button','alt','+');me.onclick=mud(-20);ma.onclick=mud(20);me.setAttribute('aria-label','Notas mais cedo');ma.setAttribute('aria-label','Notas mais tarde');a.append(el('span','','Atraso do som'),me,v,ma);
  painel('Escolha a música',d,el('p','leg','Toque na música para começar. São '+RAIAS(S.dan.dif)+' cores'+(S.dan.dif>2?', muitas notas e quase nenhum respiro.':'.')+(fino?' Teclas '+[...'ASJKL'.slice(0,RAIAS(S.dan.dif))].join(' ')+'. Espaço solta o poder estrela.':' Acerte as notas com estrela para carregar o poder.')),el('p','leg',px?'Palco: você tem '+te+' estrelas. Com '+px[1]+', libera o '+px[0]+'.':'Palco: todos liberados!'),pa,cb,l,a,el('p','leg','Com fone sem fio, aumente o atraso se as notas chegarem antes da música.'));$('pC').scrollTop=era?y:0;$('pX').textContent='Voltar';
}
$('jV').onclick=menuDanca;


/* ---------- controles: toque, deslize, arraste, mouse e teclado ---------- */
const jogoAtual=()=>novos[G.modo],pos=e=>[e.clientX/K-W/2,e.clientY/K];let p=null;
cv.addEventListener('pointerdown',e=>{const m=jogoAtual();if(!m||J.morto)return;const[x,y]=pos(e);if(m.dedo)return m.dedo(e.pointerId,x,y);if(!p)p={id:e.pointerId,x,y,sx:x,sy:y};const era=J.ini;comecaJ();if(era||!['torre','zigue'].includes(G.modo))m.desce?.(x,y)});
cv.addEventListener('pointermove',e=>{const m=jogoAtual();if(!m||J.morto)return;const[x,y]=pos(e);if(p&&e.pointerId==p.id){
    if(m.dir){const dx=x-p.sx,dy=y-p.sy;if(Math.hypot(dx,dy)>(G.modo=='cobra'?13:24)){p.sx=x;p.sy=y;const h=Math.abs(dx)>Math.abs(dy);if(!p.ja||p.ja!=(h?'h'+Math.sign(dx):'v'+Math.sign(dy))){p.ja=h?'h'+Math.sign(dx):'v'+Math.sign(dy);h?m.dir(Math.sign(dx),0):m.dir(0,Math.sign(dy))}}}
    else m.move?.(x,y,x-p.x,y-p.y);p.x=x;p.y=y}
  else if(e.pointerType=='mouse'&&J.ini)m.mouse?.(x,y)});
const sobe=c=>e=>{if(!p||e.pointerId!=p.id)return;p=null;const m=jogoAtual();m&&(c?(m.cancela||m.solta):m.solta)?.call(m)};
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(G.modo=='ritmo')novos.ritmo.larga(e.pointerId)});
cv.addEventListener('pointerup',sobe(0));cv.addEventListener('pointercancel',sobe(1));
addEventListener('keydown',e=>{const m=jogoAtual();if(!m)return;const k=e.key.length==1?e.key.toLowerCase():e.key;if(m.dedo){if(k==' '||k=='Enter'){if(!J.pronto)return;e.preventDefault();m.estrela();return}const l=m.tecla1(k);if(l>=0){e.preventDefault();if(!e.repeat)m.aperta('k'+k,l)}return}const s={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[k];if(!s&&k!=' ')return;e.preventDefault();tec.add(k);if(e.repeat||J.morto)return;const era=J.ini;if(G.modo!='blocos')comecaJ();
  if(s&&m.dir)m.dir(...s);else if(m.tecla){if(era)m.tecla(k)}else if(k==' '&&G.modo=='torre'&&era)m.desce()});
addEventListener('keyup',e=>{if(G.modo=='ritmo')novos.ritmo.larga('k'+(e.key.length==1?e.key.toLowerCase():e.key))});addEventListener('keyup',e=>tec.delete(e.key.length==1?e.key.toLowerCase():e.key));addEventListener('blur',()=>tec.clear());

const ima3=(x,y,z)=>{g.save();g.translate(x,y);g.scale(z,z);g.lineCap='butt';for(const[w,c]of[[10,'#07143c'],[7,'#ff4f5d']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-8,-10);g.lineTo(-8,1);g.arc(0,1,8,Math.PI,0,true);g.lineTo(8,-10);g.stroke()}g.fillStyle='#fff';g.fillRect(-11.5,-11,7,5);g.fillRect(4.5,-11,7,5);g.restore()};
/* ---------- cartões: cada um mostra uma cena do próprio jogo ---------- */
const cartao=id=>{const m=novos[id],b=el('button','cj'),c=el('canvas'),s=el('span'),i=el('i','ir');/* nítido também em tela grande; o do show e o do carro são panorâmicos, porque o cartão deles é largo */const L=['ritmo','carro','defesa'].includes(id)?981:400,z=1.6;c.width=L*z;c.height=300*z;b.id='l_'+id;s.append(el('strong','',m.n),el('em','',m.r),el('small'));i.innerHTML=$('lTrav').querySelector('.ir').innerHTML;b.append(c,s,i);b.onclick=()=>id=='ritmo'?menuDanca():iniciaJ(id);$('cena').append(b);
  const o=[g,W,H,PW,K,G.t,G.cam,S.ch,S.cor],j={...J};g=c.getContext('2d');g.scale(z,z);W=L;PW=400;H=300;K=1;G.t=1.2;G.cam=0;[S.ch,S.cor]=m.ch;if(!CHARS[S.ch].cores[S.cor])S.cor=Object.keys(CHARS[S.ch].cores)[0];
  try{J.demo=1;J.morto=J.ini=J.pts=0;m.ini();m.demo();m.pinta()}finally{[g,W,H,PW,K,G.t,G.cam,S.ch,S.cor]=o;for(const k in J)delete J[k];Object.assign(J,j);G.fx=[]}};
for(const id in novos)cartao(id);
/* peças que os jogos dos outros arquivos também usam */
globalThis.KIT={M_,topo,fl,sorteia,CORES,eu,premio,pintaPr,pegaPr,ceuJ,lados,caixa,fig,umBicho,vidas,eixo,arrasta,peixe,coracao,enfeita,
  regista(o){Object.assign(novos,o);Object.assign(JOGOS,o);for(const id in o)cartao(id)}};
})();

