/* Ponte Maluca: construa o caminho de um lado ao outro e teste se ele aguenta o carro.
   Tudo é medido em quadrados da grade; X(), Y() e C convertem para a tela. */
(()=>{
const{M_,topo,fl,ceuJ,caixa}=KIT,{tx}=KIT2,E0='#07143c';
/* ---------- física: pontos ligados por barras que esticam, apertam e quebram ---------- */
const MAT={r:{n:'Estrada',p:20,S:58,k:2600,m:.34,max:2.9},w:{n:'Madeira',p:10,S:58,k:2400,m:.13,max:2.9},c:{n:'Corda',p:6,S:78,k:1500,m:.05,max:5.1},s:{n:'Aço',p:24,S:148,k:5200,m:.26,max:2.9}};
const GV=10,RR=.3,EIXO=1.25,AGUA=3.5;
const custoV=v=>Math.round(Math.hypot(v[3]-v[1],v[4]-v[2])*MAT[v[0]].p),custo=L=>L.reduce((a,v)=>a+custoV(v),0),pt=(x,y)=>x+','+y;
function mundo(f,L){const N=new Map(),B=[],no=(x,y)=>{const k=pt(x,y);if(!N.has(k))N.set(k,{x,y,vx:0,vy:0,m:.14,fix:f.an.some(a=>a[0]==x&&a[1]==y),k});return N.get(k)};
  L.forEach((v,i)=>{const a=no(v[1],v[2]),b=no(v[3],v[4]),M=MAT[v[0]],l=Math.hypot(b.x-a.x,b.y-a.y);a.m+=l*M.m/2;b.m+=l*M.m/2;B.push({a,b,l,t:v[0],k:M.k/l,S:M.S,s:0,q:0,i})});
  const W=[0,1].map(i=>({x:-3.1+i*EIXO,y:-RR,vx:0,vy:0,m:f.pe/2,r:0,ch:0}));
  return{f,N:[...N.values()],B,W,t:0,fim:'',pri:-1,mxs:0,chao:[[-9,0,0,0],[f.g,f.d,f.g+9,f.d]],par:0,mx:-9,ev:[]}}
function sub(w,h){const f=w.f,g1=GV*Math.min(1,w.t/.5);w.t+=h;
  for(const n of w.N){n.fx=0;n.fy=n.m*g1}for(const r of w.W){r.fx=0;r.fy=r.m*GV;r.ch=Math.max(0,r.ch-h)}
  for(const b of w.B){if(b.q)continue;const{a,b:c}=b,dx=c.x-a.x,dy=c.y-a.y,l=Math.hypot(dx,dy)||1e-6,ux=dx/l,uy=dy/l;let F=b.k*(l-b.l)+((c.vx-a.vx)*ux+(c.vy-a.vy)*uy)*(b.t=='c'?3:7);if(b.t=='c'&&(l<b.l||F<0))F=0;a.fx+=F*ux;a.fy+=F*uy;c.fx-=F*ux;c.fy-=F*uy;b.s+=(Math.abs(F)/b.S-b.s)*Math.min(1,h*16);b.p=F>0?1:-1;if(b.s>w.mxs&&w.t>.35)w.mxs=b.s;
    if(b.s>1&&w.t>.35){b.q=w.t;if(w.pri<0)w.pri=b.i;w.ev.push(b)}}
  {const[a,c]=w.W,dx=c.x-a.x,dy=c.y-a.y,l=Math.hypot(dx,dy)||1e-6,ux=dx/l,uy=dy/l,F=5200*(l-EIXO)+((c.vx-a.vx)*ux+(c.vy-a.vy)*uy)*40;a.fx+=F*ux;a.fy+=F*uy;c.fx-=F*ux;c.fy-=F*uy}
  const anda=w.t>.8&&w.fim!='ok',toca=(r,ax,ay,bx,by,A,B)=>{const ex=bx-ax,ey=by-ay,L2=ex*ex+ey*ey,t=Math.max(0,Math.min(1,((r.x-ax)*ex+(r.y-ay)*ey)/L2)),px=ax+ex*t,py=ay+ey*t;let nx=r.x-px,ny=r.y-py;const d=Math.hypot(nx,ny);if(d>=RR||d<1e-5)return;const s=Math.sign(ex)||1;if(nx*ey*s-ny*ex*s<-1e-9)return;nx/=d;ny/=d;
    const vx=A?A.vx+(B.vx-A.vx)*t:0,vy=A?A.vy+(B.vy-A.vy)*t:0,rx=r.vx-vx,ry=r.vy-vy,N=Math.max(0,3600*(RR-d)-(rx*nx+ry*ny)*26),tx=-ny,ty=nx,vt=rx*tx+ry*ty,lim=N*1.1,T=Math.max(-lim,Math.min(lim,((anda?f.v||2.3:0)-vt)*r.m*9)),fx=nx*N+tx*T,fy=ny*N+ty*T;
    r.fx+=fx;r.fy+=fy;r.ch=.1;if(A){A.fx-=fx*(1-t);A.fy-=fy*(1-t);B.fx-=fx*t;B.fy-=fy*t}};
  for(const r of w.W){for(const c of w.chao)toca(r,...c);for(const b of w.B)if(b.t=='r'&&!b.q)b.a.x<=b.b.x?toca(r,b.a.x,b.a.y,b.b.x,b.b.y,b.a,b.b):toca(r,b.b.x,b.b.y,b.a.x,b.a.y,b.b,b.a);
    /* paredões das margens */if(r.y>f.d+.04&&r.x>f.g-RR&&r.x<f.g+1)r.fx-=3000*(r.x-f.g+RR)+r.vx*20;if(r.y>.04&&r.x<RR&&r.x>-1)r.fx+=3000*(RR-r.x)-r.vx*20;
    if(r.y>AGUA){r.fy-=r.m*(GV*.8+r.vy*4);r.fx-=r.m*r.vx*3}}
  for(const n of w.N){if(n.fix)continue;if(n.y>AGUA){n.fy-=n.m*(GV*.7+n.vy*3);n.fx-=n.m*n.vx*3}n.vx=(n.vx+n.fx/n.m*h)*(1-.7*h);n.vy=(n.vy+n.fy/n.m*h)*(1-.7*h);n.x+=n.vx*h;n.y+=n.vy*h}
  for(const r of w.W){r.vx+=r.fx/r.m*h;r.vy+=r.fy/r.m*h;r.x+=r.vx*h;r.y+=r.vy*h;r.r+=r.vx/RR*h}
  if(!w.fim){const x=Math.min(w.W[0].x,w.W[1].x);if(x>w.mx+.02){w.mx=x;w.par=0}else w.par+=h;if(x>f.g+.1)w.fim='ok';else if(w.W[0].y>AGUA-.1||w.W[1].y>AGUA-.1)w.fim='agua';else if(w.par>3.2&&w.t>4)w.fim='preso'}}
/* roda a ponte inteira de uma vez (usado para conferir as fases) */
function simula(f,L){const w=mundo(f,L);for(let i=0;i<14*720&&!w.fim;i++)sub(w,1/720);return w}
/* fases: g = vão, d = altura da outra margem, an = pontos firmes, z = caminho do barco (proibido), pe = peso do carro, t = peças liberadas */
const F0=(n,g,d,ex,o)=>({n,g,d,pe:3,c:0,t:'rw',an:[[0,0],[g,d],...ex],...o});
const FASES=[
F0('Primeira ponte',4,0,[[0,2],[4,2]],{}),
F0('Riacho',6,0,[[0,2],[6,2]],{}),
F0('Subidinha',6,-1,[[0,2],[6,1]],{}),
F0('Pedra no meio',8,0,[[0,1],[8,1],[4,2]],{}),
F0('Cordas',6,0,[[0,-3],[6,-3]],{t:'rwc',c:1}),
F0('Duas torres',8,0,[[0,-4],[8,-4]],{t:'rwc',c:1}),
F0('Cânion',8,1,[[0,2],[8,3]],{t:'rwcs',c:1}),
F0('Passa o barco',8,0,[[0,-3],[8,-3],[0,1],[8,1]],{t:'rwc',c:2,z:[2,1,6,4]}),
F0('Carga pesada',6,0,[[0,2],[6,2]],{t:'rwcs',c:2,pe:7}),
F0('Duas pedras',10,0,[[3,2],[7,2]],{t:'rwcs',c:2}),
F0('Ladeira doce',8,-2,[[0,2],[8,0],[4,2],[0,-3],[8,-4]],{t:'rwcs',c:3}),
F0('Teto de caramelo',10,0,[[3,-4],[7,-4]],{t:'rwcs',c:3}),
F0('Ponte longa',10,0,[[0,2],[10,2]],{t:'rwcs',c:3}),
F0('Barco e carga',10,0,[[0,-4],[10,-4],[0,1],[10,1]],{t:'rwcs',c:4,pe:6,z:[3,1,7,4]}),
F0('Rio de lava',10,-1,[[0,2],[10,1],[5,2],[0,-4],[10,-4]],{t:'rwcs',c:4,pe:7})];

/* ponte mais barata que achei para cada fase (custo e desenho): define as estrelas e a dica */
const SOL=[[136,"r0424 r2444 w0624 w4624"],[282,"r0424 r2444 r4464 w0423 w2423 w2344 w4344 w4364 w0624 w6644 w4323"],[375,"r0424 r2443 r4363 w2224 w4143 w2241 w4351 w5163 w4151 w0425 w2524 w2435 w3543 w3525 w6543 w0422"],[280,"r0424 r2444 r4464 r6484 w0524 w8564 w4624 w4644 w4664"],[164,"r0424 r2444 r4464 c0124 c6144"],[274,"r0424 r2444 r4464 r6484 w2433 c3344 c4443 w4364 w3343 c0024 c8064"],[409,"r0424 r2444 r4465 r6585 s0626 w2624 c7565 c7585 w2644 s2604 s8765"],[234,"r0424 r2444 r4464 r6484 c0124 c0144 c8164"],[297,"r0424 r2444 r4464 s0624 s4466 c0415 c4415 w2415"],[288,"r0424 r2444 r4464 r6484 r84a4 w3624 w3644 w7664 w7684"],[236,"r0424 r2443 r4362 r6282 c0124 c4301 c8062"],[298,"r0423 r2343 r4364 r6484 r84a4 c3023 c3043 c7064 c7084"],[532,"r0424 r2444 r4464 r6484 r84a4 s2443 c4344 w4453 w5364 s4353 c6463 s6384 s5363 s0624 sa684"],[861,"r0424 r2444 r4464 r6484 r84a4 s0412 c1224 s2432 c3244 s1232 w4452 w5264 s3252 s6472 s7284 s5272 c8493 s93a4 s7293 ca084 s0524 sa584"],[795,"r0424 r2444 r4463 r6383 r83a3 s0413 c1324 w2432 s3244 s1332 w5163 s3251 c6371 s7183 s5171 w8391 w91a3 w7191 s5644 sa583 w2406 c0423"]];
/* ---------- progresso: estrelas e a última ponte montada em cada fase ---------- */
const CHAVE='pula-pipo-ponte',D={e:[],p:{},m:0};try{const o=JSON.parse(localStorage.getItem(CHAVE));if(o){if(Array.isArray(o.e))D.e=FASES.map((_,i)=>clamp(+o.e[i]||0,0,3));if(o.p&&typeof o.p=='object')D.p=o.p;D.m=clamp(+o.m||0,0,FASES.length-1)}}catch{}
const grava=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(D))}catch{}};
const decod=s=>s?s.split(' ').map(c=>[c[0],parseInt(c[1],36),+c[2]-4,parseInt(c[3],36),+c[4]-4]):[],codif=L=>L.map(v=>v[0]+v[1].toString(36)+(v[2]+4)+v[3].toString(36)+(v[4]+4)).join(' ');
FASES.forEach((f,i)=>{const[b,s]=SOL[i];f.sol=s;f.e3=Math.ceil(b*1.22/10)*10;f.e2=Math.ceil(b*1.7/10)*10;f.orc=Math.ceil(b*2.5/10)*10});
const aberto=i=>i==0||D.e[i-1]>0,somaE=()=>D.e.reduce((a,b)=>a+(b||0),0);
const LUG=[['#7cc9f5','#e6f8ff','#9fd3a4','#5cc24a','#a8713d','#2f9ac0','#135a86'],['#ffb36b','#ffe9bd','#dfa066','#e9bd62','#c07f45','#3aa7a0','#1a6470'],['#8fb8ea','#f0f8ff','#b9d3ee','#ffffff','#7f9cc4','#4f8fc8','#274f8e'],['#ff9fd0','#fff0c9','#f5b4dc','#ff7fc0','#a8643c','#b07af0','#6a3ab8'],['#4a1230','#e0603a','#6a2038','#5a4048','#33202c','#ff8a2e','#c9301a']];
/* ---------- montar ---------- */
let C=30,Y0=300;const X=x=>(x-J.f.g/2)*C,Y=y=>Y0+y*C,PAINEL=150;
function mede(){const f=J.f;if(!f)return;if(J.demo){C=34;Y0=H*.46;return}const a=topo()+66,b=H-PAINEL;C=Math.min((Math.min(W,1000))/(f.g+4.5),(b-a)/7.9,62);Y0=a+4.3*C+Math.max(0,(b-a-7.9*C)*.42)}
const firme=(x,y)=>J.f.an.some(a=>a[0]==x&&a[1]==y),temNo=(x,y)=>firme(x,y)||J.L.some(v=>v[1]==x&&v[2]==y||v[3]==x&&v[4]==y);
const podeNo=(x,y)=>{const f=J.f;return x>=0&&x<=f.g&&y>=-4&&y<=3&&(firme(x,y)||!(x==0&&y>0||x==f.g&&y>f.d))&&!(f.z&&x>f.z[0]&&x<f.z[2]&&y>f.z[1])};
const cruza=(z,a,b,c,d)=>{for(let i=0;i<=24;i++){const x=a+(c-a)*i/24,y=b+(d-b)*i/24;if(x>z[0]&&x<z[2]&&y>z[1]&&y<z[3])return true}return false};
const podeV=(a,b,c,d,m)=>{const l=Math.hypot(c-a,d-b);return l>0&&l<=MAT[m].max&&podeNo(c,d)&&!(J.f.z&&cruza(J.f.z,a,b,c,d))};
/* dica: falta() = peças do desenho que ainda não estão lá (com o material certo); sobra() = peças fora do desenho */
const mesma=(u,v)=>u[1]==v[1]&&u[2]==v[2]&&u[3]==v[3]&&u[4]==v[4]||u[1]==v[3]&&u[2]==v[4]&&u[3]==v[1]&&u[4]==v[2];
const falta=()=>decod(J.f.sol).filter(s=>!J.L.some(v=>v[0]==s[0]&&mesma(v,s))),sobra=()=>{const q=decod(J.f.sol);return J.L.filter(v=>!q.some(s=>mesma(v,s)))};
const pecas=n=>n+(n>1?' peças':' peça');
function ima(de,x,y){if(!J.dica)return null;let m=null,md=1.05;for(const s of falta())for(const[a,b,c,d]of[[s[1],s[2],s[3],s[4]],[s[3],s[4],s[1],s[2]]]){if(a!=de[0]||b!=de[1])continue;const q=Math.hypot(c-x,d-y);if(q<md){md=q;m=[c,d,s[0]]}}return m}
function monta1(){guarda();J.L=decod(J.f.sol);J.dica=0;J.pen=2;J.ruim=-1;J.sel=J.de=null;Som.fx('libera');vibra([12,20,12]);recado('Ponte montada!','Toque em Testar. Assim vale 1 estrela')}
/* ponto da grade mais perto do dedo que a peça alcança */
function mira(de,x,y){const im=ima(de,x,y);if(im){J.mat=im[2];return[im[0],im[1]]}let m=null,md=1e9;const R=Math.ceil(MAT[J.mat].max);for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const a=de[0]+i,b=de[1]+j;if(!podeV(de[0],de[1],a,b,J.mat))continue;const d=Math.hypot(a-x,b-y)-(temNo(a,b)?.16:0);if(d<md){md=d;m=[a,b]}}return m}
const acha=(x,y,r=.62)=>{let m=null,md=r;const P=[...J.f.an,...J.L.flatMap(v=>[[v[1],v[2]],[v[3],v[4]]])];for(const p of P){const d=Math.hypot(p[0]-x,p[1]-y);if(d<md){md=d;m=p}}return m&&[...m]};
/* recado curto logo abaixo da barra de dinheiro, sem cobrir a ponte */
const recado=(a,b)=>{J.rc=[a,b];J.rt=3.2};
const guarda=()=>{J.hist.push(codif(J.L));if(J.hist.length>60)J.hist.shift()};
function poe(a,b){const i=J.L.findIndex(v=>v[1]==a[0]&&v[2]==a[1]&&v[3]==b[0]&&v[4]==b[1]||v[3]==a[0]&&v[4]==a[1]&&v[1]==b[0]&&v[2]==b[1]),n=[J.mat,...a,...b];if(i>=0&&J.L[i][0]==J.mat)return 1;const c=custo(J.L)-(i>=0?custoV(J.L[i]):0)+custoV(n);
  if(c>J.f.orc){recado('Acabou o dinheiro','Apague alguma peça');Som.fx('nega');J.semG=.5;return 0}guarda();if(i>=0)J.L.splice(i,1);J.L.push(n);J.ruim=-1;Som.fx('gruda');vibra(7);puff(X(b[0]),Y(b[1]),4,'#fff',70);return 1}
