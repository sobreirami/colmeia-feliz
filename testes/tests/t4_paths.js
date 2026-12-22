// Ajudante anda pelas pontes até a colmeia de outra ilha, sem teleporte; visitantes chegam e saem pela ponte
const base=Date.parse('2026-12-10T12:00:00Z');
const sv={coins:5000,jars:0,seeds:{},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0}],
 land:{apiario:true,jardim:true,campo:false,pomar:false,prado:false,meliponario:false,frutas:false,praca:true,real:true,arco:true},unl:['margarida','madeira'],xp:20000,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],main:{i:0,p:0},
 daily:{key:'',list:[],b:false},weekly:{key:'',list:[],b:false},jt:{eu:0,jatai:0,mandacaia:0},deco:['banco','casinha','balanco','postes'],big:null,trophy:0,mv:2,sv:3,seen:base-5000,helpers:{jardineiro:1}};
sv.plots[27]={t:'margarida',at:base-1e6,v:99};
const store={'colmeia-feliz-v2':JSON.stringify(sv)};
const G=require('../harness.js')({lang:'pt-BR',file:process.argv[2],store});
const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
// slot 20 fica na Ilha Real (que sai do Apiário): caminho principal -> apiário -> real
const RC=G.LANDS.real.c;const path=G.pathTo(new THREE.Vector3(0,0,2),new THREE.Vector3(RC.x+1,0,RC.z)).map(p=>[+p.x.toFixed(1),+p.z.toFixed(1)]);
ok(path.length===5,'caminho atravessa 2 pontes: '+JSON.stringify(path));
const r=G.HRT.jardineiro;let maxJump=0,prev=r.pos.clone(),harvested=false,pts=[];
for(let k=0;k<1200&&!harvested;k++){G.step(.05);const d=Math.hypot(r.pos.x-prev.x,r.pos.z-prev.z);maxJump=Math.max(maxJump,d);prev=r.pos.clone();if(k%20==0)pts.push(G.islAt(r.pos));if((s.seeds.margarida|0)>0)harvested=true}
ok(harvested,'Flora foi até a Ilha Arco-íris e colheu as sementes ('+G.time().toFixed(1)+' s), ilhas no caminho: '+[...new Set(pts)].join(' > '));
ok(maxJump<.5,'sem teleporte: maior passo '+maxJump.toFixed(3));
// visitantes
let seen=false,first=null,known=new Set(G.npcs),gone=0,lastPos=new Map();for(let k=0;k<200*20;k++){for(const n of G.npcs)lastPos.set(n,[n.pos.x,n.pos.z]);G.step(.05);for(const n of G.npcs)if(!known.has(n)){known.add(n);if(!first)first=[+n.pos.x.toFixed(1),+n.pos.z.toFixed(1)];seen=true}
  for(const [n,p] of lastPos)if(!G.npcs.includes(n)&&!n.counted){n.counted=1;const a=G.PORT.end;if(Math.hypot(p[0]-a.x,p[1]-a.z)<1)gone++;else console.log('saiu longe do porto',p)}}
const a=G.PORT.end;ok(seen&&first&&Math.hypot(first[0]-a.x,first[1]-a.z)<1,'visitante chega pelo porto: '+JSON.stringify(first)+' ponte '+[a.x.toFixed(1),a.z.toFixed(1)]);
ok(gone>0,'visitantes vão embora pelo porto ('+gone+')');
ok(G.log.filter(l=>l.type==='error').length===0,'sem erros '+JSON.stringify(G.log.filter(l=>l.type==='error').slice(0,1)));
