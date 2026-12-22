// Fase 4: mundos — nível 120, viagem de balão, cada mundo guarda o seu e continua fazendo mel, regras de cada bioma,
// Dona Jandira, Seu Raúl, bichos e salas do museu, pedidos de outros mundos, enfeites "Do mundo", Vila só no Sítio.
const file=process.argv[2];
const H=require('../harness.js');
const base=Date.parse('2026-12-10T12:00:00Z');
let pass=0,fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++};
const need=L=>L<30?40+L*40:1240+(L-30)*12,xpFor=L=>{let x=0;for(let k=1;k<L;k++)x+=need(k);return x};
const KEY='colmeia-feliz-v2',sv0=s=>JSON.parse(s[KEY]);
const errs=G=>G.log.filter(l=>l.type==='error');
const toasts=(G,re)=>G.log.filter(l=>l.type==='toast'&&re.test(l.msg)).map(l=>l.msg);
const look={char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned=['veu','apic_branco','couro','nenhum','humano','nenhuma'];

// ---------- 1. save antigo (v4) com muito XP: fica no nível 30, sem pular mundos ----------
{const s={sv:4,lang:'pt',coins:100,jars:0,jt:{eu:0},seeds:{},plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'madeira',honey:0}],
  land:{apiario:true,jardim:true},unl:['margarida','madeira','girassol'],xp:50000,fast:true,look,owned,dp:[],dpn:0,inv:{},seen:base-1000,W:'sitio',pos:{},br:{},rn:1};
 const st={[KEY]:JSON.stringify(s)};const G=H({file,store:st,lang:'pt-BR'});
 ok(G.st.sv===5&&G.st.xp===xpFor(30)+Math.floor(need(30)*.9)&&G.lvlOf(G.st.xp).L===30,'save v4 com 50000 XP fica no nível 30 (xp '+G.st.xp+')');
 const m=G.lvlOf(xpFor(120)+999999);ok(m.L===120&&m.max,'nível máximo 120');ok(G.lvlOf(xpFor(119)).L===119&&!G.lvlOf(xpFor(119)).max,'119 ainda não é o máximo');}

// ---------- 2. Sítio no nível 29: sobe para 30 e abre a Mata Atlântica ----------
const plots=Array(33).fill(null);plots[0]={t:'girassol',at:base-300e3,v:0};plots[1]={t:'margarida',at:base-300e3,v:0};
const sv={sv:5,lang:'pt',coins:200000,jars:40,jt:{eu:30,jatai:10,mandacaia:8,urucu:0,mirim:0},seeds:{},plots,trees:Array(11).fill(null),
 hives:[{s:-1,type:'madeira',honey:0},{s:0,type:'nativa',honey:0,lv:1}],land:{apiario:true,jardim:true,prado:true,praca:true},
 unl:['margarida','madeira','girassol','nativa'],xp:xpFor(30)-3,fast:true,dsp:3,look,owned,dp:[],dpn:0,inv:{},seen:base-1000,W:'sitio',pos:{},br:{},rn:1};
