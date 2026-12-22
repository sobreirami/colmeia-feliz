const base=Date.parse('2026-12-10T12:00:00Z');
const old={coins:100,jars:1589,seeds:{},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:12}],land:{},unl:['margarida','madeira'],xp:9000,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],main:{i:0,p:0},daily:{key:'',list:[],b:false},weekly:{key:'',list:[],b:false},
 jt:{eu:0,jatai:722,mandacaia:0,urucu:0,mirim:867},deco:[],big:null,trophy:0,mv:2,seen:base-5000};
const store={'colmeia-feliz-v2':JSON.stringify(old)};
const G=require('../harness.js')({lang:'pt-BR',file:process.argv[2],store});
const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
const f=G.fair;ok(f&&f.n===1549&&s.jars===40,'feira vendeu o excesso: '+JSON.stringify(f)+' jars='+s.jars+' jt='+JSON.stringify(s.jt));
ok(s.coins===100+f.c&&f.c===s.jt&&false||s.coins===100+f.c,'moedas da feira somadas: '+s.coins);
ok(Math.abs(s.jt.jatai-s.jt.mirim)<=1,'sobra equilibrada entre jataí e mirim');
// despensa cheia: colmeia cheia não esvazia
const h=s.hives[0];h.honey=G.capOf(h);G.hiveTap(0);ok(s.jars===40&&h.honey===G.capOf(h),'despensa cheia: mel espera na colmeia');
// colheita parcial
s.jt.jatai-=2;s.jars-=2;G.hiveTap(0);ok(s.jars===40&&h.honey===G.capOf(h)-Math.ceil(G.capOf(h)*2/3),'colheita parcial: +2 potes, sobra '+h.honey+' de mel');
// presente que não cabe vira moedas
const c0=s.coins;const m=G.giveJars('eu',5);ok(s.coins===c0+25&&s.jars===40,'presente sem espaço vira moedas: '+m);
// venda inteligente
s.jt={eu:2,jatai:10,mandacaia:0,urucu:0,mirim:0};s.jars=12;const c=G.custs[0];
c.g={position:{clone(){return {setY(){return this},x:0,y:0,z:0}}},rotation:{y:0}};c.state='wait';c.want={sp:null,n:5};
const before=s.coins;G.sell(0);ok(s.jt.jatai===5&&s.jt.eu===2,'cliente "qualquer mel" levou o que tinha mais (jataí): '+JSON.stringify(s.jt));
ok(s.coins-before>=5*20*.95,'pagou preço de jataí: +'+(s.coins-before));
ok(Math.abs(G.dyn('jatai')-1.0)<.001,'preço da jataí caiu 10% depois de 5 potes (dyn='+G.dyn('jatai')+')');
ok(Math.abs(G.dyn('eu')-1.1)<.001,'europeia não vendida vale +10%');
G.skip(60);ok(Math.abs(G.dyn('jatai')-1.04)<.011,'depois de 60 s o preço volta um pouco (dyn='+G.dyn('jatai').toFixed(3)+')');
// aumentar despensa
s.coins=1000;G.openJars();G.click('bdsp');ok((s.dsp|0)===1&&G.jarCap()===60&&s.coins===880,'despensa +20 por 120 moedas: cap='+G.jarCap()+' moedas='+s.coins);
ok(G.log.filter(l=>l.type==='error').length===0,'sem erros '+JSON.stringify(G.log.filter(l=>l.type==='error').slice(0,1)));
