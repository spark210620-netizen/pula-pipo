/* O show do Dança, Pipo!: banda com um instrumento para cada personagem, palco, luzes e plateia.
   Tudo acompanha as batidas da música (b vai de 1 a 0 a cada batida; q é o caminho até a próxima). */
const Show=(()=>{
const TOCA={pipo:'bateria',leco:'guitarra',joca:'baixo',lili:'teclado',caco:'maracas',zeca:'trompete'},COR={pipo:'azul',caco:'vermelho',leco:'verde-neon',lili:'rosa',joca:'verde',zeca:'amarelo'},LUZ=['#35c96a','#ff4f5d','#ffc62e','#3aa0ff','#ff8a2e'],E='#07143c';
const linha=(x,y,a,b,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};
const cx=(x,y,w,h,r,c,s=E,l=1.6)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}};
/* braço de gomos, como o brinquedo */
const braco=(k,x,y,a,b,cv=6)=>{const mx=(x+a)/2+cv*Math.sign(a-x||1)*.3,my=(y+b)/2+cv;for(let i=0;i<=5;i++){const t=i/5,u=1-t;seg(g,u*u*x+2*u*t*mx+t*t*a,u*u*y+2*u*t*my+t*t*b,i==5?5.6:4.9,0,k.em(.3+i*.12),k.m)}};
/* acabamentos do instrumento: a, b e v = partes coloridas, m e n = metal, t = teclado */
const ACAB={classico:{a:'#ff4f5d',b:'#3aa0ff',m:'#ffd257',n:'#ffc62e',v:'#35c96a',t:'#2a3152'},ouro:{a:'#ffcf3a',b:'#ffb92e',m:'#fff0a0',n:'#ffd84a',v:'#ffe27a',t:'#c98a12'},neon:{a:'#ff3fd0',b:'#2ff0ff',m:'#c8ff3a',n:'#9dff2e',v:'#2ff0ff',t:'#2a0f5a'},chamas:{a:'#ff5a1f',b:'#3a1420',m:'#ffb52e',n:'#ff8a2e',v:'#ffc62e',t:'#3a1420'},galaxia:{a:'#6a3ff0',b:'#2a2a9a',m:'#c9b0ff',n:'#9f7bff',v:'#ff7fe0',t:'#1a1058'}};
let Q=ACAB.classico;
/* brilho em volta do instrumento especial */
const brilhoI=(id,b)=>{const t=G.t;if(id=='ouro')for(let i=0;i<5;i++){const u=mod(t*.8+i*.37,1),x=Math.cos(i*2.3)*36,y=12+Math.sin(i*3.1)*16,r=5*Math.sin(u*Math.PI);poli(g,[[x-r,y],[x-r*.2,y-r*.2],[x,y-r],[x+r*.2,y-r*.2],[x+r,y],[x+r*.2,y+r*.2],[x,y+r],[x-r*.2,y+r*.2]],'#fff')}
  if(id=='neon'){g.globalAlpha=.25+.3*b;oval(g,0,24,48+b*6,20+b*4,null,'#2ff0ff',0,3);oval(g,0,24,42+b*6,15+b*4,null,'#ff3fd0',0,2);g.globalAlpha=1}
  if(id=='chamas')for(let i=0;i<9;i++){const u=mod(t*1.5+i*.21,1),x=-36+i*9+Math.sin(t*6+i)*2;g.globalAlpha=(1-u)*.85;disc(g,x,26-u*34,4.6*(1-u*.7),i%3?'#ff7a1f':'#ffd23a')}
  if(id=='galaxia')for(let i=0;i<8;i++){const k=t*1.4+i*.785;g.globalAlpha=.55+.45*Math.sin(t*5+i*2);disc(g,Math.cos(k)*46,12+Math.sin(k)*17,i%3?1.9:3,i%2?'#fff':'#ff9fe8')}g.globalAlpha=1};
