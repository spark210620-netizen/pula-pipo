/* Jogos novos, parte 1: resgate, trio, quebra, pote e par. Mesmo formato dos outros (ver jogos2.js) */
(()=>{
const{M_,topo,fl,sorteia,CORES,eu,premio,pintaPr,pegaPr,ceuJ,lados,caixa,fig,umBicho,vidas,eixo,arrasta}=KIT,E0='#07143c';
const passa=(v,a,p)=>v<a?Math.min(a,v+p):Math.max(a,v-p);
const tx=(t,x,y,z,c='#fff',b=5,al='center')=>{g.font='400 '+z+'px "Lilita One",sans-serif';g.textAlign=al;g.textBaseline='middle';if(b){g.lineJoin='round';g.lineWidth=b;g.strokeStyle=E0;g.strokeText(t,x,y)}g.fillStyle=c;g.fillText(t,x,y)};
/* esfera com volume, pronta em imagem */
const esf=(x,y,r,c)=>{const s=sprite('esf'+c,128,128,k=>{const q=k.createRadialGradient(44,36,3,64,64,62);q.addColorStop(0,cla(c,.85));q.addColorStop(.22,cla(c,.35));q.addColorStop(.6,c);q.addColorStop(1,esc(c,.5));disc(k,64,64,60,q,esc(c,.6),3);k.globalAlpha=.55;oval(k,45,34,15,8,'#fff',null,-.55);k.globalAlpha=.22;k.strokeStyle='#fff';k.lineWidth=4;k.beginPath();k.arc(64,64,51,.5,1.7);k.stroke()},1),q=r*64/60;g.drawImage(s,x-q,y-q,q*2,q*2)};
/* bloco com relevo: luz em cima e à esquerda, sombra embaixo */
const bloco=(x,y,w,h,c,r=6)=>{caixa(x,y,w,h,r,esc(c,.38),esc(c,.62),1.5);caixa(x+1,y+1,w-2,h-5,r-1,grad(y,y+h,cla(c,.38),c),null);g.globalAlpha=.55;caixa(x+5,y+3.5,w-10,Math.min(4,h*.16),2,'#fff',null);g.globalAlpha=1};
globalThis.KIT2={tx,esf,bloco,passa};
const q3=1.7320508;

const META=1500;/* teto da meta de pontos no Trio Brilhante */
const PEDRA=9;/* bolha virada em pedra no Estoura-Bolha */
KIT.regista({
/* ---------- bolhas ---------- */
resgate:{n:'Estoura-Bolha',r:'Solte os amigos presos',u:'amigo salvo',us:'amigos salvos',d:'O baiacu prendeu a turma nas bolhas! Junte 3 da mesma cor para soltar os amigos.',df:'O baiacu prendeu a turma! Mire com o mouse, clique e junte 3 da mesma cor.',clima:'mar',ch:['pipo','roxo'],
  VAGA:[66,102,138,-106,-142],
  ini(){Object.assign(J,{r:PW/19,y0:topo()+(J.demo?-8:62),par:0,a:-Math.PI/2,b:null,cai:[],desl:0,seq:0,mira:0,fase:0,li:[],joga:0,pega:1,ri:0,festa:0,vil:null});this.monta()},
  monta(){const n=J.demo?4:Math.min(10,7+fl(J.fase/2),this.cabe()-5);J.fase++;J.gr=[];J.am=[];J.par=0;J.fo=0;J.inc=0;J.so=0;J.pd=0;J.desl=J.demo?0:-n*J.r*q3;for(let i=0;i<n;i++)J.gr.push(this.fila());
    /* cada amigo fica preso lá em cima, um por pedaço da largura */const o=Object.keys(CHARS).filter(c=>c!=S.ch).sort(()=>R()-.5),q=Math.min(5,2+fl((J.fase+1)/2));for(let k=0;k<q;k++)J.am.push({ch:o[k],cor:sorteia(Object.keys(CHARS[o[k]].cores)),i:fl(R()*Math.max(2,n-3)),c:clamp(fl((k+.5+(R()-.5)*.6)*9/q),0,8)});
    J.tot=q;J.li=[];J.vil={x:0,y:J.y0-26,f:0};J.cor=this.nova();J.prox=this.nova();J.pega=1},
  nc(){return Math.min(6,4+fl(J.fase/3))},
  /* o baiacu incha até empurrar: cada fase enche mais rápido, e errar o grupo enche mais um pouco */
  folego(){return Math.max(2.8,7-J.fase*.7)*clamp(15/this.cabe(),1,1.5)},/* quantas fileiras cabem até a linha */cabe(){return fl((this.yL()-J.y0)/(J.r*q3))},cor(c){return c==PEDRA?'#8a90a8':CORES[c]},
  fila(){const o=[];for(let c=0;c<9;c++)o.push(c&&R()<.45?o[c-1]:fl(R()*this.nc()));return o},
  nova(){const s=[...new Set(J.gr.flat().filter(v=>v>=0&&v!=PEDRA))];return s.length?sorteia(s):0},
  pos(i,c){return[(-8.5+2*c+((i+J.par)&1))*J.r,J.y0+J.r+i*J.r*q3+J.desl]},
  yS(){return J.demo?H-64:H-122},yL(){return this.yS()-52},
  viz(i,c){const o=(i+J.par)&1;return[[i,c-1],[i,c+1],[i-1,c-1+o],[i-1,c+o],[i+1,c-1+o],[i+1,c+o]].filter(([a,b])=>J.gr[a]?.[b]>=0)},
  alvo(x,y){J.a=clamp(Math.atan2(Math.min(y,this.yS()-14)-this.yS(),x),-Math.PI+.16,-.16)},
  desce(x,y){J.mira=1;this.alvo(x,y)},move(x,y){this.alvo(x,y)},mouse(x,y){this.alvo(x,y)},cancela(){J.mira=0},
  solta(){if(J.mira)this.atira();J.mira=0},tecla(k){if(k==' ')this.atira()},
  atira(){if(J.b||J.morto||J.festa||J.desl<-J.r*4)return;J.b={x:0,y:this.yS(),vx:Math.cos(J.a)*780,vy:Math.sin(J.a)*780,c:J.cor};J.cor=J.prox;J.prox=this.nova();J.joga=1;J.pega=0;Som.fx('pulo',S.ch);Som.fx('bolha');vibra(8)},
  gruda(){const b=J.b;let m=null,d=1e9;if(!J.gr.length||J.gr[J.gr.length-1].some(v=>v>=0))J.gr.push(Array(9).fill(-1));J.gr.forEach((f,i)=>f.forEach((v,c)=>{if(v>=0)return;if(i&&!this.viz(i,c).length)return;const[x,y]=this.pos(i,c),D=Math.hypot(x-b.x,y-b.y);if(D<d){d=D;m=[i,c]}}));J.b=null;if(!m)return;
    J.gr[m[0]][m[1]]=b.c;const g0=this.grupo(m,b.c);if(g0.length>2){J.seq++;J.fo=Math.max(0,J.fo-.05*Math.min(3,J.seq-1));/* pedra encostada no grupo quebra junto */const pe=new Set();for(const n of g0)for(const[i,c]of this.viz(...n))if(J.gr[i][c]==PEDRA)pe.add(i+','+c);for(const[i,c]of g0)this.solta1(i,c,0);for(const k of pe)this.solta1(...k.split(',').map(Number),0);if(pe.size)Som.fx('quebra');this.soltas();if(J.seq>1)voa(b.x,b.y,J.seq+' seguidas!','#ffe27a');Som.fx('mosca',Math.min(10,J.seq+2));vibra(12)}else{J.seq=0;J.fo+=.14;Som.fx('toque')}
    if(!J.am.length){J.festa=.001;J.vil.f=.001;aviso('Turma salva!','Fase '+(J.fase+1)+' vem aí');Som.fx('vence');vibra([20,30,40]);pegaPr(0,H*.4,premio());return}
    this.checa()},
  checa(){while(J.gr.length&&J.gr[J.gr.length-1].every(v=>v<0))J.gr.pop();if(J.gr.some((f,i)=>f.some(v=>v>=0)&&J.y0+J.r*2+i*J.r*q3>this.yL()))morreJ('cai')},
  desceFila(){J.par^=1;J.gr.unshift(this.fila());for(const a of J.am)a.i++;J.desl-=J.r*q3;J.so=.001;Som.fx('vento');vibra(15);
    /* da segunda fase em diante ele também transforma uma bolha em pedra */if(J.fase>1){const l=[];J.gr.forEach((f,i)=>i&&f.forEach((v,c)=>v>=0&&v!=PEDRA&&!J.am.some(a=>a.i==i&&a.c==c)&&i>=J.gr.length-5&&l.push([i,c])));for(let n=0;n<(J.fase>4?2:1)&&l.length;n++){const[i,c]=l.splice(fl(R()*l.length),1)[0];J.gr[i][c]=PEDRA;const[x,y]=this.pos(i,c);puff(x,y,10,'#c9cde0',150)}if(!J.pd){J.pd=1;voa(0,H*.5,'Pedra! Estoure do lado','#fff')}}this.checa()},
  grupo(m,cor){const v=new Set([m+'']),f=[m];for(let i=0;i<f.length;i++)for(const n of this.viz(...f[i]))if((cor==null||J.gr[n[0]][n[1]]==cor)&&!v.has(n+'')){v.add(n+'');f.push(n)}return f},
  solta1(i,c,cai){const[x,y]=this.pos(i,c),k=J.gr[i][c],a=J.am.find(a=>a.i==i&&a.c==c);J.gr[i][c]=-1;if(a){J.am.splice(J.am.indexOf(a),1);J.fo=Math.max(0,J.fo-.15);J.li.push({...a,x,y,x0:x,y0:y,t:0,n:J.li.length});pontoJ(J.pts+1);puff(x,y,16,'#ffe27a',200);voa(x,y-16,CHARS[a.ch].nome+' livre!','#ffe27a');Som.fx('libera');if(J.pts%5==0)perJ(x,y)}if(cai&&!a)J.cai.push({x,y,vx:(R()-.5)*120,vy:-60*R(),c:k});else puff(x,y,7,this.cor(k),130)},
  soltas(){const v=new Set();(J.gr[0]||[]).forEach((k,c)=>{if(k>=0&&!v.has('0,'+c))for(const n of this.grupo([0,c]))v.add(n+'')});J.gr.forEach((f,i)=>f.forEach((k,c)=>{if(k>=0&&!v.has(i+','+c))this.solta1(i,c,1)}))},
  passo(d){J.desl=passa(J.desl,0,(J.desl<-J.r*3?460:J.so?105:150)*d);/* inc = quanto ele está inchado; so = tempo do sopro */if(J.so){J.so+=d;if(J.so>1){J.so=0;J.ri=1}}{const k=J.so||J.festa?0:clamp((J.fo-.55)/.4,0,1);J.inc+=(k*k*(3-2*k)-J.inc)*(1-Math.exp(-(J.so?5:11)*d))}J.joga=Math.max(0,J.joga-d*3.4);J.ri=Math.max(0,J.ri-d*.9);J.pega=Math.min(1,J.pega+(J.b&&J.joga>.5?0:d*4.5));const[ex]=eixo();if(ex)J.a=clamp(J.a+ex*1.6*d,-Math.PI+.16,-.16);for(const c of J.cai){c.vy+=1100*d;c.x+=c.vx*d;c.y+=c.vy*d}J.cai=J.cai.filter(c=>c.y<H+30);for(const a of J.li)a.t+=d;
    if(J.vil)J.vil.f&&(J.vil.f+=d);if(J.festa){/* as bolhas que sobraram estouram, a turma comemora e o baiacu sai voando */J.festa+=d;const l=[];J.gr.forEach((f,i)=>f.forEach((v,c)=>v>=0&&l.push([i,c])));if(l.length&&R()<d*40){const[i,c]=sorteia(l);this.solta1(i,c,0);Som.fx('bolha')}if(J.festa>3)J.festa=0,this.monta();return}if(J.morto)return;if(J.ini&&J.desl>-J.r){J.fo+=d/this.folego();if(J.fo>=1&&!J.b&&J.inc>.85){J.fo=0;this.desceFila();if(J.morto)return}}
    const b=J.b;if(b){b.x+=b.vx*d;b.y+=b.vy*d;const l=PW/2-J.r;if(Math.abs(b.x)>l){b.x=Math.sign(b.x)*l;b.vx=-b.vx;Som.fx('toque')}if(b.y<J.y0+J.r+J.desl)return this.gruda();
      for(let i=0;i<J.gr.length;i++)for(let c=0;c<9;c++){if(J.gr[i][c]<0)continue;const[x,y]=this.pos(i,c);if(Math.hypot(x-b.x,y-b.y)<J.r*1.72)return this.gruda()}}},
  pedra(x,y){const r=J.r;poli(g,[[-.55,-.8],[.3,-.95],[.9,-.35],[.85,.5],[.2,.95],[-.65,.8],[-.97,.05]].map(([a,b])=>[x+a*r,y+b*r]),'#8a90a8','#3a3f58',2);poli(g,[[-.5,-.68],[.25,-.8],[.45,-.3],[-.3,-.1],[-.75,0]].map(([a,b])=>[x+a*r,y+b*r]),'#b4bad0');g.strokeStyle='#4a5070';g.lineWidth=1.4;g.beginPath();g.moveTo(x+r*.1,y-r*.1);g.lineTo(x+r*.3,y+r*.25);g.lineTo(x+r*.1,y+r*.6);g.stroke()},
  preso(x,y,c,a){const r=J.r*.97,tr=J.demo?0:Math.sin(G.t*9+a.c*2)*1.1;esf(x,y,r,CORES[c]);disc(g,x,y,r*.8,'#f4fbffee');g.save();g.beginPath();g.arc(x,y,r*.84,0,TAU);g.clip();fig(a.ch,a.cor,x-M_()+tr,y+r*.12,Math.round(r*26/62)/20);g.restore();oval(g,x-r*.36,y-r*.48,r*.26,r*.13,'#ffffffdd',null,-.6);disc(g,x,y,r*.82,null,esc(CORES[c],.35),1.2)},
  amigo(a){const E=M_(),X=this.VAGA[a.n%5]*Math.min(1,PW/330),Y=H-36,k=clamp(a.t/1.5,0,1);if(k<1){/* desce de balão até o chão */const x=mix(a.x0,X,k*k*(3-2*k))+Math.sin(a.t*5)*7*(1-k),y=mix(a.y0,Y,k);g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.beginPath();g.moveTo(E+x,y-16);g.lineTo(E+x,y-34);g.stroke();esf(E+x,y-46,13,'#ff5f8f');boneco(g,a.ch,a.cor,E+x,y,.36,G.t,{ac:null,p:-.8,lx:0,ly:-.3,noite:0})}
    else{const f=J.festa?1:clamp(2.6-a.t,0,1)*.9+.12,y=Y-Math.abs(Math.sin(G.t*(J.festa?9:6)+a.n))*13*f;oval(g,E+X,Y+17,15,3.5,'#0003');boneco(g,a.ch,a.cor,E+X,y,.36,G.t,{ac:null,p:f>.5?-.8:0,wave:1,lx:-Math.sign(X)*.5,ly:-.5,noite:0})}},
  vilao(){const v=J.vil,E=M_();if(!v)return;const q=J.inc||0,so=J.so||0,sp=so?clamp(so/.1,0,1)*clamp((1-so)/.3,0,1):0;let x=Math.sin(G.t*.8)*PW*.12*(1-Math.max(q,sp)),y=J.y0-30+Math.sin(G.t*2.2)*3-q*15-sp*3,fo=Math.min(1,J.fo||0),z=.5+q*.58+Math.sin(Math.min(1,J.ri)*Math.PI)*.1,a=1.57+Math.sin(G.t*.8+1.5)*.5*(1-Math.max(q,sp)),ro=0;if(v.f){x+=v.f*130;y-=v.f*150-v.f*v.f*20;ro=v.f*9;z*=Math.max(.1,1-v.f*.3)}if(y<-60)return;if(!v.f&&!calm)x+=Math.sin(G.t*50)*(q*2.6+sp*1.6);if(!v.f&&!J.morto){const w=PW*.3,X=E-PW/2+10;caixa(X,J.y0-20,w,10,5,'#07143ccc','#ffffffaa',1.5);if(fo>.03)caixa(X+2,J.y0-18,(w-4)*fo,6,3,fo>.75?(Math.sin(G.t*16)>0?'#fff':'#ff4f5d'):fo>.45?'#ffc62e':'#7fd8ff',null);tx('Fôlego',X+w/2,J.y0-29,12,'#fff',4)}g.save();g.translate(E+x,y);g.rotate(ro);/* puxa o ar empinando, depois mergulha a cara e assopra */g.scale(1+q*.06-sp*.05,1-q*.03+sp*.09);MAR3.pinta(3,0,0,z,a,v.f?0:sp*.75-clamp((q-.7)/.3,0,1)*.28,!v.f&&(q>.25||sp>0)?2:1);g.restore();
    if(J.ri>.3){g.globalAlpha=Math.min(1,J.ri*2-.6);tx('Há há!',E+x+54,y-8,17,'#fff',5);g.globalAlpha=1}},
  sopro(){const t=J.so;if(!t||J.festa)return;const E=M_(),y0=J.y0+4,al=clamp(t/.08,0,1)*clamp((1-t)/.35,0,1),h=(this.yL()-J.y0)*.8;g.save();g.lineCap='round';g.globalAlpha=al*.2;g.fillStyle=grad(y0,y0+h,'#ffffff','#ffffff00');const al2=clamp(t/.3,0,1)*h;g.beginPath();g.moveTo(E-9,y0);g.quadraticCurveTo(E-PW*.12,y0+al2*.5,E-PW*.42,y0+al2);g.lineTo(E+PW*.42,y0+al2);g.quadraticCurveTo(E+PW*.12,y0+al2*.5,E+9,y0);g.fill();
    for(let i=0;i<9;i++){const u=(i-4)/4,k=t*2.7-(i*4%9)*.04+.1;if(k<=0||k>1.25)continue;const P=s=>[E+u*(8+PW*.42*Math.pow(s,1.35))+Math.sin(s*9+i*2)*5*s,y0+h*s];g.globalAlpha=al*.85*clamp((1.25-k)*3,0,1);for(const[c,w]of[['#2a6fb055',6],['#ffffff',3]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let j=0;j<=10;j++){const[x,y]=P(Math.max(0,k-.3+j*.03));j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
      if(i%2){const[x,y]=P(k);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x+7*Math.sign(u||1),y,7,u>0?Math.PI:0,u>0?Math.PI*2.5:-Math.PI*1.5,u<=0);g.stroke()}}g.restore()},
  pinta(){ceuJ('#1f7fd0','#0b3a86');for(let i=0;i<14;i++)disc(g,mod(i*97,W),mod(i*131-G.t*(14+i%4*6),H+30)-15,3+i%4*2,'#ffffff14','#ffffff30',1);const E=M_(),yS=this.yS(),yL=this.yL();
    /* fundo do mar, onde a turma se reúne */const yc=J.demo?H-18:H-30;g.fillStyle='#d9b06a';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,yc+Math.sin(x*.03)*4);g.lineTo(W+20,H);g.fill();g.fillStyle='#f0cf8c';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,yc+6+Math.sin(x*.03)*4);g.lineTo(W+20,H);g.fill();
    g.fillStyle='#07143c44';g.fillRect(E-PW/2,J.y0-4,PW,yL-J.y0+4);if(!J.demo){g.setLineDash([10,8]);g.strokeStyle='#ff8fa0cc';g.lineWidth=2.5;g.beginPath();g.moveTo(E-PW/2,yL);g.lineTo(E+PW/2,yL);g.stroke();g.setLineDash([]);this.vilao()}
    /* mira com ricochete */if(!J.b&&!J.morto&&!J.festa&&J.desl>-J.r*4){let x=0,y=yS,vx=Math.cos(J.a),vy=Math.sin(J.a);for(let s=0;s<(J.demo?110:420);s+=3){x+=vx*3;y+=vy*3;if(Math.abs(x)>PW/2-J.r)vx=-vx;if(y<J.y0||J.gr.some((f,i)=>f.some((v,c)=>{if(v<0)return 0;const[a,b]=this.pos(i,c);return Math.hypot(a-x,b-y)<J.r*1.7})))break;if(s>30&&s%18<3)disc(g,E+x,y,2.8*(1-s/600),'#ffffffcc')}}
    g.save();if(!J.demo){g.beginPath();g.rect(0,J.y0-4,W,H);g.clip()}J.gr.forEach((f,i)=>f.forEach((v,c)=>{if(v<0)return;let[x,y]=this.pos(i,c);const a=J.am.find(a=>a.i==i&&a.c==c);if(J.so&&!calm){const k=J.so-i*.03;if(k>0){const e=Math.exp(-k*6);x+=Math.sin(k*34+c)*2.6*e;y+=Math.sin(k*26)*3.2*e}}if(a)this.preso(E+x,y,v,a);else if(v==PEDRA)this.pedra(E+x,y);else esf(E+x,y,J.r*.97,CORES[v])}));g.restore();for(const c of J.cai)c.c==PEDRA?this.pedra(E+c.x,c.y):esf(E+c.x,c.y,J.r*.97,CORES[c.c]);if(!J.demo)this.sopro();
    for(const a of J.li)this.amigo(a);
    /* o personagem segura a bolinha no alto, arremessa e pega a próxima no balde */const q=J.joga,im=q>.6?(1-q)/.4:q/.6,px=Math.cos(J.a),bx=-62*Math.min(1,PW/330),by=yS+(J.demo?34:58);oval(g,E,yS+(J.demo?52:78),46,8,'#0003');
    eu(px*5*im,yS+(J.demo?31:55)-im*13,J.demo?.66:.72,{ly:-.8,lx:px,p:J.festa?-.8:q>0?mix(-.3,.9,im):-.9,rot:px*(.1+im*.28),sy:1+im*.12,sx:1-im*.07,tonto:J.morto});
    poli(g,[[E+bx-17,by+2],[E+bx+17,by+2],[E+bx+12,by+24],[E+bx-12,by+24]],'#c98a4a','#4a2c12',2);const k=J.pega,mx=-px*0;if(!J.festa){if(k<1&&!J.demo){const s=k*k*(3-2*k);esf(E+mix(bx,0,s),mix(by-6,yS,s)-Math.sin(s*Math.PI)*26,J.r*.97,CORES[J.cor])}else if(!J.b||k>=1)esf(E,yS,J.r*.97,CORES[J.cor]);esf(E+bx,by-7,J.r*.8,CORES[J.prox])}caixa(E+bx-19,by-1,38,7,3,'#e0a860','#4a2c12',1.6);if(J.b)esf(E+J.b.x,J.b.y,J.r*.97,CORES[J.b.c]);lados()},
  demo(){J.a=-1.0;J.gr=[[0,0,1,1,2,2,3,3,0],[2,1,1,3,3,0,0,2,2],[2,2,0,0,1,1,3,1,1]];J.am=[{ch:'caco',cor:'vermelho',i:1,c:2},{ch:'zeca',cor:'verde',i:2,c:5},{ch:'lili',cor:'rosa',i:1,c:6}];J.cor=1;J.prox=2;J.li=[]}},

/* ---------- três iguais ---------- */
trio:{n:'Trio Brilhante',r:'Junte três amigos iguais',u:'ponto',us:'pontos',d:'Deslize um rosto para trocar. Junte 3 iguais; com 4 ou 5 sai peça especial!',df:'Arraste um rosto para trocar. Junte 3 iguais; com 4 ou 5 sai peça especial!',clima:'noite',ch:['lili','rosa'],
  ini(){const s=J.demo?34:Math.min((PW-22)/7,(H-topo()-190)/8);Object.assign(J,{s,y0:topo()+(J.demo?4:62),mov:20,st:null,tr:null,sel:null,comb:0,meta:700,max:700,ant:0,toque:null,ult:0,fal:0,ef:[]});do{J.gr=Array.from({length:56},()=>this.peca());for(let i=0;i<56;i++)while(this.faz3(i))J.gr[i]=this.peca()}while(!this.dica())},
  peca:()=>({c:fl(R()*6),ox:0,oy:0}),
  faz3(i){const c=J.gr[i].c,x=i%7,y=fl(i/7);return x>1&&J.gr[i-1].c==c&&J.gr[i-2].c==c||y>1&&J.gr[i-7].c==c&&J.gr[i-14].c==c},
  iguais(){const r=new Set(),sq=[];let mais=0;const ve=(i,p,n)=>{let k=1;for(let j=1;j<=n;j++){if(j<n&&J.gr[i+j*p].c==J.gr[i+(j-1)*p].c)k++;else{if(k>2){const l=[];for(let z=j-k;z<j;z++){r.add(i+z*p);l.push(i+z*p)}sq.push({l,v:p==7});mais+=k-3}k=1}}};for(let y=0;y<8;y++)ve(y*7,1,7);for(let x=0;x<7;x++)ve(x,7,8);return[r,mais,sq]},
  /* peças especiais (campo e): h = raio na linha, v = raio na coluna, b = bomba, x = arco-íris */
  par(a,b){const p=J.gr[a],q=J.gr[b];return p.e=='x'||q.e=='x'||!!(p.e&&q.e)},
  /* quem nasce: 5 em linha = arco-íris; L ou T = bomba; 4 em linha = raio */
  cria(sq){const o=[],u=new Set(),poe=(i,e)=>{const p=J.gr[i];o.push([i,e=='x'?{c:-1-R(),e,ox:0,oy:0}:{c:p.c,e,ox:0,oy:0}])},onde=l=>J.st=='troca'||J.comb==1?l.find(i=>J.tr?.includes(i))??l[l.length>>1]:l[l.length>>1];
    for(const s of sq)if(s.l.length>4){poe(onde(s.l),'x');u.add(s)}
    for(const s of sq)for(const z of sq){if(s.v||!z.v||u.has(s)||u.has(z))continue;const i=s.l.find(i=>z.l.includes(i));if(i!=null){poe(i,'b');u.add(s);u.add(z)}}
    for(const s of sq)if(s.l.length==4&&!u.has(s))poe(onde(s.l),s.v?'v':'h');return o.filter(([i],k)=>o.findIndex(z=>z[0]==i)==k)},
  lin:i=>Array.from({length:7},(_,x)=>fl(i/7)*7+x),col:i=>Array.from({length:8},(_,y)=>y*7+i%7),
  quad(i,n){const o=[];for(let y=-n;y<=n;y++)for(let x=-n;x<=n;x++){const X=i%7+x,Y=fl(i/7)+y;if(X>=0&&X<7&&Y>=0&&Y<8)o.push(Y*7+X)}return o},
  ef(k,i,o={}){J.ef.push({k,x:(i%7-3)*J.s,y:J.y0+(fl(i/7)+.5)*J.s,t:0,...o})},
  /* duas especiais trocadas entre si, ou o arco-íris com qualquer rosto */
  junta(a,b,m,ja){const p=J.gr[a],q=J.gr[b],E=p.e+''+q.e,add=l=>l.forEach(i=>m.add(i));ja.add(p);ja.add(q);m.add(a);m.add(b);
    if(p.e=='x'&&q.e=='x'){for(let i=0;i<56;i++)m.add(i);for(const p of J.gr)ja.add(p);this.ef('b',b,{n:6});voa(0,J.y0+J.s*4,'Limpou tudo!','#fff');return}
    if(p.e=='x'||q.e=='x'){const o=p.e=='x'?q:p,X=p.e=='x'?a:b;ja.delete(o);const l=[];J.gr.forEach((z,i)=>{if(z.c==o.c){if(o.e&&!z.e)z.e=o.e=='b'?'b':R()<.5?'h':'v';m.add(i);l.push(i)}});this.ef('x',X,{l});voa(0,J.y0+J.s*4,o.e?'Super arco-íris!':'Arco-íris!','#ffe27a');return}
    if(E=='bb'){add(this.quad(b,2));this.ef('b',b,{n:2.6});voa(0,J.y0+J.s*4,'Bombona!','#ffe27a')}
    else if(E.includes('b')){for(const k of[-1,0,1]){const x=b%7+k,y=fl(b/7)+k;if(y>=0&&y<8){add(this.lin(y*7));this.ef('h',y*7+b%7)}if(x>=0&&x<7){add(this.col(x));this.ef('v',fl(b/7)*7+x)}}voa(0,J.y0+J.s*4,'Raio triplo!','#ffe27a')}
    else{add(this.lin(b));add(this.col(b));this.ef('h',b);this.ef('v',b);voa(0,J.y0+J.s*4,'Raio duplo!','#ffe27a')}},
  /* uma especial atingida dispara também: reação em cadeia */
  cadeia(m,ja){const f=[...m];for(let k=0;k<f.length;k++){const i=f[k],p=J.gr[i];if(!p.e||ja.has(p))continue;ja.add(p);let l;
      if(p.e=='x'){const c=sorteia(J.gr.filter(z=>z.e!='x'))?.c;l=[];J.gr.forEach((z,i)=>z.c==c&&l.push(i));this.ef('x',i,{l})}else{l=p.e=='h'?this.lin(i):p.e=='v'?this.col(i):this.quad(i,1);this.ef(p.e,i,p.e=='b'?{n:1.6}:{})}
      for(const z of l)if(!m.has(z)){m.add(z);f.push(z)}}},
  troca1(a,b){[J.gr[a],J.gr[b]]=[J.gr[b],J.gr[a]]},
  dica(){for(let i=0;i<56;i++)for(const p of[1,7]){if(p==1&&i%7==6||p==7&&i>48)continue;if(this.par(i,i+p))return[i,i+p];this.troca1(i,i+p);const n=this.iguais()[0].size;this.troca1(i,i+p);if(n)return[i,i+p]}return null},
  cel(x,y){const c=fl((x+3.5*J.s)/J.s),r=fl((y-J.y0)/J.s);return c>=0&&c<7&&r>=0&&r<8?r*7+c:-1},
  desce(x,y){if(J.st||J.morto)return;const i=this.cel(x,y);J.ult=0;
    /* também dá para tocar em um rosto e depois na vizinha */if(J.toque!=null&&i>=0){const a=J.toque,dx=i%7-a%7,dy=fl(i/7)-fl(a/7);J.toque=null;if(Math.abs(dx)+Math.abs(dy)==1){J.sel=null;return this.troca(a,i)}}J.sel=i<0?null:{i,x,y}},
  move(x,y){if(!J.sel||J.st)return;const dx=x-J.sel.x,dy=y-J.sel.y;if(Math.hypot(dx,dy)<J.s*.42)return;const h=Math.abs(dx)>Math.abs(dy),a=J.sel.i,X=a%7+(h?Math.sign(dx):0),Y=fl(a/7)+(h?0:Math.sign(dy));J.sel=null;if(X>=0&&X<7&&Y>=0&&Y<8)this.troca(a,Y*7+X)},
  solta(){if(J.sel){J.toque=J.sel.i;J.sel=null;Som.fx('toque')}},cancela(){J.sel=null},
  troca(a,b){const dx=(b%7-a%7)*J.s,dy=(fl(b/7)-fl(a/7))*J.s;J.toque=null;this.troca1(a,b);Object.assign(J.gr[a],{ox:dx,oy:dy});Object.assign(J.gr[b],{ox:-dx,oy:-dy});J.tr=[a,b];J.st='troca';Som.fx('toque')},
  passo(d){J.ult+=d;for(const e of J.ef)e.t+=d;J.ef=J.ef.filter(e=>e.t<.5);const v=J.s*8*d;let mexe=0;for(const p of J.gr)if(p&&(p.ox||p.oy)){p.ox=passa(p.ox,0,v);p.oy=passa(p.oy,0,v*(J.st=='limpa'?1.5:1));mexe=1}if(mexe||!J.st||J.morto)return;
    if(J.fal>0){J.fal-=d;return}
    if(J.st=='volta'){J.st=null;return}if(J.st=='cai')return this.cai();const[m,,sq]=this.iguais(),ja=new Set();let par=0;
    if(J.st=='troca'){par=this.par(...J.tr);if(!m.size&&!par){const[a,b]=J.tr;J.st=null;this.troca(a,b);J.st='volta';Som.fx('nega');return}J.mov--;J.comb=0;J.st='limpa'}
    if(m.size||par){J.comb++;const no=this.cria(sq);if(par)this.junta(...J.tr,m,ja);this.cadeia(m,ja);const ex=J.ef.some(e=>e.t==0),pts=m.size*10*J.comb;let sx=0,sy=0;for(const i of m){const x=(i%7-3)*J.s,y=J.y0+(fl(i/7)+.5)*J.s;sx+=x;sy+=y;{const p=J.gr[i],[h,k]=this.ROSTO[p.e=='x'?fl(R()*6):p.c];puff(x,y,m.size>20?3:6,CHARS[h].cores[k].c,ex?190:120)}J.gr[i]=null}sx/=m.size;sy/=m.size;voa(sx,sy,'+'+pts,'#ffe27a');if(J.comb>1)voa(0,J.y0+J.s*3,'Combo x'+J.comb,'#7fe3ff');/* no lugar de uma das peças nasce a especial */for(const[i,p]of no){J.gr[i]=p;p.nas=G.t;const x=(i%7-3)*J.s,y=J.y0+(fl(i/7)+.5)*J.s;voa(x,y-J.s*.6,p.e=='x'?'Arco-íris!':p.e=='b'?'Bomba!':'Raio!','#8be36b')}if(no.length)Som.fx('item');{const n=no.filter(([,p])=>p.e=='x'||p.e=='b').length;if(n){J.mov+=n;voa(0,J.y0-10,'+'+n+(n>1?' jogadas':' jogada'),'#8be36b')}}
      if(ex){Som.fx(J.ef.some(e=>e.k=='b')?'quebra':'vento');Som.fx('zona');vibra(30);treme(m.size>18?.4:.2)}Som.fx('mosca',Math.min(10,J.comb*2+1));vibra(10);if(J.comb==3||no.some(n=>n[1].e=='x'))pegaPr(sx,sy,premio());pontoJ(J.pts+pts);J.st='cai';J.fal=ex?.3:0;if(!ex)this.cai();return}
    this.fecha()},
  cai(){J.st='limpa';{for(let x=0;x<7;x++){let f=7;for(let y=7;y>=0;y--){const p=J.gr[y*7+x];if(p){J.gr[y*7+x]=null;p.oy-=(f-y)*J.s;J.gr[f*7+x]=p;f--}}for(let y=f;y>=0;y--)J.gr[y*7+x]={...this.peca(),oy:-(f+1)*J.s-6}}
      if(J.pts>=J.meta){J.mov+=6;J.ant=J.meta;J.max=mix(J.max,META,.25);J.meta+=Math.round(J.max/50)*50;aviso('Meta batida!','+6 jogadas');Som.fx('zona');pegaPr(0,J.y0,premio())}}},
  fecha(){J.st=null;if(J.mov<=0)return morreJ('vence');let n=0;if(!this.dica()){aviso('Misturando…');do{for(let i=55;i>0;i--){const j=fl(R()*(i+1));this.troca1(i,j)}}while((this.iguais()[0].size||!this.dica())&&n++<400);for(const p of J.gr)p.oy=-J.s*2;if(this.iguais()[0].size)J.st='limpa'}},
  /* cada peça é o rosto de um personagem, com a própria cor e o próprio fundo; às vezes ele pisca */
  ROSTO:[['pipo','azul',1.62,-21,'#bfe3ff'],['caco','vermelho',1.2,-17,'#ffd3b8'],['zeca','amarelo',1.72,-16,'#fff3b8'],['lili','rosa',1.95,-22,'#ffe0f2'],['joca','verde',1.95,-24,'#c9f5cf'],['leco','termocolor',1.95,-24,'#dccfff']],
  joia(x,y,r,c,pi,e){if(e=='x')return this.arco(x,y,r);const[ch,cor,z,cy,f]=this.ROSTO[c],s=sprite('rosto'+c+(pi?'p':''),120,120,k=>{const q=CHARS[ch].cores[cor].c;k.beginPath();k.roundRect(6,8,108,108,30);k.fillStyle=esc(q,.55);k.fill();k.beginPath();k.roundRect(6,4,108,106,30);const h=k.createLinearGradient(0,4,0,110);h.addColorStop(0,cla(f,.55));h.addColorStop(1,mixc(f,q,.3));k.fillStyle=h;k.fill();k.save();k.clip();
      boneco(k,ch,cor,60,60-cy*z,z,1,{ac:null,p:0,lx:0,ly:0,noite:0,blink:pi,frente:1});k.restore();k.beginPath();k.roundRect(6,4,108,106,30);k.lineWidth=5;k.strokeStyle=esc(q,.3);k.stroke();k.globalAlpha=.6;k.beginPath();k.roundRect(24,9.5,72,5,3);k.fillStyle='#fff';k.fill()},1.4);g.drawImage(s,x-r,y-r,r*2,r*2);if(e)this.marca(x,y,r,e)},
  /* marca por cima do rosto: setas brilhando no raio, moldura de bomba com pavio aceso */
  marca(x,y,r,e){const b=.5+.5*Math.sin(G.t*6);g.save();g.translate(x,y);if(e=='b'){g.beginPath();g.roundRect(-r*.84,-r*.84,r*1.68,r*1.68,r*.6);g.lineWidth=r*.3;g.strokeStyle='#0e1230';g.stroke();g.lineWidth=r*.17;g.strokeStyle='#3b4270';g.stroke();g.lineWidth=r*.05;g.strokeStyle='#aab4f0';g.beginPath();g.arc(-r*.3,-r*.3,r*.58,Math.PI*1.08,Math.PI*1.42);g.stroke();
      g.lineCap='round';for(const[c,w]of[[E0,.22],['#e8c48a',.11]]){g.strokeStyle=c;g.lineWidth=r*w;g.beginPath();g.moveTo(r*.5,-r*.72);g.quadraticCurveTo(r*.62,-r*1.02,r*.86,-r*.86);g.stroke()}const q=r*(.24+b*.09);poli(g,Array.from({length:12},(_,i)=>{const a=i/12*TAU+G.t*3,R=i%2?q*.45:q;return[r*.88+Math.cos(a)*R,-r*.84+Math.sin(a)*R]}),'#ffd23a','#ff6a2a',1.5)}
    else{if(e=='v')g.rotate(Math.PI/2);g.beginPath();g.roundRect(-r*.9,-r*.92,r*1.8,r*1.8,r*.5);g.lineWidth=r*.26;g.strokeStyle=E0;g.stroke();g.lineWidth=r*.16;g.strokeStyle=mixc('#ffd23a','#ffffff',b*.8);g.stroke();for(const s of[-1,1]){const X=s*(r*.56+b*r*.1);poli(g,[[X+s*r*.5,0],[X-s*r*.02,-r*.5],[X-s*r*.02,r*.5]],'#fff27a',E0,Math.max(1.8,r*.11))}}g.restore()},
  /* arco-íris: bola de gomos coloridos que gira, com uma estrela no meio */
  arco(x,y,r){g.save();g.translate(x,y);disc(g,0,0,r*.95,E0);g.rotate(G.t*.9);for(let i=0;i<6;i++){const a=i/6*TAU;g.fillStyle=CORES[i];g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a+.15)*r*.6,Math.sin(a+.15)*r*.6,Math.cos(a+.5)*r*.87,Math.sin(a+.5)*r*.87);g.arc(0,0,r*.87,a+.5,a+.5+TAU/6);g.quadraticCurveTo(Math.cos(a+.15+TAU/6)*r*.6,Math.sin(a+.15+TAU/6)*r*.6,0,0);g.fill()}g.rotate(-G.t*.9);oval(g,-r*.32,-r*.5,r*.34,r*.17,'#ffffffaa',null,-.55);const q=r*(.5+.05*Math.sin(G.t*6));poli(g,Array.from({length:10},(_,i)=>{const a=i/10*TAU-Math.PI/2,R=i%2?q*.48:q;return[Math.cos(a)*R,Math.sin(a)*R]}),'#fff',E0,Math.max(1.5,r*.08));g.restore()},
  /* raios, explosões e fios do arco-íris */
  efeitos(){const E=M_(),s=J.s;for(const e of J.ef){const k=e.t/.5,al=(1-k)**1.2;g.save();g.translate(E,0);g.globalAlpha=al;g.lineCap='round';if(e.k=='h'||e.k=='v'){const q=Math.min(1,k*4);for(const[c,w]of[['#ffb52e',.72],['#fff27a',.46],['#ffffff',.2]]){g.strokeStyle=c;g.lineWidth=s*w*(1-k*.6);g.beginPath();if(e.k=='h'){g.moveTo(mix(e.x,-3.6*s,q),e.y);g.lineTo(mix(e.x,3.6*s,q),e.y)}else{g.moveTo(e.x,mix(e.y,J.y0,q));g.lineTo(e.x,mix(e.y,J.y0+8*s,q))}g.stroke()}}
      else if(e.k=='b'){const r=s*e.n*(1-(1-k)**3);disc(g,e.x,e.y,r,'#ffd23a77','#fff',s*.16*(1-k)+1);disc(g,e.x,e.y,r*.6,'#ffffffaa')}
      else for(const i of e.l){const x=(i%7-3)*s,y=J.y0+(fl(i/7)+.5)*s;for(const[c,w]of[[CORES[i%6],7],['#fff',2.5]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(e.x,e.y);for(let j=1;j<6;j++){const u=j/6;g.lineTo(mix(e.x,x,u)+Math.sin(i*7+j*5+fl(G.t*30))*6,mix(e.y,y,u)+Math.cos(i*3+j*9+fl(G.t*30))*6)}g.lineTo(x,y);g.stroke()}disc(g,x,y,s*.5*(1-k*.4),'#ffffff66','#fff',2)}
      g.restore()}},
  pinta(){ceuJ('#2b1a6b','#7a3fb8');const E=M_(),s=J.s,x0=E-3.5*s,y0=J.y0;if(!J.demo){const y=y0-32;caixa(x0,y-15,118,30,15,'#07143ccc',null);tx(J.mov+(J.mov==1?' jogada':' jogadas'),x0+59,y+1,17,J.mov<4?'#ff9aa6':'#fff',0);const w=3.5*s*2-128;caixa(x0+128,y-8,w,16,8,'#07143ccc',null);caixa(x0+130,y-6,Math.max(12,(w-4)*clamp((J.pts-J.ant)/(J.meta-J.ant),0,1)),12,6,'#ffc83a',null)}
    caixa(x0-7,y0-7,7*s+14,8*s+14,14,'#140b45','#ffffff88',2.5);for(let i=0;i<56;i++)if((i%7+fl(i/7))%2)caixa(x0+i%7*s,y0+fl(i/7)*s,s,s,5,'#ffffff12',null);
    g.save();g.beginPath();g.rect(x0-5,y0-5,7*s+10,8*s+10);g.clip();const dc=J.ult>6&&!J.st&&J.ini&&!J.morto?this.dica():null;J.gr.forEach((p,i)=>{if(!p)return;const a=dc?.includes(i)?Math.sin(G.t*7)*.08:0,z=(J.sel?.i==i||J.toque==i?1.14:1)+a+(p.nas?Math.max(0,1-(G.t-p.nas)/.35)*.5:0)+(p.e?.03*Math.sin(G.t*5+i):0);this.joia(x0+(i%7+.5)*s+p.ox,y0+(fl(i/7)+.5)*s+p.oy,s*.485*z,p.c,mod(G.t*.8+i*1.73,7)<.13,p.e);if(J.toque==i)disc(g,x0+(i%7+.5)*s,y0+(fl(i/7)+.5)*s,s*.5,null,'#fff',3)});this.efeitos();g.restore();
    if(!J.demo)eu(0,H-52,.62,{ly:-.7,p:(J.comb>1||J.ef.length)&&J.st?-.8:0,tonto:J.morto});else eu(150,210,.9);lados()},
  demo(){J.y0=14;J.ef=[];J.gr=Array.from({length:56},(_,i)=>({c:[0,1,2,3,4,5,1,2,5,4,0,3,1,2,4,0,2,2,5,1,3,3,1,0,2,4,5,0][i%28],ox:0,oy:0}));J.gr[9].e='h';J.gr[19].e='b';J.gr[22].e='x'}},

/* ---------- quebrar blocos ---------- */
quebra:{n:'Quebra-Tudo',r:'Rebata e quebre',u:'bloco',us:'blocos',d:'Arraste para rebater a bola e quebrar tudo',df:'Leve o mouse ou use as setas para rebater',clima:'doce',ch:['caco','azul'],
  ini(){Object.assign(J,{x:0,fase:0,vid:3,bo:[],it:[],larga:0,bl:[],pisca:0,esp:0,pula:0,vf:0});this.monta();this.saque()},
  arr:arrasta,move(...a){arrasta.move(...a)},mouse(x){arrasta.mouse(x)},Y(){return J.demo?H-52:H-118},
  monta(){const f=J.fase++,P=[(x,y)=>1,(x,y)=>(x+y)%2==0||y<1,(x,y)=>x>=y&&x<8-y||y<1,(x,y)=>x%3!=1||y%2==0,(x,y)=>Math.abs(x-3.5)+Math.abs(y-2.5)<4.4,(x,y)=>y%2==0||x%7==0][f%6],n=Math.min(7,4+fl(f/2)),w=(PW-14)/8;J.bl=[];for(let y=0;y<n;y++)for(let x=0;x<8;x++)if(P(x,y))J.bl.push({x:-4*w+x*w,y:topo()+(J.demo?6:26)+y*25,w,c:y%6,v:f>1&&(y+x+f)%5==0?3:y<Math.min(3,f)?2:1,t:0})},
  saque(){J.bo=[{x:J.x,y:this.Y()-22,vx:0,vy:0,pr:1}];J.esp=.9},
  vel(){return mix(330,540,Math.min(1,(J.fase-1)/7))*(1+Math.min(.25,J.vf))},
  passo(d){J.pisca=Math.max(0,J.pisca-d);J.pula=Math.max(0,J.pula-d*4);J.larga=Math.max(0,J.larga-d);for(const b of J.bl)b.t=Math.max(0,b.t-d);if(!J.ini||J.morto)return;J.x=clamp(J.x+eixo()[0]*460*d,-PW/2+30,PW/2-30);J.vf+=d*.006;const Y=this.Y(),L=J.larga>0?66:44;
    for(const b of J.bo){if(b.pr){b.x=J.x;b.y=Y-22;if((J.esp-=d)<0){b.pr=0;const a=-Math.PI/2+(R()-.5)*.7,v=this.vel();b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;Som.fx('pulo',S.ch)}continue}
      b.x+=b.vx*d;b.y+=b.vy*d;const l=PW/2-9;if(Math.abs(b.x)>l){b.x=Math.sign(b.x)*l;b.vx=-b.vx;Som.fx('toque')}if(b.y<topo()){b.y=topo();b.vy=Math.abs(b.vy);Som.fx('toque')}
      if(b.vy>0&&b.y>Y-15&&b.y<Y+10&&Math.abs(b.x-J.x)<L+6){const a=-Math.PI/2+clamp((b.x-J.x)/L,-1,1)*1.05+(R()-.5)*.16,v=this.vel();b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.y=Y-15;J.pula=1;Som.fx('mola');vibra(8);J.sq=0}
      for(const q of J.bl){const cx=clamp(b.x,q.x+1,q.x+q.w-1),cy=clamp(b.y,q.y+1,q.y+23),dx=b.x-cx,dy=b.y-cy;if(dx*dx+dy*dy>81)continue;if(Math.abs(dx)>Math.abs(dy))b.vx=Math.sign(dx||-b.vx)*Math.abs(b.vx);else b.vy=Math.sign(dy||-b.vy)*Math.abs(b.vy);
        q.v--;q.t=.12;J.sq=(J.sq||0)+1;if(q.v<=0){q.fim=1;const X=q.x+q.w/2,y=q.y+12;puff(X,y,9,CORES[q.c],150);pontoJ(J.pts+1);Som.fx('mosca',Math.min(10,J.sq));vibra(6);const u=R();if(u<.13)J.it.push({x:X,y,k:u<.045?'bola':u<.085?'larga':u<.1?'vida':'per',...premio()})}else Som.fx('pisa');break}}
    J.bl=J.bl.filter(q=>!q.fim);const n=J.bo.length;J.bo=J.bo.filter(b=>b.y<H+12);if(n&&!J.bo.length){J.vid--;treme(.25);vibra(50);if(J.vid<=0){return morreJ('cai')}Som.fx('nega');J.pisca=.6;this.saque()}
    for(const i of J.it){i.y+=150*d;if(Math.abs(i.x-J.x)<L+14&&Math.abs(i.y-Y)<24){i.fim=1;if(i.k=='per')pegaPr(i.x,i.y,i);else{Som.fx('item');vibra(14);if(i.k=='vida')J.vid=Math.min(3,J.vid+1);else if(i.k=='larga')J.larga=12;else{const o=J.bo.find(b=>!b.pr);if(o)for(const s of[-.5,.5]){const a=Math.atan2(o.vy,o.vx)+s,v=this.vel();if(J.bo.length<6)J.bo.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v})}}voa(i.x,i.y-20,{vida:'+1 vida',larga:'Prancha maior!',bola:'Mais bolas!'}[i.k],'#ffe27a')}}}J.it=J.it.filter(i=>!i.fim&&i.y<H+20);
    /* a bola nunca fica presa na horizontal */for(const b of J.bo)if(!b.pr&&Math.abs(b.vy)<70)b.vy=70*(Math.sign(b.vy)||1);
    if(!J.bl.length){this.monta();J.it=[];J.larga=0;this.saque();aviso('Fase '+J.fase);Som.fx('zona');pegaPr(0,H*.4,premio())}},
  pinta(){const f=(J.fase-1)%4;ceuJ(['#3aa7ef','#ff9a6a','#4b3fc0','#1fae9a'][f],['#bfeaff','#ffe0b0','#c48af5','#c8f5d8'][f]);const E=M_(),Y=this.Y();
    for(const q of J.bl){if(q.v>2)bloco(E+q.x+1.5,q.y+1,q.w-3,23,'#9aa6bd');else bloco(E+q.x+1.5,q.y+1,q.w-3,23,CORES[q.c]);if(q.v==2){g.strokeStyle='#ffffffaa';g.lineWidth=2;g.strokeRect(E+q.x+6,q.y+5,q.w-12,13)}if(q.v>2)for(const s of[8,q.w-8])disc(g,E+q.x+s,q.y+11,2.4,'#5a6680');if(q.t>0){g.globalAlpha=q.t/.12*.7;caixa(E+q.x+1.5,q.y+1,q.w-3,23,6,'#fff',null);g.globalAlpha=1}}
    for(const i of J.it){if(i.k=='per'){pintaPr(i.x,i.y,i);continue}esf(E+i.x,i.y,15,{vida:'#ff4f6d',larga:'#3fc47a',bola:'#4fb8ff'}[i.k]);if(i.k=='vida')KIT.coracao(E+i.x,i.y,6,'#fff');else if(i.k=='larga')tx('↔',E+i.x,i.y,19,'#fff',0);else tx('+2',E+i.x,i.y+1,14,'#fff',0)}
    const L=J.larga>0?66:44;oval(g,E+J.x,Y+62,46,8,'#0003');eu(J.x,Y+34-J.pula*5,.62,{ly:-.8,p:J.pula>0?-.6:0,tonto:J.morto||J.pisca>0?J.morto||.1:0});bloco(E+J.x-L,Y-7-J.pula*4,L*2,15,'#ffb52e',8);
    for(const b of J.bo)esf(E+b.x,b.y,9,'#ff5f8f');if(!J.demo)vidas(J.vid);lados()},
  demo(){J.bo=[{x:60,y:170}];J.bl=J.bl.filter((q,i)=>![25,26,19,27,18].includes(i));J.x=30}},

