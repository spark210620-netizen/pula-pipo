/* Fundos, plataformas, inimigos e itens. Usa as variáveis g, W, H, PW e G de jogo.js */
const MAR=-2000,SOL=-3800,NOI=-5200,ESP=-9000,GAL=-15000; // 10 px = 1 metro
const CEU=[[2000,'#3fb4ff','#c9f0ff'],[3400,'#5aa8ff','#ffe6b8'],[4300,'#6a4bc0','#ff8a5c'],[5200,'#0d1650','#3f2c86'],[8200,'#0a0f3c','#2a2270'],[9600,'#04061c','#0b1038'],[15000,'#0a0420','#2a0b4a'],[19000,'#1d0630','#5a1560'],[24000,'#041a30','#0b4a5e']];
function ceu(h,mapa){
  if(mapa&&h<4300){const m=MAPAS[mapa].ceu,k=clamp((h-2600)/1700,0,1),b=k?ceu(h):m;return[mixc(m[0],b[0],k),mixc(m[1],b[1],k)]}
  if(h>=15000){const w=mundoEm(h),i=MUNDOS.indexOf(w),a=i?MUNDOS[i-1].ceu:['#0a0420','#2a0b4a'],k=clamp((h-w.m*10)/500,0,1);return[mixc(a[0],w.ceu[0],k),mixc(a[1],w.ceu[1],k)]}
  let i=0;while(i<CEU.length-2&&h>CEU[i+1][0])i++;const a=CEU[i],b=CEU[i+1],k=clamp((h-a[0])/(b[0]-a[0]),0,1);return[mixc(a[1],b[1],k),mixc(a[2],b[2],k)]}
const grad=(y0,y1,...c)=>{const q=g.createLinearGradient(0,y0,0,y1);c.forEach((x,i)=>q.addColorStop(i/(c.length-1),x));return q};
const mod=(a,b)=>((a%b)+b)%b;
const AL=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()]);
const nuvemS=(c,s)=>sprite('nv'+c+s,130,64,g=>{const q=g.createLinearGradient(0,4,0,60);q.addColorStop(0,c);q.addColorStop(1,s);g.fillStyle=q;g.beginPath();for(const[x,y,r]of[[30,42,17],[52,28,21],[80,25,23],[102,42,16],[65,44,20]]){g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}g.roundRect(14,38,104,21,10);g.fill()},2);
const nuvem=(x,y,s,c,d)=>g.drawImage(nuvemS(c,d),x-65*s,y-40*s,130*s,64*s);
const CC=['#ff7a59','#a65bd8','#ffb23e','#ff5f8f','#2fbf9b'];
const coralS=(k,c)=>sprite('co'+k+c,90,90,g=>{
  const d=esc(c,.3),l=cla(c,.25);g.strokeStyle=c;g.fillStyle=c;
  if(k==0){const ram=(cr,w)=>{g.strokeStyle=cr;for(const[a,b,q]of[[0,0,1],[-.3,.35,.75],[.32,.25,.85],[-.18,.6,.95],[.15,.6,1]]){g.lineWidth=w;g.beginPath();g.moveTo(45,88-48*b);g.quadraticCurveTo(45+a*80,88-80*b,45+a*88,88-78*q);g.stroke()}};ram(d,12);ram(c,9);ram(l,2.5)}
  else if(k==1){for(const[x,y,r]of[[24,70,17],[66,68,19],[45,55,22]]){const q=g.createRadialGradient(x-5,y-7,1,x,y,r);q.addColorStop(0,l);q.addColorStop(1,d);disc(g,x,y,r,q)}for(let i=0;i<16;i++)disc(g,15+(i*37)%62,48+(i*17)%36,1.6,l)}
  else{for(const[x,h,w]of[[22,46,15],[45,72,17],[67,54,15]]){const q=g.createLinearGradient(x-w/2,0,x+w/2,0);q.addColorStop(0,l);q.addColorStop(1,d);g.fillStyle=q;g.beginPath();g.roundRect(x-w/2,88-h,w,h,7);g.fill();oval(g,x,90-h,w/2-1,3.5,esc(c,.55))}}
},2);
const coral=(x,y,h,k,c)=>g.drawImage(coralS(k,c),x-h/2,y-h*.97,h,h);
function alga(x,y,h,c,f){g.strokeStyle=c;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(x,y);for(let i=1;i<7;i++)g.lineTo(x+Math.sin(G.t*1.4+f+i*.8)*i*2.2,y-h*i/6);g.stroke()}
const peixeS=c=>sprite('px'+c,40,26,g=>{poli(g,[[10,13],[1,4],[3,13],[1,22]],esc(c,.15));const q=g.createLinearGradient(0,3,0,23);q.addColorStop(0,c);q.addColorStop(1,cla(c,.55));oval(g,22,13,14,8.5,q);g.fillStyle='#ffffff88';g.fillRect(17,6,3,14);poli(g,[[18,6],[25,1],[27,6]],esc(c,.15));disc(g,30,11,2.6,'#fff');disc(g,30.8,11,1.4,'#111')});
const deco=Array.from({length:34},(_,i)=>({x:(i/34-.5)*1900+Math.random()*34,h:46+Math.random()*80,k:i%4,c:CC[i%5],f:Math.random()*6}));
const bolhas=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),r:1.5+Math.random()*4.5,v:.03+Math.random()*.06}));
const cardume=Array.from({length:5},(_,i)=>({y:i*.21+.06,v:(i%2?1:-1)*(14+i*5),c:['#ffb23e','#ff6f91','#ffe04a','#7ef0d0','#ffffff'][i],n:3+i%3,f:i*200}));

