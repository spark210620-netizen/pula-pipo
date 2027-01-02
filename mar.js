/* Cresce, Joca!: bichos com tamanho de verdade, objetos no fundo que servem de régua e mares que mudam conforme ele cresce */
const OCEANO=(()=>{
const c_={},p=(d,c,s,l=2.4)=>{const q=c_[d]||(c_[d]=new Path2D(d));if(c){g.fillStyle=c;g.fill(q)}if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke(q)}};
const olho=(x,y,r,bravo)=>{disc(g,x,y,r,'#fff','#07143c',1.4);disc(g,x+r*.25,y,r*.55,'#07143c');if(bravo){g.strokeStyle='#07143c';g.lineWidth=2.6;g.beginPath();g.moveTo(x-r*1.2,y-r*1.5);g.lineTo(x+r*1.3,y-r*.7);g.stroke()}};
const dentes=(x,y,n,w)=>{for(let i=0;i<n;i++)poli(g,[[x+i*w,y],[x+w+i*w,y],[x+w/2+i*w,y+w]],'#fff','#07143c',.8)};
const rabo=(x,f)=>{g.save();g.translate(x,0);g.scale(1+Math.sin(G.t*9+J.px*0)*.14,1);f();g.restore()};
/* cada bicho: nome, artigo plural e desenho virado para a direita, com uns 100 de comprimento. v = em pé, não inclina */
const ES=[
 {n:'camarão',f(m){const c='#ff9a76',e='#b0452a';for(let i=0;i<4;i++){g.strokeStyle=e;g.lineWidth=2.4;g.beginPath();g.moveTo(-8+i*9,12);g.lineTo(-14+i*9,26+Math.sin(G.t*12+i)*3);g.stroke()}p('M36-10C20-34-22-34-38-4C-44 10-40 24-30 32C-26 18-18 10-4 12C16 16 34 10 36-10Z',c,e);p('M-30 32L-46 42L-26 46L-16 34Z',c,e);for(const x of[-22,-8,6])p(`M${x}-24Q${x+5}-6 ${x-3} 10`,null,e,1.8);p('M32-16Q50-34 30-46M34-12Q58-18 52-38',null,e,2);olho(24,-12,5.5,m)}},
 {n:'peixe-palhaço',f(m){const e='#a83c0c';rabo(-28,()=>p('M0 0L-24-20Q-16 0-24 20Z','#ff7a1f',e));p('M-14-24Q4-44 20-22Z','#ff7a1f',e);p('M-34 0C-22-34 26-36 44 0C26 36-22 34-34 0Z','#ff7a1f',e);p('M16-26Q6 0 16 26L26 21Q17 0 26-21Z','#fff','#07143c',1.6);p('M-14-24Q-22 0-14 24L-4 27Q-11 0-4-27Z','#fff','#07143c',1.6);olho(32,-7,6,m)}},
 {n:'cavalo-marinho',v:1,f(m){const c='#ffc83a',e='#a87208';p('M-14-10Q-34-14-30 10Q-20 12-12 8Z','#ffe08a',e);p('M8-42C-12-50-24-34-16-16C-22 2-12 18-2 26C6 34 0 46-10 42C-16 38-10 32-6 35C-4 46 18 46 16 28C14 12 18-2 8-14C10-18 14-20 18-20L40-20L40-29L20-32C20-38 14-42 8-42Z',c,e);for(const y of[-6,4,14])p(`M-12 ${y}Q0 ${y+5} 11 ${y-1}`,null,e,1.6);p('M-6-44L-2-54L3-46L9-54L10-43Z',c,e,1.8);olho(6,-30,6,m)}},
 {n:'baiacu',f(m){const c='#ffe06a',e='#9a7410';for(let i=0;i<14;i++){const a=i/14*TAU,x=Math.cos(a)*34,y=Math.sin(a)*32;poli(g,[[x-y*.13,y+x*.13],[x*1.38,y*1.38],[x+y*.13,y-x*.13]],'#fff3c0',e,1.4)}rabo(-34,()=>p('M0 0L-16-13L-14 13Z',c,e));disc(g,0,0,36,c,e,2.4);p('M-30 12Q0 50 32 14Q0 24-30 12Z','#fffbe6');for(const[x,y,r]of[[-14,-18,5],[2,-24,4],[-22,-4,4]])disc(g,x,y,r,'#d9a52a');p('M-8 4Q-22 2-18 16Q-8 16-4 8Z','#ffc83a',e,1.6);olho(20,-8,8,m);m?dentes(18,8,3,5):p('M26 8Q32 12 34 6',null,e,2.4)}},
 {n:'peixe-cirurgião',f(m){const e='#0c2a7a';rabo(-32,()=>p('M0 0L-22-22L-14 0L-22 22Z','#ffd93b','#a87208'));p('M-34-6C-20-42 22-40 40-8L46 0L40 8C22 40-20 42-34 6Z','#2f74f0',e);p('M-32-4C-14-30 14-28 28-14C10-20 4-6-6 2C-14 8-24 6-32 4Z','#10225c');p('M-26-20Q2-50 30-20Q2-32-26-20ZM-26 20Q2 50 30 20Q2 32-26 20Z','#1a4fc0',e,1.6);olho(30,-7,6,m)}},
 {n:'água-viva',v:1,f(m){const k=Math.sin(G.t*3)*3;g.lineCap='round';for(let i=0;i<6;i++){g.strokeStyle=i%2?'#ff9fe0':'#d98bff';g.lineWidth=4;g.beginPath();g.moveTo(-25+i*10,0);for(let y=8;y<50;y+=8)g.lineTo(-25+i*10+Math.sin(G.t*4+y*.14+i)*5,y);g.stroke()}p('M-38 2C-38-60 38-60 38 2Q32 10 25 3Q19 11 12 4Q6 11 0 4Q-6 11-12 4Q-19 11-25 3Q-32 10-38 2Z','#f3a8ffee','#8a3fb0');p('M-26-14Q-20-36-2-38Q-20-26-20-12Z','#ffffff99');olho(-10+k*0,-14,6,m);olho(12,-14,6,m);p(m?'M-5 0Q1-6 7 0':'M-5-4Q1 3 7-4',null,'#07143c',2)}},
 {n:'tartaruga',f(m){const c='#8fcf6a',e='#2f6a2a',k=Math.sin(G.t*4)*8;p(`M10 8Q${2+k} 40-12 42Q-8 22-6 8Z`,c,e);p('M-30 6L-48 18L-28 16Z',c,e);p('M26-6C32-22 52-20 52-6C52 6 38 10 26 6Z',c,e);p('M-36 8C-32-34 22-38 32 6Q0 18-36 8Z','#3f8f5a','#1c4a2a');for(const d of['M-10-18L6-20L12-6L0 4L-14-4Z','M-28-4L-16-4L-12 6L-28 6Z','M16-8L26-4L26 4L14 4Z'])p(d,'#6cc07a','#1c4a2a',1.6);olho(42,-9,5,m);p('M44 1Q48 3 51-1',null,e,2)}},
 {n:'arraia',f(m){const k=Math.sin(G.t*4)*9,c='#7f8fd0',e='#2f3a78';p('M-26 0Q-46 2-64-6',null,e,4);p(`M40 0C28-12 12-${34+k} -12-${42+k}C-10-20-22-8-30 0C-22 8-10 20-12 ${42+k}C12 ${34+k} 28 12 40 0Z`,c,e);p('M24 0C14-9-10-10-22 0C-10 10 14 9 24 0Z','#a3b2ea');for(const[x,y]of[[-4,-22],[6,-15],[-6,22],[6,15]])disc(g,x,y,3.4,'#dfe6ff');olho(26,-8,5,m);olho(26,8,5)}},
 {n:'golfinho',f(m){const c='#6fb4e8',e='#20547e';rabo(-38,()=>p('M0 0L-16-18L-8 0L-16 16Z',c,e));p('M-8-20Q-10-42-24-44Q-22-28-22-16Z',c,e);p('M-42 0C-26-26 14-32 32-12L54-5Q56 1 48 2L34 5C14 24-22 18-42 0Z',c,e);p('M34 5C14 22-14 18-30 6C-6 8 14 8 34 5Z','#e8f6ff');p('M4 12L-8 32L16 15Z',c,e);olho(26,-7,4.6,m);p('M52-1Q42 2 33 0',null,e,1.8)}},
 {n:'tubarão',f(m){const c='#8a9ab0',e='#333f52';rabo(-42,()=>p('M0 0L-18-28L-8 0L-14 18Z',c,e));p('M-4-20L-16-46L16-18Z',c,e);p('M-46 0C-28-20 14-32 54-4C46 8 34 12 28 14C4 24-26 14-46 0Z',c,e);p('M42 7C30 12 4 22-28 8C0 10 24 6 42 7Z','#eef3f8');p('M0 12L-14 34L16 15Z',c,e);for(const x of[6,11,16])p(`M${x}-10Q${x-4} 0 ${x} 6`,null,e,1.8);olho(32,-9,4.6,m);p('M46 3Q36 12 26 8Z','#7a1a2a','#333f52',1.6);dentes(28,6,4,4.2)}},
 {n:'orca',f(m){const c='#1c2440',e='#05081c';rabo(-42,()=>p('M0 0L-16-18L-6 0L-16 16Z',c,e));p('M-4-22L-10-50L12-22Z',c,e);p('M-46 0C-28-26 22-34 50-6C54 4 44 12 30 14C4 24-26 16-46 0Z',c,e);p('M48 4C38 14 4 22-20 11C-4 8 4 14 16 8C28 2 40 6 48 4Z','#fff');oval(g,26,-11,10,5,'#fff',null,-.2);p('M-18-15Q-8-20 0-17Q-8-10-18-15Z','#cfd8ea');p('M4 12L-8 36L20 15Z',c,e);olho(35,-4,4,m);dentes(34,6,3,4)}},
 {n:'lula-gigante',f(m){const c='#f0645a',e='#86201c';g.lineCap='round';for(let i=0;i<7;i++){const y=-12+i*4;for(const[w,k]of[[8,e],[4.6,c]]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(14,y);g.quadraticCurveTo(32,y*1.6,i%3?50:62,y*1.5+Math.sin(G.t*4+i)*7);g.stroke()}}p('M-26-10L-50-28L-58 0L-50 28L-26 10Z',c,e);p('M-56 0C-40-16-10-22 18-16Q26 0 18 16C-10 22-40 16-56 0Z',c,e);for(const[x,y]of[[-30,-4],[-18,6],[-8,-8]])disc(g,x,y,3.6,'#ff9a8a');olho(10,-6,8,m)}},
 {n:'cachalote',f(m){const c='#6a7a98',e='#26304a';rabo(-42,()=>p('M0 0L-16-20L-6 0L-16 18Z',c,e));p('M-48 0C-30-16-10-32 20-32C44-32 54-22 54-8C54 4 44 6 36 8L10 22C-14 22-32 10-48 0Z',c,e);p('M50 2L10 12L12 22Q36 20 48 8Z','#a9b6cc',e,1.8);for(const[x,y]of[[36,-20],[26,-24],[44,-14]])p(`M${x} ${y}l7 3`,null,'#8fa0be',2);p('M0 14L-10 32L14 18Z',c,e);olho(14,-2,4,m);dentes(20,9,5,4)}},
 {n:'baleia-azul',f(m){const c='#3f86d8',e='#123a72';rabo(-42,()=>p('M0 0L-18-20L-6 0L-18 18Z',c,e));p('M-48-2C-28-16 0-30 30-26C50-22 56-8 50 6C40 26-8 26-48-2Z',c,e);p('M52 0C46 26-4 26-32 7C0 10 26 4 52 0Z','#cfe8ff',e,1.6);for(let i=0;i<5;i++)p(`M${44-i*3} ${5+i*3}Q${16-i*3} ${11+i*3} ${-8+i*2} ${10+i*2}`,null,'#6fa8dc',1.4);p('M2 12L-12 34L16 16Z',c,e);olho(32,-6,3.8,m);const y=-28-Math.abs(Math.sin(G.t*2))*8;p(`M18-27Q16 ${y-8} 8 ${y-4}M18-27Q20 ${y-8} 28 ${y-4}`,null,'#d8f2ff',3)}},
 {n:'serpente-marinha',f(m){const c='#35b890',e='#0c4a3c';for(let i=11;i>=0;i--){const x=26-i*7,y=Math.sin(G.t*5-i*.75)*12*Math.min(1,i/3),r=12-i*.75;poli(g,[[x-5,y-r+2],[x-2,y-r-9],[x+5,y-r+2]],'#ffd257','#8a5a08',1.2);disc(g,x,y,r,c,e,2)}p('M18-14C30-22 52-14 56-2Q56 8 42 10Q24 14 18 4Z',c,e);p('M28-16L22-32L36-18Z','#ffd257','#8a5a08',1.6);olho(38,-7,5,m);p('M55 2Q46 6 36 4',null,e,2);dentes(42,4,3,4)}}
];
const tam=i=>6*1.6**i;              // comprimento em cm
const esp=i=>ES[i<15?i:9+(i-15)%6], nome=i=>esp(i).n+(i<15?'':' colossal');
const nivel=T=>Math.max(0,Math.floor(Math.log(T/6)/Math.log(1.6)+1e-6));
const txt=c=>c<100?Math.round(c)+' cm':c<1e5?(c/100).toLocaleString('pt-BR',{maximumFractionDigits:c<1000?1:0})+' m':(c/1e5).toLocaleString('pt-BR',{maximumFractionDigits:1})+' km';

/* mares: a câmera fica parada em cada um, então dá para ver ele crescer; ao mudar, ela se afasta */
const ERA=[['Pocinha','#7fe3e8','#2aa6c0'],['Recife','#38c0ee','#1276c0'],['Floresta de algas','#4fd0a0','#0f6a68'],['Mar aberto','#2f9df0','#1146a4'],['Mar dos naufrágios','#5a8fc4','#243a78'],['Mar das baleias','#3f74d8','#1a2470'],['Abismo','#4a3f9a','#120f3c'],['Oceano dos gigantes','#8a3f8a','#1c0f3a']];
const ini=e=>12*2.2**e, era=T=>Math.max(0,Math.floor(Math.log(T/12)/Math.log(2.2)+1e-6));

/* objetos de tamanho conhecido: base em 0,0 e 100 de largura */
const R_=[
 [9,'concha',()=>{p('M0 0C-50-8-56-50-30-66Q0-86 30-66C56-50 50-8 0 0Z','#ffc4b0','#a8604a',3);for(const x of[-30,-15,0,15,30])p(`M0-2L${x}-${70-Math.abs(x)*.3}`,null,'#d98a72',2.6)}],
 [24,'garrafa',()=>{g.rotate(-.25);p('M-46-4L12-4Q22-6 24-14L44-15L44-27L24-28Q22-36 12-38L-46-38Q-54-20-46-4Z','#8fe0b0cc','#2a7a50',3);p('M44-14L54-14L54-28L44-28Z','#c98a4a','#6a4018',2);p('M-34-12L0-12L0-30L-34-30Z','#fff3d0','#a8884a',2)}],
 [60,'coral',()=>{for(const[w,c]of[[17,'#a82a58'],[12,'#ff7aa0']]){g.lineCap='round';p('M0 0L0-40M0-26Q-30-30-30-66M0-36Q26-36 28-78M0-40Q-8-60-4-92M-28-44Q-44-48-44-62M24-52Q42-54 44-70',null,c,w)}}],
 [130,'bau',()=>{p('M-46 0L-46-38L46-38L46 0Z','#a8683a','#4a2810',3);p('M-46-38Q-46-72 0-72Q46-72 46-38Z','#c07a44','#4a2810',3);for(const x of[-34,26])p(`M${x} 0L${x}-66L${x+9}-66L${x+9} 0Z`,'#ffd257','#8a5a08',2);p('M-9-46L9-46L9-26L-9-26Z','#ffd257','#8a5a08',2.4)}],
 [280,'ancora',()=>{g.rotate(.2);p('M0-4L0-92M-22-74L22-74',null,'#2c3850',15);p('M-44-34Q-38-2 0-2Q38-2 44-34',null,'#2c3850',15);p('M0-4L0-92M-22-74L22-74M-44-34Q-38-2 0-2Q38-2 44-34',null,'#8a9ab4',9);disc(g,0,-102,9,null,'#8a9ab4',6);p('M-54-28L-44-48L-32-30ZM54-28L44-48L32-30Z','#8a9ab4','#2c3850',2.4)}],
 [620,'barco',()=>{g.rotate(-.12);p('M-50-34L50-34Q44 0 26 0L-28 0Q-46-6-50-34Z','#c07a44','#4a2810',3);p('M-47-24L47-24M-42-12L42-12',null,'#8a4e22',2.4);p('M-50-38L50-38L50-32L-50-32Z','#ff5f6d','#8a1a30',2);p('M-4-38L-4-96L2-96L2-38Z','#8a5a34','#4a2810',2);p('M4-92L36-50L4-50Z','#fff3d8','#a8884a',2)}],
 [1500,'submarino',()=>{p('M-50-22L-60-40L-60-4Z','#e0a020','#7a5008',2.4);p('M-10-44L-6-64L18-64L20-44Z','#ffc83a','#7a5008',3);p('M8-64L8-78L20-78',null,'#7a5008',4);p('M-52-22C-50-48 34-50 48-30Q54-22 48-14C34 4-50 4-52-22Z','#ffc83a','#7a5008',3);for(const x of[-26,-4,18])disc(g,x,-25,8,'#bff0ff','#7a5008',3)}],
 [4500,'navio',()=>{p('M-50-26L50-32L38 0L-40 0Z','#5a6480','#1c2238',2.6);p('M-50-26L50-32L48-26L-48-20Z','#ff5f6d','#8a1a30',1.6);p('M-34-28L-34-46L18-48L18-31Z','#e8edf8','#1c2238',2);for(const x of[-26,-4])p(`M${x}-46L${x}-66L${x+12}-67L${x+12}-47Z`,'#ff8a3e','#7a3410',2);for(let i=0;i<5;i++)disc(g,-27+i*10,-37,2.6,'#4a6a9a')}],
 [13000,'templo',()=>{p('M-50 0L-50-8L50-8L50 0ZM-46-50L46-50L46-58L-46-58Z','#dfe4f0','#5a6480',2);for(let i=0;i<5;i++)p(`M${-42+i*19}-8L${-42+i*19}-50L${-34+i*19}-50L${-34+i*19}-8Z`,'#c9d0e4','#5a6480',2);p('M-50-58L0-82L50-58Z','#dfe4f0','#5a6480',2.4)}],
 [40000,'ilha',()=>{p('M-50 0Q-40-26-10-30Q30-34 50 0Z','#e9c98c','#8a6430',2);p('M-36-14Q-20-48 4-44Q34-40 38-14Q0-24-36-14Z','#5cc062','#2a7a38',2);p('M-8-42L4-78L14-78L26-40Z','#8a6a5a','#4a342a',2)}],
 [130000,'cidade',()=>{for(let i=0;i<9;i++){const a=22+(i*37%50);p(`M${-48+i*11} 0L${-48+i*11}-${a}L${-39+i*11}-${a}L${-39+i*11} 0Z`,i%2?'#8fb0e0':'#a88fe0','#2f3a78',1.4)}p('M-52 0C-52-96 52-96 52 0Z','#bfe8ff44','#dff6ff',2)}]
];
const h=(a,b,c)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v)};
const fundo=()=>{
  const e=J.era%8,a=clamp((G.t-(J.et??-9))/1.4,0,1),A=ERA[(J.ev??e)%8],B=ERA[e];
  g.fillStyle=grad(0,H,mixc(A[1],B[1],a),mixc(A[2],B[2],a));g.fillRect(0,0,W,H);
  if(EVENTO&&!J.demo){g.save();g.globalAlpha=.22;EVENTO.fundo();g.restore()}
  /* raios de luz */g.fillStyle='#ffffff12';for(let i=0;i<4;i++){const x=W*(i+.3)/4+Math.sin(G.t*.3+i)*18;g.beginPath();g.moveTo(x,0);g.lineTo(x+34,0);g.lineTo(x-50,H);g.lineTo(x-140,H);g.fill()}
  for(let k=R_.length-1;k>=0;k--){const[s,,f]=R_[k],w=s*J.zo;if(w<30||w>520)continue;const al=Math.min(1,(w-30)/22,(520-w)/130)*.42,q=s*2.9,i0=Math.floor((J.px-W/2/J.zo)/q)-1,i1=Math.ceil((J.px+W/2/J.zo)/q)+1,j0=Math.floor((J.py-H/2/J.zo)/q)-1,j1=Math.ceil((J.py+H/2/J.zo)/q)+1;
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(h(i,j,k)>.55)continue;const x=W/2+((i+.2+h(i,j,k+20)*.6)*q-J.px)*J.zo,y=H/2+((j+.2+h(i,j,k+40)*.6)*q-J.py)*J.zo;if(x<-w||x>W+w||y<-w*.6||y>H+w*1.3)continue;
      g.save();g.globalAlpha=al;g.translate(x,y);g.scale(w/100,w/100);g.lineJoin=g.lineCap='round';p('M-66 8Q-60-10-34-6Q0-14 36-5Q62-8 68 8Q40 34 4 30Q-40 32-66 8Z',B[2],esc(B[2],.35),2.4);f();g.restore()}}
  for(let i=0;i<30;i++){const k=.4+i%3*.25;disc(g,mod(i*97-J.px*J.zo*k,W+20)-10,mod(i*151-J.py*J.zo*k-G.t*12,H+20)-10,2+i%4,'#ffffff20','#ffffff50',1)}
};
/* o = o próprio bicho: guarda o giro, para virar passando de frente para nós */
const bicho=(i,x,y,r,a,mau,o)=>{const n=i<15?i:9+(i-15)%6,L=Math.cos(a)<0,alvo=L?Math.PI-.42:.42;let gi=alvo;
  if(o){if(o.gi==null)o.gi=alvo;const d=clamp(G.t-(o.gt??G.t),0,.1),e=(Math.abs(Math.cos(a))<.12?o.ga??alvo:o.ga=alvo)-o.gi;o.gt=G.t;o.gi+=Math.sign(e)*Math.min(Math.abs(e)*(1-Math.exp(-9*d)),6.5*d);gi=o.gi}
  if(mau)disc(g,x,y,r*1.2,'#ff2b4d26','#ff4f6dee',2.5);const c=i>14;if(c){g.save();g.filter='hue-rotate(150deg)'}
  MAR3.pinta(n,x,y,r/50,gi,MAR3.EMPE[n]?0:clamp(Math.atan2(Math.sin(a),Math.abs(Math.cos(a))),-.9,.9),mau);if(c)g.restore()};
