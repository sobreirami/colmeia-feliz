// Save corrompido -> usa a cópia de segurança; rotação da cópia não estraga a cópia boa
const base=Date.parse('2026-12-10T12:00:00Z');
const good={coins:777,jars:0,seeds:{},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0}],land:{},unl:['margarida','madeira'],xp:0,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],main:{i:0,p:0},daily:{key:'',list:[],b:false},weekly:{key:'',list:[],b:false},jt:{eu:0,jatai:0,mandacaia:0},deco:[],big:null,trophy:0,mv:2,sv:3,seen:base-5000};
const store={'colmeia-feliz-v2':'{"coins":12,"plo','colmeia-feliz-v2-bak':JSON.stringify(good)};
const G=require('../harness.js')({lang:'pt-BR',file:process.argv[2],store});
const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
ok(G.st.coins===777,'carregou da cópia de segurança (moedas '+G.st.coins+')');
G.st.coins=800;G.save();
ok(JSON.parse(store['colmeia-feliz-v2']).coins===800,'save principal escrito');
ok(JSON.parse(store['colmeia-feliz-v2-bak']).coins===777,'cópia boa não foi trocada pelo save corrompido');
G.st.coins=900;G.save();ok(JSON.parse(store['colmeia-feliz-v2-bak']).coins===777,'cópia não roda antes de 1 minuto');
G.step(61);G.st.coins=950;G.save();const bk=JSON.parse(store['colmeia-feliz-v2-bak']).coins;ok(bk!==777&&bk<950,'depois de 1 minuto a cópia guarda o save anterior ('+bk+')');
ok(G.log.filter(l=>l.type==='error').length===0,'sem erros');