/* ---------- soltar e juntar no pote ---------- */
pote:{n:'Pote Maluco',r:'Solte e junte iguais',u:'ponto',us:'pontos',d:'Arraste e solte. Duas bolas iguais viram uma maior!',df:'Mire com o mouse e clique. Duas iguais viram uma maior!',clima:'doce',ch:['joca','verde'],
  T:[15,22,30,39,49,60,73,87,102,118],LV:[['pipo','#4fb8ff'],['caco','#ff5f6d'],['zeca','#ffd23e'],['lili','#ff8fc8'],['leco','#8bd35a'],['joca','#35b87a'],['pipo','#9a7bff'],['caco','#ff9a3e'],['lili','#5fe0e0'],['joca','#ffffff']],
  ini(){const z=Math.min(1,(PW-36)/320,(H-topo()-150)/470);Object.assign(J,{z,x:0,bs:[],n:this.novo(),pr:this.novo(),esp:0,lx:Math.min(PW/2-14,160*Math.max(1,z)),yB:H-(J.demo?14:46),yT:topo()+(J.demo?6:78),alto:0,mira:0})},
  novo:()=>fl(R()*R()*4.99),raio(n){return this.T[n]*J.z},
  lim(x){const l=J.lx-this.raio(J.n)-1;return clamp(x,-l,l)},desce(x){J.x=this.lim(x);J.mira=1},move(x){J.x=this.lim(x)},mouse(x){J.x=this.lim(x)},cancela(){J.mira=0},
  solta(){if(J.mira)this.larga();J.mira=0},tecla(k){if(k==' ')this.larga()},
  larga(){if(J.esp>0||J.morto)return;const x=this.lim(J.x),y=J.yT-34;J.bs.push({x,y,px:x,py:y-1,n:J.n,r:this.raio(J.n),id:0,a:0,t:0});J.n=J.pr;J.pr=this.novo();J.esp=.5;Som.fx('bolha');vibra(6)},
  passo(d){const e=eixo()[0];if(e)J.x=this.lim(J.x+e*260*d);J.esp-=d;if(J.morto)return;const h=d;
    for(const b of J.bs){const vx=clamp((b.x-b.px)*.999,-9,9),vy=clamp((b.y-b.py)*.999,-9,9);b.px=b.x;b.py=b.y;b.x+=vx;b.y+=vy+1500*h*h;b.t+=d;b.a+=vx/b.r;b.j=Math.max(0,(b.j||0)-d*5)}
    for(let k=0;k<4;k++){for(const b of J.bs){const l=J.lx-b.r;if(b.x<-l){b.x=-l}if(b.x>l)b.x=l;if(b.y>J.yB-b.r){b.y=J.yB-b.r;b.px=mix(b.px,b.x,.06)}}
      for(let i=0;i<J.bs.length;i++)for(let j=i+1;j<J.bs.length;j++){const a=J.bs[i],b=J.bs[j];if(a.f||b.f)continue;let dx=b.x-a.x,dy=b.y-a.y;const s=a.r+b.r;if(Math.abs(dx)>s||Math.abs(dy)>s)continue;let D=Math.hypot(dx,dy);if(D>=s)continue;if(a.n==b.n){a.f=b.f=1;this.junta(a,b);continue}if(D<.01){dx=.1;D=.1}const p=(s-D)/D*.5,A=a.r*a.r,B=b.r*b.r,ka=2*B/(A+B),kb=2-ka;a.x-=dx*p*ka;a.y-=dy*p*ka;b.x+=dx*p*kb;b.y+=dy*p*kb}
      if(J.bs.some(b=>b.f))J.bs=J.bs.filter(b=>!b.f)}
    const al=J.bs.some(b=>b.t>1&&b.y-b.r<J.yT&&Math.abs(b.y-b.py)<1.2);J.alto=al?J.alto+d:0;if(J.alto>1.6)morreJ('cai')},
  junta(a,b){const x=(a.x+b.x)/2,y=(a.y+b.y)/2,n=a.n+1,pts=(n+1)*(n+2)/2;puff(x,y,10,this.LV[a.n][1],160);pontoJ(J.pts+pts);voa(x,y-10,'+'+pts,'#ffe27a');Som.fx('mosca',n+1);vibra(8+n*3);if(n<10)J.bs.push({x,y,px:x,py:y+.6,n,r:this.raio(n),a:0,t:0,j:1});else{treme(.4);Som.fx('recorde');aviso('Bolão sumiu!','+100');pontoJ(J.pts+100)}if(n>5)pegaPr(x,y,premio())},
  bola(x,y,n,a=0,j=0){const r=this.raio(n)*(1+Math.sin((j||0)*Math.PI)*.12),[ch,c]=this.LV[n];esf(x,y,r,c);g.save();g.translate(x,y);g.rotate(a);const k=Object.keys(CHARS[ch].cores);fig(ch,k[n>5?k.length-1:0],-M_(),r*.06,Math.round(r*10/62)/10||.1);g.restore();oval(g,x-r*.38,y-r*.5,r*.24,r*.12,'#ffffffaa',null,-.6);disc(g,x,y,r,null,esc(c,.5),1.6)},
  pinta(){ceuJ('#ff9ec4','#ffe9b8');const E=M_(),l=J.lx;
    /* pote de vidro */g.fillStyle='#ffffff38';g.beginPath();g.roundRect(E-l-7,J.yT-14,l*2+14,J.yB-J.yT+22,[10,10,30,30]);g.fill();oval(g,E,J.yB+8,l+8,9,'#0002');
    if(!J.morto&&!J.demo){g.setLineDash([3,9]);g.strokeStyle='#ffffffcc';g.lineWidth=2;const x=E+this.lim(J.x);g.beginPath();g.moveTo(x,J.yT-20);g.lineTo(x,J.yB);g.stroke();g.setLineDash([])}
    for(const b of J.bs)this.bola(E+b.x,b.y,b.n,b.a,b.j);if(!J.demo)g.setLineDash([9,8]);g.strokeStyle=J.alto>.2&&Math.sin(G.t*16)>0?'#ff2b4d':'#ff5f6daa';g.lineWidth=2.5;if(!J.demo){g.beginPath();g.moveTo(E-l,J.yT);g.lineTo(E+l,J.yT);g.stroke()}g.setLineDash([]);
    g.strokeStyle='#ffffffee';g.lineWidth=5;g.beginPath();g.roundRect(E-l-5,J.yT-14,l*2+10,J.yB-J.yT+18,[6,6,28,28]);g.stroke();g.globalAlpha=.5;caixa(E-l+4,J.yT+20,7,(J.yB-J.yT)*.5,4,'#fff',null);g.globalAlpha=1;
    if(!J.demo){const x=this.lim(J.x);if(!J.morto)this.bola(E+x,J.yT-34,J.n,0,clamp(J.esp*2,0,1));g.font='800 12px Nunito,sans-serif';g.fillStyle='#07265c';g.textAlign='left';g.textBaseline='middle';g.fillText('Próxima',E-PW/2+14,H-20);this.bola(E-PW/2+82,H-21,J.pr);eu(PW/2-36,H-24,.34,{ly:-.7,lx:-.5,tonto:J.morto})}lados()},
  demo(){J.z=.95;J.lx=128;J.bs=[[-74,232,5],[6,246,4],[78,240,4],[-22,178,3],[40,186,2],[92,182,2],[-98,168,1],[66,148,1],[6,130,2]].map(([x,y,n])=>({x,y,n,r:0,a:0}))}},

