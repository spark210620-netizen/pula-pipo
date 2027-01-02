/* O show do Dança, Pipo!: banda com um instrumento para cada personagem, palco, luzes e plateia.
   Tudo acompanha as batidas da música (b vai de 1 a 0 a cada batida; q é o caminho até a próxima). */
const Show=(()=>{
const TOCA={pipo:'bateria',leco:'guitarra',joca:'baixo',lili:'teclado',caco:'maracas',zeca:'trompete'},COR={pipo:'azul',caco:'vermelho',leco:'verde-neon',lili:'rosa',joca:'verde',zeca:'amarelo'},LUZ=['#35c96a','#ff4f5d','#ffc62e','#3aa0ff','#ff8a2e'],E='#07143c';
const linha=(x,y,a,b,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};
const cx=(x,y,w,h,r,c,s=E,l=1.6)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}};
/* braço de gomos, como o brinquedo */
const braco=(k,x,y,a,b,cv=6)=>{const mx=(x+a)/2+cv*Math.sign(a-x||1)*.3,my=(y+b)/2+cv;for(let i=0;i<=5;i++){const t=i/5,u=1-t;seg(g,u*u*x+2*u*t*mx+t*t*a,u*u*y+2*u*t*my+t*t*b,i==5?5.6:4.9,0,k.em(.3+i*.12),k.m)}};
const corda=(c,corpo,x,y,cm,t)=>{ // guitarra e baixo
  g.save();g.translate(0,13);g.rotate(-.38);
  cx(10,-2.6,cm,5.2,2,'#7a4a24');for(let i=1;i<6;i++)linha(10+cm*i/6.4,-2.4,10+cm*i/6.4,2.4,'#ffe9b8',.8);cx(9+cm,-4.4,11,8.8,2.5,corpo);
  g.beginPath();g.moveTo(14,-7);g.bezierCurveTo(8,-17,-2,-9,-7,-11);g.bezierCurveTo(-25,-16,-27,13,-9,12);g.bezierCurveTo(-3,11,6,17,13,8);g.bezierCurveTo(9,4,9,-2,14,-7);g.fillStyle=corpo;g.fill();g.strokeStyle=E;g.lineWidth=1.8;g.stroke();
  oval(g,-4,0,8.5,6.5,'#fff','#07143c55');cx(-14,-4,3,8,1,'#39415c',null);cx(-2,-3.6,2.6,7.2,1,'#39415c',null);for(const k of[-1.4,0,1.4])linha(-13,k,14+cm,k,'#dfe6ff',.55);
  g.restore();braco(c,12,-5,x,y,3);braco(c,-12,-4,-5+t*2,14+t*6,7)};