function apaga(x,y){let m=-1,md=.42;J.L.forEach((v,i)=>{const ex=v[3]-v[1],ey=v[4]-v[2],t=clamp(((x-v[1])*ex+(y-v[2])*ey)/(ex*ex+ey*ey),.12,.88),d=Math.hypot(v[1]+ex*t-x,v[2]+ey*t-y);if(d<md){md=d;m=i}});if(m<0)return 0;guarda();const v=J.L.splice(m,1)[0];J.ruim=-1;Som.fx('toque');vibra(8);puff(X((v[1]+v[3])/2),Y((v[2]+v[4])/2),6,'#ffd9a0',90);return 1}
function abreF(i){D.m=i;grava();const f=FASES[i];Object.assign(J,{tela:'monta',m:i,f,L:decod(D.p[i]),hist:[],mat:'r',de:null,sel:null,cur:null,w:null,fimL:0,ruim:-1,falhas:0,dica:i==0&&!D.e[0]?1:0,pen:0,est:0,pp:0,ca:[],per:0,guardou:0,rec0:0,vel:1,semG:0,rt:0,amigo:Object.keys(CHARS).filter(c=>c!=S.ch)[i%5],apg:0});$('hp').textContent=0;$('m').textContent=i+1;placar(0,0);mede();if(i==0&&!D.e[0]&&!J.L.length)recado('Una os pontos amarelos','Arraste de um ponto ao outro')}
function testa(){if(!J.L.some(v=>v[0]=='r')){recado('Falta a estrada','O carro precisa de uma pista');return Som.fx('nega')}D.p[J.m]=codif(J.L);grava();J.w=mundo(J.f,J.L);J.tela='roda';J.ac=0;J.ca=[];J.sel=J.de=null;J.fimL=0;J.nq=0;Som.fx('pronto')}
function volta2(){J.ruim=J.w?J.w.pri:-1;J.tela='monta';J.w=null;J.fimL=0;J.ca=[];Som.motor?.(0)}
function venceu(){const c=custo(J.L),e=c<=J.f.e3?3:c<=J.f.e2?2:1;J.est=J.pen==2?1:J.pen?Math.min(2,e):e;const a=D.e[J.m]||0,n=Math.max(0,J.est-a);J.novo=!a;D.e[J.m]=Math.max(a,J.est);J.pp=1+3*n;J.per+=J.pp;$('hp').textContent=J.per;J.pts=D.e.filter(Boolean).length;grava();guardaJ();J.guardou=0;J.per=0;J.pts=0;Som.fx('vence');vibra([30,40,60])}
/* ---------- desenho ---------- */
const TINTA={r:['#4b5270','#8b93b3'],w:['#c98f55','#7a4a24'],s:['#aebbd6','#4a5a80'],c:['#e8cf9a','#8a6a34']};
function peca(t,x1,y1,x2,y2,e,z=1){const l=Math.hypot(x2-x1,y2-y1),k=C/34*z;g.save();g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));const cor=e!=null?(e<.5?mixc('#35c96a','#ffc62e',e*2):mixc('#ffc62e','#ff3b4a',e*2-1)):TINTA[t][0];
  if(t=='r'){const h=Math.max(5,9*k);caixa(-2*k,-h/2,l+4*k,h,h*.35,e!=null?mixc(cor,'#3a4060',.45):cor,E0,Math.max(1.2,1.8*k));g.fillStyle='#ffe27a';for(let i=l*.12;i<l*.95;i+=9*k)g.fillRect(i,-h*.12,4.6*k,h*.22)}
  else if(t=='c'){g.lineCap='round';g.strokeStyle=E0;g.lineWidth=4.2*k;g.beginPath();g.moveTo(0,0);g.lineTo(l,0);g.stroke();g.strokeStyle=cor;g.lineWidth=2.4*k;g.stroke()}
  else{const h=Math.max(4,(t=='s'?6:6.5)*k);caixa(0,-h/2,l,h,t=='s'?1:h*.3,cor,E0,Math.max(1.1,1.6*k));g.fillStyle=e!=null?'#ffffff55':t=='s'?'#eef3ff':'#e6b57c';g.fillRect(2*k,-h*.28,l-4*k,h*.2);if(t=='s')for(let i=9*k;i<l-4*k;i+=10*k)disc(g,i,h*.1,1*k,'#4a5a80')}g.restore()}
