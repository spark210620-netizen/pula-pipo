/* Motor do jogo e telas */
const $=i=>document.getElementById(i), R=Math.random;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LINK='https://spark210620-netizen.github.io/pula-pipo/';
const sem=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hoje=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};

/* ---------- Dados salvos no aparelho ---------- */
const KEY='pula-pipo-1';
let S={open:['pipo-azul'],ch:'pipo',cor:'azul',best:0,som:true,mus:true,per:0,ac:null,acs:[],st:{},mi:{},dia:{d:0,best:0,ok:0},viu:0,tst:0,rc:{},pres:{d:0,n:0},up:{},top:[],ras:null,rass:[],md:{d:0,v:{},ok:[]},xp:{},al:null,sen:1,mapa:-1,fig:[],vib:true,fan:true,tut:0,vol:.6,ev:{id:'',n:0},jg:{trav:0,voa:0},px:0,dan:{dif:0,mu:'polvo',at:0,r:{}}};
/* desafio de amigo: o link traz só a altura e o personagem, sempre conferidos */
const alvoOk=a=>a&&Number.isInteger(a.m)&&a.m>=10&&a.m<1e5&&Object.hasOwn(CHARS,a.ch)?{m:a.m,ch:a.ch}:null;
const SEN=[1.1,1.5,2.1],SENT=['suave','normal','rápido'];
const has=(c,k)=>S.open.includes(c+'-'+k), hasCh=c=>S.open.some(o=>o.startsWith(c+'-'));
const existe=(c,k)=>Object.hasOwn(CHARS,c)&&Object.hasOwn(CHARS[c].cores,k);
/* cada brinquedo traz um acessório que não se compra */
function brinde(ch){const a=Object.keys(ACESS).find(k=>ACESS[k].ch==ch);if(!a||S.acs.includes(a))return null;S.acs.push(a);return a}
/* fantasma: o caminho da melhor subida, guardado à parte porque é maior. p = x em milésimos da largura e y em px, a cada 1/8 s */
const PF=.125,KF='pula-pipo-fantasma';let FAN=null;
function leFan(){try{const f=JSON.parse(localStorage.getItem(KF));FAN=f&&existe(f.ch,f.cor)&&Number.isFinite(f.m)&&Array.isArray(f.p)&&f.p.length>7&&f.p.length<=9600&&f.p.every(Number.isInteger)?f:null}catch{FAN=null}}
function guardaFan(m){if(G.dia||G.tst||G.treino||m<30||FAN&&m<=FAN.m||!G.gp||G.gp.length<8)return;FAN={m,ch:S.ch,cor:S.cor,p:G.gp.slice()};try{localStorage.setItem(KF,JSON.stringify(FAN))}catch{}}
function load(o){
  if(o&&Array.isArray(o.open)){const n=v=>Number.isFinite(v)?Math.max(0,Math.floor(v)):0;
    /* a pesca contava peixes; agora conta metros, e o recorde antigo vira o de peixes */
    if(o.px===undefined)o={...o,px:o.jg?.pesca,jg:{...o.jg,pesca:0}};
    const dn=o.dan&&typeof o.dan=='object'?o.dan:{},dr={};for(const k in dn.r||{})if(MUSICAS.some(m=>[0,1,2,3].some(d=>m.id+d==k)))dr[k]={p:n(dn.r[k]?.p),e:Math.min(5,n(dn.r[k]?.e))};
    S={...S,...o,px:n(o.px),dan:{fi:typeof dn.fi=='string'?dn.fi.slice(0,12):'',ins:typeof dn.ins=='string'?dn.ins.slice(0,12):'',pal:[0,1,2,3].includes(dn.pal)?dn.pal:null,dif:[0,1,2,3].includes(dn.dif)?dn.dif:0,mu:MUSICAS.some(m=>m.id===dn.mu)?dn.mu:'polvo',at:Number.isFinite(dn.at)?clamp(Math.round(dn.at),-300,300):0,r:dr},jg:Object.fromEntries(Object.keys(JOGOS).map(k=>[k,n(o.jg?.[k])])),vib:o.vib!==false,fan:o.fan!==false,tut:o.tut?1:0,vol:typeof o.vol=='number'&&o.vol>=0&&o.vol<=1?o.vol:.6,ev:o.ev&&typeof o.ev.id=='string'?{id:o.ev.id.slice(0,24),n:n(o.ev.n)}:S.ev,st:{...o.st},mi:{...o.mi},dia:{...S.dia,...o.dia},rc:{...o.rc},up:{...o.up},xp:{...o.xp},al:alvoOk(o.al),sen:[0,1,2].includes(o.sen)?o.sen:1,mapa:Number.isInteger(o.mapa)&&MAPAS[o.mapa]?o.mapa:-1,fig:[...new Set(Array.isArray(o.fig)?o.fig:[])].filter(a=>FIGS.some(f=>f.id===a)),rass:(Array.isArray(o.rass)?o.rass:[]).filter(a=>Object.hasOwn(RASTRO,a)),md:o.md&&o.md.v&&Array.isArray(o.md.ok)?{d:o.md.d,v:{...o.md.v},ok:[...o.md.ok]}:S.md,top:(Array.isArray(o.top)?o.top:[]).filter(q=>q&&Number.isFinite(q.m)&&existe(q.c,q.k)).slice(0,5),pres:{...S.pres,...o.pres},acs:(Array.isArray(o.acs)?o.acs:[]).filter(a=>Object.hasOwn(ACESS,a)),best:n(o.best),per:n(o.per)}}
  S.open=[...new Set(['pipo-azul',...S.open])].filter(x=>{if(typeof x!='string')return false;const i=x.indexOf('-');return existe(x.slice(0,i),x.slice(i+1))});
  if(!existe(S.ch,S.cor)||!has(S.ch,S.cor)){S.ch='pipo';S.cor='azul'}
  for(const x of S.open)if(x!='pipo-azul')brinde(x.slice(0,x.indexOf('-')));
  if(!S.acs.includes(S.ac))S.ac=null;if(!S.rass.includes(S.ras))S.ras=null;
}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

/* ---------- Mundo ---------- */
const cv=$('c');let g=cv.getContext('2d');
let W=400,H=720,PW=400,K=1,dprMax=2;
function size(){
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,dprMax);
  K=Math.min(h/720,w/340);W=w/K;H=h/K;PW=Math.min(W,440);
  cv.width=Math.round(w*d);cv.height=Math.round(h*d);g.setTransform(d*K,0,0,d*K,0,0);
}
const GR=1400,JUMP=680,CARGA=8;
const G={modo:'menu',t:0,cam:0,zoom:2.5,ps:[],pe:[],en:[],it:[],co:[],tiros:[],fx:[],chefe:null,tx:0,x:0,y:0,vx:0,vy:0,top:0,ink:0,jet:0,sq:0,giro:0,noite:0,r:{},treme:0};
const alt=()=>Math.max(0,Math.round(-G.top/10));
let rd=R;
/* sorteia a altura da figurinha do cenário i */
function marca(i){const a=ZONAS[i]?.[0];G.fz=i;if(a===undefined){G.fy=-1e12;return}const b=ZONAS[i+1]?.[0]??a+700;G.fy=-(a+(b-a)*(.3+R()*.5))*10}
const novaR=()=>({per:0,ini:0,hab:0,mola:0,voo:0,chefe:0,bau:0,mosca:0});

/* O mapa nasce de uma sequência sorteada; no desafio do dia, a mesma para todo mundo */
function gera(){
  while(G.gy>G.cam-180){
    const n=clamp(-G.gy/7500,0,1),n2=clamp((-G.gy-7500)/12000,0,1),r=rd(),a=rd(),b=rd(),c=rd(),e=rd(),f=rd(),l=rd(),h=rd();
    G.gy-=(mix(60,116,n)+n2*10)*(.82+a*.3);G.np++;
    const w=mix(78,52,n)-n2*8,lim=PW/2-w/2-6,x=(b*2-1)*lim;
    const tipo=G.gy<-600&&r<.12+n*.15?'bolha':G.gy<-1000&&r<.32+n*.2+n2*.1?'move':'fixa';
    const p={x,y:G.gy,w,tipo,x0:x,f:c*TAU,sq:0,v:Math.floor(c*4),vv:1.1+n*.4+n2*.5};
    if(tipo=='fixa'&&e<.07&&G.np>4)p.mola=1;
    else if(tipo=='fixa'&&G.gy<-2600&&e<.1+.16*n+.16*n2)p.fragil=1;
    G.ps.push(p);
    if(!p.mola&&!p.fragil&&tipo=='fixa'&&G.gy<G.ui-mix(1700,3200,n)){G.ui=G.gy-f*700;G.it.push({x,y:G.gy-46,f:c*6,k:G.gy<ESP-1500&&h<.14?'portal':l<.3?'escudo':l<.55?'ima':l<.78?'ouro':'voo'})}
    else if(f<.3){const X=clamp(x+(l*2-1)*90,-lim,lim),nq=h<.66?1:h<.9?3:5;
      for(let i=0;i<nq;i++)G.pe.push(nq==5?{x:clamp(x-52+i*26,-PW/2+14,PW/2-14),y:G.gy-40-Math.sin(i/4*Math.PI)*34,f:i}:{x:X,y:G.gy-38-i*24,f:i+c})}
    if(!p.mola&&!p.fragil&&tipo=='fixa'&&G.gy<G.ub&&Math.abs(x)>lim*.55){G.ub=G.gy-3600-l*1800;G.it=G.it.filter(i=>i.y!=G.gy-46);G.it.push({x,y:G.gy-22,f:0,k:'bau'})}
    if(G.gy<G.fy){if(S.fig.includes(figId(G.fz))||G.gy<-10*(ZONAS[G.fz+1]?.[0]??1e9))marca(G.fz+1);else if(tipo=='fixa'&&!p.mola&&!p.fragil){if(R()<.6)G.it.push({x:clamp(x+(x>0?-90:90),-PW/2+26,PW/2-26),y:G.gy-80,f:0,k:'fig',z:figId(G.fz)});marca(G.fz+1)}}
    if(G.mapa==4&&!G.dia&&!G.treino&&G.gy<G.uv){G.uv=G.gy-260-R()*260;G.it.push({x:clamp(x+(x>0?-96:96),-PW/2+26,PW/2-26),y:G.gy-70,f:R()*6,k:'ev'})}
    if(G.gy<-900&&G.gy<G.uk-4200-f*1500&&c<.35){G.uk=G.gy;G.co.push({x:x>0?-lim*.55:lim*.55,y:G.gy-300,h:300,w:74})}
    const alvoC=altC(G.nc);if(-G.gy/10>alvoC){const q=CHEFES[G.nc]||CHEFES[3];G.nc++;if(!G.chefe){G.chefe={x:0,y:G.gy-60,k:q[1],n:(G.mapa&&q[1]==0?MAPAS[G.mapa].chefe:mundoEm(-G.gy)?.chefe)||q[2],hp:3,d:1,v:46+Math.min(50,G.nc*9),dor:0};G.ue=G.gy-500}}
    if(G.gy<-1000&&altC(G.nc)*10+G.gy>380&&G.gy<G.ue-mix(1000,400,n)+n2*110){G.ue=G.gy;const la=-G.gy<2600?.95:.6;let k=G.gy>MAR-60?0:G.gy>NOI?1:G.gy>ESP?2:3;if(k==0&&l<.45)k=4;if(k==3&&l<.3)k=5;if((k==1||k==2)&&l<.34)k=6;if(!(k&&k!=4&&G.gy>MAR-260))G.en.push({x:x>0?-lim*la:lim*la,y:G.gy-52,f:h*TAU,k,d:h<.5?-1:1,v:mix(34,78,n)})}
  }
}
const altC=i=>i<CHEFES.length?CHEFES[i][0]:1450+(i-3)*700;
/* lugar onde a partida começa: o escolhido no mapa ou a casa do personagem */
const mapaDe=()=>S.mapa<0?CASA[S.ch]:S.mapa;
const nomeZ=i=>G.mapa&&i<3?MAPAS[G.mapa].z[i]:ZONAS[i][1];
const climaZ=()=>Som.clima(G.zona<1?MAPAS[G.mapa].clima:G.zona<3?'ceu':G.zona<4?'noite':ZONAS[G.zona][2]||'espaco');
function feriChefe(b){
  b.hp--;b.dor=.5;Som.fx('pisa');vibra(30);puff(b.x,b.y-30,18,'#ffd84a',280);
  if(b.hp>0){b.v*=1.3;b.tt=Math.max(b.tt||0,.7);voa(b.x,b.y-60,b.hp==1?'Falta 1!':'Faltam '+b.hp+'!');return}
  G.chefe=null;G.r.chefe++;G.r.ini++;treme(.4);Som.fx('vence');climaZ();aviso('Chefão vencido!','+15 pérolas');for(const c of['#ffd257','#ff6f91','#fff'])puff(b.x,b.y,16,c,420,400,1.6);pegaPerola(b,15);
}
function volta(){if(G.tst){[S.ch,S.cor]=G.tst.de;G.tst=null}}
function testa(ch,cor){const de=[S.ch,S.cor];S.tst=hoje();save();S.ch=ch;S.cor=cor;novo(0,{de,ch,cor});aviso('Teste: '+CHARS[ch].nome,CHARS[ch].hab)}
/* treino: começa num cenário já descoberto e não conta para nada */
function treina(i){
  novo(0);const m=ZONAS[i][0]+(i>5?60:5),y=-m*10;let nc=0;while(altC(nc)<=m+20)nc++;rd=R;
  $('mao').hidden=true;Object.assign(G,{fy:-1e12,treino:i,fan:null,tutor:null,uv:-1e12,tIni:m,alvo:null,rec0:0,zona:i,nc,x:0,tx:0,y:y-30,y0:y-30,top:y-30,cam:y-H*.75,gy:y-20,ps:[{x:0,y,w:200,tipo:'fixa',x0:0,f:0,v:1,vv:1,sq:0}],pe:[],en:[],it:[],co:[],ue:y-500,ui:y-300,ub:y-1300,uk:y,uc:y-1e9});
  G.ink=CARGA;gera();hudInk();climaZ();aviso('Treino: '+nomeZ(i),REGRA[mundoEm(m*10)?.pl]||'Não vale recorde nem pérolas');
}
function novo(dia,tst){$('zona').style.top='';
  G.antes=null;$('hud').classList.remove('mini');
  volta();G.tst=tst||null;G.atv=false;
  acc=0;rd=dia?sem(hoje()):R;
  Object.assign(G,{modo:'jogo',mapa:mapaDe(),dia:!!dia,cam:Math.max(G.cam,-H*.8),t:0,x:0,y:-30,vx:0,vy:-JUMP,tx:0,top:0,ink:0,jet:0,ps:[{x:0,y:0,w:9999,tipo:'chao',sq:0}],pe:[],en:[],it:[],fx:[],gy:-20,ue:-300-rd()*700,ui:-300,np:0,ub:-1300-rd()*900,tiros:[],uk:0,nc:0,co:[],chefe:null,uc:-1500,chuva:0,pis:0,giro:0,morto:0,moved:0,noite:0,
    casco:0,esc:0,ima:0,mola5:0,plana:0,morde:0,voo:0,zip:null,zips:0,inv:0,cont:0,seq:0,seqT:0,zona:0,recOk:0,bateu:0,na:0,sub:0,treino:0,fogo:0,fogoT:2,vento:0,treme:0,r:novaR(),usou:0,gt:0,gp:[],fan:dia||tst||!S.fan?null:FAN,uv:-400,tutor:!dia&&!tst&&(G.forca||!S.tut&&!S.viu)?0:null,tutT:0,salva:0,alvo:dia||tst?null:S.al,rec0:dia?(S.dia.d==hoje()?S.dia.best:0):S.best});
  if(dia||tst)G.fy=-1e12;else marca(0);
  G.ink=Math.round(up('carga')*CARGA/4);gera();telas('hud');$('dica').textContent='Arraste o dedo para os lados';$('dica').style.opacity=S.viu>2&&G.tutor===null?0:1;$('mao').hidden=true;if(G.tutor===0)passoTut(0);$('ink').querySelector('b').textContent=CHARS[S.ch].hab;hudInk();hudPer();climaZ();Som.abafa(0);
}
const puff=(x,y,n,c,v=120,gr=0,l=1)=>{if(G.fx.length>220)return;for(let i=0;i<n;i++){const a=R()*TAU;G.fx.push({x,y,vx:Math.cos(a)*v*R(),vy:Math.sin(a)*v*R(),r:2+R()*5,l,c,gr})}};
const voa=(x,y,s,c='#fff')=>G.fx.push({x,y,vx:0,vy:-70,r:0,l:1.1,s,c});
const vibra=m=>{if(S.vib)try{navigator.vibrate?.(m)}catch{}};
const treme=v=>{if(!calm)G.treme=v};
/* recorde embaixo da pontuação: quanto é, quanto falta e uma barra que enche até lá */
function placar(v,r,u='',nome='Recorde'){
  const e=$('rcd'),f=r-v,t=!r?'':f<0||nome=='Meta'&&!f?(nome=='Meta'?'Meta batida!':'Novo recorde!'):nome+' '+r+u+' · '+(f?(f==1?'falta ':'faltam ')+f:'igualou!');
  if(e.dataset.t==t)return;e.dataset.t=t;e.hidden=!t;e.textContent=t;e.classList.toggle('bateu',/!$/.test(t)&&f<=0&&(f<0||nome=='Meta'));e.style.setProperty('--p',r?clamp(v/r*100,0,100).toFixed(1)+'%':'0%');
}
function aviso(s,sub=''){const a=$('zona');a.innerHTML='';a.append(s);if(sub){const q=document.createElement('small');q.textContent=sub;a.append(q)}a.classList.remove('vai');void a.offsetWidth;a.classList.add('vai')}

