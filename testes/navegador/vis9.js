// Rodada 2 no navegador (celular 390x844, toque de verdade): apagar tudo, casinha, menu ⋯, prioridade de toque, placas, voo da câmera,
// faixa da missão, botão de compra, árvore, avisos, chuva mágica, pote gigante, barraca, "Cheia!"
process.env.EXPOSE=`camNow(){cam.position.set(TGT.x+Math.sin(theta)*Math.cos(EL)*260,TGT.y+Math.sin(EL)*260,TGT.z+Math.cos(theta)*Math.cos(EL)*260);cam.lookAt(TGT);cam.updateMatrixWorld(true);S.updateMatrixWorld(true)},
pickOld(x,y){mv.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(mv,cam);for(const h of ray.intersectObjects(S.children,true)){let o=h.object;if(o.userData.skip||!visible(o))continue;while(o&&!o.userData.kind)o=o.parent;if(!o)continue;return o.userData.kind}return null},
pickNew(x,y){const r=tapPick(x,y,true);return r?r.u:null},get sheetKind(){return sheetKind},get sheetCtx(){return sheetCtx},RAIN,get DAY(){return DAY},bees,AV,hiveRT,custs,get toastQ(){return toastQ},HAND,get trkGone(){return trkGone},
get camGoal(){return camGoal},set camGoal(v){camGoal=v},get theta(){return theta},set theta(v){theta=v},TGT,MAIN,openAds,openPar,openCfg,openLand,openMis,plotG,tspotG,postLb,rushLb,misUI,toast,hiveTap,get started(){return started},
LANDS,slotG,expRT,EXP,get zoom(){return cam.zoom},treeLbl,shop,POST_AT,get sel(){return sel},set sel(v){sel=v},seedsUI,ui,save,openGate,get gateAns(){return gateAns},capOf,tapW(x,y){tap(x,y)},trkShrink,setHold(ms){tapHold=performance.now()+ms},tapDbg(){const tn=performance.now();return {hold:tapHold-tn,moreT:tn-moreT,cam:camGoal?[TGT.distanceTo(camGoal.t),cam.zoom,camGoal.z]:null,gone:trkGone?tn-trkGone.t:null}}`;
const L=require('../vis/lib.js');const fs=require('fs');const dir=process.argv[2]||require('path').join(__dirname,'../../web'),out=process.argv[3]||'/tmp/colmeia/m9/shots';fs.mkdirSync(out,{recursive:true});
const R={};const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);R[m]=!!c};
(async()=>{const o=await L.open(dir,{w:390,h:844,mobile:true});const {pg}=o;const shot=n=>pg.screenshot({path:out+'/'+n+'.jpg',type:'jpeg',quality:80});
  const ev=(f,a)=>pg.evaluate(f,a);const wait=ms=>pg.waitForTimeout(ms);
  const scrOf=async(x,y,z)=>ev(([x,y,z])=>{const v=new THREE.Vector3(x,y,z).project(window.__cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,y,z]);
  // ---------- jogo novo ----------
  await o.setSave(null);await pg.goto(o.base+'/index.html');await wait(2500);
  ok(await ev(()=>!document.querySelector('#rst')),'tela inicial sem "Recomeçar do zero"');
  await shot('01_titulo');
  await pg.tap('#play');const tPlay=Date.now();
  // toque logo depois do Jogar não vale (câmera chegando)
  const pl0=await ev(()=>{const g=window.__g,st=window.__st();g.camNow();let best=null;g.plotG.forEach((G,i)=>{if(G.visible&&!st.plots[i]&&!best)best=i});const v=g.plotPos[best].clone().setY(.1).project(window.__cam);return {i:best,x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight}});
  await wait(1800);
  // toque durante o voo da câmera e logo depois do Jogar não vale (mesmo toque, com a câmera parada, planta)
  const fly=await ev(()=>{const g=window.__g,st=window.__st();g.camGoal=null;window.__look(0,.4,1,.6);g.camNow();let pick=null;
    g.plotG.forEach((G,i)=>{if(pick||!G.visible||st.plots[i])return;const v=g.plotPos[i].clone().setY(.1).project(window.__cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;const k=g.pickNew(x,y);if(k&&k.kind==='plot'&&k.i===i)pick={i,x,y}});
    const r={};g.camGoal={t:new THREE.Vector3(14,.6,10),z:1};g.tapW(pick.x,pick.y);r.voo=!!st.plots[pick.i];
    g.camGoal=null;g.setHold(1000);g.tapW(pick.x,pick.y);r.jogar=!!st.plots[pick.i];
    g.setHold(-1);g.tapW(pick.x,pick.y);r.parado=!!st.plots[pick.i];return r});
  ok(!fly.voo&&!fly.jogar&&fly.parado,'toque com a câmera voando ou logo depois do Jogar não planta; parado planta '+JSON.stringify(fly));
  ok(await ev(()=>document.querySelector('#track').classList.contains('big')),'faixa da missão grande no começo');
  const trTxt=await ev(()=>document.querySelector('#track .ti').textContent);ok(trTxt==='🌼','faixa mostra o ícone da missão (🌼 para plantar): '+trTxt);
  await shot('02_inicio');
  // segurar o dedo na tela: a faixa não encolhe; soltando, encolhe
  const cdp=await pg.context().newCDPSession(pg);
  await ev(()=>{const st=window.__st();st.main.i=0;st.main.p=1;window.__g.misUI()});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:780,id:7}]});
  await wait(5800);
  ok(await ev(()=>document.querySelector('#track').classList.contains('big')),'com o dedo na tela a faixa não encolhe');
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await wait(1600);
  ok(await ev(()=>!document.querySelector('#track').classList.contains('big')),'soltou o dedo: a faixa encolhe');
  // toque onde a faixa estava, logo depois de encolher: vale para a faixa (vai até a missão), não para o mundo
  const tgr=await ev(()=>{const g=window.__g,st=window.__st();st.main.i=0;st.main.p=2;g.misUI();const tr=document.querySelector('#track');tr.classList.add('big');
    g.trkShrink();const tg=g.trkGone;if(!tg)return {err:'sem trkGone'};const x=Math.min(tg.r-10,(tg.l+tg.r)/2+60),y=tg.b-8;const under=(document.elementFromPoint(x,y)||{}).id;
    const p0=JSON.stringify(st.plots);g.HAND.t=0;g.tapW(x,y);return {under,hand:g.HAND.t>0||g.sheetKind==='mis',same:JSON.stringify(st.plots)===p0,rect:[tg.l,tg.tp,tg.r,tg.b]}});
  ok(tgr.hand,'toque onde a faixa estava (agora '+tgr.under+') vale para a faixa: mostra onde é '+JSON.stringify(tgr.rect));
  ok(tgr.same,'esse toque não mexeu no mundo');
  await wait(1200);await shot('03_mao_missao');
  // ---------- faixa pronta: um toque entrega o prêmio ----------
  await ev(()=>{const st=window.__st();st.main.p=99;window.__g.misUI()});await wait(300);
  const i0=await ev(()=>window.__st().main.i),c0=await ev(()=>window.__st().coins);
  await ev(()=>{const r=document.querySelector('#track').getBoundingClientRect();window.__tr=[r.left+r.width/2,r.top+r.height/2]});const trc=await ev(()=>window.__tr);await pg.touchscreen.tap(trc[0],trc[1]);await wait(400);
  ok(await ev(([i0])=>window.__st().main.i===i0+1&&!window.__g.sheetKind,[i0]),'faixa pronta: um toque recebe o prêmio, sem abrir lista');
  // ---------- casinha: centraliza e desfaz o giro ----------
  await ev(()=>{const g=window.__g;window.__look(8,6,.5,.6+Math.PI*1.25)});await wait(300);
  await pg.tap('#bHome');await wait(150);console.log('casinha pediu:',JSON.stringify(await ev(()=>{const g=window.__g;return {t:g.camGoal&&g.camGoal.t,z:g.camGoal&&g.camGoal.z,th:g.theta}})));await wait(6000);
  const hv=await ev(()=>{const g=window.__g;return {x:g.TGT.x,z:g.TGT.z,z0:g.zoom,th:((g.theta-.6)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)}});
  ok(Math.abs(hv.x)<.2&&Math.abs(hv.z-.4)<.2&&Math.abs(hv.z0-1)<.05&&(hv.th<.02||hv.th>2*Math.PI-.02),'casinha volta a câmera para a ilha e desfaz o giro '+JSON.stringify(hv));
  ok(await ev(()=>window.__g.started&&!document.querySelector('#game').classList.contains('hidden')),'casinha não sai do jogo');
  // ---------- menu ⋯ ----------
  const nCol=await ev(()=>[...document.querySelectorAll('.tools .ib')].filter(b=>getComputedStyle(b).display!=='none').length);
  ok(nCol<=6,'coluna da direita com '+nCol+' botões no começo');
  console.log('painel aberto antes do menu:',await ev(()=>window.__g.sheetKind));await ev(()=>window.__g.closeSheet());await wait(600);
  await pg.tap('#bMore');await wait(300);
  ok(await ev(()=>getComputedStyle(document.querySelector('#moreM')).display==='flex'),'⋯ abre o menu');
  await shot('04_menu');
  // toque fora fecha o menu e não mexe no mundo
  const pl1=await ev(()=>{const g=window.__g,st=window.__st();g.camNow();let best=null;g.plotG.forEach((G,i)=>{if(best||!G.visible||st.plots[i])return;const v=g.plotPos[i].clone().setY(.1).project(window.__cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;const e=document.elementFromPoint(x,y);if(e&&e.id==='c'&&g.pickNew(x,y)&&g.pickNew(x,y).kind==='plot')best={i,x,y}});return best});
  console.log('ponto fora do menu:',JSON.stringify(pl1));
  await pg.touchscreen.tap(pl1.x,pl1.y);await wait(300);
  ok(await ev(i=>!document.body.classList.contains('more')&&!window.__st().plots[i],pl1.i),'toque fora fecha o menu e não planta');console.log('depois do toque fora:',JSON.stringify(await ev(([x,y])=>({sheet:window.__g.sheetKind,back:document.querySelector('#back').style.display,el:(document.elementFromPoint(x,y)||{}).className,hand:window.__g.HAND.t}),[pl1.x,pl1.y])));
  await pg.tap('#bMore');await wait(250);await pg.tap('#bWar');await wait(500);
  ok(await ev(()=>window.__g.sheetKind==='war'&&!document.body.classList.contains('more')),'Guarda-roupa abre pelo menu');
  await ev(()=>window.__g.closeSheet());await wait(900);
  await pg.tap('#bMore');await wait(250);await pg.tap('#snd');await wait(400);
  ok(await ev(()=>window.__g.sheetKind==='cfg'&&!!document.querySelector('#shc [data-act=gotitle]')),'ajustes têm "Tela inicial"');
  await shot('05_ajustes');
  await pg.tap('#shc [data-act=vpar]');await wait(300);const ans=await ev(()=>window.__g.gateAns);
  await pg.tap(`#shc [data-act=gate][data-k="${ans}"]`);await wait(400);
  ok(await ev(()=>window.__g.sheetKind==='pais'&&!!document.querySelector('#shc [data-act=rstgo]')),'"Recomeçar do zero" fica na área dos pais');
  await ev(()=>document.querySelector('#shc [data-act=rstgo]').scrollIntoView());await wait(200);
  await pg.tap('#shc [data-act=rstgo]');await wait(200);
  const armed=await ev(()=>document.querySelector('#shc [data-act=rstgo]').textContent);
  ok(/de novo/.test(armed),'1º toque arma: '+armed);await shot('06_pais_apagar');
  await wait(3300);
  ok(await ev(()=>{const b=document.querySelector('#shc [data-act=rstgo]');return b&&!b.dataset.arm&&/Recome/.test(b.textContent)}),'desarma sozinho em 3 s');
  ok(await ev(()=>!!localStorage.getItem('colmeia-feliz-v2')),'jogo continua salvo');
  await ev(()=>window.__g.closeSheet());await wait(800);
  // ---------- botão de compra: tamanho fixo, 6 s, sem moedas fica cinza ----------
  await ev(()=>{const st=window.__st();st.coins=500;window.__g.ui();window.__g.sTab='seeds';window.__g.openShop()});await wait(400);
  const bsel='#shc [data-act=bseed]';await wait(900);await ev(s=>document.querySelector(s).scrollIntoView({block:'center'}),bsel);await wait(400);
  const r0=await ev(s=>{const b=document.querySelector(s);const r=b.getBoundingClientRect();return [r.width,r.height,r.left,r.top,document.querySelector('#sheet .shx').getBoundingClientRect().top]},bsel);
  const s0=await ev(()=>JSON.stringify(window.__st().seeds));
  await pg.tap(bsel);const tArm=await ev(()=>performance.now());
  const r1=await ev(s=>{const b=document.querySelector(s);const r=b.getBoundingClientRect();return [r.width,r.height,r.left,r.top,document.querySelector('#sheet .shx').getBoundingClientRect().top,!!b.querySelector('.cfo')]},bsel);
  ok(r1[5]&&Math.abs(r1[0]-r0[0])<1&&Math.abs(r1[1]-r0[1])<1&&Math.abs(r1[2]-r0[2])<1&&Math.abs(r1[3]-r0[3])<1&&Math.abs(r1[4]-r0[4])<1,'"Confirmar?" aparece sem mudar o botão nem o X de lugar '+JSON.stringify([r0,r1]));
  await wait(3600);
  const st4=await ev(([s,t0])=>({cf:!!document.querySelector(s).dataset.cf,dt:performance.now()-t0}),[bsel,tArm]);
  ok(st4.cf&&st4.dt>3500,'ainda armado depois de '+(st4.dt/1000).toFixed(1)+' s');
  const bc=await ev(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},bsel);await pg.touchscreen.tap(bc[0],bc[1]);await wait(300);
  ok(await ev(s0=>JSON.stringify(window.__st().seeds)!==s0,s0),'2º toque depois de uns 4 s compra');
  await wait(600);await ev(s=>document.querySelector(s).scrollIntoView({block:'center'}),bsel);await wait(300);await pg.tap(bsel);await shot('07_confirmar');await wait(6600);
  ok(await ev(s=>!document.querySelector(s).dataset.cf&&!document.querySelector(s).querySelector('.cfo'),bsel),'desarma sozinho depois de 6 s');
  await ev(()=>{const st=window.__st();st.coins=1;window.__g.ui();window.__g.openShop()});await wait(300);
  ok(await ev(s=>document.querySelector(s).classList.contains('poor'),bsel),'sem moedas o botão já abre cinza');
  const s1=await ev(()=>JSON.stringify(window.__st().seeds));await pg.tap(bsel);await wait(200);
  const pt=await ev(s=>{const o=document.querySelector(s).querySelector('.cfo');return o?o.textContent:''},bsel);
  ok(/Faltam\s*\d+/.test(pt)||/\d+/.test(pt),'sem moedas: o botão diz quanto falta ('+pt+')');await shot('08_faltam');
  await pg.tap(bsel);await wait(200);ok(await ev(s1=>JSON.stringify(window.__st().seeds)===s1,s1),'sem moedas não compra nem arma');
  await ev(()=>window.__g.closeSheet());await wait(800);
  // ---------- árvore: com flor escolhida, lugar vazio pergunta qual árvore ----------
  await ev(()=>{const st=window.__st();st.coins=300;if(!st.unl.includes('laranjeira'))st.unl.push('laranjeira');window.__g.sel='margarida';window.__g.ui();window.__look(0,.4,1,.6)});await wait(500);
  const tr0=await ev(()=>{const g=window.__g,st=window.__st();g.camNow();for(let i=0;i<st.trees.length;i++){if(st.trees[i]||!g.tspotG[i].visible)continue;const v=g.treePos[i].clone().setY(.05).project(window.__cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;if(x>30&&x<320&&y>200&&y<700){const e=document.elementFromPoint(x,y);if(e&&e.id==='c'){const k=g.pickNew(x,y);if(k&&k.kind==='tspot'&&k.i===i)return {i,x,y}}}}return null});
  if(tr0){const c1=await ev(()=>window.__st().coins);await pg.touchscreen.tap(tr0.x,tr0.y);await wait(400);
    ok(await ev(([i,c1])=>window.__g.sheetKind==='tree'&&!window.__st().trees[i]&&window.__st().coins===c1,[tr0.i,c1]),'lugar vazio de árvore abre "Qual árvore?" sem gastar');await shot('09_arvore');
    await pg.tap('#shc [data-act=tplant][data-k=laranjeira]');await wait(500);
    ok(await ev(([i,c1])=>window.__st().trees[i]&&window.__st().trees[i].t==='laranjeira'&&window.__st().coins<c1,[tr0.i,c1]),'escolheu e plantou a laranjeira');}
  else ok(false,'achar lugar vazio de árvore na tela');
  // ---------- avisos: um por vez, no alto ----------
  await ev(()=>{const g=window.__g;['um','dois','três','quatro','cinco'].forEach(s=>g.toast('Aviso '+s))});await wait(200);
  const ta=await ev(()=>{const e=document.querySelector('#toast'),r=e.getBoundingClientRect();return {txt:e.textContent,top:r.top,q:window.__g.toastQ.length}});
  ok(ta.txt==='Aviso um'&&ta.q<=3&&ta.top<260,'avisos em fila, um por vez, no alto '+JSON.stringify(ta));await shot('10_aviso');
  await wait(2700);ok(await ev(()=>document.querySelector('#toast').textContent!=='Aviso um'),'o próximo aviso aparece depois');
  // ---------- caixa não cheia: explica; "Cheia!" também colhe ----------
  await ev(()=>{const st=window.__st();st.hives[0].honey=4;});await wait(300);
  await ev(()=>window.__g.hiveTap(0));await wait(200);
  ok(await ev(()=>[...document.querySelectorAll('#labels .float')].some(e=>/Enchendo/.test(e.textContent))),'caixa não cheia diz "Enchendo: 4 de 12"');
  await wait(9000);// deixa a fila de avisos esvaziar
  await ev(()=>{const st=window.__st();st.hives[0].honey=window.__g.capOf(st.hives[0]);window.__look(0,.4,1.2,.6)});await wait(700);
  const jb=await ev(()=>window.__st().jars);
  const bd=await ev(()=>{const b=window.__g.hiveRT[0].el.querySelector('.badge');if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,top:document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===b}});
  if(bd&&bd.top){await pg.touchscreen.tap(bd.x,bd.y);await wait(400);ok(await ev(jb=>window.__st().jars>jb,jb),'tocar no "Cheia!" colhe')}else ok(false,'achar o "Cheia!" na tela '+JSON.stringify(bd));
  // ---------- abelha na frente da caixa cheia ----------
  const bee=await ev(()=>{const g=window.__g,st=window.__st();st.hives[0].honey=g.capOf(st.hives[0]);g.camNow();const H=g.hiveRT[0].g;const hp=H.position.clone().setY(1);const v=hp.clone().project(window.__cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;
    const b=g.bees.find(b=>b.hi===0)||g.bees[0];const dirv=window.__cam.position.clone().sub(hp).normalize();b.g.position.copy(hp.clone().addScaledVector(dirv,1.2));b.g.updateMatrixWorld(true);window.__S.updateMatrixWorld(true);
    return {old:g.pickOld(x,y),nw:(g.pickNew(x,y)||{}).kind,x,y}});
  ok(bee.old==='bee'&&bee.nw==='hive','abelha na frente da caixa: o toque vai para a caixa (antes: '+bee.old+', agora: '+bee.nw+')');
  // ---------- boneco em cima do canteiro ----------
  const av=await ev(()=>{const g=window.__g,st=window.__st();g.camNow();let i=st.plots.findIndex((p,i)=>g.plotG[i].visible);const pp=g.plotPos[i].clone().setY(.15);const v=pp.clone().project(window.__cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;
    const dirv=window.__cam.position.clone().sub(pp).normalize();g.AV.g.position.copy(pp.clone().addScaledVector(dirv,1.4)).setY(0);g.AV.g.updateMatrixWorld(true);
    return {old:g.pickOld(x,y),nw:(g.pickNew(x,y)||{}).kind}});
  ok(av.nw==='plot','boneco perto do canteiro: o toque vai para o canteiro (antes: '+av.old+', agora: '+av.nw+')');
  // ---------- barraca: placa "Aberta" pergunta antes de fechar ----------
  await ev(()=>{const st=window.__st();st.cust1=1;st.shopOff=false;window.__look(0,.4,1,.6)});await wait(800);
  const rv=await ev(()=>{const e=window.__g.rushLb;if(e.style.display==='none')return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
  if(rv){await pg.touchscreen.tap(rv.x,rv.y);await wait(400);const sk=await ev(()=>window.__g.sheetKind);
    ok(sk==='stall'&&!(await ev(()=>window.__st().shopOff)),'placa da barraca pergunta antes de fechar (abriu '+sk+')');await shot('11_barraca');
    await pg.tap('#shc [data-act=close]');await wait(300);ok(await ev(()=>!window.__st().shopOff),'"Deixar aberta" mantém a barraca aberta')}
  else ok(false,'placa da barraca visível');
  await ev(()=>window.__g.closeSheet());await wait(500);
  // ---------- chuva mágica ----------
  await ev(()=>{const st=window.__st();st.ads={d:'',n:0};window.__g.openAds()});await wait(300);
  await pg.tap('#shc [data-act=ad][data-k=rain]');await wait(4200);
  const rn=await ev(()=>({sheet:window.__g.sheetKind,on:window.__g.RAIN.on,force:window.__g.RAIN.force>Date.now()}));
  ok(!rn.sheet&&(rn.on||rn.force),'chuva mágica fecha o painel e chove '+JSON.stringify(rn));
  await wait(1500);await shot('12_chuva');
  // ---------- pote gigante na compra de ilha ----------
  const lid=await ev(()=>{const g=window.__g;for(const k in g.LANDS)if(g.LANDS[k].j)return k;return null});
  if(lid){await ev(id=>window.__g.openLand(id),lid);await wait(300);const js=await ev(()=>{const e=document.querySelector('#shc .intro svg');if(!e)return null;const r=e.getBoundingClientRect();return [r.width,r.height]});
    ok(js&&js[0]<=26&&js[1]<=26,'pote da compra de ilha no tamanho certo '+JSON.stringify(js));await shot('13_ilha');await ev(()=>window.__g.closeSheet())}
  // ---------- barra de sementes ----------
  await ev(()=>{const st=window.__st();st.seeds.margarida=3;window.__g.seedsUI()});
  ok(await ev(()=>/Grátis/.test(document.querySelector('#seeds .seed[data-k=margarida] small').textContent)),'com sementes a barra diz "Grátis"');
  console.log('erros do console:',o.errs.length?o.errs.slice(0,5):'nenhum');R.errs=o.errs.length;
  fs.writeFileSync(out+'/result.json',JSON.stringify(R,null,1));await o.close()})().catch(e=>{console.error('ERRO',e);process.exit(1)});
