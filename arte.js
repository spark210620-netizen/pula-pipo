/* Desenho dos personagens e acessórios, tudo vetorial */
const TAU=Math.PI*2;
const mix=(a,b,k)=>a+(b-a)*k, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const _mx=new Map();
const mixc=(a,b,k)=>{k=Math.round(clamp(k,0,1)*32)/32;const id=a+b+k;let r=_mx.get(id);if(!r){const A=hex(a),B=hex(b);r='#'+A.map((v,i)=>Math.round(mix(v,B[i],k)).toString(16).padStart(2,'0')).join('');if(_mx.size>6000)_mx.clear();_mx.set(id,r)}return r};
const disc=(g,x,y,r,f,s,w=1)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const oval=(g,x,y,a,b,f,s,rot=0,w=1)=>{g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const poli=(g,p,f,s,w=1)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};

/* imagens prontas em memória: desenhar uma vez e reusar deixa o jogo leve */
const _sp=new Map();
function sprite(id,w,h,fn,esc=3){
  let c=_sp.get(id);if(c)return c;
  if(_sp.size>500)_sp.clear();
  c=document.createElement('canvas');c.width=Math.ceil(w*esc);c.height=Math.ceil(h*esc);const g=c.getContext('2d');g.scale(esc,esc);g.lineCap=g.lineJoin='round';fn(g,w,h);_sp.set(id,c);return c;
}
const esc=(c,k)=>mixc(c,'#050a30',k), cla=(c,k)=>mixc(c,'#ffffff',k);
/* segmento do brinquedo: esfera sombreada com borda */
const segS=(c,m)=>sprite('s'+c+(m||''),32,32,g=>{
  const q=g.createRadialGradient(11,9,1,16,16,15);q.addColorStop(0,cla(c,m?.85:.55));q.addColorStop(.3,cla(c,m?.25:.12));q.addColorStop(.62,c);q.addColorStop(1,esc(c,m?.62:.5));
  disc(g,16,16,14.6,q,esc(c,.6),1.5);
  g.strokeStyle=esc(c,.5);g.globalAlpha=.13;g.lineWidth=.8;for(let i=-3;i<4;i++){g.beginPath();g.ellipse(16+i*3.6,16,2,13-Math.abs(i)*1.6,0,-1.5,1.5);g.stroke()}
});
function seg(g,x,y,r,a,c,m){const q=r/14.6*16;g.save();g.translate(x,y);g.rotate(a);g.scale(.96,1.06);g.rotate(-a);g.drawImage(segS(c,m),-q,-q,q*2,q*2);g.restore()}

function tons(col,quente){
  const c=col.termo?mixc(col.c,col.termo,quente):col.c, c2=col.termo?mixc(col.c,col.termo,clamp(quente*1.6-.5,0,1)):col.c2||c;
  return{c,c2,m:col.metal,d:esc(c,.48),l:cla(c,.16),h:cla(c,.55),v:col.v||'#ffffff',em:f=>c2==c?c:mixc(c,c2,f)};
}
function volume(g,x,y,rx,ry,k,c=k.c){
  const q=g.createRadialGradient(x-rx*.35,y-ry*.5,1,x,y,rx*1.15);
  q.addColorStop(0,cla(c,k.m?.9:.6));q.addColorStop(.28,cla(c,.14));q.addColorStop(.65,c);q.addColorStop(1,esc(c,.45));return q;
}
function eye(g,x,y,r,k,o){
  if(o.blink){disc(g,x,y,r,k.l,k.d,.8);g.beginPath();g.arc(x,y-r*.25,r*.75,.35,Math.PI-.35);g.strokeStyle=k.d;g.lineWidth=1.8;g.stroke();return}
  disc(g,x,y,r,'#fff',k.d,.8);
  if(o.tonto){g.strokeStyle='#111';g.lineWidth=1.6;for(const s of[-1,1]){g.beginPath();g.moveTo(x-r*.45,y-s*r*.45);g.lineTo(x+r*.45,y+s*r*.45);g.stroke()}return}
  const px=x+(o.lx||0)*r*.3,py=y+(o.ly||0)*r*.3;
  oval(g,px,py,r*.52,r*.6,'#0a0a12');disc(g,px+r*.18,py-r*.25,r*.18,'#fff');disc(g,px-r*.15,py+r*.25,r*.08,'#ffffffaa');
}
/* braço articulado */
function arm(g,x,y,a,curl,n,r,step,k,side,f0=.25){
  const p=[];
  for(let i=0;i<n;i++){p.push([x,y,r,a]);x+=Math.cos(a)*step;y+=Math.sin(a)*step;a+=curl;r*=.93}
  if(side)for(let i=1;i<n;i++){const[X,Y,q,b]=p[i],s=b+side*Math.PI/2,u=X+Math.cos(s)*q*1.1,v=Y+Math.sin(s)*q*1.1;oval(g,u,v,q*.48,q*.44,k.v,'#00104055',b,.8);disc(g,u,v,q*.17,'#00104030')}
  for(let i=n-1;i>=0;i--){const[X,Y,q,b]=p[i];seg(g,X,Y,q,b,k.em(f0+(1-f0)*i/n),k.m)}
  return p[n-1];
}
const sorriso=(g,x,y,r,k,w=2)=>{g.beginPath();g.arc(x,y,r,.3,Math.PI-.3);g.strokeStyle=k.d;g.lineWidth=w;g.stroke()};

/* ---------- correndo ----------
   o.corre={f:fase da passada, ag:0..1 agachado, ar:no ar}. Os pés têm posição certa no chão (y=36) e a perna dobra até eles:
   na corrida sobem um de cada vez, no pulo encolhem, e ao agachar o corpo desce com os joelhos para fora */
