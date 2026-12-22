// Fase 5: ilhas mais vivas — expansões dentro das ilhas, árvores nativas, enfeites que vêm com cada ilha,
// Castelo de Mel (adega + pedido da Rainha), despensa fácil de achar, mundos levam o kit junto.
const file=process.argv[2];
const H=require('../harness.js');
const base=Date.parse('2026-12-10T12:00:00Z');
let pass=0,fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++};
const KEY='colmeia-feliz-v2';
const need=L=>L<30?40+L*40:1240+(L-30)*12,xpFor=L=>{let x=0;for(let k=1;k<L;k++)x+=need(k);return x};
const errs=G=>G.log.filter(l=>l.type==='error');
const toasts=(G,re)=>G.log.filter(l=>l.type==='toast'&&re.test(l.msg)).map(l=>l.msg);
const look={char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned=['veu','apic_branco','couro','nenhum','humano','nenhuma'];
const ovl=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];

// ---------- 1. save antigo (33 canteiros, 11 árvores) com ilhas compradas ----------
const plots=Array(33).fill(null);plots[0]={t:'margarida',at:base-300e3,v:0};plots[20]={t:'girassol',at:base-300e3,v:0};
const trees=Array(11).fill(null);trees[3]={t:'laranjeira',at:base-3600e3,cyc:base-60e3};
const sv={sv:5,lang:'pt',coins:300000,jars:30,jt:{eu:20,jatai:6,mandacaia:4,urucu:0,mirim:0},seeds:{},plots,trees,
 hives:[{s:-1,type:'madeira',honey:0},{s:0,type:'nativa',honey:0}],land:{apiario:true,jardim:true,prado:true,praca:true,arco:true,frutas:true,mata:true,meliponario:true,real:true},
 unl:['margarida','madeira','girassol','nativa','laranjeira'],xp:xpFor(29),fast:true,look,owned,
 dp:[{i:1,k:'vaso',l:'jardim',x:0,z:4.5,r:0}],dpn:1,inv:{},seen:base-1000,W:'sitio',pos:{},br:{},rn:1};
let G=H({file,store:{[KEY]:JSON.stringify(sv)},lang:'pt-BR'}),X=G.X,s=G.st;
G.step(2);
const NP=33+4+6+6+4+6+4+8,NT=11+2+2+4+4+2;
ok(s.plots.length===NP&&s.trees.length===NT,'save antigo cresce para '+NP+' canteiros e '+NT+' árvores ('+s.plots.length+'/'+s.trees.length+')');
ok(s.plots[0]&&s.plots[0].t==='margarida'&&s.plots[20]&&s.plots[20].t==='girassol'&&s.trees[3]&&s.trees[3].t==='laranjeira','plantas antigas continuam no mesmo lugar');
ok(Object.keys(X.EXP).length===14&&X.XL.jardim_c==='jardim'&&X.XL.castelo_c==='castelo','14 expansões (2 antigas + 12 nas ilhas)');
// enfeites do kit em cada ilha comprada
{const isl=['apiario','jardim','prado','praca','arco','frutas','mata','meliponario','real'];ok(isl.every(id=>s.kit.includes(id)),'kit dado para as ilhas compradas: '+s.kit.join(','));
 const by={};for(const d of s.dp)by[d.l]=(by[d.l]||0)+1;ok(isl.every(id=>(by[id]|0)>=3),'cada ilha comprada tem enfeites: '+JSON.stringify(by));
 ok(s.dp.some(d=>d.k==='bebedouro'&&d.l==='apiario')&&s.dp.some(d=>d.k==='arcoiris'&&d.l==='arco')&&s.dp.some(d=>d.k==='espantalho'&&d.l==='prado')&&s.dp.some(d=>d.k==='cascata'&&d.l==='mata'),'bebedouro no apiário, arco-íris na Arco-íris, espantalho no prado, cascata na mata');
 const all=s.dp.filter(d=>X.dpRT[d.i]);ok(all.length===s.dp.length,'todos os enfeites aparecem no mundo ('+all.length+')');
 // nada encavalado: enfeites não se sobrepõem e não ficam em cima de canteiros/árvores/caixas
 const box=d=>{const p=X.dpRT[d.i].p,f=G.fpOf('d'+d.i);return[p.x-f[0]/2+.06,p.z-f[1]/2+.06,p.x+f[0]/2-.06,p.z+f[1]/2-.06]};let bad=[];
 for(let a=0;a<s.dp.length;a++)for(let b=a+1;b<s.dp.length;b++)if(ovl(box(s.dp[a]),box(s.dp[b])))bad.push(s.dp[a].k+'×'+s.dp[b].k);
 ok(!bad.length,'enfeites do kit sem encavalar: '+bad.slice(0,4).join(' '));
 const ob=X.objBoxes('none');bad=[];for(const d of s.dp){if(d.i===1)continue;const b=box(d);if(ob.some(o=>ovl(b,o)&&!(Math.abs((o[0]+o[2])/2-(b[0]+b[2])/2)<.01&&Math.abs((o[1]+o[3])/2-(b[1]+b[3])/2)<.01)))bad.push(d.k+'@'+d.l)}
 ok(bad.length===0,'kit fora dos canteiros, caixas, pontes e expansões: '+bad.join(','));
 ok(toasts(G,/enfeites novos/).length===0,'aviso de enfeites novos só depois do Jogar');}