const pontoD=(x,y,f,z=1)=>{const r=Math.max(3.4,C*.13)*z;disc(g,x,y,f?r*1.35:r,f?'#ffc62e':'#fff',E0,Math.max(1.3,C*.045));if(f)disc(g,x,y,r*.45,E0)};
function lugar(){const f=J.f,T=LUG[f.c],E=M_();ceuJ(T[0],T[1]);const yA=Y(AGUA);if(f.c<4)disc(g,E+PW*.3,Y0-C*5.2,C*.8,'#fff6c8cc');for(let i=0;i<5;i++)nuvem(mod(i*220+G.t*5,W+200)-100,Y0-C*(4.1+i%3*1.2),.6+i%2*.3,f.c==4?'#8a4a50':'#ffffff',T[1]);
  for(const[h,c,k]of[[3.1,mixc(T[2],T[1],.5),1.7],[1.9,T[2],2.9]]){g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+14;x+=14)g.lineTo(x,yA-C*h*(.55+.3*Math.sin(x/C/k+f.g)+.15*Math.sin(x/C*1.3)));g.lineTo(W,H);g.fill()}
  /* água (ou lava) */g.fillStyle=grad(yA,H,T[5],T[6]);g.fillRect(0,yA,W,H-yA);g.fillStyle='#ffffff3a';for(let i=0;i<14;i++)g.fillRect(mod(i*83+G.t*(8+i%3*5),W+90)-60,yA+8+i*i*1.5,30+i*3,2.2);g.strokeStyle='#ffffff99';g.lineWidth=2.5;g.beginPath();for(let x=0;x<=W+8;x+=8)g.lineTo(x,yA+Math.sin(x/19+G.t*2.4)*2);g.stroke();
  if(f.c<4){for(let i=0;i<4;i++){const s=i%2?1:-1;KIT.peixe(mod(i*190+s*G.t*(14+i*4),W+120)-60-E,yA+34+i*23,8+i%3*3,KIT.CORES[i+1],s)}}else for(let i=0;i<9;i++){const u=mod(G.t*.5+i*.37,1);disc(g,mod(i*97,W),yA+30-u*26,(1-u)*6+1,'#ffe27a')}
  /* barco no caminho proibido */if(f.z){const[a,b,c]=f.z,x=E+X((a+c)/2)+Math.sin(G.t*.5)*C*.3,y=yA+Math.sin(G.t*1.7)*2;if(J.tela=='monta'){g.fillStyle='#ff4f5d26';g.fillRect(E+X(a),Y(b),X(c)-X(a),yA-Y(b));g.strokeStyle='#ff4f5dcc';g.lineWidth=2;g.setLineDash([7,6]);g.strokeRect(E+X(a),Y(b),X(c)-X(a),yA-Y(b));g.setLineDash([])}
    const k=C/30;g.save();g.translate(x,y);g.scale(k,k);poli(g,[[-34,-10],[34,-10],[25,8],[-27,8]],'#e8434f',E0,2);g.fillStyle='#fff';g.fillRect(-30,-7,58,3);caixa(-16,-25,26,15,3,'#fff',E0,2);disc(g,-8,-17,3.4,'#8fd8ff',E0,1.2);disc(g,3,-17,3.4,'#8fd8ff',E0,1.2);caixa(-7,-37,8,12,2,'#ffc62e',E0,1.8);g.restore()}
  /* pedras e torres que seguram pontos firmes */
  for(const[x,y]of f.an){if(x>0&&x<f.g&&y>0){const px=E+X(x),t=Y(y);poli(g,[[px-C*.34,t],[px+C*.34,t],[px+C*.62,yA+C*.7],[px-C*.62,yA+C*.7]],grad(t,yA,cla(T[4],.25),T[4]),E0,2);g.fillStyle=T[3];g.beginPath();g.ellipse(px,t,C*.4,C*.13,0,0,TAU);g.fill();g.strokeStyle=E0;g.lineWidth=1.6;g.stroke()}
    else if(x>0&&x<f.g&&y<0){const px=E+X(x),t=Y(y);poli(g,[[px-C*.9,t-C*9],[px+C*.9,t-C*9],[px+C*.3,t-C*.2],[px,t+C*.1],[px-C*.3,t-C*.2]],grad(t-C*5,t,T[4],cla(T[4],.3)),E0,2);poli(g,[[px-C*.38,t-C*1.1],[px+C*.38,t-C*1.1],[px+C*.14,t-C*.75],[px-C*.1,t-C*.85]],T[3])}
    else if(y<0){const s=x?1:-1,px=E+X(x),b=Y(x?f.d:0);caixa(px-C*.13,Y(y)-C*.2,C*.26,b-Y(y)+C*.3,3,'#8a5a30',E0,2);if(y==-4||y==-3)poli(g,[[px,Y(y)-C*.2],[px+s*C*.75,Y(y)-C*.5],[px,Y(y)-C*.8]],'#ff5f6d',E0,1.5),caixa(px-1.5,Y(y)-C*.9,3,C*.75,1,'#8a5a30',null)}}
  /* margens */
  for(const[a,y,s]of[[0,0,-1],[f.g,f.d,1]]){const x=E+X(a),b=s<0?-20:W+20,t=Y(y);poli(g,[[b,t],[x,t],[x-s*0,H+20],[b,H+20]],grad(t,yA+C*2,T[4],esc(T[4],.35)),E0,2.4);for(let i=0;i<7;i++)oval(g,x+s*C*(.35+mod(i*.73,1.5)),t+C*(.8+i*.62),C*.2,C*.09,'#00000024');g.fillStyle=T[3];g.fillRect(Math.min(x,b),t-C*.02,Math.abs(x-b),C*.3);g.fillStyle=esc(T[3],.25);g.fillRect(Math.min(x,b),t+C*.25,Math.abs(x-b),C*.08);g.strokeStyle=E0;g.lineWidth=2.2;g.beginPath();g.moveTo(x,t+C*.33);g.lineTo(x,t);g.lineTo(b,t);g.stroke()}}