/* nível do personagem, de 1 a 5; no desafio do dia e no teste vale o nível 1 */
const nivelP=c=>{const v=S.xp[c];let n=1;while(n<5&&v>=XP[n])n++;return n},bonus=()=>G.dia||G.tst?0:nivelP(S.ch)-1;
/* ---------- Habilidades ---------- */
function habilidade(){
  if(G.modo!='jogo'||G.ink<CARGA||G.morto||G.voo>0||G.zip)return;
  G.ink=0;G.usou=1;G.r.hab++;vibra(20);
  const c=S.ch,bo=bonus();
  if(c=='pipo'){G.jet=.7*(1+bo*.09);Som.fx('jato')}
  else if(c=='caco'){G.casco=1+(bo>1)+(bo>3);G.vy=-JUMP*1.3;Som.fx('casco');puff(G.x,G.y,16,'#aee9ff',180)}
  else if(c=='leco'){G.mola5=5+bo;G.vy=-JUMP*1.3;Som.fx('rabo');puff(G.x,G.y+20,12,'#c8ff8a',150)}
  else if(c=='lili'){G.plana=G.planaT=10+bo;G.vy=Math.min(G.vy,-JUMP);Som.fx('gruda');puff(G.x,G.y,14,'#ffb7e4',160)}
  else if(c=='joca'){G.morde=G.mordeT=10+bo;G.vy=Math.min(G.vy,-JUMP*1.1);Som.fx('morde');const k=G.y>MAR?0:G.y>NOI?1:G.y>ESP?2:3;for(const q of[240,430,620])G.en.push({x:(R()*2-1)*(PW/2-60),y:G.y-q,f:R()*6,k,d:R()<.5?-1:1,v:30,lanche:1})}
  else{G.zips=3+Math.floor(bo/2);lingua()}
  hudInk();
}
function lingua(){
  let b=null;for(const p of G.ps)if(!p.fora&&!p.cai&&p.tipo!='chao'&&p.y<G.y-150&&p.y>G.y-430&&(!b||p.y<b.y))b=p;
  if(!b||G.zips<1){G.zips=0;if(!b)G.jet=.4;return}
  G.zips--;G.zip={p:b,t:0,x:G.x,y:G.y};Som.fx('lingua');
}
function hudInk(){
  const b=$('ink'),on=G.ink>=CARGA;b.style.setProperty('--v',Math.min(100,G.ink/CARGA*100)+'%');b.classList.toggle('on',on);
  const at=ativa();b.classList.toggle('at',!!at);b.querySelector('i').textContent=at?'Ativa':on?CHARS[S.ch].acao:G.ink+' de '+CARGA;
  if(G.tutor!==null)return;
  if(on&&!G.usou&&S.viu<4){$('dica').textContent='Toque no botão para usar: '+CHARS[S.ch].hab.toLowerCase();$('dica').style.opacity=1}else if(G.moved)$('dica').style.opacity=0;
}
/* enquanto a habilidade está valendo, as pérolas não recarregam a próxima */
const ativa=()=>G.jet>0||G.casco||G.mola5>0||G.plana>0||G.morde>0||G.zip;
const hudPer=()=>$('hp').textContent=G.r.per||0;
function pegaPerola(q,n=1){
  n*=G.morde>0||G.y<-15000&&mundoEm(-G.y).pl=='ouro'?2:1;G.r.per+=n;G.seq=G.seqT>0?G.seq+1:0;G.seqT=.9;
  Som.fx('perola',Math.min(7,G.seq));if(!(G.viT>G.t)){vibra(6);G.viT=G.t+.09}
  if(G.ink<CARGA&&!ativa()){G.ink=Math.min(CARGA,G.ink+n);if(G.ink==CARGA)Som.fx('pronto');hudInk()}hudPer();
}
function abreBau(i){
  G.r.bau++;Som.fx('bau');treme(.12);vibra(30);for(const c of['#ffd257','#fff3b0'])puff(i.x,i.y-10,12,c,300,600,1.3);
  const r=R();if(r<.55){const n=8+Math.floor(R()*8);voa(i.x,i.y-34,'+'+n,'#ffe27a');aviso('Baú!','Você achou '+n*(G.morde>0?2:1)+' pérolas');pegaPerola(i,n)}
  else if(r<.8){G.esc=1;aviso('Baú!','Você achou um escudo')}
  else{if(!ativa()){G.ink=CARGA;hudInk();Som.fx('pronto')}else pegaPerola(i,8);aviso('Baú!','Habilidade carregada')}
}
/* nível de uma melhoria, de 0 a 4 */
const nivel=k=>{const v=S.up[k];return Number.isInteger(v)?clamp(v,0,4):0},up=k=>G.dia?0:nivel(k);
/* peça do evento: a contagem recomeça a cada edição */
const idEv=()=>EVENTO?EVENTO.id+'-'+EVENTO.ano:'',nEv=()=>EVENTO&&S.ev.id==idEv()?S.ev.n:0;
function pegaEv(i,mais=pegaPerola,v=3){
  S.ev={id:idEv(),n:nEv()+1};const n=S.ev.n,a=EVENTO.premio,ganha=n>=META_EV&&!S.acs.includes(a);Som.fx(ganha?'libera':'item');vibra(ganha?40:18);G.viT=G.t+.12;puff(i.x,i.y,14,'#ffe27a',220);
  if(ganha){S.acs.push(a);aviso(ACESS[a].n+'!','Prêmio do evento. Use na Lojinha')}else if(S.acs.includes(a)){voa(i.x,i.y-20,'+'+v,'#ffe27a');mais(i,v)}else voa(i.x,i.y-20,n+' de '+META_EV,'#ffe27a');
  save();
}
function pegaFig(i){
  if(!S.fig.includes(i.z))S.fig.push(i.z);const f=FIGS.find(q=>q.id==i.z),t=S.fig.length==FIGS.length;save();Som.fx('libera');vibra(40);
  for(const c of['#ff6fb0','#ffe27a','#35d0ff'])puff(i.x,i.y,10,c,260);pegaPerola(i,t?200:10);aviso(t?'Álbum completo!':'Figurinha: '+f.n,t?'+200 pérolas':S.fig.length+' de '+FIGS.length+' no álbum');
}
function pegaItem(i){
  i.fora=1;if(i.k=='bau')return abreBau(i);if(i.k=='fig')return pegaFig(i);if(i.k=='ev')return pegaEv(i);Som.fx('item');vibra(18);G.viT=G.t+.12;puff(i.x,i.y,14,'#ffe27a',190);
  if(i.k=='escudo'){G.esc=1;aviso('Escudo!','Aguenta uma pancada')}
  else if(i.k=='ima'){G.ima=G.imaT=9+up('ima')*2;aviso('Ímã!','As pérolas vêm até você')}
  else if(i.k=='ouro'){const n=5+up('ouro')*3;voa(i.x,i.y-20,'+'+n,'#ffe27a');pegaPerola(i,n)}
  else if(i.k=='portal'){G.voo=1.5;G.zip=null;G.r.voo++;aviso('Buraco de minhoca!');Som.fx('voo');treme(.3);puff(i.x,i.y,26,'#b56bff',320);vibra(50)}
  else{G.voo=.85*(1+up('voo')*.15);G.zip=null;G.r.voo++;Som.fx('voo');vibra(30)}
}
function leva(e){ // pancada
  if(G.esc||G.casco){if(G.esc)G.esc=0;else G.casco--;e.fora=1;G.inv=1.2;G.vy=-JUMP*1.1;treme(.3);Som.fx('quebra');puff(G.x,G.y,20,'#bdf0ff',260);vibra(40);return}
  G.morto=1;G.vy=-320;treme(.45);Som.fx('dor');vibra([50,40,80]);puff(G.x,G.y,10,'#fff',200);
}

