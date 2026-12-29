// Headless harness for "Colmeia Feliz". Loads the game's real logic with mocked 3D/DOM.
// Usage: const G=require('./harness.js')(); then call G.* (see documentacao/05-testes.md).
const fs=require('fs');
module.exports=function load(opts={}){
  const html=fs.readFileSync(opts.file||require('path').join(__dirname,'../web/index.html'),'utf8');
  let js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  function P(name){const f=function(){};return new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=>1;if(k==='then')return undefined;if(k==='children')return t[k]||(t[k]=[]);if(k in t)return t[k];return t[k]=P(name+'.'+String(k))},set(t,k,v){t[k]=v;return true},apply(){return P(name+'()')},construct(){return P('new '+name)}})}
  const g=globalThis;g.THREE=P('THREE');
  g.THREE.Vector3=class V{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=+x;this.y=+y;this.z=+z;return this}copy(v){return this.set(v.x,v.y,v.z)}clone(){return new V(this.x,this.y,this.z)}setY(y){this.y=y;return this}add(v){this.x+=+v.x;this.y+=+v.y;this.z+=+v.z;return this}sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}lerp(v,a){this.x+=(v.x-this.x)*a;this.y+=(v.y-this.y)*a;this.z+=(v.z-this.z)*a;return this}lerpVectors(a,b,k){return this.copy(a).lerp(b,k)}distanceTo(v){return Math.hypot(v.x-this.x,v.y-this.y,v.z-this.z)}length(){return Math.hypot(this.x,this.y,this.z)}normalize(){const l=this.length()||1;this.x/=l;this.y/=l;this.z/=l;return this}multiplyScalar(s){this.x*=s;this.y*=s;this.z*=s;return this}addScaledVector(v,s){this.x+=v.x*s;this.y+=v.y*s;this.z+=v.z*s;return this}project(){return this}};
  g.document=P('document');g.window=g;{const dir=(opts.file||'').replace(/index\.html$/,'');for(const m of html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)){const df=dir+m[1];if(fs.existsSync(df))new Function(fs.readFileSync(df,'utf8'))()}}const store=opts.store||{};g.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
  g.innerWidth=400;g.innerHeight=800;g.devicePixelRatio=2;g.addEventListener=()=>{};g.matchMedia=()=>({matches:false,addEventListener(){}});g.MutationObserver=class{observe(){}};
  g.navigator={language:opts.lang||'pt-BR'};
  const base=opts.base||Date.parse('2026-12-10T12:00:00Z');let sim=opts.sim0||0;const RD=g.__RealDate||(g.__RealDate=Date);const SD=class extends RD{constructor(...a){if(a.length)super(...a);else super(base+sim*1000)}static now(){return base+sim*1000}};g.Date=SD;
  const timers=[];g.setTimeout=(f,ms=0)=>{timers.push({at:sim+ms/1000,f});return timers.length};g.clearTimeout=()=>{};
  let raf=null;g.requestAnimationFrame=f=>{raf=f};
  const log=[];
  const inject=`
  toast=function(s){log.push({t:+sim.toFixed(1),type:'toast',msg:s})};
  floatTxt=function(s){log.push({t:+sim.toFixed(1),type:'float',msg:s})};
  clock.getDelta=()=>.05;
  adAsk=function(b,go){log.push({t:+sim.toFixed(1),type:'adAsk'});go()};
  started=true;
  globalThis.__G={fesCur,fesHi,FSV,get st(){return st},set st(v){st=v},plotTap,treeTap,hiveTap,sell,buyLand,buyHive,freeSlot,stageF,stageT,targets,lvlOf,rankOf,
    openShop,openInv,openBees,openMis,openWar,openAds,boost,openExp,landOk,closeSheet,slotLand,NEC,claimable,periods,bees,cust,custs,openLvl,openBees,openHiveShop,hasSp,maxStar,openCfg,buildAvatar,unl,custMax,DECO,upHive,buyDeco,bigCheck,bigDeliver,bigHTML,capOf,jarsOf,upPrice,MAIN,FL,TR,HT,LANDS,EXP,W,SP,plotLand,treeLand,get HRT(){return HRT},helperOn,get pathTo(){return pathTo},get islAt(){return islAt},get bridgePts(){return bridgePts},get npcs(){return npcs},get HOU(){return HOU},get HRT(){return HRT},moveObj,commitPos,plotPos,get PORT(){return PORT},get BEAU(){return BEAU},get dpRT(){return dpRT},get VV(){return VV},giftDue,giftWhat,takeGift,openPar,ntToggle,ntPlan,restOn,openRest,limTick,btHere,openBento,btBuy,get BT(){return BT},muScan,muSee,muReg,openMu,MUR,pjCur,pjGive,pjFinish,openProj,ofStart,ofCollect,openOfic,ofReady,pdSell,rsSell,rsLeft,feState,feGoals,feGet,feN,feP,openVila,vilaGo,vilaAct,vilaTap,splitHive,polCost,addPol,itHave,bloomNow,get AMQ(){return AMQ},openGate,get gateAns(){return gateAns},upHive,hiveTap,boost,openAds,get sheetKind2(){return sheetKind},closeSheet,openSheet,vilaPlace,decoTap,get RESRT(){return RESRT},get RAIN(){return RAIN},rainStart,rainStop,get DAY(){return DAY},skyTick,BF,WILD,birds,HUM,FF,ambTick,sunOff,dpPlace,dpStore,dpRot,buyDeco,beauCalc,canPlace,fpOf,get ARR(){return ARR},get HB(){return HB},budF,decoTabHTML,get dCat(){return dCat},set dCat(v){dCat=v},seatsOn,SPPRICE,avail,get jarCap(){return jarCap},get giveJars(){return giveJars},get dyn(){return dyn},get fair(){return fair},openJars,KEY,save,syncPlants,
    get X(){return (typeof __X!=='undefined')?__X:null},
    get sel(){return sel},set sel(v){sel=v},get sTab(){return sTab},set sTab(v){sTab=v},get wTab(){return wTab},set wTab(v){wTab=v},get pvLook(){return pvLook},get sheetKind(){return sheetKind},
    click(act,k,i){const b={dataset:{act,k,i},disabled:false,innerHTML:'',classList:{add(){},remove(){},toggle(){}},isConnected:true};const e={target:{closest:()=>b}};sheetClick(e);b.dataset.cft='0';if(b.dataset.cf==='1'&&['bseed','bhive','bland','bexp','hive','land','wbuy','bdsp','bup','bdeco','hhire'].includes(act))sheetClick(e)},
    clickOnce(act,k,i){const b={dataset:{act,k,i},disabled:false,innerHTML:'',classList:{add(){},remove(){},toggle(){}},isConnected:true};sheetClick({target:{closest:()=>b}});return b.dataset.cf==='1'?'awaiting-confirm':'done'},
    tapBee(n=0){const b=bees[n];if(b){b.spin=1;ev('bee')}},
    setLang(l){st.lang=l;applyLang()}};
  `;
  const idx=js.lastIndexOf('}');js=js.slice(0,idx)+inject+js.slice(idx);
  const wrapped=js.split('+sim.toFixed(1)').join('+__simNow().toFixed(1)');
  g.__simNow=()=>sim;
  new Function('log',wrapped)(log);
  const G=g.__G;
  G.log=log;
  G.time=()=>sim;
  G.step=(seconds)=>{const n=Math.round(seconds/0.05);for(let i=0;i<n;i++){sim+=0.05;for(let k=timers.length-1;k>=0;k--)if(timers[k].at<=sim){const t=timers.splice(k,1)[0];try{t.f()}catch(e){log.push({t:sim,type:'error',msg:String(e.stack||e)})}}try{raf&&raf()}catch(e){log.push({t:sim,type:'error',msg:String(e.stack||e)});throw e}}};
  G.skip=(seconds)=>{sim+=seconds;G.step(0.1)}; // jump real time (e.g. away from game): plants grow, bees do NOT work while away
  G.summary=()=>{const s=G.st;return{t:+sim.toFixed(1),coins:s.coins,jars:s.jars,xp:s.xp,level:G.lvlOf(s.xp).L,main:s.main,hives:s.hives.map(h=>h.type+':'+h.honey),plots:s.plots.map((p,i)=>p?p.t[0]+G.stageF(p):'-').join(''),trees:s.trees.map(p=>p?p.t[0]+':'+G.stageT(p):'-').join(','),seeds:s.seeds,land:s.land,unl:s.unl,jt:s.jt,custs:G.custs.map(c=>c.state+(c.want?':'+(c.want.sp||'any')+c.want.n:'')).join(' ')}};
  return G;
};
