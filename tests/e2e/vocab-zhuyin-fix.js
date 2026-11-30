// v22.6.12 詞彙注音修正（A 類 19 詞；抹布依老師決定維持 ㄇㄛˇ ㄅㄨˋ）：資料正確、已存在裝置上的教材開網站後會更新、老師手動修改的注音保留、逐音提示依新注音
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BASE='http://localhost:'+(process.env.E2E_PORT||8124)+'/1124-1-TEST/';let P=0,F=0;
const T=(n,c,x)=>{c?P++:F++;console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x===undefined?null:x).slice(0,900))};
const AS=fs.readFileSync(path.join(__dirname,'lib','audio-stub.js'),'utf8');
const FIX={VOC0145:'ㄅㄧㄥˇ ㄍㄢ',VOC0128:'ㄈㄢ ㄑㄧㄝˊ',VOC0130:'ㄑㄧㄝˊ ㄗ˙',VOC0111:'ㄕˋ ㄗ˙',VOC0867:'ㄒㄧㄥ ㄑㄧˊ ㄧ',VOC0868:'ㄒㄧㄥ ㄑㄧˊ ㄦˋ',VOC0869:'ㄒㄧㄥ ㄑㄧˊ ㄙㄢ',VOC0870:'ㄒㄧㄥ ㄑㄧˊ ㄙˋ',VOC0871:'ㄒㄧㄥ ㄑㄧˊ ㄨˇ',VOC0872:'ㄒㄧㄥ ㄑㄧˊ ㄌㄧㄡˋ',VOC0873:'ㄒㄧㄥ ㄑㄧˊ ㄖˋ',VOC0738:'ㄨㄟˊ ㄒㄧㄠˋ',VOC0481:'ㄨㄟˊ ㄅㄛ ㄌㄨˊ',VOC0974:'ㄨㄟˊ ㄒㄧㄢˇ',VOC0390:'ㄈㄢˊ ㄔㄨㄢˊ',VOC0086:'ㄒㄧㄝˇ ㄧㄝˋ',VOC0508:'ㄒㄧㄤˋ ㄎㄨㄤ',VOC0342:'ㄏㄨˊ ㄅㄛˊ',VOC0419:'ㄋㄧㄡˊ ㄗㄞˇ ㄎㄨˋ',VOC0115:'ㄙㄤ ㄕㄣˋ',VOC0971:'ㄒㄧㄡ ㄒㄧˊ'};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await ctx.addInitScript({content:AS});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE);await p.waitForFunction(()=>typeof S!=='undefined'&&S.cards&&S.cards.length>=1000&&LIB.base,null,{timeout:60000});await p.waitForTimeout(500);
 const m=await p.evaluate(()=>LIB.base.find(w=>w.id==='VOC0498').zhuyin);T('Z0 抹布依老師決定維持 ㄇㄛˇ ㄅㄨˋ',m==='ㄇㄛˇ ㄅㄨˋ',m);
 const d=await p.evaluate(F=>{const bad=[];for(const [id,z] of Object.entries(F)){const b=LIB.base.find(w=>w.id===id),c=S.cards.find(x=>x.id===id);if(!b||b.zhuyin!==z||(c&&c.zy!==z))bad.push({id,base:b&&b.zhuyin,card:c&&c.zy,want:z})}return{bad,n:Object.keys(F).length}},FIX);
 T('Z1 二十一個詞的注音已修正（含 B 類桑葚、休息）：詞彙庫與本機教材都是新注音（餅乾 ㄍㄢ、番茄 ㄑㄧㄝˊ、星期 ㄑㄧˊ…）',!d.bad.length&&d.n===21,d);
 /* 模擬「舊版已存在裝置上的教材」：先改回舊注音，再執行開網站時的同步 */
 const s=await p.evaluate(()=>{const c=S.cards.find(x=>x.id==='VOC0145');c.zy='ㄅㄧㄥˇ ㄑㄧㄢˊ';const c2=S.cards.find(x=>x.id==='VOC0867');if(c2)c2.zy='ㄒㄧㄥ ㄑㄧ ㄧ';LIB.sync();return{a:S.cards.find(x=>x.id==='VOC0145').zy,b:c2?S.cards.find(x=>x.id==='VOC0867').zy:'(未啟用)'}});
 T('Z2 已存在裝置上的舊注音，開網站同步後自動換成新注音',s.a==='ㄅㄧㄥˇ ㄍㄢ'&&(s.b==='ㄒㄧㄥ ㄑㄧˊ ㄧ'||s.b==='(未啟用)'),s);
 const o=await p.evaluate(()=>{LIB.setZy('VOC0498','ㄇㄚ ㄅㄨˋ');LIB.sync();const r=S.cards.find(x=>x.id==='VOC0498');const v=r?r.zy:LIB.eff('VOC0498').zy;LIB.setZy('VOC0498','ㄇㄛˇ ㄅㄨˋ');LIB.sync();return{kept:v,after:LIB.eff('VOC0498').zy}});
 T('Z3 老師在後台手動改過的注音會保留（不被詞彙庫覆蓋）',o.kept==='ㄇㄚ ㄅㄨˋ'&&o.after==='ㄇㄛˇ ㄅㄨˋ',o);
 const g=await p.evaluate(()=>{const mk=(t,z)=>({text:t,zy:z});const q=(t,z,i)=>{const it=ZG.charPlan(i,mk(t,z));return{zy:it.zy,how:it.how,tts:it.tts}};return{qi:q('星期一','ㄒㄧㄥ ㄑㄧˊ ㄧ',1),gan:q('餅乾','ㄅㄧㄥˇ ㄍㄢ',1),zi:q('柿子','ㄕˋ ㄗ˙',1)}});
 T('Z4 逐音提示依新注音決定讀法：期（ㄑㄧˊ）不直接念單字、乾（ㄍㄢ）、柿子的輕聲念整個詞',g.qi.zy==='ㄑㄧˊ'&&g.qi.how!=='direct'&&g.gan.zy==='ㄍㄢ'&&g.zi.how==='context'&&g.zi.tts==='柿子',g);
 const n=await p.evaluate(()=>{const pre=LIB.base.filter(w=>/˙[ㄅ-ㄩ]/.test(w.zhuyin)).map(w=>w.word),suf=LIB.base.filter(w=>/[ㄅ-ㄩ]˙/.test(w.zhuyin)).length,card=S.cards.filter(c=>/˙[ㄅ-ㄩ]/.test(c.zy||'')).map(c=>c.text);return{pre,suf,card,dad:LIB.base.find(w=>w.word==='爸爸').zhuyin}});
 T('Z6 所有輕聲詞統一寫成「注音在前、˙ 在後」（爸爸 ㄅㄚˋ ㄅㄚ˙），沒有 ˙ 在前的',!n.pre.length&&!n.card.length&&n.suf>=60&&n.dad==='ㄅㄚˋ ㄅㄚ˙',n);
 const o2=await p.evaluate(()=>({tok:JSON.stringify(ZG.norm(zyToks('ㄒㄧㄝˊ ˙ㄗ'))),tok2:JSON.stringify(zyToks('ㄒㄧㄝˊ ㄗ˙')),fix:zyFix('ㄇㄚ ˙ㄇㄚ'),auto:py2zy('zi5'),iss:LIB.zyIssues(LIB.base.find(w=>w.word==='橘子').id).map(x=>x.m)}));
 T('Z7 舊資料（老師自訂、˙ 在前）也能用：打字順序是 ㄗ 再 ˙、顯示改成 ㄗ˙；自動注音也產生 ㄗ˙；詞彙庫檢查不誤報',o2.tok===o2.tok2&&o2.tok==='[["ㄒ","ㄧ","ㄝ","ˊ"],["ㄗ","˙"]]'&&o2.fix==='ㄇㄚ ㄇㄚ˙'&&o2.auto==='ㄗ˙'&&!o2.iss.length,o2);
 const MJ=require('./lib/moe-zhuyin.json'),MOE=MJ.words;const z8=await p.evaluate(M=>Object.entries(M).map(([w,z])=>[w,(LIB.base.find(x=>x.word===w)||{}).zhuyin,z]).filter(x=>x[1]!==x[2]),MOE);
 T('Z8 改過的詞和教育部辭典抓取資料一致（答案來自辭典，不是教材）',!z8.length,z8);
 const z9=await p.evaluate(M=>Object.entries(M).map(([w,z])=>{const v=LIB.base.find(x=>x.word===w)||{},c=S.cards.find(x=>x.id===v.id);return[w,v.zhuyin,c&&c.zy,z]}).filter(x=>x[1]!==x[3]||(x[2]&&x[2]!==x[3])),{...MOE,...MJ.teacher});
 T('Z9 老師逐詞決定的讀音正確，詞彙庫與裝置教材一致',!z9.length,z9);
 T('Z5 沒有頁面錯誤',!errs.length,errs);
 await b.close();console.log(`\n${P} 通過 / ${F} 失敗`);process.exit(F?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
