/* Lugares para começar e mundos do alto. rg é a regra do lugar; no desafio do dia ela não vale */
const MAPAS=[
  {n:'Recife',s:'Casa do Pipo e do Caco',clima:'mar'},
  {n:'Pântano',s:'Casa do Zeca e do Joca',rg:'Folhas que afundam',clima:'pantano',z:['Pântano','Copa do pântano','Pôr do sol'],ceu:['#4f8f7a','#cfe08a'],pl:'vitoria',e:['mosquito','libelula'],chefe:'Rei Mosquito'},
  {n:'Floresta',s:'Casa do Leco e da Lili',rg:'No meio do galho, pulo maior',clima:'floresta',z:['Floresta','Copa das árvores','Pôr do sol'],ceu:['#55b7e8','#d3f2b0'],pl:'galho',e:['abelha','cogu'],chefe:'Abelhão'},
  {n:'Montanha de neve',s:'Um passeio gelado',rg:'Escorrega um pouco',clima:'gelo',z:['Montanha de neve','Pico nevado','Pôr do sol'],ceu:['#6fa8e6','#e9f4ff'],pl:'neve',e:['bolaneve','boneco'],chefe:'Bolão de Neve'}
];
const CASA={pipo:0,caco:0,leco:2,lili:2,joca:1,zeca:1};
/* a partir de 1.500 m; os que não têm pl são trechos de espaço aberto */
const MUNDOS=[
  {m:1500,n:'Mundo dos doces',ceu:['#e86aa6','#ffc9de'],pl:'doce',e:'bala',chefe:'Balão Azedo',clima:'doce',claro:1},
  {m:1900,n:'Cidade neon',ceu:['#12082e','#4a1470'],pl:'neon',e:'robo',chefe:'Robozão',clima:'neon'},
  {m:2300,n:'Nebulosa',ceu:['#041a30','#0b4a5e'],clima:'nebula'},
  {m:2700,n:'Caverna de cristal',ceu:['#1b1450','#3f5fc4'],pl:'cristal',e:'cristal',chefe:'Cristalão',clima:'gelo'},
  {m:3200,n:'Reino do vulcão',ceu:['#3a0d12','#c2401c'],pl:'lava',e:'fogo',chefe:'Labareda',clima:'lava'},
  {m:3700,n:'Jardim dos cogumelos',ceu:['#123d4a','#3fa08c'],pl:'cogu',e:'cogu',chefe:'Cogumelão',clima:'floresta'},
  {m:4300,n:'Planeta gelado',ceu:['#2f6fb5','#bfe6ff'],pl:'gelo',e:'bolaneve',chefe:'Bolão Gelado',clima:'gelo',claro:1},
  {m:4900,n:'Templo dourado',ceu:['#7a3d10','#f2b544'],pl:'ouro',e:'sol',chefe:'Sol Zangado',clima:'pantano',claro:1},
  {m:5500,n:'Fábrica de brinquedos Spark',ceu:['#2b2f45','#6b5fa8'],pl:'fabrica',e:'engrenagem',chefe:'Engrenagem Mestra',clima:'neon'},
  {m:6100,n:'Oceano das estrelas',ceu:['#04223f','#0f7f9c'],pl:'concha',e:'estrela',chefe:'Estrelão',clima:'mar'},
  {m:6800,n:'Vila fantasma',ceu:['#1a1030','#5b4a86'],pl:'tumba',e:'fantasma',chefe:'Assombrão',clima:'noite'},
  {m:7500,n:'Mundo de papel',ceu:['#8fb8d8','#f3ead2'],pl:'papel',e:'papel',chefe:'Papelão',clima:'doce',claro:1},
  {m:8200,n:'Ponte do arco-íris',ceu:['#4f86e8','#ffd6f0'],pl:'arco',e:'nuvinha',chefe:'Nuvem Rabugenta',clima:'ceu',claro:1},
  {m:9000,n:'Terra dos sonhos',ceu:['#3b2a7a','#f0a6d8'],pl:'sonho',e:'relogio',chefe:'Despertador',clima:'nebula'},
  {m:10000,n:'Fim do universo',ceu:['#12041f','#5a1236'],clima:'espaco'}
];
for(const w of MUNDOS)ZONAS.push([w.m,w.n,w.clima]);
/* regra própria de cada mundo, mostrada na chegada */
const REGRA={doce:'Chão macio: pulos mais altos',neon:'Plataformas que piscam',cristal:'Cair no meio dá um superpulo',lava:'Cuidado com as bolas de fogo',cogu:'Cogumelos jogam bem alto',gelo:'Tudo escorrega',ouro:'Pérolas valem o dobro',fabrica:'Molas superfortes',concha:'A queda é mais lenta',tumba:'Plataformas que somem de longe',papel:'O vento empurra',arco:'Pérolas caem do céu',sonho:'Gravidade leve'};
/* álbum: uma figurinha escondida em cada lugar de partida e em cada cenário da subida */
const FIGS=[...MAPAS.slice(1).map((m,i)=>({id:'p'+(i+1),n:m.n,m:i+1,z:0})),...ZONAS.map((z,i)=>({id:''+z[0],n:z[1],m:0,z:i}))];
const figId=i=>i==0&&G.mapa&&G.mapa<4?'p'+G.mapa:''+ZONAS[i][0];
const mundoEm=h=>{let r=null;for(const w of MUNDOS)if(h>=w.m*10)r=w;return r};
const peleP=y=>G.mapa&&y>-3800?MAPAS[G.mapa].pl:y<-15000?mundoEm(-y).pl:null;
/* plataforma neon apagada: dá para ver a sombra dela, mas não para pisar */
const apagada=p=>p.v==0&&p.tipo=='fixa'&&!p.mola&&p.y<-15000&&mod(G.t+p.f,3.4)>2.5&&mundoEm(-p.y).pl=='neon';
const peleE=(k,y)=>G.mapa&&(k==0||k==4)?MAPAS[G.mapa].e[k==0?0:1]:k==3&&y<-15000?mundoEm(-y).e:null;

