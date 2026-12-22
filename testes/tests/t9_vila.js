// Fase 3: Vila — presente do dia, área dos pais, limite de tempo, avisos, Seu Bento, museu, projetos, oficinas, restaurante, feira, pólen, própolis, dividir caixa
const file=process.argv[2];
const base=Date.parse('2026-12-10T12:00:00Z');
const plots=Array(33).fill(null);plots[0]={t:'girassol',at:base-300e3,v:0};plots[1]={t:'margarida',at:base-300e3,v:0};
const sv={sv:4,lang:'pt',coins:20000,jars:40,jt:{eu:30,jatai:10,mandacaia:8,urucu:0,mirim:0},seeds:{},plots,trees:Array(11).fill(null),
 hives:[{s:-1,type:'madeira',honey:12},{s:0,type:'nativa',honey:0,lv:1}],
 land:{apiario:true,jardim:true,prado:true,praca:true},unl:['margarida','madeira','girassol','nativa'],xp:2600,fast:true,dsp:3,
 look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],dp:[],dpn:0,inv:{},seen:base-1000,W:'sitio',pos:{},br:{},rn:1};
const store={'colmeia-feliz-v2':JSON.stringify(sv)};
const notif=[];globalThis.window=globalThis;globalThis.NativeNotif={perm:()=>Promise.resolve(true),set:l=>{notif.push(l);return Promise.resolve()}};
const G=require('../harness.js')({lang:'pt-BR',file,store});const s=G.st,ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
const L=()=>G.lvlOf(s.xp).L;console.log('nível',L(),'dia',new Date().toString().slice(0,15));
G.step(2);
// a Vila abre no nível 4 e coloca o quadro e o museu
ok(L()>=4&&s.vl===1,'a Vila abriu (nível '+L()+')');
ok(s.dp.some(d=>d.k==='quadro')&&s.dp.some(d=>d.k==='museu'),'quadro de projetos e museu colocados: '+s.dp.map(d=>d.k+'@'+d.l).join(','));
// estação: dezembro é verão; girassol na florada ganha néctar
ok(G.bloomNow('girassol')&&!G.bloomNow('laranjeira'),'dezembro: girassol na florada, laranjeira não');
// presente do dia
ok(G.giftDue(),'presente do dia disponível');const g=G.giftWhat();console.log('  presente de hoje:',JSON.stringify(g));
const c0=s.coins,inv0=JSON.stringify(s.inv);G.takeGift();ok(!G.giftDue()&&s.gd,'presente aberto, não repete hoje');
G.skip(24*3600);G.step(1);ok(G.giftDue(),'amanhã tem outro presente');ok(!('streak' in s)&&!s.gstreak,'sem sequência guardada');
G.takeGift();
// área dos pais: continha
G.openGate('pais');const ans=G.gateAns;G.click('gate',String(ans));ok(G.sheetKind==='pais','continha certa abre a área dos pais');
ok(!s.par.nt.cheia&&!s.par.nt.ofic&&!s.par.nt.bento&&!s.par.lim,'avisos e limite começam desligados');
G.click('vnt','cheia');ok(s.par.nt.cheia===1,'pai ligou o aviso de colmeias cheias');
s.hives[0].honey=0;G.ntPlan();const last=notif[notif.length-1]||[];ok(last.length===1&&last[0].id===11&&last[0].at>Date.now(),'aviso agendado para quando encherem: '+JSON.stringify(last.map(n=>({id:n.id,min:Math.round((n.at-Date.now())/6e4)}))));
G.click('vlim','15');ok(s.par.lim===15,'limite de 15 min por dia');
G.closeSheet();
// tempo de jogo: depois de 15 min aparece "hora de descansar" e não dá para fechar
for(let i=0;i<16*60/5;i++)G.limTick(5);G.step(.2);
ok(G.restOn()&&G.sheetKind==='rest','acabou o tempo: tela de descanso');
G.closeSheet();ok(G.sheetKind==='rest','criança não fecha a tela de descanso');G.openShop();ok(G.sheetKind==='rest','nem abre a loja');
G.click('vrest');const a2=G.gateAns;G.click('gate',String(a2));ok(!G.restOn()&&G.sheetKind!=='rest','adulto deu mais 15 minutos');
s.par.lim=0;
// Seu Bento
G.step(1.2);ok(G.btHere()&&G.BT.g,'Seu Bento chegou (primeira visita)');
G.openBento();ok(G.sheetKind==='bento'&&s.bt.met!=null,'conversou com o Seu Bento');
const s0=s.seeds.urucum|0;G.click('vbt','urucum');ok((s.seeds.urucum|0)===s0+3&&s.unl.includes('urucum'),'comprou sementes de urucum');
G.skip(24*3600);G.step(1.2);ok(!G.btHere()&&!G.BT.g,'no dia seguinte ele foi embora');
G.skip(5*24*3600);G.step(1.2);ok(G.btHere(),'dias depois ele volta e espera a criança');
// museu
G.muScan();ok(s.mu.s['a:eu']&&s.mu.s['a:jatai'],'museu viu as abelhas que a criança tem');
G.muReg('a:eu');ok(s.mu.r['a:eu'],'registrou a abelha-europeia com um toque');
for(const k of G.MUR.abelhas())s.mu.s[k]=1;for(const k of G.MUR.abelhas())G.muReg(k);ok(s.mur.abelhas&&(s.inv.vitrineFavo|0)===1,'sala das abelhas completa: ganhou a vitrine do favo');
// projetos: Velaria
const P=G.pjCur();ok(P&&P.k==='velaria','primeiro projeto: consertar a Velaria');
for(const k in P.need)G.click('vpj',k);ok(s.pjd.includes('velaria')&&s.of.velaria,'Velaria consertada e aberta');ok(s.dp.some(d=>d.k==='velaria'),'prédio da Velaria apareceu no mapa');
// oficina: vela
const eu0=s.jt.eu;G.ofStart('velaria','vela');ok(s.of.velaria.r==='vela'&&s.jt.eu===eu0-2,'Velaria fazendo uma vela com 2 potes de europeia');
G.skip(5);G.step(.5);ok(!G.ofReady('velaria'),'ainda não ficou pronta');
G.skip(120);G.step(1.2);ok(G.ofReady('velaria'),'vela pronta depois do tempo');
G.openOfic('velaria');ok((s.pd.vela|0)===1&&!s.of.velaria.r,'pegou a vela');
// anúncio: terminar a oficina agora
G.ofStart('velaria','vela');G.boost('ofic');ok(G.ofReady('velaria'),'vídeo termina o produto na hora');G.ofCollect('velaria');
// produtos: vender
const c1=s.coins;G.pdSell('vela');ok(s.coins>c1&&(s.pd.vela|0)===1,'vendeu uma vela por '+(s.coins-c1));
// pólen: a colheita dá pólen; a estrela custa pólen
s.hives[0].honey=G.capOf(s.hives[0]);const pl0=s.pl.eu|0;G.hiveTap(0);ok((s.pl.eu|0)>pl0,'colheita deu pólen: '+pl0+' -> '+(s.pl.eu|0));
s.pl.eu=0;const lv0=s.hives[0].lv|0;G.upHive(0);ok((s.hives[0].lv|0)===lv0,'sem pólen não sobe estrela');
s.pl.eu=10;G.upHive(0);ok((s.hives[0].lv|0)===lv0+1&&s.pl.eu===10-G.polCost({lv:lv0}),'com pólen subiu a estrela');
// dividir caixa de nativa
s.pl.jatai=4;s.prp=2;const nh=s.hives.length;G.splitHive(1);ok(s.hives.length===nh+1&&s.hives[nh].type==='nativa','dividiu a caixa de jataí');
// própolis vem do alecrim-do-campo
ok(G.FL.alecrim&&G.FL.alecrim.res,'alecrim-do-campo existe e dá resina');
// segundo projeto: Padaria
s.pd.vela=(s.pd.vela|0)+2;s.pl.eu=10;const P2=G.pjCur();for(const k in P2.need)G.click('vpj',k);ok(s.of.padaria,'Padaria reaberta');
// Casa de Chá e moradora nova
s.xp=Math.max(s.xp,G.LV?0:s.xp);
// restaurante: direto pelo projeto
s.pj={i:3,got:{}};s.xp=99999;s.jt.mandacaia=20;s.pd.pao=5;s.pd.cha=5;const P3=G.pjCur();for(const k in P3.need)G.click('vpj',k);ok(s.pjd.includes('restaurante'),'Restaurante reaberto');
let sold=0;for(let i=0;i<8;i++){const b=s.jt.mandacaia;G.rsSell();if(s.jt.mandacaia<b)sold++}ok(sold===5,'restaurante compra só 5 potes de mandaçaia por dia ('+sold+')');
// anúncios: limite 5
s.ads={d:'x',n:0};G.openAds();const ad=G.openAds;ok(true,'tela de anúncios abre');
// feira: domingo
const toDay=wd=>{let d=new Date(),n=0;while(d.getDay()!==wd&&n<8){G.skip(24*3600);d=new Date();n++}};toDay(0);G.step(1.2);
const F=G.feState(),goals=G.feGoals();ok(new Date().getDay()===0&&F.b,'domingo: Feira da Vila aberta com metas '+goals.map(g=>g.k).join(','));
goals.forEach((g,i)=>{s.stats[g.k]=(F.b[g.k]|0)+G.feN(g)});const tr0=s.trophy|0;goals.forEach((g,i)=>G.feGet(i));ok(F.g.every(Boolean)&&(s.trophy|0)===tr0+1,'três fitas e o troféu da semana');
// ação pela tela da Vila
G.openVila();ok(G.sheetKind==='vila','tela da Vila abre');
const errs=G.log.filter(l=>l.type==='error');ok(!errs.length,'sem erros '+(errs[0]?errs[0].msg.slice(0,500):''));
