// Fase 2: enfeites (migração, compra, colocar, girar, guardar, beleza, hotel, assentos, festas)
const base=Date.parse('2026-12-10T12:00:00Z');
const file=process.argv[2];
const old={sv:3,coins:50000,jars:0,seeds:{},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0}],
 land:{apiario:true,jardim:true,campo:false,pomar:false,prado:false,meliponario:false,frutas:false,praca:true,mata:false},unl:['margarida','madeira','girassol'],xp:60000,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],
 deco:['banco','postes','chafariz','arcoiris','casaArv'],jt:{eu:0,jatai:0,mandacaia:0},seen:base-1000,kit:['apiario','jardim','praca']}; // kit já dado: aqui o teste é a migração (os kits têm o t12)
const store={'colmeia-feliz-v2':JSON.stringify(old)};
const G=require('../harness.js')({lang:'pt-BR',file,store});const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
ok(!('deco' in s)&&Array.isArray(s.dp),'save antigo: lista de enfeites convertida');
ok(s.dp.length===4&&s.dp.some(d=>d.k==='poste')&&s.dp.some(d=>d.k==='arcoiris'&&d.l==='main')&&s.dp.some(d=>d.k==='banco'&&d.l==='praca'),'enfeites antigos no lugar: '+s.dp.map(d=>d.k+'@'+d.l).join(','));
ok((s.inv.poste|0)===1&&(s.inv.casaArv|0)===1,'postes viram 2 postes; casa na árvore (ilha não comprada) fica guardada: '+JSON.stringify(s.inv));
G.step(2);
{const vk=['quadro','museu'],n=s.dp.filter(d=>!vk.includes(d.k)&&G.dpRT[d.i]).length;ok(n===4&&s.dp.filter(d=>vk.includes(d.k)).length===2,'enfeites aparecem no mundo ('+n+'), mais o quadro e o museu da Vila');}
const b0=G.BEAU.main.v;
// compra
const c0=s.coins;G.buyDeco('vaso');const v=s.dp.find(d=>d.k==='vaso');
ok(v&&s.coins===c0-25&&!(s.inv.vaso>0),'comprou vaso por 25 e ele já foi colocado: '+JSON.stringify(v));
ok(G.ARR.on&&G.ARR.sel==='d'+v.i,'modo Arrumar abre com o vaso escolhido');
G.step(2);ok(G.BEAU[v.l].v>=(v.l==='main'?b0:0)+1,'beleza da ilha subiu: '+JSON.stringify(G.BEAU[v.l]));
// colisão
const R=G.dpRT[v.i];const other=s.dp.find(d=>d!==v&&d.l===v.l);if(other){const p=G.dpRT[other.i].p;ok(!G.canPlace('d'+v.i,p),'não cabe em cima de outro enfeite')}
// girar
const r0=v.r|0;G.dpRot(v.i);ok((v.r|0)===(r0+1)%4,'girou');
// guardar e colocar de novo
G.dpStore(v.i);ok(!s.dp.includes(v)&&s.inv.vaso===1&&!G.dpRT[v.i],'guardou o vaso: inv '+s.inv.vaso);
ok(G.dpPlace('vaso')&&s.inv.vaso===undefined,'colocou de novo pelos Guardados');
// sem limite
let n=0;for(let i=0;i<6;i++){G.buyDeco('cerca');n++}ok(s.dp.filter(d=>d.k==='cerca').length===6,'6 cercas: sem limite por item');
// hotel de abelhas
s.plots[0]={t:'margarida',at:G.time()*1000+base-1e7,v:0};const bud0=G.budF(s.plots[0]);
G.buyDeco('hotel');const h=s.dp.find(d=>d.k==='hotel');
// leva o hotel para perto do canteiro 0
G.step(2);const far=!G.HB.has(0);const q=G.plotPos[0].clone().add(new THREE.Vector3(0,0,-2.5));
G.moveObj('d'+h.i,q);G.commitPos('d'+h.i);G.step(2);ok(G.HB.has(0)&&G.budF(s.plots[0])===bud0+(far?2:0),'hotel perto do canteiro: flor aguenta '+G.budF(s.plots[0])+' visitas (antes '+bud0+')');
// festas: natal sim, junina não
G.st.xp=1e6;G.dCat='festa';const html=G.decoTabHTML();
ok(html.includes('data-k="arvoreNatal"')&&!html.includes('data-k="fogueira"'),'em dezembro vende enfeites de Natal e não os da Festa Junina');
let bad=[];for(const c of ['parque','jardim','luz','agua','bichos','abelhas','gigante','festa','mundo','inv']){G.dCat=c;try{G.decoTabHTML()}catch(e){bad.push(c+':'+e.message)}}ok(!bad.length,'todas as abas da loja abrem '+bad.join(';'));
// assentos
G.buyDeco('banco');G.step(.5);const bs=s.dp.filter(d=>d.k==='banco');const L=bs[bs.length-1].l;ok(G.seatsOn(L).length>=2,'banco tem 2 lugares para sentar ('+G.seatsOn(L).length+')');
// visitantes por beleza
G.step(60);ok(G.npcs.length>=1,'visitantes andando: '+G.npcs.length);
const errs=G.log.filter(l=>l.type==='error');ok(!errs.length,'sem erros '+(errs[0]?errs[0].msg.slice(0,300):''));
