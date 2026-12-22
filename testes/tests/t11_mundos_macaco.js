// Macaco nos seis mundos: save cheio em cada bioma, ações aleatórias (inclui balão, Jandira, Raúl, bichos, museu), 3 idiomas; procura erros
const base=Date.parse(process.argv[4]||'2026-12-10T12:00:00Z');
const file=process.argv[2],only=process.argv[3];
const mk=require('../perf/maxsave.js');
const worlds=only?[only]:['mata','caatinga','amazonia','cerrado','pantanal','pampa'];
let total=0;
for(const w of worlds){
  const sv=mk(base);sv.fast=true;sv.coins=1e6;sv.jt={eu:30,jatai:20,mandacaia:10,urucu:5,mirim:5,guaraipo:6,jandaira:4,renda:3};sv.jars=70;sv.sv=5;sv.W=w;sv.xp=4e5;sv.wv=['sitio',w];sv.prp=20;
  sv.pl={eu:20,jatai:10,jandaira:10,guaraipo:10};sv.hives.push({s:sv.hives.length,type:'c_'+({mata:'guaraipo',caatinga:'jandaira',amazonia:'renda',cerrado:'uamarela',pantanal:'plebeia',pampa:'mourela'})[w],honey:0,lv:2});
  sv.post={list:[{it:{eu:2},pay:60,exp:base+20*60e3,pk:false}],next:base+1e6,seq:0};
  const G=require('../harness.js')({lang:'pt-BR',file,store:{'colmeia-feliz-v2':JSON.stringify(sv)},base});const X=G.X;let reload=0;G.onReload=()=>reload++;
  let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(R()*a.length)];
  const tabs=['seeds','trees','hives','help','up','deco','lands','bridges','clothes'];const DK=Object.keys(globalThis.CF2.D);
  for(let i=0;i<1500;i++){const s=G.st,a=Math.floor(R()*20);
    try{switch(a){
      case 0:G.sel=pick([...Object.keys(G.FL),...Object.keys(G.TR)]);G.plotTap(Math.floor(R()*33));break;
      case 1:G.sel=pick(Object.keys(G.TR));G.treeTap(Math.floor(R()*11));break;
      case 2:G.hiveTap(Math.floor(R()*s.hives.length));break;
      case 3:G.sell(Math.floor(R()*3));break;
      case 4:G.sTab=pick(tabs);G.openShop();if(R()<.5){const act=pick(['bseed','bhive','bdeco','bup','hhire']),ks={bseed:[...Object.keys(G.FL),...Object.keys(G.TR)],bhive:Object.keys(G.HT),bdeco:DK,bup:s.hives.map((_,i)=>String(i)),hhire:['geral','jardineiro','apicultor','vendedor','fruteiro']}[act];G.click(act,pick(ks))}break;
      case 5:G.dCat=pick(['mundo','jardim','bichos','inv']);G.decoTabHTML();break;
      case 6:G.openMis();G.click(pick(['cm','cd','cw','cdb','cwb']),null,Math.floor(R()*3));break;
      case 7:G.openInv();G.openBees();G.openLvl();X.openTrip();break;
      case 8:G.setLang(pick(['pt','en','es']));break;
      case 9:G.step(.5+R()*5);break;
      case 10:if(R()<.2)G.skip(R()*3600);break;
      case 11:X.openArrival();G.closeSheet();break;
      case 12:G.closeSheet();G.step(1);break;
      case 13:if(X.MW.J)X.openJandira();else if(X.MW.Rl){X.openRaul();if(R()<.5)X.raulGo()}break;
      case 14:{const z=pick(X.MW.z);if(z)X.mundosTap({kind:'wz',k:z.k});G.closeSheet();break}
      case 15:if(R()<.3){G.rainStart();G.step(2);G.rainStop(true)}break;
      case 16:{const k=pick(DK);s.inv[k]=(s.inv[k]|0)+1;G.dpPlace(k);break}
      case 17:X.openPost();X.openMu();G.closeSheet();break;
      case 18:G.boost(pick(['rain','fruit','turbo','post']));break;
      case 19:G.openVila();G.closeSheet();break}}catch(e){G.log.push({type:'error',msg:'ação '+a+': '+(e.stack||e)})}}
  const errs=G.log.filter(l=>l.type==='error');total+=errs.length;
  console.log(w,'ações 1500, erros',errs.length,'recargas',reload,'| nível',G.lvlOf(G.st.xp).L,'enfeites',G.st.dp.length,'caixas',G.st.hives.length,'ph',X.MW.ph||'-','frio',X.MW.cold);
  if(errs.length)console.log(errs.slice(0,3).map(e=>String(e.msg).slice(0,500)));
}
console.log('TOTAL erros',total);
