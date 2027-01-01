/* Personagens, cores, acessórios, zonas e missões.
   Cor nova = uma linha em "cores". c = corpo, c2 = degradê, v = ventosas/barriga,
   brilha = cor que acende à noite, termo = segunda cor (muda durante a subida), metal = brilho metálico */
const ML='https://produto.mercadolivre.com.br/MLB-';
const CHARS={
  pipo:{nome:'Pipo',art:'o',bicho:'polvo',hab:'Jato de tinta',habT:'Dispara para cima soltando tinta.',acao:'Jato!',
    loja:ML+'7724751522-pipo-polvo-articulado-sensorial-19cm-brinquedo-boneco-caixa-azul-_JM',cores:{
    azul:{n:'Azul',c:'#0f62ee'},
    laranja:{n:'Laranja',c:'#ff7a1a'},
    vermelho:{n:'Vermelho',c:'#e32d22'},
    'verde-neon':{n:'Verde neon',c:'#5fe01f'},
    'rosa-claro':{n:'Rosa claro',c:'#ff9fc4'},
    dourado:{n:'Dourado',c:'#d9a026',metal:1},
    amarelo:{n:'Amarelo',c:'#ffd21c'},
    verde:{n:'Verde',c:'#17a457'},
    'azul-safira':{n:'Azul safira',c:'#1b3fae'},
    violeta:{n:'Violeta',c:'#5b2b91'},
    ametista:{n:'Ametista',c:'#2b46d6',c2:'#7a2fc9',metal:1},
    prata:{n:'Prata',c:'#9aa1ab',metal:1},
    preto:{n:'Preto',c:'#2b2d33'},
    marrom:{n:'Marrom',c:'#7a4a2a'},
    'branco-laranja':{n:'Branco e laranja',c:'#f1f1ee',v:'#ff7a1a'},
    termocolor:{n:'Termocolor roxo e azul',c:'#7a3bd6',termo:'#5bb4f0'},
    'brilha-azul':{n:'Brilha no escuro azul',c:'#8fd4f5',brilha:'#38c6ff'},
    'brilha-verde':{n:'Brilha no escuro verde',c:'#cdeeb0',brilha:'#7dff4a'}}},
  caco:{nome:'Caco',art:'o',bicho:'caranguejo',hab:'Casco blindado',habT:'Aguenta uma pancada ou salva de uma queda.',acao:'Casco!',
    loja:ML+'7752768086-caranguejo-siri-articulado-grande-23cm-decorativo-sensorial-vermelho-_JM',cores:{
    vermelho:{n:'Vermelho',c:'#e8322a'},laranja:{n:'Laranja',c:'#ff8420'},'azul-safira':{n:'Azul safira',c:'#1f46c4'},rosa:{n:'Rosa',c:'#f27cc6'},
    ametista:{n:'Ametista',c:'#3a35b8',c2:'#6a2a9e',metal:1},termocolor:{n:'Termocolor roxo e azul',c:'#7a3bd6',termo:'#5bb4f0'}}},
  leco:{nome:'Leco',art:'o',bicho:'lagarto',hab:'Rabo-mola',habT:'Os próximos 5 pulos vão muito mais alto.',acao:'Mola!',
    loja:ML+'5343068513-leco-o-lagarto-articulado-flexivel-42cm-grande-brinquedo-verde-_JM',cores:{
    verde:{n:'Verde',c:'#17a45f'},'verde-neon':{n:'Verde neon',c:'#7be01f'},termocolor:{n:'Termocolor roxo e azul',c:'#7a55c9',termo:'#7cc4ee'}}},
  lili:{nome:'Lili',art:'a',bicho:'lagartixa',hab:'Patas grudentas',habT:'Plana devagar e atrai pérolas por 10 segundos.',acao:'Gruda!',
    loja:ML+'5325549791-lili-lagartixa-articulada-31cm-caixa-casinha-varias-cores-verde-_JM',cores:{
    verde:{n:'Verde',c:'#1fb562'},rosa:{n:'Rosa',c:'#f58fd0'},vermelho:{n:'Vermelho',c:'#ea3330'},amarelo:{n:'Amarelo',c:'#ffd21c'},azul:{n:'Azul',c:'#1f6fe8'}}},
  joca:{nome:'Joca',art:'o',bicho:'jacaré',hab:'Mordida',habT:'Come inimigos e ganha pérolas em dobro por 10 segundos.',acao:'Nhac!',
    loja:ML+'7853978716-joca-o-jacare-articulado-28cm-flexivel-crocodilo-sem-caixa-_JM',cores:{
    verde:{n:'Verde',c:'#12a552'}}},
  zeca:{nome:'Zeca',art:'o',bicho:'sapo',hab:'Linguada',habT:'Estica a língua e se puxa para plataformas lá no alto.',acao:'Slurp!',
    loja:ML+'7758325280-sapo-articulado-zeca-grande-brinquedo-flexivel-presente-verde-_JM',cores:{
    verde:{n:'Verde',c:'#22a84c'},azul:{n:'Azul',c:'#1f7be8'},amarelo:{n:'Amarelo',c:'#ffd51f'},vermelho:{n:'Vermelho',c:'#e5352b'},rosa:{n:'Rosa',c:'#f58fc0'}}}
};
/* Acessórios: comprados só com pérolas ganhas jogando */
const ACESS={
  laco:{n:'Laço',p:80},festa:{n:'Chapéu de festa',p:140},bone:{n:'Boné',p:220},oculos:{n:'Óculos escuros',p:320},
  flor:{n:'Flor',p:430},mergulho:{n:'Máscara de mergulho',p:560},pirata:{n:'Chapéu de pirata',p:750},
  fone:{n:'Fone de ouvido',p:1000},astro:{n:'Capacete espacial',p:1500},coroa:{n:'Coroa',p:2500},
  /* ch = vem com o brinquedo desse personagem; ev = prêmio do evento. Nenhum deles se compra */
  capitao:{n:'Quepe de capitão',ch:'pipo'},conchas:{n:'Tiara de conchas',ch:'caco'},elmo:{n:'Elmo de chifres',ch:'leco'},
  antenas:{n:'Antenas de estrela',ch:'lili'},explorador:{n:'Chapéu de explorador',ch:'joca'},regia:{n:'Chapéu de vitória-régia',ch:'zeca'},
  cartola:{n:'Cartola da virada',ev:'anonovo'},plumas:{n:'Tiara de plumas',ev:'carnaval'},orelhas:{n:'Orelhas de coelho',ev:'pascoa'},
  palha:{n:'Chapéu de palha',ev:'junina'},helice:{n:'Boné de hélice',ev:'criancas'},bruxa:{n:'Chapéu de bruxa',ev:'halloween'},gorro:{n:'Gorro de Natal',ev:'natal'}
};
/* Alturas em metros */
const ZONAS=[[0,'Recife'],[200,'Superfície'],[380,'Pôr do sol'],[520,'Noite estrelada'],[900,'Espaço'],[1200,'Galáxia']];
/* de: 'vez' = numa partida só, 'tot' = somando todas */
const MISSOES=[
  {id:'alt',k:'m',de:'vez',m:[100,200,350,520,900,1500],t:n=>`Suba ${n} m numa partida`},
  {id:'per',k:'per',de:'vez',m:[15,30,60,100,160],t:n=>`Junte ${n} pérolas numa partida`},
  {id:'ini',k:'ini',de:'tot',m:[3,10,25,60,120],t:n=>`Pule em ${n} inimigos`},
  {id:'hab',k:'hab',de:'tot',m:[2,10,25,60],t:n=>`Use a habilidade ${n} vezes`},
  {id:'mol',k:'mola',de:'tot',m:[5,20,50,120],t:n=>`Quique em ${n} molas`},
  {id:'voo',k:'voo',de:'tot',m:[1,5,15,40],t:n=>n>1?`Voe ${n} vezes`:'Pegue uma carona voadora'},
  {id:'mos',k:'mosca',de:'tot',m:[10,40,120,300],t:n=>`Caia bem no meio de ${n} plataformas`},
  {id:'jog',k:'jogos',de:'tot',m:[3,10,30,80],t:n=>`Jogue ${n} partidas`},
  {id:'che',k:'chefe',de:'tot',m:[1,5,15,40],t:n=>n>1?`Vença ${n} chefões`:'Vença um chefão'},
  {id:'dia',k:'dias',de:'tot',m:[1,3,7,15],t:n=>n>1?`Vença ${n} desafios do dia`:'Vença um desafio do dia'}
];
/* Melhorias: quatro níveis cada; não valem no desafio do dia, para ser igual para todos */
const MELHORA={
  ima:{n:'Ímã duradouro',t:v=>`Dura ${9+v*2} segundos`},
  voo:{n:'Carona longa',t:v=>v?`Voa ${v*15}% mais longe`:'Voa a distância normal'},
  ouro:{n:'Pérola dourada',t:v=>`Vale ${5+v*3} pérolas`},
  carga:{n:'Largada carregada',t:v=>v>3?'Começa com a habilidade pronta':v?`Começa com o botão ${v*25}% cheio`:'Começa com o botão vazio'}
};
/* chefões: altura em metros, desenho e nome; depois do último, um a cada 700 m */
const CHEFES=[[170,0,'Rei Baiacu'],[490,1,'Gaivotão'],[860,2,'Morcegão'],[1450,3,'Pedregulho']];
const FALAS={pipo:['Bora pular!','Oito braços, zero medo!','Faz cócegas!'],caco:['Clac, clac!','Casco pronto!','Andar de lado é estilo!'],leco:['Boing!','Meu rabo é mola!','Vamos subir!'],lili:['Oi, oi!','Eu grudo em tudo!','Devagar e sempre!'],joca:['Nhac!','Que fome!','Cadê o lanche?'],zeca:['Croac!','Slurp!','Olha a língua!']};
/* rastros: partículas atrás do personagem; f = forma */
const RASTRO={
  bolhas:{n:'Bolhas',p:120,c:['#dff8ff','#9fe6ff']},estrelas:{n:'Estrelas',p:300,c:['#ffe27a','#fff6c0'],f:'estrela'},
  coracao:{n:'Corações',p:500,c:['#ff6f91','#ffb3c6'],f:'coracao'},fogo:{n:'Fogo',p:800,c:['#ffd257','#ff8a3c','#ff4f3c']},
  arco:{n:'Arco-íris',p:1300,c:['#ff5f6d','#ffb23e','#ffe74f','#5fe08a','#4fb8ff','#b57bff']},ouro:{n:'Ouro',p:2200,c:['#ffd257','#fff3b0','#e0a020'],f:'estrela'}
};
/* missões do dia: três sorteadas pela data */
const DIARIAS=[
  {k:'per',m:[20,35,50],t:n=>`Junte ${n} pérolas hoje`},{k:'ini',m:[4,8,12],t:n=>`Pule em ${n} inimigos hoje`},
  {k:'hab',m:[2,4,6],t:n=>`Use a habilidade ${n} vezes hoje`},{k:'mola',m:[3,6,9],t:n=>`Quique em ${n} molas hoje`},
  {k:'jogos',m:[3,5,7],t:n=>`Jogue ${n} partidas hoje`},{k:'metros',m:[600,1000,1500],t:n=>`Suba ${n} m somando as partidas de hoje`},
  {k:'bau',m:[1,2,3],t:n=>n>1?`Abra ${n} baús hoje`:'Abra um baú hoje'}
];
/* nível do personagem: metros somados jogando com ele */
const XP=[0,1500,5000,12000,25000];
const EFEITO={pipo:n=>`Jato ${n*9}% mais longo`,caco:n=>`Casco aguenta ${1+(n>1)+(n>3)} vezes`,leco:n=>`${5+n} pulos altos`,lili:n=>`Dura ${10+n} segundos`,joca:n=>`Dura ${10+n} segundos`,zeca:n=>`${3+Math.floor(n/2)} linguadas seguidas`};
const CUSTO=[150,400,900,1800];
const DICAS=[['escudo','Escudo','Aguenta uma pancada.'],['ima','Ímã','Puxa as pérolas por 9 segundos.'],['voo','Carona','Você sobe voando por um instante.'],['ouro','Pérola dourada','Vale 5 pérolas.']];
const PREMIO=[10,15,25,40,60,100];
