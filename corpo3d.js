/* Personagens com volume: cada gomo tem lugar em três dimensões, então o corpo vira de verdade, mostrando a frente no meio da volta.
   Eixos do modelo: x = para a frente, y = para baixo, z = para o lado. giro 0 = olhando para a direita, PI/2 = para nós, PI = para a esquerda.
   incl = mergulho (positivo desce). Usado no Cresce, Joca! */
function boneco3(g,ch,cor,X0,Y0,s,t,o){
  const col=CHARS[ch].cores[cor],k=tons(col,.5+.5*Math.sin(t*1.5)),cy=Math.cos(o.giro),sy=Math.sin(o.giro),cp=Math.cos(o.incl),sp=Math.sin(o.incl),p=Math.max(0,o.p||0),L=[];
  const V=(x,y,z)=>{const a=x*cp-y*sp;return[a*cy-z*sy,x*sp+y*cp,a*sy+z*cy]};
  const poe=(d,f)=>L.push([d,f]);
  /* sombra de um elipsoide na tela: meia-largura, meia-altura e a elipse inclinada exata */
  const AX=[V(1,0,0),V(0,1,0),V(0,0,1)];
  const proj=(x,y,z,a,b,c)=>{const q=V(x,y,z),r=[a*a,b*b,c*c];let m=0,n=0,w=0;AX.forEach((u,i)=>{m+=r[i]*u[0]*u[0];n+=r[i]*u[1]*u[1];w+=r[i]*u[0]*u[1]});const h=(m+n)/2,e=Math.hypot((m-n)/2,w);return{X:q[0],Y:q[1],D:q[2],l:Math.sqrt(h+e),c:Math.sqrt(Math.max(1,h-e)),a:Math.atan2(w,(m-n)/2)/2,bx:Math.sqrt(m),by:Math.sqrt(n)}};
  const elip=(x,y,z,a,b,c,cr=k.c,bias=0,traco=k.d,alfa=1)=>{const e=proj(x,y,z,a,b,c);poe(e.D+bias,()=>{g.globalAlpha=alfa;oval(g,e.X,e.Y,e.l,e.c,volume(g,e.X,e.Y,Math.max(e.bx,e.by*.85),e.by,k,cr),traco,e.a);g.globalAlpha=1})};
  const gomo=(x,y,z,r,f=1,bias=0,cr)=>{const q=V(x,y,z);poe(q[2]+bias,()=>seg(g,q[0],q[1],r,0,cr||k.em(f),k.m))};
  const ponto=(x,y,z,r,c,bias=0,ach=1)=>{const q=V(x,y,z);poe(q[2]+bias,()=>oval(g,q[0],q[1],r,r*ach,c))};
  const espeto=(x,y,z,u,v,w,l,bias=0,lg=2.6,cr)=>{const a=V(x,y,z),b=V(x+u*l,y+v*l,z+w*l),h=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2,c=Math.cos(h)*lg,d=Math.sin(h)*lg;poe(a[2]+bias,()=>poli(g,[[a[0]-c,a[1]-d],[b[0],b[1]],[a[0]+c,a[1]+d]],cr||cla(k.c,.28),k.d,.6))};
  /* linha colada na superfície: só aparece a parte virada para nós */
  const linha=(P,w,bias)=>{const Q=P.map(([x,y,z,nx,nz])=>{const v=V(x,y,z),n=V(nx,0,nz);return[v[0],v[1],v[2],n[2]]});poe(Math.max(...Q.map(q=>q[2]))+bias,()=>{g.strokeStyle=k.d;g.lineWidth=w;g.beginPath();let on=0;for(const q of Q){if(q[3]>-.12){on?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);on=1}else on=0}g.stroke()})};
  /* focinho: uma corrente de elipsoides com um contorno só */
  const bloco=(E,bias=0,cr=k.c)=>{const Q=E.map(e=>proj(...e)),x0=Math.min(...Q.map(q=>q.X-q.bx)),x1=Math.max(...Q.map(q=>q.X+q.bx)),y0=Math.min(...Q.map(q=>q.Y-q.by)),y1=Math.max(...Q.map(q=>q.Y+q.by)),f=Q[Q.length-1],fr=clamp((f.D-Q[0].D)/Math.hypot(E[E.length-1][0]-E[0][0],1),0,1);
    poe(Q[0].D+bias,()=>{for(const q of Q)oval(g,q.X,q.Y,q.l+1,q.c+1,k.d,null,q.a);const c=volume(g,(x0+x1)/2,(y0+y1)/2,Math.max(x1-x0,y1-y0)/2+3,Math.min(x1-x0,y1-y0)/2+5,k,cr);for(const q of Q)oval(g,q.X,q.Y,q.l,q.c,c,null,q.a);
      g.globalAlpha=fr;oval(g,f.X,f.Y,f.l,f.c,volume(g,f.X,f.Y,f.bx*1.25,f.by*1.25,k,cla(cr,.08)),esc(cr,.25),f.a,1);g.globalAlpha=1})};
  const corrente=(a,b,n,cai=1)=>Array.from({length:n},(_,i)=>{const q=i/(n-1),r=Math.min(1,q*cai);return[mix(a[0],b[0],q),mix(a[1],b[1],q),0,mix(a[2],b[2],r),mix(a[3],b[3],r),mix(a[4],b[4],r)]});
  /* membro de gomos: dir(i) devolve a direção de cada um */
  const membro=(x,y,z,n,r,ps,dir,f0=.25)=>{for(let i=0;i<n;i++){gomo(x,y,z,r,f0+(1-f0)*i/n);const[u,v,w]=dir(i),m=ps/Math.hypot(u,v,w);x+=u*m;y+=v*m;z+=w*m;r*=.94}return[x,y,z]};
  const dedos3=(P,u,v,a,n,l,r,ab=2.6)=>{const c=V(...P);gomo(...P,3.8,.9,.5);for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*(ab/n),x=l*Math.cos(b),y=l*Math.sin(b),q=[P[0]+u[0]*x+v[0]*y,P[1]+u[1]*x+v[1]*y,P[2]+u[2]*x+v[2]*y],e=V(...q);poe(Math.min(c[2],e[2])-.1,()=>{g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(e[0],e[1]);g.strokeStyle=esc(k.em(1),.1);g.lineWidth=r*1.6;g.stroke()});gomo(...q,r)}};
  const olhos=(x,y,z,r,base=1.2)=>{const E=[-1,1].map(s=>{const q=V(x,y,s*z),n=V(.75,0,s*.3),m=Math.hypot(n[0],n[1],n[2]+.8);return{X:q[0],Y:q[1],D:q[2],lx:n[0]/m*1.15,ly:n[1]/m*1.15}});for(const e of E)poe(e.D+r*1.15,()=>{disc(g,e.X,e.Y,r*base,volume(g,e.X,e.Y,r*1.25,r*1.25,k,k.l),k.d,.9);eye(g,e.X,e.Y,r,k,{lx:e.lx,ly:e.ly,blink:o.blink})});return{E,r}};
  /* boca aberta: buraco escuro com a língua, na frente do rosto. o.boca vai de 0 a 1 */
  const B=clamp(o.boca||0,0,1),bocao=(x,y,a,b,c,bias)=>{if(B<.06)return;elip(x,y+b*B*.35,0,a,1.5+b*B,c,'#5c1026',bias,k.d);elip(x+a*.12,y+b*B*.95,0,a*.72,1+b*B*.38,c*.66,'#ff7d96',bias+.2,null)};
  let H,O; /* H = cabeça [x,y,rx,ry,rz], chapéu [x,y,escala] */
  if(ch=='pipo'){
    /* tentáculos nascem embaixo da cabeça, arqueiam para trás e a pontinha enrola; comendo, os da frente avançam */
    for(let j=0;j<8;j++){const a=(j+.5)/8*TAU,ca=Math.cos(a),sa=Math.sin(a),fr=Math.max(0,ca),pg=p*fr;let r=8,x=3+11*ca,y=11,z=13*sa;for(let i=0;i<11;i++){gomo(x,y,z,r,.2+.8*i/11);if(i>1&&i<10)ponto(x-r*.1,y+r*.5,z+sa*r*.55,r*.3,k.l,.35);
      const u=i/10,w=Math.sin(t*5.5+j*1.9-i*.55)*(.12+u*.42),h=mix(1.15,2.95+(j%2)*.35,Math.min(1,u*1.5))-fr*.35*(1-u)+w-pg*mix(.5,2.5,u)+(u>.62?(u-.62)*(j%2?3.2:-2.4):0),m=r*.82,l=sa*mix(.95,.3,u);const n=Math.hypot(1,l);x+=Math.cos(h)*m/n;y+=Math.sin(h)*m/n;z+=l*m/n+Math.cos(t*4+j*2.1-i*.5)*u*.9;r*=.925}}
    elip(4,-3,0,20,17,20,k.em(.15),-1);elip(8,-10,0,26,25,25);for(const[a,b,r]of[[.9,-.95,2.6],[-.9,-.85,2.3],[2.3,-.5,3.2],[-2.2,-.7,3],[1.75,-.75,2],[-1.7,-.35,2.2],[2.75,-.05,2.6]])ponto(8+26*Math.cos(a)*Math.cos(b)*.96,-10+25*Math.sin(b)*.96,25*Math.sin(a)*Math.cos(b)*.96,r,k.h+'77',3,.8);
    O=olhos(25,-10,11.2,8.8);H={c:[8,-10,26,25,25],t:[1,-32,.95]};for(const s of[-1,1]){const n=V(.55,0,s*.85);if(n[2]>.1)ponto(8+25*.66,1.5,s*18.6,3.8,'#ff8fae99',5,.68)}
    bocao(25,3.5,8,10,9.5,7);if(B<.3)linha(Array.from({length:9},(_,i)=>{const a=(i-4)*.13;return[8+25*Math.cos(a)*.93,2.6-Math.abs(i-4)**2*.24,24*Math.sin(a)*.94,Math.cos(a),Math.sin(a)]}),2,6);
  }else if(ch=='caco'){
    for(const s of[-1,1]){for(let j=0;j<4;j++)membro(-15+j*7,5,s*19,6,4.4,5.3,i=>[(j-1.5)*.16+Math.sin(t*9+j*1.3+s)*.28,-.15+i*.3,s*(1-i*.1)],0);
      const e=membro(15,4,s*24,4,5,6,i=>[1,-.1-p*.25,s*(.95-i*.3)],0),q=V(...e),v=V(1,-.5,0),/* garras: abrem perto da comida e fecham de uma vez */ab=o.garra!=null?o.garra*.95-.06:.14+.16*Math.max(0,Math.sin(t*4+s))+p*.25;poe(q[2]+4,()=>garra(g,k,q[0],q[1]-2,Math.atan2(v[0],-v[1]),ab,o.garra!=null?1.18:.95))}
    elip(0,-2,0,25,17,28);for(const s of[-1,1]){gomo(16,-16,s*9.5,4.4,0,2);for(let i=0;i<3;i++)ponto(-4+i*6,-13+i*1.2,s*(20-i*2),1.1,k.h+'88',6)}
    O=olhos(18,-24,10,7.8,1);H={c:[2,-8,34,30,34],t:[-3,-18,.85]};
    bocao(20,2,6.5,6,9,9);if(B<.3)linha(Array.from({length:9},(_,i)=>{const a=(i-4)*.13;return[25*Math.cos(a)*.98,2-Math.abs(i-4)**2*.2,28*Math.sin(a)*.98,Math.cos(a),Math.sin(a)]}),2,8);
  }else if(ch=='zeca'){
    const q=p>0?p:.18+.18*Math.sin(t*5);
    for(const s of[-1,1]){let a=.95-.8*q;const e=membro(-22,4,s*9,6,6.4,6,()=>{a-=.17*(1-q);return[-Math.cos(a),.1,s*Math.sin(a)]},.25);dedos3(e,[-1,0,0],[0,.5,s*.85],.1,4,9,2.7,2);
      const f=membro(6,8,s*13,5,4.8,5.6,i=>{const b=.75+1.7*q+i*.12;return[Math.cos(b),Math.sin(b),s*.45]},.25);dedos3(f,[.5,.85,0],[.8,-.4,s*.4],0,4,8,2.5,2)}
    elip(-8,2,0,24,15.5,18,k.em(.5));elip(-6,7,0,19,11.5,14.5,cla(k.c,.35),.6,null);elip(17,-3,0,22,15.5,21.5,k.c,2);
    O=olhos(19,-16,12,7.7,1.25);H={c:[17,-7,30,26,28],t:[3,-16,.85]};
    bocao(26.5,2.5,13,10,17.5,10);if(B<.25)linha(Array.from({length:17},(_,i)=>{const a=(i-8)*.17;return[17+22*Math.cos(a)*.99,4.5-Math.abs(i-8)**1.7*.24,21.5*Math.sin(a)*.99,Math.cos(a),Math.sin(a)]}),2,9);
    for(const s of[-1,1]){ponto(37.5,-7,s*3,.95,k.d,3);ponto(26,2.5,s*18.5,2.8,'#ff8fae88',4,.7)}
  }else{
    const Q={leco:{n:11,r:8.6,h:12.5,d:[4,6,1.8],c:[22,-3,15,13.5,15],f:[46,1.5,5.5,5.5,6.5],o:[25,-10.5,11,6.9]},lili:{n:9,r:9,h:12,d:[5,8,2.3],c:[24,-3,18,15.5,17],f:[45,1,8,8.5,10.5],o:[24,-11,12.5,8]},joca:{n:11,r:9.4,h:13.5,d:[3,5,2],c:[20,-4,14,13,14.5],f:[57,-2.5,6,6.3,9],o:[21,-13,9.5,7.4]}}[ch];
    /* rabo: balança para os lados, como nada um lagarto */
    let r=Q.r,ux=0,ut=0;for(let i=0;i<Q.n;i++){const x=-21-i*5.7,y=.5+i*.3,z=Math.sin(t*5-i*.42)*i*1.5;gomo(x,y,z,r,.5+.5*i/Q.n);r*=.93;ux=z;ut=y;if(i==Q.n-1&&ch=='leco')espeto(x,y,z,-1,0,0,10,.1,3)}
    for(const s of[-1,1])for(const[x,j]of[[12,0],[-18,2.3]]){const a=1.25-Math.sin(t*6+j+s)*.32*(1-p)+p*.95,e=membro(x,6,s*Q.h*.8,4,4.9,5.6,i=>[Math.cos(a+i*.12),Math.sin(a+i*.12),s*(.55-i*.12)],.5);dedos3(e,[Math.cos(a-.55),Math.sin(a-.55),0],[-Math.sin(a-.55)*.8,Math.cos(a-.55)*.8,s*.55],0,...Q.d)}
    for(let i=4;i>=0;i--){const x=11-i*8.5,y=1+Math.sin(t*5+i*.7)*.7,z=Math.sin(t*5+1+i*.35)*.8,h=Q.h-Math.abs(i-2)*1.1;elip(x,y,z,8.4,h,h*1.05,k.em(i/9));
      if(ch=='leco')for(const d of[-3,2])espeto(x+d,y-h+2,z,-.3,-1,0,i<4?8:6,1);
      if(ch=='joca')for(const s of[-1,1]){for(const d of[-3,2]){gomo(x+d,y-h+1.4,z+s*3.6,2.9,0,2,cla(k.c,.1))}gomo(x,y-h*.55,z+s*h*.88,2.2,0,2,cla(k.c,.1))}
      if(ch=='leco')for(const s of[-1,1])espeto(x,y-3,z+s*h*.95,-.5,-.2,s,4.5,1,2)}
    if(ch!='joca'&&B>.05){/* queixo que desce, com o céu da boca escuro */const ab=B*.62,x0=Q.c[0]-4,l=Q.f[0]-x0-1,gi=(x,y,z)=>V(x0+(x-x0)*Math.cos(ab)-y*Math.sin(ab)*0,4+(x-x0)*Math.sin(ab)+y,z);const w=Q.f[4];for(const s of[-1,1]){const P=[V(x0+4,2,s*w*.8),V(Q.f[0]+2,3,s*w*.55),gi(x0+l,0,s*w*.55)];poe(P[0][2]-3,()=>poli(g,P,'#5c1026',k.d,1))}
      bloco(corrente([x0,4,8,5.5,10],[x0+l*Math.cos(ab),4.5+l*Math.sin(ab),Q.f[2]*.95,3.6,w*.92],9,1.5),-1,k.em(.3));const e=V(x0+l*.72*Math.cos(ab),1+l*.72*Math.sin(ab),0);poe(e[2]+2,()=>oval(g,e[0],e[1],l*.26*Math.max(.45,Math.abs(cy)),2.6,'#ff7d96','#b8405c',Math.atan2(Math.sin(ab)*Math.sign(cy||1),1)))}
    if(ch=='joca'){const ab=.05+Math.max(p*.42,B*.62),J=corrente([19,5,9,6,11],[54,5.5,6,3.6,8.2],9,1.6).map(e=>{const d=e[0]-19;return[19+d*Math.cos(ab),e[1]+d*Math.sin(ab),...e.slice(2)]});bloco(J,0,k.em(.3));
      for(const s of[-1,1])for(let i=0;i<4;i++){const d=17+i*6;espeto(19+d*Math.cos(ab),3+d*Math.sin(ab),s*7.4,0,-1,0,4.6,7,2,'#fff')}}
    const C=corrente(Q.c,Q.f,ch=='joca'?14:10,ch=='joca'?2.3:1);bloco(C,2);O=olhos(...Q.o);H={c:[Q.c[0]+(ch=='joca'?8:4),-4,ch=='joca'?37:32,27,27],t:[Q.c[0]-10,-15.5,.76]};
    const f=Q.f;if(ch=='joca'){for(const s of[-1,1]){gomo(f[0]+1,f[1]-6,s*4.2,3,0,6,k.l);ponto(f[0]+2,f[1]-6.8,s*4.4,1,k.d,7.5);for(let i=0;i<5;i++)espeto(33+i*5.6,1.6,s*(9.2-i*.15),0,1,0,5,6,2.3,'#fff');for(let i=0;i<3;i++)gomo(38+i*5,f[1]-6,s*4,1.6,0,4,k.l)}}
    else{const P=[];for(const s of[-1,1]){const u=[];for(let i=Math.ceil(C.length*.35);i<C.length;i++){const e=C[i];const q=1-(i-C.length*.35)/(C.length*.65);u.push([e[0],e[1]+e[4]*.42-q*q*6,s*e[5]*.93,.15,s])}for(let j=0;j<3;j++){const a=1.2-j*.5;u.push([f[0]+f[2]*Math.cos(a)*.95,f[1]+f[3]*.4,s*f[4]*Math.sin(a)*.93,Math.cos(a),s*Math.sin(a)])}P.push(...(s<0?u:u.reverse()))}linha(P,1.9,7);
      for(const s of[-1,1]){ponto(f[0]+f[2]*.75,f[1]-f[3]*.5,s*f[4]*.4,1,k.d,5);if(ch=='lili')ponto(31,5,s*14.5,3.4,'#ff8fae99',6,.65);else for(let i=0;i<3;i++)espeto(10+i*3,2+i*3,s*13,-.7,.1,s*.8,5.5,1,2.2)}
      if(ch=='leco')for(let i=0;i<4;i++)espeto(11+i*5,-13.5-Math.sin(i)*2.4,0,-.5+i*.14,-1,0,10-i,4)}
  }
  /* acessórios acompanham a cabeça em qualquer ângulo */
  const ac=o.ac,f=ac&&VEST[ac];
  if(f){const[E1,E2]=O.E,hc=V(H.c[0],H.c[1],0);
    if(ac=='oculos'||ac=='mergulho'){const dx=Math.max(Math.abs(E1.X-E2.X)/2,O.r*.35);poe(98,()=>{g.save();g.translate((E1.X+E2.X)/2,(E1.Y+E2.Y)/2);if(cy<0)g.scale(-1,1);f(g,o,{o:[dx,0,O.r]});g.restore()})}
    else if(ac=='astro')poe(99,()=>{g.save();g.translate(hc[0],0);f(g,o,{c:[0,hc[1],H.c[2],H.c[3]+2]});g.restore()});
    else if(ac=='fone'){const hz=ch=='pipo'?23:ch=='caco'?27:ch=='zeca'?20:Q3(ch),hx=H.t[0]-1,hy=ch=='pipo'?-9:-3,a=V(hx,hy,hz),b=V(hx,hy,-hz),c=V(hx,hy+(H.t[1]-hy)*(ch=='pipo'?2.1:1.75),0);poe(Math.max(a[2],b[2])-1,()=>{g.strokeStyle='#22242e';g.lineWidth=5;g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(c[0],c[1],b[0],b[1]);g.stroke()});
      for(const s of[-1,1]){const e=proj(hx,hy,s*hz,8,10,4.5),i=proj(hx,hy,s*(hz+2),5,6.5,4);poe(e.D+s*cy*3,()=>{oval(g,e.X,e.Y,e.l,e.c,'#ff5d3b','#8a230d',e.a);if(s*cy>0)oval(g,i.X,i.Y,i.l,i.c,'#ffb09c',null,i.a)})}}
    else{const q=V(H.t[0],H.t[1],0),u=V(-.2,-1,0),z=H.t[2];poe(97,()=>{g.save();g.translate(q[0],q[1]);g.rotate(Math.atan2(u[0],-u[1]));g.scale(z,z);
      if(ac=='bone'){g.beginPath();g.arc(0,2,18,Math.PI,TAU);g.closePath();g.fillStyle='#7c4ff0';g.fill();g.strokeStyle='#34168a';g.lineWidth=1.2;g.stroke();oval(g,14*cy,2+5*sy,13+5*Math.abs(cy),4.4+2*sy,'#5a31c4','#34168a');disc(g,0,-16,2.4,'#fff');g.save();g.translate(7*cy,0);g.scale(.45+.55*sy,1);oval(g,0,-6.5,5.5,4.5,'#fff');g.restore()}
      else f(g,o,{});g.restore()})}}
  g.save();g.translate(X0,Y0);g.scale(s,s);g.lineCap=g.lineJoin='round';L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();g.restore();
}
const Q3=ch=>({leco:14,lili:16,joca:13.5})[ch];
