// v22.6.15 作答版面（P46）：場景減半、下方欄精簡、題目放大；六站各題型在各裝置都不用捲動；大人選項收合後功能不變
const {chromium,webkit}=require('playwright');const fs=require('fs'),path=require('path');
const BASE='http://localhost:'+(process.env.E2E_PORT||8124)+'/1124-1-TEST/';let P=0,F=0;
const T=(n,c,x)=>{c?P++:F++;console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x===undefined?null:x).slice(0,900))};
const rd=f=>fs.readFileSync(path.join(__dirname,'lib',f),'utf8'),AS=rd('audio-stub.js')+'\n'+rd('mic-stub.js');
const start=(p,m,st,a)=>p.evaluate(async([m,st,a])=>{const sl=t=>new Promise(r=>setTimeout(r,t));document.querySelectorAll('.ov').forEach(e=>e.remove());try{G.on=false;FL.end()}catch(e){}home();await sl(120);UI.pick(m);await sl(120);FL.open(st);await sl(120);if(typeof a==='number')FL.setStar(a);else FL.actSel=a;FL.go();await sl(500);for(const k of [1,0]){const g=document.querySelector('[onclick="V2.prepGo('+k+')"]');if(g){g.click();await sl(700);break}}await sl(300);return!!G.on},[m,st,a]);
const meas=p=>p.evaluate(()=>{const h=e=>e&&e.getClientRects().length?Math.round(e.getBoundingClientRect().height):0,m=document.getElementById('mid'),b=document.getElementById('bot'),R=m.getBoundingClientRect(),out=[...m.querySelectorAll('img,.pko,.ccar,#word')].filter(e=>e.getClientRects().length).filter(e=>{const r=e.getBoundingClientRect();return r.top<R.top-2||r.bottom>R.bottom+2||r.left<-2||r.right>innerWidth+2}).length;
 return{mode:S.set.mode,sc:h(document.getElementById('scene')),mid:h(m),bot:h(b),vh:innerHeight,img:Math.max(0,...[...m.querySelectorAll('img')].map(h)),mS:m.scrollHeight-m.clientHeight,mX:m.scrollWidth-m.clientWidth,bS:b.scrollHeight-b.clientHeight,pg:document.documentElement.scrollHeight-innerHeight,out}});
