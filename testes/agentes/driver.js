// "Celular de teste" para os agentes jogarem o Colmeia Feliz: abre o jogo num Chromium de celular (390x844, toque)
// e aceita comandos HTTP simples. Uso: node driver.js <porta> <pasta-de-saida>
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const WEB=require('path').join(__dirname,'../../web'),PORT=+process.argv[2],OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const three=fs.readFileSync(require('path').join(__dirname,'../../node_modules/three/build/three.min.js'));
const maxsave=require('../perf/maxsave.js');
function hook(s){s=s.replace('const S=new THREE.Scene(),cam=','const S=window.__S=new THREE.Scene(),cam=window.__cam=');const i=s.lastIndexOf('}\n</script>');
  return s.slice(0,i)+"window.__pt={get st(){return st},get sheetKind(){return sheetKind},plotPos,treePos,slotPos,hiveRT,custs,MAIN,mtxt,stageF,stageT,capOf,lvlOf,FL,TR,HT,plotG,tspotG,slotG,expRT,EXP,ISL,nm,save};\n"+s.slice(i)}
function presets(name){const now=Date.now();
  if(name==='late'){const s=maxsave(now);s.fast=true;s.rn=1;return s}
  if(name==='mid'){const s=maxsave(now);s.land={apiario:true,jardim:true,campo:true,pomar:true,prado:true};
    s.hives=[{s:-1,type:'madeira',honey:2,lv:1},{s:0,type:'madeira',honey:4,lv:0},{s:1,type:'nativa',honey:1,lv:0},{s:2,type:'colorida',honey:3,lv:0}];
    const FK=['margarida','girassol','lavanda'];s.plots=Array(27).fill(null).map((_,i)=>i<12?{t:FK[i%3],at:now-(i%2?20:400)*1000,v:0}:null);
    s.trees=Array(11).fill(null);s.trees[0]={t:'laranjeira',at:now-36000e3,cyc:now-30e3};s.trees[1]={t:'macieira',at:now-60e3,cyc:now+60e3};
    s.unl=['margarida','madeira','girassol','laranjeira','land_apiario','nativa','lavanda','land_jardim','macieira','colorida','mandacaia'];
    s.xp=4160;s.coins=1500;s.jars=6;s.jt={eu:4,jatai:2};s.main={i:12,p:0};s.deco=['banco','casinha'];s.helpers={};s.trophy=0;s.fast=true;s.rn=1;s.owned=[...s.owned,'veu_am'];return s}
  return null}
let browser,ctx,page,cdp,srv0,base;const toasts=[];let tseen=0;
async function boot(){srv0=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'||u==='/index.html'){r.writeHead(200,{'content-type':'text/html'});r.end(hook(fs.readFileSync(path.join(WEB,'index.html'),'utf8')));return}
    if(u==='/blank.html'){r.writeHead(200,{'content-type':'text/html'});r.end('<!doctype html><title>x</title>');return}
    const f=path.join(WEB,u);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(b)})});
  await new Promise(res=>srv0.listen(0,res));base='http://127.0.0.1:'+srv0.address().port;
  browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'pt-BR'});
  await ctx.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({status:200,contentType:'text/javascript',body:three}));
  await ctx.route('https://fonts.googleapis.com/**',rt=>rt.fulfill({status:200,contentType:'text/css',body:''}));
  // navegador de teste sem placa de vídeo: desenha uns 15 quadros por segundo para não travar a máquina
  await ctx.addInitScript(()=>{window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),66);
    window.__toasts=[];new MutationObserver(()=>{}).observe(document,{childList:true});
    document.addEventListener('DOMContentLoaded',()=>{const t=document.querySelector('#toast');if(t)new MutationObserver(()=>{const s=t.textContent.trim();if(s&&t.classList.contains('on')){const L=window.__toasts;if(!L.length||L[L.length-1]!==s)L.push(s)}}).observe(t,{childList:true,characterData:true,subtree:true,attributes:true})})});
  page=await ctx.newPage();page.on('pageerror',e=>toasts.push('[ERRO DO JOGO] '+String(e).slice(0,200)));cdp=await ctx.newCDPSession(page)}
