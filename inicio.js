/* ordem dos cartões em cada seção da tela principal */
[['lPula','l_carro','lTrav','l_corre','lVoa','l_pesca'],['l_helice','l_torre','l_toca','l_mosca','l_pega','l_nave','l_zigue','l_lagoa'],['l_defesa','l_resgate','l_trio','l_pote','l_blocos','l_par','l_velha'],['l_ritmo','l_come','l_cobra','l_gol','l_quebra']].forEach((l,i)=>l.forEach(id=>$('cena'+(i||'')).append($(id))));
[...$('pulos').children].forEach((b,i)=>b.onclick=()=>{Som.fx('toque');const h=$('hub');h.scrollTo({top:h.scrollTop+$('v'+i).getBoundingClientRect().top-(i?10:0),behavior:calm?'auto':'smooth'})});
/* começa só depois que todos os arquivos carregaram */
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));
hot?.ready?hot.ready(start):start(hot?.data??{});
