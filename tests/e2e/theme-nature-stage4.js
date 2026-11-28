// v22.6.10 美術改版第四階段（V7 素材）：12 個功能圖示＋獎勵圖，只在 ?theme=nature；預設畫面與功能不變
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BASE='http://localhost:'+(process.env.E2E_PORT||8124)+'/1124-1-TEST/';let P=0,F=0;
const T=(n,c,x)=>{c?P++:F++;console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x===undefined?null:x).slice(0,800))};
const AS=fs.readFileSync(path.join(__dirname,'lib','audio-stub.js'),'utf8');
const ready=p=>p.waitForFunction(()=>typeof S!=='undefined'&&S.cards&&S.cards.length>=1000&&typeof NJI!=='undefined',null,{timeout:60000}).then(()=>p.waitForTimeout(600));
const game=(p,m,st)=>p.evaluate(async([m,st])=>{const sl=t=>new Promise(r=>setTimeout(r,t));document.querySelectorAll('.ov').forEach(o=>o.remove());try{G.on=false}catch(e){}home();await sl(200);S.set.n=5;V2.prepDone=true;UI.micHide=true;UI.pick(m);await sl(200);FL.open(st);await sl(200);FL.setStar(1);document.getElementById('fl_go').click();await sl(1200);if(document.querySelector('[onclick="V2.prepGo(0)"]')){V2.prepGo(0);await sl(1200)}for(let i=0;i<12&&S.set.mode==='expose';i++){EXP.done();await sl(500)}await sl(500)},[m,st]);
const txt=p=>p.evaluate(()=>[...document.querySelectorAll('nav button,#stu button,.ov button')].filter(b=>!b.closest('#tch')).map(b=>b.textContent).join('|'));
(async()=>{const b=await chromium.launch();const errs=[];
 const mk=async(o={})=>{const ctx=await b.newContext({viewport:{width:1180,height:820}});await ctx.addInitScript({content:AS});const req=[];ctx.on('request',r=>req.push(r.url()));if(o.block)await ctx.route(o.block,r=>r.abort());const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));return{ctx,p,req}};
 /* 一、預設畫面：沒有任何圖示或獎勵圖 */
 let base;{const {ctx,p,req}=await mk();await p.goto(BASE);await ready(p);await p.waitForTimeout(500);base=await txt(p);
  const d=await p.evaluate(()=>({nji:document.querySelectorAll('.nji,.njr,.nje').length,on:NJI.on}));
  T('R1 預設畫面：不載入圖示與獎勵圖，按鈕維持原本 Emoji',!d.nji&&!d.on&&!req.some(u=>/themes\/nature-journey\/(icons|rewards)/.test(u)),{d,req:req.filter(u=>/icons|rewards/.test(u))});await ctx.close()}
 const {ctx,p,req}=await mk();await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForFunction(()=>NJI.on&&Object.keys(NJI.svg).length===12,null,{timeout:15000});await p.waitForTimeout(400);
 /* 二、素材索引 */
 const man=await p.evaluate(async()=>{const m=await THEME.load(),A=m.assets,ic=['play','listen','hint','retry','home','settings','mic','star','back','skip','adult-help','next'];return{icons:ic.every(i=>A[i]&&A[i].status==='ready'&&A[i].src==='icons/'+i+'.svg'),rw:['badge','trophy','star-smile','bunting'].every(i=>A[i].status==='ready')&&A['confetti-1'].status==='preview',bad:Object.values(A).filter(a=>a.src&&/review-only|originals|scene-references/.test(a.src)).length,redo:Object.values(A).filter(a=>a.status==='redo').every(a=>!a.src),srcNull:['bicycle','train-engine','rabbit','reward-star','gift','bench'].map(THEME.src)}});
 T('R2 素材索引：12 個圖示與 4 張獎勵圖為正式可用、彩帶為預覽可用；待重製素材沒有路徑，也沒有 review-only／originals 路徑',man.icons&&man.rw&&!man.bad&&man.redo&&man.srcNull.every(x=>x===null),man);
 /* 三、首頁圖示：顏色跟隨文字、textContent 不變 */
 const h=await p.evaluate(()=>{const nav=[...document.querySelectorAll('nav button')].map(b=>({t:b.textContent.trim(),ic:(b.querySelector('.nji')||{}).dataset?b.querySelector('.nji')&&b.querySelector('.nji').dataset.nji:null,vis:[...b.querySelectorAll('.nje')].every(e=>getComputedStyle(e).display==='none')}));const tro=[...document.querySelectorAll('#stu button')].find(b=>/我的收藏/.test(b.textContent));const svg=document.querySelector('nav .nji');return{nav,tro:tro&&tro.querySelector('.njr')?tro.querySelector('.njr').getAttribute('src'):null,col:svg?getComputedStyle(svg).color===getComputedStyle(svg.parentNode).color:false,safe:!document.querySelector('.nji script,.nji [onload],.nji foreignObject')}});
 T('R3 首頁：上方選單「首頁、設定」換成新圖示（顏色跟隨文字），原本 Emoji 隱藏；「我的收藏」用獎盃圖',h.nav[0].ic==='home'&&h.nav[2].ic==='settings'&&h.nav.every(n=>n.vis)&&/rewards\/trophy\.png/.test(h.tro||'')&&h.col&&h.safe,h);
 const t1=await txt(p);T('R4 按鈕文字內容（textContent）和預設畫面完全相同（程式與紀錄不受影響）',t1===base,{t1,base});
 /* 四、地圖、站內設定、答題 */
 const ic=async()=>p.evaluate(()=>[...document.querySelectorAll('#stu button .nji,.ov button .nji')].map(e=>e.dataset.nji));
 await p.evaluate(()=>UI.pick('quiet'));await p.waitForTimeout(300);const m1=await ic();
 await p.evaluate(()=>FL.open(2));await p.waitForTimeout(300);const m2=await ic();
 T('R5 地圖與站內設定：回首頁／回到六站＝返回、複習＝重來、進入這一站＝下一步、開始練習＝播放',m1.includes('back')&&m1.includes('retry')&&m1.includes('next')&&m2.includes('back')&&m2.includes('play'),{m1,m2});
 await game(p,'quiet',2);const g=await ic();
 const k=await p.evaluate(async()=>{const c0=K.ci+':'+K.si;kPress(K.seq[K.ci][K.si],'t');await new Promise(r=>setTimeout(r,300));return K.ci+':'+K.si!==c0});
 T('R6 答題：再聽一次／逐字＝聽、大人幫忙、跳過有新圖示；注音輸入照常',g.includes('listen')&&g.includes('adult-help')&&g.includes('skip')&&k,{g,k});
 const tb=await p.evaluate(async()=>{toast('🎖 抵達車站：臺北站，獲得徽章');await new Promise(r=>setTimeout(r,200));const t=[...document.querySelectorAll('.toast')].pop();return{img:t&&t.querySelector('.njr')?t.querySelector('.njr').getAttribute('src'):null,txt:t&&t.textContent}});
 T('R7 抵達車站提示：🎖 換成徽章圖，文字不變',/rewards\/badge\.png/.test(tb.img||'')&&/🎖 抵達車站/.test(tb.txt),tb);
 const st=await p.evaluate(()=>{const s=document.createElement('i');s.className='star';s.textContent='⭐';document.body.appendChild(s);const c=getComputedStyle(s);const r={bg:c.backgroundImage,w:c.width};s.remove();return r});
 T('R8 答對飛出的星星：換成笑臉星星圖（只換外觀）',/star-smile\.png/.test(st.bg)&&st.w==='34px',st);
 const ar=await p.evaluate(async()=>{const before=S.stars;G.done=G.n;scene(1);arrive();await new Promise(r=>setTimeout(r,900));const bx=document.getElementById('arbx'),h1=bx.querySelector('.arrinfo h1');return{bunt:getComputedStyle(bx,'::before').backgroundImage,conf:getComputedStyle(h1,'::before').backgroundImage,fs:(()=>{const f=bx.querySelector('.fs');return f?getComputedStyle(f).backgroundImage:'none-yet'})(),ic:[...bx.querySelectorAll('.nji')].map(e=>e.dataset.nji),stars:S.stars===before}});
 T('R9 過關畫面：三角旗、彩帶、笑臉星星；再練習一次＝重來、返回首頁＝首頁；星星數不因主題改變',/bunting\.png/.test(ar.bunt)&&/confetti-1\.png/.test(ar.conf)&&(ar.fs==='none-yet'||/star-smile/.test(ar.fs))&&ar.ic.includes('retry')&&ar.ic.includes('home')&&ar.stars,ar);
 await game(p,'oral',2);const o=await ic();T('R10 口語：啟用麥克風／提示按鈕有麥克風、燈泡圖示（若有出現）',o.includes('hint')||o.includes('mic'),o);
 /* 五、後台不加圖示 */
 const tch=await p.evaluate(async()=>{document.querySelectorAll('.ov').forEach(o=>o.remove());G.on=false;UI.navTo(2);await new Promise(r=>setTimeout(r,800));const t=document.getElementById('tch');return t&&t.querySelectorAll('button').length>3?t.querySelectorAll('.nji,.njr').length:-1});
 T('R11 後台更改：不加任何圖示或裝飾',tch===0,tch);
 /* 六、關閉預覽：完全還原 */
 await p.evaluate(async()=>{UI.navTo(1);home();await new Promise(r=>setTimeout(r,400))});const t0=await txt(p);const ic0=await p.evaluate(()=>document.querySelectorAll('.nji,.njr').length);
 const off=await p.evaluate(async()=>{THEME.off();await new Promise(r=>setTimeout(r,300));return{n:document.querySelectorAll('.nji,.njr,.nje').length,cls:[...document.body.classList].filter(c=>/^nj-/.test(c))}});
 const t2=await txt(p);T('R12 按「回到原本畫面」：圖示與獎勵圖全部移除，按鈕文字不變',ic0>0&&!off.n&&!off.cls.length&&t2===t0,{ic0,off,t2:t2.slice(0,200),t0:t0.slice(0,200)});
 T('R13 沒有載入 review-only、originals、scene-references 的檔案',!req.some(u=>/review-only|originals|scene-references/.test(u)),req.filter(u=>/review|origin|scene-ref/.test(u)));await ctx.close();
 /* 七、圖示載入失敗：沿用 Emoji */
 {const {ctx,p}=await mk({block:'**/nature-journey/{icons,rewards}/**'});await p.goto(BASE+'?theme=nature');await ready(p);await p.waitForTimeout(2000);
  const f=await p.evaluate(()=>({n:document.querySelectorAll('.nji,.njr').length,hidden:document.querySelectorAll('.nje').length,th:document.body.classList.contains('th-nature')}));
  T('R14 圖示與獎勵圖載入失敗：預覽主題照常，按鈕保留原本 Emoji',f.th&&!f.n&&!f.hidden,f);await ctx.close()}
 T('R15 沒有頁面錯誤',!errs.length,errs);
 await b.close();console.log(`\n${P} 通過 / ${F} 失敗`);process.exit(F?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
