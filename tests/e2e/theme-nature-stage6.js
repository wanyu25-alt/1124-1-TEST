// v22.6.13 美術改版第六階段（V9 素材）：汽車／高鐵／飛機路面與車體、腳踏車分層（車輪轉動）、高鐵組裝、手機直式一行進度（只在 ?theme=nature；預設與功能不變）
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BASE='http://localhost:'+(process.env.E2E_PORT||8124)+'/1124-1-TEST/';let P=0,F=0;
const T=(n,c,x)=>{c?P++:F++;console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x===undefined?null:x).slice(0,900))};
const AS=fs.readFileSync(path.join(__dirname,'lib','audio-stub.js'),'utf8');
const V9=['bicycle','bicycle-body','bicycle-wheel-front','bicycle-wheel-rear','rail','train-smoke','road','car','viaduct','hsr-head','hsr-car','runway','airplane'];
const PREV=['car-far','car-mid','hsr-far','hsr-mid','plane-far','plane-mid'];
const ready=p=>p.waitForFunction(()=>typeof S!=='undefined'&&S.cards&&S.cards.length>=1000&&typeof NJW!=='undefined',null,{timeout:60000}).then(()=>p.waitForTimeout(600));
const go=(p,v,done=2)=>p.evaluate(async([v,done])=>{const sl=t=>new Promise(r=>setTimeout(r,t));document.querySelectorAll('.ov').forEach(o=>o.remove());try{G.on=false}catch(e){}home();await sl(200);S.set.n=10;V2.prepDone=true;UI.micHide=true;UI.pick('quiet');await sl(200);goV(v);await sl(1300);for(let i=0;i<12&&S.set.mode==='expose';i++){EXP.done();await sl(500)}await sl(300);G.done=done;scene();await sl(1700)},[v,done]);
const info=p=>p.evaluate(()=>{const sc=document.getElementById('scene'),tr=document.getElementById('train'),vh=tr.querySelector(':scope>.vh'),nv=tr.querySelector('.njv'),R=e=>{const b=e.getBoundingClientRect();return{l:b.left,t:b.top,r:b.right,b:b.bottom,w:b.width,h:b.height}};
 const imgs=nv?[...nv.querySelectorAll('img')].map(i=>({c:i.className,ok:i.complete&&i.naturalWidth>0,vis:getComputedStyle(i).display!=='none'&&i.getBoundingClientRect().height>0,...R(i)})):[];
 const rail=document.getElementById('rail'),rc=getComputedStyle(rail);
 return{th:sc.dataset.th,vh:vh?getComputedStyle(vh).display:null,nv:nv?getComputedStyle(nv).display:null,nvc:nv&&nv.className,imgs,rail:rc.backgroundImage.slice(0,300),railRep:rc.backgroundRepeat,railAnim:rc.animationName,railR:R(rail),
  L:[...sc.querySelectorAll('.lay')].map(l=>({d:getComputedStyle(l).display,svg:/svg/.test(getComputedStyle(l).backgroundImage)}))}});