/* ---- plataformas ---- */
const PL={
  vitoria:{k:'folha',c:'#3f9b3a',t:'#8ed15a'},galho:{k:'pinga',c:'#8a5a30',t:'#63b53c'},neve:{k:'pinga',c:'#7aa7d6',t:'#ffffff'},
  doce:{k:'pinga',c:'#b9743a',t:'#ff8fc0',g:1},neon:{k:'neon',c:'#1b1140',t:'#3ff2ff',e:1},cristal:{k:'caco',c:'#6a7dff',t:'#c4f4ff'},
  lava:{k:'caco',c:'#3a2226',t:'#ff8a2a',e:1},cogu:{k:'cupula',c:'#f3e3c4',t:'#e5484d'},gelo:{k:'caco',c:'#8fd0f5',t:'#f4fcff'},
  ouro:{k:'prancha',c:'#d99a1e',t:'#ffe38a'},fabrica:{k:'prancha',c:'#5b6480',t:'#ffc933',z:1},concha:{k:'pinga',c:'#e8c48a',t:'#35d0c0'},
  tumba:{k:'caco',c:'#57506e',t:'#9b92bd',e:1},papel:{k:'prancha',c:'#fffdf4',t:'#dfe9f5',l:1},arco:{k:'arco',c:'#ffffff',t:'#ffffff'},
  sonho:{k:'pinga',c:'#ffe9c9',t:'#c7a2ff'}
};
const pelS=(id,w)=>sprite('pl'+id+w,w+10,44,g=>{
  const q=PL[id],x=5,y=8,gr=g.createLinearGradient(0,y,0,38);gr.addColorStop(0,cla(q.c,.12));gr.addColorStop(1,esc(q.c,.35));
  const corpo=(h,r)=>{g.fillStyle=gr;g.strokeStyle=esc(q.c,.55);g.lineWidth=1.5;g.beginPath();g.roundRect(x,y+2,w,h,r);g.fill();g.stroke()};
  if(q.k=='folha'){oval(g,x+w/2,y+9,w/2,9,esc(q.c,.35));oval(g,x+w/2,y+6,w/2,8,q.t,q.c,0,1.5);g.strokeStyle=q.c;g.lineWidth=1.3;for(const a of[-.8,-.4,0,.4,.8]){g.beginPath();g.moveTo(x+w/2,y+6);g.lineTo(x+w/2+a*w*.46,y+6+(1-Math.abs(a))*6);g.stroke()}for(let i=0;i<5;i++)oval(g,x+w*.8+Math.cos(i*1.26)*5,y+1+Math.sin(i*1.26)*3,4,2.6,'#ff9cc8','#d9578f',i,.6);disc(g,x+w*.8,y+1,2.2,'#ffe27a')}
  else if(q.k=='pinga'){corpo(18,8);g.fillStyle=q.t;g.beginPath();g.roundRect(x-1,y,w+2,9,5);g.fill();for(let i=0;i*11<w-10;i++){g.beginPath();g.roundRect(x+3+i*11,y+4,9,6+(i*7%4)*2.5,4.5);g.fill()}g.fillStyle='#ffffff77';g.fillRect(x+6,y+2,w*.35,2);if(q.g)for(let i=0;i*9<w-12;i++){g.save();g.translate(x+8+i*9,y+4+i%2*2);g.rotate(i*1.3);g.fillStyle=['#fff','#ffe04a','#6fe0ff'][i%3];g.fillRect(-2.5,-.8,5,1.8);g.restore()}}
  else if(q.k=='caco'){const p=[[x,y+3]];for(let i=0;i<=6;i++)p.push([x+w-w*i/6,y+(i%2?30:14)-Math.abs(i-3)*2.5]);poli(g,[[x+w,y+3],...p.slice(1),[x,y+3]],gr,esc(q.c,.55),1.5);poli(g,[[x+w*.3,y+6],[x+w*.45,y+6],[x+w*.36,y+20]],'#ffffff2e');g.fillStyle=q.t;g.beginPath();g.roundRect(x-1,y,w+2,7,3.5);g.fill()}
  else if(q.k=='neon'){g.fillStyle=q.c;g.beginPath();g.roundRect(x,y+2,w,15,4);g.fill();g.shadowColor=q.t;g.shadowBlur=6;g.strokeStyle=q.t;g.lineWidth=2.4;g.stroke();g.shadowColor='#ff4fd8';g.fillStyle='#ff4fd8';for(let i=0;i*13<w-16;i++)g.fillRect(x+8+i*13,y+8,7,3)}
  else if(q.k=='cupula'){g.fillStyle=q.c;g.strokeStyle='#a88b5c';g.lineWidth=1.3;g.beginPath();g.roundRect(x+w/2-9,y+10,18,23,6);g.fill();g.stroke();g.fillStyle=q.t;g.strokeStyle=esc(q.t,.45);g.beginPath();g.moveTo(x,y+15);g.bezierCurveTo(x+3,y-4,x+w-3,y-4,x+w,y+15);g.quadraticCurveTo(x+w/2,y+21,x,y+15);g.fill();g.stroke();for(const[a,b,r]of[[.2,10,3.4],[.42,5,4],[.66,8,3.4],[.84,12,2.6]])oval(g,x+w*a,y+b,r,r*.7,'#fff')}
  else if(q.k=='prancha'){corpo(16,3);g.fillStyle=q.t;g.fillRect(x+1,y+1,w-2,6);if(q.z)for(let i=0;i*12<w-8;i++)poli(g,[[x+3+i*12,y+1],[x+9+i*12,y+1],[x+6+i*12,y+7],[x+i*12+1,y+7]],'#22242e');g.strokeStyle=q.l?'#7fa6d9':esc(q.c,.3);g.lineWidth=1;if(q.l)for(const a of[9,13]){g.beginPath();g.moveTo(x+4,y+a);g.lineTo(x+w-4,y+a);g.stroke()}else for(const a of[.08,.92])disc(g,x+w*a,y+12,1.8,esc(q.c,.4))}
  else{['#ff5f6d','#ffb23e','#ffe74f','#5fe08a','#4fb8ff','#b57bff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.roundRect(x+i*1.5,y+i*3.2,w-i*3,4.5,2);g.fill()});for(const a of[0,1])for(const[dx,dy,r]of[[0,10,8],[9,13,6],[-3,16,6]])disc(g,x+w*a+(a?-dx:dx)*.8+(a?-3:3),y+dy,r,'#fff')}
},2);
function asas(w){const f=Math.sin(G.t*11)*9;for(const s of[-1,1]){g.beginPath();g.moveTo(s*w*.42,6);g.quadraticCurveTo(s*(w*.5+14),-14-f,s*(w*.5+22),-2-f);g.quadraticCurveTo(s*(w*.5+13),8,s*w*.42,12);g.fillStyle='#fff';g.strokeStyle='#8fa9cc';g.lineWidth=1.3;g.fill();g.stroke()}}

/* ---- plataforma móvel de cada mundo: topo em y=0, uns 84 de largura ---- */
const caixa=(x,y,w,h,r,c,b)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(b){g.strokeStyle=b;g.lineWidth=1.4;g.stroke()}};
const roda=(x,y,r,c)=>{disc(g,x,y,r,'#2b2f45','#11131f',1);disc(g,x,y,r*.5,c)};
const MOVEL={
  doce(){for(const x of[-26,0,26])roda(x,24,7,'#ffe04a');caixa(-42,0,84,20,8,'#ff8fc0','#a8356c');caixa(-42,0,84,7,4,'#fff3fa');for(const x of[-28,-10,10,28])disc(g,x,13,3,['#7ad0ff','#ffe04a'][x>0?1:0])},
  neon(){caixa(-44,1,88,14,7,'#1b1140','#ff4fd8');caixa(-20,15,40,6,3,'#3ff2ff');for(const s of[-1,1]){disc(g,s*36,8,3.4,s>0?'#fff6a8':'#ff4f6d');g.globalAlpha=.3;oval(g,s*26,24,13,4,'#3ff2ff');g.globalAlpha=1}},
  cristal(){for(const s of[-1,1])roda(s*24,25,7,'#c4f4ff');poli(g,[[-42,4],[42,4],[33,21],[-33,21]],'#5a4a78','#2c2144',1.5);for(let i=0;i<6;i++)poli(g,[[-36+i*12,5],[-30+i*12,-2],[-24+i*12,5]],['#7c8dff','#58d6ff','#c9a0ff'][i%3]);caixa(-43,1,86,5,2,'#c4f4ff')},
  lava(){const q=g.createLinearGradient(0,0,0,26);q.addColorStop(0,'#5a3a3a');q.addColorStop(1,'#241214');for(const s of[-1,1])oval(g,s*30,19,11,5,'#3a2226','#180a0c',s*.4,1);oval(g,0,12,42,12,q,'#180a0c',0,1.4);for(const x of[-22,-4,14])poli(g,[[x,6],[x+8,10],[x+3,17],[x+12,20],[x+1,18],[x+4,11]],'#ff8a2a');disc(g,45,10,7,'#5a3a3a','#180a0c',1);disc(g,47,8,1.8,'#ffe27a')},
  cogu(){for(const s of[-1,1])poli(g,[[s*12,14],[s*44,22+Math.sin(G.t*9)*4],[s*16,22]],'#ffffffcc','#9ab86a',1);oval(g,0,11,42,12,'#7bbf4a','#3c6b1e',0,1.5);for(const x of[-26,-9,9,26])disc(g,x,9+Math.abs(x)*.05,4,'#f4ffd0');disc(g,43,8,8,'#9ad65f','#3c6b1e',1.2);disc(g,45,6,2,'#111');g.strokeStyle='#3c6b1e';g.lineWidth=1.5;g.beginPath();g.moveTo(45,1);g.lineTo(50,-8);g.stroke()},
  gelo(){for(const y of[25]){g.strokeStyle='#8a4a22';g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(-42,y);g.lineTo(38,y);g.quadraticCurveTo(50,y,48,y-12);g.stroke()}for(const x of[-26,0,24]){g.fillStyle='#8a4a22';g.fillRect(x-1.5,10,3,15)}caixa(-42,1,82,11,5,'#e0383e','#7d141c');caixa(-42,0,82,5,3,'#f4fcff')},
  ouro(){const f=Math.sin(G.t*6)*2;poli(g,[[-42,3],[42,3],[46,13+f],[38,17],[-38,17],[-46,13-f]],'#a3243f','#5a0f20',1.3);caixa(-42,1,84,5,2,'#ffe38a','#a8700a');for(let i=0;i<5;i++)poli(g,[[-32+i*16,7],[-26+i*16,12],[-32+i*16,17],[-38+i*16,12]],'#ffd257');for(const s of[-1,1])for(const d of[0,4,8])g.fillRect(s*(40-d),17,1.6,7)},
  fabrica(){caixa(-44,0,88,22,11,'#39415a','#171b2b');caixa(-44,0,88,6,3,'#20243a');for(const x of[-32,-11,11,32]){disc(g,x,12,7,'#8d98b5','#20243a',1);g.save();g.translate(x,12);g.rotate(G.t*4);g.fillStyle='#ffc933';g.fillRect(-5,-1.3,10,2.6);g.restore()}},
  concha(){const a=Math.sin(G.t*4)*7;poli(g,[[-36,12],[-54,4+a],[-50,18+a]],'#2a6fb8','#0d3560',1.3);g.beginPath();g.moveTo(-42,12);g.bezierCurveTo(-30,-5,26,-4,44,9);g.bezierCurveTo(36,30,-22,28,-42,12);g.fillStyle='#3f8fdc';g.fill();g.strokeStyle='#0d3560';g.lineWidth=1.5;g.stroke();oval(g,8,19,26,5,'#dff4ff');disc(g,32,9,2.4,'#111');for(const x of[-18,-6,6])disc(g,x,6,1.8,'#dff4ff')},
  tumba(){caixa(-44,1,64,7,3,'#a8713c','#4a2c12');poli(g,[[18,0],[30,-1],[50,-3],[54,6],[50,15],[30,11],[18,9]],'#ffc45a','#7a4a10',1.4);g.strokeStyle='#a8700a';g.lineWidth=1.2;for(const y of[1,5,9]){g.beginPath();g.moveTo(28,5+(y-5)*.5);g.lineTo(50,y);g.stroke()}caixa(20,-1,6,11,2,'#8f5bd0');for(let i=0;i<4;i++){const k=mod(G.t*.8+i*.25,1);g.globalAlpha=1-k;forma('estrela',-30+i*18,12+k*20,3.5,'#e6d6ff')}g.globalAlpha=1},
  papel(){poli(g,[[-44,2],[44,2],[28,23],[-28,23]],'#fffdf4','#7f8fa8',1.4);poli(g,[[-16,2],[0,-1],[16,2],[0,23]],'#d5deea','#7f8fa8',1);g.strokeStyle='#7fa6d9';g.lineWidth=1;for(const y of[8,13,18]){g.beginPath();g.moveTo(-36+y*.7,y);g.lineTo(-14+y*.5,y);g.stroke()}},
  arco(){['#ff5f6d','#ffb23e','#ffe74f','#5fe08a','#4fb8ff','#b57bff'].forEach((c,i)=>{g.globalAlpha=.75;g.fillStyle=c;g.fillRect(-62,4+i*3,40,3)});g.globalAlpha=1;for(const[c,d]of[['#8fa9d8',1.4],['#ffffff',0]]){for(const[x,y,r]of[[-28,12,11],[28,12,11],[-10,14,12],[12,14,12]])disc(g,x,y,r+d,c);caixa(-38-d,1-d,76+d*2,14,7,c)}},
  sonho(){const f=Math.sin(G.t*5)*3;g.beginPath();g.moveTo(-42,6);g.quadraticCurveTo(-46,0,-36,1);g.quadraticCurveTo(0,3,36,1);g.quadraticCurveTo(46,0,42,6);g.quadraticCurveTo(39,12,43,20);g.quadraticCurveTo(0,17+f,-43,20);g.quadraticCurveTo(-39,12,-42,6);g.fillStyle='#e6d6ff';g.fill();g.strokeStyle='#7a5ab0';g.lineWidth=1.5;g.stroke();for(const x of[-22,0,22])forma('estrela',x,10,4,'#ffcf5a')}
};
/* cores da cauda do cometa em cada mundo */
const CAUDA={doce:['#fff','#ff8fc0','#ff4f9a'],neon:['#e8ffff','#3ff2ff','#ff4fd8'],cristal:['#fff','#9fb4ff','#5a4ae0'],cogu:['#fbffd0','#a8e05a','#3c9b3a'],gelo:['#fff','#9fe0ff','#3a8fe0'],ouro:['#fffbe0','#ffd257','#c98200'],fabrica:['#fff','#62d66b','#2a8f6a'],concha:['#e8fffb','#35d0c0','#0f7f9c'],tumba:['#f1ecff','#b58bff','#5b2aa0'],papel:['#fff','#9fb8d8','#5f7fa8'],arco:['#fff','#ffb23e','#b57bff'],sonho:['#fff7ea','#ff9fd0','#7a5ab0']};

/* ---- inimigos de cada lugar (desenhados em volta de 0,0) ---- */
const gomo=(x,y,r,a,b)=>{const q=g.createRadialGradient(x-r*.35,y-r*.4,1,x,y,r);q.addColorStop(0,cla(a,.55));q.addColorStop(.5,a);q.addColorStop(1,b);disc(g,x,y,r,q,esc(b,.35),1.3)};
const BICHO={
  mosquito(f,o){for(const s of[-1,1])oval(g,s*16,-13+f*3,13,6,'#e8fbffbb','#7fa8b8',s*-.5,1);g.strokeStyle='#2c3a2a';g.lineWidth=2;for(const s of[-9,0,9]){g.beginPath();g.moveTo(s,10);g.lineTo(s*1.5,24);g.stroke()}gomo(0,0,16,'#7d9a4c','#3d5224');poli(g,[[-3,8],[3,8],[0,24]],'#d9dfc0','#2c3a2a',1);o(6.5,-4,5)},
  libelula(f,o){for(const s of[-1,1])for(const a of[-.35,.25])oval(g,s*21,-4+a*22,17,5,'#d4f7ffcc','#4fa6b8',s*a+f*.08*s,1);oval(g,0,17,5,15,'#2fb7a8','#136157',0,1.3);gomo(0,-3,14,'#3fd0bd','#15796d');o(6,-6,4.8)},
  abelha(f,o){for(const s of[-1,1])oval(g,s*13,-17+f*2,8,12,'#ffffffcc','#8fb0cc',s*.5,1);poli(g,[[-4,16],[4,16],[0,25]],'#3a2410');gomo(0,0,19,'#ffc928','#c98200');g.save();g.beginPath();g.arc(0,0,18,0,TAU);g.clip();g.fillStyle='#3a2410';g.fillRect(-20,5,40,5);g.fillRect(-20,13,40,5);g.restore();o(7,-5,5)},
  cogu(f,o){g.fillStyle='#f6e8cb';g.strokeStyle='#9c8050';g.lineWidth=1.3;g.beginPath();g.roundRect(-12,-2,24,24,9);g.fill();g.stroke();g.fillStyle='#e5484d';g.strokeStyle='#8a1f26';g.beginPath();g.moveTo(-26,0);g.bezierCurveTo(-22,-32,22,-32,26,0);g.quadraticCurveTo(0,8,-26,0);g.fill();g.stroke();for(const[x,y,r]of[[-13,-9,4],[1,-17,5],[14,-8,4]])disc(g,x,y,r,'#fff');o(5.5,9,4)},
  bolaneve(f,o){gomo(0,0,21,'#eaf5ff','#8fb9e0');for(const a of[.3,1.6,2.9,4.2,5.4])disc(g,Math.cos(a+G.t)*14,Math.sin(a+G.t)*14,2,'#b9d6f0');o(7.5,-4,5);poli(g,[[-1,2],[2,7],[-9,8]],'#ff8a2a','#b0500c',1)},
  boneco(f,o){gomo(0,14,16,'#f4faff','#9dc2e6');gomo(0,-7,13,'#f4faff','#9dc2e6');g.fillStyle='#e0383e';g.beginPath();g.roundRect(-12,1,24,5,2);g.fill();g.fillRect(5,3,5,13);g.fillStyle='#2b2f45';g.fillRect(-13,-19,26,4);g.fillRect(-8,-30,16,12);o(5,-9,3.8)},
  bala(f,o){for(const s of[-1,1])poli(g,[[s*15,0],[s*31,-12+f*2],[s*27,0],[s*31,12-f*2]],'#ffe04a','#c98a00',1.3);gomo(0,0,19,'#ff5fa0','#b81f66');g.strokeStyle='#ffffff99';g.lineWidth=4;g.beginPath();g.arc(0,0,13,.4,2.7);g.stroke();o(7,-4,5)},
  robo(f,o){g.strokeStyle='#9fb0d8';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-18);g.lineTo(0,-27);g.stroke();disc(g,0,-28,3.5,f>0?'#ff4fd8':'#7a2468');g.fillStyle='#55618f';g.strokeStyle='#1d2344';g.lineWidth=1.6;g.beginPath();g.roundRect(-20,-18,40,36,9);g.fill();g.stroke();g.fillStyle='#8fa0d6';g.fillRect(-14,-14,28,5);g.fillStyle='#3ff2ff';for(let i=0;i<4;i++)g.fillRect(-11+i*6,8,4,5);o(8,-2,5)},
  cristal(f,o){g.save();g.rotate(f*.08);poli(g,[[0,-27],[17,-8],[12,20],[-12,20],[-17,-8]],'#7c8dff','#2b2f8a',1.5);poli(g,[[0,-27],[17,-8],[3,-4]],'#c9f2ff');poli(g,[[0,-27],[-17,-8],[3,-4]],'#a6b4ff');g.restore();o(6.5,0,4.8)},
  fogo(f,o){const a=f*3;g.fillStyle='#ff5a1f';g.strokeStyle='#8c1f05';g.lineWidth=1.4;g.beginPath();g.moveTo(0,21);g.bezierCurveTo(-28,20,-22,-8,-13,-16);g.quadraticCurveTo(-9,-7,-6,-13);g.quadraticCurveTo(-3,-26,3+a,-33);g.quadraticCurveTo(5,-17,11,-13);g.quadraticCurveTo(15,-15,15,-20+a);g.bezierCurveTo(27,-2,24,20,0,21);g.fill();g.stroke();oval(g,0,8,13,11,'#ffc43a');o(6.5,0,4.8)},
  sol(f,o){g.save();g.rotate(G.t*.6);for(let i=0;i<10;i++){const a=i/10*TAU;poli(g,[[Math.cos(a-.2)*18,Math.sin(a-.2)*18],[Math.cos(a)*29,Math.sin(a)*29],[Math.cos(a+.2)*18,Math.sin(a+.2)*18]],i%2?'#e07b12':'#ffb52e')}g.restore();gomo(0,0,19,'#ffd24a','#c77a0a');o(7,-3,5);g.strokeStyle='#6a3a05';g.lineWidth=2;g.beginPath();g.arc(0,14,5,3.5,5.9);g.stroke()},
  engrenagem(f,o){g.save();g.rotate(G.t*1.2);g.fillStyle='#8d98b5';g.strokeStyle='#39415a';g.lineWidth=1.5;g.beginPath();for(let i=0;i<32;i++){const a=i/32*TAU,r=i%4<2?25:19;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();g.restore();gomo(0,0,15,'#ffc933','#b57a05');o(6,-2,4.6)},
  estrela(f,o){g.save();g.rotate(f*.15);forma('estrela',0,0,23,'#a1441c');forma('estrela',0,0,20,'#ff8a5c');for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;disc(g,Math.cos(a)*15,Math.sin(a)*15,2,'#ffd6b8')}g.restore();o(5.5,-2,4.5)},
  fantasma(f,o){const a=f*2;g.fillStyle='#f1ecff';g.strokeStyle='#7b6bb0';g.lineWidth=1.5;g.globalAlpha*=.9;g.beginPath();g.moveTo(-19,20+a);g.lineTo(-19,-3);g.bezierCurveTo(-19,-30,19,-30,19,-3);g.lineTo(19,20-a);g.quadraticCurveTo(13,12,7,20+a);g.quadraticCurveTo(0,12,-7,20-a);g.quadraticCurveTo(-13,12,-19,20+a);g.fill();g.stroke();o(7,-6,5);oval(g,0,7,4,5,'#3a2a66')},
  papel(f,o){g.save();g.rotate(f*.12);poli(g,[[-20,-10],[-7,-21],[8,-17],[21,-9],[18,7],[9,20],[-9,18],[-21,8]],'#fffdf4','#8a93a8',1.5);g.strokeStyle='#b9c3d6';g.lineWidth=1.3;for(const q of[[-20,-10,-4,-9],[8,-17,2,-7],[18,7,5,9],[-9,18,-7,9]]){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()}g.restore();o(7,-1,5)},
  nuvinha(f,o){for(const[c,d]of[['#6d7fa8',1.5],['#f2f6ff',0]])for(const[x,y,r]of[[-16,4,12],[16,4,12],[-6,-7,14],[9,-6,13],[0,7,13]])disc(g,x,y,r+d,c);o(7,-2,5)},
  relogio(f,o){for(const s of[-1,1]){g.save();g.rotate(s*.6+f*.06);oval(g,0,-22,9,6,'#ffb52e','#8a5a05',0,1.3);g.restore();g.strokeStyle='#8a2a4a';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(s*9,15);g.lineTo(s*14,23);g.stroke()}gomo(0,0,20,'#ff6f91','#a82a55');disc(g,0,0,14,'#fff7ea','#8a2a4a',1.3);o(5.5,-3,4);g.strokeStyle='#3a1a2a';g.lineWidth=2;g.beginPath();g.moveTo(0,6);g.lineTo(6,9);g.moveTo(0,6);g.lineTo(0,1);g.stroke()}
};