const store={[KEY]:JSON.stringify(sv)};
let G=H({file,store,lang:'pt-BR'}),X=G.X,s=G.st,reloads=0;G.onReload=()=>reloads++;
const L=()=>G.lvlOf(G.st.xp).L;
G.step(2);ok(L()===29&&X.MW&&!X.MW.trip,'nível 29 no Sítio');
ok(X.here('margarida')&&!X.here('quaresmeira')&&!X.here('chanana')&&X.htHere('madeira')&&!X.htHere('c_guaraipo'),'no Sítio: plantas e caixas dos outros mundos não aparecem');
ok(!X.travel('mata')&&s.W!=='mata','antes do nível 30 o balão não viaja');
G.closeSheet();
// sobe de nível pelo jeito normal (plantando duas flores: +4 XP)
{const fr=s.plots.map((p,i)=>i).filter(i=>!s.plots[i]&&(!G.plotLand[i]||s.land[G.plotLand[i]]));G.sel='margarida';G.plotTap(fr[0]);G.plotTap(fr[1]);}G.step(3);
ok(L()===30,'subiu para o nível 30');
ok(toasts(G,/🎈 Mata Atlântica/).length>0,'o aviso de nível novo fala do mundo novo: '+toasts(G,/Nível|nível/).slice(-1));
G.step(3);ok((s.wr||[]).includes('mata')&&toasts(G,/mundo novo abriu/i).length===1,'aviso "um mundo novo abriu" uma vez só');
X.openTrip();ok(G.sheetKind==='trip','tela do balão abre');G.closeSheet();
// 3. a missão de viajar existe e fala da Mata
const iT=G.MAIN.findIndex(m=>m.own==='w_mata');ok(iT>0&&/Mata Atlântica/.test(X.mtxt(G.MAIN[iT])),'missão: '+X.mtxt(G.MAIN[iT]));
s.main={i:iT,p:0};X.syncMain();ok(s.main.p===0,'missão de viajar ainda não feita');
// enfeites do mundo: a aba "Do mundo" do Sítio não vende os da Mata
G.dCat='mundo';{const h=G.decoTabHTML();ok(!/data-k="cachoeira"|data-k="mico"/.test(h),'no Sítio a aba Do mundo não mostra os enfeites da Mata')}
// Vila só no Sítio: Seu Bento aparece aqui
const jt0=s.jt.eu,coins0=s.coins,sitioPlots=JSON.stringify(s.plots);
// ---------- 4. viagem para a Mata ----------
ok(X.travel('mata')===true&&X.MW.trip,'viagem de balão começou');
{const o=sv0(store);ok(o.W==='mata'&&o.arr===2&&o.worlds&&o.worlds.sitio&&JSON.stringify(o.worlds.sitio.plots)===sitioPlots&&o.wl.sitio>0,'o save já diz Mata, guardou o Sítio e a hora da saída');
 ok(o.hives.length===1&&o.hives[0].type==='c_guaraipo'&&o.plots.every(p=>!p)&&o.wv.includes('mata'),'a Mata começa com 1 caixa de guaraipo e canteiros vazios');}