const keys={};let acc=0;
function passo(d){
  const wl=G.y<-15000?mundoEm(-G.y).pl:null;
  G.vento=wl=='papel'?Math.sin(G.t*.7)*85:0;if(G.vento&&!G.morto){G.tx+=G.vento*d;G.ventoX=(G.ventoX||0)+G.vento*d}
  if(wl=='arco'&&R()<d*.5)G.pe.push({x:(R()*2-1)*(PW/2-24),y:G.cam-15,f:R()*6,vy:110+R()*70});
  if(wl=='lava'&&!G.morto){if(G.fogo>0){if((G.fogo-=d)<=0){G.fogoT=2.6+R()*1.6;G.tiros.push({x:G.fogoX,y:G.cam+H+20,vx:0,vy:-560,k:3});Som.fx('tiro')}}else if((G.fogoT=(G.fogoT??2)-d)<=0){G.fogo=.95;G.fogoX=clamp(G.x+(R()-.5)*150,-PW/2+30,PW/2-30)}}else G.fogo=0;
  const rg=G.mapa&&!G.dia&&G.y>-3800?G.mapa:0;
  if(rg==1)for(const p of G.ps)if(p.af)p.y+=34*d;
  const dir=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0),lim=PW/2-38;
  if(dir){G.tx=G.x+dir*430*d*4;G.move1()}
  G.tx=clamp(G.tx,-lim,lim);
  for(const p of G.ps){if(p.tipo=='move')p.x=Math.sin(G.t*p.vv+p.f)*(PW/2-p.w/2-6);p.sq=Math.max(0,p.sq-d*5);if(p.cai){p.cai+=d;p.y+=p.cai*420*d;if(p.cai>.85)p.fora=1}}
  for(const k of['ima','plana','morde','inv','seqT'])if(G[k]>0)G[k]-=d;
  const at=!!ativa();if(at!=G.atv){G.atv=at;hudInk()}
  G.sq=Math.max(0,G.sq-d*4);
  if(G.zip){ // puxão da língua
    const z=G.zip;z.t+=d;if(z.t>.13){const k=clamp((z.t-.13)/.26,0,1),q=k*k*(3-2*k);G.x=mix(z.x,z.p.x,q);G.y=mix(z.y,z.p.y-27,q);G.tx=G.x;G.vx=0;
      if(k>=1){G.zip=null;G.sq=1;G.vy=-JUMP;z.p.sq=1;puff(G.x,G.y+24,6,'#fff');if(z.p.tipo=='bolha')z.p.fora=1;G.zips>0?lingua():Som.fx('pulo')}}
  }else{
    const alvo=clamp((G.tx-G.x)*14,-820,820);
    G.vx=mix(G.vx,G.morto?0:alvo,1-Math.exp(-(wl=='gelo'?7:rg==3?13:22)*d));G.x+=G.vx*d;
    if(G.voo>0){G.voo-=d;G.vy=-1250;if(G.voo<=0){G.vy=-JUMP;G.inv=.6}}
    else if(G.jet>0){G.jet-=d;G.vy=-1080;if(R()<.5)G.fx.push({x:G.x+(R()-.5)*18,y:G.y+22,vx:(R()-.5)*90,vy:160+R()*120,r:7+R()*9,l:1,c:S.ch=='pipo'?'#1b1446':'#ffffff'})}
    else{const pl=G.plana>0&&G.vy>0;G.vy=Math.min(G.vy+GR*(pl?.4:wl=='sonho'?.72:wl=='concha'&&G.vy>0?.55:1)*d,pl?250:wl=='concha'?380:900)}
  }
  const y0=G.y0??G.y;if(!G.zip)G.y+=G.vy*d;
  if(G.vy>0&&!G.morto&&!G.zip)for(const p of G.ps){
    if(p.fora||p.cai||apagada(p)||Math.abs(G.x-p.x)>p.w/2+(G.plana>0?34:16)||y0+26>p.y+3||G.y+26<p.y)continue;
    G.y=p.y-26;G.sq=1;p.sq=1;G.pis=0;
    if(p.tipo!='chao'){if(Math.abs(G.x-p.x)<7){G.na++;G.r.mosca++;Som.fx('mosca',G.na);G.fx.push({x:p.x,y:p.y-4,vx:0,vy:0,r:9,l:.5,an:1,c:'#fff2a8'});if(G.na%5==0){voa(G.x,G.y-44,G.na+' no meio! +3','#ffe27a');pegaPerola(p,3)}else if(G.na>1)voa(G.x,G.y-44,'No meio x'+G.na,'#fff2a8')}else G.na=0}
    if(p.fragil){p.cai=.01;Som.fx('racha');puff(p.x,p.y+12,8,'#b98a5a',110,500)}
    if(p.mola){G.vy=-JUMP*(wl=='fabrica'?1.95:1.55);G.r.mola++;Som.fx('mola');puff(p.x,p.y-10,10,'#ff8fc0',170);vibra(15)}
    else if(G.mola5>0){G.mola5--;G.vy=-JUMP*1.45;Som.fx('mola');puff(p.x,p.y,12,'#c8ff8a',170)}
    else{if(rg==1&&p.tipo=='fixa')p.af=1;const me=(wl=='cristal'||rg==2&&p.tipo!='chao')&&G.na>0;G.vy=-JUMP*(G.plana>0?1.18:wl=='doce'?1.1:wl=='cogu'?1.22:me?(rg==2?1.2:1.38):1);Som.fx(me?'mola':'pulo',S.ch);if(!(G.viT>G.t))vibra(8);if(p.y<MAR)puff(G.x,p.y,3,'#ffffffcc',60);else puff(G.x,p.y,3,'#ffe9b0',60)}
    if(wl=='sonho')G.vy*=.86;
    if(p.tipo=='bolha'){p.fora=1;puff(p.x,p.y+8,12,'#e8fbff');Som.fx('bolha')}
    break;
  }
  G.y0=G.y;
  if(G.top<G.uc){G.uc=G.top-7000-R()*2000;G.chuva=3.5;aviso('Chuva de pérolas!');Som.fx('item')}
  if(G.chuva>0){G.chuva-=d;if(R()<d*3.5)G.pe.push({x:(R()*2-1)*(PW/2-24),y:G.cam-15,f:R()*6,vy:130+R()*90})}
  for(const c of G.co)if(!G.morto&&!G.zip&&G.voo<=0&&G.jet<=0&&Math.abs(G.x-c.x)<c.w/2&&G.y>c.y&&G.y<c.y+c.h){if(!c.on){c.on=1;Som.fx('vento')}G.vy=Math.max(Math.min(G.vy,-860),G.vy-4200*d)}
  /* subida rápida: nada derruba do impulso até o personagem parar de subir, e mais um instante */
  if(G.jet>0||G.voo>0||G.zip||G.vy<-JUMP*1.25)G.sub=1;else if(G.sub&&G.vy>=0){G.sub=0;G.inv=Math.max(G.inv,.5)}
  if(G.morto)G.sub=0;
  const b=G.chefe;if(b){
    b.x+=b.d*b.v*d;const l=PW/2-62;if(b.x>l)b.d=-1;if(b.x<-l)b.d=1;if(b.dor>0)b.dor-=d;
    if(!b.viu&&b.y>G.cam-40){b.viu=1;aviso(b.n+'!','Pule 3 vezes em cima dele');Som.fx('chefe');Som.clima('chefe')}
    if(b.k&&b.viu&&b.y>G.cam-20&&b.y<G.y+60&&(b.tt=(b.tt??1.6)-d)<0){b.tt=Math.max(1.5,2.6-G.nc*.12);const at=G.nc>4?G.nc%3:0;if(at==1){b.fila=3;b.ft=0}else if(at==2){b.tt+=.5;for(const o of[-120,0,120])G.tiros.push({x:clamp(b.x+o,-PW/2+20,PW/2-20),y:b.y+30,vx:0,vy:170,k:b.k});Som.fx('tiro')}else{const a=Math.atan2(G.y-b.y,G.x-b.x),v=190+Math.min(70,G.nc*10);for(const o of b.k==3?[-.38,0,.38]:[0])G.tiros.push({x:b.x,y:b.y+30,vx:Math.cos(a+o)*v,vy:Math.max(90,Math.sin(a+o)*v),k:b.k});Som.fx('tiro')}}
    if(b.fila>0&&(b.ft-=d)<=0){b.ft=.28;b.fila--;const a=Math.atan2(G.y-b.y,G.x-b.x);G.tiros.push({x:b.x,y:b.y+30,vx:Math.cos(a)*215,vy:Math.max(90,Math.sin(a)*215),k:b.k});Som.fx('tiro')}
    if(b.y>G.cam+H+120){G.chefe=null;climaZ()}
    else if(!G.morto&&b.dor<=0&&Math.hypot(b.x-G.x,(b.y-G.y)*1.05)<62){
      if(G.vy>0&&G.y<b.y-16){G.vy=-JUMP*1.2;G.sq=1;G.y0=G.y;feriChefe(b)}
      else if(G.jet>0||G.voo>0||G.zip||G.morde>0)feriChefe(b);
      else if(G.inv<=0&&!G.sub){if(b.k==0){G.vy=420;G.inv=.9;b.dor=.4;treme(.2);Som.fx('pisa');puff(G.x,G.y-20,10,'#fff',200);vibra(30)}else{leva({});b.dor=.6}}
    }
  }
  for(const q of G.tiros){if(q.k==2&&q.y<G.y)q.vx+=clamp(G.x-q.x,-60,60)*d*1.6;q.x+=q.vx*d;q.y+=q.vy*d;if(q.y>G.cam+H+40||q.y<G.cam-60||Math.abs(q.x)>PW/2+40)q.fora=1;else if(!G.morto&&Math.hypot(q.x-G.x,q.y-G.y)<28){if(G.morde>0||G.sub){q.fora=1;puff(q.x,q.y,8,'#ffd84a')}else if(G.inv<=0){leva(q);q.fora=1}}}
  const im=G.ima>0?150:G.plana>0?170:0;
  for(const q of G.pe){if(q.fora)continue;if(q.vy)q.y+=q.vy*d;const dx=G.x-q.x,dy=G.y-q.y,D=Math.hypot(dx,dy);if(!G.morto&&D<34){q.fora=1;puff(q.x,q.y,5,'#fff');pegaPerola(q)}else if(im&&D<im&&!G.morto){const v=620*d/D;q.x+=dx*v;q.y+=dy*v}}
  for(const i of G.it)if(!i.fora&&!G.morto&&Math.hypot(i.x-G.x,i.y-G.y)<42)pegaItem(i);
  for(const e of G.en){
    if(e.k==1){e.x+=e.d*e.v*d;const l=PW/2-24;if(e.x>l)e.d=-1;if(e.x<-l)e.d=1;e.px=e.x;e.py=e.y+Math.sin(G.t*2+e.f)*8}
    else if(e.k==2){e.px=clamp(e.x+Math.sin(G.t*1.3+e.f)*50,-PW/2+30,PW/2-30);e.py=e.y+Math.sin(G.t*2.6+e.f)*16}
    else if(e.k==6){e.px=e.x;e.py=e.y+Math.sin(G.t*1.5+e.f)*4;const c=raio(e);if(c>1){if(!e.on){e.on=1;if(e.y>G.cam-20&&e.y<G.cam+H)Som.fx('raio')}if(!e.fora&&!G.morto&&G.inv<=0&&!(G.morde>0||G.sub)&&Math.abs(G.x-e.px)<24&&G.y>e.py+20&&G.y<e.py+178){leva({});if(G.morto)break}}else e.on=0}
    else if(e.k==4){e.px=e.x+Math.sin(G.t*.8+e.f)*12;e.py=e.y+Math.sin(G.t*1.3+e.f)*34}
    else if(e.k==5){if(e.y0===undefined){e.y0=e.y;e.x=-e.d*(PW/2-40);e.v=230}if(e.y>G.cam-30){e.y+=e.v*d;e.x+=e.d*e.v*.55*d;if(Math.abs(e.x)>PW/2+90)e.fora=1}e.px=e.x;e.py=e.y}
    else{e.px=clamp(e.x+Math.sin(G.t*1.4+e.f)*(e.k?60:34),-PW/2+28,PW/2-28);e.py=e.y}
    if(e.fora||G.morto||Math.hypot(e.px-G.x,e.py-G.y)>(G.morde>0?48:37))continue;
    if(G.morde>0){e.fora=1;G.r.ini++;G.vy=Math.min(G.vy,-JUMP*1.15);Som.fx('morde');puff(e.px,e.py,14,'#ffd84a',200);voa(e.px,e.py-20,'+4','#ffe27a');pegaPerola(e,2);vibra(20)}
    else if(G.sub||G.vy<-JUMP*1.12||(G.vy>0&&G.y<e.py-9)){e.fora=1;G.r.ini++;puff(e.px,e.py,14,'#ffd84a',200);if(G.vy>0){G.vy=-JUMP*(e.k==4?1.5:1.12);G.sq=1;if(e.k==4)Som.fx('mola')}Som.fx('pisa');{G.pis++;const n=Math.min(5,G.pis);voa(e.px,e.py-20,G.pis>1?G.pis+' seguidos! +'+n:'+1','#ffe27a');pegaPerola(e,n)}vibra(15)}
    else if(G.inv<=0){leva(e);if(G.morto)break}
  }
  if(G.morto)G.giro+=d*7;
  const t0=G.top;G.top=Math.min(G.top,G.y);
  if(!G.mapa&&t0>MAR&&G.top<=MAR){Som.fx('splash');puff(G.x,MAR,34,'#dff8ff',420,900,1.3);treme(.15)}
  const m=alt();while(G.zona<ZONAS.length-1&&m>=ZONAS[G.zona+1][0]){G.zona++;aviso(nomeZ(G.zona)+'!',REGRA[mundoEm(ZONAS[G.zona][0]*10)?.pl]||ZONAS[G.zona][0]+' m');Som.fx('zona');if(!G.chefe?.viu)climaZ()}
  if(G.alvo&&m>G.alvo.m){aviso('Passou seu amigo!',G.alvo.m+' m');S.al=G.alvo=null;G.bateu=1;save();Som.fx('recorde');puff(G.x,G.y-40,24,'#7dffb0',360,500,1.5)}
  if(!G.recOk&&G.rec0>=30&&m>G.rec0){G.recOk=1;aviso('Novo recorde!');Som.fx('recorde');for(const c of['#ff6f91','#ffd257','#6ff0c0','#4fb8ff'])puff(G.x,G.y-40,10,c,360,500,1.5)}
  G.gt+=d;if(G.gp.length<9600&&G.gt>=G.gp.length/2*PF)G.gp.push(Math.round(G.x/PW*1000),Math.round(G.y));
  tutor(d);
  if(G.y>G.cam+H+60){
    if(G.tutor!==null&&G.salva<5){G.salva++;G.morto=0;G.giro=0;G.y=G.cam+H+20;G.y0=G.y;G.vy=-1330;G.inv=1.5;Som.fx('mola');aviso('Opa!','No tutorial você volta');return}
    if(G.casco&&!G.morto){G.casco--;G.y=G.cam+H+20;G.y0=G.y;G.vy=-1330;G.inv=1.5;Som.fx('quebra');aviso('O casco salvou!');puff(G.x,G.y-20,24,'#bdf0ff',300);return}
    caiu();
  }
}
G.move1=()=>{if(!G.moved){G.moved=1;if(G.tutor===null)$('dica').style.opacity=0}};

