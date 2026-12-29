// Festas do ano: calendário, loja só na época, varal, aviso uma vez, presente do dia e limite de vídeos somado
const file=process.argv[2],H=require('../harness.js');const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
const KEY='colmeia-feliz-v2',save=o=>JSON.stringify(Object.assign({sv:5,mv:2,lang:'pt',coins:1e5,xp:60000,plots:[],trees:[],kit:[]},o));
const dia=(d,o)=>{const base=Date.parse(d+'T15:00:00Z');return H({file,lang:'pt-BR',base,store:{[KEY]:save(Object.assign({seen:base-1000},o))}})};
const erros=G=>G.log.filter(l=>l.type==='error').length;
const casos=[['2026-12-22','natal','arvoreNatal'],['2026-12-31','ano','relogioAno'],['2027-01-08','ano','fogosAno'],['2027-02-05','carnaval','carroAleg'],['2027-02-09','carnaval','mascara'],['2027-03-28','pascoa','ovos'],
 ['2027-05-20','abelhas','bolo'],['2027-06-24','junina','fogueira'],['2027-08-22','folclore','boitata'],['2027-09-21','primavera','mudaArvore'],['2027-10-12','criancas','pipa'],['2027-11-15','natal','noel']];
for(const [d,f,k] of casos){const G=dia(d);G.step(5);const F=window.CF2.FES,D=window.CF2.D;G.dCat='festa';const h=G.decoTabHTML(),on=q=>F[q].on(new Date());
  const vis=Object.keys(D).filter(q=>D[q].fes&&h.includes('data-k="'+q+'"')),fora=vis.filter(q=>!on(D[q].fes));
  ok(G.fesCur()===f&&vis.includes(k)&&!fora.length&&!erros(G),d+': '+f+', '+vis.length+' enfeites à venda, nenhum fora de época');
  const n0=G.st.inv[k]|0,p0=G.st.dp.length;G.buyDeco(k);ok((G.st.inv[k]|0)+G.st.dp.length>n0+p0,d+': compra '+k)}
{const G=dia('2027-01-20',{inv:{arvoreNatal:1},dp:[{i:1,k:'noel',l:'main',x:0,z:5,r:0}],dpn:1});G.step(5);G.dCat='festa';const c=G.st.coins;
  ok(!G.fesCur()&&!/data-act="bdeco"/.test(G.decoTabHTML()),'sem festa, nada de festa à venda');G.buyDeco('noel');ok(G.st.coins===c,'fora da época não compra nem gasta');
  ok(G.st.inv.arvoreNatal===1&&G.st.dp.some(d=>d.k==='noel'),'passada a festa, o que a criança tem continua dela');ok(!Object.keys(G.FSV.m).length&&!G.FSV.q.length,'sem varal fora de festa')}
{const G=dia('2027-07-31');G.step(5);const a=G.FSV.k;G.skip(24*3600);G.step(5);ok(a==='junina'&&G.FSV.k==='folclore'&&!!G.FSV.m.barraca&&!!G.FSV.m['borda-main'],'o varal troca sozinho quando a festa muda com o jogo aberto')}
{const L=Object.fromEntries(Object.keys(window.CF2.W.sitio.lands).map(k=>[k,true])),G=dia('2027-02-05',{land:L});G.step(12);const m=Object.keys(G.FSV.m),de=q=>m.filter(n=>n.startsWith(q)).length;
  ok(!G.FSV.q.length&&de('borda-')===11&&de('copas-')===11&&de('peca-')===13&&de('ponte-')>=10&&m.includes('porto'),'festa enfeita sozinha as 11 ilhas, as pontes, as árvores e o porto');
  ok(!JSON.stringify(G.st).includes('borda-')&&!G.st.dp.some(d=>window.CF2.D[d.k].fes),'a decoração não entra no save')}
{const G=dia('2027-08-10');G.fesHi();G.fesHi();ok(G.log.filter(l=>/Folclore/.test(l.msg)).length===1&&G.st.fsv==='folclore','avisa a festa uma vez só')}
{const G=dia('2027-08-10');const g=G.giftWhat();ok(g.d&&window.CF2.D[g.d].fes==='folclore','presente do dia é da festa');G.st.inv={saci:1,boitata:1,iara:1};const h=G.giftWhat();ok(!h.d||window.CF2.D[h.d].fes!=='folclore','com todos da festa, volta para a roda de presentes')}
// vídeos: todos entram nos 5 do dia
{const G=dia('2027-07-05');let n=0;window.NativeAds={show:()=>({then:f=>{n++;f(true)}})};
  G.click('gift');G.click('gift2');G.st.daily.b=true;G.click('dblchest');G.click('ad','rain');G.click('ad','turbo');ok(n===5&&G.st.ads.n===5,'5 vídeos de lugares diferentes somam 5');
  G.click('ad','rain');G.click('dblaway','20');G.st.daily.g=0;G.click('gift');G.st.daily.ad=false;G.click('dblchest');ok(n===5&&G.st.ads.n===5,'o sexto não abre em nenhum lugar');
  G.skip(24*3600);G.step(1);G.click('gift');ok(n===6&&G.st.ads.n===1,'no outro dia volta a contar do começo');ok(G.log.filter(e=>e.type==='adAsk').length===n,'toda oferta mostra o aviso de anúncio antes');delete window.NativeAds}
// textos
{const {FES,D}=window.CF2,r=[];for(const k in FES)for(const c of ['n','w'])if(FES[k][c].length!==3||FES[k][c].some(x=>!x))r.push(k);for(const k in D)if(D[k].n.length!==3)r.push(k);ok(!r.length,'nomes nos 3 idiomas '+r)}