function gente(){const f=J.f,E=M_(),z=C/34,y=Y(f.d),fe=J.w?.fim=='ok',x=X(f.g+(J.demo?1.5:1.1));/* amigo esperando com a bandeira */caixa(E+x+C*.34,y-C*1.7,3,C*1.7,1,'#8a5a30',E0,1);poli(g,[[E+x+C*.4,y-C*1.7],[E+x+C*1.05,y-C*1.48],[E+x+C*.4,y-C*1.25]],'#35c96a',E0,1.5);const a=J.demo?'caco':J.amigo;boneco(g,a,Object.keys(CHARS[a].cores)[0],E+x,y-C*.5-(fe?Math.abs(Math.sin(G.t*8))*C*.35:0),.46*z,G.t,{frente:1,p:fe?-.8:0,wave:1,lx:-.9,ly:.1,noite:0})}
function carroD(wx){const[a,b]=wx,E=M_(),x1=X(a.x),y1=Y(a.y),x2=X(b.x),y2=Y(b.y),an=Math.atan2(y2-y1,x2-x1),k=C*EIXO/54,ar=a.ch||b.ch?0:1;g.save();g.translate(E+(x1+x2)/2,(y1+y2)/2);g.scale(k,k);g.rotate(an);g.translate(0,-13);
  if(J.f.pe>3){/* carga pesada atrás do banco */caixa(-46,-34,23,20,2,'#c98f55',E0,2);g.strokeStyle='#7a4a24';g.lineWidth=2.4;g.beginPath();g.moveTo(-44,-32);g.lineTo(-25,-16);g.moveTo(-25,-32);g.lineTo(-44,-16);g.stroke();caixa(-43,-51,18,17,2,'#8f9bb8',E0,2);tx(J.f.pe+'t',-34,-42,9,'#fff',2.5)}
  CARRO.corpo({ar,a:an,va:0,cor:J.f.pe>3?'#3a7bff':'#f4353f'});g.restore();for(const r of wx)CARRO.roda(X(r.x),Y(r.y),r.r,C*RR/13)}