const passada=(c,i)=>c.ar?.8:Math.max(0,Math.sin(c.f+i))*(1-c.ag*.65);
function perna(g,k,x,y,X,Y,jx,jy,n,r,f0=.3,lado=0){
  const P=i=>{const q=i/(n-1),u=1-q;return[u*u*x+2*u*q*((x+X)/2+jx)+q*q*X,u*u*y+2*u*q*((y+Y)/2+jy)+q*q*Y]};
  for(let i=n-1;i>=0;i--){const[a,b]=P(i),[c,d]=P(i+.1),t=Math.atan2(d-b,c-a),q=r*(1-i*.045);if(lado&&i){const z=t+lado*Math.PI/2,u=a+Math.cos(z)*q*1.1,v=b+Math.sin(z)*q*1.1;oval(g,u,v,q*.48,q*.44,k.v,'#00104055',t,.8)}seg(g,a,b,q,t,k.em(f0+(1-f0)*i/n),k.m)}
}
/* quanto a cabeça desce ao agachar, para o acessório descer junto */
const DESCE={pipo:17,caco:19,zeca:22,leco:21,lili:21,joca:21};
const ART={
  pipo(g,k,t,o){
    const p=o.p,c=o.corre,dy=c?c.ag*17:0,T=(s,j)=>{
      if(c){const u=passada(c,j*1.9+(s>0?Math.PI:0)),A=c.ag;return perna(g,k,s*[5,10,14,16][j],[8,6,3,0][j]+dy,s*([8,19,30,39][j]+A*[4,6,8,9][j]-u*5),[36,35,32,27][j]+A*[0,1,3,7][j]-u*18,s*([1,4,7,10][j]+A*6+u*5),-4-A*2,8,[7.6,7.4,6.8,6][j],.25,s)}
      const th=[.3,.68,1.05,1.36][j]*(1-.55*p)*(p<0?1+.12*p:1), w=Math.sin(t*5+j*1.3+s)*.035;
      if(o.wave&&s<0&&j==3)return arm(g,-15,2,Math.PI+.25,.3+Math.sin(t*5)*.05,9,7,6,k,-1);
      arm(g,s*[5,10,14,16][j],[8,6,3,0][j],Math.PI/2-s*th,-s*(.13-.13*p)+w,[8,8,8,7][j],[7.6,7.4,6.8,6][j],5.8,k,s);
    };
    /* o.toca: os braços de cima são desenhados por quem toca o instrumento */if(!o.toca){T(-1,3);T(1,3)}T(-1,2);T(1,2);
    if(o.costas){for(const j of[0,1])for(const s of[-1,1])T(s,j);return COSTAS.pipo(g,k,dy)}
    g.save();g.translate(0,dy);oval(g,0,-25,24,21,volume(g,0,-25,24,21,k),k.d);
    g.globalAlpha=.3;oval(g,-15,-30,2,4,k.h,0,.5);oval(g,16,-27,2,4,k.h,0,-.4);oval(g,9,-40,3,1.8,k.h,0,.4);g.globalAlpha=.1;
    g.strokeStyle=k.d;g.lineWidth=.7;for(let i=0;i<5;i++){g.beginPath();g.ellipse(0,-25,24-i*4.5,21-i*4,0,Math.PI,TAU);g.stroke()}g.globalAlpha=1;g.restore();
    T(-1,1);T(1,1);T(-1,0);T(1,0);g.save();g.translate(0,dy);
    const q=g.createLinearGradient(0,-24,0,13);q.addColorStop(0,cla(k.c,.3));q.addColorStop(.6,k.l);q.addColorStop(1,esc(k.c,.18));
    g.beginPath();g.moveTo(-20,-11);g.quadraticCurveTo(-19,4,-9,5);g.quadraticCurveTo(-3,6,0,13);g.quadraticCurveTo(3,6,9,5);g.quadraticCurveTo(19,4,20,-11);g.quadraticCurveTo(18,-23,8,-22);g.quadraticCurveTo(0,-19,-8,-22);g.quadraticCurveTo(-18,-23,-20,-11);g.fillStyle=q;g.fill();g.strokeStyle=k.d;g.lineWidth=.9;g.stroke();
    for(const s of[-1,1]){disc(g,s*9.5,-9,10,volume(g,s*9.5,-9,11,11,k,k.l),k.d,.8);eye(g,s*9.5,-9,8,k,o)}g.restore();
  },
  caco(g,k,t,o){
    const p=o.p,c0=o.corre,A=c0?c0.ag:0,dy=A*12;
    for(const s of[-1,1]){
      if(c0)for(let j=0;j<4;j++){const u=passada(c0,j*2.1+(s>0?Math.PI:0));perna(g,k,s*(17+(j%2)*2),-3+j*3.4+dy,s*([43,39,32,23][j]+A*5-u*3),[23,29,33,36][j]+A*[7,4,2,0][j]-u*10,s*6,-9-A*3,6,4.5,.1)}
      else for(let j=0;j<4;j++){const a=-.55+j*.36+p*(.5-j*.08)+Math.sin(t*6+j*1.5+s)*.05;arm(g,s*(17+(j%2)*2),-3+j*3.4,s>0?a:Math.PI-a,s*.17,6,4.3,5.3,k,0)}
      const u=c0?-.55+Math.sin(c0.f+(s>0?0:Math.PI))*.3*(1-A)-(c0.ar?.4:0)+A*.75:-.55-.35*p+Math.sin(t*4+s)*.06;
      const e=arm(g,s*21,-3+dy,s>0?u:Math.PI-u,-s*.22,4,5,6,k,0);
      g.save();g.translate(e[0]+s*3,e[1]-7);g.scale(s,1);g.rotate(-.25+Math.sin(t*3+s)*.06);
      const c=k.em(.8),ab=.14+.14*Math.max(0,Math.sin(t*3.2+s));
      g.beginPath();g.moveTo(-9,5);g.bezierCurveTo(-15,-8,-9,-22,2,-25);g.bezierCurveTo(-3,-16,-2,-10,1,-5);g.lineTo(7,5);g.quadraticCurveTo(-1,11,-9,5);g.fillStyle=volume(g,-3,-6,13,16,k,c);g.fill();g.strokeStyle=esc(c,.5);g.lineWidth=1;g.stroke();
      g.save();g.translate(4,1);g.rotate(ab);g.beginPath();g.moveTo(-5,1);g.quadraticCurveTo(0,-9,6,-18);g.bezierCurveTo(14,-9,12,2,4,6);g.quadraticCurveTo(-2,7,-5,1);g.fillStyle=volume(g,4,-4,10,12,k,c);g.fill();g.stroke();g.restore();g.restore();
    }
    if(o.costas){g.save();g.translate(0,dy);COSTAS.caco(g,k,A);g.restore();return}
    g.save();g.translate(0,dy);g.beginPath();g.moveTo(-30,-3);g.quadraticCurveTo(-26,-17,-10,-18);g.quadraticCurveTo(0,-20,10,-18);g.quadraticCurveTo(26,-17,30,-3);g.quadraticCurveTo(22,15,0,16);g.quadraticCurveTo(-22,15,-30,-3);
    g.fillStyle=volume(g,0,-2,30,18,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    g.globalAlpha=.4;g.lineWidth=1.3;for(const s of[-1,1]){g.beginPath();g.moveTo(s*5,-17);g.quadraticCurveTo(s*13,-9,s*26,-8);g.stroke();for(let i=0;i<3;i++)disc(g,s*(22-i*3),-3-i*3.5,.9,k.h)}g.globalAlpha=1;
    for(const s of[-1,1]){seg(g,s*12,-18+A*4,4.5,0,k.c,k.m);eye(g,s*12,-25+A*7,7.8,k,o)}
    if(p>.3)oval(g,0,4,5,4,'#5a0f14',k.d);else sorriso(g,0,1+A*3,7.5,k);g.restore();
  },
  zeca(g,k,t,o){
    const p=o.p,pe=(x,y,a)=>{for(let i=-1.5;i<2;i++){const b=a+i*.5,X=x+Math.cos(b)*9,Y=y+Math.sin(b)*9;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=esc(k.c,.12);g.lineWidth=3;g.stroke();seg(g,X,Y,2.7,0,k.em(1),k.m)}seg(g,x,y,3.6,0,k.em(.9),k.m)};
    const c0=o.corre,A=c0?c0.ag:0;
    for(const s of[-1,1]){ // pernas
      if(c0){const u=passada(c0,s>0?Math.PI:0),X=s*(16+A*11-u*2),Y=35-u*14;perna(g,k,s*13,10+A*12,X,Y,s*(9+A*13+u*6),-3-A*9,5,6.4);pezinho(g,k,X,Y+1,Math.PI/2-s*.35);
        const w=Math.sin(c0.f+(s>0?0:Math.PI))*(1-A),a=s*(29-A*12),b=mix(c0.ar?-14:12-w*13,35,A);perna(g,k,s*15,-1+A*13,a,b,s*6,2,5,4.6);pezinho(g,k,a,b,A>.5||w<0?Math.PI/2-s*.3:-Math.PI/2+s*.7);continue}
      const a=p>0?Math.PI/2-s*.35:Math.PI/2-s*(.95+.25*-p),c=p>0?s*.03:s*.34;
      const e=arm(g,s*13,10,a,c,5,6.6-.6,6,k,0);pe(e[0],e[1]+3,Math.PI/2-s*(p>0?.1:.5));
      if(o.toca)continue;const b=p<-.1?-.5-.2*Math.sin(t*8):.75-p*.2,f=arm(g,s*15,-1,s>0?b:Math.PI-b,s*(p<-.1?-.1:.22),5,4.6,5.6,k,0);pe(f[0],f[1],p<-.1?(s>0?-.6:Math.PI+.6):Math.PI/2-s*.5);
    }
    if(o.costas){g.save();g.translate(0,A*13);COSTAS.zeca(g,k,A);g.restore();return}
    g.save();g.translate(0,A*13);oval(g,0,4,18,15,volume(g,0,4,18,16,k,k.em(.5)),k.d);
    oval(g,0,8,12,9,cla(k.c,.35)+'');g.translate(0,A*9);
    oval(g,0,-14,25,14.5,volume(g,0,-15,25,16,k),k.d);
    for(const s of[-1,1]){disc(g,s*13.5,-26,9.6,volume(g,s*13.5,-26,10,10,k,k.l),k.d,.9);eye(g,s*13.5,-26.5,7.6,k,o);disc(g,s*3,-17,.9,k.d);oval(g,s*18,-9,3,2,'#ff8fae88')}
    if(p>.35){oval(g,0,-8,9,5,'#6a1024',k.d);oval(g,0,-5.5,5,2.4,'#ff7d96')}
    else{g.beginPath();g.moveTo(-17,-12);g.quadraticCurveTo(0,0,17,-12);g.strokeStyle=k.d;g.lineWidth=2;g.stroke()}g.restore();
  }
};
/* répteis: vistos de cima, escalando */
const reptil=q=>(g,k,t,o)=>{
  if(o.topo){q.cabeca(g,k,o,t);return}
  const p=o.p,w=Math.sin(t*5)*.09;
  const c=o.corre,A=c?c.ag:0,Yc=i=>mix(-7+i*7,11+i*4,A);
  const rabo=()=>{const r=c?arm(g,0,18+A*5,.58-A*.34+Math.sin(c.f)*.16,-.13+Math.sin(c.f-1)*.05,q.rabo,q.rg||8.4,5.6,k,0,.5):arm(g,0,18,Math.PI/2+w*2,w*1.6+(o.wave?.15:.06*Math.sin(t*3)),q.rabo,q.rg||8.4,6,k,0,.5);
  q.ponta?.(g,k,r)};if(!o.costas)rabo();
  if(c)for(const s of[-1,1]){
    const u=passada(c,s>0?Math.PI:0),X=s*(12+A*12-u),Y=34-u*14;perna(g,k,s*8,17+A*9,X,Y,s*(5+A*12+u*6),-2-A*8,5,5.4,.55);q.pata(g,k,X,Y,Math.PI/2-s*.35);
    const w=Math.sin(c.f+(s>0?0:Math.PI))*(1-A),a=s*(25-A*5),b=mix(c.ar?-20:7-w*13,34,A);perna(g,k,s*10,-4+A*18,a,b,s*(4+A*6),3-A*4,4,4.8,.6);q.pata(g,k,a,b,A>.5||w<0?Math.PI/2-s*.4:-Math.PI/2+s*.8);
  }else for(const s of[-1,1])for(const y of o.toca?[15]:[-5,15]){
    const a=(y<0?-.5:.5)-p*.35+Math.sin(t*6+y)*.05,e=arm(g,s*10,y,s>0?a:Math.PI-a,s*(y<0?-.22:.22),4,4.8,5.6,k,0,.6);
    q.pata(g,k,e[0]+s*3,e[1],s>0?(y<0?-.5:.5):Math.PI-(y<0?-.5:.5));
  }
  for(let i=4;i>=0;i--){const y=Yc(i),rx=(q.larg||13)-Math.abs(i-1.5)*1,x=Math.sin(t*5+i)*.8;q.lado?.(g,k,x,y,rx);oval(g,x,y,rx,7,volume(g,x,y,rx,8,k,k.em(i/9)),k.d)}
  for(let i=0;i<5;i++)q.costas(g,k,Yc(i),i);if(o.costas)rabo();
  g.save();if(c){g.translate(0,A*21-A*2);g.scale(1,1-A*.12);g.rotate(Math.sin(c.f)*.045*(1-A))}o.costas?COSTAS[o.costas](g,k):q.cabeca(g,k,o,t);g.restore();
};
const dedos=(n,l,r)=>(g,k,x,y,a)=>{for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*(2.6/n);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(b)*l,y+Math.sin(b)*l);g.strokeStyle=esc(k.em(1),.1);g.lineWidth=r*1.7;g.lineCap='round';g.stroke();seg(g,x+Math.cos(b)*l,y+Math.sin(b)*l,r,0,k.em(1),k.m)}seg(g,x,y,3.8,0,k.em(.9),k.m)};
const espinho=(g,x,y,a,l,k)=>{g.save();g.translate(x,y);g.rotate(a);poli(g,[[-2.6,1],[0,-l],[2.6,1]],cla(k.c,.28),k.d,.6);g.restore()};
ART.leco=reptil({rabo:11,pata:dedos(4,6,1.7),
  lado(g,k,x,y,rx){for(const s of[-1,1])espinho(g,x+s*(rx-1),y,s*1.35,6,k)},
  costas(g,k,y){for(const x of[-5,0,5])espinho(g,x,y+2,0,x?4.5:7,k)},
  ponta(g,k,e){espinho(g,e[0],e[1],e[3]+Math.PI/2,9,k)},
  cabeca(g,k,o){
    for(const s of[-1,1])for(let i=0;i<4;i++)espinho(g,s*(15-i*1.2),-13-i*4.5,s*(1.9-i*.28),8-i,k);
    g.beginPath();g.moveTo(-17,-15);g.quadraticCurveTo(-15,-31,-4,-44);g.quadraticCurveTo(0,-47,4,-44);g.quadraticCurveTo(15,-31,17,-15);g.quadraticCurveTo(0,-5,-17,-15);g.fillStyle=volume(g,0,-25,18,20,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    for(const[x,y]of[[-4,-14],[0,-16],[4,-14],[0,-34],[-3,-31],[3,-31]])espinho(g,x,y,0,3.6,k);
    for(const s of[-1,1]){disc(g,s*2,-41,.9,k.d);disc(g,s*10,-24,8,k.l,k.d,.8);eye(g,s*10,-24,6.8,k,o)}}});
ART.lili=reptil({rabo:8,rg:9,larg:13.5,pata:dedos(5,8,2.3),
  costas(){},
  cabeca(g,k,o){
    g.beginPath();g.moveTo(-19,-20);g.bezierCurveTo(-20,-35,-9,-49,0,-50);g.bezierCurveTo(9,-49,20,-35,19,-20);g.bezierCurveTo(14,-5,-14,-5,-19,-20);g.fillStyle=volume(g,0,-27,21,22,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    for(const s of[-1,1]){oval(g,s*11,-27,8.6,10.2,k.l,k.d,s*.35,.8);eye(g,s*11,-27,7.8,k,o);disc(g,s*2.2,-46,.9,k.d);if(!o.ac)oval(g,s*12,-13.5,3.4,2.2,'#ff8fae99')}}});
ART.joca=reptil({rabo:10,rg:9,larg:15,pata:dedos(3,5,2),
  costas(g,k,y){for(const s of[-1,1]){seg(g,s*4,y,2.7,0,cla(k.c,.1),k.m);seg(g,s*9.5,y,2,0,cla(k.c,.1),k.m)}},
  cabeca(g,k,o,t){
    const ab=o.morde?Math.abs(Math.sin(t*14))*6:0;
    g.beginPath();g.ellipse(0,-50,10+ab*.4,7+ab*.3,0,0,TAU);g.fillStyle='#7a1830';g.fill();
    for(const s of[-1,1])for(let i=0;i<4;i++)poli(g,[[s*(10+ab*.3),-32-i*6],[s*(14.5+ab*.3),-34-i*6],[s*(10+ab*.3),-37-i*6]],'#fff');
    g.beginPath();g.moveTo(-17,-14);g.quadraticCurveTo(-18,-27,-12,-31);g.lineTo(-11.5,-50);g.bezierCurveTo(-11,-62,11,-62,11.5,-50);g.lineTo(12,-31);g.quadraticCurveTo(18,-27,17,-14);g.quadraticCurveTo(0,-5,-17,-14);g.fillStyle=volume(g,0,-32,18,28,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    for(const s of[-1,1]){seg(g,s*4.5,-54,2.8,0,k.l,k.m);disc(g,s*4.5,-54.6,1,k.d);for(let i=0;i<3;i++)seg(g,s*4,-36-i*5,1.5,0,k.l,k.m);disc(g,s*10,-24,8.6,volume(g,s*10,-24,9,9,k,k.l),k.d,.8);eye(g,s*10,-24,7.2,k,o)}}});

/* onde o acessório encaixa: t = base do chapéu no alto da cabeça [x,y,escala], o = olhos [dx,y,raio],
   c = capacete [x,y,rx,ry], i = focinho para cima: o topo da cabeça fica atrás dos olhos, então tudo entra virado,
   f = fones [dx,y] de quem tem focinho comprido (a alça passa por trás) */
const ENC={pipo:{t:[0,-43,1],o:[9.5,-9,8],c:[0,-26,31,34]},caco:{t:[0,-37,.95],o:[12,-25,7.8],c:[0,-16,40,34]},zeca:{t:[0,-38,.95],o:[13.5,-26.5,7.6],c:[0,-20,35,27]},leco:{i:1,t:[0,-13,.8],o:[10,-24,6.8],c:[0,-28,27,27],f:[17,-22]},lili:{i:1,t:[0,-13,.86],o:[11,-27,7.8],c:[0,-29,28,28],f:[20,-25]},joca:{i:1,t:[0,-12,.86],o:[10,-24,7.2],c:[0,-36,27,34],f:[18,-22]}};
const VEST={
  capitao(g){g.beginPath();g.moveTo(-17,0);g.bezierCurveTo(-32,-12,-22,-25,0,-25);g.bezierCurveTo(22,-25,32,-12,17,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#8fa3c4';g.lineWidth=1.3;g.stroke();g.beginPath();g.roundRect(-18,-6,36,8,2);g.fillStyle='#17306b';g.fill();g.beginPath();g.ellipse(0,3,20,4.5,0,0,Math.PI);g.fillStyle='#0c1838';g.fill();disc(g,0,-12,6,'#ffd257','#a8700a',1);g.strokeStyle='#17306b';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-16);g.lineTo(0,-8.5);g.moveTo(-3,-10.5);g.quadraticCurveTo(0,-7,3,-10.5);g.stroke()},
  conchas(g){g.strokeStyle='#ffe3b0';g.lineWidth=5;g.beginPath();g.moveTo(-20,2);g.quadraticCurveTo(0,-5,20,2);g.stroke();for(const[x,y,r,c,a]of[[-17,-3,7,'#ffb0c8',-.5],[17,-3,7,'#ffb0c8',.5],[-9,-7,9,'#ffe0a8',-.25],[9,-7,9,'#ffe0a8',.25],[0,-9,12,'#ff8fb0',0]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,r*.6);g.arc(0,-r*.1,r,Math.PI*.9,TAU+.1*Math.PI);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=esc(c,.35);g.lineWidth=1.1;g.stroke();for(const q of[-.55,0,.55]){g.beginPath();g.moveTo(0,r*.5);g.lineTo(q*r,-r*.9);g.stroke()}g.restore()}disc(g,0,-1,3.2,'#fff','#b8a0c0',.8)},
  elmo(g){for(const s of[-1,1]){g.beginPath();g.moveTo(s*15,-6);g.bezierCurveTo(s*30,-4,s*33,-20,s*27,-32);g.bezierCurveTo(s*25,-20,s*20,-16,s*13,-15);g.closePath();g.fillStyle='#fff3d6';g.fill();g.strokeStyle='#a88b5c';g.lineWidth=1.2;g.stroke()}g.beginPath();g.arc(0,2,18,Math.PI,TAU);g.closePath();g.fillStyle='#aab4c8';g.fill();g.strokeStyle='#4a5470';g.lineWidth=1.4;g.stroke();g.beginPath();g.roundRect(-19,-3,38,6,2);g.fillStyle='#d9a026';g.fill();g.stroke();g.fillStyle='#d9a026';g.fillRect(-2.5,-16,5,14);for(const x of[-13,13,0])disc(g,x,0,1.6,'#fff3c0')},
  antenas(g,o){g.strokeStyle='#ff6fb0';g.lineWidth=4.5;g.beginPath();g.moveTo(-17,3);g.quadraticCurveTo(0,-8,17,3);g.stroke();for(const s of[-1,1]){g.strokeStyle='#c9c9e8';g.lineWidth=2.2;g.beginPath();g.moveTo(s*8,-2);g.quadraticCurveTo(s*8,-16,s*16,-24);g.stroke();g.save();g.translate(s*17,-27);g.rotate(s*.25);g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2,r=i%2?4.5:10;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle='#ffe04a';g.fill();g.strokeStyle='#b98500';g.lineWidth=1.3;g.lineJoin='round';g.stroke();g.restore()}},
  explorador(g){oval(g,0,1,30,7,'#b98a4c','#5f3f18',0,1.3);g.beginPath();g.moveTo(-17,0);g.bezierCurveTo(-18,-22,-10,-24,-4,-20);g.quadraticCurveTo(0,-17,4,-20);g.bezierCurveTo(10,-24,18,-22,17,0);g.closePath();g.fillStyle='#c99a5a';g.fill();g.stroke();g.beginPath();g.moveTo(-17.5,-7);g.quadraticCurveTo(0,-2,17.5,-7);g.lineTo(17,0);g.quadraticCurveTo(0,4,-17,0);g.closePath();g.fillStyle='#5a3418';g.fill();poli(g,[[12,-5],[19,-22],[21,-8]],'#ff6b3a','#8a2f10',1)},
  regia(g){oval(g,0,-1,28,8,'#4fae3f','#245f1c',0,1.4);poli(g,[[0,-1],[22,3],[14,6]],'#245f1c');g.strokeStyle='#8ed15a';g.lineWidth=1.3;for(const a of[-22,-12,2,12]){g.beginPath();g.moveTo(0,-1);g.lineTo(a,-5);g.stroke()}for(const[a,c]of[[-1,'#ff8fc0'],[1,'#ff8fc0'],[-.5,'#ffb0d4'],[.5,'#ffb0d4'],[0,'#ffd0e6']]){g.save();g.translate(-4,-6);g.rotate(a);oval(g,0,-8,4.5,10,c,'#c24f8a',0,1);g.restore()}disc(g,-4,-7,3.6,'#ffd93b')},
  cartola(g){oval(g,0,1,26,6,'#1d2050','#0a0c26',0,1.2);g.beginPath();g.moveTo(-15,0);g.lineTo(-18,-31);g.lineTo(18,-31);g.lineTo(15,0);g.closePath();g.fillStyle='#2a2e78';g.fill();g.stroke();oval(g,0,-31,18,4,'#3b40a0','#0a0c26',0,1);g.fillStyle='#ffd257';g.beginPath();g.moveTo(-15.8,-9);g.lineTo(15.8,-9);g.lineTo(15,-1);g.lineTo(-15,-1);g.fill();for(const[x,y]of[[-8,-22],[7,-25],[2,-15]])disc(g,x,y,1.6,'#ffe9a0');disc(g,10,-5,3.5,'#fff')},
  plumas(g){[[-.95,'#35d0c0',27],[.95,'#35d0c0',27],[-.6,'#ffd24a',33],[.6,'#ffd24a',33],[-.28,'#ff4f8b',38],[.28,'#ff4f8b',38],[0,'#8f5bd0',42]].forEach(([a,c,l])=>{g.save();g.rotate(a);oval(g,0,-l*.55,6.5,l*.5,c,esc(c,.35),0,1.1);g.strokeStyle='#ffffff88';g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l*.9);g.stroke();g.restore()});g.beginPath();g.moveTo(-19,4);g.quadraticCurveTo(0,-13,19,4);g.quadraticCurveTo(0,-3,-19,4);g.fillStyle='#ffd257';g.fill();g.strokeStyle='#a8700a';g.lineWidth=1.2;g.stroke();disc(g,0,-4,3.6,'#ff4f6d','#8a1030',1)},
  orelhas(g){for(const s of[-1,1]){g.save();g.translate(s*9,0);g.rotate(s*.18);oval(g,0,-20,7.5,21,'#fff','#b9a9c4',0,1.3);oval(g,0,-18,3.8,15,'#ffb0cc');g.restore()}g.strokeStyle='#ffd0e0';g.lineWidth=4.5;g.beginPath();g.moveTo(-18,3);g.quadraticCurveTo(0,-7,18,3);g.stroke()},
  palha(g){oval(g,0,1,30,7.5,'#e8c05a','#8a6214',0,1.3);g.strokeStyle='#8a6214';g.lineWidth=1;for(let i=-5;i<6;i++){g.beginPath();g.moveTo(i*5.6,4+Math.cos(i*.3)*3);g.lineTo(i*6.2,9+Math.cos(i*.3)*3);g.stroke()}g.beginPath();g.moveTo(-15,0);g.bezierCurveTo(-16,-24,16,-24,15,0);g.closePath();g.fillStyle='#f2d072';g.fill();g.lineWidth=1.3;g.stroke();g.beginPath();g.moveTo(-15.5,-6);g.quadraticCurveTo(0,-1,15.5,-6);g.lineTo(15,0);g.quadraticCurveTo(0,4,-15,0);g.fillStyle='#e0383e';g.fill();poli(g,[[3,-15],[11,-14],[10,-7],[2,-8]],'#4fb8ff','#1f5a8a',1)},
  helice(g,o){g.save();g.beginPath();g.arc(0,2,18,Math.PI,TAU);g.closePath();g.clip();['#ff5f6d','#ffd24a','#4fb8ff','#5fd07a'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(-18+i*9,-18,9,22)});g.restore();g.beginPath();g.arc(0,2,18,Math.PI,TAU);g.closePath();g.strokeStyle='#26305a';g.lineWidth=1.3;g.stroke();g.fillStyle='#26305a';g.fillRect(-1.2,-24,2.4,8);const k=typeof G=='object'?Math.cos(G.t*14):1;for(const s of[-1,1])oval(g,s*9*k,-25,Math.abs(9*k)+1,3.2,s>0?'#ff5f6d':'#ffd24a','#26305a',0,1);disc(g,0,-25,2.6,'#26305a')},
  bruxa(g){oval(g,0,1,30,7,'#3b2266','#170a30',0,1.3);g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(-8,-18,-3,-34);g.quadraticCurveTo(4,-42,15,-37);g.quadraticCurveTo(7,-32,8,-25);g.quadraticCurveTo(11,-10,16,0);g.closePath();g.fillStyle='#4f2f8a';g.fill();g.stroke();g.beginPath();g.moveTo(-15.5,-2);g.lineTo(-12,-9);g.quadraticCurveTo(0,-5,13,-9);g.lineTo(15.5,-2);g.quadraticCurveTo(0,3,-15.5,-2);g.fillStyle='#ff8a1f';g.fill();g.strokeStyle='#ffe27a';g.lineWidth=2;g.strokeRect(-4,-7.5,8,7)},
  gorro(g){g.beginPath();g.moveTo(-17,0);g.bezierCurveTo(-15,-26,2,-36,20,-24);g.quadraticCurveTo(27,-18,25,-10);g.quadraticCurveTo(18,-18,13,-16);g.quadraticCurveTo(16,-8,17,0);g.closePath();g.fillStyle='#e0383e';g.fill();g.strokeStyle='#8a141c';g.lineWidth=1.3;g.stroke();disc(g,25,-8,6,'#fff','#b9c8dc',1.2);g.beginPath();g.roundRect(-20,-4,40,9,4.5);g.fillStyle='#fff';g.fill();g.strokeStyle='#b9c8dc';g.stroke()},
  laco(g){for(const s of[-1,1]){g.beginPath();g.moveTo(0,-4);g.bezierCurveTo(s*8,-18,s*22,-14,s*17,-3);g.bezierCurveTo(s*18,6,s*7,4,0,-4);g.fillStyle='#ff4f8b';g.fill();g.strokeStyle='#a81652';g.lineWidth=1.2;g.stroke()}disc(g,0,-4,4.5,'#ff86b0','#a81652',1.2)},
  festa(g){poli(g,[[-14,3],[0,-34],[14,3]],'#ffcf2e','#b06a00',1.2);g.save();g.beginPath();g.moveTo(-14,3);g.lineTo(0,-34);g.lineTo(14,3);g.clip();g.strokeStyle='#ff4f6d';g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-16,-2-i*10);g.lineTo(16,-9-i*10);g.stroke()}g.restore();disc(g,0,-35,5,'#4fd0ff','#1670a8',1)},
  bone(g){g.beginPath();g.arc(0,2,18,Math.PI,TAU);g.closePath();g.fillStyle='#7c4ff0';g.fill();g.strokeStyle='#34168a';g.lineWidth=1.2;g.stroke();g.beginPath();g.ellipse(13,2,18,4.5,.08,0,TAU);g.fillStyle='#5a31c4';g.fill();g.stroke();disc(g,0,-16,2.4,'#fff');g.beginPath();g.moveTo(-7,-7);g.lineTo(7,-12);g.lineTo(7,-6);g.lineTo(-6,-3);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(1,-5,5,.1,2.9);g.fill()},
  flor(g){for(let i=0;i<6;i++){const a=i/6*TAU;oval(g,10+Math.cos(a)*7,-5+Math.sin(a)*7,5.5,4.2,'#ff8ad0','#b83486',a)}disc(g,10,-5,4.5,'#ffd93b','#b98500')},
  pirata(g){g.beginPath();g.moveTo(-27,3);g.quadraticCurveTo(-20,-10,-14,-10);g.quadraticCurveTo(0,-34,14,-10);g.quadraticCurveTo(20,-10,27,3);g.quadraticCurveTo(0,-7,-27,3);g.fillStyle='#23242e';g.fill();g.strokeStyle='#ffd257';g.lineWidth=2;g.stroke();disc(g,0,-14,4.5,'#fff');g.fillStyle='#fff';g.fillRect(-2.5,-11,5,3);disc(g,-1.7,-14.5,1.2,'#23242e');disc(g,1.7,-14.5,1.2,'#23242e')},
  coroa(g){poli(g,[[-17,3],[-20,-17],[-9,-8],[0,-23],[9,-8],[20,-17],[17,3]],'#ffd02e','#a86a00',1.4);g.fillStyle='#f0a800';g.fillRect(-17,-1,34,4);for(const[x,y,c]of[[-20,-18,'#ff4f6d'],[0,-24,'#4fb8ff'],[20,-18,'#ff4f6d'],[0,-5,'#ff4f6d'],[-9,-3,'#4fd06a'],[9,-3,'#4fd06a']])disc(g,x,y,2.6,c,'#a86a00',.7)},
  fone(g,o,e){if(e.f){const[x,y]=e.f;g.strokeStyle='#22242e';g.lineWidth=3.6;g.beginPath();g.ellipse(0,y+4,x,13,0,0,Math.PI);g.stroke();for(const s of[-1,1]){oval(g,s*x,y,4.6,7.6,'#ff5d3b','#8a230d');oval(g,s*x,y,2.3,4.6,'#ffb09c')}return}g.strokeStyle='#22242e';g.lineWidth=5;g.beginPath();g.ellipse(0,12,25,24,0,Math.PI,TAU);g.stroke();for(const s of[-1,1]){oval(g,s*25,14,6,10,'#ff5d3b','#8a230d');oval(g,s*25,14,3,6,'#ffb09c')}},
  astro(g,o,e){const[,cy,rx,ry]=e.c;oval(g,0,cy,rx,ry,'#cfeaff2e','#eef6ff',0,3.5);g.globalAlpha=.7;oval(g,-15,cy-ry*.45,4,8,'#fff',0,.6);g.globalAlpha=1},
  oculos(g,o,e){const[dx,y,r]=e.o;g.strokeStyle='#15151c';g.lineWidth=2.4;g.beginPath();g.moveTo(-dx-r,y-3);g.lineTo(dx+r,y-3);g.stroke();for(const s of[-1,1]){g.beginPath();g.roundRect(s*dx-r*1.05,y-r*.700,r*2.1,r*1.6,[2,2,r*.8,r*.8]);g.fillStyle='#15151cf0';g.fill();g.beginPath();g.moveTo(s*dx-r*.6,y+r*.3);g.lineTo(s*dx-r*.1,y-r*.5);g.strokeStyle='#ffffff99';g.lineWidth=1.6;g.stroke()}},
  mergulho(g,o,e){const[dx,y,r]=e.o;g.beginPath();g.roundRect(-dx-r*1.3,y-r*1.25,dx*2+r*2.6,r*2.5,r);g.fillStyle='#9fe8ff3d';g.fill();g.strokeStyle='#ff7a1a';g.lineWidth=3;g.stroke();g.beginPath();g.moveTo(dx+r*1.7,y+r);g.lineTo(dx+r*1.8,y-r*2.7);g.strokeStyle='#ffd02e';g.lineWidth=3.6;g.stroke()}
};
const NOSOLHOS={oculos:1,mergulho:1,astro:1};
function veste(g,ch,ac,o){
  const f=VEST[ac],e=o.topo&&ENCT[ch]||o.frente&&ENCF[ch]||ENC[ch];if(!f)return;
  g.save();if(!NOSOLHOS[ac]&&!(ac=='fone'&&e.f)){const q=e.t;g.translate(q[0],q[1]);if(e.i)g.rotate(Math.PI);g.scale(q[2],q[2])}else if(e.i&&(ac=='oculos'||ac=='mergulho')){g.translate(0,2*e.o[1]);g.scale(1,-1)}f(g,o,e);g.restore();
}
/* ---------- de costas, correndo para dentro da tela (Corre, Leco!) ----------
   o.costas: sem rosto; dos olhos só aparece o calombo de trás. Nos répteis o rabo vem por cima do corpo, na nossa direção */
const calombo=(g,k,x,y,r)=>{disc(g,x,y,r,volume(g,x,y,r*1.1,r*1.1,k,k.l),k.d,.9)};
const COSTAS={
  pipo(g,k,dy){
    g.save();g.translate(0,dy);for(const s of[-1,1])calombo(g,k,s*19,-17,7.5);
    oval(g,0,-2,17,13,volume(g,0,-4,18,14,k,k.em(.2)),k.d);oval(g,0,-24,25,22,volume(g,0,-25,25,22,k),k.d);
    g.globalAlpha=.16;g.strokeStyle=k.d;g.lineWidth=1;for(let i=0;i<5;i++){g.beginPath();g.ellipse(0,-24,24-i*5,21-i*.6,0,0,TAU);g.stroke()}
    g.globalAlpha=.3;oval(g,-13,-34,3,4.6,k.h,0,.6);for(const[x,y,r]of[[9,-37,2.6],[15,-28,2],[4,-30,1.7],[-6,-14,2],[11,-15,1.6]])oval(g,x,y,r,r*.85,k.h);g.globalAlpha=1;g.restore();
  },
  caco(g,k,A){
    for(const s of[-1,1]){calombo(g,k,s*12,-25+A*7,7.8);seg(g,s*12,-17+A*4,4.5,0,k.c,k.m)}
    g.beginPath();g.moveTo(-30,-3);g.quadraticCurveTo(-26,-18,-10,-19);g.quadraticCurveTo(0,-21,10,-19);g.quadraticCurveTo(26,-18,30,-3);g.quadraticCurveTo(22,15,0,16);g.quadraticCurveTo(-22,15,-30,-3);g.fillStyle=volume(g,0,-4,30,18,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    g.globalAlpha=.45;g.lineWidth=1.4;g.beginPath();g.moveTo(-9,-13);g.quadraticCurveTo(-3,-3,-8,9);g.moveTo(9,-13);g.quadraticCurveTo(3,-3,8,9);g.moveTo(-20,8);g.quadraticCurveTo(0,13,20,8);g.stroke();
    for(const s of[-1,1])for(let i=0;i<3;i++)disc(g,s*(22-i*3.4),-2-i*3.8,1.1,k.h);disc(g,0,-9,1.3,k.h);disc(g,0,-3,1.3,k.h);g.globalAlpha=1;
  },
  zeca(g,k,A){
    g.save();g.translate(0,A*9);for(const s of[-1,1])calombo(g,k,s*13.5,-26,9.6);oval(g,0,-14,25,14.5,volume(g,0,-15,25,16,k),k.d);g.restore();
    oval(g,0,3,19,17,volume(g,0,1,19,18,k,k.em(.4)),k.d);
    g.globalAlpha=.4;g.strokeStyle=k.d;g.lineWidth=1.3;for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-10);g.quadraticCurveTo(s*10,3,s*5,15);g.stroke()}g.globalAlpha=.5;for(const[x,y,r]of[[0,-6,2.4],[-1,3,2],[1,11,1.6],[-14,-17+A*9,2],[14,-17+A*9,2],[5,-20+A*9,1.6]])disc(g,x,y,r,k.d);g.globalAlpha=1;
  },
  leco(g,k){
    g.beginPath();g.moveTo(-10,-30);g.quadraticCurveTo(-5,-43,0,-44);g.quadraticCurveTo(5,-43,10,-30);g.fillStyle=volume(g,0,-36,11,10,k,k.em(.1));g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    for(const s of[-1,1]){calombo(g,k,s*11.5,-29,7.4);for(let i=0;i<4;i++)espinho(g,s*(15.5-i*.6),-12-i*4.4,s*(1.9-i*.28),8-i,k)}
    oval(g,0,-21,16.5,13.5,volume(g,0,-22,17,15,k),k.d);for(let i=0;i<4;i++)espinho(g,0,-27+i*6,0,9-i*.6,k);for(const s of[-1,1])for(const[x,y]of[[7,-25],[9,-17]])espinho(g,s*x,y,s*.3,4,k);
  },
  lili(g,k){
    g.beginPath();g.moveTo(-13,-30);g.bezierCurveTo(-10,-46,10,-46,13,-30);g.fillStyle=volume(g,0,-36,13,11,k,k.em(.1));g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    for(const s of[-1,1])calombo(g,k,s*12.5,-29,8.6);oval(g,0,-20,18.5,14.5,volume(g,0,-21,19,16,k),k.d);
    g.globalAlpha=.35;for(const[x,y,r]of[[-7,-25,2],[6,-27,1.6],[0,-19,2.2],[9,-17,1.7],[-9,-15,1.6]])disc(g,x,y,r,k.h);g.globalAlpha=1;
  },
  joca(g,k){
    g.beginPath();g.moveTo(-11,-28);g.lineTo(-10.5,-44);g.bezierCurveTo(-10,-53,10,-53,10.5,-44);g.lineTo(11,-28);g.fillStyle=volume(g,0,-40,12,14,k,k.em(.1));g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();for(const s of[-1,1]){seg(g,s*4.5,-46.5,2.7,0,k.l,k.m);for(let i=0;i<2;i++)seg(g,s*4,-37-i*4.4,1.5,0,k.l,k.m);calombo(g,k,s*11.5,-28,8.2)}
    oval(g,0,-20,17.5,13.5,volume(g,0,-21,18,15,k),k.d);for(const s of[-1,1])for(let i=0;i<3;i++){seg(g,s*4.4,-27+i*6,2.7,0,cla(k.c,.1),k.m);seg(g,s*10.5,-24+i*5.5,2,0,cla(k.c,.1),k.m)}
  }
};
/* acessórios vistos por trás: t = chapéu, o = [meia largura da cabeça, y dos olhos], c = capacete */
const ENCC={pipo:{t:[0,-43,1],o:[24,-19],c:[0,-26,31,34]},caco:{t:[0,-33,.95],o:[20,-25],c:[0,-16,40,34]},zeca:{t:[0,-33,.95],o:[23,-21],c:[0,-20,35,27]},leco:{t:[0,-31,.8],o:[17.5,-24],c:[0,-26,27,27]},lili:{t:[0,-31,.86],o:[19.5,-24],c:[0,-26,28,28]},joca:{t:[0,-30,.86],o:[18.5,-24],c:[0,-30,28,31]}};
const VTRAS={
  bone(g){g.beginPath();g.arc(0,2,18,Math.PI,TAU);g.closePath();g.fillStyle='#7c4ff0';g.fill();g.strokeStyle='#34168a';g.lineWidth=1.2;g.stroke();g.beginPath();g.arc(0,2,7,Math.PI,TAU);g.fillStyle='#34168a';g.fill();g.fillStyle='#5a31c4';g.fillRect(-18,-1,36,4);disc(g,0,-16,2.4,'#fff')},
  pirata(g){g.beginPath();g.moveTo(-27,3);g.quadraticCurveTo(-20,-10,-14,-10);g.quadraticCurveTo(0,-34,14,-10);g.quadraticCurveTo(20,-10,27,3);g.quadraticCurveTo(0,-7,-27,3);g.fillStyle='#23242e';g.fill();g.strokeStyle='#ffd257';g.lineWidth=2;g.stroke()},
  capitao(g){g.beginPath();g.moveTo(-17,0);g.bezierCurveTo(-32,-12,-22,-25,0,-25);g.bezierCurveTo(22,-25,32,-12,17,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#8fa3c4';g.lineWidth=1.3;g.stroke();g.beginPath();g.roundRect(-18,-6,36,8,2);g.fillStyle='#17306b';g.fill()},
  oculos(g,o,[w,y]){g.strokeStyle='#15151c';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.moveTo(s*(w+1),y-3);g.lineTo(s*(w-3),y-2);g.quadraticCurveTo(s*(w-6),y,s*(w-6),y+5);g.stroke()}},
  mergulho(g,o,[w,y]){g.strokeStyle='#ff7a1a';g.lineWidth=4.5;g.beginPath();g.moveTo(-w,y-1);g.quadraticCurveTo(0,y+5,w,y-1);g.stroke();g.strokeStyle='#ffd02e';g.lineWidth=3.6;g.beginPath();g.moveTo(w+2,y+6);g.lineTo(w+3,y-22);g.stroke()}
};
function vesteCostas(g,ch,ac,o){const e=ENCC[ch],f=VTRAS[ac]||VEST[ac];if(!f)return;g.save();if(NOSOLHOS[ac])f(g,o,ac=='astro'?e:e.o);else{g.translate(e.t[0],e.t[1]);g.scale(e.t[2],e.t[2]);f(g,o,e)}g.restore()}
/* ---------- nadando deitado, de lado, com a cabeça para a direita ----------
   Cada um tem o seu desenho de perfil. Com o.cima, os répteis continuam vistos de cima. p>0 = dando a braçada */
const pezinho=(g,k,x,y,a)=>{for(let i=-1.5;i<2;i++){const b=a+i*.45,X=x+Math.cos(b)*9,Y=y+Math.sin(b)*9;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=esc(k.c,.12);g.lineWidth=3;g.stroke();seg(g,X,Y,2.7,0,k.em(1),k.m)}seg(g,x,y,3.6,0,k.em(.9),k.m)};
const garra=(g,k,x,y,rot,ab,z)=>{const c=k.em(.8);g.save();g.translate(x,y);g.rotate(rot);g.scale(z,z);g.beginPath();g.moveTo(-9,5);g.bezierCurveTo(-15,-8,-9,-22,2,-25);g.bezierCurveTo(-3,-16,-2,-10,1,-5);g.lineTo(7,5);g.quadraticCurveTo(-1,11,-9,5);g.fillStyle=volume(g,-3,-6,13,16,k,c);g.fill();g.strokeStyle=esc(c,.5);g.lineWidth=1;g.stroke();
  g.translate(4,1);g.rotate(ab);g.beginPath();g.moveTo(-5,1);g.quadraticCurveTo(0,-9,6,-18);g.bezierCurveTo(14,-9,12,2,4,6);g.quadraticCurveTo(-2,7,-5,1);g.fillStyle=volume(g,4,-4,10,12,k,c);g.fill();g.stroke();g.restore()};
const NADO={
  pipo(g,k,t,o){
    const p=Math.max(0,o.p),T=(y,j,f)=>arm(g,f?-6:-2,y,Math.PI-y*.03*(1-p*.8)+Math.sin(t*7+j)*.1,(y>0?.05:-.05)*(1-p*1.2)+Math.sin(t*7+j*1.1)*.05,9,7.2,6,k,f?0:y>2?-1:1);
    for(const[y,j]of[[-13,0],[-5,2],[4,4],[12,6]])T(y,j,1);
    oval(g,15,-3,25,22,volume(g,15,-3,25,22,k),k.d);
    g.globalAlpha=.3;oval(g,3,-15,4,2,k.h,0,-.6);oval(g,13,-20,3,1.8,k.h);oval(g,-3,-5,2,3.4,k.h);g.globalAlpha=1;
    for(const[y,j]of[[-8,1],[1,3],[9,5],[15,7]])T(y,j);
    g.beginPath();g.moveTo(-9,-13);g.quadraticCurveTo(7,-16,10,-4);g.quadraticCurveTo(13,10,24,15);g.quadraticCurveTo(8,24,-5,17);g.quadraticCurveTo(-13,3,-9,-13);g.fillStyle=volume(g,2,1,18,20,k,k.l);g.fill();
    disc(g,33,-7,8.4,volume(g,33,-7,9,9,k,k.l),k.d,.8);eye(g,33.5,-7,6.9,k,o);disc(g,18,-5,10.4,volume(g,18,-5,11,11,k,k.l),k.d,.8);eye(g,18.5,-5,8.4,k,o);sorriso(g,29,6,5,k,1.9);
  },
  caco(g,k,t,o){
    const p=Math.max(0,o.p),ab=.14+.16*Math.max(0,Math.sin(t*4));
    for(let j=0;j<4;j++)arm(g,-14+j*6,-4,Math.PI+.35+j*.12+Math.sin(t*9+j*1.3)*.16,.1,6,3.9,5.2,k,0);
    let e=arm(g,20,-4,-.3-.2*p,.06,4,4.6,5.6,k,0);garra(g,k,e[0]+5,e[1]-1,1.15-.2*p,ab,.86);
    for(const[x,y]of[[22,-14],[9,-16]])seg(g,x,y,4.3,0,k.c,k.m);
    g.beginPath();g.moveTo(-28,-1);g.quadraticCurveTo(-24,-16,-4,-18);g.quadraticCurveTo(20,-19,29,-4);g.quadraticCurveTo(30,8,12,14);g.quadraticCurveTo(-18,18,-28,-1);g.fillStyle=volume(g,2,-3,30,18,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
    g.globalAlpha=.4;g.lineWidth=1.3;g.beginPath();g.moveTo(-3,-17);g.quadraticCurveTo(-5,-8,-22,-6);g.stroke();for(let i=0;i<3;i++)disc(g,-19+i*4,-4-i*3.5,.9,k.h);g.globalAlpha=1;
    for(let j=0;j<4;j++)arm(g,-15+j*6.5,8+(j%2),Math.PI-.35-j*.14+Math.sin(t*9+j*1.3+2)*.18,-.1,6,4.3,5.3,k,0);
    e=arm(g,19,6,.28-.3*p,-.08,4,5,6,k,0);garra(g,k,e[0]+6,e[1]+1,1.75-.3*p,ab,1);
    eye(g,23,-22,7,k,o);eye(g,9.5,-23.5,8,k,o);sorriso(g,20,-2,5.5,k);
  },
  zeca(g,k,t,o){
    const s=o.p>0?Math.min(1,o.p*1.6):-.5+Math.sin(t*5)*.25,q=Math.max(0,s);
    const perna=(x,y,l,f)=>{const a=Math.PI-l*(.85-.75*q),e=arm(g,x,y,a,l*(.2-.2*q)*1.3,6,6.4,6,k,0,f);pezinho(g,k,e[0]-2,e[1],Math.PI-l*.1)};
    perna(-20,-2,-1,.5);{const f=arm(g,8,4,.5+1.9*q,.12,5,4.3,5.4,k,0);pezinho(g,k,f[0],f[1],.7+1.9*q)}
    g.save();g.rotate(.04);oval(g,-7,3,24,14,volume(g,-7,1,24,16,k,k.em(.5)),k.d);oval(g,-5,9,17,6.5,cla(k.c,.35));g.restore();
    perna(-20,7,1,.25);
    disc(g,28,-16,8.4,volume(g,28,-16,9,9,k,k.l),k.d,.9);
    oval(g,17,-3,22,15,volume(g,17,-5,22,17,k),k.d);
    disc(g,12,-16,9.8,volume(g,12,-16,10,10,k,k.l),k.d,.9);eye(g,29,-16.5,6.8,k,o);eye(g,12.5,-16.5,7.8,k,o);disc(g,35,-6,.9,k.d);oval(g,11,1,3.4,2.2,'#ff8fae88');
    g.beginPath();g.moveTo(9,-2);g.quadraticCurveTo(24,10,38,-1);g.strokeStyle=k.d;g.lineWidth=2;g.stroke();
    {const f=arm(g,4,10,.75+1.9*q,.12,5,4.8,5.6,k,0);pezinho(g,k,f[0],f[1],.9+1.9*q)}
  }
};
/* Leco, Lili e Joca de perfil: costas em cima, barriga embaixo, rabo para trás e patas remando */
const PERFIL={};
const perfil=q=>(g,k,t,o)=>{
  const p=Math.max(0,o.p),pe=(x,y,j,f)=>{const a=Math.PI/2+.32+Math.sin(t*6+j)*.3*(1-p)+p*.95,e=arm(g,x,y,a,f?.1:.14,4,f?4.3:5,5.6,k,0,f?.75:.5);q.pata(g,k,e[0],e[1]+1.5,a-.55+p*.5)};
  pe(12,5,0,1);pe(-17,5,2.2,1);
  const r=arm(g,-20,0,Math.PI+.06+Math.sin(t*5)*.1,-.035+Math.sin(t*5-1)*.07,q.rabo,q.rg||9,6,k,0,.5);q.ponta?.(g,k,r);
  const Y=i=>1+Math.sin(t*5+i*.7)*.7,A=i=>q.alt-Math.abs(i-2)*1.1;
  for(let i=0;i<5;i++)q.costas?.(g,k,11-i*8.5,Y(i)-A(i),i);
  for(let i=4;i>=0;i--){const x=11-i*8.5,y=Y(i),h=A(i);oval(g,x,y,8.4,h,volume(g,x+1,y-2,10,h+2,k,k.em(i/9)),k.d);g.globalAlpha=.55;oval(g,x+.5,y+h*.56,5.6,h*.34,cla(k.c,.45));g.globalAlpha=1;q.pele?.(g,k,x,y,h)}
  g.save();g.rotate(Math.sin(t*5)*.03);q.cabeca(g,k,o,t,p);g.restore();
  pe(8,9,3.1);pe(-20,8,5.2);
};
const olhoP=(g,k,o,x,y,r)=>{disc(g,x,y,r*1.2,volume(g,x,y,r*1.25,r*1.25,k,k.l),k.d,.9);eye(g,x+.5,y-.3,r,k,o)};
const pelePerfil=(g,k,x,y)=>{g.fillStyle=volume(g,x,y,26,20,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke()};
NADO.leco=perfil(PERFIL.leco={rabo:11,rg:8.6,alt:12.5,pata:dedos(4,6,1.7),
  costas(g,k,x,y,i){for(const d of[-3,2])espinho(g,x+d,y+3,-.28,i<4?9:7,k)},
  pele(g,k,x,y){for(const[a,b]of[[-2,-5],[2,-1]])espinho(g,x+a,y+b,-1.9,3.6,k)},
  ponta(g,k,e){espinho(g,e[0],e[1],e[3]+Math.PI/2,9,k)},
  cabeca(g,k,o){for(let i=0;i<4;i++)espinho(g,9+i*5.5,-13-Math.sin(i*1.05)*3.4,-.62+i*.16,10-i*1.1,k);
    olhoP(g,k,o,35,-12,5.9);
    g.beginPath();g.moveTo(8,8);g.quadraticCurveTo(5,-12,19,-16);g.quadraticCurveTo(33,-18,43,-7);g.quadraticCurveTo(54,-3,52,2.5);g.quadraticCurveTo(47,10,32,12);g.quadraticCurveTo(17,15,8,8);pelePerfil(g,k,29,-3);
    for(let i=0;i<3;i++)espinho(g,10+i*4,9-i*.4,-2.2,5.5,k);g.beginPath();g.moveTo(50.5,3);g.quadraticCurveTo(38,8,26,2.5);g.strokeStyle=k.d;g.lineWidth=1.9;g.stroke();disc(g,48.5,-2.3,1,k.d);olhoP(g,k,o,22.5,-9,7.1)}});
NADO.lili=perfil(PERFIL.lili={rabo:9,rg:9,alt:12,pata:dedos(5,8,2.3),
  cabeca(g,k,o){olhoP(g,k,o,36,-13,7);
    g.beginPath();g.moveTo(8,7);g.bezierCurveTo(4,-14,18,-18,29,-16);g.bezierCurveTo(44,-14,54,-7,53,1);g.bezierCurveTo(51,12,34,15,22,14);g.quadraticCurveTo(12,13,8,7);pelePerfil(g,k,30,-2);
    oval(g,30,5.6,3.6,2.2,'#ff8fae99');disc(g,49.5,-3,1,k.d);g.beginPath();g.moveTo(51,3);g.quadraticCurveTo(43,10,35,5);g.strokeStyle=k.d;g.lineWidth=1.9;g.stroke();olhoP(g,k,o,22.5,-10.5,8.2)}});
NADO.joca=perfil(PERFIL.joca={rabo:11,rg:9.4,alt:13.5,pata:dedos(3,5,2),
  costas(g,k,x,y){for(const d of[-3.6,2])seg(g,x+d,y+1.6,3.8,0,cla(k.c,.1),k.m)},
  pele(g,k,x,y){seg(g,x+1,y-4,2.3,0,cla(k.c,.1),k.m);seg(g,x-2,y+1.5,1.8,0,cla(k.c,.1),k.m)},
  cabeca(g,k,o,t,p){const ab=o.morde?Math.abs(Math.sin(t*14))*.3:.05+p*.1;olhoP(g,k,o,32,-15,6.3);
    g.save();g.translate(20,5);g.rotate(ab);g.beginPath();g.moveTo(-9,-3);g.lineTo(42,-2.5);g.quadraticCurveTo(48,1,42,5);g.quadraticCurveTo(16,11,-6,8);g.closePath();g.fillStyle=volume(g,16,0,30,10,k,k.em(.3));g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();for(let i=0;i<4;i++)poli(g,[[17+i*6.5,-2],[19.4+i*6.5,-6.5],[21.8+i*6.5,-2]],'#fff',k.d,.5);g.restore();
    for(let i=0;i<5;i++)poli(g,[[32+i*6,2],[34.5+i*6,7],[37+i*6,2]],'#fff',k.d,.5);
    g.beginPath();g.moveTo(8,8);g.quadraticCurveTo(4,-13,18,-16);g.quadraticCurveTo(31,-17,36,-8);g.lineTo(56,-8.5);g.bezierCurveTo(68,-9,68,3,58,3.5);g.lineTo(34,4);g.quadraticCurveTo(18,13,8,8);pelePerfil(g,k,32,-4);
    seg(g,58.5,-8,3.2,0,k.l,k.m);disc(g,59.3,-8.8,1,k.d);for(let i=0;i<3;i++)seg(g,40+i*5,-6.4,1.6,0,k.l,k.m);olhoP(g,k,o,20.5,-12,7.5)}});
/* encaixe dos acessórios nadando: t = chapéu [x,y,escala,giro], o = olhos [meio x,dx,y,raio], c = capacete [x,y,rx,ry], f = fone [x,y da orelha, altura da alça] */
const ENCN={pipo:{t:[9,-22,.9,-.16],o:[26,7.6,-6,8],c:[16,-3,32,30],f:[2,-3,-25]},caco:{t:[-6,-16,.85,-.12],o:[16.4,6.9,-23,7.5],c:[6,-9,42,34],f:[-8,-4,-19]},zeca:{t:[-1,-14,.85,-.3],o:[21,8.4,-16.5,7.4],c:[17,-8,32,27],f:[-1,-2,-17]},leco:{t:[11,-15,.72,-.22],o:[28.5,6.6,-10,6.9],c:[28,-3,33,26],f:[10,-1,-17]},lili:{t:[11,-15,.76,-.2],o:[29,7,-11.5,7.8],c:[29,-2,32,27],f:[10,-1,-18]},joca:{t:[9,-16,.76,-.2],o:[26.5,6.4,-13,7.1],c:[34,-4,40,27],f:[9,-2,-18]}};
function vesteNado(g,ch,ac,o){
  const f=VEST[ac],e=ENCN[ch];if(!f)return;g.save();
  if(ac=='fone'){const[x,y,h]=e.f;g.strokeStyle='#22242e';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-1,h+2,x+9,h);g.stroke();oval(g,x,y,7.5,10,'#ff5d3b','#8a230d');oval(g,x,y,4,6,'#ffb09c')}
  else if(ac=='astro'){g.translate(e.c[0],0);f(g,o,{c:[0,e.c[1],e.c[2],e.c[3]]})}
  else if(NOSOLHOS[ac]){g.translate(e.o[0],0);f(g,o,{o:e.o.slice(1)})}
  else{const q=e.t;g.translate(q[0],q[1]);g.rotate(q[3]);g.scale(q[2],q[2]);f(g,o,e)}g.restore();
}
/* ---------- visto de cima, apontando para cima: só a cabeça (o corpo é a corrente de gomos do Estica, Lili!) ---------- */
const ENCT={pipo:{i:1,t:[0,-10,.9],o:[10.5,-33,8.4],c:[0,-22,31,31],f:[25,-24]},caco:{i:1,t:[0,-12,.9],o:[11,-38,7.8],c:[0,-22,38,32],f:[31,-20]},zeca:{i:1,t:[0,-12,.86],o:[14,-31,8],c:[0,-23,32,28],f:[24,-20]}};
const TOPO={
  pipo(g,k,t,o){oval(g,0,-22,26,25,volume(g,0,-20,26,25,k),k.d);g.globalAlpha=.3;oval(g,-12,-9,3,4.4,k.h,0,.5);oval(g,-4,-4,2,3,k.h);oval(g,11,-8,2.4,3.6,k.h,0,-.4);g.globalAlpha=1;for(const s of[-1,1]){disc(g,s*10.5,-33,10.4,volume(g,s*10.5,-33,11,11,k,k.l),k.d,.8);eye(g,s*10.5,-33.5,8.4,k,o)}},
  caco(g,k,t,o){for(const s of[-1,1]){const e=arm(g,s*24,-24,s>0?-.75:Math.PI+.75,s*-.16,4,4.8,5.6,k,0);g.save();g.translate(e[0],e[1]-3);g.scale(s,1);garra(g,k,0,0,.1,.12+.16*Math.max(0,Math.sin(t*4+s)),.95);g.restore();seg(g,s*11,-33,4.5,0,k.c,k.m)}
    oval(g,0,-18,32,20,volume(g,0,-18,32,20,k),k.d);g.globalAlpha=.4;g.strokeStyle=k.d;g.lineWidth=1.4;g.beginPath();g.arc(0,-30,20,.5,Math.PI-.5);g.stroke();g.globalAlpha=1;for(const s of[-1,1])eye(g,s*11,-38,7.8,k,o)},
  zeca(g,k,t,o){oval(g,0,-22,25,19,volume(g,0,-20,25,20,k),k.d);g.beginPath();g.moveTo(-15,-38);g.quadraticCurveTo(0,-46,15,-38);g.strokeStyle=k.d;g.lineWidth=2;g.stroke();for(const s of[-1,1]){disc(g,s*14,-30,10,volume(g,s*14,-30,10,10,k,k.l),k.d,.9);eye(g,s*14,-31,8,k,o);disc(g,s*3,-38.5,.9,k.d)}}
};
/* ---------- de frente, em pé: barriga e rosto virados para a câmera, para quem tem focinho comprido (banda do show e rostos do Trio) ---------- */
const ENCF={leco:{t:[0,-38,.86],o:[10.5,-31,7],c:[0,-24,30,27]},lili:{t:[0,-41,.9],o:[12.5,-31,8.2],c:[0,-25,31,29]},joca:{t:[0,-42,.84],o:[10.5,-36,7.2],c:[0,-26,30,30]}};
const deFrente=q=>(g,k,t,o)=>{const cr=mixc(cla(k.c,.62),'#fff3cf',.45),b=o.canta||0;
  const e=arm(g,7,27,.5+Math.sin(t*2)*.08,-.2,q.rabo,7.4,7.2,k,0,.35);q.ponta?.(g,k,e);
  for(const s of[-1,1]){for(let i=0;i<3;i++)seg(g,s*(9+i*2.6),25+i*5.4,5.6-i*.3,0,k.em(.4+i*.15),k.m);q.pata(g,k,s*16,40,s>0?.55:Math.PI-.55);
    if(!o.toca){const f=arm(g,s*13,-3,s>0?.8:Math.PI-.8,s*.16,5,4.6,5.4,k,0);q.pata(g,k,f[0]+s*2,f[1]+3,Math.PI/2)}}
  for(let i=4;i>=0;i--){const y=-5+i*7.6,rx=q.larg-Math.abs(i-2.2)*.9;q.lado?.(g,k,0,y,rx);oval(g,0,y,rx,7,volume(g,0,y,rx,8,k,k.em(i/9)),k.d);oval(g,0,y+.6,rx*.64,5.4,cr,esc(cr,.22),0,.9)}
  q.cabeca(g,k,o,t,b,cr)};
/* boca na ponta do focinho; abre quando a estrela canta */
const bocaF=(g,k,y,l,b)=>{if(b>.12){g.beginPath();g.moveTo(-l,y-1);g.quadraticCurveTo(0,y+3,l,y-1);g.quadraticCurveTo(l*.7,y+4+b*9,0,y+4+b*9);g.quadraticCurveTo(-l*.7,y+4+b*9,-l,y-1);g.fillStyle='#7a1830';g.fill();g.strokeStyle=k.d;g.lineWidth=1.5;g.stroke();oval(g,0,y+2.5+b*6,l*.42,1+b*2,'#ff7d96')}else{g.beginPath();g.moveTo(-l,y-1);g.quadraticCurveTo(0,y+6,l,y-1);g.strokeStyle=k.d;g.lineWidth=2;g.stroke()}};
const FRENTE={
  leco:deFrente({rabo:8,larg:14,pata:dedos(4,6,1.7),lado(g,k,x,y,rx){for(const s of[-1,1])espinho(g,x+s*(rx-1),y,s*1.35,6,k)},ponta(g,k,e){espinho(g,e[0],e[1],e[3]+Math.PI/2,9,k)},
    cabeca(g,k,o,t,b,cr){for(let i=-4;i<5;i++){if(o.ac&&Math.abs(i)<3)continue;const a=i*.36;espinho(g,Math.sin(a)*20,-24-Math.cos(a)*15,a,10-Math.abs(i)*.6,k)}
      oval(g,0,-23,21,17,volume(g,0,-24,21,18,k),k.d,0,1.1);oval(g,0,-15.5,14.5,9.6,volume(g,0,-17,15,11,k,k.l),k.d,0,.9);for(const s of[-1,1]){disc(g,s*3.2,-20.5,1.1,k.d);espinho(g,s*17,-17,s*2,5,k);disc(g,s*10.5,-31,8.2,k.l,k.d,.8);eye(g,s*10.5,-31,7,k,o)}bocaF(g,k,-13.5,8.5,b)}}),
  lili:deFrente({rabo:8,larg:14,pata:dedos(5,8,2.3),
    cabeca(g,k,o,t,b){g.beginPath();g.moveTo(-23,-21);g.bezierCurveTo(-23,-36,-12,-42,0,-42);g.bezierCurveTo(12,-42,23,-36,23,-21);g.bezierCurveTo(22,-8,10,-5,0,-5);g.bezierCurveTo(-10,-5,-22,-8,-23,-21);g.fillStyle=volume(g,0,-25,23,20,k);g.fill();g.strokeStyle=k.d;g.lineWidth=1.1;g.stroke();
      for(const s of[-1,1]){disc(g,s*12.5,-31,9.8,k.l,k.d,.8);eye(g,s*12.5,-31,8.2,k,o);disc(g,s*2.6,-20.5,1,k.d);oval(g,s*16,-17,3.6,2.3,'#ff8fae99')}bocaF(g,k,-14,10.5,b)}}),
  joca:deFrente({rabo:9,larg:15.5,pata:dedos(3,5,2),
    cabeca(g,k,o,t,b){oval(g,0,-25,20,15,volume(g,0,-26,20,16,k),k.d,0,1.1);for(const s of[-1,1]){disc(g,s*10.5,-36,8.8,volume(g,s*10.5,-36,9,9,k,k.l),k.d,.8);eye(g,s*10.5,-36,7.2,k,o);seg(g,s*17.5,-27,2.6,0,k.l,k.m)}
      /* queixo desce quando canta; os dentes ficam para fora, dos dois lados do focinho */
      const q=b>.12?b*8:0;oval(g,0,-11+q,16,7.5,volume(g,0,-11+q,16,8,k,k.em(.35)),k.d,0,1.1);if(q){oval(g,0,-10.5+q*.45,14,4+q*.6,'#7a1830',k.d);oval(g,0,-8.5+q*.8,7,2+q*.15,'#ff7d96')}
      oval(g,0,-18,18.5,10.5,volume(g,0,-20,19,12,k,k.l),k.d,0,1.1);for(const s of[-1,1]){for(const[x,y]of[[15,-12.4],[10,-9.6],[5,-8.2]])poli(g,[[s*x-2.3,y-.8],[s*x,y+4.6],[s*x+2.3,y-.8]],'#fff',k.d,.6);seg(g,s*5.4,-25.5,3.3,0,k.l,k.m);disc(g,s*5.4,-25.8,1.2,k.d)}}})
};
/* desenha um personagem completo */
function boneco(g,ch,cor,x,y,s,t,o){
  const col=CHARS[ch].cores[cor],n=o.noite||0;
  g.save();g.translate(x,y);g.scale(s,s);
  if(col.brilha&&n>.05){const a=g.createRadialGradient(0,-6,8,0,-6,85);a.addColorStop(0,col.brilha+'dd');a.addColorStop(1,col.brilha+'00');g.globalAlpha=n;g.fillStyle=a;g.fillRect(-90,-96,180,180);g.globalAlpha=1}
  if(o.rot)g.rotate(o.rot);
  g.scale(o.sx||1,o.sy||1);g.lineCap=g.lineJoin='round';
  const k=tons(col.brilha&&n?{...col,c:mixc(col.c,col.brilha,n*.7)}:col,o.quente??(.5+.5*Math.sin(t*1.5)));
  if(o.topo&&TOPO[ch]){TOPO[ch](g,k,t,o);if(o.ac)veste(g,ch,o.ac,o)}
  else if(o.frente&&FRENTE[ch]){FRENTE[ch](g,k,t,o);if(o.ac)veste(g,ch,o.ac,o)}
  else if(o.nado&&NADO[ch]&&!(o.cima&&ENC[ch].i)){NADO[ch](g,k,t,o);if(o.ac)vesteNado(g,ch,o.ac,o)}
  else{if(o.nado){g.rotate(Math.PI/2);o={...o,lx:o.ly||0,ly:-(o.lx||0)}}if(o.costas)o={...o,costas:ch};ART[ch](g,k,t,o);if(o.ac){if(o.corre)g.translate(0,DESCE[ch]*o.corre.ag);(o.costas?vesteCostas:veste)(g,ch,o.ac,o)}}g.restore();
}
function retrato(cv,ch,cor,s=1,ac){
  const g=cv.getContext('2d'),u=cv.width/114*s;g.clearRect(0,0,cv.width,cv.height);
  const rep=ch=='leco'||ch=='lili'||ch=='joca';
  boneco(g,ch,cor,cv.width/2,cv.height*(ch=='pipo'?.6:ch=='joca'?.6:.57),u*(rep?.84:ch=='caco'?.88:1),1,{p:0,wave:ch!='caco'&&ch!='zeca',lx:.2,ly:0,noite:0,ac});
}
