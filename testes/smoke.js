// Jogo automático por N rodadas; imprime resumo e erros. Uso: node smoke.js <arquivo.html> [rodadas]
const file=process.argv[2],R=+(process.argv[3]||600);
const G=require('./harness.js')({lang:'pt-BR',file});
const claim=()=>{G.openMis();for(let k=0;k<3;k++)G.click('cm')};
const tl=[];
for(let round=0;round<R;round++){
  const s=G.st;
  for(let i=0;i<s.plots.length;i++){const p=s.plots[i];const vis=!G.plotLand[i]||s.land[G.plotLand[i]];if(!vis)continue;
    if(!p){const ks=Object.keys(G.FL).filter(k=>s.unl.includes(k)||((G.FL[k].lvl||99)<=G.lvlOf(s.xp).L));G.sel=ks[ks.length-1]||'margarida';G.plotTap(i)}else if(G.stageF(p)===4)G.plotTap(i)}
  for(let i=0;i<s.trees.length;i++){const p=s.trees[i];const vis=!G.treeLand[i]||s.land[G.treeLand[i]];if(!vis)continue;if(!p&&s.unl.includes('laranjeira')&&s.coins>40){G.sel='laranjeira';G.treeTap(i)}else if(p&&G.stageT(p)==='fruto')G.treeTap(i)}
  s.hives.forEach((h,i)=>G.hiveTap(i));
  G.custs.forEach((c,i)=>{if(c.state==='wait'&&s.jars>0)G.sell(i)});
  G.openShop();
  if(s.unl.includes('land_apiario')&&!s.land.apiario&&s.coins>=120)G.click('bland','apiario');
  if(s.land.apiario&&G.freeSlot()>=0&&s.coins>=200){const k=['mirim','urucu','mandacaia','nativa','madeira'].find(k=>G.unl(k));if(k)G.click('bhive',k)}
  for(const id of ['jardim','prado','meliponario','frutas','praca','mata'])if(!s.land[id]&&G.landOk(id)&&s.coins>=G.LANDS[id].p+20)G.click('bland',id);
  for(const id of ['campo','pomar'])if(!s.land[id]&&s.coins>=G.EXP[id].p+40)G.click('bexp',id);
  G.closeSheet();
  const before=s.main.i;claim();if(G.st.main.i>before)tl.push({q:before+1,min:+(G.time()/60).toFixed(1),coins:G.st.coins,L:G.lvlOf(G.st.xp).L});
  G.step(3);
  if(round%100===99)tl.push({q:'--',min:+(G.time()/60).toFixed(1),coins:G.st.coins,L:G.lvlOf(G.st.xp).L,jars:G.st.jars,jt:JSON.stringify(G.st.jt),hives:G.st.hives.map(h=>h.type).join(',')});
}
console.table(tl.slice(-14));
const errs=G.log.filter(l=>l.type==='error');console.log('errors',errs.length);if(errs.length)console.log(errs.slice(0,3));
console.log('toasts finais',G.log.filter(l=>l.type==='toast').slice(-6).map(l=>l.msg));
module.exports=G;