/* figurinos de palco: usam o mesmo encaixe dos acessórios */
Object.assign(VEST,{
  estrela(g,o,e){const[dx,y,r]=e.o;g.strokeStyle='#a81652';g.lineWidth=2.6;g.beginPath();g.moveTo(-dx,y);g.lineTo(dx,y);g.stroke();for(const s of[-1,1]){const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=r*(i%2?.82:1.62);P.push([s*dx+Math.cos(a)*q,y+Math.sin(a)*q])}poli(g,P,'#ff4fa0ee','#8a0f48',1.6);g.strokeStyle='#ffffffbb';g.lineWidth=1.8;g.beginPath();g.moveTo(s*dx-r*.5,y+r*.25);g.lineTo(s*dx-r*.05,y-r*.45);g.stroke()}},
  bandana(g){g.beginPath();g.moveTo(-20,3);g.bezierCurveTo(-18,-15,18,-15,20,3);g.quadraticCurveTo(0,-5,-20,3);g.closePath();g.fillStyle='#e0303c';g.fill();g.strokeStyle='#7a0f1a';g.lineWidth=1.3;g.stroke();for(const[x,y]of[[-10,-5],[0,-8],[10,-5]])disc(g,x,y,1.8,'#fff');for(const q of[[[19,1],[33,-6],[29,3]],[[19,2],[32,9],[24,10]]])poli(g,q,'#e0303c','#7a0f1a',1.2);disc(g,20,1,3.4,'#ff5a64','#7a0f1a',1)},
  moicano(g){for(let i=0;i<7;i++){const x=(i-3)*4.6,h=38-Math.abs(i-3)*5;poli(g,[[x-5,3],[x+(i-3)*2.2,-h],[x+5,3]],['#ff3fa0','#b04fff','#4f8fff','#2fe0d0','#4f8fff','#b04fff','#ff3fa0'][i],'#3a1060',1.1)}g.beginPath();g.ellipse(0,3,18,4,0,Math.PI,TAU);g.strokeStyle='#3a1060';g.lineWidth=2;g.stroke()},
  metal(g){for(const s of[-1,1]){g.beginPath();g.moveTo(s*9,-4);g.bezierCurveTo(s*22,-8,s*27,-20,s*20,-36);g.bezierCurveTo(s*17,-22,s*10,-16,s*3,-10);g.closePath();g.fillStyle='#e8322a';g.fill();g.strokeStyle='#6a0c0c';g.lineWidth=1.4;g.stroke()}g.beginPath();g.roundRect(-20,-6,40,10,4);g.fillStyle='#1d1f2b';g.fill();g.strokeStyle='#000';g.lineWidth=1;g.stroke();for(let i=-2;i<3;i++)poli(g,[[i*8-3,-5],[i*8,-12],[i*8+3,-5]],'#dfe5f6','#4a5270',.9)},
  astral(g){const t=typeof G=='object'?G.t:1;for(const[w,c]of[[5,'#ffe27a66'],[2.4,'#fff3b0']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(0,-14,23,7,0,0,TAU);g.stroke()}for(let i=0;i<6;i++){const a=t*1.5+i*1.047,x=Math.cos(a)*23,y=-14+Math.sin(a)*7,r=i%2?3.4:6,P=[];for(let k=0;k<10;k++){const b=-Math.PI/2+k*Math.PI/5,q=k%2?r*.46:r;P.push([x+Math.cos(b)*q,y+Math.sin(b)*q])}poli(g,P,i%2?'#9fe6ff':'#ffd23f','#8a5a10',.8)}}
});NOSOLHOS.estrela=1;
const corda=(c,corpo,x,y,cm,t)=>{ // guitarra e baixo
  g.save();g.translate(0,13);g.rotate(-.38);
  cx(10,-2.6,cm,5.2,2,'#7a4a24');for(let i=1;i<6;i++)linha(10+cm*i/6.4,-2.4,10+cm*i/6.4,2.4,'#ffe9b8',.8);cx(9+cm,-4.4,11,8.8,2.5,corpo);
  g.beginPath();g.moveTo(14,-7);g.bezierCurveTo(8,-17,-2,-9,-7,-11);g.bezierCurveTo(-25,-16,-27,13,-9,12);g.bezierCurveTo(-3,11,6,17,13,8);g.bezierCurveTo(9,4,9,-2,14,-7);g.fillStyle=corpo;g.fill();g.strokeStyle=E;g.lineWidth=1.8;g.stroke();
  oval(g,-4,0,8.5,6.5,'#fff','#07143c55');cx(-14,-4,3,8,1,'#39415c',null);cx(-2,-3.6,2.6,7.2,1,'#39415c',null);for(const k of[-1.4,0,1.4])linha(-13,k,14+cm,k,'#dfe6ff',.55);
  g.restore();braco(c,12,-5,x,y,3);braco(c,-12,-4,-5+t*2,14+t*6,7)};