(async()=>{const b=await chromium.launch();const errs=[];
 const mk=async(o={})=>{const ctx=await b.newContext({viewport:{width:1180,height:820},...(o.ctx||{})});await ctx.addInitScript({content:AS});const req=[];ctx.on('request',r=>req.push(r.url()));if(o.block)await ctx.route(o.block,r=>r.abort());const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));return{ctx,p,req}};
 /* 一、預設畫面不變 */
 {const {ctx,p,req}=await mk();await p.goto(BASE);await ready(p);let ok=true;const ds=[];
  for(const v of ['car','hsr','plane']){await go(p,v);const d=await info(p);ds.push(d);ok=ok&&d.vh!=='none'&&!d.nv&&/linear-gradient|none/.test(d.rail)&&!/webp/.test(d.rail)}
  const jq=await p.evaluate(()=>{const e=document.querySelector('#prog #jq');return{jq:e&&getComputedStyle(e).display,jqs:!!document.querySelector('#prog .jqs')}});
  T('W1 預設畫面：汽車／高鐵／飛機仍是原本 SVG 與路面，不下載任何 WebP，進度為一行',ok&&!req.some(u=>/nature-journey\/.*\.webp/.test(u))&&jq.jqs/* v22.6.15 起兩種主題都用一行進度 */,{ds:ds.map(d=>[d.th,d.vh,d.nv]),req:req.filter(u=>/nature-journey/.test(u)),jq});await ctx.close()}
 const {ctx,p,req}=await mk();await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(ids=>ids.every(i=>NJA.ok[i]),V9,{timeout:20000});
 /* 二、索引 */
 const man=await p.evaluate(async([a,b])=>{const m=await THEME.load();return{r:a.map(i=>i+':'+m.assets[i].status+':'+m.assets[i].src),p:b.map(i=>[i,m.assets[i].status,THEME.src(i)])}},[V9,PREV]);
 T('W2 素材索引：V9 的 13 張 ready 都是正式可用、路徑為 WebP；6 張遠景／中景（V9 只到預覽）沒有路徑，沿用 SVG',man.r.every(x=>/:ready:(tracks|vehicles)\/[a-z-]+\.webp$/.test(x))&&man.p.every(([i,s,u])=>s==='redo'&&u===null),man);
 /* 三、腳踏車分層 */
 await go(p,'bike');const bk=await info(p);const ba=bk.imgs.find(i=>/njbb/.test(i.c)),wr=bk.imgs.find(i=>/njwh-rear/.test(i.c)),wf=bk.imgs.find(i=>/njwh-front/.test(i.c)),fu=bk.imgs.find(i=>i.c==='njb');
 const box=await p.evaluate(()=>{const b=document.querySelector('#train .njba').getBoundingClientRect();return{l:b.left,t:b.top,w:b.width,h:b.height}});
 const cx=i=>((i.l+i.r)/2-box.l)/box.w*480,cy=i=>((i.t+i.b)/2-box.t)/box.h*414;
 T('W3 腳踏車：車身＋前後輪三張分層顯示（完整腳踏車圖與 SVG 隱藏），輪心落在清單座標（後 130,325；前 375,325），輪徑 156',bk.vh==='none'&&ba&&ba.vis&&wr.vis&&wf.vis&&fu&&!fu.vis&&Math.abs(cx(wr)-130)<4&&Math.abs(cy(wr)-325)<4&&Math.abs(cx(wf)-375)<4&&Math.abs(cy(wf)-325)<4&&Math.abs(wr.w/box.w*480-156)<3,{wr:[cx(wr),cy(wr)],wf:[cx(wf),cy(wf)],box,fu});
 const order=await p.evaluate(()=>[...document.querySelectorAll('#train .njba img')].map(i=>i.className));
 T('W4 繪製順序：先後輪、前輪，最後車身（車身蓋在輪上）',order.join()==='njwh njwh-rear,njwh njwh-front,njbb',order);
 const spin=await p.evaluate(async()=>{const tr=document.getElementById('train'),w=tr.querySelector('.njwh');const a0=getComputedStyle(w).animationName;tr.classList.add('mv');await new Promise(r=>setTimeout(r,50));const a1=getComputedStyle(w).animationName,o=getComputedStyle(w).transformOrigin;tr.classList.remove('mv');return{a0,a1,o}});
 T('W5 車輪：前進時依車速旋轉（spin），停下時不轉；旋轉中心是輪圖軸點',spin.a0==='none'&&spin.a1==='spin'&&/^\d+(\.\d+)?px \d+(\.\d+)?px$/.test(spin.o),spin);
 const lay=bk.L.filter(l=>l.d!=='none');const wb=Math.max(wr.b,wf.b);
 T('W6 腳踏車輪子落在小徑上',wb>bk.railR.t&&wb<bk.railR.b,{wb,rail:bk.railR});
 /* 四、汽車／高鐵／飛機 */
 const res={};let same=false;for(const v of ['car','hsr','plane']){await go(p,v);res[v]=await info(p);if(v==='hsr')same=await p.evaluate(()=>{const c=document.querySelector('#train .njhc'),hd=document.querySelector('#train .njhh');return!!c&&!!hd&&c.parentNode===hd.parentNode})}
 const tk={car:'road',hsr:'viaduct',plane:'runway'},vc={car:'njv-car',hsr:'njv-hsr',plane:'njv-plane'};
 T('W7 汽車／高鐵／飛機：新路面圖（左右重複、不跑流動動畫）與車體圖取代 SVG；遠景中景仍是 SVG 背景',['car','hsr','plane'].every(v=>{const d=res[v];return new RegExp(tk[v]+'\\.webp').test(d.rail)&&/repeat-x|repeat no-repeat|^repeat-x/.test(d.railRep)&&d.railAnim==='none'&&d.vh==='none'&&d.nv==='block'&&d.nvc.includes(vc[v])&&d.imgs.every(i=>i.ok&&i.vis)&&d.L.filter(l=>l.d!=='none').every(l=>l.svg)}),Object.fromEntries(Object.entries(res).map(([k,d])=>[k,{rail:d.rail.slice(-60),rep:d.railRep,anim:d.railAnim,vh:d.vh,nv:d.nv,imgs:d.imgs.map(i=>[i.c,i.ok,i.vis]),L:d.L}])));
 const h=res.hsr,hc=h.imgs.find(i=>i.c==='njhc'),hh=h.imgs.find(i=>i.c==='njhh'),W=hc.w*2;
 T('W8 高鐵：車廂與車頭在同一個容器，依清單座標組裝（車頭在 470,31，顯示 473×170；畫布 960×240）',same&&Math.abs((hh.l-hc.l)/W*960-470)<3&&Math.abs((hh.t-hc.t)/(hc.h)*240-31)<3&&Math.abs(hh.w/W*960-473)<3&&Math.abs(hh.h/hc.h*240-170)<3,{hc,hh});
 T('W9 車體落在路面上：汽車輪底在馬路範圍、高鐵在高架橋面附近、飛機在跑道上方',(()=>{const vb=d=>Math.max(...d.imgs.map(i=>i.b));const c=res.car,hs=res.hsr,pl=res.plane;return vb(c)>c.railR.t&&vb(c)<c.railR.b&&Math.abs(vb(hs)-hs.railR.t)<hs.railR.h*.4&&vb(pl)<pl.railR.b})(),Object.fromEntries(Object.entries(res).map(([k,d])=>[k,[Math.max(...d.imgs.map(i=>i.b)),d.railR.t,d.railR.b]])));
 const fly=await p.evaluate(async()=>{const tr=document.getElementById('train'),e=tr.querySelector('.njv-plane');const t0=getComputedStyle(e).transform;tr.classList.add('fly');await new Promise(r=>setTimeout(r,1800));const t1=getComputedStyle(e).transform;tr.classList.remove('fly');return{t0,t1,tt:getComputedStyle(e).transitionDuration}});
 T('W10 飛機：起飛時平緩上升（1.6 秒過渡、小角度），不是瞬間跳動',fly.t0!==fly.t1&&fly.tt==='1.6s',fly);
 /* 五、過關畫面 */
 const arr=await p.evaluate(()=>['bike','car','hsr','plane'].map(k=>{const h=arrScene(k);return[k,/class="njv njv-/.test(h)&&/--vu:/.test(h)]}));
 T('W11 過關畫面：腳踏車、汽車、高鐵、飛機的到站小動畫改用新圖',arr.every(x=>x[1]),arr);
 /* 六、不載入 review-only／preview-tests／originals */
 T('W12 沒有下載 review-only、preview-tests、originals 或路面／車體的 PNG 原檔',!req.some(u=>/review-only|preview-tests|originals|nature-journey\/(tracks|vehicles|backgrounds)\/[^/]*\.png/.test(u)),req.filter(u=>/review|preview-tests|originals|\.png/.test(u)));
 /* 七、關閉預覽 */
 await p.evaluate(async()=>{THEME.apply('default');await new Promise(r=>setTimeout(r,600))});await go(p,'hsr');const off=await info(p);const jqs=await p.evaluate(()=>!!document.querySelector('#prog .jqs'));
 T('W13 回到原本畫面：高鐵恢復 SVG 與原本軌道，一行進度保留（v22.6.15）',off.vh!=='none'&&!off.nv&&!/webp/.test(off.rail)&&jqs,{off:[off.vh,off.nv,off.rail.slice(0,80)],jqs});
 await ctx.close();
 /* 八、載入失敗的備援 */
 {const {ctx,p}=await mk({block:/bicycle-wheel-front\.webp|hsr-head\.webp/});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJA.ok['bicycle']&&NJA.ok['hsr-car'],null,{timeout:20000});await p.waitForTimeout(800);
  await go(p,'bike');const bk=await info(p);await go(p,'hsr');const hs=await info(p);
  T('W14 備援：前輪載入失敗→改用完整腳踏車圖；高鐵車頭載入失敗→高鐵用原本 SVG（題目照常）',bk.vh==='none'&&bk.imgs.find(i=>i.c==='njb').vis&&!bk.imgs.some(i=>/njwh|njbb/.test(i.c)&&i.vis)&&hs.vh!=='none'&&hs.nv!=='block',{bk:bk.imgs.map(i=>[i.c,i.vis]),hs:[hs.vh,hs.nv]});
  await ctx.close()}
 {const {ctx,p}=await mk({block:/vehicles\/bicycle/});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJA.ok['car'],null,{timeout:20000});await p.waitForTimeout(800);await go(p,'bike');const bk=await info(p);
  T('W15 備援：腳踏車圖片全部載入失敗→沿用原本 SVG 腳踏車',bk.vh!=='none'&&bk.nv!=='block',[bk.vh,bk.nv]);await ctx.close()}
 /* 九、減少動態 */
 {const {ctx,p}=await mk({ctx:{reducedMotion:'reduce'}});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJA.ok['airplane']&&NJA.ok['bicycle-wheel-rear'],null,{timeout:20000});await go(p,'bike');
  const w=await p.evaluate(async()=>{const tr=document.getElementById('train');tr.classList.add('mv');await new Promise(r=>setTimeout(r,50));return getComputedStyle(tr.querySelector('.njwh')).animationName});
  await go(p,'plane');const pl=await p.evaluate(()=>{const e=document.querySelector('#train .njv-plane'),i=e.querySelector('img');return{tt:getComputedStyle(e).transitionDuration,an:getComputedStyle(i).animationName}});
  const q=await p.evaluate(()=>({pic:!!document.getElementById('pic'),k:!!document.querySelector('.tkb,#ans,#word')}));
  T('W16 減少動態：車輪不轉、飛機不漂浮也不滑動；題目與作答區照常',w==='none'&&pl.tt==='0s'&&pl.an==='none'&&q.k,{w,pl,q});await ctx.close()}
 /* 十、手機直式：一行進度、交通工具不被擋、答題區不用捲動 */
 for(const [W,H] of [[390,844],[375,667]]){const {ctx,p}=await mk({ctx:{viewport:{width:W,height:H},isMobile:true,hasTouch:true,deviceScaleFactor:2}});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJA.ok['airplane']&&NJA.ok['hsr-head'],null,{timeout:20000});
  const rs=[];for(const v of ['bike','car','train','hsr','plane']){await go(p,v);rs.push(await p.evaluate(v=>{const jp=document.querySelector('#prog .jp').getBoundingClientRect(),nv=document.querySelector('#train .njv'),vb=nv.getBoundingClientRect(),jqs=document.querySelector('#prog .jqs'),bot=document.getElementById('bot').getBoundingClientRect();
   return{v,ph:Math.round(jp.height),pb:Math.round(jp.bottom),vt:Math.round(vb.top),vbot:Math.round(vb.bottom),jqs:jqs&&getComputedStyle(jqs).display!=='none'?jqs.textContent:null,scroll:document.documentElement.scrollHeight-innerHeight,botB:Math.round(bot.bottom),H:innerHeight}},v))}
  T(`W17 手機直式 ${W}×${H}：五種交通工具的進度縮成一行（約 20 像素、顯示「3/10」），交通工具不被進度擋住，畫面不用捲動`,rs.every(r=>r.ph<=26&&r.jqs==='3/10'&&r.vt>=r.pb-6&&r.vbot>r.pb+14&&r.scroll<=1&&r.botB<=r.H+1),rs);
  await ctx.close()}
 /* 十一、iPad 直式與橫式 */
 for(const [W,H] of [[820,1180],[1180,820]]){const {ctx,p}=await mk({ctx:{viewport:{width:W,height:H}}});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJA.ok['airplane']&&NJA.ok['hsr-head'],null,{timeout:20000});
  const rs=[];for(const v of ['bike','car','train','hsr','plane']){await go(p,v);rs.push(await p.evaluate(v=>{const nv=document.querySelector('#train .njv'),sc=document.getElementById('scene').getBoundingClientRect(),vb=nv.getBoundingClientRect();return{v,vis:getComputedStyle(nv).display!=='none',in:vb.top>=sc.top-2&&vb.bottom<=sc.bottom+2,scroll:document.documentElement.scrollHeight-innerHeight}},v))}
  T(`W18 iPad ${W}×${H}：五種交通工具都顯示新圖、在場景範圍內，畫面不用捲動`,rs.every(r=>r.vis&&r.in&&r.scroll<=1),rs);await ctx.close()}
 T('W19 沒有頁面錯誤',!errs.length,errs);
 await b.close();console.log(`\nTOTAL pass=${P} fail=${F}`);process.exit(F?1:0)})().catch(e=>{console.error(e);process.exit(2)});
