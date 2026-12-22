// Macaco: ações aleatórias em todas as telas, 3 idiomas, com save de fim de jogo; procura erros
const base=Date.parse('2026-12-10T12:00:00Z');
const mk=require('../perf/maxsave.js');const sv=mk(base);sv.fast=true;sv.coins=1e6;sv.jt={eu:30,jatai:20,mandacaia:10,urucu:5,mirim:5};sv.jars=70;delete sv.sv;
sv.plots[3]={t:'tulipa',at:base-1e6};sv.trees[2]={t:'cerejeira',at:base-1e8,cyc:base-1e5};
const G=require('../harness.js')({lang:'pt-BR',file:process.argv[2],store:{'colmeia-feliz-v2':JSON.stringify(sv)}});
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(R()*a.length)];
const tabs=['seeds','trees','hives','help','up','deco','lands','clothes'];
for(let i=0;i<3000;i++){const s=G.st,a=Math.floor(R()*14);
  try{switch(a){
    case 0:G.sel=pick([...Object.keys(G.FL),...Object.keys(G.TR)]);G.plotTap(Math.floor(R()*33));break;
    case 1:G.sel=pick(Object.keys(G.TR));G.treeTap(Math.floor(R()*11));break;
    case 2:G.hiveTap(Math.floor(R()*s.hives.length));break;
    case 3:G.sell(Math.floor(R()*3));break;
    case 4:G.sTab=pick(tabs);G.openShop();if(R()<.5){const act=pick(['bseed','bhive','bdeco','bup','hhire']),ks={bseed:[...Object.keys(G.FL),...Object.keys(G.TR)],bhive:Object.keys(G.HT),bdeco:Object.keys(G.DECO),bup:s.hives.map((_,i)=>String(i)),hhire:['geral','jardineiro','apicultor','vendedor','fruteiro']}[act];G.click(act,pick(ks))}break;
    case 5:G.openJars();if(R()<.3)G.click('bdsp');break;
    case 6:G.openMis();G.click(pick(['cm','cd','cw','cdb','cwb']),null,Math.floor(R()*3));break;
    case 7:G.openInv();G.openBees();G.openLvl();break;
    case 8:G.setLang(pick(['pt','en','es']));break;
    case 9:G.step(.5+R()*5);break;
    case 10:if(R()<.2)G.skip(R()*3600);break;
    case 11:G.bigHTML();G.bigDeliver();break;
    case 12:G.closeSheet();G.step(1);break;
    case 13:G.openWar();G.closeSheet();break}}catch(e){G.log.push({type:'error',msg:'ação '+a+': '+(e.stack||e)})}}
const errs=G.log.filter(l=>l.type==='error');console.log('ações 3000, erros',errs.length);if(errs.length)console.log(errs.slice(0,4).map(e=>String(e.msg).slice(0,400)));
const s=G.st;console.log('nível',G.lvlOf(s.xp).L,'moedas',s.coins,'potes',s.jars,'/',G.jarCap(),'dsp',s.dsp|0,'jt',JSON.stringify(s.jt),'sv',s.sv);
console.log('chaves de flor nos canteiros',[...new Set(s.plots.filter(Boolean).map(p=>p.t))].join(','),'| árvores',[...new Set(s.trees.filter(Boolean).map(p=>p.t))].join(','));