const INS={
  guitarra(c,b,q){corda(c,Q.a,27+Math.sin(G.t*2)*4,1,30,Math.sin(q*TAU*2))},
  baixo(c,b,q){corda(c,Q.b,33+Math.sin(G.t*1.4)*5,-2,42,Math.sin(q*TAU))},
  teclado(c,b,q,n){linha(-26,20,20,48,'#39415c',3);linha(26,20,-20,48,'#39415c',3);cx(-43,11,86,13,3,Q.t);cx(-39,14,78,8,1.5,'#fff',null);for(let i=1;i<13;i++)linha(-39+i*6,14,-39+i*6,22,'#9aa4c4',.7);for(let i=0;i<12;i++)if(i%7!=2&&i%7!=6)cx(-35+i*6,14,3.6,4.8,.6,E,null);
    for(const s of[-1,1]){const z=s>0?n%2:1-n%2;braco(c,s*12,-4,s*(20+((n*7+(s>0?3:0))%5-2)*4),12-(1-b)*5*z-2,-3)}},
  maracas(c,b,q){for(const s of[-1,1]){g.save();g.translate(s*46,-26+Math.sin(q*TAU*2+(s>0?0:2.4))*6);g.rotate(s*.35+Math.sin(q*TAU*2+(s>0?0:2.4))*.32);linha(0,10,0,-10,'#e0b47a',4);oval(g,0,-20,10,13,s>0?Q.n:Q.v,E,0,1.8);linha(-8.6,-22,8.6,-22,'#fff',2.4);linha(-9,-17,9,-17,Q.a,2.2);oval(g,-3.5,-27,2,3,'#ffffffaa');g.restore()}},
  trompete(c,b,q,n){g.save();g.translate(4,-7);g.rotate(-.3-b*.16);cx(0,-2,35,4.4,2,Q.n);cx(10,2,16,7,3.5,'#ffc62e00','#c98a12',2.4);for(let i=0;i<3;i++)cx(12+i*5,-7+(n%3==i?2.4*b:0),3.2,7,1,'#fff3c4',E,1);g.beginPath();g.moveTo(33,-2.4);g.quadraticCurveTo(43,-4,50,-13);g.lineTo(50,13);g.quadraticCurveTo(43,4,33,2.4);g.closePath();g.fillStyle=Q.m;g.fill();g.strokeStyle=E;g.lineWidth=1.8;g.stroke();oval(g,50,0,3.4,13,'#c98a12',E,0,1.4);g.restore();braco(c,16,2,16,-6,8);braco(c,-15,2,8,-2,9)},
  bateria(c,b,q,n){const pr=(x,y,s)=>{const a=s*.12+(n%4==(s>0?0:2)?Math.sin(q*18)*b*.3:0);linha(x,y,x-s*5,40,'#9aa4c4',2);g.save();g.translate(x,y);g.rotate(a);oval(g,0,0,16,3.8,Q.m,'#a8741a',0,1.4);disc(g,0,-1.5,2,'#fff3c4');g.restore()};
    pr(-44,-16,-1);pr(44,-16,1);for(const s of[-1,1]){cx(s*15-11,4,22,13,3,Q.b);oval(g,s*15,4,11,3.6,'#fff',E,0,1.3)}
    const r=20+b*1.4;disc(g,0,28,r,Q.a,E,2);disc(g,0,28,r-3.5,'#fff','#07143c44',1);oval(g,0,28,10,5.6,'#7a3ff0',E,0,1.3);disc(g,0,28,3.2,E);disc(g,1.2,26.8,1,'#fff');
    for(const s of[-1,1]){cx(s*34-12,16,24,17,3,Q.b);oval(g,s*34,16,12,4,'#fff',E,0,1.3)}
    for(const s of[-1,1]){const meu=(n%2?1:-1)==s,h=meu?b:.15+.3*Math.sin(q*Math.PI),x=s*23,y=-6+h*4,al=n%4==(s>0?0:2);braco(c,s*17,-4,x,y,5);linha(x,y,s*(al?40:meu?30:22),al?-15-(1-h)*12:mix(-20,13,h),'#f0c98a',3)}}
};
const mic=(x,y,pe)=>{linha(x+9,pe,x+9,y+14,'#c9d2ee',2.4);oval(g,x+9,pe,10,3,'#39415c',E,0,1);linha(x+9,y+15,x+2,y+3,'#39415c',4.4);disc(g,x,y,5.4,'#aab4d4',E,1.5);linha(x-4,y+1.4,x+4,y-1.4,'#5b6588',1)};
/* um músico: corpo balançando, instrumento na frente e, se for a estrela, o microfone */
const musico=(ch,cor,x,y,z,i,o,centro)=>{const{b,q,n}=o,ins=TOCA[ch],c=tons(CHARS[ch].cores[cor],.5),lado=(n+i)%2?1:-1,rot=lado*b*(centro?.1:.13),py=-b*(centro?7:5);
  oval(g,x,y+44*z,40*z,7*z,'#0006');
  boneco(g,ch,cor,x,y+py*z,z,G.t+i,{p:o.pulo||0,lx:centro?0:-Math.sign(x-W/2)*.3,ly:centro?.4:0,noite:.0,rot,sy:1-b*.05,ac:o.ac||null,tonto:o.tonto,toca:1,frente:1,canta:centro&&!o.tonto&&!J.demo&&J.ini?b*.9:0});
  g.save();g.translate(x,y+py*z*.6);g.scale(z,z);g.rotate(rot*.5);g.lineCap=g.lineJoin='round';Q=centro&&ACAB[o.ins]||ACAB.classico;INS[ins](c,b,q,n);if(centro&&o.ins)brilhoI(o.ins,b);Q=ACAB.classico;g.restore();
  if(centro){g.save();g.translate(x,y);g.scale(z,z);g.lineCap='round';ins=='trompete'?mic(62,-20,46):ins=='bateria'?mic(20,-1,46):mic(ch=='caco'?18:24,ch=='caco'?4:-18,46);g.restore()}};
/* plateia: silhuetas dos próprios brinquedos, com contorno da luz do palco */
const gente=(ch,v,luz)=>sprite('pl'+ch+v+luz,120,120,k=>{const t=document.createElement('canvas');t.width=t.height=240;const d=t.getContext('2d');d.scale(2,2);boneco(d,ch,Object.keys(CHARS[ch].cores)[0],60,66,.86,v*1.7,{p:-.8,wave:1,lx:0,ly:0,noite:0});
  const cor=c=>{d.globalCompositeOperation='source-in';d.setTransform(1,0,0,1,0,0);d.fillStyle=c;d.fillRect(0,0,240,240)};cor(mixc(luz,'#120a38',.5));k.drawImage(t,0,-2.4,120,120);cor('#120a38');k.drawImage(t,0,0,120,120)},1.5);