const ok=o=>o.mS<=2&&o.mX<=2&&o.pg<=2&&o.out===0;
const toQ=async p=>{for(let k=0;k<3&&await p.evaluate(()=>S.set.mode==='expose');k++){await p.evaluate(()=>EXP.done());await p.waitForTimeout(1900)}};
(async()=>{const errs=[];
 await Promise.all([['chromium',chromium],['webkit',webkit]].map(async([nm,eng])=>{const b=await eng.launch();
 await Promise.all((nm==='chromium'?[[1366,657,197,''],[1180,820,246,''],[820,1180,354,''],[390,844,101,''],[375,667,67,''],[1366,657,197,'?theme=nature']]:[[1180,820,246,''],[390,844,101,'']]).map(async([w,h,oldSc,q])=>{
  const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<1200,...(nm==='chromium'?{isMobile:w<760}:{})});await ctx.addInitScript({content:AS});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(BASE+q);
  await p.waitForFunction(()=>typeof S!=='undefined'&&S.cards&&S.cards.length>=1000&&typeof P47!=='undefined',null,{timeout:60000});await p.waitForTimeout(900);await p.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};CB.starter();SE.starter();await new Promise(r=>setTimeout(r,600))});
  const bad=[],seen=new Set();let n=0,scMax=0,botMax=0;
  for(const m of ['quiet','oral'])for(const st of [1,2,3,4,5,6])for(const a of [1,2,4]){if(!await start(p,m,st,a))continue;await p.waitForTimeout(250);let o=await meas(p);n++;seen.add(m+st);if(!ok(o))bad.push([m,st,a,o]);await toQ(p);o=await meas(p);n++;if(!ok(o))bad.push([m,st,a,'q',o]);if(!['key','listen','spell'].includes(o.mode)){scMax=Math.max(scMax,o.sc);botMax=Math.max(botMax,o.bot)}}
  const tag=`${nm} ${w}×${h}${q?' 預覽主題':''}`;
  T(`L1 ${tag}：聽讀、口語六站都進得去，${n} 個畫面的題目都完整顯示、不用捲動`,!bad.length&&seen.size===12,{bad:bad.slice(0,3),seen:[...seen]});
  T(`L2 ${tag}：場景高度約為原本一半（${oldSc} → ${scMax}），下方欄不超過畫面 ${w<760?28:16}%`,scMax<=Math.max(oldSc*.56,56)&&botMax<=h*(w<760?.28:.16),{scMax,botMax});
  if(nm==='chromium'&&!q){
   await start(p,'quiet',1,4);await toQ(p);const a=await meas(p);await p.evaluate(()=>PICK.hint('P2'));await p.waitForTimeout(500);const a2=await meas(p);
   T(`L3 ${tag}：四張圖一次全部看得到，按提示後仍不用捲動`,a.mode==='pick'&&ok(a)&&ok(a2)&&a.img>=Math.min(110,h*.12),{a,a2});
   await start(p,'oral',2,3);await toQ(p);const s0=await meas(p);await p.evaluate(()=>SK.next('button'));await p.waitForTimeout(500);const s1=await meas(p);
   T(`L4 ${tag}：口語詞彙練習站，主圖佔畫面高度一半以上（手機、平板直式四成），按提示後仍不用捲動`,s0.mode==='speak'&&s0.img>=h*(h>w?.4:.5)&&ok(s0)&&ok(s1),{s0,s1});
   await start(p,'quiet',2,1);await toQ(p);const r=await p.evaluate(async()=>{const c=[];c.push(S.set.mode);ok();await new Promise(r=>setTimeout(r,350));const m=document.getElementById('mid');return[c[0],m.scrollHeight-m.clientHeight]});
   T(`L5 ${tag}：打字題答對後顯示答案，不用捲動`,r[1]<=2,r)}
  if(w===1366&&!q){
   await start(p,'oral',2,3);await toQ(p);
   const sd=()=>p.evaluate(()=>{const b=q=>document.querySelector(q).getBoundingClientRect(),i=b('#pic'),s=b('#p47s'),w=b('#wave'),m=b('#mid'),t=b('#spadult .btn');return{img:[i.left,i.right,i.height],side:[s.left,s.top,s.bottom],ok:w.left>=i.right&&w.top<i.bottom&&w.bottom>i.top&&s.top>=m.top&&s.bottom<=m.bottom&&w.height>=40&&t.top>=m.bottom,h:[...document.querySelectorAll('#sknx,[onclick^="SK.give("]')].filter(e=>e.getClientRects().length).length}});
   const s1=await sd();T('L13 左邊圖片、右邊聲波平行，按鈕在下方；畫面上沒有提示按鈕',s1.ok&&s1.h===0,s1);
   await p.evaluate(()=>{SK.msg('我有聽到你的聲音喔！再說一次，或請大人幫忙看看');SK.give('P4z','button')});await p.waitForTimeout(500);const s2=await sd(),m2=await meas(p);T('L14 右欄文字變長、出現注音時，仍在右欄內、不捲動、不蓋住圖片',s2.ok&&ok(m2),{s2,m2});
   await start(p,'oral',2,3);await toQ(p);
   const v=()=>p.evaluate(()=>{const s=e=>!!e&&e.getClientRects().length>0,q=x=>document.querySelector(x),x=[...document.querySelectorAll('#bot .p46x')].filter(e=>!/^SK.give/.test(e.getAttribute('onclick')||''));return{main:['#asrb',`#spadult [onclick="SK.mark('correct')"]`,'#spadult [onclick="hSkip()"]','#p46b','#wave','#wst'].map(k=>s(q(k))),x:x.length,xv:x.filter(s).length,cb:['partial','attempt','wrong','none','tech'].map(k=>!!q(`#spadult [onclick="SK.mark('${k}')"]`)),clb:document.querySelectorAll('.clb').length,give:document.querySelectorAll('[onclick^="SK.give("]').length}});
   const c=await v();T('L6 口語只留：聲波、重新聆聽、正確說出、跳過、大人選項',c.main.every(Boolean)&&c.xv===0&&c.x>=9,c);
   await p.click('#p46b');await p.waitForTimeout(300);const o=await v();T('L7 按「大人選項」展開：提示、其他確認結果、清晰度都在',o.xv===o.x&&o.cb.every(Boolean)&&o.clb===3&&o.give>=4,o);
   await p.locator('.clb[data-v="mostly"]').click();const clar=await p.evaluate(()=>G.sk&&G.sk.clar);const i0=await p.evaluate(()=>{window.__man=[];const _m=RE.man;RE.man=function(k){window.__man.push(k);return _m.apply(this,arguments)};return G.i});await p.locator(`#spadult [onclick="SK.mark('attempt')"]`).click();await p.waitForTimeout(700);
   const mk=await p.evaluate(i0=>({man:window.__man,adv:G.lock||G.i>i0}),i0);T('L8 清晰度與「有開口嘗試」照常記錄並進到下一題',clar==='mostly'&&mk.man[0]==='attempt'&&mk.adv,{clar,mk});
   await p.waitForTimeout(3500);await toQ(p);T('L9 下一題自動收起大人選項',await p.evaluate(()=>!document.getElementById('bot').classList.contains('p46open')));
   await start(p,'oral',6,2);await toQ(p);await p.click('#p46b');T('L10 口語第 6 站：情境溝通（手勢、圖卡等）在大人選項裡',await p.evaluate(()=>[...document.querySelectorAll('[onclick^="SE.alt("]')].filter(e=>e.getClientRects().length).length===3));
   await start(p,'quiet',1,4);await toQ(p);const col=await p.evaluate(()=>{const c=getComputedStyle(document.querySelector('#mid .rep'));return[c.color,c.backgroundColor]});T('L11 「聽題目」按鈕文字看得見（不是白字）',col[0]==='rgb(29, 63, 143)',col)}
  await ctx.close()}));
 await b.close()}));
 T('L12 沒有頁面錯誤',!errs.length,errs.slice(0,4));console.log(`\n${P} 通過 / ${F} 失敗`);process.exit(F?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