// ---------- 2. expansões ----------
{const id='jardim_c',ix=s.plots.map((p,i)=>i).filter(i=>G.plotLand[i]===id);
 ok(ix.length===6&&ix.every(i=>!X.visPlot(i)),'6 canteiros novos do jardim escondidos antes de comprar');
 ok(X.xName(id)==='Mais 6 canteiros'&&/Ilha das Flores/.test(X.xDesc(id)),'nome: '+X.xName(id)+' · '+X.xDesc(id));
 // reservado: não dá para pôr enfeite onde vão os canteiros
 const pp=G.plotPos[ix[0]];const v=s.dp.find(d=>d.i===1);
 ok(!G.canPlace('d1',pp),'lugar da expansão fica reservado para os canteiros');
 // o vaso antigo (de antes da fase 5) está bem em cima: ao comprar, ele muda de lugar
 const vb=()=>{const p=X.dpRT[1].p;return[p.x-.4,p.z-.4,p.x+.4,p.z+.4]},hitB=()=>X.xBoxes(id).some(b=>ovl(b,vb()));
 ok(hitB(),'vaso antigo está em cima do terreno novo');
 G.sTab='lands';G.openShop();
 const c0=s.coins;G.click('bexp',id);
 ok(s.land[id]&&s.coins===c0-X.EXP[id].p&&ix.every(i=>X.visPlot(i)),'comprou '+X.EXP[id].p+' moedas: 6 canteiros novos aparecem');
 ok(!hitB(),'o vaso saiu de cima dos canteiros novos');
 ok(toasts(G,/Ilha das Flores: 6 canteiros novos/).length===1,'aviso diz quantos canteiros e em que ilha');
 G.sel='margarida';G.plotTap(ix[0]);ok(s.plots[ix[0]]&&s.plots[ix[0]].t==='margarida','planta no canteiro novo');
 const c1=s.coins;G.click('bexp',id);ok(s.coins===c1,'não compra duas vezes');}
// expansão de ilha que não é sua não aparece nem compra
{const c0=s.coins;G.click('bexp','castelo_c');ok(!s.land.castelo_c&&s.coins===c0,'Jardim Real não compra sem a Ilha do Castelo');
 G.sTab='lands';G.openShop();}
// arco-íris: canteiros da expansão também dão o dobro de néctar
{G.click('bexp','arco_c');const ia=s.plots.map((p,i)=>i).filter(i=>G.plotLand[i]==='arco_c'),ib=s.plots.map((p,i)=>i).filter(i=>G.plotLand[i]==='arco');
 s.plots[ia[0]]={t:'margarida',at:base-300e3,v:0};s.plots[ib[0]]={t:'margarida',at:base-300e3,v:0};s.plots[1]={t:'margarida',at:base-300e3,v:0};
 const m=i=>X.necOf('f',i).max;ok(m(ia[0])===m(ib[0])&&m(ia[0])===2*m(1),'néctar em dobro na expansão do arco-íris ('+m(ia[0])+' x '+m(1)+')');}
// árvores das expansões
{G.click('bexp','frutas_t');const it=s.trees.map((p,i)=>i).filter(i=>G.treeLand[i]==='frutas_t');ok(it.length===4&&it.every(i=>X.visTree(i)),'4 lugares de árvore novos na Ilha das Frutas');}

