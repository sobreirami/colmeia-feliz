// Placas por cima de canteiros e caixas: o toque vale para o que está embaixo do dedo. Vários ângulos e zooms, toque de verdade.
process.env.EXPOSE=`camNow(){cam.position.set(TGT.x+Math.sin(theta)*Math.cos(EL)*260,TGT.y+Math.sin(EL)*260,TGT.z+Math.cos(theta)*Math.cos(EL)*260);cam.lookAt(TGT);cam.updateMatrixWorld(true);S.updateMatrixWorld(true)},
get sheetKind(){return sheetKind},closeSheet,plotG,hiveRT,custs,get sel(){return sel},set sel(v){sel=v},seedsUI,ui,colRect`;
const L=require('../vis/lib.js');
(async()=>{const o=await L.open(require('path').join(__dirname,'../../web'),{w:390,h:844,mobile:true});const {pg}=o;const ev=(f,a)=>pg.evaluate(f,a);
  const sv=null;await o.setSave(sv);await pg.goto(o.base+'/index.html');await pg.waitForTimeout(2500);await pg.tap('#play');await pg.waitForTimeout(3500);
  await ev(()=>{const st=window.__st();st.coins=5000;st.seeds.margarida=200;window.__g.sel='margarida';window.__g.seedsUI();window.__g.ui()});
  let cov=0,okn=0,bad=[];
  for(const zm of [0.8,1.1,1.5])for(let a=0;a<8;a++){
    await ev(([zm,a])=>{window.__look(0,.4,zm,.6+a*Math.PI/4)},[zm,a]);await pg.waitForTimeout(900);
    const cs=await ev(()=>{const g=window.__g,st=window.__st();g.camNow();const out=[];g.plotG.forEach((G,i)=>{if(!G.visible||st.plots[i])return;const v=g.plotPos[i].clone().setY(.1).project(window.__cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;if(x<20||x>370||y<150||y>700)return;const e=document.elementFromPoint(x,y);const lb=e&&e.closest&&e.closest('#labels .lb');if(lb&&getComputedStyle(lb).pointerEvents!=='none')out.push({i,x,y,cls:lb.className,txt:lb.textContent.slice(0,12)})});return out});
    for(const c of cs){cov++;await pg.touchscreen.tap(c.x,c.y);await pg.waitForTimeout(350);const r=await ev(i=>({planted:!!window.__st().plots[i],sheet:window.__g.sheetKind}),c.i);
      if(r.planted&&!r.sheet)okn++;else bad.push({...c,...r});if(r.sheet)await ev(()=>window.__g.closeSheet());await pg.waitForTimeout(200);
      await ev(i=>{window.__st().plots[i]=null},c.i)}}
  console.log('canteiros cobertos por placa:',cov,'toque plantou:',okn,'falhou:',JSON.stringify(bad.slice(0,6)));
  console.log('erros:',o.errs.slice(0,3));await o.close()})();
