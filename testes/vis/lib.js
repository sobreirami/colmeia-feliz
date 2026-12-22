// Servidor + navegador para testes do jogo. hook expõe internos em window.__g
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const three=fs.readFileSync(require('path').join(__dirname,'../../node_modules/three/build/three.min.js'));
const EXPOSE=process.env.EXPOSE||'';
function hook(s){s=s.replace('const S=new THREE.Scene(),cam=','const S=window.__S=new THREE.Scene(),cam=window.__cam=');const i=s.lastIndexOf('}\n</script>');
  return s.slice(0,i)+"window.__look=(x,z,zm,th)=>{camGoal=null;TGT.set(x,.6,z);cam.zoom=zm;cam.updateProjectionMatrix();if(th!=null)theta=th};window.__st=()=>st;\nwindow.__g={get ARR(){return ARR},arrSet,openShop,openSheet,closeSheet,plotPos,treePos,slotPos,MAINHIVE,canPlace,EDGES,built,owned,edgePts,pathTo,islAt,openBridge,bridgeRT,get sTab(){return sTab},set sTab(v){sTab=v},objPos"+(EXPOSE?','+EXPOSE:'')+"};\n"+s.slice(i)}
async function open(web,opts={}){const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'||u==='/index.html'){r.writeHead(200,{'content-type':'text/html'});r.end(hook(fs.readFileSync(path.join(web,'index.html'),'utf8')));return}
    if(u==='/blank.html'){r.writeHead(200,{'content-type':'text/html'});r.end('<!doctype html><title>x</title>');return}
    const f=path.join(web,u);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(b)})});
  await new Promise(res=>srv.listen(0,res));const base='http://127.0.0.1:'+srv.address().port;
  const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const ctx=await b.newContext({viewport:{width:opts.w||390,height:opts.h||844},deviceScaleFactor:opts.dpr||1,locale:'pt-BR',...(opts.mobile?{isMobile:true,hasTouch:true}:{})});
  await ctx.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({status:200,contentType:'text/javascript',body:three}));
  await ctx.route('https://fonts.googleapis.com/**',rt=>rt.fulfill({status:200,contentType:'text/css',body:''}));
  const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e.stack||e)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  const setSave=async s=>{await pg.goto(base+'/blank.html');await pg.evaluate(s=>{localStorage.clear();if(s)localStorage.setItem('colmeia-feliz-v2',JSON.stringify(s))},s)};
  const start=async()=>{await pg.goto(base+'/index.html');await pg.waitForTimeout(2500);await pg.click('#play');await pg.waitForTimeout(1500);await pg.evaluate(()=>{const c=document.querySelector('#sheet [data-act=close]');if(c)c.click()});await pg.waitForTimeout(300)};
  const scr=async(x,y,z)=>pg.evaluate(([x,y,z])=>{const v=new THREE.Vector3(x,y,z).project(window.__cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,y,z]);
  const close=async()=>{await b.close();srv.close()};
  return {pg,errs,base,setSave,start,scr,close}}
module.exports={open,maxsave:()=>require('../perf/maxsave.js')(Date.now())};