function pinta(){const E=M_(),f=J.f,w=J.w;mede();lugar();
  if(w){const ord=['c','w','s','r'],q=1/720*0;for(const t of ord){if(t=='r')gente();for(const b of w.B)if(b.t==t&&!b.q)peca(t,E+X(b.a.x),Y(b.a.y),E+X(b.b.x),Y(b.b.y),J.demo?null:Math.min(1,b.s))}for(const n of w.N)if(n.fix||w.B.some(b=>!b.q&&(b.a==n||b.b==n)))pontoD(E+X(n.x),Y(n.y),n.fix,.8);for(const c of J.ca){g.globalAlpha=clamp(c.l,0,1);g.save();g.translate(E+X(c.x),Y(c.y));g.rotate(c.a);peca(c.t,-c.c*C/2,0,c.c*C/2,0,null);g.restore()}g.globalAlpha=1;carroD(w.W)}
  else{/* grade */for(let x=0;x<=f.g;x++)for(let y=-4;y<=3;y++)if(podeNo(x,y))disc(g,E+X(x),Y(y),Math.max(1.3,C*.045),f.c==4||f.c==1?'#ffffffaa':'#07143c55');gente();
    if(J.dica){/* o que falta aparece transparente, já com a cara do material; o que sobra fica marcado em vermelho */const fa=falta();for(const v of fa){const P=[E+X(v[1]),Y(v[2]),E+X(v[3]),Y(v[4])];g.globalAlpha=.42+.16*Math.sin(G.t*4);peca(v[0],...P,null);g.globalAlpha=.95;g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([5,6]);g.beginPath();g.moveTo(P[0],P[1]);g.lineTo(P[2],P[3]);g.stroke();g.setLineDash([])}for(const v of fa)for(const[x,y]of[[v[1],v[2]],[v[3],v[4]]])disc(g,E+X(x),Y(y),C*.12,'#fff',E0,1.3);g.globalAlpha=1;for(const v of sobra()){g.strokeStyle='#ff3b4a88';g.lineWidth=C*.5;g.lineCap='round';g.beginPath();g.moveTo(E+X(v[1]),Y(v[2]));g.lineTo(E+X(v[3]),Y(v[4]));g.stroke()}}
    for(const t of['c','w','s','r'])J.L.forEach((v,i)=>{if(v[0]!=t)return;if(i==J.ruim){g.strokeStyle='#ff3b4a';g.lineWidth=C*.5;g.lineCap='round';g.globalAlpha=.35+.25*Math.sin(G.t*7);g.beginPath();g.moveTo(E+X(v[1]),Y(v[2]));g.lineTo(E+X(v[3]),Y(v[4]));g.stroke();g.globalAlpha=1}peca(t,E+X(v[1]),Y(v[2]),E+X(v[3]),Y(v[4]),null)});
    const o=J.de||J.sel;if(o&&!J.apg){const R=Math.ceil(MAT[J.mat].max);for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(podeV(o[0],o[1],o[0]+i,o[1]+j,J.mat))disc(g,E+X(o[0]+i),Y(o[1]+j),Math.max(2.6,C*.1),'#ffffffdd',E0,1)}
    if(J.de&&J.alvo){peca(J.mat,E+X(J.de[0]),Y(J.de[1]),E+X(J.alvo[0]),Y(J.alvo[1]),null);disc(g,E+X(J.alvo[0]),Y(J.alvo[1]),C*.36,null,'#fff',2.5)}
    const P=new Set();for(const v of J.L){P.add(pt(v[1],v[2]));P.add(pt(v[3],v[4]))}for(const k of P){const[x,y]=k.split(',').map(Number);if(!firme(x,y))pontoD(E+X(x),Y(y),0)}for(const[x,y]of f.an)pontoD(E+X(x),Y(y),1,1+(J.L.length?0:.18*Math.sin(G.t*5)));if(o)disc(g,E+X(o[0]),Y(o[1]),C*.3,null,'#ffe27a',3);
    carroD([0,1].map(i=>({x:-1.75+i*EIXO,y:-RR,r:0,ch:1})))}
  if(J.demo)return;if(J.fimL)return pintaFim();barra();if(J.dica&&J.tela=='monta'&&!(J.rt>0)){const n=falta().length,s=sobra().length,t=n?'Dica: '+(n>1?'faltam ':'falta ')+pecas(n)+(s?', apague as vermelhas':''):s?'Apague as peças em vermelho':'Tudo no lugar. Pode testar!';g.font='400 14px "Lilita One",sans-serif';const l=g.measureText(t).width+28;caixa(E-l/2,topo()+66,l,28,13,n||s?'#07143cdd':'#1f8a48','#fff',2);tx(t,E,topo()+81,14,'#fff',0)}
  if(J.rt>0){const y=topo()+78;g.globalAlpha=clamp(J.rt*2,0,1);g.font='400 15px "Lilita One",sans-serif';const l=Math.max(g.measureText(J.rc[0]).width,g.measureText(J.rc[1]).width*.87)+34;caixa(E-l/2,y-14,l,44,13,'#07143cdd','#fff',2);tx(J.rc[0],E,y+1,15,'#ffe27a',0);tx(J.rc[1],E,y+18,12.5,'#fff',0);g.globalAlpha=1}if(J.tela=='monta')painel();else{const b=(x,a,c,s,fn)=>{relevo(E+x,H-66,a,44,c);tx(s,E+x+a/2,H-43,18);bot(x,H-70,a,54,fn)};b(-PW/2+10,PW/2-15,'#ff8a2e','Ajustar',()=>{Som.fx('toque');volta2()});b(5,PW/2-15,'#3a7bff',J.vel>1?'Rápido 3x':'Normal 1x',()=>{J.vel=J.vel>1?1:3;Som.fx('toque')})}}