const QUEM=['pipo','zeca','caco','leco','pipo','joca','zeca','lili'];
const compasso=()=>{const bt=J.mu||[],n=J.ib||0,a=bt[n-1]/1e3,z=bt[n]/1e3;return{b:J.demo?.7:J.bum,n,tonto:!!J.perdeu,q:a>=0&&z>a?clamp((J.tm-a)/(z-a),0,1):0}};
/* fundo fixo de cada palco, desenhado uma vez: 0 garagem, 1 barzinho, 2 festival, 3 estádio */
const fundos=new Map(),fundoP=(pal,yT,d)=>{const z=J.demo?1.6:Math.min(2.5,g.canvas.width/W),id=[pal,W|0,H|0,yT|0,z.toFixed(2)].join();if(fundos.has(id))return fundos.get(id);if(fundos.size>3)fundos.clear();const c=document.createElement('canvas'),h=yT+50*d;c.width=Math.ceil(W*z);c.height=Math.ceil(h*z);const o=g;g=c.getContext('2d');g.scale(z,z);g.lineCap=g.lineJoin='round';const M=W/2,yF=yT-36*d;let sd=7;const r=()=>(sd=sd*16807%2147483647)/2147483647;
  const gr=(a,b,p,q)=>{const k=g.createLinearGradient(0,a,0,b);k.addColorStop(0,p);k.addColorStop(1,q);return k},tij=(x0,y0,x1,y1,c1)=>{for(let y=y0,i=0;y<y1;y+=11*d,i++)for(let x=x0-(i%2)*13*d;x<x1;x+=26*d)cx(x+1,y+1,24*d,9*d,1.5,mixc(c1,r()<.5?'#000000':'#ffffff',r()*.14),null)};
  try{if(pal==0){/* garagem: portão, ferramentas, prateleira e caixas */
    g.fillStyle=gr(0,yF,'#4a5573','#77839f');g.fillRect(0,0,W,yF+2);const gw=Math.min(W*.74,330),gt=Math.max(20,yF-210*d);cx(M-gw/2-7,gt-9,gw+14,yF-gt+10,4,'#39415c');for(let y=gt,i=0;y<yF-2;y+=(yF-gt)/7,i++){cx(M-gw/2,y,gw,(yF-gt)/7-2,2,i%2?'#c3cad9':'#cfd6e4','#8a94b0',1);for(let k=0;k<4;k++)g.fillStyle='#ffffff55',g.fillRect(M-gw/2+8+k*gw/4,y+4,gw/4-16,2)}
    for(const s of[-1,1]){const x=M+s*(gw/2+46);cx(x-34,yF-150*d,68,7,1,'#8a5a30');for(let i=0;i<4;i++)cx(x-28+i*15,yF-150*d-12-i%2*6,11,12+i%2*6,1.5,['#ff4f5d','#3aa0ff','#ffc62e','#35c96a'][i],E,1.2);cx(x-30,yF-38*d,44,38*d,2,'#c98a4a',E,1.6);cx(x-12,yF-38*d,8,38*d,0,'#e0b47a',null);disc(g,x+14,yF-78*d,17,'#2a2f45',E,2);disc(g,x+14,yF-78*d,8,'#9aa4c4',E,1.4)}
    g.fillStyle=gr(yF,h,'#8a8f9e','#5d6274');g.fillRect(0,yF,W,h-yF);oval(g,M,yT+2*d,Math.min(W*.47,210),24*d,'#a8323c','#ffe9b8',0,2);oval(g,M,yT+2*d,Math.min(W*.4,178),17*d,'#c8434c','#ffe9b8',0,1.2)}
  else if(pal==1){/* barzinho: tijolos, cortina, letreiro e quadros */
    g.fillStyle='#3a1a18';g.fillRect(0,0,W,yF+2);tij(0,0,W,yF,'#8a4232');g.fillStyle=gr(0,yF,'#1a0a1ecc','#1a0a1e44');g.fillRect(0,0,W,yF);
    const lw=Math.min(W*.62,270);cx(M-lw/2,yF-176*d,lw,178*d,6,'#5a1230');for(let i=0;i<12;i++){const x=M-lw/2+i*lw/12;g.fillStyle=gr(0,yF,'#a81f48',i%2?'#7a1636':'#c8305c');g.fillRect(x,yF-174*d,lw/12+.5,175*d);g.fillStyle='#00000033';g.fillRect(x+lw/12-4,yF-174*d,4,175*d)}for(let i=0;i<6;i++){g.beginPath();g.arc(M-lw/2+(i+.5)*lw/6,yF-174*d,lw/12,0,Math.PI);g.fillStyle='#e0b43a';g.fill();g.strokeStyle='#8a5a10';g.lineWidth=1.4;g.stroke()}
    for(const s of[-1,1]){const x=M+s*(lw/2+44);cx(x-21,yF-150*d,42,50,3,'#e0b47a');disc(g,x,yF-150*d+25,15,'#15102e',E,1);disc(g,x,yF-150*d+25,5,s>0?'#ff4f5d':'#3aa0ff');cx(x-30,yF-52*d,60,54*d,3,'#6b3f1e');for(let i=0;i<3;i++)cx(x-22+i*16,yF-52*d-20,9,20,2,['#35c96a','#ff8a2e','#3aa0ff'][i],E,1.2)}
    g.fillStyle=gr(yF,h,'#a86a3a','#5a3018');g.fillRect(0,yF,W,h-yF);for(let i=-12;i<=12;i++)linha(M+i*26,yF,M+i*40,yT+12*d,'#00000044',1.2)}
  else if(pal==2){/* festival: pôr do sol, roda-gigante, tendas e bandeirinhas */
    g.fillStyle=gr(0,yF,'#3a2a8f','#ff8a5c');g.fillRect(0,0,W,yF+2);disc(g,M+W*.2,yF-54*d,34*d,'#ffe9a0');for(const[q,c,s]of[[50,'#6a3a8a',1.3],[28,'#4a2a70',4]]){g.beginPath();g.moveTo(0,yF);for(let x=0;x<=W;x+=12)g.lineTo(x,yF-(q+Math.sin(x*.014*s+s)*16)*d);g.lineTo(W,yF);g.fillStyle=c;g.fill()}
    const rx=Math.max(54,M-Math.min(W*.4,330)),ry=yF-96*d;for(let i=0;i<10;i++){const t=i*.628;linha(rx,ry,rx+Math.cos(t)*52*d,ry+Math.sin(t)*52*d,'#ffffff99',1.5);disc(g,rx+Math.cos(t)*52*d,ry+Math.sin(t)*52*d,6*d,LUZ[i%5],E,1)}disc(g,rx,ry,52*d,null,'#ffffffbb',2.4);linha(rx,ry,rx-24*d,yF,'#dfe6ff',3);linha(rx,ry,rx+24*d,yF,'#dfe6ff',3);
    for(const[x,c]of[[M+Math.min(W*.4,330),'#ff4f5d'],[M+Math.min(W*.4,330)-62,'#3aa0ff']]){for(let i=0;i<5;i++)poli(g,[[x-34+i*13.6,yF-32*d],[x-34+(i+1)*13.6,yF-32*d],[x,yF-70*d]],i%2?'#fff':c);cx(x-32,yF-32*d,64,33*d,0,'#fff2dc',E,1.4);cx(x-9,yF-24*d,18,25*d,2,c,null)}
    for(const s of[-1,1]){const x=M+s*Math.min(W/2-12,268);for(let y=Math.max(10,yF-230*d);y<yF;y+=24){linha(x-7,y,x+7,y+24,'#9aa4c4',1.6);linha(x+7,y,x-7,y+24,'#9aa4c4',1.6)}linha(x-7,yF-230*d,x-7,yF,'#dfe6ff',2.6);linha(x+7,yF-230*d,x+7,yF,'#dfe6ff',2.6)}
    g.fillStyle=gr(yF,h,'#4a2f88','#6b44b8');g.fillRect(0,yF,W,h-yF)}
  else{/* estádio: arquibancadas cheias em volta e cobertura */
    g.fillStyle=gr(0,yF,'#060420','#2a1468');g.fillRect(0,0,W,yF+2);for(let i=0;i<60;i++)disc(g,r()*W,r()*yF*.4,r()*1.2+.3,'#ffffffaa');
    for(let k=0;k<5;k++){const y=yF-(150-k*30)*d;g.beginPath();g.moveTo(0,y-26*d);g.quadraticCurveTo(M,y+22*d,W,y-26*d);g.lineTo(W,yF);g.lineTo(0,yF);g.fillStyle=mixc('#1c1250','#3d2490',k/5);g.fill();for(let x=4;x<W;x+=6){const u=x/W,yy=y-26*d+48*d*2*u*(1-u);for(let j=0;j<3;j++)disc(g,x+r()*4,yy+6+j*8*d+r()*3,1.7,['#ffb0d4','#8fd0ff','#ffe27a','#b0ffd0','#d0b8ff','#5a3fb0','#5a3fb0'][r()*7|0])}}
    g.beginPath();g.moveTo(0,yF-206*d);g.quadraticCurveTo(M,yF-150*d,W,yF-206*d);g.strokeStyle='#5a4aa8';g.lineWidth=6;g.stroke();g.fillStyle=gr(yF,h,'#3a2478','#5b36a8');g.fillRect(0,yF,W,h-yF)}
    /* tábuas em perspectiva e a frente do palco */if(pal!=1)for(let i=-14;i<=14;i++)linha(M+i*27,yF,M+i*40,yT+12*d,pal?'#ffffff16':'#00000018',1.2);
    g.fillStyle=['#3d4254','#3a1c0c','#1b0f45','#160b3e'][pal];g.fillRect(0,yT+12*d,W,40*d);g.fillStyle='#ffffff40';g.fillRect(0,yT+11*d,W,2)}finally{g=o}fundos.set(id,c);return c};