// ---------- 3. árvores nativas ----------
{const N=['inga','ipeRoxo','araca','jeriva','pauBrasil','manaca'];
 ok(N.every(k=>G.TR[k]&&G.TR[k].nat&&X.here(k)),'6 nativas novas no Sítio');
 ok(N.every(k=>window.CF2.V.BLO[k]&&window.CF2.V.PF[k]&&window.CF2.V.PF[k].length===3),'cada uma tem florada e fato do museu (pt/en/es)');
 ok(G.TR.aroeira.nat&&G.TR.jabuticabeira.nat&&!G.TR.laranjeira.nat&&G.TR.quaresmeira.nat,'aroeira e jabuticabeira são nativas; laranjeira não');
 ok(N.map(k=>G.TR[k].lvl).join()==='7,10,13,16,19,22','níveis: '+N.map(k=>G.TR[k].lvl).join());
 let er=0;for(const k of N)for(const sg of['muda','folhas','flor','fruto'])try{X.makeTree(k,sg)}catch(e){er++;console.log(e)}ok(er===0,'desenho de todas as fases (palmeira, ipê florido, vagens)');
 const ti=s.trees.findIndex((p,i)=>!p&&X.visTree(i));G.sel='jeriva';s.coins+=1000;G.treeTap(ti);ok(s.trees[ti]&&s.trees[ti].t==='jeriva','plantou um jerivá');
 s.trees[ti].at=base-1e9;s.trees[ti].cyc=Date.now()-1;G.step(1);ok(X.necOf('t',ti).max===7,'jerivá aguenta 7 visitas de néctar (as outras 5)');
 ok(G.SP.jatai.fav.includes('araca')&&G.SP.mandacaia.fav.includes('ipeRoxo'),'jataí e mandaçaia têm árvores nativas preferidas');
 G.sTab='trees';G.openShop();}

// ---------- 4. despensa fácil de achar ----------
{s.dsp=0;s.jt.eu=34;s.jars=0;for(const k in s.jt)s.jars+=s.jt[k];s.coins=5000;G.step(.2);
 ok(X.jarCap()===40&&X.dspNudge(),'despensa quase cheia (38/40) e dá para aumentar: bolinha no pote');
 G.sTab='up';G.openShop();ok(/data-act="bdsp"/.test(X.dspRow()),'aba Melhorias tem o aumento da despensa');
 G.click('bdsp');ok(s.dsp===1&&X.jarCap()===60&&G.sheetKind==='shop','aumentou pela loja (60) e a loja continua aberta');
 ok(!X.dspNudge(),'com espaço sobrando a bolinha some');G.closeSheet();}

// ---------- 5. Castelo de Mel ----------
{// sobe para o 30 e compra a Ilha do Castelo (vem da praça)
 s.xp=xpFor(30);s.coins=300000;s.jt.eu=60;s.jars=0;for(const k in s.jt)s.jars+=s.jt[k];G.step(.5);
 ok(!X.rqPend()&&!X.CST.g.visible,'antes de comprar: castelo escondido e sem pedido');
 const cap0=X.jarCap();G.buyLand('castelo');G.step(3);
 ok(s.land.castelo&&s.cst===1&&X.CST.g.visible,'comprou a Ilha do Castelo: castelo aparece');
 ok(X.jarCap()===cap0+60,'adega do castelo: +60 potes ('+cap0+' → '+X.jarCap()+')');
 ok(s.kit.includes('castelo')&&s.dp.filter(d=>d.l==='castelo').length>=4,'a ilha veio enfeitada ('+s.dp.filter(d=>d.l==='castelo').map(d=>d.k).join(',')+')');
 ok(toasts(G,/Castelo de Mel é seu/).length===1,'aviso do castelo');
 const c=X.CST.c;ok(!G.canPlace('d'+s.dp[0].i,new (G.plotPos[0].constructor)(c.x,0,c.z)),'o lugar do castelo fica reservado');
 ok(X.decoHas('castelo'),'missão "Construa o Castelo de Mel" conta o castelo da ilha');
 ok(X.rqPend(),'a Rainha tem um pedido hoje');
 // pedido: o mel que mais sobra vem primeiro
 const q=X.rqGen(),ks=Object.keys(q.it);ok(ks[0]==='eu'&&ks.length===2&&q.it.eu>=q.it[ks[1]],'pedido da Rainha: '+JSON.stringify(q.it)+' paga '+q.c);
 // sem potes suficientes
 const keep={...s.jt};for(const k of ks)s.jt[k]=0;s.jars=0;for(const k in s.jt)s.jars+=s.jt[k];X.openCastle();ok(G.sheetKind==='castle','tela do castelo abre');
 X.rqGo();ok(!q.ok&&toasts(G,/faltam potes/).length===1,'sem potes: avisa e não entrega');
 Object.assign(s.jt,keep);for(const k of ks)s.jt[k]=Math.max(s.jt[k],q.it[k]+1);s.jars=0;for(const k in s.jt)s.jars+=s.jt[k];
 const c0=s.coins,x0=s.xp,j0={...s.jt};G.click('rqgo');
 ok(q.ok&&s.coins===c0+q.c&&ks.every(k=>s.jt[k]===j0[k]-q.it[k])&&s.xp>=x0+30,'entregou: +'+q.c+' moedas, +30 XP, potes saíram');
 ok(!X.rqPend()&&X.rqGen()===q,'um pedido por dia');
 // dia seguinte: pedido novo
 G.skip(24*3600);ok(X.rqPend()&&X.rqGen()!==q,'no dia seguinte tem pedido novo');
 // presente da Rainha a cada 5 pedidos
 s.rqn=4;const q2=X.rqGen();for(const k in q2.it)s.jt[k]=q2.it[k]+5;s.jars=0;for(const k in s.jt)s.jars+=s.jt[k];const n0=s.dp.length;X.rqGo();G.step(3);
 ok(s.rqn===5&&s.dp.some(d=>d.k==='roda'),'5º pedido: presente da Rainha (roda-gigante) colocado no mundo');
 ok(toasts(G,/Presente da Rainha/).length===1,'aviso do presente');G.closeSheet();}