/* ---------- Tutorial da primeira partida ---------- */
const fino=matchMedia('(pointer:fine)').matches;
const TUT=[
  {t:()=>fino?'Use as setas para ir para os lados':'Arraste o dedo para os lados',ok:()=>Math.abs(G.x)>45,mao:1},
  {t:()=>'Pule de plataforma em plataforma',ok:()=>alt()>=18},
  {t:()=>'Junte pérolas para encher o botão',ok:()=>G.ink>=CARGA||G.usou,faz(){if(G.r.per>=3&&G.ink<CARGA&&!ativa()){G.ink=CARGA;Som.fx('pronto');hudInk()}}},
  {t:()=>'Agora toque no botão: '+CHARS[S.ch].hab.toLowerCase(),ok:()=>G.usou},
  {t:()=>'Pule em cima dos inimigos. De lado, eles derrubam!',ok:()=>G.tutT>4.5}
];
function passoTut(i){G.tutor=i;G.tutT=0;$('dica').textContent=TUT[i].t();$('dica').style.opacity=1;$('mao').hidden=!TUT[i].mao||fino}
function tutor(d){
  if(G.tutor===null||G.morto)return;const t=TUT[G.tutor];G.tutT+=d;t.faz?.();
  if(G.tutT<.9||!t.ok())return;
  if(G.tutor<TUT.length-1){Som.fx('toque');passoTut(G.tutor+1)}else{G.tutor=null;G.forca=0;S.tut=1;save();$('dica').style.opacity=0;aviso('Muito bem!','Agora é com você')}
}

/* ---------- Fim de partida ---------- */
function caiu(){
  G.modo='fim';if(!G.morto)Som.fx('cai');Som.abafa(1);
  if(!G.cont&&alt()>=80&&S.per>=CHANCE&&!G.dia&&!G.treino){telas('hud','chance');$('chP').textContent='Você tem '+S.per+' pérolas guardadas.';return}
  fim();
}
function continua(){
  S.per-=CHANCE;G.cont=1;G.morto=0;G.giro=0;G.x=G.tx=0;G.y=G.y0=G.cam+H-30;G.vx=0;G.vy=-JUMP;G.voo=1.1;G.inv=2;G.zip=null;G.jet=0;G.modo='jogo';telas('hud');Som.abafa(0);Som.fx('voo');
}
function fim(){
  if(G.treino)return fimTreino();
  const a=alt(),r=G.r,hj=hoje();let dOk=0;
  if(S.dia.d!=hj)S.dia={d:hj,best:0,ok:0};
  G.fimCh=S.ch;$('desa').hidden=a<10;$('share').hidden=false;$('fimP').parentNode.hidden=false;
  const rec=a>G.rec0;if(a>S.best)S.best=a;guardaFan(a);if(!G.tst)S.rc[S.ch]=Math.max(S.rc[S.ch]||0,a);
  if(G.dia){S.dia.best=Math.max(S.dia.best,a);if(a>=META&&!S.dia.ok){S.dia.ok=1;dOk=1}}
  if(!G.tst&&a>0)S.top=[...S.top,{m:a,c:S.ch,k:S.cor,d:hj}].sort((p,q)=>q.m-p.m).slice(0,5);
  S.viu++;S.per+=r.per+(dOk?DIA:0);
  const st=S.st;for(const k of['ini','hab','mola','voo','chefe'])st[k]=(st[k]||0)+r[k];st.jogos=(st.jogos||0)+1;st.pt=(st.pt||0)+r.per;if(dOk)st.dias=(st.dias||0)+1;
  const feitas=[];for(const q of MISSOES){let n=S.mi[q.id]||0;const v=q.de=='vez'?(q.k=='m'?a:r[q.k]):st[q.k]||0;while(n<q.m.length&&v>=q.m[n]){feitas.push([q.t(q.m[n]),PREMIO[n]]);S.per+=PREMIO[n];n++}S.mi[q.id]=n}
  let sobe=0;if(!G.tst){const n0=nivelP(S.ch);S.xp[S.ch]=(Number.isFinite(S.xp[S.ch])?S.xp[S.ch]:0)+a;sobe=nivelP(S.ch)>n0}
  $('xp').hidden=!!G.tst;if(!G.tst){const n=nivelP(S.ch),v=S.xp[S.ch],c=CHARS[S.ch],m=n>4;$('xpT').textContent=sobe?c.nome+' subiu para o nível '+n+'!':c.nome+' nível '+n+(m?' (máximo)':'');$('xpS').textContent=sobe?EFEITO[S.ch](n-1):m?'':'Faltam '+(XP[n]-v)+' m para o nível '+(n+1);$('xp').classList.toggle('sobe',!!sobe);$('xpB').style.width=(m?100:(v-XP[n-1])/(XP[n]-XP[n-1])*100)+'%';if(sobe)setTimeout(()=>Som.fx('libera'),500)}
  const md=diarias();for(const k of['per','ini','hab','mola','bau'])S.md.v[k]=(S.md.v[k]||0)+r[k];S.md.v.jogos=(S.md.v.jogos||0)+1;S.md.v.metros=(S.md.v.metros||0)+a;
  for(const q of md)if(!S.md.ok.includes(q.id)&&S.md.v[q.k]>=q.n){S.md.ok.push(q.id);feitas.unshift([q.t,20]);S.per+=20}
  const quem=[S.ch,S.cor];if(G.tst)[S.ch,S.cor]=G.tst.de;save();[S.ch,S.cor]=quem;
  $('fimT').textContent=rec?'Novo recorde!':a<200?'Quase na superfície!':a<520?'Que salto!':a<900?'Chegou às estrelas!':'Direto do espaço!';
  $('fimM').textContent=a+' m';
  $('fimR').textContent=(G.dia?'Desafio do dia. Seu melhor hoje: '+S.dia.best+' m':rec?'Sua melhor subida até agora':'Seu recorde é '+S.best+' m')+'.';
  $('fimP').textContent='+'+r.per+(r.per==1?' pérola':' pérolas');
  $('fimL').replaceChildren(...[...(dOk?[['Desafio do dia vencido',DIA]]:[]),...feitas].slice(0,4).map(([t,p])=>{const l=document.createElement('li'),b=document.createElement('b');b.textContent='+'+p;l.append(t,b);return l}));
  const f=G.tst?[G.tst.ch,G.tst.cor]:falta();$('tease').hidden=!f;
  if(f){const c=CHARS[f[0]];retrato($('tease').querySelector('canvas'),...f);
    const s=$('tease').querySelector('span');s.textContent=G.tst?`Gostou d${c.art} ${c.nome}?`:(hasCh(f[0])?c.nome+' '+c.cores[f[1]].n.toLowerCase():`${c.art.toUpperCase()} ${c.nome}`)+' também quer pular!';if(G.tst)s.normalize();const q=document.createElement('small');q.textContent=hasCh(f[0])?'Desbloqueie com o brinquedo':c.hab+'. Desbloqueie com o brinquedo';s.append(q);
    $('tease').onclick=()=>abre(...f)}
  telas('fim');if(feitas.length||dOk)setTimeout(()=>Som.fx('compra'),350);if(rec&&a>=30)setTimeout(()=>Som.fx('recorde'),100);
}
function fimTreino(){
  const a=alt(),m=G.tIni;$('fimT').textContent='Fim do treino';$('fimM').textContent='+'+(a-m)+' m';$('fimR').textContent='Você saiu de '+nomeZ(G.treino)+' e chegou a '+a+' m. Treino não vale recorde nem pérolas.';
  $('fimP').parentNode.hidden=true;$('xp').hidden=true;$('fimL').replaceChildren();$('tease').hidden=true;$('desa').hidden=$('share').hidden=true;telas('fim');
}
const META=250,CHANCE=60,DIA=30;
function falta(){
  const l=[];for(const c in CHARS)for(const k in CHARS[c].cores)if(!has(c,k))l.push([c,k]);
  const p=l.filter(x=>!hasCh(x[0])&&x[1]==Object.keys(CHARS[x[0]].cores)[0]);const q=p.length?p:l;return q[Math.floor(R()*q.length)];
}