/* dinheiro: as marcas mostram até onde vale cada estrela */
function barra(){const E=M_(),f=J.f,c=custo(J.L),y=topo()+10,l=Math.min(PW-36,380),k=l/f.orc,e=c<=f.e3?3:c<=f.e2?2:1,tre=J.semG>0?Math.sin(G.t*50)*4:0;tx(J.m+1+'. '+f.n,E,y+2,17);caixa(E-l/2+tre,y+18,l,16,8,'#07143ccc','#fff',2);if(c)caixa(E-l/2+3+tre,y+21,Math.max(8,(l-6)*Math.min(1,c/f.orc)),10,5,e==3?'#35c96a':e==2?'#ffc62e':'#ff7a4a',null);
  for(const[v,n]of[[f.e3,3],[f.e2,2],[f.orc,1]]){const x=E-l/2+v*k-(n==1?9:0);g.fillStyle='#fff';if(n>1)g.fillRect(x-1,y+17,2.4,18);for(let i=0;i<n;i++)estrela(x+(i-(n-1)/2)*11,y+44,6.5,c<=v)}tx('$ '+c,E-l/2+(c>f.orc*.16?6:0)+tre,y+45,13.5,'#fff',4,'left')}
const relevo=(x,y,w,h,c,on=1)=>{const r=Math.min(14,h*.26);caixa(x,y+4,w,h,r,esc(c,.5),E0,2);caixa(x,y,w,h,r,grad(y,y+h,cla(c,on?.3:.1),c),E0,2);g.globalAlpha*=.35;caixa(x+6,y+3.5,w-12,3.5,2,'#fff',null);g.globalAlpha=1};
const estrela=(x,y,r,cheia,c='#ffc62e')=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;P.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poli(g,P,cheia?c:'#07143c77',cheia?esc(c,.45):'#07143c',1.5)};
const bot=(x,y,w,h,f)=>J.bt.push({x,y,w,h,f});
function painel(){const E=M_(),f=J.f,ms=[...f.t],n=ms.length+1,y=H-PAINEL+4,pw=(PW-16)/n;g.fillStyle='#07143cd0';g.beginPath();g.roundRect(E-PW/2,y-8,PW,PAINEL+20,18);g.fill();
  [...ms,'x'].forEach((m,i)=>{const on=m=='x'?J.apg:!J.apg&&J.mat==m,x=-PW/2+8+i*pw,w=pw-6;caixa(E+x+3,y,w,58,12,on?'#fff':'#dfe8ffd0',on?'#ff8a2e':E0,on?4:2);const cx=E+x+3+w/2;if(m=='x'){g.save();g.translate(cx,y+19);g.rotate(-.5);caixa(-15,-8,30,16,4,'#ff8fb0',E0,2);caixa(-15,-8,12,16,4,'#5a9bff',E0,2);g.restore();tx('Apagar',cx,y+44,12.5,E0,0)}else{const c0=C;C=34;peca(m,cx-w*.32,y+17,cx+w*.32,y+17,null);C=c0;tx(MAT[m].n,cx,y+34,12.5,E0,0);tx('$ '+MAT[m].p,cx,y+48.5,11.5,'#3a5aa8',0)}
    bot(x,y-4,pw,66,()=>{if(m=='x')J.apg=1;else{J.apg=0;J.mat=m;if(m=='c'&&!J.viuC){J.viuC=1;recado('Corda','Só puxa, não empurra. Prenda por cima!')}if(m=='s'&&!J.viuS){J.viuS=1;recado('Aço','Aguenta mais que o dobro, mas é caro')}}J.sel=null;Som.fx('toque')})});
  const b=(x,w,c,s,z,on,fn)=>{relevo(E+x,y+70,w,44,c,on);tx(s,E+x+w/2,y+92.5,z);bot(x,y+66,w,56,fn)},u=(PW-16)/10;
  b(-PW/2+8,u*2.1,'#5a6fb0','Desfazer',13,J.hist.length,()=>{if(!J.hist.length)return Som.fx('nega');J.L=decod(J.hist.pop());J.sel=null;J.ruim=-1;Som.fx('toque')});
  b(-PW/2+8+u*2.2,u*1.8,'#5a6fb0','Limpar',13,J.L.length,()=>{if(!J.L.length)return Som.fx('nega');guarda();J.L=[];J.sel=null;J.ruim=-1;Som.fx('quebra')});
  b(-PW/2+8+u*4.1,u*1.7,J.dica?'#ff8a2e':'#8f5bef',J.dica?'Montar':'Dica',J.dica?13:14,1,()=>{if(J.dica)return monta1();J.dica=1;Som.fx('toque');if(J.m){J.pen=Math.max(1,J.pen);recado('Siga o tracejado','Com a dica, vale até 2 estrelas')}});
  b(-PW/2+8+u*5.9,u*4.1,'#2fae5a','Testar!',21,1,testa)}