ok(errs(G).length===0,'Sítio sem erros '+errs(G).map(e=>e.msg).join(' | ').slice(0,400));
// recarregar não dá o kit de novo (outra instância: o harness troca o relógio global, então o G antigo para aqui)
{const n0=s.dp.length,js=JSON.stringify(s);const G2=H({file,store:{[KEY]:js},lang:'pt-BR'});G2.step(1);ok(G2.st.dp.length===n0&&G2.st.kit.length===s.kit.length,'kit não repete ao recarregar ('+G2.st.dp.length+' de '+n0+')');}
// ---------- 6. enfeite antigo no lugar do castelo muda de lugar ----------
{const s2={...sv,land:{...sv.land,castelo:true},dp:[{i:1,k:'castelo',l:'castelo',x:0,z:-2.5,r:0},{i:2,k:'farol',l:'castelo',x:3.5,z:2,r:0}],dpn:2,xp:xpFor(31)};
 const G3=H({file,store:{[KEY]:JSON.stringify(s2)},lang:'pt-BR'});G3.step(2);const X3=G3.X,B=X3.CST.box;
 const d=G3.st.dp.find(q=>q.i===1),p=X3.dpRT[1].p,f=G3.fpOf('d1');
 ok(!ovl([p.x-f[0]/2+.05,p.z-f[1]/2+.05,p.x+f[0]/2-.05,p.z+f[1]/2-.05],B),'castelo-enfeite antigo saiu de dentro do castelo da ilha ('+d.l+' '+d.x+','+d.z+')');
 ok(G3.st.cst===1&&X3.jarCap()===100,'save antigo com a ilha: adega já conta (100)');
 ok(errs(G3).length===0,'sem erros '+errs(G3).map(e=>e.msg).join(' | ').slice(0,300));}

// ---------- 7. outro mundo: kit com os bichos de lá, expansões mais caras, o kit viaja junto ----------
{const s3={...sv,xp:xpFor(32),W:'sitio',worlds:{mata:{plots:Array(33).fill(null),trees:Array(11).fill(null),hives:[{s:-1,type:'c_guaraipo',honey:0}],land:{apiario:true,castelo:true},dp:[],pos:{},br:{},pmem:{},bar:null}},wv:['sitio','mata']};
 const st3={[KEY]:JSON.stringify(s3)};let G4=H({file,store:st3,lang:'pt-BR'});G4.step(1);G4.onReload=()=>{};
 ok(G4.X.travel('mata'),'viaja para a Mata');G4.step(3);
 G4=H({file,store:st3,lang:'pt-BR'});G4.step(2);const s4=G4.st;
 ok(s4.W==='mata'&&s4.plots.length===NP&&s4.kit.includes('castelo'),'na Mata: '+s4.plots.length+' canteiros e kit dado');
 ok(s4.dp.some(d=>d.k==='tucano'&&d.l==='castelo')&&s4.dp.some(d=>d.k==='troncoNinho'&&d.l==='apiario'),'Ilha do Tucano tem tucano; Clareira das Abelhas tem tronco-ninho');
 ok(!G4.X.CST.on&&!G4.X.rqPend(),'castelo só existe no Sítio');
 ok(G4.X.EXP.apiario_h.p===1000&&G4.X.xName('apiario_h')==='Lugar para mais 3 caixas'&&G4.X.xName('castelo_c')==='Mais 8 canteiros','na Mata custa o dobro (1000), o apiário cresce com caixas e o "Jardim Real" vira "Mais 8 canteiros"');
 ok(G4.X.jarCap()===40+20*(s4.dsp|0)+(s4.cst?60:0),'adega do Sítio vale em qualquer mundo (é global)');
 ok(errs(G4).length===0,'Mata sem erros '+errs(G4).map(e=>e.msg).join(' | ').slice(0,300));}