G.step(2);ok(reloads===1,'recarregou a página atrás do balão');ok(!errs(G).length,'sem erros no Sítio '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
const tLeft=G.time();
// ---------- 5. chegada na Mata ----------
G=H({file,store,lang:'pt-BR',sim0:tLeft+3});X=G.X;s=G.st;G.onReload=()=>reloads++;
ok(G.LANDS.apiario.n[0]==='Clareira das Abelhas'&&G.LANDS.castelo.n[0]==='Ilha do Tucano','ilhas da Mata com nomes novos');
ok(s.W==='mata'&&s.hives[0].type==='c_guaraipo'&&s.arr===2,'acordou na Mata com a caixa de guaraipo');
ok(X.here('quaresmeira')&&!X.here('chanana')&&X.here('margarida')&&X.htHere('c_guaraipo')&&X.htHere('c_irai')&&!X.htHere('c_jandaira'),'na Mata: quaresmeira e caixas da Mata sim, da Caatinga não');
X.arrive();G.step(3);ok(!s.arr&&toasts(G,/Boas-vindas à Mata Atlântica/).length===1,'boas-vindas: '+toasts(G,/Boas-vindas/)[0]);
ok(G.sheetKind==='arrive'&&(s.seeds.quaresmeira|0)===2&&(s.wg||[]).includes('mata'),'presente de chegada: 2 mudas de quaresmeira');
X.openArrival();ok((s.seeds.quaresmeira|0)===2,'o presente não repete');G.closeSheet();
s.main={i:iT,p:0};X.syncMain();ok(s.main.p===1,'missão de viajar para a Mata cumprida');
ok(s.coins===coins0&&s.jt.eu===jt0,'moedas e potes vieram junto ('+s.coins+')');
G.step(2);ok(s.spx.includes('guaraipo'),'guaraipo veio de balão: a caixa dela passa a ser vendida em todo mundo');
ok(X.MW.z.length===3&&X.MW.z.map(z=>z.k).sort().join()==='mico,sagui,tucano','três bichos da Mata na ilha: '+X.MW.z.map(z=>z.k));
G.step(5);ok(Object.keys(s.mu.s).some(k=>k.startsWith('z:')),'o museu já viu um bicho da Mata');
ok(X.muRooms().some(R=>R.k==='w_mata')&&!X.muRooms().some(R=>R.k==='w_caatinga'),'sala da Mata no museu; Caatinga ainda não');
ok(X.muItem('z:mico')&&X.muItem('z:mico').n[0]==='Mico-leão-dourado','museu conhece o mico-leão-dourado');
// árvores da Mata: plantar quaresmeira (ilha principal)
{const ti=s.trees.findIndex((p,i)=>!p&&!G.treeLand[i]);G.sel='quaresmeira';X.treeTap(ti);ok(s.trees[ti]&&s.trees[ti].t==='quaresmeira'&&s.seeds.quaresmeira===1,'plantou uma quaresmeira (árvore '+ti+')');
 // regra da Mata: abelha que visita árvore traz resina
 const p0=+s.prp||0,b={tg:['t',ti],carry:1};X.wCarry(b);ok(Math.abs((+s.prp||0)-p0-.5)<1e-9&&b.carry===1,'resina: +0,5 de própolis por visita a árvore');}
// enfeites da Mata
G.dCat='mundo';{const h=G.decoTabHTML();ok(/data-k="mico"/.test(h)&&/data-k="bromelias"/.test(h)&&!/data-k="tucano"/.test(h)&&/Cachoeira/.test(h)&&!/data-k="cachoeira"/.test(h)&&!/Mandacaru|Carroça/.test(h),'aba Do mundo: mico e bromélias à venda, tucano no nível 31, cachoeira só pelo museu, nada da Caatinga')}
G.buyDeco('cachoeira');ok(!s.dp.some(d=>d.k==='cachoeira')&&!(s.inv.cachoeira>0),'prêmio do museu não se compra');
{const ks=['bromelias','mico'];for(const k of ks)G.buyDeco(k);G.step(1);ok(ks.every(k=>s.dp.some(d=>d.k===k)),'comprou e colocou bromélias e mico');
 const iD=G.MAIN.findIndex(m=>m.own==='wdk_mata');s.main={i:iD,p:0};X.syncMain();ok(s.main.p>=2,'missão de enfeites da Mata: '+s.main.p);}
// mais uma caixa da Mata: missão de caixas
{const iS=G.MAIN.findIndex(m=>m.own==='wsp_mata');s.main={i:iS,p:0};X.syncMain();ok(s.main.p===1,'missão de caixas: 1 de 2');
 G.sTab='hives';G.click('bhive','c_irai');ok(s.hives.length===1&&toasts(G,/Compre primeiro: Clareira das Abelhas/).length===1,'sem ilha para caixas: pede a Clareira das Abelhas');
 G.buyLand('apiario');ok(s.land.apiario,'comprou a Clareira das Abelhas');
 G.buyHive(G.freeSlot(),'c_guaraipo');X.syncMain();ok(s.hives.length===2&&s.main.p===2,'comprou mais uma guaraipo: 2 de 2');}
const placeAll=w=>{const ks=Object.keys(globalThis.CF2.D).filter(k=>globalThis.CF2.D[k].w===w);for(const k of ks){s.inv[k]=(s.inv[k]|0)+1;G.dpPlace(k)}G.step(1);
  const pl=ks.filter(k=>s.dp.some(d=>d.k===k)&&G.dpRT[s.dp.find(d=>d.k===k).i]);ok(ks.length===5&&pl.length+ks.filter(k=>(s.inv[k]|0)>0).length>=5&&pl.length>=3,'enfeites de '+w+' montados: '+pl.join(',')+(pl.length<5?' (guardados: '+ks.filter(k=>!pl.includes(k))+')':''))};
placeAll('mata');
// a Vila fica no Sítio
ok(!G.btHere(),'Seu Bento não aparece na Mata');G.vilaPlace('velaria');ok((s.vq||[]).includes('velaria')&&!s.dp.some(d=>d.k==='velaria'),'prédio da Vila espera a volta ao Sítio');
// as abelhas da Mata trabalham
G.step(60);ok(!errs(G).length,'1 min na Mata sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
// ---------- 6. volta ao Sítio depois de 3 horas: o Sítio fez mel ----------
G.skip(3*3600);G.step(1);
ok(X.travel('sitio'),'volta para o Sítio');G.step(2);ok(reloads===2,'recarregou');
{const o=sv0(store);ok(o.W==='sitio'&&o.worlds.mata&&o.worlds.mata.hives.length===2&&o.arr===1&&!o.worlds.sitio,'Mata guardada; Sítio de volta')}
const tBack=G.time();
G=H({file,store,lang:'pt-BR',sim0:tBack+2});X=G.X;s=G.st;G.onReload=()=>reloads++;
ok(s.W==='sitio'&&JSON.stringify(s.plots.map(p=>p&&p.t))===JSON.stringify(JSON.parse(sitioPlots).map(p=>p&&p.t)),'canteiros do Sítio como estavam');
ok(X.MW.off>0&&s.hives.every(h=>h.honey>=G.capOf(h)),'enquanto a criança estava na Mata, o Sítio encheu as caixas ('+X.MW.off+' potes)');
X.arrive();G.step(4);ok(toasts(G,/De volta ao Sítio/).length===1&&toasts(G,/Enquanto você estava fora/).length===1,'boas-vindas de volta e aviso do mel: '+toasts(G,/Enquanto/)[0]);
ok(G.sheetKind!=='arrive','sem presente de chegada no Sítio');
G.step(2);ok(s.dp.some(d=>d.k==='velaria')&&!(s.vq||[]).length,'a Velaria que esperava foi colocada no Sítio');
ok(X.htHere('c_guaraipo')&&!X.htHere('c_irai'),'no Sítio já vende a caixa de guaraipo (veio de balão), a de iraí não');
ok(!X.here('quaresmeira'),'quaresmeira continua só na Mata');
// pedidos de outros mundos
{const R=Math.random;Math.random=()=>0;const o=X.xwOrder({it:{eu:2},pay:50});Math.random=R;ok(o.x==='mata'&&o.it.guaraipo===2&&o.pay===50+95,'Correio pede mel de guaraipo da Mata e paga mais: '+JSON.stringify(o))}
{let n=0;for(let i=0;i<300;i++){const o=X.genOrder();if(o.x)n++}ok(n>50&&n<170,'cerca de 1 em 3 pedidos é de outro mundo ('+n+'/300)')}
ok(X.bigSp().includes('guaraipo')||X.bigSp().includes('guaraipo')||X.bigSp().includes('guaraipo'),'a encomenda grande pode pedir mel de outro mundo');
G.skip(3600);G.step(1);ok(X.wFull('mata')===2,'tela do balão: 2 caixas cheias esperando na Mata');
X.openTrip();ok(G.sheetKind==='trip','tela do balão com os 7 mundos');G.closeSheet();
ok(!X.travel('caatinga'),'Caatinga fechada no nível 30');
// ---------- 7. Caatinga (nível 45): Dona Jandira, seca e florada ----------
s.xp=xpFor(45);G.step(2);ok(X.travel('caatinga'),'viaja para a Caatinga');G.step(2);
G=H({file,store,lang:'pt-BR',sim0:G.time()+2});X=G.X;s=G.st;G.onReload=()=>reloads++;
ok(s.W==='caatinga'&&s.hives[0].type==='c_jandaira'&&X.MW.J,'Caatinga com caixa de jandaíra e a Dona Jandira');placeAll('caatinga');
X.arrive();G.step(3);ok((s.seeds.chanana|0)===4&&(s.seeds.catanduva|0)===2,'presente: sementes de chanana e mudas de catanduva');G.closeSheet();
const sc=X.splitCost('jandaira');ok(sc['j:jandaira']===1&&sc['pl:jandaira']===2&&sc.prp===1,'com a Dona Jandira dividir custa a metade: '+JSON.stringify(sc));
X.openJandira();ok(G.sheetKind==='jandira'&&s.jd===1&&s.prp>=3,'Dona Jandira dá 3 de própolis e ensina a dividir');const pj=s.prp;X.openJandira();ok(s.prp===pj,'o presente dela é uma vez só');G.closeSheet();
ok(X.rainP()===.12,'na Caatinga quase não chove');
{const pi=s.plots.findIndex((p,i)=>!p&&!G.plotLand[i]&&!X.MW.wet.has(i));G.sel='chanana';X.plotTap(pi);ok(s.plots[pi]&&s.plots[pi].t==='chanana'&&G.stageF(s.plots[pi])<3,'plantou chanana');
 s.fl=0;G.rainStart();G.rainStop(true);ok(G.stageF(s.plots[pi])===3&&s.fl>Date.now(),'depois da chuva tudo floresce e começa a florada');
 ok(toasts(G,/Choveu no sertão/).length===1,'aviso da chuva no sertão');
 const b={tg:['f',pi],carry:1};X.wCarry(b);ok(b.carry===2,'florada: mel em dobro');}
ok(!X.travel('amazonia'),'Amazônia fechada no nível 45');
ok(!G.btHere(),'Seu Bento não aparece na Caatinga');
G.step(30);ok(!errs(G).length,'Caatinga sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
// ---------- 8. Amazônia (60): passarelas com barco, chuva quase todo dia, Seu Raúl ----------
s.xp=xpFor(60);G.step(2);ok(X.travel('amazonia'),'viaja para a Amazônia');G.step(2);
G=H({file,store,lang:'pt-BR',sim0:G.time()+2});X=G.X;s=G.st;G.onReload=()=>reloads++;
ok(s.W==='amazonia'&&X.MW.Rl&&X.MW.riv,'Amazônia com rio e Seu Raúl');placeAll('amazonia');X.arrive();G.step(3);G.closeSheet();
ok(X.rainP()===.5,'na Amazônia chove muito');
{const e=X.EDGES[0];ok(X.brStyle(e)==='barco','ponte padrão da Amazônia: passarela com barco');X.buildBridge(e);ok(!!X.bridgeRT[e.k],'passarela construída')}
s.post={list:[{it:{eu:2},pay:60,exp:Date.now()+20*60e3,pk:false},{it:{jatai:1},pay:40,exp:Date.now()+20*60e3,pk:true}],next:Date.now()+1e7,seq:0};
{const e0=s.post.list[0].exp,e1=s.post.list[1].exp;X.openRaul();ok(G.sheetKind==='raul','Seu Raúl conversa');X.raulGo();
 ok(s.post.list[0].exp===e0+30*60e3/6&&s.post.list[1].exp===e1&&s.rl>0,'Seu Raúl dá +30 min nos pedidos não embalados');
 X.raulGo();ok(s.post.list[0].exp===e0+30*60e3/6,'só uma vez por dia');G.closeSheet();}
G.step(30);ok(!errs(G).length,'Amazônia sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
// ---------- 9. Cerrado (75): sem chuva de maio a setembro; ipê florido dá mais néctar ----------
s.xp=xpFor(75);G.step(2);ok(X.travel('cerrado'),'viaja para o Cerrado');G.step(2);
G=H({file,store,lang:'pt-BR',sim0:G.time()+2});X=G.X;s=G.st;X.arrive();G.step(3);G.closeSheet();
ok(s.W==='cerrado'&&X.rainP()===.3,'Cerrado em dezembro: chove normal');placeAll('cerrado');
const ti=s.trees.findIndex((p,i)=>!p&&!G.treeLand[i]);G.sel='ipe';X.treeTap(ti);ok(s.trees[ti]&&s.trees[ti].t==='ipe','plantou um ipê');
G.step(5);
G.save();{const st2=JSON.parse(store[KEY]);st2.seen=Date.parse('2027-07-15T15:00:00Z')-1000;store[KEY]=JSON.stringify(st2)}
G=H({file,store,lang:'pt-BR',base:Date.parse('2027-07-15T15:00:00Z')});X=G.X;s=G.st;G.onReload=()=>reloads++;G.step(1);
ok(X.rainP()===0,'Cerrado em julho: sem chuva');
{const b={tg:['t',ti],carry:1};const fl=G.bloomNow('ipe');X.wCarry(b);ok(fl&&b.carry===3,'ipê florido em julho: +2 de néctar por visita ('+b.carry+')')}
G.step(30);ok(!errs(G).length,'Cerrado sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
// ---------- 10. Pantanal (90): cheia e vazante ----------
s.xp=xpFor(90);G.step(2);ok(X.travel('pantanal'),'viaja para o Pantanal');G.step(2);
{const st2=JSON.parse(store[KEY]);st2.seen=Date.parse('2027-01-10T15:00:00Z')-1000;store[KEY]=JSON.stringify(st2)}
G=H({file,store,lang:'pt-BR',base:Date.parse('2027-01-10T15:00:00Z')});X=G.X;s=G.st;G.onReload=()=>reloads++;X.arrive();G.step(3);G.closeSheet();
placeAll('pantanal');s.land.prado=true;s.land.arco=true;X.wRule();
ok(X.MW.ph==='cheia'&&X.MW.wet.size>0,'janeiro no Pantanal: cheia, '+X.MW.wet.size+' canteiros alagados');
{const wi=[...X.MW.wet][0];G.sel='margarida';X.plotTap(wi);ok(!s.plots[wi]&&toasts(G,/Ilha alagada/).length>=1,'não dá para plantar em ilha alagada');
 s.plots[wi]={t:'margarida',at:Date.now()-1e7,v:0};ok(!X.targets('plebeia').some(([k,i])=>k==='f'&&i===wi),'abelhas não vão a flores alagadas');
 const di=s.plots.findIndex((p,i)=>!p&&!G.plotLand[i]);s.plots[di]={t:'margarida',at:Date.now()-1e7,v:0};ok(X.targets('plebeia').some(([k,i])=>k==='f'&&i===di),'flor em terra seca recebe abelhas');
 s.plots[wi]=null;}
G.step(5);
G.save();{const st2=JSON.parse(store[KEY]);st2.seen=Date.parse('2027-04-10T15:00:00Z')-1000;store[KEY]=JSON.stringify(st2)}
G=H({file,store,lang:'pt-BR',base:Date.parse('2027-04-10T15:00:00Z')});X=G.X;s=G.st;G.onReload=()=>reloads++;G.step(1.2);
ok(X.MW.ph==='vaz'&&X.MW.wet.size===0,'abril: vazante, nada alagado');
{const vi=s.plots.findIndex((p,i)=>!p&&['prado','arco'].includes(G.plotLand[i]));G.sel='margarida';X.plotTap(vi);const age=(Date.now()-s.plots[vi].at)/1000;
 ok(s.plots[vi]&&age>=G.FL.margarida.grow*.5-1,'vazante: flor plantada em ilha que alagou nasce na metade do tempo ('+Math.round(age)+'s de '+G.FL.margarida.grow+')');}
G.step(30);ok(!errs(G).length,'Pantanal sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
// ---------- 11. Pampa (105): manhãs frias no inverno, flores do campo na primavera ----------
s.xp=xpFor(105);G.step(2);ok(X.travel('pampa'),'viaja para o Pampa');G.step(2);
{const st2=JSON.parse(store[KEY]);st2.seen=Date.parse('2027-07-10T11:00:00Z')-1000;store[KEY]=JSON.stringify(st2)}
G=H({file,store,lang:'pt-BR',base:Date.parse('2027-07-10T11:00:00Z')});X=G.X;s=G.st;X.arrive();G.step(4);G.closeSheet();
{const fr=s.plots.map((p,i)=>i).filter(i=>!s.plots[i]&&!G.plotLand[i]).slice(0,4);for(const i of fr)s.plots[i]={t:'margarida',at:Date.now()-1e7,v:0};G.syncPlants(true)}
ok(new Date().getHours()===8&&X.MW.cold,'Pampa em julho às 8 h: manhã fria');
G.step(20);ok(G.bees.length>0&&G.bees.every(b=>b.state!=='toFlower'&&b.state!=='atFlower'),'as abelhas esperam o sol dentro da caixa');
G.skip(2.2*3600);{const out=()=>G.bees.some(b=>b.state==='toFlower'||b.state==='atFlower'||b.state==='toHome');for(let k=0;k<12&&!out();k++){if(G.RAIN.on)G.rainStop();G.step(5)}ok(!X.MW.cold&&out(),'depois das 10 h elas saem')}
G.save();{const st2=JSON.parse(store[KEY]);st2.seen=Date.parse('2027-10-10T15:00:00Z')-1000;store[KEY]=JSON.stringify(st2)}
G=H({file,store,lang:'pt-BR',base:Date.parse('2027-10-10T15:00:00Z')});X=G.X;s=G.st;G.step(1);
{const fi=s.plots.findIndex((p,i)=>!p&&!G.plotLand[i]);s.plots[fi]={t:'macela',at:Date.now()-1e7,v:0};const b={tg:['f',fi],carry:1};X.wCarry(b);ok(b.carry===2,'primavera no Pampa: flores do campo dão +1')}
// museu: sala da Mata completa dá a cachoeira
{for(const k of G.MUR.w_mata())s.mu.s[k]=1;for(const k of G.MUR.w_mata())G.muReg(k);ok(s.mur.w_mata&&(s.inv.cachoeira|0)>=1,'sala da Mata completa no museu: ganhou uma cachoeira')}
ok(X.muRooms().length===G.VV.ROOMS.length,'todas as salas dos mundos visitados no museu ('+X.muRooms().length+')');
// enfeites de todos os mundos: os 5 do Pampa
placeAll('pampa');
s.xp=xpFor(120)+5e5;G.step(3);ok(L()===120,'nível 120 é o máximo');
G.step(30);ok(!errs(G).length,'Pampa sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
// ---------- 12. de volta ao Sítio com todos os mundos guardados ----------
ok(X.travel('sitio'),'volta ao Sítio');G.step(2);
G=H({file,store,lang:'pt-BR',base:Date.parse('2027-10-10T15:00:00Z'),sim0:60});X=G.X;s=G.st;X.arrive();G.step(4);
ok(['mata','caatinga','amazonia','cerrado','pantanal','pampa'].every(w=>X.wOk(s.worlds[w])),'os seis mundos guardados no save');
ok(s.worlds.mata.hives.length===2&&s.worlds.mata.dp.some(d=>d.k==='cachoeira'||d.k==='mico'),'Mata do jeito que ficou');
ok(JSON.stringify(store[KEY]).length<400e3,'save ainda pequeno: '+Math.round(store[KEY].length/1024)+' KB');
G.step(30);ok(!errs(G).length,'Sítio sem erros '+(errs(G)[0]?errs(G)[0].msg.slice(0,300):''));
console.log('\n'+pass+' PASS, '+fail+' FAIL');