const INS={
  guitarra(c,b,q){corda(c,'#ff4f5d',27+Math.sin(G.t*2)*4,1,30,Math.sin(q*TAU*2))},
  baixo(c,b,q){corda(c,'#3aa0ff',33+Math.sin(G.t*1.4)*5,-2,42,Math.sin(q*TAU))},
  teclado(c,b,q,n){linha(-26,20,20,48,'#39415c',3);linha(26,20,-20,48,'#39415c',3);cx(-43,11,86,13,3,'#2a3152');cx(-39,14,78,8,1.5,'#fff',null);for(let i=1;i<13;i++)linha(-39+i*6,14,-39+i*6,22,'#9aa4c4',.7);for(let i=0;i<12;i++)if(i%7!=2&&i%7!=6)cx(-35+i*6,14,3.6,4.8,.6,E,null);
    for(const s of[-1,1]){const z=s>0?n%2:1-n%2;braco(c,s*12,-4,s*(20+((n*7+(s>0?3:0))%5-2)*4),12-(1-b)*5*z-2,-3)}},
  maracas(c,b,q){for(const s of[-1,1]){g.save();g.translate(s*46,-26+Math.sin(q*TAU*2+(s>0?0:2.4))*6);g.rotate(s*.35+Math.sin(q*TAU*2+(s>0?0:2.4))*.32);linha(0,10,0,-10,'#e0b47a',4);oval(g,0,-20,10,13,s>0?'#ffc62e':'#35c96a',E,0,1.8);linha(-8.6,-22,8.6,-22,'#fff',2.4);linha(-9,-17,9,-17,'#ff4f5d',2.2);oval(g,-3.5,-27,2,3,'#ffffffaa');g.restore()}},
  trompete(c,b,q,n){g.save();g.translate(4,-7);g.rotate(-.3-b*.16);cx(0,-2,35,4.4,2,'#ffc62e');cx(10,2,16,7,3.5,'#ffc62e00','#c98a12',2.4);for(let i=0;i<3;i++)cx(12+i*5,-7+(n%3==i?2.4*b:0),3.2,7,1,'#fff3c4',E,1);g.beginPath();g.moveTo(33,-2.4);g.quadraticCurveTo(43,-4,50,-13);g.lineTo(50,13);g.quadraticCurveTo(43,4,33,2.4);g.closePath();g.fillStyle='#ffd257';g.fill();g.strokeStyle=E;g.lineWidth=1.8;g.stroke();oval(g,50,0,3.4,13,'#c98a12',E,0,1.4);g.restore();braco(c,16,2,16,-6,8);braco(c,-15,2,8,-2,9)},
  bateria(c,b,q,n){const pr=(x,y,s)=>{const a=s*.12+(n%4==(s>0?0:2)?Math.sin(q*18)*b*.3:0);linha(x,y,x-s*5,40,'#9aa4c4',2);g.save();g.translate(x,y);g.rotate(a);oval(g,0,0,16,3.8,'#ffd257','#a8741a',0,1.4);disc(g,0,-1.5,2,'#fff3c4');g.restore()};
    pr(-44,-16,-1);pr(44,-16,1);for(const s of[-1,1]){cx(s*15-11,4,22,13,3,'#3aa0ff');oval(g,s*15,4,11,3.6,'#fff',E,0,1.3)}
    const r=20+b*1.4;disc(g,0,28,r,'#ff4f5d',E,2);disc(g,0,28,r-3.5,'#fff','#07143c44',1);oval(g,0,28,10,5.6,'#7a3ff0',E,0,1.3);disc(g,0,28,3.2,E);disc(g,1.2,26.8,1,'#fff');
    for(const s of[-1,1]){cx(s*34-12,16,24,17,3,'#3aa0ff');oval(g,s*34,16,12,4,'#fff',E,0,1.3)}
    for(const s of[-1,1]){const meu=(n%2?1:-1)==s,h=meu?b:.15+.3*Math.sin(q*Math.PI),x=s*23,y=-6+h*4,al=n%4==(s>0?0:2);braco(c,s*17,-4,x,y,5);linha(x,y,s*(al?40:meu?30:22),al?-15-(1-h)*12:mix(-20,13,h),'#f0c98a',3)}}
};
const mic=(x,y,pe)=>{linha(x+9,pe,x+9,y+14,'#c9d2ee',2.4);oval(g,x+9,pe,10,3,'#39415c',E,0,1);linha(x+9,y+15,x+2,y+3,'#39415c',4.4);disc(g,x,y,5.4,'#aab4d4',E,1.5);linha(x-4,y+1.4,x+4,y-1.4,'#5b6588',1)};
/* um músico: corpo balançando, instrumento na frente e, se for a estrela, o microfone */
const musico=(ch,cor,x,y,z,i,o,centro)=>{const{b,q,n}=o,ins=TOCA[ch],c=tons(CHARS[ch].cores[cor],.5),lado=(n+i)%2?1:-1,rot=lado*b*(centro?.1:.13),py=-b*(centro?7:5);
  oval(g,x,y+44*z,40*z,7*z,'#0006');
  boneco(g,ch,cor,x,y+py*z,z,G.t+i,{p:o.pulo||0,lx:centro?0:-Math.sign(x-W/2)*.3,ly:centro?.4:0,noite:.0,rot,sy:1-b*.05,ac:o.ac||null,tonto:o.tonto,toca:1,frente:1,canta:centro&&!o.tonto&&!J.demo&&J.ini?b*.9:0});
  g.save();g.translate(x,y+py*z*.6);g.scale(z,z);g.rotate(rot*.5);g.lineCap=g.lineJoin='round';INS[ins](c,b,q,n);g.restore();
  if(centro){g.save();g.translate(x,y);g.scale(z,z);g.lineCap='round';ins=='trompete'?mic(62,-20,46):ins=='bateria'?mic(20,-1,46):mic(ch=='caco'?18:24,ch=='caco'?4:-18,46);g.restore()}};
