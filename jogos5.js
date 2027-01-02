/* Jogos novos, parte 3: carro, lagoa e velha. Mesmo formato dos outros (ver jogos2.js) */
(()=>{
const{M_,topo,fl,sorteia,CORES,eu,premio,pintaPr,pegaPr,ceuJ,lados,caixa,umBicho,vidas,eixo,peixe}=KIT,{tx,esf,bloco,passa}=KIT2,E0='#07143c';
/* lugares da subida, um a cada 250 m: nome, céu, morros do fundo, capim, terra, gravidade */
const TERRAS=[['Campo','#6cc8f5','#e2f7ff','#8fd0a0','#5cc24a','#a8713d',1],['Deserto','#ffb36b','#ffe9bd','#e0a565','#f2cf7a','#c98a4a',1],['Serra gelada','#8fb8ea','#f0f8ff','#b9d3ee','#ffffff','#7f9cc4',1],['Terra dos doces','#ff9fd0','#fff0c9','#f5b4dc','#ff7fc0','#a8643c',1],['Lua','#0c1036','#3a3f78','#4a4f80','#c9cde2','#7c81a6',.62],['Vulcão','#4a1230','#e0603a','#6a2038','#ff8a2e','#4c2a38',1]];
const MT=30,RW=13,GAS=19,RP=1150;

/* ---------- sentados ao volante, de perfil, olhando para a direita ----------
   origem = assento; (vx,vy) = onde as mãos seguram o volante; o rosto é o mesmo desenho de perfil do Aperto no Recife */
const braco=(k,x,y,u,v,n,r,cai,f0=0)=>{for(let i=0;i<n;i++){const q=i/(n-1);seg(g,mix(x,u,q),mix(y,v,q)+Math.sin(q*Math.PI)*cai,r*(1-q*.14),0,k.em(f0+q*(1-f0)),k.m)}};
function sentado(ch,cor,x,y,s,t,o){
  const col=CHARS[ch].cores[cor],k=tons(col,.5+.5*Math.sin(t*1.5)),vx=o.vx,vy=o.vy,ar=o.ar,ca=o.cab||0;
  const cabeca=(dx,dy,px,py,f)=>{g.save();g.translate(px,py);g.rotate(ca);g.translate(dx-px,dy-py);f();if(o.ac)vesteNado(g,ch,o.ac,o);g.restore()};
  g.save();g.translate(x,y);g.scale(s,s);g.lineCap=g.lineJoin='round';
  if(ch=='pipo'){
    /* os braços de trás voam com o vento, os da frente dirigem */
    for(const[yy,j]of[[-12,0],[-7,2],[-2,4]])arm(g,-9,yy,Math.PI+.25-ar*.25+Math.sin(t*8+j)*.13,.06+Math.sin(t*8+j*1.1)*.06,7,6.4,6,k,-1);
    braco(k,10,-8,vx+2,vy-4,5,5.4,5);
    cabeca(-14,-28,2,-10,()=>{oval(g,15,-3,24,22,volume(g,15,-3,24,22,k),k.d);g.globalAlpha=.3;oval(g,3,-15,4,2,k.h,0,-.6);oval(g,13,-20,3,1.8,k.h);oval(g,-3,-5,2,3.4,k.h);g.globalAlpha=1;
      disc(g,33,-6,8.4,volume(g,33,-6,9,9,k,k.l),k.d,.8);eye(g,33.5,-6,6.9,k,o);disc(g,18,-4,10.4,volume(g,18,-4,11,11,k,k.l),k.d,.8);eye(g,18.5,-4,8.4,k,o);sorriso(g,29,7,5,k,1.9)});
    for(let i=0;i<4;i++)seg(g,-12+i*8,-3+Math.abs(i-1.5)*1.5,7,0,k.l,k.m);braco(k,3,-4,vx,vy,6,6,8);
  }else if(ch=='caco'){
    for(let j=0;j<3;j++)arm(g,-16+j*5,-10,Math.PI+.3+j*.1+Math.sin(t*9+j*1.3)*.16,.1,5,3.9,5.2,k,0);
    braco(k,16,-20,vx+1,vy-7,4,4.4,2);garra(g,k,vx+5,vy-9,1.1,.14,.7);
    cabeca(-3,-19,0,-10,()=>{for(const[u,v]of[[22,-14],[9,-16]])seg(g,u,v,4.3,0,k.c,k.m);
      g.beginPath();g.moveTo(-28,-1);g.quadraticCurveTo(-24,-16,-4,-18);g.quadraticCurveTo(20,-19,29,-4);g.quadraticCurveTo(30,8,12,14);g.quadraticCurveTo(-18,18,-28,-1);g.fillStyle=volume(g,2,-3,30,18,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
      g.globalAlpha=.4;g.lineWidth=1.3;g.beginPath();g.moveTo(-3,-17);g.quadraticCurveTo(-5,-8,-22,-6);g.stroke();for(let i=0;i<3;i++)disc(g,-19+i*4,-4-i*3.5,.9,k.h);g.globalAlpha=1;eye(g,23,-22,7,k,o);eye(g,9.5,-23.5,8,k,o);sorriso(g,20,-2,5.5,k)});
    braco(k,8,-10,vx-3,vy+1,4,5,5);garra(g,k,vx+1,vy+1,1.35,.14,.82);
  }else if(ch=='zeca'){
    braco(k,8,-20,vx+2,vy-4,5,4.6,5);pezinho(g,k,vx+2,vy-4,.5);
    oval(g,-3,-13,15,20,volume(g,-5,-16,16,21,k,k.em(.4)),k.d,.22);oval(g,3,-11,9,15,cla(k.c,.35),0,.22);
    cabeca(-15,-34,0,-24,()=>{disc(g,28,-16,8.4,volume(g,28,-16,9,9,k,k.l),k.d,.9);oval(g,17,-3,22,15,volume(g,17,-5,22,17,k),k.d);disc(g,12,-16,9.8,volume(g,12,-16,10,10,k,k.l),k.d,.9);eye(g,29,-16.5,6.8,k,o);eye(g,12.5,-16.5,7.8,k,o);disc(g,35,-6,.9,k.d);oval(g,11,1,3.4,2.2,'#ff8fae88');g.beginPath();g.moveTo(9,-2);g.quadraticCurveTo(24,10,38,-1);g.strokeStyle=k.d;g.lineWidth=2;g.stroke()});
    braco(k,-2,-19,vx,vy,6,5.2,9);pezinho(g,k,vx,vy,.6);
  }else{
    const q=PERFIL[ch];
    /* rabo para fora, por trás do banco, balançando com o vento */
    const r=arm(g,-10,-5,Math.PI+.35-ar*.35+Math.sin(t*6)*.1,.07+Math.sin(t*6-1)*.06,q.rabo-2,q.rg||9,6,k,0,.5);q.ponta?.(g,k,r);
    braco(k,7,-24,vx+2,vy-4,5,4.5,5);q.pata(g,k,vx+2,vy-4,.3);
    for(let i=0;i<4;i++){const X=-5-i*.3,Y=-3-i*7.4,w=13.5-Math.abs(i-1)*.8;if(ch=='leco')for(const d of[-2,2])espinho(g,X-w+2,Y+d,-1.35,8,k);if(ch=='joca')for(const d of[-3,2])seg(g,X-w+1.4,Y+d,3.5,0,cla(k.c,.1),k.m);
      oval(g,X,Y,w,7.6,volume(g,X-2,Y,w+1,9,k,k.em(i/9)),k.d);oval(g,X+w*.5,Y+.4,w*.42,5.6,cla(k.c,.45))}
    cabeca(-26,-33,-5,-28,()=>q.cabeca(g,k,o,t,Math.max(0,ar)*.8));
    braco(k,-5,-21,vx,vy,6,5,9);q.pata(g,k,vx,vy,.4);
  }g.restore();
}

/* corpo do carrinho com quem dirige; a Ponte Maluca usa o mesmo */
function corpoC({ar,a,va,cor,tonto}){
    {sentado(S.ch,S.cor,-11,-7,.66,G.t,{vx:31,vy:-21,ar,cab:clamp(-a*.3-va*.05,-.3,.3)+Math.sin(G.t*9)*.012,ac:J.demo?null:S.ac,p:0,lx:.9,ly:ar?.35:.1,noite:0,tonto})}
    g.beginPath();g.moveTo(-40,-9);g.lineTo(-36,-15);g.lineTo(-22,-14);g.lineTo(-15,-4);g.lineTo(9,-4);g.lineTo(14,-15);g.quadraticCurveTo(34,-16,41,-4);g.quadraticCurveTo(44,6,38,8);g.lineTo(-38,8);g.quadraticCurveTo(-43,2,-40,-9);g.closePath();const q=g.createLinearGradient(0,-16,0,9);q.addColorStop(0,mixc(cor,'#ffffff',.38));q.addColorStop(.45,cor);q.addColorStop(1,mixc(cor,'#050a30',.35));g.fillStyle=q;g.fill();g.strokeStyle=E0;g.lineWidth=2.2;g.lineJoin='round';g.stroke();
    caixa(-38,1.5,76,3.6,1.5,'#ffe27a',null);disc(g,37,-3,3.8,'#fff6c8',E0,1.4);caixa(-42,-7,4,6,1.5,'#ffb52e',E0,1.2);g.strokeStyle=E0;g.lineWidth=3;g.beginPath();g.moveTo(17,-13);g.lineTo(11,-19);g.stroke();g.save();g.translate(10.5,-20);g.rotate(-.55);oval(g,0,0,2.6,7.5,null,E0,0,3.4);oval(g,0,0,2.6,7.5,null,'#6b7594',0,1.5);g.restore();
}
KIT.regista({
/* ---------- carrinho no morro: acelera, freia, equilibra no ar e não deixa a gasolina acabar ---------- */
carro:{n:'Morro Acima',r:'Acelere sem capotar',u:'metro',us:'metros',d:'Segure à direita para acelerar e à esquerda para frear. No ar, acelerar levanta a frente e frear abaixa!',df:'Seta direita acelera, esquerda freia. No ar, a direita levanta a frente e a esquerda abaixa!',clima:'floresta',ch:['zeca','verde'],
  ini(){const s=J.demo?[1,2,3]:[R()*6,R()*6,R()*6];Object.assign(J,{s,x:0,y:0,vx:0,vy:0,a:0,va:0,rd:[0,0],gr:[0,0],sp:[0,0],pe:0,gas:1,cx:0,cy:0,ar:0,gi:0,its:[],prox:420,pg:900,par:0,zo:0,av:0,fu:0,zm:1,alt:0,cab:0});J.y=this.chao(0)-26;J.cy=J.y},
  /* o morro cresce com a distância; os primeiros metros são planos */
  chao(x){const q=clamp((x-160)/900,0,1)*mix(.5,1.5,clamp(x/19000,0,1)),[a,b,c]=J.s;return-q*(74*Math.sin(x/215+a)+mix(36,50,clamp(x/20000,0,1))*Math.sin(x/98+b)+mix(9,13,clamp(x/20000,0,1))*Math.sin(x/41+c)-40)-this.rampa(x)+(x<-60?(x+60)*1.6:0)},
  /* rampas de salto: sobem cada vez mais íngremes e acabam de repente */
  rampa(x){const i=Math.round((x-1500)/RP);if(i<0)return 0;const c=1500+i*RP+Math.sin(i*2.7+J.s[0])*260,u=x-c,h=mix(18,108,clamp(i/12,0,1))*(.85+.15*Math.sin(i*1.9+J.s[1]));return u<-230||u>110?0:u<0?h*((u+230)/230)**1.7:h*(.5+.5*Math.cos(u/110*Math.PI))},
  terra(x){return TERRAS[fl(Math.max(0,x/MT)/250)%TERRAS.length]},
  pedal(x){J.pe=x>0?1:-1},desce(x){this.pedal(x)},move(x){this.pedal(x)},solta(){J.pe=0},cancela(){J.pe=0},
  passo(d){const pe=J.morto?0:J.pe||eixo()[0];J.pv=pe;
    if(J.ini&&!J.morto){J.gas=Math.max(0,J.gas-d/GAS);if(J.gas<.25&&J.gas>0&&(J.av-=d)<=0){J.av=1.1;Som.fx('pronto')}}
    if(J.ini)for(let i=0;i<3;i++)this.fis(d/3,pe);
    J.cx+=((J.x+clamp(J.vx*.16,-50,90))-J.cx)*(1-Math.exp(-7*d));J.cy+=(J.y-J.cy)*(1-Math.exp(-5*d));{const al=Math.max(0,this.chao(J.x)-J.y-40);J.alt=Math.max(J.gr[0]||J.gr[1]?0:J.alt||0,al);J.zm+=(mix(1,.74,clamp(al/230,0,1))-J.zm)*(1-Math.exp(-(al>60?3.2:1.6)*d))}
    if(J.ini&&!J.morto){Som.motor?.(J.gas>0?.25+Math.abs(pe)*.35+Math.min(.4,Math.abs(J.rv||0)/900):0);this.itens();this.manobra(d);
      const m=Math.max(0,fl(J.x/MT));if(m>J.pts)pontoJ(m);const z=fl(m/250);if(z>J.zo){J.zo=z;aviso(TERRAS[z%TERRAS.length][0]+'!',TERRAS[z%TERRAS.length][6]<1?'Aqui a gravidade é fraca':z*250+' metros');Som.fx('zona')}
      J.par=J.gas<=0&&Math.hypot(J.vx,J.vy)<14?J.par+d:0;if(J.par>.9){voa(0,H*.36,'Sem gasolina!','#ffe27a');return morreJ('nega')}
      const[hx,hy]=this.pt(-2,-44);if(hy>this.chao(hx)-5){puff(this.sx(hx),this.sy(hy),16,'#fff',230);return morreJ('dor')}}},
  pt(u,v){const c=Math.cos(J.a),s=Math.sin(J.a);return[J.x+u*c-v*s,J.y+u*s+v*c]},
  forca(px,py,fx,fy,d){J.vx+=fx*d;J.vy+=fy*d;J.va+=((px-J.x)*fy-(py-J.y)*fx)/820*d},
  fis(d,pe){const gv=610*this.terra(J.x)[6];J.vy+=gv*d;const on=J.gas>0?pe:0;
    for(let i=0;i<2;i++){const[px,py]=this.pt(i?27:-27,13),h=this.chao(px),k=(this.chao(px+2)-this.chao(px-2))/4,n=Math.hypot(1,k),nx=k/n,ny=-1/n,c=(py+RW-h)/n;J.gr[i]=c>0;J.sp[i]=clamp(c,0,11);
      if(c>0){const rx=px-J.x,ry=py-J.y,vx=J.vx-J.va*ry,vy=J.vy+J.va*rx,vn=vx*nx+vy*ny,vt=vx*-ny+vy*nx,N=Math.max(0,c*150+Math.max(0,c-9)*900-vn*12);
        /* tração limitada pelo peso em cada roda */const lim=N*1.5,teto=pe>0?500:180,qr=pe>0?on*1250*clamp(1-vt/teto,0,1):pe<0?(vt>12?-1500:on*700*clamp(1+vt/teto,0,1)):-vt*.35,F=clamp(qr*.5,-lim,lim);J.rv=vt;J.rd[i]+=vt/RW*d;
        this.forca(px,py,nx*N-ny*F,ny*N+nx*F,d);if(pe>0&&F>300&&R()<d*16&&vt<160)puff(this.sx(px)-6,this.sy(h),2,this.terra(px)[5],70)}
      else J.rd[i]+=(pe>0?26:pe<0?0:10)*d}
    /* com as rodas de trás puxando, a frente quer subir */if(J.gr[0]&&on>0)J.va-=mix(1.6,3.2,clamp(J.x/5000,0,1))*d;
    /* no ar, acelerar levanta a frente e frear abaixa */
    if(!J.gr[0]&&!J.gr[1]){J.va-=pe*(pe>0?mix(5.5,9.5,clamp(J.x/5000,0,1)):12.5)*d;J.va*=Math.exp(-(pe?.9:1.7)*d)}else J.va*=Math.exp(-1.5*d);J.va=clamp(J.va,-6.5,6.5);
    for(const[u,v]of[[38,4],[-38,4],[-20,-18]]){const[px,py]=this.pt(u,v),h=this.chao(px),c=py-h;if(c>0){const vy=J.vy+J.va*(px-J.x);this.forca(px,py,-J.vx*2.2,-(c*420+Math.max(0,vy)*14),d)}}
    J.x+=J.vx*d;J.y+=J.vy*d;J.a+=J.va*d;if(J.x<-90){J.x=-90;J.vx=Math.max(0,J.vx)}},
  manobra(d){if(!J.gr[0]&&!J.gr[1]){J.ar+=d;J.gi+=J.va*d;if(Math.abs(J.gi)>5.4){J.gi=0;J.per+=2;$('hp').textContent=J.per;voa(0,H*.34,'Mortal! +2','#ffe27a');Som.fx('libera');vibra(20)}}
    else{if(J.ar>1.05){perJ(0,H*.4);voa(0,H*.34,'Voou alto!','#ffe27a')}if(J.ar>.25){Som.fx('pisa');vibra(8)}J.ar=0;J.gi=0}},
  itens(){const fim=J.x+W+200;while(J.prox<fim){const n=3;for(let i=0;i<n;i++)if(R()<.22)J.its.push({x:J.prox+i*34,h:34,...premio()});J.prox+=1300+R()*1300}
    /* os galões ficam cada vez mais longe um do outro */while(J.pg<fim){J.its.push({x:J.pg,h:26,g:1});J.pg+=mix(1900,4300,clamp(J.pg/30000,0,1))*(.9+R()*.2)}
    for(const o of J.its){const y=this.chao(o.x)-o.h;if(Math.abs(o.x-J.x)<46&&Math.abs(y-J.y)<48){o.fim=1;const X=this.sx(o.x),Y=this.sy(y);if(o.g){J.gas=1;Som.fx('item');vibra(14);voa(X,Y-20,'Tanque cheio!','#ffe27a');puff(X,Y,12,'#ff6b5a',200)}else pegaPr(X,Y,o)}}J.its=J.its.filter(o=>!o.fim&&o.x>J.x-W)},
  Z(){return J.demo?1.25:J.zm},sx(x){return(x-J.cx)*this.Z()-(J.demo?20:PW*.16)},sy(y){return(y-J.cy)*this.Z()+H*(J.demo?.6:.5)},
  roda(x,y,a,z){const E=M_();g.save();g.translate(E+x,y);g.scale(z,z);disc(g,0,0,RW,'#2a2d3d',E0,2);disc(g,0,0,RW-2.5,null,'#4a4f66',2);disc(g,0,0,7,'#dfe5f6',E0,1.3);g.rotate(a);g.strokeStyle='#7f88a6';g.lineWidth=1.8;for(let i=0;i<3;i++){g.rotate(TAU/6);g.beginPath();g.moveTo(-6,0);g.lineTo(6,0);g.stroke()}disc(g,0,0,2.2,'#ff5f6d',E0,1);g.restore()},
  galao(x,y,z){g.save();g.translate(M_()+x,y);g.scale(z,z);caixa(-11,-12,22,25,4,'#ff4f5d',E0,2);caixa(-7,-18,10,7,2.5,'#ff4f5d00',E0,2.4);caixa(5,-17,6,6,1.5,'#ffc62e',E0,1.6);g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.moveTo(-6,-6);g.lineTo(6,7);g.moveTo(6,-6);g.lineTo(-6,7);g.stroke();g.restore()},
  fundo(t,q){const[,a,b,m]=t,E=M_();g.globalAlpha=q;ceuJ(a,b);const noite=t[6]<1;if(noite){for(let i=0;i<46;i++)disc(g,mod(i*137.5,W),mod(i*71.3,H*.55),.8+i%3*.5,'#ffffffbb');disc(g,E+PW*.24,H*.17,26,'#4fa8ff','#bfe0ff',1);oval(g,E+PW*.24-6,H*.17-4,11,7,'#3fc47a');oval(g,E+PW*.24+11,H*.17+9,7,5,'#3fc47a')}else{disc(g,E+PW*.26,H*.15,28,'#fff6c8cc');for(let i=0;i<5;i++)nuvem(mod(i*190-J.cx*.08+G.t*4,W+180)-90,H*(.1+i%3*.07),.7+i%2*.3,'#ffffff',b)}
    for(const[k,y,h,c]of[[.16,.56,70,mixc(m,b,.45)],[.32,.66,54,m]]){g.globalAlpha=q;g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+12;x+=12){const u=x+J.cx*k;g.lineTo(x,H*y-J.cy*k*.5-h*(Math.sin(u/130)*.6+Math.sin(u/57+2)*.3))}g.lineTo(W,H);g.fill()}g.globalAlpha=1},
  /* enfeites de cada lugar, na beira do caminho */
  planta(i,x,y,n,z){const E=M_();g.save();g.translate(E+x,y+3);g.scale(z,z);const r=(i*37%10)/10,L=(a,b,c,e,w,s)=>{g.strokeStyle=s;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,e);g.stroke()};g.lineCap='round';
    if(n==0){if(r<.5){L(0,0,0,-26,7,'#7a4a24');for(const[a,b,c]of[[-12,-34,14],[12,-36,14],[0,-48,17]])disc(g,a,b,c,'#3f9e46','#236b33',1.5)}else for(const a of[-7,0,7]){L(a,0,a*1.3,-12,2,'#2f7a36');disc(g,a*1.3,-14,3.6,CORES[(i+a+7)%6],E0,.8)}}
    else if(n==1){if(r<.6){L(0,0,0,-38,11,'#2f8f52');L(0,-16,13,-16,8,'#2f8f52');L(13,-16,13,-28,8,'#2f8f52');L(0,-11,-12,-11,8,'#2f8f52');L(-12,-11,-12,-21,8,'#2f8f52')}else{oval(g,0,-4,15,9,'#b97a44','#7a4a24',0,1.5)}}
    else if(n==2){L(0,0,0,-12,6,'#6a4a34');for(const[a,w]of[[-10,19],[-24,15],[-37,11]])poli(g,[[-w,a],[0,a-22],[w,a]],'#3f8a78','#235a50',1.2),poli(g,[[-w*.5,a-11],[0,a-22],[w*.5,a-11]],'#fff')}
    else if(n==3){L(0,0,0,-34,4,'#fff');disc(g,0,-44,14,CORES[i%6],E0,1.5);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();for(let a=0;a<11;a+=.4)g.lineTo(Math.cos(a)*a*1.05,-44+Math.sin(a)*a*1.05);g.stroke()}
    else if(n==4){oval(g,0,1,20,5,'#8d92b4','#6a6f94',0,1.4)}
    else{poli(g,[[-13,0],[-8,-18],[-2,-26],[6,-20],[12,0]],'#33202c','#1c0f18',1.5);L(-3,-4,1,-18,2.4,'#ff8a2e')}g.restore()},
  pinta(){const E=M_(),z=this.Z(),T=this.terra(J.cx),k=Math.max(0,J.cx/MT)/250,f=clamp((k%1-.9)/.1,0,1);this.fundo(T,1);if(f>0&&J.cx>0)this.fundo(TERRAS[(fl(k)+1)%6],f);
    /* chão: terra, faixa escura e capim; a cor muda no ponto exato em que o lugar troca */
    const x0=J.cx-(E-(J.demo?20:PW*.16))/z-14,x1=x0+W/z+34,P=[];for(let x=fl(x0/7)*7;x<=x1;x+=7)P.push([x,E+this.sx(x),this.sy(this.chao(x))]);
    for(let i=fl(x0/150)-1;i<x1/150+1;i++){const x=i*150+(i*53%90),h=this.chao(x);if(x>60)this.planta(Math.abs(i),this.sx(x),this.sy(h),fl(x/MT/250)%6,z*1.15)}
    let a=0;while(a<P.length-1){const t=this.terra(P[a][0]);let b=a+1;while(b<P.length-1&&this.terra(P[b][0])==t)b++;const faixa=(dy,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(P[a][1],H+9);for(let i=a;i<=b;i++)g.lineTo(P[i][1],P[i][2]+dy);g.lineTo(P[b][1]+.6,H+9);g.fill()};faixa(0,esc(t[4],.3));faixa(2.5,t[4]);faixa(13*z,esc(t[5],.25));faixa(17*z,t[5]);faixa(74*z,esc(t[5],.14));a=b}
    for(let i=fl(x0/90);i<x1/90;i++){const x=i*90+mod(i*61,60);oval(g,E+this.sx(x),this.sy(this.chao(x))+(44+mod(i*29,70))*z,6+mod(i,3)*2,4,'#00000022')}
    if(!J.demo)for(let m=Math.max(50,Math.ceil(x0/MT/50)*50);m*MT<x1;m+=50){const x=this.sx(m*MT),y=this.sy(this.chao(m*MT));caixa(E+x-2,y-34,4,36,1,'#8a5a30',E0,1.2);caixa(E+x-24,y-52,48,20,4,m%250?'#fff':'#ffc62e',E0,1.8);tx(m+' m',E+x,y-41.5,13,E0,0)}
    if(!J.demo&&J.rec0>10){const x=this.sx(J.rec0*MT),y=this.sy(this.chao(J.rec0*MT));if(Math.abs(x)<W){g.strokeStyle='#ffd257';g.lineWidth=3;g.setLineDash([7,6]);g.beginPath();g.moveTo(E+x,y);g.lineTo(E+x,y-120);g.stroke();g.setLineDash([]);tx('Recorde',E+x,y-130,15,'#ffe27a')}}
    for(const o of J.its){const x=this.sx(o.x),y=this.sy(this.chao(o.x)-o.h)+Math.sin(G.t*3+o.x)*3;if(Math.abs(x)<W/2+90)o.g?this.galao(x,y,1.15*z):pintaPr(x,y,o)}
    /* o carrinho: o corpo inclina e as rodas acompanham o chão */
    const X=this.sx(J.x),Y=this.sy(J.y);g.save();g.translate(E+X,Y);g.scale(z,z);g.rotate(J.a);
    g.strokeStyle='#39415c';g.lineWidth=5;for(const s of[-1,1]){g.beginPath();g.moveTo(s*20,0);g.lineTo(s*27,13-J.sp[s>0?1:0]);g.stroke()}
    caixa(-33,-20,7,16,3,'#39415c',E0,1.6);
    corpoC({ar:J.gr[0]||J.gr[1]?0:1,a:J.a,va:J.va,cor:'#f4353f',tonto:J.morto});
    if(J.pv>0&&J.gas>0&&!J.demo)for(let i=0;i<3;i++){const u=mod(G.t*3+i/3,1);disc(g,-44-u*18,4-u*5,2+u*5,'#ffffff'+['88','66','33'][fl(u*3)])}g.restore();
    for(const s of[0,1]){const[px,py]=this.pt(s?27:-27,13-J.sp[s]);this.roda(this.sx(px),this.sy(py),J.rd[s],z)}
    if(J.demo)return;
    /* gasolina e pedais */
    const yG=topo()+4,l=Math.min(190,PW*.5),pc=J.gas<.25&&Math.sin(G.t*12)>0;this.galao(-l/2-16,yG,.8);caixa(E-l/2,yG-9,l,18,9,'#07143cbb','#ffffffcc',2);if(J.gas>.02)caixa(E-l/2+3,yG-6,(l-6)*J.gas,12,6,pc?'#fff':J.gas<.25?'#ff4f5d':J.gas<.5?'#ffc62e':'#35c96a',null);
    for(const s of[-1,1]){const on=J.pv==s,x=E+s*(PW/2-62),y=H-62+(on?4:0);g.globalAlpha=on?1:.82;caixa(x-46,y-34+(on?0:6),92,70,16,'#07143c',null);caixa(x-46,y-34,92,66,16,s>0?(on?'#2fb35a':'#35c96a'):(on?'#d93a48':'#ff5f6d'),E0,2.5);g.globalAlpha=1;for(let i=-1;i<2;i++)caixa(x-26,y-20+i*9+5,52,4,2,'#ffffff66',null);tx(s>0?'Acelera':'Freia',x,y+19,17)}},
  demo(){J.x=560;J.its=[{x:650,h:30,g:1},{x:470,h:60},{x:505,h:64}];J.y=this.chao(560)-58;J.a=-.3;J.cx=545;J.cy=J.y+34;J.gr=[0,0]}},

/* ---------- pulo na lagoa: uma casa ou duas ---------- */
lagoa:{n:'Pula-Poça',r:'Pule uma ou duas folhas',u:'folha',us:'folhas',d:'Toque à esquerda para o pulo curto e à direita para o pulo longo. Saiu do píer, não pare: as folhas afundam!',df:'Seta direita: pulo curto. Espaço ou seta para cima: pulo longo.',clima:'pantano',ch:['zeca','verde'],
  ini(){Object.assign(J,{i:0,ce:[],cam:0,pu:null,af:0,quer:0,dx:0,de:0});/* píer firme e, logo depois, folhas sem buraco */for(let i=0;i<7;i++)J.ce.push({k:i<3?'base':'folha',f:i});this.mais()},
  /* nunca há dois buracos seguidos; antes de uma folha que mergulha vem sempre uma pedra, que demora a afundar */
  mais(){while(J.ce.length<J.i+16){const n=J.ce.length,a=J.ce[n-1],q=clamp(n/90,0,1);let k='folha';if(a&&a.k&&R()<mix(.34,.5,q)&&!a.seg)k='';else if(a?.seg)k='mergulha';else if(n>14&&R()<.1+.16*q)k='pedra';else if(n>8&&R()<.12)k='flor';const c={k,f:R()*6};if(k=='pedra'&&n>24&&R()<.65)c.seg=1;if(k&&k!='mergulha'&&R()<.09)c.per=premio();J.ce.push(c)}},
  L(){return PW/(J.demo?6:4.7)},tempo(c){return c.k=='pedra'?2.9:mix(2.3,.62,clamp(J.pts/130,0,1)**.7)*(c.k=='flor'?1.25:1)},
  /* -1 debaixo da água, 0 em cima */
  nivel(c){return c.k=='mergulha'?-clamp((Math.sin(G.t*2.5+c.f)-.35)*4,0,1):0},
  pula(n){if(J.morto)return;if(J.pu){if(J.pu.t>.5)J.quer=n;return}J.pu={de:J.i,n,t:0,T:n>1?.3:.22};J.dx=J.pu.n;Som.fx(n>1?'mola':'pulo',S.ch);vibra(6)},
  desce(x){J.to=x<0?-1:1;this.pula(x<0?1:2)},tecla(k){J.to=k=='ArrowRight'||k=='d'?-1:1;if(k!='ArrowLeft'&&k!='ArrowDown')this.pula(k=='ArrowRight'||k=='d'?1:2)},
  passo(d){J.to=Math.abs(J.to||0)>.05?J.to*(1-d*4):0;const X=J.pu?J.pu.de+J.pu.n*J.pu.t:J.i;J.cam+=(X-J.cam)*(1-Math.exp(-9*d));if(!J.ini||J.morto)return;this.mais();
    for(const c of J.ce)if(c.b)c.b=Math.max(0,c.b-d*3);
    if(J.pu){J.pu.t+=d/J.pu.T;if(J.pu.t>=1){const n=J.pu.n;J.i=J.pu.de+n;J.pu=null;J.af=0;const c=J.ce[J.i],y=H*.62;if(!c.k||this.nivel(c)<-.6){J.agua=1;puff(0,y,26,'#dff8ff',260,500);return morreJ('splash')}
        c.b=1;const q0=J.i-2,m=fl(q0/40);if(q0>0&&m>fl((q0-n)/40)){aviso(q0-q0%40+' folhas!','Elas afundam mais rápido');Som.fx('zona')}else Som.fx('gruda');if(q0>0)pontoJ(q0);puff(0,y+4,5,'#dff8ff',90);if(c.per){pegaPr(0,y-34,c.per);c.per=null}if(J.quer){const q=J.quer;J.quer=0;this.pula(q)}}}
    else if(J.ce[J.i].k!='base'){const c=J.ce[J.i];J.af+=d/this.tempo(c);if(J.af>=1||this.nivel(c)<-.85){J.agua=1;puff(0,H*.62,26,'#dff8ff',260,500);morreJ('splash')}}},
  folha(x,y,c,af,b){const E=M_(),l=this.L()*.43,k=this.nivel(c),s=-k*18+af*13+Math.sin(G.t*2+c.f)*1.5+Math.sin(b*9)*b*4;g.save();g.translate(E+x,y+s);g.globalAlpha=clamp(1+k*.85,0,1);
    if(c.k=='pedra'){oval(g,0,7,l*.98,13,'#5f6a86',E0,0,2);oval(g,0,0,l*.9,11.5,'#a9b4cc',E0,0,1.6);oval(g,-l*.25,-3,l*.34,4,'#d5dcec');if(c.seg)for(let i=0;i<3;i++)oval(g,l*(.15+i*.2),2-i%2*3,4,2,'#6fae5a')}
    else{const col=c.k=='mergulha'?'#3fa9a0':af>.6?'#c9b23a':'#4fb54a';oval(g,0,6,l,13,esc(col,.45));g.beginPath();g.ellipse(0,0,l,13,0,-.28,TAU-.62);g.lineTo(0,0);g.closePath();g.fillStyle=grad(-13,13,cla(col,.35),col);g.fill();g.strokeStyle=esc(col,.5);g.lineWidth=2;g.stroke();g.strokeStyle=cla(col,.4);g.lineWidth=1.4;for(const a of[2.2,2.9,3.6,4.3,1.5]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*l*.8,Math.sin(a)*10);g.stroke()}
      if(c.k=='flor')for(const[a,f]of[[-1,'#ff8fc0'],[1,'#ff8fc0'],[-.5,'#ffb0d4'],[.5,'#ffb0d4'],[0,'#ffd0e6']]){g.save();g.translate(l*.62,-3);g.rotate(a);oval(g,0,-7,4,8.5,f,'#c24f8a',0,1);g.restore()}
      if(c.k=='mergulha')for(let i=0;i<3;i++)disc(g,(i-1)*13,-14-mod(G.t*22+i*9,20),2.4+i%2,'#ffffff55','#ffffffcc',1)}
    g.restore();return s},
  /* píer de madeira preso na margem: não afunda */
  pier(x,y){const E=M_(),l=this.L(),e=E+x+l*.46,a=-20;if(e<a)return;for(let p=e-12;p>a-l*.8;p-=l*.8){caixa(p-7,y-16,14,92,4,'#8a5a30',E0,2);oval(g,p,y-16,7,3,'#c98f55',E0,0,1.6);oval(g,p,y+44,15,4,'#ffffff44')}
    caixa(a,y+4,e-a,10,3,'#6e4522',E0,2);caixa(a,y-7,e-a,13,4,'#c98f55',E0,2);g.strokeStyle='#8a5a30';g.lineWidth=2;for(let p=e-17;p>a;p-=17){g.beginPath();g.moveTo(p,y-6);g.lineTo(p,y+5);g.stroke()}g.fillStyle='#e6b57c';g.fillRect(a,y-5,e-a-4,2.4)
    /* seta: por aqui */;g.save();g.translate(e-l*.86,y-7);caixa(-2.5,-30,5,30,1.5,'#8a5a30',E0,1.6);poli(g,[[-17,-46],[9,-46],[19,-37],[9,-28],[-17,-28]],'#ffc62e',E0,2);g.restore()},
  pinta(){const n=fl(J.pts/40)%4,C=[['#8fd8f5','#e8fbff','#2f9ac0','#135a86','#5fa85a'],['#ffb07a','#ffe9bd','#c77a86','#6a3a6e','#8a6a5a'],['#1a2158','#5a5fb0','#2a4a90','#101c4a','#26386a'],['#bfe6c8','#f4ffe0','#3f9a78','#1a5a4a','#3f7a4a']][n],E=M_(),y=H*.62,l=this.L();ceuJ(C[0],C[1]);if(n==2)for(let i=0;i<40;i++)disc(g,mod(i*137.5,W),mod(i*71.3,y*.7),1+i%2,'#ffffffaa');else for(let i=0;i<4;i++)nuvem(mod(i*170-J.cam*9,W+180)-90,y*(.2+i%3*.12),.7+i%2*.3,'#ffffff',C[1]);
    /* mata ao fundo */for(const[v,h,q]of[[.22,92,.45],[.45,58,0]]){g.fillStyle=mixc(C[4],C[1],q);g.beginPath();g.moveTo(0,y);for(let i=-1;i<W/46+2;i++){const u=i*46-mod(J.cam*l*v,46),k=i+fl(J.cam*l*v/46);g.arc(u,y-h*(.55+.45*Math.abs(Math.sin(k*2.3))),30,Math.PI,0)}g.lineTo(W,y);g.fill()}
    g.fillStyle=grad(y-26,H,C[2],C[3]);g.fillRect(0,y-26,W,H);g.fillStyle='#ffffff22';for(let i=0;i<16;i++){const u=mod(i*97-J.cam*l*(.7+i%3*.2),W+120)-60,v=y-16+i*i*1.05;g.fillRect(u,v,34+i*3,2)}
    /* peixinhos e algas lá embaixo */if(!J.demo){for(let i=0;i<W/38+2;i++){const u=i*38-mod(J.cam*l*1.1,38),k=i+fl(J.cam*l*1.1/38),h=40+mod(k*37,60);g.strokeStyle=mixc(C[3],'#3fae7a',.35);g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(u,H+6);g.quadraticCurveTo(u+Math.sin(G.t*1.3+k)*14,H-h*.5,u+Math.sin(G.t*1.3+k+1)*10,H-h);g.stroke()}
      g.globalAlpha=.6;for(let i=0;i<5;i++){const s=i%2?1:-1;peixe(mod(i*211+s*G.t*(16+i*5)-J.cam*l*1.1,W+120)-60-E,y+62+i*i*7%90,10+i%3*3,CORES[i],s)}g.globalAlpha=1}
    for(let i=0;i<9;i++){const u=mod(i*171-J.cam*l*1.25,W+200)-100,v=y+92+i%3*46;if(v<H)oval(g,u,v,30+i%2*14,6,'#00000018')}
    const X=i=>(i-J.cam)*l-(J.demo?l*1.2:PW*.17),pu=J.pu,ix=pu?-1:J.i;let sy=0;if(J.ce[2].k=='base')this.pier(X(2),y);const a=Math.max(0,fl(J.cam-W/l)),b=Math.ceil(J.cam+W/l+1);
    for(let i=a;i<b&&i<J.ce.length;i++){const c=J.ce[i],x=X(i);if(!c.k||Math.abs(x)>W/2+l||c.k=='base')continue;const s=this.folha(x,y,c,i==ix&&J.ini?J.af:0,c.b||0);if(i==ix)sy=s;if(c.per)pintaPr(x,y-34+Math.sin(G.t*4+i)*3,c.per)}
    const t=pu?pu.t:0,x=X(pu?pu.de+pu.n*t:J.i),h=pu?Math.sin(t*Math.PI)*(pu.n>1?92:54):0;if(!(J.morto&&J.agua&&J.morto>.12)){if(h)oval(g,E+x,y+2,18-h*.08,4,'#0003');eu(x,y-22-h+(pu?0:J.ce[J.i].k=='base'?-5:sy),.56,{frente:1,lx:.8,ly:pu?-.3:.3,p:pu?(t<.5?.8:-.8):0,sy:pu?1.08-.12*Math.abs(t-.5):1,rot:pu?(t-.5)*.3:0,tonto:!J.demo&&J.af>.7})}
    if(J.morto&&J.agua)for(let i=0;i<3;i++){const r=(J.morto*70+i*16);g.globalAlpha=clamp(1-J.morto,0,1);oval(g,E+x,y+2,r,r*.24,null,'#ffffffcc',0,2)}g.globalAlpha=1;
    if(!J.demo){/* botões: curto e longo */for(const s of[-1,1]){const on=Math.sign(J.to||0)==s&&Math.abs(J.to)>.4,bx=E+s*PW*.25,by=H-62+(on?4:0),w=PW*.46;g.globalAlpha=on?1:.85;caixa(bx-w/2,by-30+(on?0:6),w,62,18,'#07143c',null);caixa(bx-w/2,by-30,w,58,18,s<0?'#3fa0ff':'#ff8a2e',E0,2.5);g.globalAlpha=1;const q=s<0?1:2;g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([4,5]);g.beginPath();g.ellipse(bx-w*.27,by+4,q*9,14+q*3,0,Math.PI,0);g.stroke();g.setLineDash([]);for(let i=0;i<=q;i++)disc(g,bx-w*.27-q*9+i*18,by+8,3.4,'#fff');tx(s<0?'Curto':'Longo',bx+w*.14,by,19)}}lados()},
  demo(){J.ce=['folha','folha','','pedra','flor','','folha','folha','mergulha'].map((k,i)=>({k,f:i,b:0}));J.ce[3].per={};J.cam=1.6;J.i=1;J.pu={de:1,n:2,t:.45,T:1}}},

/* ---------- jogo da velha com os bichinhos ---------- */
velha:{n:'Velha Maluca',r:'Faça três em linha',u:'vitória',us:'vitórias',d:'Toque numa casa. Faça três em linha antes do rival!',df:'Clique numa casa, ou use as setas e espaço',clima:'mar',ch:['pipo','azul'],
  LI:[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],
  ini(){Object.assign(J,{vid:3,ro:0,vez:1,cur:4,tec:0,riv:null,fimR:0,qt:0});this.nova()},
  nova(){let b;do b=umBicho();while(b[0]==S.ch||J.riv&&b[0]==J.riv[0]);J.riv=b;Object.assign(J,{b:Array(9).fill(0),or:[],li:null,fimR:0,qt:0,mal:J.pts>2,vez:J.ro%2?-1:1,esp:.75});J.ro++},
  geo(){const c=J.demo?78:Math.min(PW*.27,(H-topo()-250)/3),l=c*3+16;return{c,x0:-l/2,y0:J.demo?28:topo()+128+Math.max(0,(H-topo()-250-l)/2)}},
  ganha(b,v){return this.LI.find(l=>l.every(i=>b[i]==v))},
  /* joga v em i; no modo maluco, a peça mais antiga de cada lado some quando entra a quarta */
  poe(b,or,i,v){b=b.slice();or=or.slice();b[i]=v;or.push(i);if(J.mal){const m=or.filter(k=>b[k]==v);if(m.length>3){b[m[0]]=0;or.splice(or.indexOf(m[0]),1)}}return[b,or]},
  valor(b,or,v,n){if(this.ganha(b,-v))return-10-n;if(!n||b.every(k=>k))return 0;let m=-99;for(let i=0;i<9;i++)if(!b[i]){const[p,q]=this.poe(b,or,i,v);m=Math.max(m,-this.valor(p,q,-v,n-1))}return m},
  melhor(v){let m=-99,l=[];for(let i=0;i<9;i++)if(!J.b[i]){const[p,q]=this.poe(J.b,J.or,i,v),x=-this.valor(p,q,-v,J.mal?4:6);if(x>m){m=x;l=[i]}else if(x==m)l.push(i)}return sorteia(l)},
  joga(i,v){[J.b,J.or]=this.poe(J.b,J.or,i,v);J.an={i,t:0};J.vez=-v;J.esp=.55+R()*.35;Som.fx(v>0?'tom':'toque',i%8);vibra(8);const l=this.ganha(J.b,v);if(l){J.li={l,v,t:0};J.fimR=.001;if(v>0){Som.fx('vence');pontoJ(J.pts+1);voa(0,H*.3,'Ganhou!','#ffe27a');for(const k of l){const[x,y]=this.xy(k);puff(x,y,8,'#ffe27a',180)}pegaPr(0,H*.3,premio())}else{J.vid--;Som.fx('dor');vibra(40);treme(.2);voa(0,H*.3,CHARS[J.riv[0]].nome+' ganhou!','#ff9fb0')}}else if(J.b.every(k=>k)){J.fimR=.001;voa(0,H*.3,'Deu velha!','#fff');Som.fx('nega')}},
  xy(i){const{c,x0,y0}=this.geo();return[x0+c/2+(i%3)*(c+8),y0+c/2+fl(i/3)*(c+8)]},
  tenta(i){if(J.vez>0&&!J.fimR&&!J.morto&&!J.b[i])this.joga(i,1);else if(J.b[i])Som.fx('nega')},
  desce(x,y){const{c}=this.geo();J.tec=0;for(let i=0;i<9;i++){const[a,b]=this.xy(i);if(Math.abs(x-a)<c/2+4&&Math.abs(y-b)<c/2+4)return this.tenta(i)}},
  tecla(k){J.tec=1;const x=J.cur%3,y=fl(J.cur/3);if(k==' ')return this.tenta(J.cur);const[a,b]={ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1]}[k]||[0,0];J.cur=clamp(x+a,0,2)+clamp(y+b,0,2)*3;Som.fx('toque')},
  passo(d){if(J.an)J.an.t+=d;if(J.li)J.li.t+=d;if(J.morto||!J.ini)return;if(J.fimR){J.fimR+=d;if(J.fimR>1.5){if(J.vid<=0)return morreJ('cai');const era=J.mal;this.nova();if(J.mal&&!era){aviso('Agora é maluca!','Só 3 peças de cada: a mais antiga some');Som.fx('zona')}}return}
    if(J.vez<0&&(J.esp-=d)<=0){/* erra menos conforme você ganha */const l=[];J.b.forEach((v,i)=>!v&&l.push(i));this.joga(R()<mix(.5,.07,clamp(J.pts/12,0,1))?sorteia(l):this.melhor(-1),-1)}},
  peca(v,x,y,c,z,some){const[ch,cor]=v>0?[S.ch,S.cor]:J.riv,q=c*z*.94,f=v>0?'#4fa8ff':'#ff7f7a';g.globalAlpha=some?.45+.3*Math.sin(G.t*9):1;caixa(M_()+x-q/2,y-q/2+4,q,q,c*.2,esc(f,.5),E0,2);caixa(M_()+x-q/2,y-q/2,q,q-3,c*.2,grad(y-q/2,y+q/2,cla(f,.65),f),E0,2);g.save();g.beginPath();g.roundRect(M_()+x-q/2+2,y-q/2-c*.12,q-4,q+c*.12-4,c*.18);g.clip();boneco(g,ch,cor,M_()+x-(ENCF[ch]?c*.05:0),y+c*(ch=='pipo'?.06:ch=='caco'?.05:.03),z*c/(ch=='pipo'||ch=='caco'?128:112),G.t+x,{frente:1,ac:v>0&&!J.demo?S.ac:null,p:0,lx:0,ly:0,noite:0});g.restore();g.globalAlpha=1},
  pinta(){ceuJ('#7a5fe0','#f2a8d8');const E=M_(),{c,x0,y0}=this.geo(),l=c*3+16;g.globalAlpha=.12;for(let i=0;i<14;i++)tx(i%2?'×':'○',mod(i*113,W),mod(i*167+G.t*9,H+80)-40,46+i%3*14,'#fff',0);g.globalAlpha=1;
    if(!J.demo){/* os dois jogadores; quem está na vez pula */const y=y0-58;for(const s of[1,-1]){const x=-s*PW*.27,v=J.vez==s&&!J.fimR,gan=J.li&&J.li.v==s,p=gan?Math.abs(Math.sin(G.t*9))*16:v?Math.abs(Math.sin(G.t*5))*6:0,[ch,cor]=s>0?[S.ch,S.cor]:J.riv;oval(g,E+x,y+34,30,6,'#0003');boneco(g,ch,cor,E+x,y+4-p,.66,G.t,{frente:1,ac:s>0?S.ac:null,p:gan?-.8:0,lx:s*.5,ly:.2,noite:0,tonto:J.li&&!gan})}
      tx('×',E,y,34,'#fff',6);tx(J.fimR?'':J.vez>0?'Sua vez':'Pensando...',E,y+34,16,'#ffe27a',4)}
    caixa(E+x0-12,y0-8,l+24,l+26,20,'#3a2a86',E0,3);caixa(E+x0-12,y0-12,l+24,l+24,20,'#5b46c0',E0,3);const fica=J.mal?J.or.filter(i=>J.b[i]==J.vez):[],sai=fica.length>2&&!J.fimR?fica[0]:-1;
    for(let i=0;i<9;i++){const[x,y]=this.xy(i);caixa(E+x-c/2,y-c/2,c,c,c*.2,'#2a1f6a',null);caixa(E+x-c/2,y-c/2+4,c,c-4,c*.2,'#4a38a4',null);if(J.tec&&J.cur==i&&J.vez>0)caixa(E+x-c/2,y-c/2,c,c,c*.2,'#fff0','#ffe27a',4)}
    for(let i=0;i<9;i++)if(J.b[i]){const[x,y]=this.xy(i),t=J.an?.i==i?clamp(J.an.t*5,0,1):1;this.peca(J.b[i],x,y-(J.li?.l.includes(i)?Math.abs(Math.sin(G.t*8+i))*7:0),c,t<1?t*(1.5-.5*t):1,i==sai)}
    if(J.li){const[a,b]=this.xy(J.li.l[0]),[p,q]=this.xy(J.li.l[2]),k=clamp(J.li.t*3,0,1);g.lineCap='round';for(const[w,co]of[[13,E0],[8,J.li.v>0?'#ffe27a':'#ff8fa0']]){g.strokeStyle=co;g.lineWidth=w;g.beginPath();g.moveTo(E+a,b);g.lineTo(E+mix(a,p,k),mix(b,q,k));g.stroke()}}
    if(!J.demo){vidas(J.vid);if(J.mal)tx('Só 3 peças de cada: a que pisca vai sumir',E,Math.min(H-24,y0+l+40),15,'#fff',4)}lados()},
  demo(){J.riv=['caco','vermelho'];J.b=[1,-1,0,0,1,-1,0,0,1];J.or=[0,1,4,5,8];J.li={l:[0,4,8],v:1,t:1};J.fimR=1}}
});
globalThis.CARRO={corpo:corpoC,roda:JOGOS.carro.roda};
})();
