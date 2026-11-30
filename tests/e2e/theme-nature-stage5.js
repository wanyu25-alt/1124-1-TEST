// v22.6.11 美術改版第五階段（V8 素材）：腳踏車／火車的背景、路面、交通工具（只在 ?theme=nature；預設與功能不變）
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BASE='http://localhost:'+(process.env.E2E_PORT||8124)+'/1124-1-TEST/';let P=0,F=0;
const T=(n,c,x)=>{c?P++:F++;console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x===undefined?null:x).slice(0,900))};
const AS=fs.readFileSync(path.join(__dirname,'lib','audio-stub.js'),'utf8');
const V8=['bike-far','bike-mid','train-far','train-mid','path','rail','bicycle','train-engine','train-carriage','train-smoke'];
const ready=p=>p.waitForFunction(()=>typeof S!=='undefined'&&S.cards&&S.cards.length>=1000&&typeof NJV!=='undefined',null,{timeout:60000}).then(()=>p.waitForTimeout(600));
const go=(p,v)=>p.evaluate(async v=>{const sl=t=>new Promise(r=>setTimeout(r,t));document.querySelectorAll('.ov').forEach(o=>o.remove());try{G.on=false}catch(e){}home();await sl(200);S.set.n=10;V2.prepDone=true;UI.micHide=true;UI.pick('quiet');await sl(200);goV(v);await sl(1300);for(let i=0;i<12&&S.set.mode==='expose';i++){EXP.done();await sl(500)}await sl(400)},v);
const info=p=>p.evaluate(()=>{const sc=document.getElementById('scene'),L=[...sc.querySelectorAll('.lay')].map(l=>({i:l.dataset.i,f:+l.dataset.f,bg:getComputedStyle(l).backgroundImage.slice(0,200),d:getComputedStyle(l).display})),tr=document.getElementById('train'),vh=tr.querySelector(':scope>.vh'),nv=tr.querySelector('.njv'),rail=getComputedStyle(document.getElementById('rail')).backgroundImage;/* 檔名在網址後段 */
 const imgs=nv?[...nv.querySelectorAll('img')].map(i=>({c:i.className,ok:i.complete&&i.naturalWidth>0,b:Math.round(i.getBoundingClientRect().bottom),h:Math.round(i.getBoundingClientRect().height)})):[];
 return{th:sc.dataset.th,L,vh:vh?getComputedStyle(vh).display:null,nv:nv?getComputedStyle(nv).display:null,imgs,rail:rail.slice(0,200),bg1:[...sc.querySelectorAll('.bg1')].filter(e=>getComputedStyle(e).display!=='none').length,railRect:(()=>{const r=document.getElementById('rail').getBoundingClientRect();return[Math.round(r.top),Math.round(r.bottom)]})()}});