/* plateia: silhuetas dos próprios brinquedos, com contorno da luz do palco */
const gente=(ch,v,luz)=>sprite('pl'+ch+v+luz,120,120,k=>{const t=document.createElement('canvas');t.width=t.height=240;const d=t.getContext('2d');d.scale(2,2);boneco(d,ch,Object.keys(CHARS[ch].cores)[0],60,66,.86,v*1.7,{p:-.8,wave:1,lx:0,ly:0,noite:0});
  const cor=c=>{d.globalCompositeOperation='source-in';d.setTransform(1,0,0,1,0,0);d.fillStyle=c;d.fillRect(0,0,240,240)};cor(mixc(luz,'#120a38',.5));k.drawImage(t,0,-2.4,120,120);cor('#120a38');k.drawImage(t,0,0,120,120)},1.5);
const QUEM=['pipo','zeca','caco','leco','pipo','joca','zeca','lili'];
const compasso=()=>{const bt=J.mu||[],n=J.ib||0,a=bt[n-1]/1e3,z=bt[n]/1e3;return{b:J.demo?.7:J.bum,n,tonto:!!J.perdeu,q:a>=0&&z>a?clamp((J.tm-a)/(z-a),0,1):0}};
let tela,vez=0,ult='';
return{musico,TOCA,
  /* no celular, o show é desenhado um quadro sim, outro não; as notas continuam em todos */
  mostra(...a){if(fino||J.demo)return this.pinta(...a);const c=g.canvas,id=c.width+'x'+c.height+J.L+S.ch+(J.vez||0);tela??=document.createElement('canvas');
    if(id!=ult||vez++%2==0){if(tela.width!=c.width||tela.height!=c.height){tela.width=c.width;tela.height=c.height}ult=id;const o=g,m=g.getTransform();g=tela.getContext('2d');try{g.setTransform(m);this.pinta(...a)}finally{g=o}}
    g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(tela,0,0);g.restore()},
  /* yT: beira do palco; yH: linha do toque; m0 e m1: meia largura da pista nessas alturas */
  pinta(bt,yT,yH,m0,m1,extra){J.mu=bt;const o=compasso(),{b,q,n}=o,M=W/2,d=J.demo?.62:1,viva=clamp((J.seq||0)/30,0,1),fora=J.perdeu||0,ceu=EVENTO?EVENTO.ceu:['#1f0b52','#b8378f'],t=calm?0:G.t;
    g.fillStyle=grad(0,H,mixc(ceu[0],'#0a0528',.5),mixc(ceu[1],'#160a3c',.62));g.fillRect(0,0,W,H);
    /* telão com barras que pulam com a música */
    const lt=Math.min(W-16,620),x0=M-lt/2,y0=yT-205*d,y1=yT-36*d;cx(x0,y0,lt,y1-y0,10,'#0b0730','#ffffff2a',2);const nb=Math.round(lt/22);g.globalAlpha=.34;
    for(let i=0;i<nb;i++){const h=(y1-y0-14)*clamp(.14+.62*Math.abs(Math.sin(i*1.9+fase(n,i)))*(.3+.7*b)+.08*Math.sin(t*3+i),.06,.94);g.fillStyle=LUZ[i%5];g.fillRect(x0+6+i*(lt-12)/nb,y1-6-h,(lt-12)/nb-4,h)}g.globalAlpha=1;
    /* canhões de luz */
    const nc=W>700?7:5;for(let i=0;i<nc;i++){const x=M+(i-(nc-1)/2)*Math.min(W/nc,130),a=Math.sin(t*.9+i*1.7)*70*d,c=LUZ[(i+(n>>2))%5];g.globalAlpha=(.1+.13*b)*(J.falha?.35:1);poli(g,[[x-4,y0-18],[x+4,y0-18],[x+a+46*d,yT+10],[x+a-46*d,yT+10]],c);g.globalAlpha=1;oval(g,x,y0-20,9*d,6*d,'#1a1440','#ffffff55');disc(g,x,y0-17,3.6*d,c)}
    /* chão do palco */
    const yF=yT-36*d,yB=yT+30*d;g.fillStyle=grad(yF,yT+12*d,'#3a2478','#5b36a8');g.fillRect(0,yF,W,48*d);g.fillStyle='#160b3e';g.fillRect(0,yT+12*d,W,yB-yT-12*d);g.fillStyle='#ffffff40';g.fillRect(0,yT+11*d,W,2);
    for(let x=M%44-22;x<W+20;x+=44)disc(g,x,yT+20*d,3.4*d,(Math.round(x/44)+n)%2?'#ffe27a':'#7a5fd0');
    const ou=Math.min(W/2-38*d,250)*(J.demo?.86:1),me=ou*.57;
    if(W/2>ou+70)for(const s of[-1,1]){const x=M+s*(ou+92);cx(x-34,yT-138,68,140,6,'#15102e','#ffffff33',2);for(const[y,r]of[[-104,15],[-50,24]]){disc(g,x,yT+y,r+b*2,'#2b2450','#ffffff44',2);disc(g,x,yT+y,r*.4+b*2,'#4d4386')}}
    /* a banda: quem foi escolhido fica no centro, maior */
    const outros=Object.keys(TOCA).filter(c=>c!=S.ch),fundo=outros.includes('pipo')?'pipo':outros[0],li=outros.filter(c=>c!=fundo),P=(c,x,y,z,i)=>musico(c,COR[c],M+x,yT+y*d,z*d,i,o);
    cx(M-46*d,yT-98*d,92*d,64*d,5,'#2a1a5e','#ffffff33',1.5);P(fundo,0,-122,.56,1);P(li[0],-ou,-64,.56,2);P(li[1],ou,-64,.56,3);P(li[2],-me,-48,.62,4);P(li[3],me,-48,.62,5);
    const f=g.createRadialGradient(M,yT-50*d,8,M,yT-50*d,86*d);f.addColorStop(0,'#fff6c8'+(J.falha?'30':'78'));f.addColorStop(1,'#fff6c800');g.fillStyle=f;g.fillRect(M-90*d,yT-140*d,180*d,160*d);
    oval(g,M,yT+2*d,64*d,11*d,'#07143c88');oval(g,M,yT-1*d,60*d+b*5,9*d,'#ffffff55');musico(S.ch,S.cor,M,yT-46*d-(J.passoD||0)*9*d,.86*d,0,{...o,...extra,tonto:extra.tonto||!!fora,ac:J.demo?null:S.ac},1);
    /* notinhas saindo da banda e, com sequência alta, papel picado e faíscas */
    if(!calm&&!fora&&(J.ini||J.demo))for(let i=0;i<5;i++){const u=(G.t*.45+i*.2)%1,x=M+(i%2?1:-1)*(52+i*16+Math.sin(u*7+i)*8)*d,y=yT-(56+u*80)*d;g.globalAlpha=Math.sin(u*Math.PI)*.85;g.fillStyle=LUZ[i];g.strokeStyle=E;oval(g,x,y,5*d,3.8*d,LUZ[i],null,-.4);linha(x+4.4*d,y-1,x+4.4*d,y-15*d,LUZ[i],2*d);linha(x+4.4*d,y-15*d,x+10*d,y-11*d,LUZ[i],2.4*d)}g.globalAlpha=1;
    if(!calm&&viva>.6){for(let i=0;i<34;i++){const u=(G.t*.22+i*.137)%1,x=(i*97.3%1e3)/1e3*W+Math.sin(G.t*2+i)*12;g.save();g.translate(x,u*H*.72);g.rotate(G.t*3+i);g.globalAlpha=1-u;g.fillStyle=LUZ[i%5];g.fillRect(-4,-2.4,8,4.8);g.restore()}
      for(const s of[-1,1])for(let i=0;i<12;i++){const u=(G.t*1.7+i/12)%1,a=(i*2.4%1-.5)*.9;disc(g,M+s*(ou+me)/2+a*60*u,yT-u*120+u*u*50,2.6*(1-u),i%2?'#fff3c4':'#ffc62e')}}
    /* plateia dos dois lados da pista, de costas para quem joga */
    let y=yB+22*d,z=.36*d;for(let r=0;y<H+70*z&&r<14;r++){const dx=66*z,me2=mix(m0,m1,(y-yT)/(yH-yT))+6,no=Math.ceil(W/2/dx)+1;
      for(let i=-no;i<=no;i++){const x=M+(i+(r%2)*.5)*dx,id=Math.abs(i*5+r*3+(i<0?2:0));if(Math.abs(x)<0||Math.abs(x-M)<me2-dx*.2||x<-dx||x>W+dx)continue;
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