// ---------- 7b. canteiros e covas das expansões não compradas ficam escondidos de verdade (o three só esconde com false) ----------
{const G6=H({file,store:{[KEY]:JSON.stringify({...sv,kit:['apiario','jardim','prado','meliponario','frutas','praca','mata','arco','real','castelo']})},lang:'pt-BR'});G6.step(1);const X6=G6.X;
 const bad=[];X6.plotG.forEach((g,i)=>{if(typeof g.visible!=='boolean'||g.visible!==!!X6.visPlot(i))bad.push('p'+i+':'+g.visible)});X6.tspotG.forEach((g,i)=>{if(typeof g.visible!=='boolean'||g.visible!==!!X6.visTree(i))bad.push('t'+i+':'+g.visible)});
 ok(bad.length===0,'canteiros/covas de expansão não comprada ficam com visible=false ('+bad.slice(0,6).join(' ')+')');
 G6.click('bexp','jardim_c');G6.step(1);ok(G6.st.land.jardim_c===true&&X6.plotG.filter((g,i)=>G6.plotLand[i]==='jardim_c'&&g.visible===true).length===6,'depois de comprar a expansão do jardim os 6 canteiros aparecem');
 G6.click('bexp','real_h');G6.step(1);ok(G6.st.land.real_h===true&&X6.slotG.filter((g,s)=>X6.slotLand[s]==='real_h'&&g.visible===true).length===3,'depois de comprar a expansão da Ilha Real os 3 lugares de caixa aparecem');
 ok(errs(G6).length===0,'sem erros '+errs(G6).map(e=>e.msg).join(' | ').slice(0,300));}

// ---------- 7c. Apiário, Meliponário e Ilha Real crescem com lugares de caixa; quem comprou os canteiros antigos ganha a troca ----------
{const G7=H({file,store:{[KEY]:JSON.stringify({...sv,kit:['apiario','jardim','prado','meliponario','frutas','praca','mata','arco','real']})},lang:'pt-BR'});G7.step(1);const X7=G7.X,s7=G7.st;
 ok(!('apiario_c' in X7.EXP)&&!('melip_c' in X7.EXP)&&!('real_c' in X7.EXP)&&['apiario_h','melip_h','real_h'].every(k=>X7.EXP[k]&&X7.EXP[k].hv.length===3),'apiário, meliponário e Ilha Real vendem lugares de caixa, não canteiros');
 const n0=X7.slotPos.length;ok(n0===22+9&&X7.slotLand.slice(22).join()==='apiario_h,apiario_h,apiario_h,melip_h,melip_h,melip_h,real_h,real_h,real_h','9 lugares de caixa novos no fim da lista ('+n0+')');
 for(const k of ['apiario_h','melip_h','real_h'])G7.click('bexp',k);G7.step(2);
 ok(['apiario_h','melip_h','real_h'].every(k=>s7.land[k]===true),'comprou as três');
 const bad=[];for(let s=22;s<n0;s++)if(!X7.canPlace('s'+s,X7.slotPos[s]))bad.push(s+':'+X7.slotLand[s]);ok(bad.length===0,'lugares novos não encostam em ponte, enfeite, canteiro ou borda ('+bad.join(' ')+')');
 const c0=s7.coins;G7.buyHive(22,'madeira');ok(s7.hives.some(h=>h.s===22&&h.type==='madeira')&&s7.coins<c0,'dá para pôr caixa no lugar novo do apiário');
 const ms=X7.slotLand.findIndex(l=>l==='melip_h');ok(G7.freeSlot('madeira')!==ms&&X7.slotLand[G7.freeSlot('madeira')]!=='meliponario','abelha europeia não vai para o meliponário pela loja');
 ok(errs(G7).length===0,'sem erros '+errs(G7).map(e=>e.msg).join(' | ').slice(0,300));}
{const P=Array(71).fill(null);P[33]={t:'girassol',at:base-1e6,v:0};P[0]={t:'margarida',at:base-1e6,v:0};
 const s8={...sv,plots:P,land:{...sv.land,apiario_c:true},pmem:{33:'girassol',0:'margarida'},pos:{p33:['apiario',-3,5.6]},seeds:{girassol:2},kit:['apiario','jardim','prado','meliponario','frutas','praca','mata','arco','real']};
 const G8=H({file,store:{[KEY]:JSON.stringify(s8)},lang:'pt-BR'});G8.step(1);const t8=G8.st;
 ok(!t8.land.apiario_c&&t8.land.apiario_h===true,'quem tinha os canteiros do apiário ganha os lugares de caixa');
 ok(t8.plots[33]===null&&t8.seeds.girassol===3&&!(t8.pmem&&t8.pmem[33])&&!(t8.pos&&t8.pos.p33),'o girassol de lá volta como semente');
 ok(t8.plots[0]&&t8.plots[0].t==='margarida','o resto continua igual');
 ok(errs(G8).length===0,'sem erros '+errs(G8).map(e=>e.msg).join(' | ').slice(0,300));}