/* ---------- Pintura ---------- */
/* silhueta clara da melhor subida; fora da tela, uma plaquinha diz a distância */
function fantasma(){
  const f=G.fan;if(!f)return;const t=G.gt/PF,i=Math.floor(t),p=f.p;if((i+1)*2+1>=p.length)return;
  const k=t-i,x=mix(p[i*2],p[i*2+2],k)/1000*PW,y=mix(p[i*2+1],p[i*2+3],k),Y=y-G.cam,X=W/2+x,im=sprite('fan'+f.ch+f.cor,170,190,g=>boneco(g,f.ch,f.cor,85,95,1,1,{p:0,lx:0,ly:0,noite:0}),2);
  if(Y>-50&&Y<H+50){g.globalAlpha=.42;g.drawImage(im,X-85,Y-95,170,190);g.globalAlpha=.9;g.font='800 12px Nunito,sans-serif';g.textAlign='center';g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle='#07265c';g.strokeText('Fantasma',X,Y-58);g.fillStyle='#e6f1ff';g.fillText('Fantasma',X,Y-58);g.globalAlpha=1;return}
  const cima=Y<0,cx=W/2+PW/2-46,cy=cima?112:H-176,d=Math.max(1,Math.round(Math.abs(y-G.y)/10));g.globalAlpha=.85;g.fillStyle='#07265c';g.beginPath();g.roundRect(cx-38,cy-15,76,30,15);g.fill();g.globalAlpha=1;g.drawImage(im,cx-39,cy-17,30,33.5);poli(g,cima?[[cx-9,cy+4],[cx-1,cy+4],[cx-5,cy-4]]:[[cx-9,cy-4],[cx-1,cy-4],[cx-5,cy+4]],'#fff');g.font='800 13px Nunito,sans-serif';g.textAlign='left';g.fillStyle='#fff';g.fillText(d+' m',cx+3,cy+4.5);
}
function pinta(){
  const menu=G.modo=='menu';
  g.save();if(G.treme>0){const k=G.treme*22;g.translate((R()-.5)*k,(R()-.5)*k)}
  fundo();
  if(!menu&&G.alvo){const y=-G.alvo.m*10-G.cam;if(y>-20&&y<H){g.setLineDash([4,6]);g.strokeStyle='#7dffb0';g.lineWidth=3;g.beginPath();g.moveTo(W/2-PW/2,y);g.lineTo(W/2+PW/2,y);g.stroke();g.setLineDash([]);g.font='800 13px Nunito,sans-serif';g.textAlign='right';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#07265c';g.strokeText('Seu amigo '+G.alvo.m+' m',W/2+PW/2-10,y-7);g.fillStyle='#7dffb0';g.fillText('Seu amigo '+G.alvo.m+' m',W/2+PW/2-10,y-7)}}
  if(!menu&&G.rec0>=30&&!G.recOk){const y=-G.rec0*10-G.cam;if(y>-20&&y<H){g.setLineDash([10,8]);g.strokeStyle='#ffffffcc';g.lineWidth=2;g.beginPath();g.moveTo(W/2-PW/2,y);g.lineTo(W/2+PW/2,y);g.stroke();g.setLineDash([]);g.font='800 13px Nunito,sans-serif';g.textAlign='left';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#07265c';g.strokeText('Recorde '+G.rec0+' m',W/2-PW/2+10,y-7);g.fillStyle='#fff';g.fillText('Recorde '+G.rec0+' m',W/2-PW/2+10,y-7)}}
  G.co.forEach(coluna);G.ps.forEach(plata);
  for(const q of G.pe){if(q.fora)continue;const x=W/2+q.x,y=q.y-G.cam+Math.sin(G.t*3+q.f)*3;if(y>-12&&y<H+12)g.drawImage(perolaS(0),x-12,y-12,24,24)}
  G.it.forEach(item);G.en.forEach(inimigo);if(G.chefe)chefe(G.chefe);for(const q of G.tiros){const X=W/2+q.x,Y=q.y-G.cam,c=['#fff','#eef4ff','#b58bff','#ff8a3c'][q.k];disc(g,X,Y,15,c+'55');disc(g,X,Y,9,c,'#3a1a08',2);disc(g,X-3,Y-3,2.6,'#fff')}
  for(const f of G.fx){g.globalAlpha=clamp(f.l,0,1)*.9;if(f.s){g.font='400 22px "Lilita One",sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#07265c';g.strokeText(f.s,W/2+f.x,f.y-G.cam);g.fillStyle=f.c;g.fillText(f.s,W/2+f.x,f.y-G.cam)}else if(f.an){g.strokeStyle=f.c;g.lineWidth=3;g.beginPath();g.ellipse(W/2+f.x,f.y-G.cam,f.r+(.5-f.l)*90,(f.r+(.5-f.l)*90)*.3,0,0,TAU);g.stroke()}else if(f.f)forma(f.f,W/2+f.x,f.y-G.cam,f.r,f.c);else disc(g,W/2+f.x,f.y-G.cam,f.r*(1.4-Math.min(1,f.l)*.4),f.c)}g.globalAlpha=1;
  if(!menu)tempo();
  const q=G.sq,z=G.zoom,X=W/2+G.x,Y=(menu?-34*z:G.y)-G.cam+(menu?6-Math.sin(clamp(G.mj||0,0,1)*Math.PI)*26*z:0),pl=menu?1+Math.sin(G.t*2.6)*.02:1;
  if(!menu)fantasma();
  if(G.zip){const a=G.zip,k=clamp(a.t/.13,0,1),bx=W/2+a.p.x,by=a.p.y-G.cam+6,sy=Y-8;g.strokeStyle='#d83a5e';g.lineCap='round';g.lineWidth=8;g.beginPath();g.moveTo(X,sy);g.lineTo(mix(X,bx,k),mix(sy,by,k));g.stroke();g.strokeStyle='#ff7d96';g.lineWidth=5;g.stroke();disc(g,mix(X,bx,k),mix(sy,by,k),7,'#ff7d96','#d83a5e',1.5)}
  const fr=G.y<ESP||!G.mapa&&G.y>=MAR,vy=G.mapa?Math.min(G.y,MAR-1):G.y;if(G.voo>0&&!fr){g.save();g.translate(X,Y-10);veiculo(vy,G.t);g.restore()}
  if(G.plana>0){g.globalAlpha=.16+.08*Math.sin(G.t*8);disc(g,X,Y,clamp(G.plana,0,1)*62,'#ff9fe0');g.globalAlpha=1}
  if(G.ima>0){g.strokeStyle='#ff6f7d';g.lineWidth=2;for(let i=0;i<3;i++){const k=1-mod(G.t*.9+i/3,1);g.globalAlpha=(1-k)*.8*clamp(G.ima,0,1);g.beginPath();g.arc(X,Y,30+k*70,0,TAU);g.stroke()}g.globalAlpha=1}
  const br=menu||G.morto?0:G.sub?1:clamp(G.inv/.5,0,1);if(br){g.globalAlpha=br;const q=g.createRadialGradient(X,Y,14,X,Y,46);q.addColorStop(0,'#fff6c0aa');q.addColorStop(1,'#fff6c000');g.fillStyle=q;g.fillRect(X-46,Y-46,92,92);g.globalAlpha=1}
  boneco(g,S.ch,S.cor,X,Y,z,G.t,{ac:S.ac,p:menu?0:G.zip?1:clamp(-G.vy/600,-1,1),wave:menu,lx:menu?Math.sin(G.t*.7)*.6:clamp(G.vx/300,-1,1),ly:menu?0:clamp(G.vy/500,-1,1),tonto:G.morto,morde:G.morde>0,
    blink:G.t%3.4<.13,rot:G.morto?G.giro:menu?0:clamp(G.vx/2200,-.3,.3),sx:(1+q*.2)*(2-pl),sy:(1-q*.22)*pl,noite:G.noite||0,quente:menu?undefined:.5+.5*Math.sin(G.y/320)});
  if(G.mola5>0){g.font='400 18px "Lilita One",sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#1c5a10';g.strokeText('×'+G.mola5,X,Y-56);g.fillStyle='#d6ff9a';g.fillText('×'+G.mola5,X,Y-56)}
  if(G.esc||G.casco){const r=50+Math.sin(G.t*4)*1.5,c=G.casco?'#ffb23e':'#6fdcff',a=g.createRadialGradient(X-14,Y-18,6,X,Y-4,r);a.addColorStop(0,'#ffffff44');a.addColorStop(.7,c+'18');a.addColorStop(1,c+'99');disc(g,X,Y-4,r,a,c,2.5)}
  if(G.voo>0&&fr){g.save();g.translate(X,Y-4);veiculo(G.y,G.t);g.restore()}
  g.restore();
}
let last=0,lento=0;
function quadro(ts){
  requestAnimationFrame(quadro);
  const bruto=(ts-last)/1000;let d=Math.min(bruto,.05);last=ts;
  if(G.modo=='pausa')return;
  if(bruto>.026&&bruto<.2){if(++lento>90&&dprMax>1.1){dprMax-=.4;lento=0;size()}}else lento=Math.max(0,lento-.5); // aparelho lento: menos pixels
  G.t+=d;G.treme=Math.max(0,G.treme-d);
  if(G.modo=='hub'||ehMini(G.modo))return quadroJ(d);
  if(G.modo=='fim'&&!$('fimJ').hidden)return pintaJ();
  if(G.mj>0)G.mj-=d*1.9;
  if(G.modo=='menu'){G.x=0;G.y=-30;G.cam=mix(G.cam,-Math.max(170,(innerHeight-$('folha').offsetHeight)/K-16),.2);G.zoom=mix(G.zoom,clamp((-G.cam-$('topo').offsetHeight/K-6)/(S.ac&&!NOSOLHOS[S.ac]&&!ENC[S.ch].i?104:S.ch=='pipo'?84:92),.8,2.4),.2)}
  if(G.modo=='jogo'){
    acc+=d;while(acc>1/120&&G.modo=='jogo'){passo(1/120);acc-=1/120}
    G.zoom=mix(G.zoom,1,1-Math.exp(-7*d));
    const alvo=G.top-H*.45,base=-H*.8;G.cam=mix(G.cam,Math.min(base,alvo),1-Math.exp(-(G.cam>base?20:10)*d));
    gera();const b=G.cam+H+90,viva=q=>q.y<b&&!q.fora;for(const k of['ps','pe','en','it'])G[k]=G[k].filter(viva);G.co=G.co.filter(c=>c.y<b);G.tiros=G.tiros.filter(q=>!q.fora);
    const ra=RASTRO[S.ras];if(ra&&!G.morto&&R()<d*34)G.fx.push({x:G.x+(R()-.5)*26,y:G.y+18,vx:(R()-.5)*30,vy:40+R()*40,r:3+R()*4,l:1,c:ra.c[Math.floor((ra.c.length>4?G.t*6:R()*9))%ra.c.length],f:ra.f});
    const m=alt()+' m';if($('m').textContent!=m)$('m').textContent=m;G.treino?placar(0,0):G.dia?placar(alt(),META,' m','Meta'):placar(alt(),G.rec0,' m');
    const f=[['plana',G.planaT||10],['morde',G.mordeT||10],['ima',G.imaT||9]].find(([k])=>G[k]>0);$('tempo').style.width=f?clamp(G[f[0]]/f[1],0,1)*100+'%':'0';
  }
  if(G.modo=='jogo'&&G.noite>.3&&CHARS[S.ch].cores[S.cor].brilha&&R()<d*40)G.fx.push({x:G.x+(R()-.5)*30,y:G.y+12,vx:0,vy:30,r:3+R()*4,l:.9,c:CHARS[S.ch].cores[S.cor].brilha});
  for(const f of G.fx){f.x+=f.vx*d;f.y+=f.vy*d;if(f.gr)f.vy+=f.gr*d;f.l-=d*1.5}G.fx=G.fx.filter(f=>f.l>0);
  pinta();
}

/* ---------- Telas ---------- */
const TEL=['hub','fimJ','home','hud','pausa','chance','fim','unl','painel','foto'];
const telas=(...v)=>TEL.forEach(i=>$(i).hidden=!v.includes(i));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><rect x="4" y="11" width="16" height="10" rx="2" fill="#fff"/></svg>';
const lk=()=>{const s=el('span','lk');s.innerHTML=LOCK;return s};
const fundoCor=v=>v.termo?`linear-gradient(135deg,${v.c} 50%,${v.termo} 50%)`:v.v?`linear-gradient(135deg,${v.c} 50%,${v.v} 50%)`:v.brilha?`radial-gradient(${v.brilha} 25%,${v.c} 75%)`:v.c2?`linear-gradient(135deg,${v.c},${v.c2})`:v.metal?`linear-gradient(135deg,${v.c},${cla(v.c,.65)} 48%,${v.c})`:v.c;
const totalCores=Object.values(CHARS).reduce((a,c)=>a+Object.keys(c.cores).length,0);
const SENB=()=>{for(const b of document.querySelectorAll('[data-sen]'))b.textContent='Controle: '+SENT[S.sen]};
document.addEventListener('click',e=>{if(e.target.closest('[data-sen]')){S.sen=(S.sen+1)%3;save();SENB();Som.fx('toque')}});
const semSom=()=>!S.mus&&!S.som||!S.vol;
/* liga de volta do jeito que estava, seja só a música, só os efeitos ou os dois */
function religa(){if(!S.mus&&!S.som){const a=Array.isArray(S.sm)&&(S.sm[0]||S.sm[1])?S.sm:[true,true];S.mus=!!a[0];S.som=!!a[1]}}
const aplicaSom=()=>{Som.vol(S.vol);Som.liga(S.mus&&!(ehMini(J.id)&&G.modo!='hub'&&JOGOS[J.id].semMusica),S.som);botoesSom()};
function botoesSom(){{const m=semSom(),b=$('mudo'),p=Math.round(S.vol*100);b.classList.toggle('sem',m);b.title='Volume';b.setAttribute('aria-label','Volume: '+(m?'desligado':p+'%'));$('volM').textContent=m?'Ligar o som':'Desligar o som';for(const r of document.querySelectorAll('[data-vol]')){const v=m?0:p;r.value=v;r.style.setProperty('--v',v+'%');r.nextElementSibling.textContent=v+'%'}}SENB();for(const b of document.querySelectorAll('[data-liga]')){const k=b.dataset.liga;b.setAttribute('aria-pressed',S[k]);const[n,f]=LIGA[k];b.querySelector('span').textContent=n+' '+(S[k]?'':'des')+f}}
/* o iPhone não deixa páginas vibrarem: lá o botão nem aparece */
const LIGA={mus:['Música','ligada'],som:['Efeitos','ligados'],vib:['Vibração','ligada'],fan:['Fantasma','ligado']};
if(!navigator.vibrate)document.querySelectorAll('[data-liga=vib]').forEach(b=>b.remove());
function bola(ch,k){const v=CHARS[ch].cores[k],on=has(ch,k),b=el('button','cor');b.setAttribute('aria-label',v.n+(on?'':', bloqueada'));b.setAttribute('aria-pressed',ch==S.ch&&k==S.cor);b.style.background=fundoCor(v);if(!on)b.append(lk());return[b,on]}
/* escolha de personagem e cor: fica na central e vale para todos os jogos */
function turma(){
  const c=CHARS[S.ch],n=Object.keys(CHARS).filter(k=>!hasCh(k)).length;
  $('nome').textContent=c.nome;$('hab').textContent=c.hab+(nivelP(S.ch)>1?', nível '+nivelP(S.ch):'');$('hab').title=c.habT;
  $('cores').replaceChildren(...Object.keys(c.cores).sort((a,b)=>has(S.ch,b)-has(S.ch,a)).map(k=>{const[b,on]=bola(S.ch,k);b.onclick=()=>{Som.fx('toque');on?(S.cor=k,save(),menu()):abre(S.ch,k)};return b}));
  $('chars').replaceChildren(...Object.keys(CHARS).map(k=>{
    const on=hasCh(k),ks=Object.keys(CHARS[k].cores),cor=k==S.ch?S.cor:ks.find(q=>has(k,q))||ks[0],b=el('button','ch');
    b.setAttribute('aria-pressed',k==S.ch);b.setAttribute('aria-label',CHARS[k].nome+(on?'':', bloqueado'));
    const q=el('canvas');q.width=171;q.height=150;retrato(q,k,cor);b.append(q,CHARS[k].nome);if(!on)b.append(lk());
    b.onclick=()=>{Som.fx('toque');on?(S.ch=k,S.cor=cor,save(),menu()):abre(k,cor)};return b}));
  $('hC').classList.remove('viva');$('hC').textContent=n?`${n>1?'Mais '+n+' amigos esperam':'Mais 1 amigo espera'} por você. Desbloqueie com os brinquedos!`:'Turma completa! Ainda dá para colecionar mais cores.';
  $('pres').hidden=S.pres.d==hoje()||!S.viu;
}
function menu(){
  if(G.casa=='hub')return hub();$('hud').classList.remove('mini');
  const vinha=G.modo!='menu';G.modo='menu';volta();
  Object.assign(G,{fx:[],tiros:[],co:[],chefe:null,ps:[],pe:[],en:[],it:[],morto:0,sq:0,esc:0,casco:0,ima:0,plana:0,morde:0,mola5:0,voo:0,zip:null,inv:0,treme:0,jet:0});if(vinha)G.cam=Math.max(G.cam,-H);
  G.zona=0;G.mapa=mapaDe();telas('home');climaZ();Som.abafa(0);
  const c=CHARS[S.ch],hj=hoje();
  $('rec').textContent=S.best?'Recorde: '+S.best+' m':'Do recife até as estrelas';
  $('banco').textContent=S.per;
  $('comQ').innerHTML='Com <b></b>. Habilidade: '+c.hab.toLowerCase()+(nivelP(S.ch)>1?', nível '+nivelP(S.ch):'');$('comQ').querySelector('b').textContent=c.nome;
  $('conv').classList.toggle('alvo',!!S.al);
  $('conv').textContent=S.al?'Seu amigo subiu '+S.al.m+' m com '+CHARS[S.al.ch].art+' '+CHARS[S.al.ch].nome+'. Consegue passar?':'';
  const ev=$('evt');ev.hidden=!EVENTO;$('conv').hidden=!S.al;
  if(EVENTO){const q=nEv(),tem=S.acs.includes(EVENTO.premio);ev.querySelector('strong').textContent='Evento: '+EVENTO.n;ev.querySelector('small').textContent=ateEv+(tem?'. Prêmio ganho!':'. '+Math.min(q,META_EV)+' de '+META_EV+' '+EVENTO.peca);
    pintaPeca(ev.querySelector('canvas'),EVENTO.id)}
  $('dia').querySelector('small').textContent=S.dia.d==hj&&S.dia.ok?'Vencido hoje':'Chegue a '+META+' m';
}

/* painel genérico: acessórios, missões e coleção */
function painel(tit,...f){$('pX').textContent='Pronto';$('pT').textContent=tit;$('pC').replaceChildren(...f);if($('painel').hidden){telas('painel');$('pC').scrollTop=0}$('pB').textContent=S.per}
function abas(n){const d=el('div','abas');[['Acessórios',pAcess],['Rastros',pRastro],['Melhorias',pMelhora]].forEach(([t,f],i)=>{const b=el('button','',t);b.setAttribute('aria-pressed',i==n);b.onclick=()=>{Som.fx('toque');$('pM').textContent='';f();$('pC').scrollTop=0};d.append(b)});return d}
function pRastro(){
  const gr=el('div','grade'),cart=(id,a)=>{const tem=!id||S.rass.includes(id),uso=S.ras==id,b=el('button','ac'),q=el('canvas');q.width=210;q.height=180;
    const o=g;g=q.getContext('2d');try{if(a)for(let i=0;i<13;i++){const c=a.c[i%a.c.length],r=5+(i*7%5)*1.6,X=105+Math.sin(i*2.3)*34,Y=96+i*6.4;g.globalAlpha=1-i/17;a.f?forma(a.f,X,Y,r,c):disc(g,X,Y,r,c)}g.globalAlpha=1;g.scale(1.5,1.5);boneco(g,S.ch,S.cor,70,46,.62,1,{ac:S.ac,p:1,lx:0,ly:0,noite:0})}finally{g=o}
    b.append(q,el('strong','',a?a.n:'Sem rastro'),el('small',tem?'':'preco',uso?'Usando':tem?'Usar':a.p+' pérolas'));b.setAttribute('aria-pressed',uso);
    b.onclick=()=>{if(tem){S.ras=id;Som.fx('toque')}else if(S.per>=a.p){S.per-=a.p;S.rass.push(id);S.ras=id;Som.fx('compra')}else{Som.fx('nega');$('pM').textContent='Faltam '+(a.p-S.per)+' pérolas para '+a.n.toLowerCase()+'.';return}$('pM').textContent='';save();pRastro()};return b};
  gr.append(cart(null),...Object.entries(RASTRO).map(([id,a])=>cart(id,a)));const y=$('pC').scrollTop;painel('Lojinha',abas(1),el('p','leg','O rastro acompanha o personagem durante a partida.'),gr);$('pC').scrollTop=y;
}
function pMelhora(){
  const l=el('ul','miss');for(const k in MELHORA){const m=MELHORA[k],v=nivel(k),max=v>=4,li=el('li',max?'ok':''),tx=el('div'),pt=el('div','pts'),b=el('button','comprar',max?'Máximo':CUSTO[v]+' pérolas');
    for(let i=0;i<4;i++)pt.append(el('i',i<v?'on':''));tx.append(el('strong','',m.n),el('small','','Agora: '+m.t(v).toLowerCase()),pt);if(!max)tx.insertBefore(el('small','prox','Próximo: '+m.t(v+1).toLowerCase()),pt);b.disabled=max;b.setAttribute('aria-label',m.n+': '+b.textContent);
    b.onclick=()=>{const c=CUSTO[v];if(S.per<c){Som.fx('nega');$('pM').textContent='Faltam '+(c-S.per)+' pérolas para '+m.n.toLowerCase()+'.';return}S.per-=c;S.up[k]=v+1;save();Som.fx('compra');$('pM').textContent='';pMelhora()};li.append(tx,b);l.append(li)}
  painel('Lojinha',abas(2),el('p','leg','As melhorias valem para todos os personagens, menos no desafio do dia.'),l);
}
function pAcess(){
  const gr=el('div','grade');
  const cart=(id,a)=>{const tem=!id||S.acs.includes(id),uso=S.ac==id,pr=a&&!a.p,b=el('button','ac'),q=el('canvas');q.width=210;q.height=180;retrato(q,S.ch,S.cor,S.ch=='pipo'?.84:.95,id);
    b.append(q,el('strong','',a?a.n:'Sem acessório'),el('small',tem?'':'preco',uso?'Usando':tem?'Usar':a.ch?'Vem com '+CHARS[a.ch].art+' '+CHARS[a.ch].nome:a.ev?'Evento: '+EVENTOS[a.ev].n:a.p+' pérolas'));b.setAttribute('aria-pressed',uso);if(pr)b.classList.add('raro');
    b.onclick=()=>{if(!tem&&pr){Som.fx('toque');if(a.ch)return abre(a.ch,Object.keys(CHARS[a.ch].cores).find(k=>!has(a.ch,k))||Object.keys(CHARS[a.ch].cores)[0]);$('pM').textContent=EVENTO?.id==a.ev?'Junte '+META_EV+' '+EVENTO.peca+' no evento '+EVENTO.n+'.':'Este acessório volta no evento de '+EVENTOS[a.ev].n+'.';return}if(tem){S.ac=id;Som.fx('toque')}else if(S.per>=a.p){S.per-=a.p;S.acs.push(id);S.ac=id;Som.fx('compra')}else{Som.fx('nega');$('pM').textContent='Faltam '+(a.p-S.per)+' pérolas para '+a.n.toLowerCase()+'.';return}$('pM').textContent='';save();pAcess()};return b};
  gr.append(cart(null),...Object.entries(ACESS).map(([id,a])=>cart(id,a)));
  const y=$('pC').scrollTop;painel('Lojinha',abas(0),el('p','leg','As pérolas que você junta jogando viram acessórios para toda a turma.'),gr);$('pC').scrollTop=y;
}
function abasM(n){const d=el('div','abas');[['Missões',pMissoes],['Placar',pPlacar]].forEach(([t,f],i)=>{const b=el('button','',t);b.setAttribute('aria-pressed',i==n);b.onclick=()=>{Som.fx('toque');f();$('pC').scrollTop=0};d.append(b)});return d}
/* as três missões de hoje, iguais para todo mundo */
function diarias(){
  const h=hoje();if(S.md.d!=h)S.md={d:h,v:{},ok:[]};
  const r=sem(h*7),l=[...DIARIAS],o=[];for(let i=0;i<3;i++){const q=l.splice(Math.floor(r()*l.length),1)[0],n=q.m[Math.floor(r()*3)];o.push({id:q.k,k:q.k,n,t:q.t(n)})}return o;
}
function pPlacar(){
  const l=el('ol','miss placar');S.top.forEach((q,i)=>{const li=el('li'),c=el('canvas'),t=el('div'),s=String(q.d);c.width=132;c.height=120;retrato(c,q.c,q.k,.62);t.append(el('strong','',q.m+' m'),el('small','',CHARS[q.c].nome+', '+s.slice(6)+'/'+s.slice(4,6)));li.append(el('b','',i+1+'º'),c,t);l.append(li)});
  painel('Missões',abasM(1),el('p','leg',S.top.length?'Suas cinco melhores partidas neste aparelho.':'Jogue uma partida para entrar no placar.'),l);
}
function pMissoes(){
  const l=el('ul','miss');for(const q of MISSOES){const n=S.mi[q.id]||0,fim=n>=q.m.length,i=Math.min(n,q.m.length-1),v=fim?1:q.de=='tot'?Math.min(1,(S.st[q.k]||0)/q.m[i]):q.k=='m'?Math.min(1,S.best/q.m[i]):0;
    const li=el('li',fim?'ok':''),tx=el('div'),bar=el('div','barra'),in_=el('i');in_.style.width=v*100+'%';bar.append(in_);tx.append(el('strong','',q.t(q.m[i])),bar,el('small','',fim?'Tudo concluído':q.de=='tot'?`${Math.min(S.st[q.k]||0,q.m[i])} de ${q.m[i]}`:`Etapa ${n+1} de ${q.m.length}`));li.append(tx,el('b','',fim?'':'+'+PREMIO[i]));l.append(li)}
  const h=el('ul','miss');for(const q of diarias()){const ok=S.md.ok.includes(q.id),v=Math.min(q.n,S.md.v[q.k]||0),li=el('li',ok?'ok':''),tx=el('div'),bar=el('div','barra'),n=el('i');n.style.width=(ok?100:v/q.n*100)+'%';bar.append(n);tx.append(el('strong','',q.t),bar,el('small','',ok?'Feita! Volte amanhã':v+' de '+q.n));li.append(tx,el('b','',ok?'':'+20'));h.append(li)}
  painel('Missões',abasM(0),el('h3','sub','Hoje'),h,el('h3','sub','Sempre'),l);
}
function pColecao(){
  const f=Object.entries(CHARS).map(([k,c])=>{
    const s=el('section','col'),q=el('canvas'),ks=Object.keys(c.cores),t=ks.filter(x=>has(k,x)),d=el('div'),r=el('div','bolas');q.width=210;q.height=180;retrato(q,k,t[0]||ks[0]);
    ks.forEach(x=>{const[b,on]=bola(k,x);b.onclick=()=>{on?(volta(),S.ch=k,S.cor=x,save(),menu()):abre(k,x)};r.append(b)});
    d.append(el('h3','',c.nome+' '),el('p','',c.hab+': '+c.habT.toLowerCase()),r);d.firstChild.append(el('small','',`${t.length} de ${ks.length}`));if(t.length){const n=nivelP(k);d.insertBefore(el('p','rc','Nível '+n+(n>1?': '+EFEITO[k](n-1).toLowerCase():' de 5')),r)}if(S.rc[k])d.insertBefore(el('p','rc','Recorde com '+c.art+' '+c.nome+': '+S.rc[k]+' m'),r);s.append(q,d);return s});
  painel('Coleção',el('p','leg',`Você tem ${S.open.length} de ${totalCores}. Cada brinquedo Spark desbloqueia o personagem na cor dele.`),...f);
}

/* desenha uma peça do cenário dentro de um quadrinho da ajuda */
/* paisagem em miniatura de um mapa ou de uma altura, desenhada com o próprio cenário */
function mini(mapa,cam,ch){
  const c=el('canvas');c.width=480;c.height=300;const o=[g,W,H,PW,G.cam,G.mapa,G.noite];g=c.getContext('2d');g.scale(1.5,1.5);W=PW=320;H=200;G.cam=cam;G.mapa=mapa;
  try{fundo();const pl=peleP(cam+120);if(ch)ch.forEach((k,i)=>{const cor=Object.keys(CHARS[k].cores);boneco(g,k,cor.find(q=>has(k,q))||cor[0],160+(i-(ch.length-1)/2)*86,-cam-22,.72,1,{p:0,lx:0,ly:0,noite:0})});else if(cam<-15000&&pl)for(const[x,y]of[[70,140],[170,96],[262,52]])plata({x:x-160,y:cam+y,w:72,tipo:'fixa',v:0,sq:0})}
  finally{[g,W,H,PW,G.cam,G.mapa,G.noite]=o}return c;
}
function abasP(n){const d=el('div','abas');[['Começo',pMapa],['Viagem',pViagem],['Álbum',pAlbum]].forEach(([t,f],i)=>{const b=el('button','',t);b.setAttribute('aria-pressed',i==n);b.onclick=()=>{Som.fx('toque');f();$('pC').scrollTop=0};d.append(b)});return d}
/* eventos: o que está valendo agora e o calendário dos próximos */
function pEvento(){
  const dia=d=>(d.getDate()==1?'1º':d.getDate())+' de '+MESES[d.getMonth()],f=[];
  if(EVENTO){const tem=S.acs.includes(EVENTO.premio),c=el('div','evA'),q=el('canvas'),t=el('div');q.width=210;q.height=180;retrato(q,S.ch,S.cor,S.ch=='pipo'?.84:.95,EVENTO.premio);
    t.append(el('strong','',EVENTO.n),el('small','',ateEv),el('p','',tem?'Prêmio ganho: '+ACESS[EVENTO.premio].n.toLowerCase()+'! Cada peça agora vale pérolas.':'Junte '+META_EV+' '+EVENTO.peca+' em qualquer jogo e ganhe: '+ACESS[EVENTO.premio].n.toLowerCase()+'.'),el('b','',Math.min(nEv(),META_EV)+' de '+META_EV));c.append(q,t);f.push(c)}
  const u=el('ul','miss ags');for(const a of agenda().filter(a=>!EVENTO||a.id!=EVENTO.id||!a.ja)){const li=el('li'),q=el('canvas'),t=el('div');q.width=q.height=96;pintaPeca(q,a.id);t.append(el('strong','',EVENTOS[a.id].n),el('small','','De '+dia(a.i)+' a '+dia(a.f)));li.append(q,t);u.append(li)}
  painel('Eventos',...f,el('p','leg','Próximos eventos. Cada um começa sozinho na data, em todos os jogos.'),u);
}
function pMapa(){
  const gr=el('div','mapas'),vai=m=>{S.mapa=m;save();G.mapa=mapaDe();climaZ();Som.fx('toque');const y=$('pC').scrollTop;pMapa();$('pC').scrollTop=y};
  const au=el('button','casa');au.append(el('strong','','Cada um na sua casa'),el('small','',CHARS[S.ch].nome+' começa em: '+MAPAS[CASA[S.ch]].n));au.setAttribute('aria-pressed',S.mapa<0);au.onclick=()=>vai(-1);
  MAPAS.forEach((m,i)=>{const b=el('button','lugar');b.append(mini(i,-178,Object.keys(CASA).filter(k=>CASA[k]==i)),el('strong','',m.n),el('small','',m.s));if(m.rg)b.append(el('small','regra',m.rg));b.setAttribute('aria-pressed',S.mapa==i);b.onclick=()=>vai(i);gr.append(b)});
  painel('Mapa',abasP(0),el('p','leg','Escolha onde a subida começa. Da noite em diante, o caminho é o mesmo.'),au,gr);
}
/* todos os cenários da subida; os que ainda não alcançou ficam em segredo */
function pViagem(){
  const u=el('div','viagem'),n=ZONAS.filter(z=>S.best>=z[0]).length;
  ZONAS.map((z,i)=>{const tem=S.best>=z[0],l=el(tem&&i?'button':'div','trecho'+(tem?'':' seg')),t=el('div');l.append(tem?mini(G.mapa,i?-(z[0]*10+(i<3?700:1000)):-178):el('span','','?'));t.append(el('strong','',tem?nomeZ(i):'Cenário secreto'),el('small','',tem?'A partir de '+z[0].toLocaleString('pt-BR')+' m':'Suba '+z[0].toLocaleString('pt-BR')+' m para descobrir'));if(tem&&i){t.append(el('b','','Treinar aqui'));l.onclick=()=>{Som.fx('toque');treina(i)}}l.append(t);u.append(l)});
  painel('Mapa',abasP(1),el('p','leg','Você descobriu '+n+' de '+ZONAS.length+' cenários.'),u);
}
function pAlbum(){
  const u=el('div','album');
  FIGS.forEach(f=>{const tem=S.fig.includes(f.id),l=el('div',tem?'fig':'fig falta');l.append(tem?mini(f.m,f.z?-(ZONAS[f.z][0]*10+(f.z<3?700:1000)):-178):el('span','','?'),el('small','',tem||S.best>=ZONAS[f.z][0]?f.n:'Secreto'));u.append(l)});
  painel('Mapa',abasP(2),el('p','leg','Você tem '+S.fig.length+' de '+FIGS.length+' figurinhas. Cada cenário esconde uma, que nem sempre aparece. Não vale no treino nem no desafio do dia.'),u);
}
function icone(f){const c=el('canvas');c.width=c.height=132;const o=g,m=[G.cam,G.noite];g=c.getContext('2d');g.scale(2,2);G.cam=0;G.noite=0;try{f(-W/2+33)}finally{g=o;[G.cam,G.noite]=m}return c}
function pAjuda(){
  const li=(c,t,s)=>{const l=el('li'),d=el('div');d.append(el('strong','',t),el('small','',s));l.append(c,d);return l},u=el('ul','ajuda'),c=CHARS[S.ch],r=el('canvas');r.width=r.height=132;retrato(r,S.ch,S.cor,.55);
  u.append(li(r,'Arraste o dedo para os lados','Os pulos são automáticos. No computador, use as setas.'),
    li(icone(x=>g.drawImage(perolaS(0),15,15,36,36)),'Junte '+CARGA+' pérolas',c.hab+': toque no botão para usar a habilidade.'),
    li(icone(x=>item({x,y:33,f:0,k:'bau'})),'Baú','Fica nos cantos. Guarda pérolas, escudo ou habilidade cheia.'),
    ...DICAS.map(([k,t,s])=>li(icone(x=>item({x,y:33,f:0,k})),t,s)),
    li(icone(x=>{g.translate(0,10);plata({x,y:20,w:58,tipo:'fixa',v:0,sq:0,fragil:1})}),'Plataforma rachada','Aguenta só um pulo.'),
    li(icone(x=>{g.translate(0,10);plata({x,y:20,w:58,tipo:'fixa',v:0,sq:0});g.strokeStyle='#ffb020';g.lineWidth=3;g.beginPath();g.ellipse(33,14,12,4,0,0,TAU);g.stroke()}),'No meio','Cinco pousos seguidos no centro rendem 3 pérolas.'),
    li(icone(x=>inimigo({x,y:33,k:0,f:0})),'Inimigos','Pule em cima deles. Pancada de lado ou por baixo derruba você.'));
  u.append(li(icone(x=>{g.scale(.4,.4);chefe({x:x+49.5,y:100,k:0,hp:3,d:1,dor:0})}),'Chefões','Pule três vezes em cima. A cada golpe ficam mais rápidos.'),li(icone(x=>inimigo({x,y:33,k:6,f:.2-G.t})),'Nuvem de raio','Quando piscar, saia de baixo dela.'));
  u.append(li(icone(x=>inimigo({x,y:28,k:4,f:0})),'Água-viva','Pisada, ela joga você bem mais alto.'));
  if(proprio&&/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone){const c=icone(()=>{g.strokeStyle='#07409c';g.lineWidth=4;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(33,38);g.lineTo(33,12);g.moveTo(24,20);g.lineTo(33,11);g.lineTo(42,20);g.moveTo(23,28);g.lineTo(16,28);g.lineTo(16,54);g.lineTo(50,54);g.lineTo(50,28);g.lineTo(43,28);g.stroke()});u.append(li(c,'Deixe o jogo na tela inicial','No Safari, toque em Compartilhar e em Adicionar à Tela de Início.'))}
  const p=el('div','par');for(const k of['mus','som',...(navigator.vibrate?['vib']:[]),'fan']){const b=el('button','alt liga');b.dataset.liga=k;b.append(el('span'));p.append(b)}
  const tb=el('button','alt');tb.textContent='Jogar com o tutorial';tb.onclick=()=>{G.forca=1;novo(0)};u.append(li(icone(()=>{g.globalAlpha=.5;boneco(g,S.ch,S.cor,33,36,.5,1,{p:0,lx:0,ly:0,noite:0});g.globalAlpha=1}),'Fantasma','Mostra o caminho da sua melhor subida, para você tentar passar.'));const sb=el('button','alt liga');sb.dataset.sen=1;painel('Como jogar',tb,u,p,sb);botoesSom();
}
/* presente diário: cresce até o sétimo dia seguido */
const ontem=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
function presente(){const h=hoje();if(S.pres.d==h)return;S.pres={d:h,n:S.pres.d==ontem()?S.pres.n+1:1};const v=5+5*Math.min(7,S.pres.n);S.per+=v;save();Som.fx('compra');menu();$('hC').classList.add('viva');$('hC').textContent='Presente do dia: +'+v+' pérolas. Volte amanhã para ganhar '+(S.pres.n<7?'mais!':'de novo!')}

/* ---------- Desbloqueio ---------- */
let alvoU=null,deOnde='menu';
function abre(ch,cor){
  alvoU=ch?[ch,cor]:null;deOnde=G.modo;const c=ch&&CHARS[ch],so=c&&hasCh(ch);
  $('uC').hidden=!c;if(c)retrato($('uC'),ch,cor,.95);
  $('uT').textContent=!c?'Desbloquear brinquedo':so?`${c.nome} ${c.cores[cor].n.toLowerCase()}`:`Desbloqueie ${c.art} ${c.nome}`;
  $('uP').textContent=!c?'Aponte a câmera do celular para o QR Code do seu brinquedo ou digite o código.':
    (so?'Esta cor entra no jogo com o QR Code do brinquedo.':`${c.hab}: ${c.habT.toLowerCase()} ${c.art.toUpperCase()} ${c.bicho} entra no jogo com o QR Code do brinquedo e traz um acessório exclusivo.`);
  $('uL').hidden=!c;if(c){$('uL').href=c.loja;$('uL').textContent=`Ver ${c.art} ${c.nome} na loja`}
  $('uT1').hidden=!c||S.tst==hoje()||has(ch,cor);if(c)$('uT1').textContent=`Testar ${c.art} ${c.nome} numa partida`;
  $('uI').value='';$('msg').textContent='';$('uF').hidden=false;$('uD').hidden=!c;$('uUse').hidden=true;$('unl').hidden=false;
}
/* Protótipo: o código é só "personagem-cor". Na versão final, cada brinquedo terá um código único conferido em servidor. */
function libera(cod){
  const id=cod.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s_]+/g,'-');
  const i=id.indexOf('-'),ch=id.slice(0,i),cor=id.slice(i+1);
  if(i<0||!Object.hasOwn(CHARS,ch)||!Object.hasOwn(CHARS[ch].cores,cor))return null;
  const nova=!has(ch,cor);if(nova)S.open.push(ch+'-'+cor);const ac=brinde(ch);if(nova||ac)save();
  return{ch,cor,nova,ac};
}
function festa(r){
  const c=CHARS[r.ch];alvoU=[r.ch,r.cor];$('uC').hidden=false;retrato($('uC'),r.ch,r.cor,r.ac?.84:.95,r.ac);
  $('uT').textContent=r.nova?`${c.nome} liberad${c.art}!`:`Você já tem ${c.art} ${c.nome}`;
  $('uP').textContent=`Cor: ${c.cores[r.cor].n.toLowerCase()}. ${c.hab}: ${c.habT.toLowerCase()}`+(r.ac?` Acessório exclusivo: ${ACESS[r.ac].n.toLowerCase()}!`:'');alvoU.ac=r.ac;
  $('msg').textContent='';$('uF').hidden=$('uD').hidden=$('uL').hidden=$('uT1').hidden=true;$('uUse').hidden=false;$('unl').hidden=false;
  Som.fx('libera');if(r.nova||r.ac)confete();
}
function confete(){if(calm)return;const c=$('unl');for(let i=0;i<46;i++){const e=el('i','conf');e.style.cssText=`left:${R()*100}%;background:${['#ff6b2c','#ffd257','#4fb8ff','#ff6f91','#5fe01f'][i%5]};animation-delay:${R()*.5}s;animation-duration:${1.4+R()}s`;c.append(e);setTimeout(()=>e.remove(),3200)}}

/* ---------- Foto para compartilhar ---------- */
const logo=new Image();logo.src='logo.png';
let fotoB=null;
function foto(){
  const c=$('fC'),x=c.getContext('2d'),w=c.width=1080,h=c.height=1350,a=+$('fimM').textContent.replace(/\D/g,''),[s1,s2]=a<200?['#23b4ee','#0a58b4']:ceu(a*10);
  const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,s1);q.addColorStop(1,s2);x.fillStyle=q;x.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){x.globalAlpha=.15+R()*.4;disc(x,R()*w,R()*h,a<200?4+R()*22:1+R()*4,a<200?null:'#fff',a<200?'#fff':null,3)}x.globalAlpha=1;
  const gl=x.createRadialGradient(w/2,720,40,w/2,720,520);gl.addColorStop(0,'#ffffff66');gl.addColorStop(1,'#ffffff00');x.fillStyle=gl;x.fillRect(0,0,w,h);
  boneco(x,S.ch,S.cor,w/2,760,S.ch=='pipo'||S.ch=='caco'||S.ch=='zeca'?5.8:5,1,{ac:S.ac,p:0,wave:S.ch!='caco'&&S.ch!='zeca',lx:0,ly:0,noite:a>520?1:0});
  x.textAlign='center';x.lineJoin='round';const tx=(s,y,t,cr='#fff')=>{x.font=`400 ${t}px "Lilita One",sans-serif`;x.lineWidth=t*.16;x.strokeStyle='#07265c';x.strokeText(s,w/2,y);x.fillStyle=cr;x.fillText(s,w/2,y)};
  tx('Subi '+a+' m!',210,150);tx('com '+CHARS[S.ch].art+' '+CHARS[S.ch].nome,300,64,'#ffe27a');tx('Pulo Estelar',1235,92);
  x.font='800 34px Nunito,sans-serif';x.lineWidth=8;x.strokeStyle='#07265c';x.strokeText(LINK.replace('https://','').replace(/\/$/,''),w/2,1300);x.fillStyle='#fff';x.fillText(LINK.replace('https://','').replace(/\/$/,''),w/2,1300);
  if(logo.complete&&logo.naturalWidth){x.save();x.beginPath();x.roundRect(40,1120,210,140,26);x.clip();x.drawImage(logo,40,1120,210,140);x.restore()}
  fotoB=null;try{c.toBlob(b=>{fotoB=b;const f=b&&new File([b],'pula-pipo.png',{type:'image/png'});let ok=false;try{ok=!!(f&&navigator.canShare?.({files:[f]}))}catch{}$('fS').hidden=!ok;$('fH').textContent=ok?'Mande para os amigos tentarem passar você.':'Segure o dedo na imagem para salvar.';$('fI').src=c.toDataURL('image/png')},'image/png')}catch{}
  $('foto').hidden=false;
}
$('fS').onclick=()=>{navigator.share({files:[new File([fotoB],'pula-pipo.png',{type:'image/png'})],text:'Subi '+$('fimM').textContent+' no Pulo Estelar! Consegue passar? '+LINK}).catch(()=>{})};
$('desa').onclick=async()=>{const a=$('fimM').textContent.replace(/\D/g,''),url=LINK+'#meta-'+a+'-'+G.fimCh,text='Subi '+a+' m no Pulo Estelar! Consegue passar? ',b=$('desa');
  if(navigator.share)try{await navigator.share({text,url});return}catch(e){if(e.name=='AbortError')return}
  let ok=0;try{await navigator.clipboard.writeText(text+url);ok=1}catch{}b.textContent=ok?'Link copiado':'Não deu';setTimeout(()=>b.textContent='Desafiar',2200)};