(async()=>{const b=await chromium.launch();const errs=[];
 const mk=async(o={})=>{const ctx=await b.newContext({viewport:{width:1180,height:820},...(o.ctx||{})});await ctx.addInitScript({content:AS});const req=[];ctx.on('request',r=>req.push(r.url()));if(o.block)await ctx.route(o.block,r=>r.abort());const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));return{ctx,p,req}};
 /* 一、預設畫面不變 */
 {const {ctx,p,req}=await mk();await p.goto(BASE);await ready(p);await go(p,'train');const d=await info(p);
  T('V1 預設畫面：火車仍是原本 SVG、原本 4 層背景，不下載 V8 圖片',d.vh!=='none'&&!d.nv&&d.L.length===4&&d.L.every(l=>l.d!=='none'&&/svg/.test(l.bg))&&!req.some(u=>/\.webp/.test(u)),{d,req:req.filter(u=>/webp/.test(u))});await ctx.close()}
 const {ctx,p,req}=await mk();await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(ids=>ids.every(i=>NJA.ok[i]),V8,{timeout:20000});
 /* 二、索引 */
 const man=await p.evaluate(async ids=>{const m=await THEME.load();return ids.map(i=>i+':'+m.assets[i].status+':'+m.assets[i].src)},V8);
 T('V2 素材索引：V8 十張都可用（v22.6.13 起腳踏車、鐵軌、蒸汽換成 V9 正式版），路徑為壓縮後的 WebP；四張背景都載入成功',man.every(x=>/:(preview|ready):(backgrounds|tracks|vehicles)\/[a-z-]+\.webp$/.test(x)),man);
 /* 三、腳踏車 */
 await go(p,'bike');const bk=await info(p);
 T('V3 腳踏車：遠景（速度 0.1）與中景（速度 0.4）換成新圖，遠景比中景慢；原本第 2、4 層與路邊 Emoji 隱藏',bk.L[0].f===.1&&/bike-far/.test(bk.L[0].bg)&&bk.L[2].f===.4&&/bike-mid/.test(bk.L[2].bg)&&bk.L[1].d==='none'&&bk.L[3].d==='none'&&!bk.bg1&&bk.L[0].f<bk.L[2].f,bk.L);
 const bkv=bk.imgs.filter(i=>i.h>0),bkb=Math.max(...bkv.map(i=>i.b));/* v22.6.13 起腳踏車可能是 V9 分層版（車身＋前後輪），取看得到的圖 */
 T('V4 腳踏車：鄉村小徑取代原本路面；腳踏車圖片取代 SVG，輪子落在小徑上',/path/.test(bk.rail)&&bk.vh==='none'&&bk.nv==='block'&&bkv.length&&bkv.every(i=>i.ok)&&bkb>bk.railRect[0]&&bkb<bk.railRect[1],{rail:bk.rail,img:bk.imgs,railRect:bk.railRect});
 const par=await p.evaluate(async()=>{const L=[...document.querySelectorAll('#scene .lay')],tx=()=>L.map(l=>{const m=/translate3d\((-?[\d.]+)px/.exec(l.style.transform);return m?+m[1]:0});const a=tx();G.done=3;scene();await new Promise(r=>setTimeout(r,100));const b=tx();return{a,b,d0:b[0]-a[0],d2:b[2]-a[2]}});
 T('V5 視差：前進時遠景移動距離小於中景（遠慢近快）',par.d0<0&&par.d2<0&&Math.abs(par.d0)<Math.abs(par.d2),par);
 /* 四、火車 */
 await go(p,'train');const tn=await info(p);
 T('V6 火車：遠景 0.08／中景 0.4 新圖；鐵軌圖取代原本鐵軌（第二條軌道隱藏）',tn.L[0].f===.08&&/train-far/.test(tn.L[0].bg)&&tn.L[2].f===.4&&/train-mid/.test(tn.L[2].bg)&&/rail/.test(tn.rail)&&!tn.bg1,{L:tn.L,rail:tn.rail});
 const cls=tn.imgs.map(i=>i.c);const en=tn.imgs.find(i=>i.c==='njen'),ca=tn.imgs.find(i=>i.c==='njc');
 T('V7 火車頭、車廂、蒸汽是分開的圖片（各自一個 img），都載入成功',cls.includes('njen')&&cls.includes('njc')&&cls.filter(c=>/njs/.test(c)).length===2&&tn.imgs.every(i=>i.ok)&&tn.vh==='none',tn.imgs);
 const wb=await p.evaluate(()=>{const q=s=>document.querySelector('#train '+s);const e=q('.njen'),c=q('.njc'),eb=e.getBoundingClientRect(),cb=c.getBoundingClientRect();/* 輪底：火車頭 98.6%、車廂 94% */return{eng:Math.round(eb.top+eb.height*.986),car:Math.round(cb.top+cb.height*.94),gap:Math.round(eb.left-cb.right),rail:(()=>{const r=document.getElementById('rail').getBoundingClientRect();return[Math.round(r.top),Math.round(r.bottom)]})()}});
 T('V8 火車頭與車廂的輪底高度一致（差 3 像素內）、連結距離合理，車輪落在鐵軌上',Math.abs(wb.eng-wb.car)<=3&&wb.gap<=2&&wb.gap>=-20&&wb.eng>wb.rail[0]&&wb.eng<wb.rail[1],wb);
 const sm=await p.evaluate(()=>{const s=document.querySelector('#train .njs1'),c=getComputedStyle(s),k=[...document.styleSheets].flatMap(x=>{try{return[...x.cssRules]}catch(e){return[]}}).find(r=>r.name==='njsmoke');return{anim:c.animationName,origin:c.transformOrigin,end:k?k.cssRules[k.cssRules.length-1].style.transform:null,endOp:k?k.cssRules[k.cssRules.length-1].style.opacity:null}});
 T('V9 蒸汽：從煙囪往左上方飄（終點位移為負 x、負 y）並淡出（終點透明度 0）',sm.anim==='njsmoke'&&/translate\(-\d+%, -\d+%\)/.test(sm.end||'')&&sm.endOp==='0',sm);
 const mv=await p.evaluate(async()=>{const tr=document.getElementById('train'),x0=tr.style.left;G.done=4;scene();await new Promise(r=>setTimeout(r,50));const same=tr.querySelectorAll('.njv').length===1&&tr.querySelector('.njen')&&tr.querySelector('.njc');return{x0,x1:tr.style.left,same:!!same}});
 T('V10 前進時火車頭與車廂一起移動（同一個容器，速度一致），沒有重複產生',mv.x0!==mv.x1&&mv.same,mv);
 /* 五、過關畫面 */
 const ar=await p.evaluate(async()=>{G.done=G.n;scene(1);arrive();await new Promise(r=>setTimeout(r,600));const v=document.querySelector('.arrsc .vv');return{img:!!v.querySelector('.njen')&&!!v.querySelector('.njc'),svg:getComputedStyle(v.querySelector('.vh')).display,bg:getComputedStyle(document.querySelector('.arrsc')).backgroundImage.slice(0,200)}});
 T('V11 過關畫面：火車用新圖片（火車頭＋車廂），背景仍是鄉村風景插圖',ar.img&&ar.svg==='none'&&/countryside/.test(ar.bg),ar);
 /* 六、關閉預覽：回到原本 SVG */
 const off=await p.evaluate(async()=>{document.querySelectorAll('.ov').forEach(o=>o.remove());THEME.off();await new Promise(r=>setTimeout(r,400));const tr=document.getElementById('train');return{nv:tr.querySelectorAll('.njv').length,vh:getComputedStyle(tr.querySelector('.vh')).display,f:[...document.querySelectorAll('#scene .lay')].map(l=>+l.dataset.f)}});
 T('V12 按「回到原本畫面」：交通工具與背景立即恢復原本 SVG 與原本速度',!off.nv&&off.vh!=='none'&&off.f.join()==='0.07,0.22,0.55,0.9',off);
 T('V13 沒有載入 review-only、originals、scene-references',!req.some(u=>/review-only|originals|scene-references/.test(u)));await ctx.close();
 /* 七、圖片載入失敗：沿用 SVG */
 {const {ctx,p}=await mk({block:/nature-journey\/(vehicles|tracks)\/|backgrounds\/train-/});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForTimeout(1500);await go(p,'train');const d=await info(p);
  T('V14 火車圖片與背景載入失敗：火車與背景沿用原本 SVG，網站照常',d.vh!=='none'&&(d.nv===null||d.nv==='none')&&d.L.every(l=>l.d!=='none'&&/svg/.test(l.bg)),d);await ctx.close()}
 /* 八、減少動態 */
 {const {ctx,p}=await mk({ctx:{reducedMotion:'reduce'}});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJA.ok['train-smoke'],null,{timeout:20000});await go(p,'train');
  const r=await p.evaluate(()=>({a:getComputedStyle(document.querySelector('#train .njs1')).animationName,op:getComputedStyle(document.querySelector('#train .njs1')).opacity}));
  T('V15 減少動態：蒸汽不飄動（靜止淡淡一團）',r.a==='none'&&+r.op>0&&+r.op<1,r);await ctx.close()}
 T('V16 沒有頁面錯誤',!errs.length,errs);
 await b.close();console.log(`\n${P} 通過 / ${F} 失敗`);process.exit(F?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
