/* Jogos novos, parte 1: resgate, trio, quebra, pote, par e toca. Mesmo formato dos outros (ver jogos2.js) */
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

const PEDRA=9;/* bolha virada em pedra no Estoura-Bolha */
KIT.regista({
/* ---------- bolhas ---------- */
resgate:{n:'Estoura-Bolha',r:'Solte os amigos presos',u:'amigo salvo',us:'amigos salvos',d:'O baiacu prendeu a turma nas bolhas! Junte 3 da mesma cor para soltar os amigos.',df:'O baiacu prendeu a turma! Mire com o mouse, clique e junte 3 da mesma cor.',clima:'mar',ch:['pipo','roxo'],
  VAGA:[66,102,138,-106,-142],
  ini(){Object.assign(J,{r:PW/19,y0:topo()+(J.demo?-8:62),par:0,a:-Math.PI/2,b:null,cai:[],desl:0,seq:0,mira:0,fase:0,li:[],joga:0,pega:1,ri:0,festa:0,vil:null});this.monta()},
  monta(){const n=J.demo?4:Math.min(10,7+fl(J.fase/2),this.cabe()-5);J.fase++;J.gr=[];J.am=[];J.par=0;J.fo=0;J.pd=0;J.desl=J.demo?0:-n*J.r*q3;for(let i=0;i<n;i++)J.gr.push(this.fila());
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
  desceFila(){J.par^=1;J.gr.unshift(this.fila());for(const a of J.am)a.i++;J.desl-=J.r*q3;J.ri=1;Som.fx('chefe');vibra(15);
    /* da segunda fase em diante ele também transforma uma bolha em pedra */if(J.fase>1){const l=[];J.gr.forEach((f,i)=>i&&f.forEach((v,c)=>v>=0&&v!=PEDRA&&!J.am.some(a=>a.i==i&&a.c==c)&&i>=J.gr.length-5&&l.push([i,c])));for(let n=0;n<(J.fase>4?2:1)&&l.length;n++){const[i,c]=l.splice(fl(R()*l.length),1)[0];J.gr[i][c]=PEDRA;const[x,y]=this.pos(i,c);puff(x,y,10,'#c9cde0',150)}if(!J.pd){J.pd=1;voa(0,H*.5,'Pedra! Estoure do lado','#fff')}}this.checa()},
  grupo(m,cor){const v=new Set([m+'']),f=[m];for(let i=0;i<f.length;i++)for(const n of this.viz(...f[i]))if((cor==null||J.gr[n[0]][n[1]]==cor)&&!v.has(n+'')){v.add(n+'');f.push(n)}return f},
  solta1(i,c,cai){const[x,y]=this.pos(i,c),k=J.gr[i][c],a=J.am.find(a=>a.i==i&&a.c==c);J.gr[i][c]=-1;if(a){J.am.splice(J.am.indexOf(a),1);J.fo=Math.max(0,J.fo-.15);J.li.push({...a,x,y,x0:x,y0:y,t:0,n:J.li.length});pontoJ(J.pts+1);puff(x,y,16,'#ffe27a',200);voa(x,y-16,CHARS[a.ch].nome+' livre!','#ffe27a');Som.fx('libera');if(J.pts%5==0)perJ(x,y)}if(cai&&!a)J.cai.push({x,y,vx:(R()-.5)*120,vy:-60*R(),c:k});else puff(x,y,7,this.cor(k),130)},
  soltas(){const v=new Set();(J.gr[0]||[]).forEach((k,c)=>{if(k>=0&&!v.has('0,'+c))for(const n of this.grupo([0,c]))v.add(n+'')});J.gr.forEach((f,i)=>f.forEach((k,c)=>{if(k>=0&&!v.has(i+','+c))this.solta1(i,c,1)}))},
  passo(d){J.desl=passa(J.desl,0,(J.desl<-J.r*3?460:150)*d);J.joga=Math.max(0,J.joga-d*3.4);J.ri=Math.max(0,J.ri-d*.9);J.pega=Math.min(1,J.pega+(J.b&&J.joga>.5?0:d*4.5));const[ex]=eixo();if(ex)J.a=clamp(J.a+ex*1.6*d,-Math.PI+.16,-.16);for(const c of J.cai){c.vy+=1100*d;c.x+=c.vx*d;c.y+=c.vy*d}J.cai=J.cai.filter(c=>c.y<H+30);for(const a of J.li)a.t+=d;
    if(J.vil)J.vil.f&&(J.vil.f+=d);if(J.festa){/* as bolhas que sobraram estouram, a turma comemora e o baiacu sai voando */J.festa+=d;const l=[];J.gr.forEach((f,i)=>f.forEach((v,c)=>v>=0&&l.push([i,c])));if(l.length&&R()<d*40){const[i,c]=sorteia(l);this.solta1(i,c,0);Som.fx('bolha')}if(J.festa>3)J.festa=0,this.monta();return}if(J.morto)return;if(J.ini&&J.desl>-J.r){J.fo+=d/this.folego();if(J.fo>=1&&!J.b){J.fo=0;this.desceFila();if(J.morto)return}}
    const b=J.b;if(b){b.x+=b.vx*d;b.y+=b.vy*d;const l=PW/2-J.r;if(Math.abs(b.x)>l){b.x=Math.sign(b.x)*l;b.vx=-b.vx;Som.fx('toque')}if(b.y<J.y0+J.r+J.desl)return this.gruda();
      for(let i=0;i<J.gr.length;i++)for(let c=0;c<9;c++){if(J.gr[i][c]<0)continue;const[x,y]=this.pos(i,c);if(Math.hypot(x-b.x,y-b.y)<J.r*1.72)return this.gruda()}}},
  pedra(x,y){const r=J.r;poli(g,[[-.55,-.8],[.3,-.95],[.9,-.35],[.85,.5],[.2,.95],[-.65,.8],[-.97,.05]].map(([a,b])=>[x+a*r,y+b*r]),'#8a90a8','#3a3f58',2);poli(g,[[-.5,-.68],[.25,-.8],[.45,-.3],[-.3,-.1],[-.75,0]].map(([a,b])=>[x+a*r,y+b*r]),'#b4bad0');g.strokeStyle='#4a5070';g.lineWidth=1.4;g.beginPath();g.moveTo(x+r*.1,y-r*.1);g.lineTo(x+r*.3,y+r*.25);g.lineTo(x+r*.1,y+r*.6);g.stroke()},
  preso(x,y,c,a){const r=J.r*.97,tr=J.demo?0:Math.sin(G.t*9+a.c*2)*1.1;esf(x,y,r,CORES[c]);disc(g,x,y,r*.8,'#f4fbffee');g.save();g.beginPath();g.arc(x,y,r*.84,0,TAU);g.clip();fig(a.ch,a.cor,x-M_()+tr,y+r*.12,Math.round(r*26/62)/20);g.restore();oval(g,x-r*.36,y-r*.48,r*.26,r*.13,'#ffffffdd',null,-.6);disc(g,x,y,r*.82,null,esc(CORES[c],.35),1.2)},
  amigo(a){const E=M_(),X=this.VAGA[a.n%5]*Math.min(1,PW/330),Y=H-36,k=clamp(a.t/1.5,0,1);if(k<1){/* desce de balão até o chão */const x=mix(a.x0,X,k*k*(3-2*k))+Math.sin(a.t*5)*7*(1-k),y=mix(a.y0,Y,k);g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.beginPath();g.moveTo(E+x,y-16);g.lineTo(E+x,y-34);g.stroke();esf(E+x,y-46,13,'#ff5f8f');boneco(g,a.ch,a.cor,E+x,y,.36,G.t,{ac:null,p:-.8,lx:0,ly:-.3,noite:0})}
    else{const f=J.festa?1:clamp(2.6-a.t,0,1)*.9+.12,y=Y-Math.abs(Math.sin(G.t*(J.festa?9:6)+a.n))*13*f;oval(g,E+X,Y+17,15,3.5,'#0003');boneco(g,a.ch,a.cor,E+X,y,.36,G.t,{ac:null,p:f>.5?-.8:0,wave:1,lx:-Math.sign(X)*.5,ly:-.5,noite:0})}},
  vilao(){const v=J.vil,E=M_();if(!v)return;let x=Math.sin(G.t*.8)*PW*.12,y=J.y0-30+Math.sin(G.t*2.2)*3,fo=Math.min(1,J.fo||0),z=.5+fo*.34+Math.sin(Math.min(1,J.ri)*Math.PI)*.2,a=1.57+Math.sin(G.t*.8+1.5)*.5,ro=0;if(v.f){x+=v.f*130;y-=v.f*150-v.f*v.f*20;ro=v.f*9;z*=Math.max(.1,1-v.f*.3)}if(y<-60)return;if(fo>.75&&!v.f)x+=Math.sin(G.t*50)*3*(fo-.7)*4;if(!v.f&&!J.morto){const w=PW*.3,X=E-PW/2+10;caixa(X,J.y0-20,w,10,5,'#07143ccc','#ffffffaa',1.5);if(fo>.03)caixa(X+2,J.y0-18,(w-4)*fo,6,3,fo>.75?(Math.sin(G.t*16)>0?'#fff':'#ff4f5d'):fo>.45?'#ffc62e':'#7fd8ff',null);tx('Fôlego',X+w/2,J.y0-29,12,'#fff',4)}g.save();g.translate(E+x,y);g.rotate(ro);MAR3.pinta(3,0,0,z,a,0,1);g.restore();
    if(J.ri>.3){g.globalAlpha=Math.min(1,J.ri*2-.6);tx('Há há!',E+x+54,y-8,17,'#fff',5);g.globalAlpha=1}},
  pinta(){ceuJ('#1f7fd0','#0b3a86');for(let i=0;i<14;i++)disc(g,mod(i*97,W),mod(i*131-G.t*(14+i%4*6),H+30)-15,3+i%4*2,'#ffffff14','#ffffff30',1);const E=M_(),yS=this.yS(),yL=this.yL();
    /* fundo do mar, onde a turma se reúne */const yc=J.demo?H-18:H-30;g.fillStyle='#d9b06a';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,yc+Math.sin(x*.03)*4);g.lineTo(W+20,H);g.fill();g.fillStyle='#f0cf8c';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,yc+6+Math.sin(x*.03)*4);g.lineTo(W+20,H);g.fill();
    g.fillStyle='#07143c44';g.fillRect(E-PW/2,J.y0-4,PW,yL-J.y0+4);if(!J.demo){g.setLineDash([10,8]);g.strokeStyle='#ff8fa0cc';g.lineWidth=2.5;g.beginPath();g.moveTo(E-PW/2,yL);g.lineTo(E+PW/2,yL);g.stroke();g.setLineDash([]);this.vilao()}
    /* mira com ricochete */if(!J.b&&!J.morto&&!J.festa&&J.desl>-J.r*4){let x=0,y=yS,vx=Math.cos(J.a),vy=Math.sin(J.a);for(let s=0;s<(J.demo?110:420);s+=3){x+=vx*3;y+=vy*3;if(Math.abs(x)>PW/2-J.r)vx=-vx;if(y<J.y0||J.gr.some((f,i)=>f.some((v,c)=>{if(v<0)return 0;const[a,b]=this.pos(i,c);return Math.hypot(a-x,b-y)<J.r*1.7})))break;if(s>30&&s%18<3)disc(g,E+x,y,2.8*(1-s/600),'#ffffffcc')}}
    g.save();if(!J.demo){g.beginPath();g.rect(0,J.y0-4,W,H);g.clip()}J.gr.forEach((f,i)=>f.forEach((v,c)=>{if(v<0)return;const[x,y]=this.pos(i,c),a=J.am.find(a=>a.i==i&&a.c==c);if(a)this.preso(E+x,y,v,a);else if(v==PEDRA)this.pedra(E+x,y);else esf(E+x,y,J.r*.97,CORES[v])}));g.restore();for(const c of J.cai)c.c==PEDRA?this.pedra(E+c.x,c.y):esf(E+c.x,c.y,J.r*.97,CORES[c.c]);
    for(const a of J.li)this.amigo(a);
    /* o personagem segura a bolinha no alto, arremessa e pega a próxima no balde */const q=J.joga,im=q>.6?(1-q)/.4:q/.6,px=Math.cos(J.a),bx=-62*Math.min(1,PW/330),by=yS+(J.demo?34:58);oval(g,E,yS+(J.demo?52:78),46,8,'#0003');
    eu(px*5*im,yS+(J.demo?31:55)-im*13,J.demo?.66:.72,{ly:-.8,lx:px,p:J.festa?-.8:q>0?mix(-.3,.9,im):-.9,rot:px*(.1+im*.28),sy:1+im*.12,sx:1-im*.07,tonto:J.morto});
    poli(g,[[E+bx-17,by+2],[E+bx+17,by+2],[E+bx+12,by+24],[E+bx-12,by+24]],'#c98a4a','#4a2c12',2);const k=J.pega,mx=-px*0;if(!J.festa){if(k<1&&!J.demo){const s=k*k*(3-2*k);esf(E+mix(bx,0,s),mix(by-6,yS,s)-Math.sin(s*Math.PI)*26,J.r*.97,CORES[J.cor])}else if(!J.b||k>=1)esf(E,yS,J.r*.97,CORES[J.cor]);esf(E+bx,by-7,J.r*.8,CORES[J.prox])}caixa(E+bx-19,by-1,38,7,3,'#e0a860','#4a2c12',1.6);if(J.b)esf(E+J.b.x,J.b.y,J.r*.97,CORES[J.b.c]);lados()},
  demo(){J.a=-1.0;J.gr=[[0,0,1,1,2,2,3,3,0],[2,1,1,3,3,0,0,2,2],[2,2,0,0,1,1,3,1,1]];J.am=[{ch:'caco',cor:'vermelho',i:1,c:2},{ch:'zeca',cor:'verde',i:2,c:5},{ch:'lili',cor:'rosa',i:1,c:6}];J.cor=1;J.prox=2;J.li=[]}},

/* ---------- três iguais ---------- */
trio:{n:'Trio Brilhante',r:'Junte três amigos iguais',u:'ponto',us:'pontos',d:'Deslize um rosto para trocar de lugar. Junte 3 amigos iguais!',df:'Arraste um rosto para trocar. Junte 3 amigos iguais!',clima:'noite',ch:['lili','rosa'],
  ini(){const s=J.demo?34:Math.min((PW-22)/7,(H-topo()-190)/8);Object.assign(J,{s,y0:topo()+(J.demo?4:62),mov:20,st:null,tr:null,sel:null,comb:0,meta:700,max:700,ant:0,toque:null,ult:0,fal:0});do{J.gr=Array.from({length:56},()=>this.peca());for(let i=0;i<56;i++)while(this.faz3(i))J.gr[i]=this.peca()}while(!this.dica())},
  peca:()=>({c:fl(R()*6),ox:0,oy:0}),
  faz3(i){const c=J.gr[i].c,x=i%7,y=fl(i/7);return x>1&&J.gr[i-1].c==c&&J.gr[i-2].c==c||y>1&&J.gr[i-7].c==c&&J.gr[i-14].c==c},
  iguais(){const r=new Set();let mais=0;const ve=(i,p,n)=>{let k=1;for(let j=1;j<=n;j++){if(j<n&&J.gr[i+j*p].c==J.gr[i+(j-1)*p].c)k++;else{if(k>2){for(let z=j-k;z<j;z++)r.add(i+z*p);mais+=k-3}k=1}}};for(let y=0;y<8;y++)ve(y*7,1,7);for(let x=0;x<7;x++)ve(x,7,8);return[r,mais]},
  troca1(a,b){[J.gr[a],J.gr[b]]=[J.gr[b],J.gr[a]]},
  dica(){for(let i=0;i<56;i++)for(const p of[1,7]){if(p==1&&i%7==6||p==7&&i>48)continue;this.troca1(i,i+p);const n=this.iguais()[0].size;this.troca1(i,i+p);if(n)return[i,i+p]}return null},
  cel(x,y){const c=fl((x+3.5*J.s)/J.s),r=fl((y-J.y0)/J.s);return c>=0&&c<7&&r>=0&&r<8?r*7+c:-1},
  desce(x,y){if(J.st||J.morto)return;const i=this.cel(x,y);J.ult=0;
    /* também dá para tocar em um rosto e depois na vizinha */if(J.toque!=null&&i>=0){const a=J.toque,dx=i%7-a%7,dy=fl(i/7)-fl(a/7);J.toque=null;if(Math.abs(dx)+Math.abs(dy)==1){J.sel=null;return this.troca(a,i)}}J.sel=i<0?null:{i,x,y}},
  move(x,y){if(!J.sel||J.st)return;const dx=x-J.sel.x,dy=y-J.sel.y;if(Math.hypot(dx,dy)<J.s*.42)return;const h=Math.abs(dx)>Math.abs(dy),a=J.sel.i,X=a%7+(h?Math.sign(dx):0),Y=fl(a/7)+(h?0:Math.sign(dy));J.sel=null;if(X>=0&&X<7&&Y>=0&&Y<8)this.troca(a,Y*7+X)},
  solta(){if(J.sel){J.toque=J.sel.i;J.sel=null;Som.fx('toque')}},cancela(){J.sel=null},
  troca(a,b){const dx=(b%7-a%7)*J.s,dy=(fl(b/7)-fl(a/7))*J.s;J.toque=null;this.troca1(a,b);Object.assign(J.gr[a],{ox:dx,oy:dy});Object.assign(J.gr[b],{ox:-dx,oy:-dy});J.tr=[a,b];J.st='troca';Som.fx('toque')},
  passo(d){J.ult+=d;const v=J.s*8*d;let mexe=0;for(const p of J.gr)if(p.ox||p.oy){p.ox=passa(p.ox,0,v);p.oy=passa(p.oy,0,v*(J.st=='limpa'?1.5:1));mexe=1}if(mexe||!J.st||J.morto)return;
    if(J.fal>0){J.fal-=d;return}
    if(J.st=='volta'){J.st=null;return}const[m,mais]=this.iguais();
    if(J.st=='troca'){if(!m.size){const[a,b]=J.tr;J.st=null;this.troca(a,b);J.st='volta';Som.fx('nega');return}J.mov--;J.comb=0;J.st='limpa'}
    if(m.size){J.comb++;const pts=m.size*10*J.comb;let sx=0,sy=0;for(const i of m){const x=(i%7-3)*J.s,y=J.y0+(fl(i/7)+.5)*J.s;sx+=x;sy+=y;{const[h,k]=this.ROSTO[J.gr[i].c];puff(x,y,6,CHARS[h].cores[k].c,120)}J.gr[i]=null}sx/=m.size;sy/=m.size;voa(sx,sy,'+'+pts,'#ffe27a');if(J.comb>1)voa(0,J.y0+J.s*3,'Combo x'+J.comb,'#7fe3ff');if(mais){J.mov+=mais;voa(0,J.y0-10,'+'+mais+(mais>1?' jogadas':' jogada'),'#8be36b')}Som.fx('mosca',Math.min(10,J.comb*2+1));vibra(10);if(J.comb==3||mais>1)pegaPr(sx,sy,premio());pontoJ(J.pts+pts);
      for(let x=0;x<7;x++){let f=7;for(let y=7;y>=0;y--){const p=J.gr[y*7+x];if(p){J.gr[y*7+x]=null;p.oy-=(f-y)*J.s;J.gr[f*7+x]=p;f--}}for(let y=f;y>=0;y--)J.gr[y*7+x]={...this.peca(),oy:-(f+1)*J.s-6}}
      if(J.pts>=J.meta){J.mov+=6;J.ant=J.meta;J.max=mix(J.max,1500,.25);J.meta+=Math.round(J.max/50)*50;aviso('Meta batida!','+6 jogadas');Som.fx('zona');pegaPr(0,J.y0,premio())}return}
    J.st=null;if(J.mov<=0)return morreJ('vence');let n=0;if(!this.dica()){aviso('Misturando…');do{for(let i=55;i>0;i--){const j=fl(R()*(i+1));this.troca1(i,j)}}while((this.iguais()[0].size||!this.dica())&&n++<400);for(const p of J.gr)p.oy=-J.s*2;if(this.iguais()[0].size)J.st='limpa'}},
  /* cada peça é o rosto de um personagem, com a própria cor e o próprio fundo; às vezes ele pisca */
  ROSTO:[['pipo','azul',1.62,-21,'#bfe3ff'],['caco','vermelho',1.2,-17,'#ffd3b8'],['zeca','amarelo',1.72,-16,'#fff3b8'],['lili','rosa',1.95,-22,'#ffe0f2'],['joca','verde',1.95,-24,'#c9f5cf'],['leco','termocolor',1.95,-24,'#dccfff']],
  joia(x,y,r,c,pi){const[ch,cor,z,cy,f]=this.ROSTO[c],s=sprite('rosto'+c+(pi?'p':''),120,120,k=>{const q=CHARS[ch].cores[cor].c;k.beginPath();k.roundRect(6,8,108,108,30);k.fillStyle=esc(q,.55);k.fill();k.beginPath();k.roundRect(6,4,108,106,30);const h=k.createLinearGradient(0,4,0,110);h.addColorStop(0,cla(f,.55));h.addColorStop(1,mixc(f,q,.3));k.fillStyle=h;k.fill();k.save();k.clip();
      boneco(k,ch,cor,60,60-cy*z,z,1,{ac:null,p:0,lx:0,ly:0,noite:0,blink:pi,frente:1});k.restore();k.beginPath();k.roundRect(6,4,108,106,30);k.lineWidth=5;k.strokeStyle=esc(q,.3);k.stroke();k.globalAlpha=.6;k.beginPath();k.roundRect(24,9.5,72,5,3);k.fillStyle='#fff';k.fill()},1.4);g.drawImage(s,x-r,y-r,r*2,r*2)},
  pinta(){ceuJ('#2b1a6b','#7a3fb8');const E=M_(),s=J.s,x0=E-3.5*s,y0=J.y0;if(!J.demo){const y=y0-32;caixa(x0,y-15,118,30,15,'#07143ccc',null);tx(J.mov+(J.mov==1?' jogada':' jogadas'),x0+59,y+1,17,J.mov<4?'#ff9aa6':'#fff',0);const w=3.5*s*2-128;caixa(x0+128,y-8,w,16,8,'#07143ccc',null);caixa(x0+130,y-6,Math.max(12,(w-4)*clamp((J.pts-J.ant)/(J.meta-J.ant),0,1)),12,6,'#ffc83a',null)}
    caixa(x0-7,y0-7,7*s+14,8*s+14,14,'#140b45','#ffffff88',2.5);for(let i=0;i<56;i++)if((i%7+fl(i/7))%2)caixa(x0+i%7*s,y0+fl(i/7)*s,s,s,5,'#ffffff12',null);
    g.save();g.beginPath();g.rect(x0-5,y0-5,7*s+10,8*s+10);g.clip();const dc=J.ult>6&&!J.st&&J.ini&&!J.morto?this.dica():null;J.gr.forEach((p,i)=>{if(!p)return;const a=dc?.includes(i)?Math.sin(G.t*7)*.08:0,z=(J.sel?.i==i||J.toque==i?1.14:1)+a;this.joia(x0+(i%7+.5)*s+p.ox,y0+(fl(i/7)+.5)*s+p.oy,s*.485*z,p.c,mod(G.t*.8+i*1.73,7)<.13);if(J.toque==i)disc(g,x0+(i%7+.5)*s,y0+(fl(i/7)+.5)*s,s*.5,null,'#fff',3)});g.restore();
    if(!J.demo)eu(0,H-52,.62,{ly:-.7,p:J.comb>1&&J.st?-.8:0,tonto:J.morto});else eu(150,210,.9);lados()},
  demo(){J.y0=14;J.gr=Array.from({length:56},(_,i)=>({c:[0,1,2,3,4,5,1,2,5,4,0,3,1,2,4,0,2,2,5,1,3,3,1,0,2,4,5,0][i%28],ox:0,oy:0}))}},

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

/* ---------- buraco surpresa ---------- */
toca:{n:'Toca Surpresa',r:'Acerte os intrusos',u:'acerto',us:'acertos',d:'Toque nos bichos bravos. Não toque nos amigos!',df:'Clique nos bichos bravos. Não clique nos amigos!',clima:'floresta',ch:['leco','verde-neon'],
  ini(){J.cs=Math.min((PW-20)/3,(H-topo()-60)/4.3);if(J.demo)J.cs=96;Object.assign(J,{bu:Array.from({length:J.demo?6:12},(_,i)=>({x:(i%3-1)*J.cs*(J.demo?1.25:1),y:J.demo?132+fl(i/3)*112:topo()+J.cs*.98+fl(i/3)*J.cs*1.06,k:null,t:0,s:0,ba:0})),prox:.5,vid:3,sq:0,mar:0,mx:0,my:0})},
  dif(){return Math.min(1,J.pts/70)},
  desce(x,y){if(J.morto)return;J.mar=.2;J.mx=x;J.my=y;const b=J.bu.filter(b=>b.k&&!b.ba&&b.s>.3).sort((a,b)=>Math.hypot(a.x-x,a.y-30-y)-Math.hypot(b.x-x,b.y-30-y))[0];if(!b||Math.hypot(b.x-x,b.y-26-y)>J.cs*.56)return;b.ba=.001;
    if(b.k=='amigo'){J.sq=0;this.perde(b,'Era amigo!')}else if(b.k=='per'){pegaPr(b.x,b.y-30,b)}else{J.sq++;const n=b.k=='ouro'?3:1;pontoJ(J.pts+n);puff(b.x,b.y-34,12,b.k=='ouro'?'#ffd23e':'#fff',190);Som.fx('pisa');Som.fx('mosca',Math.min(10,J.sq));vibra(16);if(n>1)voa(b.x,b.y-60,'+3','#ffe27a');if(J.sq%10==0){voa(0,H*.45,J.sq+' seguidos!','#ffe27a');pegaPr(b.x,b.y-30,premio())}}},
  perde(b,t){J.vid--;treme(.25);vibra(50);voa(b.x,b.y-60,t,'#ff9aa6');if(J.vid<=0)return morreJ('dor');Som.fx('nega')},
  passo(d){J.mar=Math.max(0,J.mar-d);if(!J.ini||J.morto)return;const q=this.dif();if((J.prox-=d)<0){J.prox=mix(.95,.36,q)*(.75+R()*.5);const l=J.bu.filter(b=>!b.k);if(l.length){const b=sorteia(l),u=R();Object.assign(b,{k:u<mix(.16,.3,q)?'amigo':u>.96?'per':u>.91?'ouro':'mau',t:mix(1.75,.8,q)*(.85+R()*.3),s:0,ba:0,n:sorteia([1,3,0,4,11,9,14]),am:umBicho(),...premio()});Som.fx('toque')}}
    for(const b of J.bu){if(!b.k)continue;if(b.ba){b.ba+=d*4;b.s-=d*3.4;if(b.s<=0)b.k=null;continue}if(b.t>0){b.s=Math.min(1,b.s+d*7);b.t-=d}else{b.s-=d*5;if(b.s<=0){const m=b.k=='mau';b.k=null;if(m){J.sq=0;this.perde(b,'Fugiu!');if(J.morto)return}}}}},
  pinta(){const E=M_(),s=J.cs,A=NATAL?GRA[0]:'#8ad65f',B=NATAL?GRA[1]:'#5cb548';g.fillStyle=grad(0,H,A,B);g.fillRect(0,0,W,H);for(let i=0;i<26;i++){const x=mod(i*137,W),y=mod(i*211,H);g.strokeStyle='#ffffff33';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-8);g.moveTo(x+3,y);g.lineTo(x+5,y-7);g.stroke()}
    for(const b of J.bu){const x=E+b.x,y=b.y,rx=s*.42,ry=s*.16;oval(g,x,y+3,rx+8,ry+8,'#7a4a26');oval(g,x,y,rx+5,ry+5,grad(y-ry,y+ry,'#b07a48','#8a5630'),'#5a3418',0,2);oval(g,x,y,rx-2,ry-1,'#2a1508');
      if(b.k){g.save();g.beginPath();g.rect(x-s,y-s*2,s*2,s*2);g.ellipse(x,y,rx-2,ry-1,0,0,TAU);g.clip();const k=b.s*b.s*(3-2*b.s),Y=y+s*.62-k*s*.9,z=s/104;if(b.ba)g.translate((R()-.5)*3,0);
        if(b.k=='amigo'){fig(b.am[0],b.am[1],b.x,Y+4,Math.round(z*8.6)/10)}else if(b.k=='per')pintaPr(b.x,Y,b);else{if(b.k=='ouro'){disc(g,x,Y,s*.44,'#fff2a066');g.save();g.filter='sepia(1) saturate(4) brightness(1.15)'}MAR3.pinta(b.n,x,Y,z*(b.n==14||b.n==0?.9:.82)*(b.ba?1.1:1),1.57+Math.sin(G.t*5+b.x)*.25,b.n==0?-.2:0,1);if(b.k=='ouro')g.restore()}
        g.restore();if(b.ba&&b.k!='per'&&b.s>.2){g.save();g.translate(x,y-s*.5);for(let i=0;i<5;i++){const a=G.t*6+i/5*TAU;disc(g,Math.cos(a)*s*.3,Math.sin(a)*s*.09-s*.16,3.6,'#ffe27a','#a86a00',1)}g.restore()}}
      /* borda da frente, por cima */g.save();g.beginPath();g.rect(x-s,y+ry*.2,s*2,s);g.clip();g.lineWidth=6;g.strokeStyle='#9a6438';g.beginPath();g.ellipse(x,y,rx+2,ry+2,0,0,Math.PI);g.stroke();g.restore()}
    /* marreta */if(J.mar>0&&!J.demo){const q=1-J.mar/.2;g.save();g.translate(E+J.mx+26,J.my+14);g.rotate(mix(.9,-.35,Math.min(1,q*2.4)));caixa(-5,-44,10,58,4,'#c98a4a',E0,2);bloco(-30,-66,60,30,'#ff5f6d',8);g.restore()}if(!J.demo)vidas(J.vid);lados()},
  demo(){const B=[['mau',3],0,['amigo'],0,['mau',11],['mau',1]];J.bu.forEach((b,i)=>{if(B[i])Object.assign(b,{k:B[i][0],n:B[i][1],s:1,am:['pipo','azul']})})}}
});
})();
