// Capturas da ficha da loja (Play Store) a partir do jogo atual (web/ da main).
// Uso: node loja.js <pt|en|es> <dpr> <pasta> [cena...]
// 360x720 CSS x dpr 3 = 1080x2160 (proporção 1:2, como as capturas antigas). Relógio fixo: quarta, 16/09/2026, 10h30 em São Paulo
// (fora das festas sazonais). Para a foto, o limite de 1,5x de resolução do 3D é tirado (no celular ele existe por desempenho).
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const WEB=require('path').join(__dirname,'../../web');
const three=fs.readFileSync(require('path').join(__dirname,'../../node_modules/three/build/three.min.js'));
const maxsave=require('../perf/maxsave.js');
const [LANG='pt',DPR='1',OUT='/tmp/colmeia/m10/shots',...ONLY]=process.argv.slice(2);fs.mkdirSync(OUT,{recursive:true});
const T0=Date.parse('2026-09-16T13:30:00Z');
const EXPOSE='openTrip,openMu,muScan,openBees,openWar,openMis,openVila,openProj,pjFinish,pjCur,ISL,LANDS,rainStop,RAIN,WD,MW,dpPlace,beauCalc,openGift,openShop,closeSheet,AV,get sTab(){return sTab},set sTab(v){sTab=v},get dCat(){return dCat},set dCat(v){dCat=v},get wTab(){return wTab},set wTab(v){wTab=v},misUI,ui,arrSet';
function hook(s){s=s.replace('const S=new THREE.Scene(),cam=','const S=window.__S=new THREE.Scene(),cam=window.__cam=').replace('Math.min(devicePixelRatio,1.5)','devicePixelRatio');
  const i=s.lastIndexOf('}\n</script>');
  return s.slice(0,i)+"window.__look=(x,z,zm,th)=>{camGoal=null;TGT.set(x,.6,z);cam.zoom=zm;cam.updateProjectionMatrix();if(th!=null)theta=th};window.__st=()=>st;\nwindow.__g={"+EXPOSE+"};\n"+s.slice(i)}