$('fX').onclick=()=>$('foto').hidden=true;$('share').onclick=foto;

/* ---------- Botões e controles ---------- */
$('uF').onsubmit=e=>{e.preventDefault();const r=libera($('uI').value);if(r)festa(r);else{Som.fx('nega');$('msg').textContent='Código não encontrado. Confira e tente de novo.'}};
$('uS').onclick=()=>festa(libera(alvoU.join('-')));
$('uT1').onclick=()=>testa(...alvoU);
$('uUse').onclick=()=>{volta();[S.ch,S.cor]=alvoU;if(alvoU.ac)S.ac=alvoU.ac;save();menu()};
$('uX').onclick=()=>{if((deOnde=='menu'||deOnde=='hub')&&$('painel').hidden)menu();else{$('unl').hidden=true;if(!$('painel').hidden&&$('pT').textContent=='Coleção'){const y=$('pC').scrollTop;pColecao();$('pC').scrollTop=y}}};
$('code').onclick=()=>abre();$('bAc').onclick=pAcess;$('bMi').onclick=pMissoes;$('bCo').onclick=pColecao;$('pX').onclick=()=>{$('pM').textContent='';menu()};
$('bMa').onclick=pMapa;$('bAj').onclick=pAjuda;$('pres').onclick=presente;
$('play').onclick=()=>novo(0);$('evt').onclick=()=>{S.mapa=4;save();novo(0)};$('again').onclick=()=>G.treino?treina(G.treino):novo(G.dia);$('dia').onclick=()=>novo(1);
$('volta').onclick=menu;
/* sair ou reiniciar no meio guarda as pérolas já juntadas e o recorde */
const larga=()=>{const a=alt();guardaFan(a);if(!G.treino&&(G.r.per||a>S.best)){const q=[S.ch,S.cor];S.per+=G.r.per;G.r.per=0;S.best=Math.max(S.best,a);if(!G.tst)S.rc[S.ch]=Math.max(S.rc[S.ch]||0,a);if(G.tst)[S.ch,S.cor]=G.tst.de;save();[S.ch,S.cor]=q}};
$('sair').onclick=()=>{if(G.antes){guardaJ();return hub()}larga();G.forca=0;menu()};
$('rei').onclick=()=>{if(G.antes){guardaJ();return iniciaJ(G.antes)}larga();last=performance.now();const t=G.tst;G.tst=null;G.treino?treina(G.treino):novo(G.dia,t)};
$('chS').onclick=continua;$('chN').onclick=fim;
const pausa=()=>{if(G.modo=='jogo'||ehMini(G.modo)){G.antes=ehMini(G.modo)?G.modo:null;JOGOS[G.antes]?.parou?.();G.modo='pausa';Som.abafa(1);telas('hud','pausa')}};
/* pausa ao encostar: logo depois de deslizar, o navegador pode engolir o clique */
const pausa1=()=>{if(G.modo!='pausa')pausa()};$('pau').onpointerdown=e=>{if(!e.button)pausa1()};$('pau').onclick=pausa1;$('cont').onclick=()=>{last=performance.now();G.modo=G.antes||'jogo';Som.abafa(0);telas('hud');JOGOS[G.antes]?.voltou?.()};
/* um toque cala música e efeitos; o próximo devolve como estava */
$('mudo').onclick=()=>{$('volH').hidden=!$('volH').hidden;Som.fx('toque')};
$('volM').onclick=()=>{if(semSom()){religa();if(!S.vol)S.vol=.5}else{S.sm=[S.mus,S.som];S.mus=S.som=false}save();aplicaSom();Som.fx('toque')};
for(const r of document.querySelectorAll('[data-vol]')){r.oninput=()=>{S.vol=r.value/100;if(S.vol)religa();aplicaSom()};r.onchange=()=>{save();Som.fx('perola',3)}}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#volH,#mudo'))$('volH').hidden=true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-liga]');if(!b)return;const k=b.dataset.liga;S[k]=!S[k];if((k=='mus'||k=='som')&&S[k]&&!S.vol)S.vol=.5;save();aplicaSom();Som.fx('toque');if(k=='vib')vibra(30);if(k=='fan'&&G.modo=='pausa'&&!G.antes&&!G.treino&&!G.dia&&!G.tst){G.fan=S.fan?FAN:null;pinta()}});
$('ink').onpointerdown=e=>{e.preventDefault();habilidade()};
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&(G.modo=='hub'||G.modo=='menu')&&!/evento=/.test(location.search)&&eventoDe(new Date())?.id!=EVENTO?.id)return location.reload(); // virou a data com o jogo aberto
  if(document.hidden)pausa();Som.dorme(document.hidden)});