/* ---- fundos ---- */
/* espalha n desenhos pela altura, com paralaxe v */
const espalha=(n,v,fn)=>{for(let i=0;i<n;i++){const y=mod(i*(H+320)/n-G.cam*v,H+320)-160,x=W*[.14,.82,.46,.93,.3,.66,.06,.56][i%8];g.save();g.translate(x,y);fn(i);g.restore()}};
const brilhos=(n,c,v=.3,r=2)=>{for(let i=0;i<n;i++){const x=mod(i*83.7+Math.sin(G.t*.6+i)*20,W),y=mod(i*117.3-G.t*(8+i%5*4)*Math.sign(v)-G.cam*Math.abs(v),H+20)-10;disc(g,x,y,r*(.6+i%3*.4),c)}};
const MOTIVO={
  doce(){espalha(6,.18,i=>{const r=34+i%3*12,c=['#ff5f8f','#7ad0ff','#ffd24a'][i%3];g.fillStyle='#fff';g.fillRect(-3,r-4,6,90);disc(g,0,0,r,'#fff');g.strokeStyle=c;g.lineWidth=r*.24;g.lineCap='round';g.beginPath();for(let a=0;a<15;a+=.3)g.lineTo(Math.cos(a+G.t*.2)*a*r/17,Math.sin(a+G.t*.2)*a*r/17);g.stroke()});brilhos(16,'#ffffffaa')},
  neon(){for(const[v,c,a]of[[.1,'#24104a',0],[.2,'#190a38',.5]])for(let i=0;i<7;i++){const w=W/5,x=(i+a)*w-w*.5,y=mod(i*211-G.cam*v,H*1.3)-H*.25;g.fillStyle=c;g.fillRect(x,y,w*.72,H*.7);g.fillStyle=i%2?'#ff4fd8aa':'#3ff2ffaa';for(let j=0;j<24;j++)if((i*7+j*5)%3)g.fillRect(x+8+j%4*(w*.16),y+14+(j>>2)*34,w*.08,12)}brilhos(18,'#ff9df0aa')},
  cristal(){espalha(8,.16,i=>{const s=i%2?-1:1,h=70+i%3*34;g.translate(s>0?-W*.1:W*.05,0);g.rotate(s*.9);for(const[a,k]of[[-.5,.7],[0,1],[.45,.6]]){const c=['#6a7dff','#58d6ff','#b07bff'][i%3];poli(g,[[a*50-15,40],[a*50-15,-h*k],[a*50,-h*k-24],[a*50+15,-h*k],[a*50+15,40]],c+'88',cla(c,.5)+'aa',1.5);poli(g,[[a*50-9,30],[a*50-9,-h*k],[a*50-3,-h*k],[a*50-3,30]],'#ffffff33')}});brilhos(20,'#d8f4ffcc',.3,1.6)},
  lava(){espalha(5,.14,i=>{const r=90+i%3*26;poli(g,[[-r,90],[-r*.35,-50],[r*.35,-50],[r,90]],grad(-50,90,'#2a0c10dd','#2a0c10aa','#2a0c1000'));poli(g,[[-r*.35,-50],[r*.35,-50],[r*.2,-22],[r*.06,10],[-r*.1,-20]],'#ff7a1fcc');oval(g,0,-50,r*.35,7,'#ffd24a')});brilhos(26,'#ffb04acc',.4,2.4)},
  cogu(){espalha(7,.17,i=>{const r=40+i%3*20,c=['#ff7a9c','#8f7bff','#5fe0d0'][i%3];g.fillStyle='#e9f5d8aa';g.beginPath();g.roundRect(-r*.16,0,r*.32,130,8);g.fill();g.fillStyle=c+'bb';g.beginPath();g.moveTo(-r,6);g.bezierCurveTo(-r*.8,-r,r*.8,-r,r,6);g.quadraticCurveTo(0,24,-r,6);g.fill();for(const[a,b]of[[-.45,-.25],[0,-.48],[.45,-.2]])disc(g,r*a,r*b,r*.11,'#ffffffbb')});brilhos(18,'#eaff9acc',.3,2)},
  gelo(){espalha(6,.13,i=>{const r=80+i%3*30;poli(g,[[-r,80],[-r*.3,-70],[0,-46],[r*.25,-96],[r,80]],grad(-96,80,'#ffffff99','#ffffff00'));poli(g,[[r*.25,-96],[r,80],[r*.3,80]],grad(-96,80,'#7fbfee88','#7fbfee00'))});neva(40)},
  ouro(){espalha(6,.16,i=>{g.globalAlpha*=.6;g.fillStyle='#b8761a';g.fillRect(-20,-90,40,190);g.fillStyle='#e8ab3c';for(const x of[-14,-4,6])g.fillRect(x,-90,6,190);g.fillStyle='#ffd980';g.beginPath();g.roundRect(-30,-106,60,18,4);g.fill();g.beginPath();g.roundRect(-30,98,60,18,4);g.fill()});brilhos(20,'#fff3b8cc')},
  /* homenagem à loja: carretéis de filamento e impressoras 3D */
  fabrica(){espalha(7,.17,i=>{g.globalAlpha*=.75;const c=['#ff5a5f','#3fb8ff','#ffc933','#62d66b'][i%4];if(i%2){disc(g,0,0,44,'#20243a');g.strokeStyle=c;g.lineWidth=17;g.beginPath();g.arc(0,0,27,0,TAU);g.stroke();g.strokeStyle=esc(c,.3);g.lineWidth=1;for(const r of[20,24,28,32]){g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()}disc(g,0,0,9,'#8d98b5');g.save();g.rotate(G.t*.7);g.fillStyle='#20243a';g.fillRect(-2,-9,4,18);g.restore()}
    else{g.strokeStyle='#20243a';g.lineWidth=8;g.strokeRect(-46,-56,92,104);const x=Math.sin(G.t*1.5+i)*26,h=mod(G.t*6+i*20,50);g.fillStyle='#8d98b5';g.fillRect(-42,30-h-26,84,5);poli(g,[[x-8,30-h-26],[x+8,30-h-26],[x,30-h-8]],'#ffc933');g.fillStyle=c;g.beginPath();g.roundRect(-20,36-h,40,h,[14,14,0,0]);g.fill();g.fillStyle='#39415a';g.fillRect(-36,36,72,6)}})},
  concha(){for(let i=0;i<5;i++){const x=W*(i*.24)+Math.sin(G.t*.3+i)*24;g.fillStyle='#8ff0ff18';poli(g,[[x,0],[x+40,0],[x+90-i*20,H],[x-30-i*20,H]],'#8ff0ff18')}espalha(7,.2,i=>{g.globalAlpha*=.8;if(i%2){const d=i%4==1?1:-1;g.translate(Math.sin(G.t*.5+i)*30,0);g.scale(d*1.5,1.5);g.drawImage(peixeS(['#ffd24a','#ff8fc0'][i%2]),-20,-13,40,26)}else forma('estrela',0,0,16+i*2,'#fff3b0')});brilhos(26,'#ffffffbb',.3,1.8)},
  tumba(){const lx=W*.74,ly=H*.2;disc(g,lx,ly,62,'#fff3c422');disc(g,lx,ly,42,'#efe6c0');espalha(6,.15,i=>{g.fillStyle='#1b1230cc';if(i%2){g.beginPath();g.roundRect(-26,-30,52,100,[26,26,0,0]);g.fill();g.fillStyle='#5b4a86';g.fillRect(-3,-14,6,30);g.fillRect(-11,-5,22,6)}else{g.fillRect(-44,-20,88,110);poli(g,[[-56,-20],[0,-82],[56,-20]],'#120b24cc');g.fillStyle='#ffc45a';g.fillRect(-26,6,16,22);g.fillRect(10,6,16,22)}});g.fillStyle='#cdbcff14';for(let i=0;i<4;i++)oval(g,mod(i*170+G.t*12,W+300)-150,H*(.3+i*.2),150,26,'#cdbcff1c')},
  papel(){g.strokeStyle='#6f9fd038';g.lineWidth=1;for(let y=mod(-G.cam*.12,34);y<H;y+=34){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}espalha(7,.18,i=>{g.globalAlpha*=.85;const c=['#ff8f8f','#7fc3ff','#9ee08a'][i%3];if(i%2){g.translate(Math.sin(G.t*.5+i)*40,0);poli(g,[[-34,4],[36,-16],[-6,14]],'#fff','#7f8fa8',1.2);poli(g,[[-6,14],[36,-16],[0,26]],'#d5deea','#7f8fa8',1.2)}else{poli(g,[[-50,40],[-50,-20],[0,-60],[50,-20],[50,40]],'#fff','#7f8fa8',1.2);poli(g,[[-58,-16],[0,-62],[58,-16]],c,'#7f8fa8',1.2);poli(g,[[-10,40],[-10,8],[12,8],[12,40]],c)}})},
  arco(){const y=mod(-G.cam*.14,H*1.6)+H*.1;g.globalAlpha*=.6;['#ff5f6d','#ffb23e','#ffe74f','#5fe08a','#4fb8ff','#b57bff'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=17;for(const d of[0,-H*1.6]){g.beginPath();g.arc(W/2,y+d+120,W*.62-i*16,Math.PI,TAU);g.stroke()}});g.globalAlpha/=.6;espalha(7,.24,i=>nuvem(0,0,.8+i%3*.35,'#ffffff','#e3d3ff'));brilhos(18,'#ffffffcc')},
  sonho(){espalha(8,.17,i=>{g.globalAlpha*=.8;const s=Math.sin(G.t*.5+i)*.12;g.rotate(s);if(i%3==0){disc(g,0,0,38,'#ffe9a8');disc(g,16,-8,32,'#8a63b8')}else if(i%3==1){g.strokeStyle='#ffffff66';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-300);g.lineTo(0,-16);g.stroke();forma('estrela',0,0,18,'#fff3b0')}else{for(const[x,c]of[[-16,'#ffd0ea'],[14,'#d9c8ff']]){oval(g,x,0,24,34,c,null,x*.01);}}});brilhos(20,'#fff6d0cc')}
};
function neva(n){for(let i=0;i<n;i++){const x=mod(i*97.3+Math.sin(G.t+i)*16-G.t*9,W+20)-10,y=mod(i*61.7+G.t*(46+i%5*16)-G.cam*.4,H+20)-10;disc(g,x,y,1.4+i%3,'#ffffffdd')}}
const troncoV=(x,w,c,v)=>{const q=g.createLinearGradient(x-w/2,0,x+w/2,0);q.addColorStop(0,esc(c,.25));q.addColorStop(.4,c);q.addColorStop(1,esc(c,.45));g.fillStyle=q;const pe=-G.cam*v+(1-v)*H;g.fillRect(x-w/2,-5,w,Math.min(H+10,pe+60))};
/* cenário de trás de cada lugar, até uns 300 m */
function fundoMapa(h){
  const k=clamp((3600-h)/900,0,1);if(!k)return;g.globalAlpha=k;
  const chao=-G.cam,mor=(v,c,a,b)=>{const y=chao*v+H*(1-v)*.82;if(y<H+160){g.fillStyle=c;g.beginPath();g.moveTo(0,H+5);for(let x=0;x<=W+20;x+=20)g.lineTo(x,y-a-Math.sin(x*b+v*9)*a*.5-Math.sin(x*b*2.3)*a*.25);g.lineTo(W+20,H+5);g.fill()}};
  if(G.mapa==4)EVENTO.fundo();else if(G.mapa==3){
    const y=chao*.25+H*.62;for(const[x,r,q]of[[-.3,200,300],[.34,230,370],[.02,170,230]]){const X=W/2+x*Math.max(W,420);poli(g,[[X-r,y+160],[X,y-q],[X+r,y+160]],'#7f9fce');poli(g,[[X,y-q],[X+r,y+160],[X+r*.25,y+160]],'#6685b8');poli(g,[[X-r*.3,y-q+(q+160)*.3],[X,y-q],[X+r*.3,y-q+(q+160)*.3],[X+r*.13,y-q+(q+160)*.25],[X,y-q+(q+160)*.36],[X-r*.14,y-q+(q+160)*.25]],'#fff')}
    mor(.6,'#c5dbf2',40,.011);espalha(4,.3,i=>{g.translate(i%2?W*.1:-W*.1,0);pinheiro(0,40,90,'#4f86a0',1)});neva(44);
  }else if(G.mapa==2){
    for(const[x,w,c,v]of[[.08,46,'#7fae7a',.3],[.38,34,'#8cb987',.3],[.72,42,'#7fae7a',.3],[.95,38,'#86b380',.3],[-.02,80,'#8a6238',.7],[1.02,86,'#80592f',.7]])troncoV(W*x,w,c,v);
    espalha(6,.3,i=>{g.globalAlpha*=.75;for(const[x,y,r]of[[-46,8,34],[0,-10,44],[46,8,36],[10,18,34]])disc(g,x,y,r,i%2?'#5fae5a':'#74bd5f')});
    espalha(6,.7,i=>{const s=i%2?1:-1;g.translate(s*W*.5+(W/2-W*[.14,.82,.46,.93,.3,.66][i]),0);for(const[x,y,r]of[[0,0,42],[-s*34,12,30],[-s*16,-22,28]])disc(g,x,y,r,'#3f8f3a');for(const[x,y]of[[-s*30,6],[-s*8,-18],[-s*16,18]])disc(g,x,y,4.5,'#e5484d')});
    for(let i=0;i<5;i++){const q=mod(i*71+G.t*14,W+40)-20,y=mod(i*157-G.cam*.5,H),f=Math.abs(Math.sin(G.t*9+i))*7+1;for(const s of[-1,1])oval(g,q+s*f*.6,y,f,6,['#ffb23e','#ff7ab0','#7ad0ff'][i%3],null,s*.4)}
  }else{
    for(const[x,w,c,v]of[[.16,30,'#5f8f78',.3],[.5,24,'#68977f',.3],[.84,34,'#5f8f78',.3],[0,64,'#4b4a34',.7],[1,70,'#454430',.7]])troncoV(W*x,w,c,v);
    espalha(6,.5,i=>{const x=i*23-50;g.strokeStyle='#4f8a3c';g.lineWidth=5;g.lineCap='round';for(const d of[-22,0,22]){g.beginPath();g.moveTo(x+d,-130);const l=70+(i*31+d)%50;for(let j=1;j<7;j++)g.lineTo(x+d+Math.sin(G.t*.9+j*.7+i)*j*1.6,-130+l*j/3);g.stroke()}});
    for(let i=0;i<4;i++)oval(g,mod(i*190+G.t*10,W+360)-180,mod(i*230-G.cam*.35,H*1.2),180,30,'#eaf7c822');
    for(let i=0;i<14;i++){const b=(Math.sin(G.t*2.3+i*1.7)+1)/2,x=mod(i*83+Math.sin(G.t*.5+i)*40,W),y=mod(i*117-G.cam*.45,H);disc(g,x,y,7*b,'#f2ff8a44');disc(g,x,y,2.2*b,'#fbffd0')}
  }
  g.globalAlpha=1;
}
function pinheiro(x,y,h,c,nv){g.fillStyle='#6b4a2e';g.fillRect(x-5,y-h*.15,10,h*.17);for(let i=0;i<3;i++){const t=y-h*(.12+i*.27),w=h*(.34-i*.08);poli(g,[[x-w,t],[x,t-h*.42],[x+w,t]],c);if(nv)poli(g,[[x-w*.42,t-h*.245],[x,t-h*.42],[x+w*.42,t-h*.245],[x+w*.15,t-h*.2],[x-w*.12,t-h*.25]],'#fff')}}
function chaoMapa(s){
  const L=Math.max(W,460),on=(c0,c1,a=3)=>{g.fillStyle=grad(s,s+220,c0,c1);g.beginPath();g.moveTo(0,H+9);g.lineTo(0,s+4);for(let x=0;x<=W+20;x+=20)g.lineTo(x,s+2+Math.sin(x*.03)*a);g.lineTo(W+20,H+9);g.fill()};
  if(G.mapa==4)chaoEv(s);
  else if(G.mapa==3){for(const[x,h]of[[-.43,120],[-.3,80],[.31,92],[.44,140]])pinheiro(W/2+x*L,s+8,h,'#2f7a68',1);on('#ffffff','#b9d6f2',4);for(let i=0;i<9;i++)oval(g,(i*137)%W,s+24+(i*31)%150,26,4,'#9fc2e855')}
  else if(G.mapa==2){for(const[x,r]of[[-.42,38],[-.28,24],[.3,28],[.45,42]])for(const[a,b,q]of[[-.7,.1,.7],[0,-.3,1],[.7,.1,.75]])disc(g,W/2+x*L+a*r,s-r*.35+b*r,r*q,'#2f8a3a');on('#8fd14f','#3f7d2c');for(let i=0;i<22;i++){const x=(i*61)%(W+20);g.strokeStyle='#4f9a30';g.lineWidth=2.5;g.beginPath();g.moveTo(x,s+5);g.lineTo(x-3+Math.sin(G.t+i)*2,s-9);g.stroke()}for(let i=0;i<7;i++){const x=(i*97+30)%W,y=s+22+(i*37)%60;for(let j=0;j<5;j++)disc(g,x+Math.cos(j*1.26)*4,y+Math.sin(j*1.26)*4,3,['#fff','#ffd24a','#ff9cc8'][i%3]);disc(g,x,y,2.4,'#ff8a2a')}}
  else{for(let i=0;i<12;i++){const x=W/2+((i/12-.46)*1.1)*L;if(Math.abs(x-W/2)<74)continue;const h=60+(i*37)%50,a=Math.sin(G.t*.8+i)*4;g.strokeStyle='#4f7d34';g.lineWidth=4;g.beginPath();g.moveTo(x,s+10);g.quadraticCurveTo(x,s-h*.5,x+a,s-h);g.stroke();g.strokeStyle='#7a4a26';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(x+a*.9,s-h+2);g.lineTo(x+a,s-h-18);g.stroke()}on('#7d8f3f','#3d4a22');for(let i=0;i<5;i++)oval(g,(i*131+40)%W,s+34+(i*43)%110,44,8,'#5f9a8a99','#a9d6b8aa',0,1.5);for(let i=0;i<4;i++)oval(g,(i*131+52)%W,s+32+(i*43)%110,11,4,'#8ed15a','#3f7d2c',0,1)}
}
