// Guia das abelhas: cadeado diz quantas missões faltam (sem "Missão 4")
process.env.EXPOSE=`openBees,openShop`;
const L=require('../vis/lib.js');const dir=process.argv[2]||require('path').join(__dirname,'../../web');
const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
(async()=>{const o=await L.open(dir,{w:390,h:844,mobile:true});const {pg}=o;
  await o.setSave(null);await pg.goto(o.base+'/index.html');await pg.waitForTimeout(2500);
  await pg.tap('#play');await pg.waitForTimeout(1500);
  const r=await pg.evaluate(()=>{window.__g.openBees();const h=document.querySelector('#shc').innerText;return h});
  const locks=r.split('\n').filter(l=>/missão|missões|Nível/i.test(l));
  console.log(locks.slice(0,8).join(' | '));
  ok(!/Missão \d/.test(r),'guia das abelhas sem "Missão N"');
  ok(/mais \d+ miss(ão|ões)/.test(r),'guia das abelhas diz quantas missões faltam');
  ok(o.errs.length===0,'sem erros no console ('+o.errs.length+')');
  require('fs').mkdirSync('/tmp/colmeia/m10',{recursive:true});await pg.screenshot({path:'/tmp/colmeia/m10/bees.jpg',type:'jpeg',quality:70});
  await o.close()})().catch(e=>{console.error(e);process.exit(1)});