document.addEventListener('pointerdown',()=>Som.toca());document.addEventListener('keydown',()=>Som.toca());document.addEventListener('touchend',()=>Som.toca());
document.addEventListener('contextmenu',e=>{if(e.target.id!='fI')e.preventDefault()});
let px=null,pid=null;
cv.addEventListener('pointerdown',e=>{
  if(G.modo=='menu'&&!(G.mj>0)&&Math.abs(e.clientX-innerWidth/2)<130){G.mj=1;Som.fx('pulo',S.ch);const f=FALAS[S.ch],b=$('fala');G.fi=((G.fi??-1)+1)%f.length;b.textContent=f[G.fi];b.classList.remove('vai');void b.offsetWidth;b.classList.add('vai');puff(0,G.cam+(innerHeight-$('folha').offsetHeight)/K-20,10,'#fff',160)}
  px=e.clientX;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch{}});
cv.addEventListener('pointermove',e=>{if(px===null||e.pointerId!=pid||G.modo!='jogo')return;G.tx=clamp(G.tx+(e.clientX-px)/K*SEN[S.sen],-PW/2+38,PW/2-38);if(Math.abs(e.clientX-px)>1)G.move1();px=e.clientX});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(e.pointerId==pid)px=null});
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;keys[e.key]=1;if(G.modo=='jogo'&&(e.key==' '||e.key=='ArrowUp')){e.preventDefault();habilidade()}if(e.key=='Escape')G.modo=='pausa'?$('cont').click():pausa()});
addEventListener('keyup',e=>keys[e.key]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
addEventListener('resize',()=>{size();if(getComputedStyle($('gira')).display!='none')pausa()});

/* um link terminado em #caco-vermelho libera na hora: é o que o QR Code ou a tag NFC vai abrir */
const doLink=()=>{if(G.modo=='jogo'||G.modo=='pausa'||ehMini(G.modo))return;let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}const q=/^meta-(\d{2,5})-([a-z]+)$/.exec(h),al=q&&alvoOk({m:+q[1],ch:q[2]});if(al){S.al=al;save();G.casa='menu';menu();return}const r=h&&libera(h);if(r){menu();deOnde='menu';festa(r)}};
addEventListener('hashchange',doLink);

/* instalar na tela inicial e jogar sem internet: só no site próprio */
const proprio=/\.github\.io$|^localhost$|^127\./.test(location.hostname);
if(proprio&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let inst=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;$('inst').hidden=false});addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=()=>{inst?.prompt();inst=null;$('inst').hidden=true};

function start(d){
  let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
  leFan();load(o||d?.S);
  if(EVENTO&&S.evV!=idEv()){S.evV=idEv();S.mapa=4;save()} // evento novo: já começa nele; depois a pessoa troca no Mapa se quiser
  Som.vol(S.vol);Som.liga(S.mus,S.som);botoesSom();size();G.cam=-H*.5;G.casa='hub';menu();doLink();requestAnimationFrame(quadro);
  document.fonts?.ready.then(()=>{if(G.modo=='menu')size()});
}
window.jogo={G,S:()=>S,novo,habilidade};
