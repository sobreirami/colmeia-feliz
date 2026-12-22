// Fase 2: vida ambiente, dia e noite pelo relógio, chuva que rega e deixa arco-íris, abelhas voltam para casa
const file=process.argv[2];
const base=Date.parse('2026-12-10T12:00:00Z');
const now=base;
const plots=Array(33).fill(null);plots[0]={t:'margarida',at:now-5*1000,v:0};plots[1]={t:'girassol',at:now-60*1000,v:2};plots[2]={t:'margarida',at:now-30*1000,v:0};
const sv={sv:4,coins:5000,jars:30,jt:{eu:5,jatai:0,mandacaia:0,urucu:0,mirim:0},seeds:{},plots,trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0},{s:0,type:'madeira',honey:0}],
 land:{apiario:true,jardim:true,prado:true},unl:['margarida','madeira','girassol'],xp:9000,fast:false,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],dp:[{i:1,k:'bebedouro',l:'main',x:3,z:3,r:0}],dpn:2,inv:{},seen:base-1000,W:'sitio',pos:{},br:{},rn:1,lang:'pt',kit:['apiario','jardim','prado']};
const store={'colmeia-feliz-v2':JSON.stringify(sv)};
const G=require('../harness.js')({lang:'pt-BR',file,store});const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
const hr=()=>new Date().getHours()+':'+String(new Date().getMinutes()).padStart(2,'0');
G.step(2);
console.log('hora local',hr(),'DAY',JSON.stringify(G.DAY));
ok(G.DAY.night===0,'de manhã não é noite');
const so=G.sunOff();ok(so[0]>0&&so[1]>5,'de manhã o sol vem do leste: '+so.map(v=>v.toFixed(1)).join(','));
// borboletas e passarinhos de dia
G.step(5);ok(G.BF.s.filter(b=>b.on).length===3,'3 borboletas de dia sem maracujá nem frutas: '+G.BF.s.filter(b=>b.on).map(b=>b.sp).join(','));
ok(G.birds.filter(b=>b.g.visible).length===4,'passarinhos: sabiá, bem-te-vi, tico-tico + tiê-sangue do bebedouro = '+G.birds.filter(b=>b.g.visible).map(b=>b.sp).join(','));
ok(G.WILD.fl.filter(w=>w.ok).length>=8,'flores do mato nasceram: '+G.WILD.fl.filter(w=>w.ok).length);
// chuva forçada
s.plots[2]={t:'girassol',at:Date.now(),v:0};const at0=s.plots[2].at;
G.RAIN.force=Date.now()+60e3;G.step(1);
ok(G.RAIN.on,'começou a chover');ok(G.log.some(l=>l.type==='toast'&&/chover/.test(l.msg)),'aviso de chuva');
for(let i=0;i<40;i++)G.step(.5);
const ins=G.bees.filter(b=>b.state==='inside').length,tot=G.bees.length;
ok(ins===tot,'todas as abelhas dentro da caixa na chuva: '+ins+'/'+tot);ok(G.bees.every(b=>!b.g.visible||b.state!=='inside'),'abelhas dentro não aparecem');
ok(!G.BF.s.some(b=>b.on),'borboletas somem na chuva');
for(let i=0;i<70;i++)G.step(.5);s.plots[1]={t:'margarida',at:Date.now()-200e3,v:4};const v1=4;for(let i=0;i<400&&G.RAIN.on;i++)G.step(.05);
ok(!G.RAIN.on,'a chuva parou');
ok(s.plots[2].at<at0,'a chuva fez o broto crescer: '+((at0-s.plots[2].at)/1000).toFixed(1)+' s');
ok(s.plots[1].v<v1,'a chuva encheu o néctar da flor aberta: v '+v1+' -> '+s.plots[1].v);
ok(G.RAIN.bow>40,'arco-íris no céu ('+G.RAIN.bow.toFixed(0)+' s)');ok(G.log.some(l=>l.type==='toast'&&/arco-íris/.test(l.msg)),'aviso do arco-íris');
for(let i=0;i<20;i++)G.step(.5);
ok(G.bees.every(b=>b.state!=='inside'),'abelhas saíram depois da chuva');
// noite: vaga-lumes, nada de borboletas
const toH=H=>{const d=new Date(),c=d.getHours()+d.getMinutes()/60;let dh=H-c;if(dh<=0)dh+=24;G.skip(dh*3600)};toH(21);G.step(5);
console.log('hora',hr(),'DAY',JSON.stringify(G.DAY));
ok(G.DAY.night===1,'de noite');ok(G.FF.o.visible,'vaga-lumes acesos');ok(!G.BF.s.some(b=>b.on),'borboletas dormindo');ok(!G.birds.some(b=>b.g.visible),'passarinhos dormindo');
// primeira chuva: chega cedo para quem nunca viu
toH(10);s.rn=0;G.step(1);
const errs=G.log.filter(l=>l.type==='error');ok(!errs.length,'sem erros '+(errs[0]?errs[0].msg.slice(0,400):''));
