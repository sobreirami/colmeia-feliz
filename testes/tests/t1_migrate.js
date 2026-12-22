// Save antigo (sem sv) com tulipa/rosa/hibisco/cerejeira -> confere migração para sv 3
const base=Date.parse('2026-12-10T12:00:00Z');
const old={coins:500,jars:0,seeds:{tulipa:2,rosa:1,margarida:3},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0}],
 land:{apiario:false,jardim:false,campo:false,pomar:false,prado:false,meliponario:false,frutas:false},unl:['margarida','madeira','girassol'],xp:6000,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],
 main:{i:5,p:0},daily:{key:'',list:[],b:false},weekly:{key:'',list:[],b:false},jt:{eu:0,jatai:0,mandacaia:0},deco:[],big:null,trophy:0,mv:2,
 bar:['tulipa','cerejeira','margarida'],pmem:{0:'tulipa',1:'rosa'},seen:base-1000};
old.plots[0]={t:'tulipa',at:base-10e3};            // crescendo (grow 28)
old.plots[1]={t:'rosa',at:base-(40+70)*1e3};       // aberta, metade do bloom (40+140)
old.plots[2]={t:'hibisco',at:base-(45+500)*1e3};   // murcha pelo relógio antigo
old.plots[3]={t:'xyz',at:base};                    // tipo desconhecido -> removido
old.trees[0]={t:'cerejeira',at:base-1e6,cyc:base-1e5};
const store={'colmeia-feliz-v2':JSON.stringify(old)};
const G=require('../harness.js')({lang:'pt-BR',file:process.argv[2],store});
const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
ok(s.sv>=4,'sv atual ('+s.sv+')');
ok(s.plots[0].t==='manjericao'&&G.stageF(s.plots[0])<3,'tulipa->manjericao, ainda crescendo');
ok(s.plots[1].t==='trevo'&&G.stageF(s.plots[1])===3,'rosa->trevo, aberta, v='+s.plots[1].v);
ok(s.plots[2].t==='assapeixe'&&G.stageF(s.plots[2])===4,'hibisco->assapeixe, murcha');
ok(s.plots[3]===null,'tipo desconhecido removido');
ok(s.trees[0].t==='aroeira','cerejeira->aroeira');
ok(s.seeds.manjericao===2&&s.seeds.trevo===1&&s.seeds.margarida===3&&!s.seeds.tulipa,'sementes renomeadas '+JSON.stringify(s.seeds));
ok(JSON.stringify(s.bar)==='["manjericao","aroeira","margarida"]','barra renomeada');
ok(s.pmem[0]==='manjericao'&&s.pmem[1]==='trevo','pmem renomeado');
ok(G.lvlOf(s.xp).L>=16&&s.unl.includes('orquidea'),'nível '+G.lvlOf(s.xp).L+': orquídea continua liberada');
// flor aberta não murcha com o tempo
G.skip(3600);ok(G.stageF(s.plots[1])===3,'trevo segue aberto depois de 1h sem abelhas');
// gasta as visitas: murcha
const b=G.FL.trevo.nec+Math.floor(G.FL.trevo.bloom/11);s.plots[1].v=b;ok(G.stageF(s.plots[1])===4,'murcha depois de '+b+' visitas');
// orquídea fora dos alvos das abelhas de mel
s.plots[5]={t:'orquidea',at:base-1e6,v:0};s.plots[6]={t:'margarida',at:base-1e6,v:0};
const te=G.targets('eu').map(x=>x[1]),to=[];for(let k=0;k<50;k++)to.push(...G.targets('orquidea').map(x=>x[1]));
ok(!te.includes(5)&&te.includes(6),'europeia ignora orquídea');ok(to.includes(5),'abelha-das-orquídeas vai na orquídea');
const errs=G.log.filter(l=>l.type==='error');ok(!errs.length,'sem erros '+(errs[0]?errs[0].msg:''));