function pintaFim(){const E=M_(),t=J.fimL,ok=J.w.fim=='ok';if(t<(ok?1:1.1))return;const k=Math.min(1,(t-(ok?1:1.1))*3.5),w=Math.min(PW-36,390),h=ok?268:236,y=H*.5-h/2+(1-k)*40;g.fillStyle='#07143c77';g.fillRect(0,0,W,H);g.globalAlpha=k;caixa(E-w/2,y,w,h,22,ok?'#fff8e0':'#eef2ff',E0,3.5);g.globalAlpha=1;tx(ok?'Passou!':J.w.fim=='preso'?'O carro ficou preso':'A ponte não aguentou',E,y+34,ok?30:23,ok?'#ffc62e':'#ff7a8a',6.5);
  const b=(x,yy,a,c,s,f)=>{relevo(E+x,yy,a,40,c);tx(s,E+x+a/2,yy+20,16);bot(x,yy-4,a,50,f)},L=-w/2+16,T=w-32;
  if(ok){for(let i=0;i<3;i++){const q=clamp((t-1.2-i*.25)*4,0,1);estrela(E+(i-1)*58,y+88,24,0);if(q&&i<J.est)estrela(E+(i-1)*58,y+88,24*(1.5-.5*q),1)}tx('Gastou $ '+custo(J.L)+(J.est<3?J.pen&&custo(J.L)<=J.f.e3?'. Sem a dica, vale 3 estrelas':'. Com até $ '+J.f.e3+', são 3 estrelas':'. Ponte perfeita!'),E,y+127,12.5,'#4a5270',0);g.drawImage(perolaS(0),E-28,y+139,22,22);tx('+'+J.pp,E+12,y+151,17,'#3a5aa8',0);
    const pr=J.m<FASES.length-1;b(L,y+h-102,T,'#2fae5a',pr?'Próxima ponte':'Ver as fases',()=>{Som.fx('toque');pr?abreF(J.m+1):(J.tela='fases',J.fimL=0,J.w=null,J.f=null)});b(L,y+h-52,T/2-4,'#ff8a2e','Melhorar',()=>{Som.fx('toque');volta2();J.guardou=0});b(L+T/2+4,y+h-52,T/2-4,'#3a7bff','Fases',()=>{Som.fx('toque');J.tela='fases';J.fimL=0;J.w=null;J.f=null})}
  else{tx(J.dica&&falta().length?'Da dica, '+(falta().length>1?'faltaram ':'faltou ')+pecas(falta().length):J.w.fim=='preso'?'Deixe a pista mais lisa e sem buracos':'A primeira peça que quebrou fica em vermelho',E,y+68,12.8,'#4a5270',0);tx(['Triângulos deixam a ponte firme','Ligue a pista aos pontos amarelos','Divida o peso em mais peças'][J.falhas%3],E,y+92,15,E0,0);b(L,y+h-112,T,'#ff8a2e','Ajustar a ponte',()=>{Som.fx('toque');volta2()});b(L,y+h-58,T/2-4,'#8f5bef','Ver dica',()=>{volta2();J.dica=1;if(J.m)J.pen=Math.max(1,J.pen);Som.fx('toque')});b(L+T/2+4,y+h-58,T/2-4,'#3a7bff','Fases',()=>{Som.fx('toque');J.tela='fases';J.fimL=0;J.w=null;J.f=null})}}
function pintaFases(){const E=M_();g.fillStyle=grad(0,H,'#3f9fe0','#1b4f96');g.fillRect(0,0,W,H);for(let i=0;i<6;i++)nuvem(mod(i*230+G.t*6,W+200)-100,60+i%3*210,.9+i%2*.4,'#ffffff','#bfe0ff');g.fillStyle='#07143c33';g.fillRect(0,0,W,H);tx('Escolha a ponte',E+36,34,21,'#fff',6);estrela(E+10,64,9,1);tx(somaE()+' de '+FASES.length*3,E+52,65,15,'#ffe27a',4);
  const nc=3,w=(PW-16)/nc,hh=Math.min(128,(H-112)/5);FASES.forEach((f,i)=>{const x=-PW/2+8+i%nc*w,y=104+fl(i/nc)*hh,a=w-7,h=hh-10,ok=aberto(i),T=LUG[f.c];relevo(E+x+3,y,a,h-2,ok?'#f4f7ff':'#6a7aa8',1);const ph=h-44,px=E+x+9,pw=a-12;g.save();g.beginPath();g.roundRect(px,y+6,pw,ph,7);g.clip();g.fillStyle=ok?T[0]:'#55638c';g.fillRect(px,y+6,pw,ph);const m=y+6+ph*.55,b=pw*.24*(1.25-f.g/20),dy=f.d*ph*.07;g.fillStyle=ok?T[5]:'#3a4672';g.fillRect(px,y+6+ph*.82,pw,ph);g.fillStyle=ok?T[4]:'#4a5682';g.fillRect(px,m,b,ph);g.fillRect(px+pw-b,m+dy,b,ph);g.fillStyle=ok?T[3]:'#6a7aa8';g.fillRect(px,m,b,4);g.fillRect(px+pw-b,m+dy,b,4);
    for(const q of f.an)if(ok)disc(g,px+b+(pw-2*b)*q[0]/f.g,m+q[1]*ph*.09,2.6,'#ffc62e',E0,1);if(D.e[i]){g.strokeStyle='#4b5270';g.lineWidth=4;g.beginPath();g.moveTo(px+b,m+1);g.lineTo(px+pw-b,m+dy+1);g.stroke()}g.restore();g.beginPath();g.roundRect(px,y+6,pw,ph,7);g.strokeStyle=i==D.m&&ok?'#ff8a2e':E0;g.lineWidth=i==D.m&&ok?3:1.6;g.stroke();
    tx(i+1+'. '+f.n,E+x+3+a/2,y+h-28,Math.min(12.5,a/(f.n.length+4)*1.85),ok?E0:'#dfe5f6',0);if(ok)for(let n=0;n<3;n++)estrela(E+x+3+a/2+(n-1)*17,y+h-13,7,n<(D.e[i]||0));else{caixa(E+x+a/2-4,y+h-18,14,11,2.5,'#fff',null);g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.arc(E+x+a/2+3,y+h-18,4.4,Math.PI,0);g.stroke()}
    bot(x,y,w,h,()=>{if(!ok){aviso('Bloqueada','Termine a ponte '+i+' primeiro');return Som.fx('nega')}Som.fx('toque');abreF(i)})})}