/* ---------- memória ---------- */
par:{n:'Cadê o Par?',r:'Ache os pares',u:'par',us:'pares',d:'Vire duas cartas e ache os pares antes do tempo acabar',df:'Clique em duas cartas e ache os pares',clima:'doce',ch:['lili','roxo'],
  F:[[3,2],[4,3],[4,4],[4,5],[4,6]],
  ini(){Object.assign(J,{fase:0,tempo:25,max:25,ab:[],trava:0,sq:0});this.monta()},
  monta(){const[c,r]=this.F[Math.min(4,J.fase++)],n=c*r/2,usa=[];for(let z=0;usa.length<n;z++){let b;if(J.fase>4&&usa.length%2&&z%9<6){const ch=usa[usa.length-1][0];b=[ch,sorteia(Object.keys(CHARS[ch].cores))]}else b=umBicho();if(!usa.some(u=>u+''==b+''))usa.push(b)}const l=[...usa,...usa];for(let i=l.length-1;i>0;i--){const j=fl(R()*(i+1));[l[i],l[j]]=[l[j],l[i]]}
    const y0=topo()+(J.demo?8:44),y1=H-(J.demo?10:96),w=Math.min((PW-20)/c,(y1-y0)/r/1.16,104),h=w*1.16;J.ca=l.map((b,i)=>({b,x:(i%c-(c-1)/2)*w,y:(y0+y1)/2+(fl(i/c)-(r-1)/2)*h,w:w-8,h:h-8,v:0,al:0,ok:0,en:-i*.04}));J.ab=[];J.olha=J.fase<3?0:.0},
  desce(x,y){if(J.trava>0||J.morto)return;const c=J.ca.find(c=>!c.ok&&!c.al&&Math.abs(x-c.x)<c.w/2+4&&Math.abs(y-c.y)<c.h/2+4);if(!c||J.ab.length>1)return;c.al=1;J.ab.push(c);Som.fx('vento');vibra(6);if(J.ab.length==2)J.trava=J.ab[0].b+''==J.ab[1].b+''?.32:.75},
  passo(d){for(const c of J.ca){c.v=passa(c.v,c.al,d*5);c.en=Math.min(1,c.en+d*3);if(c.ok)c.ok=Math.min(1,c.ok+d*3)}if(!J.ini||J.morto)return;J.tempo-=d;if(J.tempo<=0){J.tempo=0;return morreJ('cai')}if(J.tempo<5&&Math.ceil(J.tempo)!=J.bip){J.bip=Math.ceil(J.tempo);Som.fx('toque')}
    if(J.trava>0&&(J.trava-=d)<=0){const[a,b]=J.ab;if(a.b+''==b.b+''){a.ok=b.ok=.01;J.sq++;J.tempo=Math.min(J.max,J.tempo+2+Math.min(2,J.sq*.5));for(const c of J.ab)puff(c.x,c.y,10,'#ffe27a',160);pontoJ(J.pts+1);Som.fx('mosca',Math.min(10,J.sq*2));vibra(14);if(J.sq>1)voa((a.x+b.x)/2,(a.y+b.y)/2,J.sq+' seguidos!','#ffe27a');if(J.pts%4==0)pegaPr(a.x,a.y,premio())}else{a.al=b.al=0;J.sq=0;Som.fx('nega')}J.ab=[];
      if(J.ca.every(c=>c.ok)){J.max=[25,38,48,56,60][Math.min(4,J.fase)];if(J.fase>5)J.max=Math.max(26,60-(J.fase-5)*6);J.tempo=J.max;this.monta();aviso('Fase '+J.fase);Som.fx('zona')}}},
  pinta(){ceuJ('#ff8fb8','#ffd9a8');const E=M_();if(!J.demo){const w=PW-28,y=topo()+14,q=J.tempo/J.max;caixa(E-w/2,y-8,w,18,9,'#07143cbb',null);caixa(E-w/2+2,y-6,Math.max(14,(w-4)*q),14,7,q<.25?'#ff4f5d':q<.5?'#ffc62e':'#35c96a',null)}
    for(const c of J.ca){const v=c.v,f=Math.cos(v*Math.PI),en=clamp(c.en,0,1),z=en*(c.ok?1+Math.sin(c.ok*Math.PI)*.14:1);if(z<.02||c.ok>=1&&0)continue;g.save();g.globalAlpha=c.ok>=1?.45:1;g.translate(E+c.x,c.y-Math.sin(v*Math.PI)*10);oval(g,0,c.h/2+3+Math.sin(v*Math.PI)*10,c.w*.46,5,'#0003');g.transform(Math.max(.03,Math.abs(f))*z,Math.sin(v*Math.PI)*.07*(f>0?1:-1),0,z,0,0);const w=c.w,h=c.h;
      if(f>0){bloco(-w/2,-h/2,w,h,'#3a78f0',12);g.strokeStyle='#ffffff66';g.lineWidth=2;g.beginPath();g.roundRect(-w/2+6,-h/2+6,w-12,h-15,8);g.stroke();tx('?',0,0,w*.5,'#ffe27a',5)}else{bloco(-w/2,-h/2,w,h,'#f4f1ff',12);fig(c.b[0],c.b[1],-E,-1,Math.round(w*10/108)/10)}g.restore()}
    if(!J.demo)eu(0,H-44,.56,{ly:-.8,p:J.sq>1&&J.trava>0?-.7:0,tonto:J.morto});lados()},
  demo(){J.fase=1;this.monta();J.ca.forEach((c,i)=>{c.en=1;c.v=c.al=[0,1,0,0,1,0,1,0,0,0,0,0][i];if(c.al)c.b=i==6?['zeca','verde']:['pipo','azul']})}},

});
})();