/* durante a partida, uma névoa da cor do céu afasta o fundo do que é interativo */
const VEU=.5;
function fundo(){
  const h=-(G.cam+H/2),[a,b]=ceu(h,G.mapa),sup=G.mapa?H+9999:MAR-G.cam,wm=h>=15000?mundoEm(h):null,wp=wm&&MUNDOS[MUNDOS.indexOf(wm)+1],wk=wm&&wm.pl?clamp(Math.min(h-wm.m*10,wp.m*10-h)/400,0,1):0,n=clamp((h-4300)/900,0,1),esp=clamp((h-8600)/1400,0,1);
  G.noite=wm&&wm.claro?n*(1-wk):n;g.fillStyle=grad(0,H,a,b);g.fillRect(0,0,W,H);
  if(sup>0){
    if(n>0){
      for(const[x,y,r]of AL){const Y=mod(y*H*1.2-G.cam*(.02+r*.05),H*1.2);g.globalAlpha=n*(1-wk*.85)*(.45+.55*Math.sin(G.t*(1+r*2)+x*50)**2);g.fillStyle=r>.8?'#ffe9a8':r<.15?'#a8d4ff':'#fff';const q=.8+r*2;g.fillRect(x*W,Y,q,q)}
      const ec=(G.t*.13)%1;if(ec<.06){const k=ec/.06,x=W*(.9-k*.7),y=H*(.1+k*.22);g.globalAlpha=n*Math.sin(k*Math.PI);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+46,y-15);g.stroke()}
      if(esp<1){ // aurora e lua
        g.globalAlpha=n*(1-esp)*.22;for(let j=0;j<3;j++){g.fillStyle=grad(H*(.1+j*.1),H*(.5+j*.1),['#4affc0','#5ab0ff','#c77bff'][j],'#00000000');g.beginPath();g.moveTo(0,H*.6);for(let x=0;x<=W+20;x+=20)g.lineTo(x,H*(.18+j*.09)+Math.sin(x*.012+G.t*.3+j*2)*36);g.lineTo(W,H*.6);g.fill()}
        g.globalAlpha=n*(1-esp);const lx=W/2+PW*.27,ly=H*.2+clamp((h-5200)/18,0,200);const q=g.createRadialGradient(lx,ly,20,lx,ly,120);q.addColorStop(0,'#fff3c466');q.addColorStop(1,'#fff3c400');g.fillStyle=q;g.fillRect(lx-120,ly-120,240,240);disc(g,lx,ly,34,'#fff3c4');for(const[x,y,r]of[[-11,-8,7],[9,4,9],[-6,14,5],[13,-15,4]])disc(g,lx+x,ly+y,r,'#ead9a0')}
      g.globalAlpha=1;
      if(esp>0&&wk<1)espaco(h,esp*(1-wk));if(wk>0){g.save();g.globalAlpha=wk;MOTIVO[wm.pl]();g.restore()}
    }
    if(h<4700&&!(G.mapa==4&&EVENTO.noite)){ // sol
      const sx=W/2+PW*.28,sy=H*.16+clamp((h-2600)/3.4,0,H*.75),c=h>3500?'#ffb35c':'#fff2b0',q=g.createRadialGradient(sx,sy,10,sx,sy,170);g.globalAlpha=1-n;q.addColorStop(0,c);q.addColorStop(.25,c+'66');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(sx-170,sy-170,340,340);disc(g,sx,sy,38,'#fffbe0');g.globalAlpha=1}
    if(esp<1)for(let i=0;i<9;i++){const s=.6+(i*37%50)/50,x=mod(i*177+G.t*5*s,W+260)-130,y=mod(i*.113*H*1.5-G.cam*.22*s,H*1.5)-80;g.globalAlpha=(n>.4?.1:h>3400?.35:.42)*(1-esp);nuvem(x,y,s*1.2,'#ffffff',h>3400&&n<.5?'#ffc0a0':'#dff2ff')}g.globalAlpha=1;
    if(h<3900&&n<.1){g.strokeStyle='#2b5a8acc';g.lineWidth=2;for(let i=0;i<4;i++){const x=mod(i*190+G.t*(16+i*3),W+80)-40,y=mod(120+i*170-G.cam*.3,H*1.3),f=Math.sin(G.t*7+i)*4;g.beginPath();g.moveTo(x-9,y-f);g.quadraticCurveTo(x-4,y-5,x,y);g.quadraticCurveTo(x+4,y-5,x+9,y-f);g.stroke()}}
  }
  if(sup>-30&&sup<H+160){ // ilhas no horizonte
    for(const[x,r,c]of[[-.36,70,'#2f9e6e'],[.38,95,'#248a62']]){const X=W/2+x*Math.max(W,460);oval(g,X,sup+6,r,r*.5,c);g.fillStyle='#ffe3a3';g.fillRect(X-r,sup-3,r*2,10);for(const q of[-.3,.15]){const px=X+r*q,py=sup-r*.42;g.strokeStyle='#8a5a34';g.lineWidth=4;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+5,py-18,px+12,py-32);g.stroke();g.strokeStyle='#1e7a4c';g.lineWidth=5;for(let i=0;i<5;i++){const a=Math.PI+i*.75-.1;g.beginPath();g.moveTo(px+12,py-32);g.quadraticCurveTo(px+12+Math.cos(a)*13,py-44+Math.sin(a)*6,px+12+Math.cos(a)*21,py-28+Math.sin(a)*6);g.stroke()}}}
  }
  if(G.mapa)fundoMapa(h);
  if(sup<H)agua(sup);
  marcos(h);if(G.modo!='menu'){g.globalAlpha=VEU;g.fillStyle=grad(0,H,a,b);g.fillRect(0,0,W,sup<0?0:Math.min(H,sup));if(sup<H){g.fillStyle=grad(0,H,'#1f9be0','#0a5cb0');g.fillRect(0,Math.max(0,sup),W,H)}g.globalAlpha=1}
  const s=-G.cam;if(s<H+170)G.mapa?chaoMapa(s):chao(s);
}
/* figuras grandes ao longe, cada uma na sua altura */
function marcos(h){
  const em=(a,b)=>clamp(Math.min(h-a,b-h)/220,0,1),y0=(m,v)=>H/2+(h-m)*v;let k;
  if(!G.mapa&&(k=em(500,1750))){const x=mod(G.t*13,W+360)-180,y=y0(1080,.3)+Math.sin(G.t*.5)*10; // baleia
    g.save();g.globalAlpha=k*.5;g.translate(x,y);g.scale(1.25,1.25);g.fillStyle='#0a4c9c';const r=Math.sin(G.t*1.6)*.16;
    g.save();g.translate(-66,-4);g.rotate(r);g.beginPath();g.moveTo(8,-7);g.quadraticCurveTo(-18,-4,-34,-26);g.quadraticCurveTo(-44,-8,-28,0);g.quadraticCurveTo(-42,10,-34,20);g.quadraticCurveTo(-14,8,8,9);g.fill();g.restore();
    g.beginPath();g.moveTo(-68,-10);g.bezierCurveTo(-30,-42,46,-46,74,-12);g.bezierCurveTo(84,6,66,26,34,28);g.bezierCurveTo(-4,32,-40,14,-68,6);g.fill();
    g.fillStyle='#8cc8f0';g.beginPath();g.moveTo(76,2);g.bezierCurveTo(72,20,54,28,32,28);g.bezierCurveTo(4,30,-14,22,-26,14);g.bezierCurveTo(10,18,50,14,76,2);g.fill();
    g.fillStyle='#083f84';g.beginPath();g.moveTo(18,14);g.quadraticCurveTo(8,40,-10,42);g.quadraticCurveTo(-6,24,4,12);g.fill();disc(g,54,-6,3.2,'#fff');disc(g,55,-6,1.7,'#062a5c');g.restore()}
  if(k=em(2500,4700))for(const[x,m,r,a,b]of[[.2,3050,34,'#ff7a59','#ffe27a'],[.84,3650,26,'#5b8cff','#fff'],[.3,4150,22,'#b06bff','#ffd1f0']]){ // balões
    const X=W*x+Math.sin(G.t*.4+m)*12,Y=y0(m,.34);if(Y<-90||Y>H+90)continue;g.save();g.globalAlpha=k*.85;g.translate(X,Y);g.strokeStyle='#6b4a2e';g.lineWidth=1.5;g.beginPath();g.moveTo(-r*.5,r*.8);g.lineTo(-r*.2,r*1.55);g.moveTo(r*.5,r*.8);g.lineTo(r*.2,r*1.55);g.stroke();
    for(let i=0;i<5;i++){g.fillStyle=i%2?b:a;g.beginPath();g.ellipse(0,0,r*(1-i*.21),r*1.08,0,0,TAU);g.fill()}g.fillStyle=a;g.beginPath();g.moveTo(-r*.62,r*.72);g.lineTo(-r*.28,r*1.15);g.lineTo(r*.28,r*1.15);g.lineTo(r*.62,r*.72);g.fill();g.fillStyle='#9a6336';g.beginPath();g.roundRect(-r*.26,r*1.5,r*.52,r*.4,3);g.fill();g.restore()}
  if(k=em(5300,7600)){g.globalAlpha=k*.9;for(const[x,m]of[[.16,5900],[.8,6500],[.4,7100]]){const X=W*x+Math.sin(G.t*.5+m)*16,Y=y0(m,.3),q=g.createRadialGradient(X,Y,3,X,Y,38);q.addColorStop(0,'#ffc46688');q.addColorStop(1,'#ffc46600');g.fillStyle=q;g.fillRect(X-38,Y-38,76,76);g.fillStyle='#ffb24d';g.beginPath();g.moveTo(X-9,Y+12);g.lineTo(X+9,Y+12);g.lineTo(X+13,Y-9);g.quadraticCurveTo(X,Y-20,X-13,Y-9);g.fill();disc(g,X,Y+7,4,'#fff3c4')}g.globalAlpha=1} // lanternas
  if(k=em(9600,12200)){const x=W*.5+Math.sin(G.t*.11)*W*.34,y=y0(10900,.16)+Math.sin(G.t*.6)*8; // astronauta
    g.save();g.globalAlpha=k*.85;g.translate(x,y);g.rotate(Math.sin(G.t*.35)*.5);g.scale(1.1,1.1);g.lineCap='round';g.strokeStyle='#dfe6f5';g.lineWidth=11;for(const[a,b,c,d]of[[-9,0,-25,-9],[9,0,25,7],[-6,18,-11,34],[6,18,14,33]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
    g.fillStyle='#aab6cf';g.beginPath();g.roundRect(-16,-9,32,26,6);g.fill();g.fillStyle='#f4f7ff';g.beginPath();g.roundRect(-12,-8,24,30,8);g.fill();g.fillStyle='#ff5a5f';g.fillRect(-6,3,5,4);g.fillStyle='#4fb8ff';g.fillRect(1,3,5,4);disc(g,0,-19,14,'#f4f7ff');g.fillStyle='#20305c';g.beginPath();g.ellipse(1,-19,10,8.5,0,0,TAU);g.fill();g.fillStyle='#8fd0ff';g.beginPath();g.ellipse(-3,-22,3.5,2,-.4,0,TAU);g.fill();g.restore()}
  if(k=em(12300,15000)){const x=mod(-G.t*9,W+260)-130,y=y0(13650,.16); // estação espacial
    g.save();g.globalAlpha=k*.8;g.translate(x,y);g.rotate(-.15);for(const s of[-1,1]){g.fillStyle='#2f63c9';g.fillRect(s>0?30:-82,-15,52,30);g.strokeStyle='#9cc4ff';g.lineWidth=1.5;for(let i=0;i<=4;i++){const X=(s>0?30:-82)+i*13;g.beginPath();g.moveTo(X,-15);g.lineTo(X,15);g.stroke()}g.beginPath();g.moveTo(s>0?30:-82,0);g.lineTo(s>0?82:-30,0);g.stroke()}
    g.fillStyle='#8d98b5';g.fillRect(-30,-3,60,6);g.fillStyle='#e7ecf8';g.beginPath();g.roundRect(-13,-25,26,50,9);g.fill();disc(g,0,-11,5,'#ffd257');disc(g,0,7,5,'#ffd257');disc(g,0,-30,3,Math.sin(G.t*4)>0?'#ff5a5f':'#7a2a30');g.restore()}
}
function espaco(h,e){
  g.globalAlpha=e;
  if(h<15500){const y=H+360+clamp((h-9000)/9,0,500)-90,q=g.createRadialGradient(W/2,y,410,W/2,y,520);q.addColorStop(0,'#5ab8ff88');q.addColorStop(1,'#5ab8ff00');g.fillStyle=q;g.fillRect(0,0,W,H);disc(g,W/2,y,430,grad(y-430,y-200,'#5cc2ff','#1450b0'));g.save();g.beginPath();g.arc(W/2,y,430,0,TAU);g.clip();g.fillStyle='#3fae6a';for(const[x,w,v]of[[-.3,90,20],[.22,120,34],[-.02,60,70]]){g.beginPath();g.ellipse(W/2+x*600,y-430+v+20,w,22,.1,0,TAU);g.fill()}g.restore()}
  const pl=[[.2,.16,26,'#ff9d5c',1],[.82,.55,40,'#8f7bff',0],[.14,.8,18,'#6fe0c0',0],[.78,1.06,30,'#ff7aa8',1]];
  pl.forEach(([x,y,r,c,an],i)=>{const X=W/2+(x-.5)*Math.min(W,620),Y=mod(y*H*1.3-(G.cam+9000)*(.05+i*.012),H*1.5)-90;const q=g.createRadialGradient(X-r*.4,Y-r*.4,2,X,Y,r);q.addColorStop(0,cla(c,.45));q.addColorStop(.6,c);q.addColorStop(1,esc(c,.6));g.globalAlpha=e*.75;if(an){g.strokeStyle=cla(c,.4);g.lineWidth=4;g.beginPath();g.ellipse(X,Y,r*1.7,r*.42,-.3,Math.PI*.95,Math.PI*2.05);g.stroke()}disc(g,X,Y,r,q);if(an){g.beginPath();g.ellipse(X,Y,r*1.7,r*.42,-.3,0,Math.PI);g.stroke()}});
  for(const[ini,cs]of[[23000,['#1fffb0','#25a7ff','#b6ff5f']],[100000,['#ffb020','#ff3f6e','#fff0a0']]])if(h>ini){const f=clamp((h-ini)/1500,0,1)*(ini<1e5?clamp((27300-h)/800,0,1):1);if(f>0)cs.forEach((c,i)=>{const X=W*[.15,.85,.5][i]+Math.sin(G.t*.12+i*2)*40,Y=H*[.25,.6,.9][i],r=[300,330,260][i],q=g.createRadialGradient(X,Y,10,X,Y,r);q.addColorStop(0,c+'70');q.addColorStop(1,c+'00');g.globalAlpha=e*f;g.fillStyle=q;g.fillRect(0,0,W,H)})}
  if(h>12000&&h<15800){g.globalAlpha=e*clamp(Math.min((h-12000)/1500,(15800-h)/800),0,.5);for(const[x,y,r,c]of[[.2,.3,260,'#ff5fd066'],[.8,.7,300,'#5f8bff55'],[.6,.15,200,'#5fffe044']]){const X=x*W,Y=y*H+Math.sin(G.t*.1+x*9)*30,q=g.createRadialGradient(X,Y,10,X,Y,r);q.addColorStop(0,c);q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,0,W,H)}}
  g.globalAlpha=1;
}
function agua(sup){
  const y=Math.max(0,sup),f=clamp(-(G.cam+H)/2000,0,1);
  g.fillStyle=grad(y,H,mixc('#1fb0ec','#74e0ff',f),mixc('#1280d0','#35b6ef',f),mixc('#0a58b4','#1c95dd',f));
  g.beginPath();g.moveTo(0,H);g.lineTo(0,y);if(sup>0)for(let x=0;x<=W+12;x+=12)g.lineTo(x,y+Math.sin(x*.04+G.t*2)*5+Math.sin(x*.017-G.t*1.3)*4);else g.lineTo(W+2,0);g.lineTo(W+2,H);g.fill();
  if(sup>0){g.strokeStyle='#ffffffcc';g.lineWidth=3;g.beginPath();for(let x=0;x<=W+12;x+=12)g.lineTo(x,y+Math.sin(x*.04+G.t*2)*5+Math.sin(x*.017-G.t*1.3)*4);g.stroke()}
  g.save();for(let i=0;i<6;i++){const x=W*(i*.2-.04)+Math.sin(G.t*.3+i*2)*26,q=g.createLinearGradient(0,y,0,H);q.addColorStop(0,'#ffffff38');q.addColorStop(1,'#ffffff00');g.fillStyle=q;const w=22+(i%3)*16;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w+80-i*30,H);g.lineTo(x-20-i*30,H);g.fill()}g.restore();
  for(const c of cardume){const Y=mod(c.y*H*1.6-G.cam*.35,H*1.6)-60;if(Y<y+30)continue;for(let i=0;i<c.n;i++){const X=mod(c.f+G.t*c.v+i*34*Math.sign(-c.v),W+240)-120,yy=Y+Math.sin(G.t*2+i)*5+(i%2)*16;g.save();g.globalAlpha=.6;g.translate(X,yy);g.scale(c.v<0?-.75:.75,.75);g.drawImage(peixeS(c.c),-20,-13,40,26);g.restore()}}
  g.strokeStyle='#ffffffaa';g.lineWidth=1.2;for(const q of bolhas){const Y=mod((q.y-G.t*q.v)*H-G.cam*.5,H);if(Y<y+8)continue;const X=q.x*W+Math.sin(G.t+q.y*9)*5;disc(g,X,Y,q.r,'#ffffff18','#ffffffaa',1.1);disc(g,X-q.r*.35,Y-q.r*.35,q.r*.22,'#fff')}
}
function chao(s){
  const L=Math.max(W,460);
  for(const[al,c,q,d]of[[.35,'#0a4f9e',1,0],[.6,'#0b4389',.62,40]]){g.globalAlpha=al;g.fillStyle=c;for(const[x,w,h]of[[-.44,150,200],[.42,165,250],[-.14,110,96],[.17,120,118]]){const X=W/2+(x+(d?.1:0))*L,w2=w*.62*(d?.8:1),h2=h*q;g.beginPath();g.moveTo(X-w2,s+24);g.bezierCurveTo(X-w2*.9,s-h2*.6,X-w2*.5,s-h2*.75,X-w2*.3,s-h2);g.bezierCurveTo(X,s-h2*1.12,X+w2*.3,s-h2*.9,X+w2*.5,s-h2*.6);g.bezierCurveTo(X+w2*.9,s-h2*.4,X+w2,s-20,X+w2*1.1,s+24);g.fill()}}g.globalAlpha=1;
  for(const d of deco)if(Math.abs(d.x)>78&&Math.abs(d.x)<W/2+60)d.k==3?[0,11,-12].forEach((q,i)=>alga(W/2+d.x+q,s+8,d.h*(1-i*.2),['#1f9d6a','#178057','#2fbf7f'][i],d.f+i)):coral(W/2+d.x,s+9,d.h,d.k,d.c);
  g.fillStyle=grad(s,s+220,'#ffe9b0','#f2c878','#d99f55');g.beginPath();g.moveTo(0,H+9);g.lineTo(0,s+4);for(let x=0;x<=W+20;x+=20)g.lineTo(x,s+2+Math.sin(x*.03)*3);g.lineTo(W+20,H+9);g.fill();
  g.strokeStyle='#c98f4466';g.lineWidth=2;for(let i=0;i<12;i++){const x=(i*137)%W,y=s+22+(i*31)%170;g.beginPath();g.arc(x,y,24,3.7,5.7);g.stroke()}
  for(const[x,y,r]of[[-160,26,1],[172,34,-.6]]){g.save();g.translate(W/2+x,s+y);g.rotate(r);g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU,q=i%2?5:13;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#ff8a4c';g.strokeStyle='#c9521e';g.lineWidth=1.5;g.lineJoin='round';g.fill();g.stroke();g.restore()}
}
/* ---- plataformas ---- */
const rochaS=(w,v)=>sprite('ro'+w+v,w+10,44,g=>{const q=g.createLinearGradient(0,8,0,34);q.addColorStop(0,'#d77a4e');q.addColorStop(1,'#8d3f2c');g.beginPath();g.moveTo(6,12);g.quadraticCurveTo(8,28,22,28);g.quadraticCurveTo(w*.4,38,w*.55,29);g.quadraticCurveTo(w-4,31,w+4,12);g.fillStyle=q;g.fill();g.strokeStyle='#6d2c1f';g.lineWidth=1;g.stroke();
  for(let i=0;i<4;i++)disc(g,16+i*(w-20)/3.3,20+(i%2)*4,2.2,'#6d2c1f55');
  g.beginPath();g.roundRect(3,8,w+4,10,6);const a=g.createLinearGradient(0,8,0,18);a.addColorStop(0,'#fff0c2');a.addColorStop(1,'#f0c878');g.fillStyle=a;g.fill();
  if(v==1)g.drawImage(coralS(1,'#a65bd8'),4,-2,15,15);if(v==2){g.strokeStyle='#2fbf7f';g.lineWidth=2.6;for(const d of[0,5,10]){g.beginPath();g.moveTo(w-12+d,11);g.quadraticCurveTo(w-16+d,4,w-10+d,0);g.stroke()}}if(v==3)g.drawImage(coralS(0,'#ff5f8f'),w-14,-6,18,18)});
const pedraS=(w,v)=>sprite('pe'+w+v,w+10,40,g=>{const c=v%2?'#8d86c9':'#a49ab8',q=g.createLinearGradient(0,6,0,34);q.addColorStop(0,cla(c,.4));q.addColorStop(1,esc(c,.55));g.beginPath();g.moveTo(4,12);g.quadraticCurveTo(w*.3,5,w*.5,8);g.quadraticCurveTo(w*.8,5,w+6,12);g.quadraticCurveTo(w,28,w*.7,30);g.quadraticCurveTo(w*.4,38,w*.25,28);g.quadraticCurveTo(6,26,4,12);g.fillStyle=q;g.fill();g.strokeStyle=esc(c,.6);g.lineWidth=1.2;g.stroke();for(const[x,y,r]of[[.25,18,5],[.6,20,6.5],[.82,15,3.5]])oval(g,w*x+5,y,r,r*.6,esc(c,.4)+'aa');g.strokeStyle='#ffffff88';g.lineWidth=2;g.beginPath();g.moveTo(12,12);g.quadraticCurveTo(w*.4,7,w*.7,10);g.stroke()});
const tartaS=()=>sprite('tart',104,52,g=>{for(const[x,y,r]of[[24,34,.5],[74,34,-.5]])oval(g,x,y,13,5.5,'#4fb06a','#23633a',r,1);oval(g,94,22,9,8,'#5cc47a','#23633a',0,1);disc(g,97,19,2.4,'#fff');disc(g,97.8,19,1.3,'#111');g.beginPath();g.arc(95,23,4,.3,1.8);g.strokeStyle='#23633a';g.stroke();g.beginPath();g.ellipse(50,30,39,23,0,Math.PI,TAU);g.closePath();const q=g.createLinearGradient(0,8,0,30);q.addColorStop(0,'#c99a4e');q.addColorStop(1,'#7c4f22');g.fillStyle=q;g.fill();g.strokeStyle='#54330f';g.lineWidth=1.4;g.stroke();g.beginPath();for(const x of[30,50,70]){g.moveTo(x,10+Math.abs(x-50)*.13);g.lineTo(x+(x-50)*.1,29)}g.moveTo(17,20);g.lineTo(83,20);g.globalAlpha=.5;g.stroke();g.globalAlpha=1;g.fillStyle='#e9d39a';g.fillRect(12,28,76,5)});
const aviaoS=()=>sprite('avi',108,56,g=>{const q=g.createLinearGradient(0,12,0,40);q.addColorStop(0,'#ff7b6b');q.addColorStop(1,'#c22b32');g.beginPath();g.roundRect(12,18,82,20,10);g.fillStyle=q;g.fill();g.strokeStyle='#7d141c';g.lineWidth=1.3;g.stroke();poli(g,[[14,22],[4,6],[18,8],[27,20]],'#ffd257','#a8700a',1.2);g.beginPath();g.roundRect(30,26,46,7,3);g.fillStyle='#ffd257';g.fill();g.stroke();for(const x of[40,53,66])disc(g,x,22.5,3,'#cfeeff','#7d141c',.8);oval(g,98,28,2.5,13,'#ffffff88')});
const discoS=()=>sprite('disc',104,50,g=>{g.beginPath();g.ellipse(52,24,22,18,0,Math.PI,TAU);g.fillStyle='#a8f2ffbb';g.fill();g.strokeStyle='#4aa0b8';g.stroke();const q=g.createLinearGradient(0,16,0,38);q.addColorStop(0,'#e7e9f5');q.addColorStop(1,'#7d84ab');oval(g,52,26,48,11,q,'#4b5180');for(let i=-3;i<4;i++)disc(g,52+i*13,28-Math.abs(i),2.6,['#ffd84a','#ff6f91','#6ff0c0'][(i+3)%3])});
const molaS=()=>sprite('mola',44,30,g=>{for(let i=-4;i<5;i++){g.strokeStyle=i%2?'#ff4f9a':'#ffb6d8';g.lineWidth=5;g.beginPath();g.moveTo(22+i*3,28);g.quadraticCurveTo(22+i*3.5,16,22+i*4.5,8+Math.abs(i));g.stroke();disc(g,22+i*4.5,7+Math.abs(i),2.8,'#fff0f8')}});
/* contorno claro com borda escura em volta das plataformas, guardado junto com o desenho */
const _bd=new WeakMap();
function borda(c,x,y,w,h){
  const e=c.width/w,P=5;let o=_bd.get(c);
  if(!o){const tinta=cor=>{const t=document.createElement('canvas');t.width=c.width;t.height=c.height;const k=t.getContext('2d');k.drawImage(c,0,0);k.globalCompositeOperation='source-in';k.fillStyle=cor;k.fillRect(0,0,t.width,t.height);return t};
    o=document.createElement('canvas');o.width=Math.ceil(c.width+2*P*e);o.height=Math.ceil(c.height+2*P*e);const k=o.getContext('2d'),anel=(t,r)=>{for(let i=0;i<16;i++)k.drawImage(t,P*e+Math.cos(i/16*TAU)*r*e,P*e+Math.sin(i/16*TAU)*r*e)};
    anel(tinta('#07143c'),3.4);anel(tinta('#ffffff'),1.9);k.drawImage(c,P*e,P*e);_bd.set(c,o)}
  g.drawImage(o,x-P,y-P,w+2*P,h+2*P);
}
const movS=k=>sprite('mv'+k,130,60,q=>{const o=g;g=q;g.translate(65,15);try{MOVEL[k]()}finally{g=o}});
function plata(p){
  if(p.fora||p.tipo=='chao')return;
  const x=W/2+p.x+(p.cai?Math.sin(G.t*60)*2:0),y=p.y-G.cam+p.sq*6,w=p.w;if(y<-50||y>H+40)return;if(p.cai)g.globalAlpha=clamp(1.3-p.cai*1.6,0,1);else if(p.y<-15000&&G.modo!='menu'){if(apagada(p))g.globalAlpha=.2;else if(p.v==0&&p.tipo=='fixa'&&!p.mola&&mod(G.t+p.f,3.4)>2&&mundoEm(-p.y).pl=='neon')g.globalAlpha=Math.sin(G.t*30)>0?1:.45;else if(mundoEm(-p.y).pl=='tumba')g.globalAlpha=clamp(1.5-Math.abs(p.y-G.y)/230,.12,1)}
  const ar=p.y<MAR||G.mapa,es=p.y<ESP,pe=peleP(p.y),wr=Math.round(w/8)*8;
  if(p.tipo=='bolha'){const q=g.createLinearGradient(0,y-3,0,y+24);q.addColorStop(0,'#ffffffb0');q.addColorStop(.5,'#ffffff22');q.addColorStop(1,es?'#c9a0ff88':'#a0f0ff88');oval(g,x,y+11,w/2,13,q,'#ffffffee',0,1.6);oval(g,x-w*.2,y+5,w*.14,3,'#fff',0,-.25);oval(g,x+w*.3,y+16,w*.06,2,'#ffffffaa')}
  else if(p.tipo=='move'){const s=w/78,d=Math.cos(G.t*(p.vv||1.1)+p.f)<0?-1:1;g.save();g.translate(x,y);g.scale(s*d,s);
    if(es&&MOVEL[pe])borda(movS(pe),-65,-15,130,60);
    else if(es){g.globalAlpha=.25;poli(g,[[-16,24],[16,24],[30,60],[-30,60]],'#a8f2ff');g.globalAlpha=1;borda(discoS(),-52,-14,104,50)}
    else if(pe=='vitoria'&&p.y>MAR)borda(tartaS(),-50,-8+Math.sin(G.t*5),104,52);
    else if(pe){asas(78);borda(pelS(pe,80),-45,-8,90,44)}
    else if(ar)borda(aviaoS(),-54,-18,108,56);
    else{borda(tartaS(),-50,-8+Math.sin(G.t*5)*1,104,52)}g.restore()}
  else if(pe)borda(pelS(pe,wr),x-w/2-5,y-8,w+10,44);
  else if(es)borda(pedraS(Math.round(w/8)*8,p.v),x-w/2-5,y-8,w+10,40);
  else if(ar){const n=G.noite>.5;const nv=(X,Y,s,c,d)=>borda(nuvemS(c,d),X-65*s,Y-40*s,130*s,64*s);if(p.fragil)nv(x,y+13,w/96,'#9aa3bd','#5d6583');else nv(x,y+13,w/96,n?'#d9d4ff':'#ffffff',n?'#7d76c4':p.y<SOL?'#ffb59c':'#b9def7')}
  else borda(rochaS(Math.round(w/8)*8,p.v),x-w/2-5,y-8,w+10,44);
  if(p.fragil){g.strokeStyle=pe?PL[pe].e?'#fffc':'#2a0f08':ar&&!es?'#fff6':'#2a0f08';g.lineWidth=2;g.lineJoin='round';for(const[a,b]of[[-.24,1],[.06,-1],[.27,1]]){g.beginPath();g.moveTo(x+a*w,y-1);g.lineTo(x+a*w+5*b,y+6);g.lineTo(x+a*w-3*b,y+12);g.lineTo(x+a*w+3*b,y+19);g.stroke()}g.globalAlpha=1}
  if(p.mola)g.drawImage(molaS(),x-22,y-22+p.sq*10,44,30*(1-p.sq*.4));g.globalAlpha=1;
}
/* ---- inimigos ---- */
/* 0 = calma, até 1 = aviso, acima de 1 = raio ligado */
function raio(e){const q=mod(G.t+e.f,3.2);return q<1.9?0:q<2.6?(q-1.9)/.7:2}
/* chuva fraca na superfície e vaga-lumes à noite */
function tempo(){
  if(G.fogo>0){const x=W/2+G.fogoX,k=1-G.fogo/.95;g.globalAlpha=.25+.35*Math.abs(Math.sin(G.t*14));g.fillStyle=grad(H-190,H,'#ff8a2a00','#ffb02a');g.fillRect(x-20,H-190,40,190);g.globalAlpha=1;poli(g,[[x-13,H-34],[x+13,H-34],[x,H-58-k*8]],'#ffe27a','#a83208',2)}
  if(G.vento&&Math.abs(G.vento)>12){g.strokeStyle='#ffffffbb';g.lineWidth=2;g.lineCap='round';g.beginPath();for(let i=0;i<9;i++){const x=mod(i*97+G.ventoX*(4+i%3),W+160)-80,y=mod(i*83-G.cam*.4,H);g.moveTo(x,y);g.lineTo(x-G.vento*.7,y)}g.stroke()}
  const h=-(G.cam+H/2),ch=clamp((h-2300)/300,0,1)*clamp((3700-h)/300,0,1)*clamp(Math.sin(G.t*.22+1)*3,0,1);
  if(ch>0){g.globalAlpha=ch*.55;g.strokeStyle='#e6f4ff';g.lineWidth=1.6;g.beginPath();for(let i=0;i<46;i++){const x=mod(i*97.3-G.t*60,W+40)-20,y=mod(i*61.7+G.t*(620+i%5*50)-G.cam*.5,H+40)-20;g.moveTo(x,y);g.lineTo(x-3,y+15)}g.stroke();g.globalAlpha=1}
  const v=clamp((h-5000)/500,0,1)*clamp((8600-h)/500,0,1);
  if(v>0)for(let i=0;i<14;i++){const x=mod(i*83+Math.sin(G.t*.5+i)*40,W),y=mod(i*117+Math.sin(G.t*.4+i*2)*30-G.cam*.45,H+40)-20,b=(Math.sin(G.t*2.3+i*1.7)+1)/2;g.globalAlpha=v*b*.35;disc(g,x,y,7,'#e8ff8a');g.globalAlpha=v*b;disc(g,x,y,2.2,'#fbffd0')}
  g.globalAlpha=1;
}
function inimigo(e){
  if(e.fora)return;const x=W/2+(e.px??e.x),y=(e.py??e.y)-G.cam;if(y<-50||y>H+50)return;
  g.save();g.translate(x,y);const f=Math.sin(G.t*9+e.f);
  const bravo=(dx,dy,r)=>{for(const s of[-1,1]){disc(g,s*dx,dy,r,'#fff','#00000055',.6);disc(g,s*dx*.85,dy+1,r*.48,'#111');g.strokeStyle='#3a1a08';g.lineWidth=2.2;g.beginPath();g.moveTo(s*(dx+r),dy-r*1.4);g.lineTo(s*dx*.4,dy-r*.600);g.stroke()}};
  const sk=e.sk??(e.v!==undefined?peleE(e.k,e.y):null);if(sk){BICHO[sk](f,bravo);g.restore();return}
  if(e.k==0){const i=1+Math.sin(G.t*3+e.f)*.07;g.scale(i,i);for(let i=0;i<14;i++){const a=i/14*TAU;poli(g,[[Math.cos(a-.15)*17,Math.sin(a-.15)*17],[Math.cos(a)*27,Math.sin(a)*27],[Math.cos(a+.15)*17,Math.sin(a+.15)*17]],'#d98f00')}
    poli(g,[[-17,-4],[-29,-10+f*3],[-27,5+f*3]],'#ffb300','#a86a00');poli(g,[[17,-4],[29,-10-f*3],[27,5-f*3]],'#ffb300','#a86a00');
    const q=g.createRadialGradient(-6,-8,2,0,0,20);q.addColorStop(0,'#fff0a0');q.addColorStop(.5,'#ffcf2e');q.addColorStop(1,'#d98f00');disc(g,0,0,19,q,'#a86a00',1.2);oval(g,0,10,12,7,'#fff8dc');bravo(7,-4,5);oval(g,0,8,4,3,'#a3240c','#5a1206')}
  else if(e.k==4){ // água-viva
    const p=1+Math.sin(G.t*4+e.f)*.1;g.lineCap='round';for(let i=-2;i<3;i++){g.strokeStyle=i%2?'#ff9fe0':'#d66bff';g.lineWidth=3;g.beginPath();g.moveTo(i*7,6);g.quadraticCurveTo(i*7+Math.sin(G.t*5+i+e.f)*7,17,i*6,30+Math.sin(G.t*4+i)*3);g.stroke()}
    g.scale(p,2-p);const q=g.createRadialGradient(-6,-10,2,0,-2,26);q.addColorStop(0,'#ffe3fb');q.addColorStop(.5,'#f08bea');q.addColorStop(1,'#9a3fc4');g.beginPath();g.moveTo(-22,7);g.bezierCurveTo(-24,-28,24,-28,22,7);g.quadraticCurveTo(16,12,11,7);g.quadraticCurveTo(5,12,0,7);g.quadraticCurveTo(-5,12,-11,7);g.quadraticCurveTo(-16,12,-22,7);g.fillStyle=q;g.fill();g.strokeStyle='#6a1f92';g.lineWidth=1.4;g.stroke();bravo(7,-5,4.6)}
  else if(e.k==6){ // nuvem de tempestade: avisa piscando e solta o raio
    const c=raio(e);if(c>1){g.save();g.shadowColor='#fff27a';g.shadowBlur=12;g.strokeStyle='#fff9c4';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(0,12);for(let i=1;i<7;i++)g.lineTo(i==6?0:Math.sin(i*9+Math.floor(G.t*24))*11,12+i*25);g.stroke();g.restore()}
    const av=c>0&&c<=1&&Math.sin(G.t*40)>0;for(const[x,y,r]of[[-20,2,13],[20,2,13],[-9,-8,16],[10,-9,15],[0,4,17]])disc(g,x,y,r+1.5,'#232a45');for(const[x,y,r]of[[-20,2,13],[20,2,13],[-9,-8,16],[10,-9,15],[0,4,17]])disc(g,x,y,r,av?'#ffe96b':'#5b6690');bravo(8,-2,5)}
  else if(e.k==5){ // cometa
    const cc=e.y<-15000&&CAUDA[mundoEm(-e.y).pl]||['#fff8cf','#ffb53c','#d9480f'],a=Math.atan2(e.v,e.d*e.v*.55),q=g.createLinearGradient(0,0,-Math.cos(a)*80,-Math.sin(a)*80);q.addColorStop(0,cc[0]);q.addColorStop(.4,cc[1]+'aa');q.addColorStop(1,cc[2]+'00');const nx=-Math.sin(a)*15,ny=Math.cos(a)*15;poli(g,[[nx,ny],[-nx,-ny],[-Math.cos(a)*84,-Math.sin(a)*84]],q);
    const r=g.createRadialGradient(-5,-5,2,0,0,18);r.addColorStop(0,cc[0]);r.addColorStop(.6,cc[1]);r.addColorStop(1,cc[2]);disc(g,0,0,17,r,esc(cc[2],.4),1.3);bravo(6.5,-3,4.6)}
  else if(e.k==1){if(e.d<0)g.scale(-1,1);const a=f*15;g.strokeStyle='#8793b5';g.lineCap='round';for(const[w,c]of[[10,'#8793b5'],[7.5,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-30,-a-2);g.quadraticCurveTo(-14,-11,0,0);g.quadraticCurveTo(14,-11,30,-a-2);g.stroke()}
    oval(g,0,3,14,11,'#fff','#8793b5');poli(g,[[9,2],[23,6],[9,9]],'#ff9d1c','#b35f00');bravo(5,-1,4)}
  else if(e.k==2){const a=f*9;for(const s of[-1,1]){g.beginPath();g.moveTo(s*8,-3);g.quadraticCurveTo(s*20,-20-a,s*36,-9-a);g.quadraticCurveTo(s*30,-3,s*29,6-a*.5);g.quadraticCurveTo(s*22,0,s*19,9);g.quadraticCurveTo(s*13,3,s*8,8);g.fillStyle='#5b3b96';g.fill();g.strokeStyle='#2c1657';g.lineWidth=1.2;g.stroke();poli(g,[[s*4,-10],[s*10,-23],[s*13,-8]],'#7350b5','#2c1657')}
    const q=g.createRadialGradient(-4,-6,1,0,0,15);q.addColorStop(0,'#a583e6');q.addColorStop(1,'#4b2d85');disc(g,0,0,14,q,'#2c1657');bravo(6,-2,4.8);for(const s of[-1,1])poli(g,[[s*2,6],[s*3.5,11],[s*5,6]],'#fff')}
  else{g.rotate(G.t*.8+e.f);const q=g.createRadialGradient(-7,-7,2,0,0,24);q.addColorStop(0,'#ffb27a');q.addColorStop(.5,'#c0512f');q.addColorStop(1,'#561a1a');g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU,r=[21,24,20,23,19,24,21,20,24,20][i];g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle=q;g.fill();g.strokeStyle='#3a0f12';g.lineWidth=1.5;g.lineJoin='round';g.stroke();for(const[x,y,r]of[[-9,9,4],[10,-9,5],[9,11,3]])disc(g,x,y,r,'#3a0f1277');g.rotate(-(G.t*.8+e.f));bravo(7,-3,5);g.beginPath();g.arc(0,11,5,Math.PI+.3,-.3);g.strokeStyle='#2a0a0c';g.lineWidth=2.2;g.stroke()}
  g.restore();
}
function chefe(b){
  const x=W/2+b.x,y=b.y-G.cam;if(y<-110||y>H+110)return;
  g.save();g.translate(x,y);if(b.dor>0){g.rotate(Math.sin(G.t*50)*.12);g.scale(1.1,.85)}g.scale(2.3,2.3);
  const px=G.cam;inimigo({x:-W/2,y:px,k:b.k,f:0,d:b.d,sk:peleE(b.k,b.y)});
  poli(g,[[-13,-17],[-15,-33],[-7,-25],[0,-36],[7,-25],[15,-33],[13,-17]],'#ffd257','#a86a00',1.2);disc(g,0,-22,2.4,'#ff4f6d');g.restore();
  for(let i=0;i<3;i++)disc(g,x-20+i*20,y-94,7,i<b.hp?'#ff4f6d':'#07265c88','#fff',2);
}
/* formas dos rastros */
function forma(f,x,y,r,c){
  if(f=='estrela'){const p=[];for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2,q=i%2?r*.5:r*1.25;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poli(g,p,c)}
  else{g.fillStyle=c;g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.9,y-r*.3,x-r*.8,y-r*1.5,x,y-r*.5);g.bezierCurveTo(x+r*.8,y-r*1.5,x+r*1.9,y-r*.3,x,y+r);g.fill()}
}
/* colunas que empurram para cima: bolhas no mar, vento no céu, raio no espaço */
function coluna(c){
  const x=W/2+c.x,y=c.y-G.cam,b=y+c.h;if(b<0||y>H)return;
  const cor=c.y>MAR?'#d8fbff':c.y>ESP?'#ffffff':'#9dffcf',q=g.createLinearGradient(x-c.w/2,0,x+c.w/2,0);q.addColorStop(0,cor+'00');q.addColorStop(.5,cor+'44');q.addColorStop(1,cor+'00');g.fillStyle=q;g.fillRect(x-c.w/2,y,c.w,c.h);
  g.strokeStyle=cor;g.lineWidth=2.5;g.lineCap='round';
  for(let i=0;i<12;i++){const k=mod(i*.37-G.t*(.5+i%3*.12),1),Y=y+k*c.h,X=x+Math.sin(i*2.4)*c.w*.36;g.globalAlpha=Math.sin(k*Math.PI)*.85;if(c.y>MAR)disc(g,X+Math.sin(G.t*4+i)*3,Y,3+i%3*1.5,'#ffffff33',cor,1.3);else{g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y+20+i%3*8);g.stroke()}}
  g.globalAlpha=1;
}
/* ---- pérolas e itens ---- */
const perolaS=ou=>sprite('per'+ou,24,24,g=>{const q=g.createRadialGradient(9,8,1,12,12,10);q.addColorStop(0,'#fff');q.addColorStop(.5,ou?'#ffe27a':'#ffeaf6');q.addColorStop(1,ou?'#d98f00':'#d48fc0');disc(g,12,12,ou?10:8,q,ou?'#a86a00':'#b56fa0',.9);disc(g,9,8.5,2.2,'#fff')});
function item(i){
  if(i.fora)return;const x=W/2+i.x,y=i.y-G.cam+Math.sin(G.t*2.6+i.f)*5;if(y<-40||y>H+40)return;
  if(i.k=='portal'){g.save();g.translate(x,y);g.rotate(G.t*2.2);const q=g.createRadialGradient(0,0,4,0,0,36);q.addColorStop(0,'#05010f');q.addColorStop(.4,'#3a1470');q.addColorStop(.75,'#b56bff');q.addColorStop(1,'#b56bff00');disc(g,0,0,36,q);g.lineCap='round';for(let j=0;j<4;j++){g.rotate(TAU/4);g.strokeStyle=j%2?'#ffd1ff':'#8fe9ff';g.lineWidth=2.5;g.beginPath();for(let k=0;k<12;k++){const a=k*.22,r=8+k*1.9;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}g.restore();return}
  const q=g.createRadialGradient(x,y,4,x,y,34);q.addColorStop(0,'#fffbd0aa');q.addColorStop(1,'#fffbd000');g.fillStyle=q;g.fillRect(x-34,y-34,68,68);
  g.save();g.translate(x,y);
  if(i.k=='ev'){g.rotate(Math.sin(G.t*2+i.f)*.15);const k=1.15+Math.sin(G.t*5+i.f)*.06;g.scale(k,k);EVENTO.peca1();g.restore();return}
  if(i.k=='fig'){g.rotate(Math.sin(G.t*2+i.f)*.18);g.scale(1+Math.sin(G.t*5)*.05,1);g.fillStyle='#fff';g.strokeStyle='#07265c';g.lineWidth=2;g.beginPath();g.roundRect(-16,-21,32,42,5);g.fill();g.stroke();const q=g.createLinearGradient(-12,-17,12,17);q.addColorStop(0,'#ff6fb0');q.addColorStop(.5,'#8f7bff');q.addColorStop(1,'#35d0ff');g.fillStyle=q;g.beginPath();g.roundRect(-12,-17,24,34,3);g.fill();forma('estrela',0,0,9,'#ffe27a');g.restore();return}
  if(i.k=='bau'){const q=g.createLinearGradient(0,-16,0,16);q.addColorStop(0,'#c9803a');q.addColorStop(1,'#7a431a');g.fillStyle=q;g.strokeStyle='#3c1e08';g.lineWidth=2;g.beginPath();g.roundRect(-21,-4,42,20,4);g.fill();g.stroke();g.beginPath();g.roundRect(-22,-17,44,15,[11,11,3,3]);g.fill();g.stroke();g.fillStyle='#ffd257';for(const X of[-16,11])g.fillRect(X,-16,5,31);g.beginPath();g.roundRect(-6,-7,12,12,3);g.fill();g.stroke();disc(g,0,-1,2,'#3c1e08');g.restore();return}
  if(i.k=='ouro'){const s=1+Math.sin(G.t*6)*.06;g.scale(s*1.5,s*1.5);g.drawImage(perolaS(1),-12,-12,24,24)}
  else{disc(g,0,0,18,'#ffffff44','#fff',2);
    if(i.k=='escudo'){g.beginPath();g.moveTo(0,-11);g.lineTo(9,-7);g.quadraticCurveTo(9,5,0,11);g.quadraticCurveTo(-9,5,-9,-7);g.closePath();g.fillStyle='#35c0ff';g.fill();g.strokeStyle='#0b4f8c';g.lineWidth=1.8;g.stroke();disc(g,-2,-3,2.5,'#ffffffcc')}
    else if(i.k=='ima'){g.rotate(-.4);g.lineCap='butt';g.lineWidth=6;g.strokeStyle='#f0343f';g.beginPath();g.moveTo(-6.5,9);g.lineTo(-6.5,-1);g.arc(0,-1,6.5,Math.PI,TAU);g.lineTo(6.5,9);g.stroke();g.strokeStyle='#eef2fa';g.beginPath();g.moveTo(-6.5,9);g.lineTo(-6.5,5);g.moveTo(6.5,9);g.lineTo(6.5,5);g.stroke()}
    else{g.lineCap=g.lineJoin='round';for(const[w,c]of[[8,'#a63a00'],[4.5,'#ffd257']]){g.lineWidth=w;g.strokeStyle=c;for(const y of[-7,2]){g.beginPath();g.moveTo(-8,y+6);g.lineTo(0,y-2);g.lineTo(8,y+6);g.stroke()}}}}
  g.restore();
}
/* carona: bolhão no mar, balões no céu, foguete no espaço */
function veiculo(y,t){
  if(y>=MAR){const q=g.createRadialGradient(-16,-18,4,0,0,46);q.addColorStop(0,'#ffffffcc');q.addColorStop(.35,'#ffffff22');q.addColorStop(1,'#a0f0ff77');disc(g,0,0,44,q,'#ffffffee',2.4);oval(g,-20,-22,9,5,'#fff',0,-.7)}
  else if(y>=ESP){g.strokeStyle='#ffffffcc';g.lineWidth=1.5;[[-22,-58,'#ff5f6d'],[0,-70,'#ffd257'],[22,-58,'#4fb8ff'],[-9,-48,'#6fe08a'],[11,-46,'#c77bff']].forEach(([X,Y,c],i)=>{X+=Math.sin(t*3+i)*2;g.beginPath();g.moveTo(X,Y+14);g.lineTo(0,-18);g.stroke();const q=g.createRadialGradient(X-4,Y-5,1,X,Y,15);q.addColorStop(0,cla(c,.7));q.addColorStop(1,c);oval(g,X,Y,12.5,15,q,esc(c,.3))})}
  else{for(const s of[-1,1]){const f=18+Math.random()*16;poli(g,[[s*26-6,30],[s*26,30+f],[s*26+6,30]],'#ffb23e');poli(g,[[s*26-3,30],[s*26,30+f*.6],[s*26+3,30]],'#fff6c0');g.beginPath();g.moveTo(s*26-9,28);g.lineTo(s*26-9,-8);g.quadraticCurveTo(s*26,-28,s*26+9,-8);g.lineTo(s*26+9,28);g.closePath();const q=g.createLinearGradient(s*26-9,0,s*26+9,0);q.addColorStop(0,'#fff');q.addColorStop(1,'#a8b2cc');g.fillStyle=q;g.fill();g.strokeStyle='#4b5180';g.lineWidth=1.5;g.stroke();g.fillStyle='#ff4f5d';g.fillRect(s*26-9,10,18,6)}}
}
