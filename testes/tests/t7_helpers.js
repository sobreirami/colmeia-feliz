// Fase 2: ajudantes com casa, rotina pelo relógio, ilha de trabalho e salário em mel
const file=process.argv[2];
const base=Date.parse('2026-12-10T12:00:00Z');
const sv={sv:4,coins:5000,jars:30,jt:{eu:5,jatai:20,mandacaia:0,urucu:0,mirim:5},seeds:{},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0}],
 land:{apiario:true,jardim:true,campo:true,pomar:false,prado:true,meliponario:false,frutas:false,praca:false,mata:false},unl:['margarida','madeira','girassol'],xp:9000,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],dp:[],inv:{},seen:base-1000,W:'sitio',pos:{},br:{}};
const store={'colmeia-feliz-v2':JSON.stringify(sv)};
const G=require('../harness.js')({lang:'pt-BR',file,store});const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
const hr=()=>new Date().getHours()+':'+String(new Date().getMinutes()).padStart(2,'0');
console.log('hora local no começo',hr());
G.click('hhire','jardineiro');G.step(1);
ok(s.helpers&&s.helpers.jardineiro,'contratou a Flora');
ok(s.pos.hjardineiro&&G.HOU.jardineiro&&G.HOU.jardineiro.g,'casa da Flora colocada: '+JSON.stringify(s.pos.hjardineiro));
// salário de amanhã: em potes do mel que sobra (jataí)
const j0=s.jt.jatai,c0=s.coins;G.skip(24*3600);let paid=false;for(let i=0;i<200&&!paid;i++){G.step(.5);paid=s.jt.jatai<j0}
console.log('hora',hr(),'modo',G.HRT.jardineiro.mode);
ok(s.jt.jatai<j0&&s.coins>=c0,'salário pago com mel de jataí: '+j0+' -> '+s.jt.jatai+' (moedas '+c0+' -> '+s.coins+')');
// ilha de trabalho
G.click('hwork','jardineiro|prado');ok(s.hw&&s.hw.jardineiro==='prado','ilha de trabalho marcada: prado');
s.plots.forEach((p,i)=>{s.plots[i]=null});s.pmem={};const pi=s.plots.length;
// um canteiro murcho na ilha principal (0) e outro no prado (27?)
const iPrado=G.plotLand?null:null;
// à noite vai para casa e some (dorme)
const toH=H=>{const d=new Date(),c=d.getHours()+d.getMinutes()/60;let dh=H-c;if(dh<=0)dh+=24;G.skip(dh*3600)};toH(21.5);console.log('hora',hr());
for(let i=0;i<400;i++)G.step(.25);
ok(G.HRT.jardineiro.home===1,'de noite a Flora está dentro de casa (home='+G.HRT.jardineiro.home+')');
// de manhã sai de novo
toH(8);for(let i=0;i<20;i++)G.step(.25);console.log('hora',hr());
ok(!G.HRT.jardineiro.home,'de manhã saiu de casa');
// demitir remove a casa
G.click('hfire','jardineiro');G.step(.5);ok(!G.HOU.jardineiro&&!s.pos.hjardineiro,'dispensou: casa sumiu');
const errs=G.log.filter(l=>l.type==='error');ok(!errs.length,'sem erros '+(errs[0]?errs[0].msg.slice(0,300):''));
// almoço: com bancos na ilha, os ajudantes sentam e ficam sentados sem travar o jogo
{const base2=Date.parse('2026-12-10T14:50:00Z');const mk=require('../perf/maxsave.js');const sv2=mk(base2);sv2.fast=true;sv2.coins=1e6;sv2.sv=5;sv2.xp=4e5;
 const G2=require('../harness.js')({lang:'pt-BR',file:process.argv[2],store:{'colmeia-feliz-v2':JSON.stringify(sv2)},base:base2});for(let i=0;i<6;i++)G2.buyDeco('banco');
 let er=null;try{G2.step(20);G2.skip(15*60);for(let k=0;k<60;k++)G2.step(5)}catch(e){er=e}
 const sat=Object.keys(G2.HRT).filter(k=>G2.HRT[k].tg&&G2.HRT[k].tg.job==='sat');ok(!er&&sat.length>=2&&!G2.log.some(l=>l.type==='error'),'meio-dia: '+sat.length+' ajudantes sentados nos bancos, sem erro '+(er?String(er).slice(0,120):''));}
