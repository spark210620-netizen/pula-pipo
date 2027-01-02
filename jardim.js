/* Cenário do Estica: um jardim cercado e, para o Pipo, um laguinho.
   O que não se mexe é pintado uma vez só numa imagem; por cima vão borboletas, sombras de nuvem, carpas e brilhos.
   Dentro da cerca tudo é claro e de pouco contraste, para a comida e o rabo se destacarem. */
const JARDIM=(()=>{
const rn=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const FLOR=['#ffffff','#ffe066','#ff9ecb','#ffb37a','#c9a2ff'];
const NEVE=EVENTO?.id=='natal',tom=c=>NEVE?mixc(c,'#eef6ff',.78):EVENTO?.id=='halloween'?mixc(c,'#3a2a5a',.3):c;
const CEV=EVENTO?['#ffd23e','#ff5f8f','#5fd0ff','#8be36b','#b98bff']:FLOR;
const flor=(g,x,y,r,c,m='#ffcf3a')=>{for(let i=0;i<5;i++){const a=i*TAU/5+x;disc(g,x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75,r*.62,c)}disc(g,x,y,r*.5,m)};
const moita=(g,x,y,r,c,n)=>{oval(g,x+r*.1,y+r*.5,r*1.15,r*.75,'#0b2a1e44');for(let k=0;k<3;k++){const q=[mixc(c,'#0d4a2c',.35),c,mixc(c,'#d8ff9a',.28)][k],z=r*[.62,.5,.3][k];g.fillStyle=q;g.beginPath();for(let i=0;i<7;i++){const a=i*TAU/7+n+k*.5,d=r*[.5,.42,.3][k],X=x+Math.cos(a)*d-k*r*.05,Y=y+Math.sin(a)*d*.8-k*r*.09;g.moveTo(X+z,Y);g.arc(X,Y,z,0,TAU)}g.fill()}};
const cogu=(g,x,y,r)=>{oval(g,x+1,y+r*.9,r*.8,r*.3,'#0002');g.fillStyle='#fff3dc';g.beginPath();g.roundRect(x-r*.3,y,r*.6,r,r*.25);g.fill();g.fillStyle='#f0614f';g.beginPath();g.ellipse(x,y+1,r,r*.8,0,Math.PI,TAU);g.fill();for(const[a,b,c]of[[-.45,-.25,.17],[.2,-.5,.2],[.6,-.1,.13]])disc(g,x+a*r,y+b*r,c*r,'#fff')};
const vitoria=(g,x,y,r,a,fl)=>{oval(g,x+3,y+5,r,r*.92,'#0a3f5c33');g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a+.28,a+TAU-.28);g.closePath();g.fillStyle=tom('#55b96a');g.fill();g.strokeStyle=tom('#3c9a55');g.lineWidth=1.6;g.stroke();g.strokeStyle=tom('#86d98a');g.lineWidth=1.1;g.beginPath();for(let i=1;i<7;i++){const q=a+i*TAU/7;g.moveTo(x,y);g.lineTo(x+Math.cos(q)*r*.8,y+Math.sin(q)*r*.8)}g.stroke();
  if(fl){for(let k=0;k<2;k++)for(let i=0;i<8;i++){const q=i*TAU/8+k*.4,d=r*(.36-k*.14);g.save();g.translate(x+Math.cos(q)*d,y+Math.sin(q)*d);g.rotate(q);oval(g,0,0,r*.24,r*.12,k?'#ffe3f1':'#ff9ccb');g.restore()}disc(g,x,y,r*.13,'#ffd23e')}};
function parado(g,E,x1,y0,y1,mar){
  const X=E-x1,w=x1*2,h=y1-y0;
  /* lado de fora: gramado, canteiros e copas de árvore */
  const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,NEVE?'#7fa8c4':tom('#3f8f4c'));q.addColorStop(1,NEVE?'#a9c9dc':tom('#4fa653'));g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<W*H/5200;i++){const x=rn(i)*W,y=rn(i+500)*H;g.strokeStyle=tom(i%2?'#5cb55c':'#347f45');g.lineWidth=2;g.beginPath();for(const a of[-4,0,4]){g.moveTo(x+a*.4,y);g.lineTo(x+a,y-6+Math.abs(a)*.4)}g.stroke()}
  const V=['#4cae52','#3d9c56','#62b84c'];
  const ml=X-8;if(ml>40)for(let i=0;i<ml*H/5200;i++)for(const l of[0,1]){const x=rn(i+l*70+20)*(ml-26),y=rn(i+l*70+300)*H,r=20+rn(i+l*9)*30;moita(g,l?W-x:x,y,r,tom(V[i%3]),i);if(i%2)for(let k=0;k<5;k++)flor(g,(l?W-x:x)+(rn(i+k*7)-.5)*r*1.1,y+(rn(i+k*11)-.6)*r*.8,3.6,CEV[(i+k)%5])}
  if(y0>40)for(let i=0;i<Math.ceil(w/30)+1;i++){const x=X+i*30,y=y0-17-rn(i+40)*12;moita(g,x,y,17+rn(i)*9,tom(V[i%3]),i);if(i%2)for(let k=0;k<4;k++)flor(g,x+(rn(i+k*5)-.5)*26,y-4+(rn(i+k*3)-.5)*14,3.3,CEV[(i+k)%5])}
  /* lado de dentro */
  g.save();g.beginPath();g.roundRect(X,y0,w,h,18);g.clip();
  if(mar){
    const a=g.createRadialGradient(E,y0+h*.48,20,E,y0+h*.48,Math.hypot(x1,h/2));a.addColorStop(0,'#4cc3e6');a.addColorStop(.62,'#62d0e8');a.addColorStop(.88,'#93e2e6');a.addColorStop(1,'#e9e3b4');g.fillStyle=a;g.fillRect(X,y0,w,h);
    for(let i=0;i<w*h/9000;i++)oval(g,X+rn(i+3)*w,y0+rn(i+90)*h,26+rn(i)*34,16+rn(i+7)*20,'#2fa9d41c',null,rn(i)*3);
    /* rede de luz no fundo */
    g.strokeStyle='#ffffff30';g.lineWidth=2;const s=46;for(let j=0;j<h/s+1;j++)for(let i=0;i<w/s+1;i++){const P=(a,b)=>[X+a*s+(rn(a*31+b*57)-.5)*26,y0+b*s+(rn(a*17+b*91)-.5)*26],p=P(i,j),r=P(i+1,j),d=P(i,j+1);g.beginPath();g.moveTo(...p);g.quadraticCurveTo((p[0]+r[0])/2,(p[1]+r[1])/2+7,...r);if((i+j)%3){g.moveTo(...p);g.quadraticCurveTo((p[0]+d[0])/2+7,(p[1]+d[1])/2,...d)}g.stroke()}
    for(let i=0;i<w*h/7500;i++){const x=X+rn(i+200)*w,y=y0+rn(i+260)*h;for(let k=0;k<3;k++)oval(g,x+k*7-6,y+rn(i+k)*7,3.5+rn(i+k*2)*2.5,2.6+rn(i+k)*1.5,['#f4e6bd88','#e8cfa888','#c9dcd888'][k])}
  }else{
    const a=g.createRadialGradient(E,y0+h*.45,20,E,y0+h*.45,Math.hypot(x1,h/2));a.addColorStop(0,tom('#a9e26f'));a.addColorStop(.7,tom('#93d563'));a.addColorStop(1,tom('#74c053'));g.fillStyle=a;g.fillRect(X,y0,w,h);
    /* grama aparada em xadrez, bem suave */
    g.fillStyle=NEVE?'#ffffff38':'#e9ff9e24';for(let j=0;j<h/46;j++)for(let i=j%2;i<w/46;i+=2)g.fillRect(X+i*46,y0+j*46,46,46);
    for(let i=0;i<w*h/2600;i++){const x=X+rn(i+600)*w,y=y0+rn(i+900)*h;if(i%5==0)flor(g,x,y,2.5+rn(i)*1.1,[tom('#fff'),'#fff6c2','#ffd3e6'][i%3],'#ffd65a');else if(i%5==1){for(const[b,c]of[[-2.6,0],[2.6,0],[0,-3]])disc(g,x+b,y+c,2.5,tom('#7cc956'))}else{g.strokeStyle=tom('#78c455');g.lineWidth=1.8;g.lineCap='round';g.beginPath();for(const b of[-4,0,4]){g.moveTo(x+b*.4,y);g.lineTo(x+b,y-6+Math.abs(b)*.4)}g.stroke()}}
  }
  /* enfeites encostados na borda e nos cantos */
  const n=Math.floor((w+h)/46);for(let i=0;i<n*2;i++){const u=(i+.5+(rn(i+33)-.5)*.5)/n*(w+h),l=u%(w+h),v=u>w+h,hz=l<w,x=hz?X+l:v?X+6:X+w-6,y=hz?(v?y1-6:y0+8):y0+l-w,k=i%4;
    if(mar){if(k==0)vitoria(g,x,y,11+rn(i)*5,rn(i)*6,i%8==0);else if(k==2){g.strokeStyle='#3fa86a';g.lineWidth=2.6;g.lineCap='round';g.beginPath();for(const b of[-5,0,5]){g.moveTo(x+b*.5,y+6);g.quadraticCurveTo(x+b,y,x+b*1.5,y-9+Math.abs(b)*.5)}g.stroke()}}
    else if(k==3&&i%8==3)cogu(g,x,y-3,6.5);else{g.strokeStyle=tom('#5cab48');g.lineWidth=2;g.beginPath();for(const b of[-5,0,5]){g.moveTo(x+b*.4,y+5);g.lineTo(x+b,y-5)}g.stroke();flor(g,x-4,y-3,3.6,CEV[i%5]);flor(g,x+5,y,3,CEV[(i+2)%5])}}
  const sb=g.createLinearGradient(0,y0,0,y0+16);sb.addColorStop(0,'#0b3a2a44');sb.addColorStop(1,'#0b3a2a00');g.fillStyle=sb;g.fillRect(X,y0,w,16);g.restore();
  /* a borda: pedras no lago, cerquinha no jardim */
  const volta=(passo,fn)=>{const P=2*(w+h),m=Math.round(P/passo);for(let i=0;i<m;i++){let l=i*P/m;if(l<w)fn(X+l,y0,i,0);else if((l-=w)<h)fn(X+w,y0+l,i,1);else if((l-=h)<w)fn(X+w-l,y1,i,0);else fn(X,y1-(l-w),i,1)}};
  if(mar){volta(13,(x,y,i)=>oval(g,x+1,y+3,8.5,7,'#0b3a2a44'));volta(13,(x,y,i)=>{const c=tom(['#c9c3b6','#b3b0ab','#d8cfbd','#a9a8b4'][fl4(i)]),r=6.4+rn(i+70)*2;oval(g,x,y,r,r*.82,c,mixc(c,'#3c3a4a',.5),rn(i)*3,1.3);oval(g,x-2,y-2,r*.4,r*.24,'#ffffff77')})}
  else{g.strokeStyle='#5a3515';g.lineWidth=9;g.beginPath();g.roundRect(X,y0,w,h,16);g.stroke();g.strokeStyle='#f2dcb4';g.lineWidth=5.5;g.stroke();g.strokeStyle='#fff5dd';g.lineWidth=1.6;g.stroke();volta(42,(x,y)=>{g.beginPath();g.roundRect(x-5.5,y-6.5,11,13,4);g.fillStyle='#fff3d8';g.fill();g.strokeStyle='#5a3515';g.lineWidth=1.8;g.stroke();oval(g,x,y-2,2.6,2,'#e0bd86')})}
  if(EVENTO)volta(21,(x,y,i)=>{const c=CEV[i%5];disc(g,x,y,6.5,c+'44');disc(g,x,y,3.4,c,'#07143c66',1);disc(g,x-1,y-1,1.1,'#fff')});
}
const fl4=i=>Math.floor(rn(i+5)*4);
let img=null,chave='';
return{pinta(E,x1,y0,y1,mar){
  const m=g.getTransform(),z=Math.min(3,Math.hypot(m.a,m.b)||1),k=[W,H,z,x1,y0,y1,mar].join();
  if(k!=chave){chave=k;img=img||document.createElement('canvas');img.width=Math.ceil(W*z);img.height=Math.ceil(H*z);const q=img.getContext('2d');q.scale(z,z);parado(q,E,x1,y0,y1,mar)}
  g.drawImage(img,0,0,img.width/z,img.height/z);
  const X=E-x1,w=x1*2,h=y1-y0,t=calm?0:G.t;g.save();g.beginPath();g.roundRect(X+5,y0+5,w-10,h-10,14);g.clip();
  if(mar){
    for(let i=0;i<4;i++){const a=t*(.12+i*.03)*(i%2?1:-1)+i*1.7,rx=x1*(.35+i*.14),ry=h*(.2+i*.07),x=E+Math.cos(a)*rx,y=y0+h*.5+Math.sin(a*1.3)*ry,dx=-Math.sin(a)*rx*(i%2?1:-1),dy=Math.cos(a*1.3)*1.3*ry*(i%2?1:-1);g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));g.globalAlpha=.6;const c=['#ff8d5c','#ffffff','#ffb25c','#ff7a6b'][i],r=Math.sin(t*6+i*2)*4;oval(g,0,0,13,5.5,c);poli(g,[[-10,0],[-21,-6+r],[-18,r],[-21,6+r]],c);oval(g,2,0,4,3.5,'#ffffffaa');g.restore()}
    for(let i=0;i<7;i++){const u=mod(t*.3+i*.37,1),n=Math.floor(t*.3+i*.37)+i*13,x=X+20+rn(n)*(w-40),y=y0+20+rn(n+50)*(h-40);g.globalAlpha=.55*(1-u);oval(g,x,y,5+u*17,(5+u*17)*.6,null,'#fff',0,1.5)}
    for(let i=0;i<16;i++){const u=Math.sin(t*1.6+i*2.1);if(u<.2)continue;g.globalAlpha=(u-.2)*.9;const x=X+rn(i+400)*w,y=y0+rn(i+440)*h;g.strokeStyle='#fff';g.lineWidth=1.8;g.beginPath();g.moveTo(x-5,y);g.quadraticCurveTo(x,y-3,x+5,y);g.stroke()}
  }else{
    g.fillStyle='#1d5a3a12';for(let i=0;i<2;i++){const x=X-130+mod(t*11+i*(w+260)*.55,w+260),y=y0+h*(.25+i*.45);g.beginPath();for(const[a,b,r]of[[-46,4,34],[0,-10,46],[48,6,36]]){g.moveTo(x+a+r,y+b);g.arc(x+a,y+b,r,0,TAU)}g.fill()}
  }g.restore()},
/* por cima de tudo, só no jardim: borboletas pequenas */
voa(E,x1,y0,y1){if(NEVE)return;const t=calm?1:G.t,h=y1-y0;for(let i=0;i<3;i++){const a=t*(.22+i*.05)+i*2.3,x=E+Math.sin(a*1.4+i)*x1*.86,y=y0+h*(.5+.44*Math.sin(a+i*1.1)),b=Math.abs(Math.sin(t*9+i*2))*.8+.2,c=['#ffb13d','#ff8fc4','#8fb4ff'][i];oval(g,x+4,y+13,4*b+1,2,'#0b3a2a22');g.save();g.translate(x,y+Math.sin(t*5+i)*3);g.rotate(Math.sin(a*2)*.5);g.scale(b,1);for(const s of[-1,1]){oval(g,s*4.2,-2.4,4.4,3.7,c,'#00000033',s*.5,.8);oval(g,s*3.2,3,2.9,2.7,mixc(c,'#ffffff',.35),'#00000022',0,.8)}g.restore();oval(g,x,y+Math.sin(t*5+i)*3,1.1,4.4,'#3a2a3a')}}};
})();