async function state(){return page.evaluate(()=>{const P=window.__pt;if(!P)return {tela:'inicio'};const st=P.st,lv=P.lvlOf(st.xp),tr=document.querySelector('#track');
  const sh=document.querySelector('#sheet.on #shc');const T=window.__toasts.splice(0);
  return {nivel:lv.L,moedas:st.coins,potes:st.jars,telaAberta:P.sheetKind||null,missaoNaTela:tr&&tr.style.display!=='none'?tr.textContent.trim():null,
    avisos:T,textoDaTela:sh?sh.innerText.replace(/\n{2,}/g,'\n').slice(0,900):null}})}
async function world(){return page.evaluate(()=>{const P=window.__pt,st=P.st,c=window.__cam,V=THREE.Vector3,out={canteiros:[],arvores:[],caixas:[],lugaresVaziosDeCaixa:[],clientes:[],placas:[],previas:[]};
  const sc=(x,y,z)=>{const p=new V(x,y,z).project(c);const X=Math.round((p.x+1)/2*innerWidth),Y=Math.round((1-p.y)/2*innerHeight);return X<0||X>innerWidth||Y<0||Y>innerHeight?null:[X,Y]};
  P.plotG.forEach((g,i)=>{if(!g.visible)return;const s=sc(P.plotPos[i].x,.2,P.plotPos[i].z);if(!s)return;const p=st.plots[i];out.canteiros.push({i,xy:s,flor:p?P.nm(P.FL[p.t]):'vazio',fase:p?P.stageF(p):null})});
  P.tspotG.forEach((g,i)=>{if(!g.visible)return;const p=st.trees[i];const s=sc(P.treePos[i].x,p?1.6:.1,P.treePos[i].z);if(!s)return;out.arvores.push({i,xy:s,arvore:p?P.nm(P.TR[p.t]):'vazio',fase:p?P.stageT(p):null})});
  P.hiveRT.forEach((o,hi)=>{if(!o)return;const h=st.hives[hi];const s=sc(o.g.position.x,1,o.g.position.z);if(!s)return;out.caixas.push({hi,xy:s,tipo:P.nm(P.HT[h.type]),mel:h.honey+'/'+P.capOf(h)})});
  P.slotG.forEach((g,s0)=>{if(!g.visible||st.hives.some(h=>h.s===s0))return;const s=sc(P.slotPos[s0].x,.05,P.slotPos[s0].z);if(s)out.lugaresVaziosDeCaixa.push({s:s0,xy:s})});
  P.custs.forEach((q,ci)=>{if(q.g&&q.state==='wait'){const s=sc(q.g.position.x,1.2,q.g.position.z);if(s)out.clientes.push({ci,xy:s})}});
  document.querySelectorAll('#labels .lb').forEach(e=>{if(e.style.display==='none')return;const cs=getComputedStyle(e);if(cs.pointerEvents==='none'&&!e.querySelector('.bubble,.plus,.sign'))return;const r=e.getBoundingClientRect();if(r.width<2||r.bottom<0||r.top>innerHeight)return;out.placas.push({tipo:e.className.replace('lb ',''),texto:e.textContent.trim().slice(0,30),xy:[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})});
  return out})}
async function buttons(){return page.evaluate(()=>{const out=[];const seen=new Set();document.querySelectorAll('button,[data-act],.seed,.pill,select,input').forEach(e=>{if(seen.has(e))return;seen.add(e);const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return;
  const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return;const x=Math.round(r.x+r.width/2),y=Math.round(r.y+r.height/2);const top=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,x)),Math.min(innerHeight-1,Math.max(0,y)));if(top&&!e.contains(top)&&!top.contains(e))return;
  out.push({texto:(e.innerText||e.getAttribute('aria-label')||e.id||'').replace(/\s+/g,' ').trim().slice(0,40),id:e.id||undefined,xy:[x,y],tam:[Math.round(r.width),Math.round(r.height)],desligado:e.disabled||undefined})});return out})}