/* ---------- controles ---------- */
let refaz=0;document.addEventListener('click',e=>{refaz=e.target.closest?.('#rei')&&J.id=='ponte'&&J.f?1:0},true);
const cel=(x,y)=>[x/C+J.f.g/2,(y-Y0)/C];
KIT.regista({ponte:{n:'Ponte Maluca',r:'Construa e atravesse',u:'ponte pronta',us:'pontes prontas',d:'',df:'',clima:'floresta',ch:['pipo','azul'],
  ini(){J.bt=[];if(refaz&&J.f&&!J.demo){refaz=0;return abreF(J.m)}refaz=0;Object.assign(J,{tela:'fases',f:null,w:null,fimL:0,L:[],hist:[],ca:[],de:null,sel:null,semG:0})},
  desce(x,y){J.de=null;for(let i=J.bt.length-1;i>=0;i--){const b=J.bt[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return b.f()}if(J.tela!='monta'||y>H-PAINEL-4)return;const[a,b]=cel(x,y);J.ris=J.apg;if(J.apg){apaga(a,b);return}
    const n=acha(a,b);J.ini0=[x,y];J.mexeu=0;if(J.sel){const t=n||mira(J.sel,a,b);if(t&&(t[0]!=J.sel[0]||t[1]!=J.sel[1])&&podeV(J.sel[0],J.sel[1],t[0],t[1],J.mat)&&Math.hypot(t[0]-a,t[1]-b)<.75){if(poe(J.sel,t))J.sel=t;J.de=J.sel;J.alvo=null;J.foi=1;return}}
    J.foi=0;if(n){J.de=n;J.alvo=null}else{J.sel=null;if(a>-.3&&a<J.f.g+.3&&b>-4.5&&b<3.4)recado('Comece num ponto','Arraste a partir de um ponto amarelo ou branco')}},
  move(x,y){if(J.tela!='monta')return;const[a,b]=cel(x,y);if(J.apg){if(J.ris)apaga(a,b);return}if(!J.de)return;if(Math.hypot(x-J.ini0[0],y-J.ini0[1])>9)J.mexeu=1;if(!J.mexeu)return;const t=mira(J.de,a,b);J.alvo=t;
    /* estrada: arrastar para longe vai pondo um pedaço atrás do outro */if(J.mat=='r'&&t&&Math.hypot(a-J.de[0],b-J.de[1])>2.75&&Math.hypot(t[0]-J.de[0],t[1]-J.de[1])>=1.9){if(poe(J.de,t)){J.de=t;J.foi=1}else J.de=null;J.alvo=null}},
  solta(){if(J.tela!='monta'){J.de=null;return}J.ris=0;if(J.de){if(J.mexeu&&J.alvo){const d=J.de,t=J.alvo;poe(d,t);J.sel=null}else if(!J.mexeu&&!J.foi)J.sel=J.sel&&J.sel[0]==J.de[0]&&J.sel[1]==J.de[1]?null:J.de;else if(J.mexeu)J.sel=null}J.de=J.alvo=null},cancela(){J.de=J.alvo=null;J.ris=0},
  tecla(k){if(J.fimL)return;if(k==' '||k=='Enter'){if(J.tela=='monta')testa();else if(J.tela=='roda')volta2()}},
  passo(d){if(J.semG>0)J.semG-=d;if(J.rt>0)J.rt-=d;if(J.tela!='roda')return;const w=J.w;if(J.fimL){const a=J.fimL;J.fimL+=d;if(w.fim=='ok'&&J.fimL<4&&R()<d*7)puff((R()-.5)*PW*.8,H*(.2+R()*.3),9,KIT.sorteia(KIT.CORES),190)}
    /* passos sempre do mesmo tamanho: a mesma ponte dá sempre o mesmo resultado */
    J.ac+=d*(J.fimL?1:J.vel);while(J.ac>=1/720){J.ac-=1/720;if(w.t<26)sub(w,1/720)}Som.motor?.(J.fimL?0:w.t>.8?.4:.15);
    for(const b of w.ev){const x=(b.a.x+b.b.x)/2,y=(b.a.y+b.b.y)/2,a=Math.atan2(b.b.y-b.a.y,b.b.x-b.a.x);for(const s of[-1,1])J.ca.push({t:b.t,x:x+s*Math.cos(a)*b.l*.25,y:y+s*Math.sin(a)*b.l*.25,c:b.l*.5,a,vx:s*.5,vy:-1.4,va:s*(1+R()*2),l:2.2});if(++J.nq<9){Som.fx('quebra');puff(X(x),Y(y),7,'#ffe0b0',150);treme(.12);vibra(14)}}w.ev.length=0;
    for(const c of J.ca){c.vy+=9*d;if(c.y>AGUA){c.vy*=Math.exp(-5*d);c.vy+=-3*d}c.x+=c.vx*d;c.y+=c.vy*d;c.a+=c.va*d;c.l-=d*.7}J.ca=J.ca.filter(c=>c.l>0);
    if(w.fim&&!J.fimL){J.fimL=.001;J.vel=1;if(w.fim=='ok'){venceu()}else{J.falhas++;if(w.fim=='agua'){const r=w.W[0].y>w.W[1].y?w.W[0]:w.W[1];puff(X(r.x),Y(AGUA),26,J.f.c==4?'#ffb52e':'#dff8ff',270,500);Som.fx('splash');treme(.3);vibra([50,40,80])}else Som.fx('nega')}}},
  pinta(){J.bt=[];if(J.tela=='fases'||!J.f)return pintaFases();pinta()},
  demo(){const f={n:'',g:8,d:0,c:0,pe:3,t:'rw',an:[[0,0],[8,0],[0,2],[8,2]]},L=decod('r0424 r2444 r4464 r6484 w0412 w1224 w2432 w3244 w4452 w5264 w6472 w7284 w1232 w3252 w5272 w0624 w8664');Object.assign(J,{f,L,tela:'roda',ca:[],amigo:'caco'});J.w=mundo(f,L);for(let i=0;i<720*2.75;i++)sub(J.w,1/720);mede()}}});
globalThis.PONTE={falta,sobra,monta1,mira,D,FASES,MAT,abreF,testa,volta2,poe,decod,codif,custo,simula,mundo,sub,X,Y,mede,get C(){return C}};
})();