const WS=['mata','caatinga','amazonia','cerrado','pantanal','pampa'];
const HIVE={mata:['c_guaraipo','c_irai','c_bora'],caatinga:['c_jandaira','c_branca','c_mosquito'],amazonia:['c_renda'],cerrado:['c_uamarela'],pantanal:['c_plebeia'],pampa:['c_mourela']};
const TREES={mata:['quaresmeira','jabuticabeira','aroeira'],caatinga:['catanduva','angico','umbuzeiro','jucazeiro','cajueiro'],amazonia:['jenipapeiro','acai'],cerrado:['ipe','cagaiteira','pequizeiro'],pantanal:['cumbaru','taruma'],pampa:['gabirobeira','laranjeira']};
const FLW={caatinga:['chanana','marmeleiro','margarida'],pampa:['macela','margarida','lavanda']};
function save(world,mi,xp){const s=maxsave(T0);if(xp)s.xp=xp;s.lang=LANG;s.rn=1;s.seen=T0-1000;s.wv=['sitio',...WS];s.main={i:mi,p:2};
  // flores reais do jogo novo (as antigas foram trocadas)
  const FK=['margarida','girassol','lavanda','manjericao','trevo','cosmos','assapeixe','maracuja'];s.plots.forEach((p,i)=>{p.t=FK[i%FK.length];p.at=T0-400e3});
  s.trees.forEach((t,i)=>{t.t=['laranjeira','ipeRoxo','jabuticabeira','mangueira','manaca','pitangueira'][i%6]});
  s.look={char:'humano',skin:1,hair:1,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'};
  if(world){s.W=world;s.hives.forEach((h,i)=>{if(i%2===0)h.type=HIVE[world][i/2%HIVE[world].length]});s.trees.forEach((t,i)=>{if(i%3!==2)t.t=TREES[world][i%TREES[world].length]});
    if(FLW[world])s.plots.forEach((p,i)=>{p.t=FLW[world][i%3]})}
  return s}
(async()=>{const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'||u==='/index.html'){r.writeHead(200,{'content-type':'text/html'});r.end(hook(fs.readFileSync(path.join(WEB,'index.html'),'utf8')));return}
    if(u==='/blank.html'){r.writeHead(200,{'content-type':'text/html'});r.end('<!doctype html><title>x</title>');return}
    const f=path.join(WEB,u);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(b)})});
  await new Promise(res=>srv.listen(0,res));const base='http://127.0.0.1:'+srv.address().port;
  const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const ctx=await b.newContext({viewport:{width:360,height:720},deviceScaleFactor:+DPR,isMobile:true,hasTouch:true,locale:{pt:'pt-BR',en:'en-US',es:'es-ES'}[LANG]});
  await ctx.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({status:200,contentType:'text/javascript',body:three}));
  await ctx.route('https://fonts.googleapis.com/**',rt=>rt.fulfill({status:200,contentType:'text/css',body:''}));
  await ctx.addInitScript(off=>{const RD=Date;class FD extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+off)}static now(){return RD.now()+off}};window.Date=FD},T0-Date.now());
  const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e.stack||e)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  const ev=(f,a)=>pg.evaluate(f,a),wait=ms=>pg.waitForTimeout(ms);
  const closeS=()=>ev(()=>{for(let k=0;k<3;k++){const c=document.querySelector('#sheet.on [data-act=close],#sheet [data-act=close]');if(c)c.click()}});
  const calm=()=>ev(()=>{const g=window.__g;g.RAIN.force=0;if(g.RAIN.on)g.rainStop();const t=document.querySelector('#toast');if(t)t.style.visibility='hidden'});
  let loaded=null;
  const load=async(world,mi,xp)=>{const key=world+':'+mi+':'+xp;if(loaded===key)return;loaded=key;
    await pg.goto(base+'/blank.html');await ev(s=>{localStorage.clear();localStorage.setItem('colmeia-feliz-v2',JSON.stringify(s))},save(world,mi,xp));
    await pg.goto(base+'/index.html');await wait(2500);await pg.click('#play');await wait(2000);await closeS();await wait(400);await closeS();await calm();
    if(!world){await ev(()=>{for(let i=0;i<7;i++){if(!__g.pjCur())break;__g.pjFinish()}__g.closeSheet()});await wait(400);await closeS()}
    await ev(xp=>{const st=window.__st();st.xp=xp;st.coins=50000;window.__g.ui()},xp||62580);await wait(600);await closeS();await wait(300);await closeS();
    if(world)console.log('enfeites do mundo',await ev(w=>{const g=window.__g,st=window.__st();const ks=Object.keys(CF2.D).filter(k=>CF2.D[k].w===w),fail=[];const ids=['main','apiario','jardim','prado','praca','mata'];
      ks.forEach((k,i)=>{st.inv[k]=(st.inv[k]|0)+1;const c=g.ISL(ids[i%ids.length]).c;if(!g.dpPlace(k,c.clone()))fail.push(k)});g.beauCalc();g.arrSet(false);return {n:ks.length,fail}},world));await wait(500);await closeS()};
  const shot=async(n,ms=1500)=>{await calm();await ev(()=>{const st=window.__st();st.coins=50000;window.__g.ui()});await wait(ms);await pg.screenshot({path:`${OUT}/${n}.png`});
    const t=await ev(()=>{const k=document.querySelector('#track');return k?k.innerText.replace(/\s+/g,' ').slice(0,80):''});console.log(n,'| missão:',t)};
  const isl=(id,zm,th)=>ev(([id,zm,th])=>{const I=__g.ISL(id);window.__look(I.c.x,I.c.z,zm,th)},[id,zm,th]);
  const S={
    'home-a':async()=>{await load(null,18);await ev(()=>window.__look(.6,1.2,1.9,.6));await shot('home-a',2500)},
    'home-b':async()=>{await load(null,18);await ev(()=>window.__look(.3,.8,2.2,1.2));await shot('home-b',2500)},
    'home-c':async()=>{await load(null,18);await ev(()=>window.__look(.9,1.5,1.7,5.6));await shot('home-c',2500)},
    'flores':async()=>{await load(null,18);await isl('jardim',1.5,.6);await shot('flores',2500)},
    'apiario':async()=>{await load(null,18);await isl('apiario',1.6,.6);await shot('apiario',2500)},
    'nativas':async()=>{await load(null,18);await isl('meliponario',1.6,.6);await shot('nativas',2500)},
    'frutas':async()=>{await load(null,18);await isl('frutas',1.4,.6);await shot('frutas',2500)},
    'ilhas':async()=>{await load(null,18);await ev(()=>window.__look(0,2,.55,.6));await shot('ilhas',2500)},
    'ilhas2':async()=>{await load(null,18);await ev(()=>window.__look(0,3,.68,.6));await shot('ilhas2',2500)},
    'ilhas3':async()=>{await load(null,18);await ev(()=>window.__look(-2,1,.62,1.3));await shot('ilhas3',2500)},
    'praca':async()=>{await load(null,18);await ev(()=>{for(let i=0;i<7;i++){if(!__g.pjCur())break;__g.pjFinish()}__g.closeSheet()});await closeS();await isl('praca',1.3,.7);await shot('praca',2500)},
    'viagem':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openTrip());await shot('viagem',1200);await closeS()},
    'abelhas':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openBees());await shot('abelhas',1200);await closeS()},
    'vila':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openVila());await shot('vila',1200);await closeS()},
    'enfeites':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>{__g.sTab='deco';__g.dCat='parque';__g.openShop()});await shot('enfeites',1500);await closeS()},
    'roupa':async()=>{await load(null,18);await ev(()=>__g.openWar());await shot('roupa',2500);await closeS()},
    'missoes':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openMis());await shot('missoes',1200);await closeS()},
  };
  const F={
    '1-sitio':async()=>{await load(null,18);await ev(()=>window.__look(.3,.8,2.2,1.2));await shot('1-sitio',3000)},
    '2-amazonia':async()=>{await load('amazonia',55);await ev(()=>window.__look(0,0,1.5,.6));await shot('2-amazonia',3000)},
    '3-vila':async()=>{await load(null,18);await isl('praca',1.3,.7);await shot('3-vila',3000)},
    '4-viagem':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openTrip());await shot('4-viagem',2500);await closeS()},
    '5-abelhas':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openBees());await shot('5-abelhas',2500);await closeS()},
    '6-enfeites':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>{__g.sTab='deco';__g.dCat='parque';__g.openShop()});await shot('6-enfeites',2500);await closeS()},
    '7-guarda-roupa':async()=>{await load(null,18);await ev(()=>{const A=__g.AV;A.pos.set(-2.2,0,1.2);A.to.set(-2.2,0,1.2);A.state='idle';if(A.g)A.g.position.set(-2.2,0,1.2);window.__look(-2.2,1.2,1,.6)});await wait(800);
      await ev(()=>__g.openWar());await shot('7-guarda-roupa',6000);await closeS()},
    '8-missoes':async()=>{await load(null,18);await ev(()=>window.__look(0,0,.8,.6));await ev(()=>__g.openMis());await shot('8-missoes',2500);await closeS()},
  };
  for(const [i,[x,z,th]] of [[0,2.6,.6],[-2.2,1.2,.6],[2.8,.4,.6],[-.6,-1.2,.6],[0,4.2,.6],[-3.4,-2,.6]].entries())
    F['war'+i]=async()=>{await load(null,18);await closeS();await ev(([x,z,th])=>{const A=__g.AV;A.pos.set(x,0,z);A.to.set(x,0,z);A.state='idle';if(A.g)A.g.position.set(x,0,z);window.__look(x,z,1,th)},[x,z,th]);await wait(800);
      await ev(()=>__g.openWar());await shot('war'+i,4500);await closeS()};
  Object.assign(S,F);S.final=async()=>{for(const k of ['1-sitio','3-vila','4-viagem','5-abelhas','6-enfeites','7-guarda-roupa','8-missoes','2-amazonia'])await F[k]()};
  for(const w of ['amazonia','caatinga','cerrado','pantanal','mata','pampa']){
    S[w+'-a']=async()=>{await load(w,55);await ev(()=>window.__look(0,0,1.5,.6));await shot(w+'-a',2500)};
    S[w+'-b']=async()=>{await load(w,55);await ev(()=>window.__look(0,1,.9,1.4));await shot(w+'-b',2500)};
  }
  for(const k of (ONLY.length?ONLY:Object.keys(S))){try{await S[k]()}catch(e){console.log('ERRO',k,String(e).slice(0,300))}}
  console.log('erros no console:',errs.length,errs.slice(0,4).join(' || ').slice(0,600));
  await b.close();srv.close()})();