async function touch(type,pts){await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],i)=>({x,y,id:i}))})}
let busy=Promise.resolve();
http.createServer((q,r)=>{busy=busy.then(async()=>{const u=new URL(q.url,'http://x'),a=u.searchParams,cmd=u.pathname.slice(1);let res;
  try{
    if(cmd==='start'){const pre=presets(a.get('preset')||'new');await page.goto(base+'/blank.html');await page.evaluate(s=>{localStorage.clear();if(s)localStorage.setItem('colmeia-feliz-v2',JSON.stringify(s))},pre);await page.goto(base+'/index.html');await page.waitForTimeout(2500);res={ok:true,dica:'Tela inicial aberta. Tire um /shot para ver.'}}
    else if(cmd==='shot'){const n=(a.get('name')||('t'+Date.now())).replace(/[^a-z0-9_-]/gi,'');const p=path.join(OUT,n+'.jpg');await page.screenshot({path:p,type:'jpeg',quality:70});res={arquivo:p}}
    else if(cmd==='tap'){const x=+a.get('x'),y=+a.get('y');await page.touchscreen.tap(x,y);await page.waitForTimeout(+(a.get('ms')||700));res=await state()}
    else if(cmd==='press'){const t=(a.get('text')||'').toLowerCase(),n=+(a.get('n')||0);const L=(await buttons()).filter(b=>b.texto.toLowerCase().includes(t));if(!L[n])res={erro:'nenhum botão visível com esse texto',botoes:(await buttons()).map(b=>b.texto).slice(0,40)};else{await page.touchscreen.tap(L[n].xy[0],L[n].xy[1]);await page.waitForTimeout(700);res={tocou:L[n],...(await state())}}}
    else if(cmd==='drag'){const p=[+a.get('x1'),+a.get('y1')],q2=[+a.get('x2'),+a.get('y2')];await touch('touchStart',[p]);for(let k=1;k<=10;k++){await touch('touchMove',[[p[0]+(q2[0]-p[0])*k/10,p[1]+(q2[1]-p[1])*k/10]]);await page.waitForTimeout(25)}await touch('touchEnd',[]);await page.waitForTimeout(400);res=await state()}
    else if(cmd==='pinch'){const s=+(a.get('scale')||1.5),rot=(+(a.get('rot')||0))*Math.PI/180,cx=195,cy=420,d0=60;const pt=(k,sg)=>{const d=d0*(1+(s-1)*k),an=rot*k;return [cx+sg*Math.cos(an)*d,cy+sg*Math.sin(an)*d]};
      await touch('touchStart',[pt(0,1),pt(0,-1)]);for(let k=1;k<=10;k++){await touch('touchMove',[pt(k/10,1),pt(k/10,-1)]);await page.waitForTimeout(25)}await touch('touchEnd',[]);await page.waitForTimeout(400);res=await state()}
    else if(cmd==='wait'){await page.waitForTimeout(Math.min(60,+(a.get('s')||5))*1000);res=await state()}
    else if(cmd==='state')res=await state();
    else if(cmd==='world')res=await world();
    else if(cmd==='buttons')res=await buttons();
    else res={erro:'comando desconhecido',comandos:['start?preset=new|mid|late','shot?name=x','tap?x=&y=','press?text=Comprar','drag?x1=&y1=&x2=&y2=','pinch?scale=1.6&rot=0','wait?s=5','state','world','buttons']};
  }catch(e){res={erro:String(e).slice(0,300)}}
  const err=toasts.splice(0);if(err.length)res.errosDoJogo=err;r.writeHead(200,{'content-type':'application/json; charset=utf-8'});r.end(JSON.stringify(res))})}).listen(PORT,'127.0.0.1',async()=>{await boot();console.log('pronto na porta '+PORT)});