/* barra: o tamanho dele agora e o próximo bicho que vai dar para comer */
const barra=(T,y)=>{const n=nivel(T)+1,a=Math.max(tam(n-1),12),q=clamp(Math.log(T/a)/Math.log(tam(n)/a),0,1),w=Math.min(PW-32,360),x=W/2-w/2;
  J.qb=mix(J.qb||0,q,.15);g.save();g.beginPath();g.roundRect(x,y,w,50,16);g.fillStyle='#07143ccc';g.fill();
  g.font='400 22px "Lilita One",sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillStyle='#fff';g.fillText(txt(T),x+14,y+26);
  const bx=x+92,bw=w-92-62;g.font='800 11.5px Nunito,sans-serif';g.fillStyle='#cfe4ff';g.fillText('Próximo: '+nome(n)+', '+txt(tam(n)),bx,y+15,bw+4);
  g.beginPath();g.roundRect(bx,y+27,bw,12,6);g.fillStyle='#ffffff2e';g.fill();g.beginPath();g.roundRect(bx,y+27,Math.max(12,bw*J.qb),12,6);g.fillStyle='#ffc83a';g.fill();
  disc(g,x+w-29,y+25,21,'#bfe6ff');bicho(n,x+w-29,y+25,16,0);g.restore()};
return{ES,tam,nome,nivel,txt,ERA,ini,era,fundo,bicho,barra};
})();