// ---------- 7d. depois de comprar, a câmera mostra a área inteira (celular em pé) ----------
{const G9=H({file,store:{[KEY]:JSON.stringify({...sv,kit:['apiario','jardim','prado','meliponario','frutas','praca','mata','arco','real']})},lang:'pt-BR'});G9.step(1);const X9=G9.X;
 G9.click('bexp','jardim_c');const cg=X9.camGoal,a9=400/800,w=2*Math.max(8.2,10.6/a9)*a9/cg.z;ok(cg&&w>=4.4+1&&Math.abs(cg.t.x-X9.ISL('jardim').c.x)<3,'câmera mira os canteiros novos e cabe a largura (zoom '+(cg&&cg.z.toFixed(2))+', largura '+w.toFixed(1)+')');
 ok(toasts(G9,/Ilha das Flores: 6 canteiros novos/).length===1,'aviso diz onde: '+toasts(G9,/canteiros novos/).join(' | '));}
// ---------- 7e. ajudante planta também canteiro que nunca teve flor ----------
{const P=Array(71).fill(null);const s10={...sv,plots:P,pmem:{},coins:5000,seeds:{},helpers:{jardineiro:1},hpd:{},kit:['apiario','jardim','prado','meliponario','frutas','praca','mata','arco','real'],land:{...sv.land,jardim_c:true}};
 const G10=H({file,store:{[KEY]:JSON.stringify(s10)},lang:'pt-BR'});G10.step(1);const X10=G10.X;
 const k0=X10.hFl(0);ok(k0&&G10.FL[k0]&&X10.hCan(0),'canteiro vazio sem memória tem flor escolhida: '+k0);
 G10.step(240);const pl=G10.st.plots.filter((p,i)=>p&&G10.X.visPlot(i)).length;ok(pl>=5,'o jardineiro plantou canteiros vazios sozinho: '+pl);
 const nj=G10.st.plots.map((p,i)=>p&&G10.plotLand[i]==='jardim_c'?i:-1).filter(i=>i>=0);ok(Object.keys(G10.st.pmem||{}).length>=pl-1,'e lembra o que plantou ('+Object.keys(G10.st.pmem||{}).length+')');
 ok(errs(G10).length===0,'sem erros '+errs(G10).map(e=>e.msg).join(' | ').slice(0,300));}

// ---------- 8. jogo novo: comprar a primeira ilha dá o kit ----------
{const G5=H({file,lang:'pt-BR'});G5.step(1);G5.setLang('pt');const s5=G5.st;s5.coins=5000;s5.xp=xpFor(3);s5.unl.push('land_apiario');G5.buyLand('apiario');G5.step(3);
 ok(s5.kit.includes('apiario')&&s5.dp.filter(d=>d.l==='apiario').length===5,'primeira ilha (apiário) já vem com 5 enfeites');
 ok(toasts(G5,/já veio enfeitada/).length===1,'aviso da ilha enfeitada');
 ok(s5.plots.length===NP&&s5.trees.length===NT,'jogo novo já tem '+NP+' canteiros na lista');
 ok(errs(G5).length===0,'jogo novo sem erros');}

console.log('\n'+pass+' PASS, '+fail+' FAIL');