/* praticável em relevo, com tampo e frente */
const pratic=(x,y,w,h,c)=>{const q=w*.09;poli(g,[[x-w/2+q,y-8],[x+w/2-q,y-8],[x+w/2,y],[x-w/2,y]],cla(c,.3),E,1.4);cx(x-w/2,y,w,h,2,grad(y,y+h,c,esc(c,.45)),E,1.4);g.fillStyle='#ffffff33';g.fillRect(x-w/2+3,y+2,w-6,1.6)};
let tela,vez=0,ult='';
return{musico,TOCA,
  /* prova no camarim */provar(cv,fi,ins){const o=[g,W],b=J.demo;g=cv.getContext('2d');W=cv.width;J.demo=1;g.clearRect(0,0,cv.width,cv.height);g.lineCap=g.lineJoin='round';try{musico(S.ch,S.cor,cv.width/2,cv.height*.6,cv.width/138,0,{b:.3,q:.2,n:1,ac:fi||S.ac,ins},1)}finally{[g,W]=o;J.demo=b}},
  /* no celular, o show é desenhado um quadro sim, outro não; as notas continuam em todos */
  mostra(...a){if(fino||J.demo)return this.pinta(...a);const c=g.canvas,id=c.width+'x'+c.height+J.L+S.ch+(J.vez||0);tela??=document.createElement('canvas');
    if(id!=ult||vez++%2==0){if(tela.width!=c.width||tela.height!=c.height){tela.width=c.width;tela.height=c.height}ult=id;const o=g,m=g.getTransform();g=tela.getContext('2d');try{g.setTransform(m);this.pinta(...a)}finally{g=o}}
    g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(tela,0,0);g.restore()},
  /* yT: beira do palco; yH: linha do toque; m0 e m1: meia largura da pista nessas alturas */
  pinta(bt,yT,yH,m0,m1,extra){J.mu=bt;const pal=J.pal??3,so=J.psol||0,po=!!J.po,o=compasso(),{b,q,n}=o,M=W/2,d=J.demo?.62:1,viva=clamp((J.seq||0)/30,0,1),fora=J.perdeu||0,ceu=EVENTO?EVENTO.ceu:['#1f0b52','#b8378f'],t=calm?0:G.t;
    g.fillStyle=grad(0,H,mixc(ceu[0],'#0a0528',.5),mixc(ceu[1],'#160a3c',.62));g.fillRect(0,0,W,H);const fu=fundoP(pal,yT,d);g.drawImage(fu,0,0,W,yT+50*d);
    /* telão com barras que pulam com a música */
    const lt=Math.min(W-(pal==2?44:16),pal==2?500:620),x0=M-lt/2,y0=yT-205*d,y1=yT-36*d;if(pal>1){if(pal==3)cx(x0,y0,lt,y1-y0,10,'#0b0730ee','#ffffff2a',2);const nb=Math.round(lt/22);g.globalAlpha=pal==2?.2:.34;
    for(let i=0;i<nb;i++){const h=(y1-y0-14)*clamp(.14+.62*Math.abs(Math.sin(i*1.9+fase(n,i)))*(.3+.7*b)+.08*Math.sin(t*3+i),.06,.94);g.fillStyle=LUZ[i%5];g.fillRect(x0+6+i*(lt-12)/nb,y1-6-h,(lt-12)/nb-4,h)}g.globalAlpha=1;
      /* no estádio, o telão mostra o rosto de quem está no centro; no solo, ele cresce */if(pal==3&&!J.demo){g.save();g.beginPath();g.roundRect(x0+3,y0+3,lt-6,y1-y0-6,8);g.clip();g.globalAlpha=.3+.45*so;for(const s of[-1,1])boneco(g,S.ch,S.cor,M+s*lt*.33,y0+(y1-y0)*.52-b*4,1.15+so*.35,G.t,{p:0,lx:-s*.4,ly:0,noite:0,frente:1});g.restore();g.globalAlpha=1;for(let y=y0+5;y<y1;y+=5){g.fillStyle='#0b073038';g.fillRect(x0+3,y,lt-6,1.6)}}}
    else if(pal==1){/* letreiro de neon */const a=.65+.35*b;g.textAlign='center';g.textBaseline='middle';g.font='400 '+Math.round(34*d)+'px "Lilita One",sans-serif';g.lineJoin='round';g.globalAlpha=a*.35;g.lineWidth=13;g.strokeStyle='#ff4fa0';g.strokeText('SPARK',M,yT-184*d);g.globalAlpha=a;g.lineWidth=5;g.strokeText('SPARK',M,yT-184*d);g.fillStyle='#fff';g.fillText('SPARK',M,yT-184*d);g.globalAlpha=1}
    /* varal de luzes da garagem, do bar e do festival */if(pal<3)for(let k=0;k<(pal==2?2:1);k++){const ya=yT-(222-k*26)*d,P=u=>[u*W,ya+Math.sin(u*Math.PI*3)**2*17*d];g.strokeStyle='#07143c99';g.lineWidth=1.6;g.beginPath();for(let u=0;u<=1.001;u+=.02)g.lineTo(...P(u));g.stroke();const q=Math.round(W/30);for(let i=0;i<=q;i++){const[x,y]=P(i/q),on=(i+n+k)%2;if(pal==2){poli(g,[[x-7,y],[x+7,y],[x,y+13]],LUZ[i%5])}else{if(on)disc(g,x,y+5,9,'#ffe27a44');disc(g,x,y+5,4,on?'#fff3b0':'#c9a040')}}}
    /* canhões de luz */
    const nc=pal==0?2:pal==1?3:(W>700?7:5)+(po&&pal==3?2:0);for(let i=0;i<nc;i++){const x=M+(i-(nc-1)/2)*Math.min(W/nc,pal<2?170:130),a=Math.sin(t*.9+i*1.7)*70*d,c=po?'#7fe3ff':LUZ[(i+(n>>2))%5];g.globalAlpha=(.1+.13*b+(po?.1:0))*(J.falha?.35:1);poli(g,[[x-4,y0-18],[x+4,y0-18],[x+a+46*d,yT+10],[x+a-46*d,yT+10]],c);g.globalAlpha=1;oval(g,x,y0-20,9*d,6*d,'#1a1440','#ffffff55');disc(g,x,y0-17,3.6*d,c)}
    /* chão do palco */
    const yF=yT-36*d,yB=yT+30*d;
    if(pal)for(let x=M%44-22;x<W+20;x+=44)disc(g,x,yT+20*d,3.4*d,(Math.round(x/44)+n)%2?'#ffe27a':'#7a5fd0');
    const ou=Math.min(W/2-38*d,250)*(J.demo?.86:1),me=ou*.57;
    if(pal&&W/2>ou+70)for(const s of[-1,1]){const x=M+s*(ou+92);cx(x-34,yT-138,68,140,6,'#15102e','#ffffff33',2);for(const[y,r]of[[-104,15],[-50,24]]){disc(g,x,yT+y,r+b*2,'#2b2450','#ffffff44',2);disc(g,x,yT+y,r*.4+b*2,'#4d4386')}}
    /* a banda: quem foi escolhido fica no centro, maior */
    const outros=Object.keys(TOCA).filter(c=>c!=S.ch),fundo=outros.includes('pipo')?'pipo':outros[0],li=outros.filter(c=>c!=fundo),P=(c,x,y,z,i)=>musico(c,COR[c],M+x,yT+y*d,z*d,i,o);
    if(pal==3&&!calm&&!fora){/* fogo de palco nas batidas fortes, no solo e no poder estrela */const f=(n%4==0?b:0)*.8+(so||po?.35+.5*b:0);if(f>.05)for(const s of[-1,1])for(const u of[1,.62]){const x=M+s*Math.min(W/2-16,ou+44)*u,h=(40+60*f)*d;g.globalAlpha=Math.min(1,f*1.3);for(const[w,k,c]of[[13,1,po?'#3aa0ff':'#ff6a1f'],[8,.72,po?'#9fe6ff':'#ffc62e'],[4,.45,'#fff']])poli(g,[[x-w*d,yT-30*d],[x-w*.6*d,yT-30*d-h*k*.5],[x+Math.sin(G.t*23+u*9)*5,yT-30*d-h*k],[x+w*.6*d,yT-30*d-h*k*.5],[x+w*d,yT-30*d]],c);g.globalAlpha=1}}
    pratic(M,yT-94*d,104*d,60*d,['#7a5a3a','#7a3a1e','#3a2a80','#2f1f72'][pal]);P(fundo,0,-122,.56,1);if(pal>1)for(const s of[-1,1])pratic(M+s*ou,yT-38*d,70*d,16*d,'#3a2a80');P(li[0],-ou,-64,.56,2);P(li[1],ou,-64,.56,3);P(li[2],-me,-48,.62,4);P(li[3],me,-48,.62,5);
    if(so){g.globalAlpha=so*.58;g.fillStyle='#050318';g.fillRect(0,0,W,yT+12*d);g.globalAlpha=so*(.3+.12*b);poli(g,[[M-16,0],[M+16,0],[M+96*d,yT+8*d],[M-96*d,yT+8*d]],'#fff6c8');g.globalAlpha=1}
    const f=g.createRadialGradient(M,yT-50*d,8,M,yT-50*d,86*d);f.addColorStop(0,'#fff6c8'+(J.falha?'30':'78'));f.addColorStop(1,'#fff6c800');g.fillStyle=f;g.fillRect(M-90*d,yT-140*d,180*d,160*d);
    oval(g,M,yT+2*d,64*d,11*d,'#07143c88');oval(g,M,yT-1*d,60*d+b*5,9*d,'#ffffff55');const zs=1+.3*so;if(po)for(let i=0;i<2;i++){const u=(G.t*1.1+i*.5)%1;g.globalAlpha=1-u;oval(g,M,yT,(50+70*u)*d,(10+12*u)*d,null,'#7fe3ff',0,3);g.globalAlpha=1}musico(S.ch,S.cor,M+Math.sin(G.t*1.6)*10*so,yT-46*d*zs+2*so-(J.passoD||0)*9*d,.86*d*zs,0,{...o,...extra,tonto:extra.tonto||!!fora,ac:J.demo?null:figurino()||S.ac,ins:J.demo?null:acabamento()},1);
    /* notinhas saindo da banda e, com sequência alta, papel picado e faíscas */
    if(!calm&&!fora&&(J.ini||J.demo))for(let i=0;i<5;i++){const u=(G.t*.45+i*.2)%1,x=M+(i%2?1:-1)*(52+i*16+Math.sin(u*7+i)*8)*d,y=yT-(56+u*80)*d;g.globalAlpha=Math.sin(u*Math.PI)*.85;g.fillStyle=LUZ[i];g.strokeStyle=E;oval(g,x,y,5*d,3.8*d,LUZ[i],null,-.4);linha(x+4.4*d,y-1,x+4.4*d,y-15*d,LUZ[i],2*d);linha(x+4.4*d,y-15*d,x+10*d,y-11*d,LUZ[i],2.4*d)}g.globalAlpha=1;
    if(!calm&&(viva>.6||po||so>.5)){for(let i=0;i<34;i++){const u=(G.t*.22+i*.137)%1,x=(i*97.3%1e3)/1e3*W+Math.sin(G.t*2+i)*12;g.save();g.translate(x,u*H*.72);g.rotate(G.t*3+i);g.globalAlpha=1-u;g.fillStyle=LUZ[i%5];g.fillRect(-4,-2.4,8,4.8);g.restore()}
      for(const s of[-1,1])for(let i=0;i<12;i++){const u=(G.t*1.7+i/12)%1,a=(i*2.4%1-.5)*.9;disc(g,M+s*(ou+me)/2+a*60*u,yT-u*120+u*u*50,2.6*(1-u),i%2?'#fff3c4':'#ffc62e')}}
    /* plateia dos dois lados da pista, de costas para quem joga */
    let y=yB+22*d,z=.36*d;for(let r=0;y<H+70*z&&r<14;r++){const dx=66*z,me2=mix(m0,m1,(y-yT)/(yH-yT))+6,no=Math.ceil(W/2/dx)+1;
      for(let i=-no;i<=no;i++){const x=M+(i+(r%2)*.5)*dx,id=Math.abs(i*5+r*3+(i<0?2:0));if(pal<2&&(id*7+r*5)%10>=[4,7][pal]||Math.abs(x-M)<me2-dx*.2||x<-dx||x>W+dx)continue;
        const pu=Math.abs(Math.sin((q+(id%2)*.5)*Math.PI))*(5+viva*15)*z*(fora?0:J.ini||J.demo?.35+.65*clamp((J.vida??1)*1.6,0,1):.3),s=gente(QUEM[id%8],id%3,LUZ[(id+(n>>2))%5]),l=120*z;
        if(id%4==1&&!fora){const a=Math.sin(t*3.2+r*.7)*.4*(.5+viva),yy=y-pu-20*z,c=LUZ[id%5];g.lineCap='round';g.globalAlpha=.3;linha(x+18*z,yy,x+18*z+Math.sin(a)*52*z,yy-Math.cos(a)*52*z,c,13*z);g.globalAlpha=.95;linha(x+18*z,yy,x+18*z+Math.sin(a)*52*z,yy-Math.cos(a)*52*z,c,5*z);g.globalAlpha=1}
        g.drawImage(s,x-l/2,y-l*.5-pu,l,l)}
      y+=64*z;z*=1.17}
  },
  /* por cima da pista */
  vaia(yT){const fora=J.perdeu,M=W/2,d=1;
    /* eliminado: a plateia vaia e joga tomates */
    if(fora){g.textAlign='center';g.textBaseline='middle';for(let i=0;i<9;i++){const u=(fora-.25-i*.24)/.75,s=i%2?1:-1,ax=M+s*Math.min(W*.42,190+i*9),ay=yT+(120+i*17)*d,bx=M+((i*53)%96-48)*d,by=yT-(22+(i*31)%62)*d;if(u<=0)continue;if(u<1){const x=mix(ax,bx,u),y=mix(ay,by,u)-Math.sin(u*Math.PI)*70*d;disc(g,x,y,9*d,'#e8322a',E,1.6);poli(g,[[x-4*d,y-8*d],[x,y-5*d],[x+4*d,y-8*d],[x,y-12*d]],'#35c96a',E,1)}else{const e=by+Math.min(18,(u-1)*16)*d;for(let k=0;k<6;k++)disc(g,bx+Math.cos(k*1.05+i)*10*d,e+Math.sin(k*1.05+i)*7*d,4.2*d,'#c8241d');oval(g,bx,e,11*d,8*d,'#e8322a')}}
      for(let i=0;i<6;i++){const u=(fora*.55+i*.17)%1,s=i%2?1:-1,x=M+s*Math.min(W*.37,210)+Math.sin(i*2)*16,y=yT+(150-u*90+(i>>1)*46)*d;g.globalAlpha=Math.sin(u*Math.PI);g.font='400 '+Math.round(24+i%3*5)+'px "Lilita One",sans-serif';g.lineWidth=6;g.strokeStyle=E;g.strokeText('BUUU!',x,y);g.fillStyle='#fff';g.fillText('BUUU!',x,y)}g.globalAlpha=1}
  }};
function fase(n,i){return(n*37+i*13)%17}
})();
