// 用法：在 repo 根目錄 python3 -m http.server 8768，再 node tests/ig-course-entry.test.js
// IG 課程入口改版測試
const {chromium}=require('playwright');const B=process.argv[2]||'http://127.0.0.1:8768/';
const OUT=(process.env.OUT||__dirname+'/out/ig/');require('fs').mkdirSync(OUT,{recursive:true});
const res=[];const ok=(n,c,x='')=>{res.push((c?'PASS ':'FAIL ')+n+' '+x)};
const SIZES={portrait:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2},landscape:{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2},desktop:{viewport:{width:1440,height:900},deviceScaleFactor:1}};
async function ctx(b,size,lang,seen){const c=await b.newContext(SIZES[size]);await c.route(/googletagmanager/,r=>r.fulfill({status:200,body:''}));
  await c.addInitScript(([l,s])=>{if(!sessionStorage.getItem('_i')){sessionStorage.setItem('_i','1');localStorage.setItem('haiyi_learn_lang',l);if(s)localStorage.setItem('haiyi_intro_seen','1')}},[lang,seen]);return c}
async function drive(p){const steps=await p.evaluate(()=>R.sc.steps.map(s=>s.waitFor));
  for(const w of steps){const [a,arg]=w.split(':');await p.waitForTimeout(350);const s0=await p.evaluate(()=>R.step);
    if(a==='next')await p.click('#gNext');
    else if(a==='quiz'){const ans=await p.evaluate(()=>R.sc.steps[R.step].quiz.answer);await p.click(`#gQuiz [data-q="${ans?0:1}"]`);await p.waitForTimeout(200);await p.click(`#gQuiz [data-q="${ans}"]`);await p.waitForTimeout(1900)}
    else if(a==='lots'){if(await p.isVisible('#riskApply'))await p.click('#riskApply');else await p.click(`[data-lot="${arg}"]`)}
    else if(a==='risk')await p.fill('#riskIn',arg);
    else if(a==='side')await p.click(arg==='buy'?'#sideBuy':'#sideSell');
    else if(a==='slPrice')await p.fill('#slIn',arg);
    else if(a==='open')await p.click('#submit');
    else if(a==='advance'){for(let i=0;i<+arg;i++){await p.click('#btnNext');await p.waitForTimeout(30)}}
    else if(a==='close')await p.click('[data-close]');
    else if(a==='closed'){for(let i=0;i<40;i++){if(await p.evaluate(()=>!R.pos.length))break;await p.click('#btnNext');await p.waitForTimeout(40)}}
    else if(a==='cross'||a==='touch'){await p.click('#btnPlay');await p.waitForFunction(s=>R.step>s,s0,{timeout:60000})}
    else if(a==='backtest'){await p.click('#gAct');await p.waitForFunction(s=>R.step>s,s0,{timeout:60000})}
    else if(a==='inspect'||a==='inspectNew'){if(a==='inspectNew')await p.click('#btnNext');await p.locator('#cv').scrollIntoViewIfNeeded();const pt=await p.evaluate(l=>{const g=geom(),r=cv.getBoundingClientRect();const i=l?g.vis.length-1:Math.floor(g.vis.length/2);return{x:r.left+i*g.cw+g.cw/2,y:r.top+g.Y(g.vis[i].c)}},a==='inspectNew');await p.mouse.click(pt.x,pt.y)}
    await p.waitForFunction(s=>R.step>s||R.ended,s0,{timeout:8000}).catch(()=>{throw new Error('卡在步驟 '+w)});
  }}
(async()=>{const b=await chromium.launch();
 // 1. 第一次進站：自動出現入口卡（風險課 1），可略過到學院
 for(const size of ['portrait','landscape','desktop']){const c=await ctx(b,size,'zh-TW',false);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
   await p.goto(B+'index.html');await p.waitForTimeout(900);
   const st=await p.evaluate(()=>({open:$('#introDlg').open,title:$('#inCode').textContent+'・'+$('#inTitle').textContent,start:$('#inStart').getAttribute('href'),skip:$('#inSkip').getAttribute('href')}));
   ok(size+' 第一次進站出現入口卡',st.open&&st.title.startsWith('風險課 1'),st.title);ok(size+' 入口卡開始→風險課 1',st.start==='#lab=risk-stop');ok(size+' 略過→學院',st.skip==='./learn.html');
   await p.screenshot({path:OUT+`first-${size}.png`});
   await p.click('#inList');await p.waitForTimeout(400);ok(size+' 看全部課程關掉入口卡',!(await p.evaluate(()=>$('#introDlg').open)));
   await p.reload();await p.waitForTimeout(700);ok(size+' 第二次進站不再跳卡',!(await p.evaluate(()=>$('#introDlg').open)));
   await p.screenshot({path:OUT+`home-${size}.png`,fullPage:size!=='landscape'});
   const cards=await p.evaluate(()=>[...document.querySelectorAll('#courseList .course')].map(c=>c.dataset.c+':'+c.querySelectorAll('.stepCard').length).join(','));
   ok(size+' 課程目錄 風險4 K線3 工具1',cards==='risk:4,kline:3,tool:1',cards);
   const ow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);ok(size+' 沒有橫向捲動',!ow);
   ok(size+' JS 錯誤',!errs.length,errs.join('|'));await c.close()}
 // 2. IG 短網址 ?c= 與 #c=
 for(const [u,exp] of [['index.html?c=risk1','risk-stop'],['index.html?c=risk2','spread-margin'],['index.html#c=kline1','candle'],['index.html?c=tool1','backtest'],['index.html?c=RISK3','stop-loss']]){
   const c=await ctx(b,'portrait','zh-TW',true);const p=await c.newPage();await p.goto(B+u);await p.waitForTimeout(800);
   const st=await p.evaluate(()=>({open:$('#introDlg').open,from:$('#inFrom').textContent,start:$('#inStart').getAttribute('href'),url:location.pathname+location.search+location.hash}));
   ok('短網址 '+u,st.open&&st.start==='#lab='+exp&&st.from==='你要練的這一課'&&!/c=/.test(st.url),JSON.stringify(st));
   if(u.endsWith('risk1'))await p.screenshot({path:OUT+'ig-risk1-portrait.png'});await c.close()}
 {const c=await ctx(b,'portrait','zh-TW',true);const p=await c.newPage();await p.goto(B+'index.html?c=zzz9');await p.waitForTimeout(700);ok('錯的代號顯示製作中',await p.evaluate(()=>$('#missDlg').open));await c.close()}
 // 3. 風險課 1 整題（四種語言，手機直向）＋三種畫面
 for(const [size,lang] of [['portrait','zh-TW'],['portrait','en'],['portrait','ja'],['portrait','ko'],['landscape','zh-TW'],['desktop','zh-TW']]){
   const c=await ctx(b,size,lang,true);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
   await p.goto(B+'index.html?c=risk1');await p.waitForTimeout(700);await p.click('#inStart');await p.waitForTimeout(900);
   if(lang==='zh-TW')await p.screenshot({path:OUT+`risk1-start-${size}.png`});
   const ow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);ok(`${size} ${lang} 練習頁沒有橫向捲動`,!ow);
   try{await drive(p);await p.waitForTimeout(1300);
     const end=await p.evaluate(()=>({open:$('#endDlg').open,pnl:+(R.bal-R.start).toFixed(2),hitSL:R.hitSL,lots:R.hist[0]&&R.hist[0].lots,next:$('#endNext').getAttribute('href'),title:$('#simTitle').textContent}));
     ok(`${size} ${lang} 風險課 1 完成`,end.open&&!end.hitSL&&end.lots===0.3&&end.next==='#lab=spread-margin',JSON.stringify(end));
     if(lang==='zh-TW'||size==='portrait')await p.screenshot({path:OUT+`risk1-end-${size}-${lang}.png`});
   }catch(e){ok(`${size} ${lang} 風險課 1 完成`,false,e.message.split('\n')[0]);await p.screenshot({path:OUT+`risk1-FAIL-${size}-${lang}.png`})}
   ok(`${size} ${lang} JS 錯誤`,!errs.length,errs.join('|'));await c.close()}
 // 4. 英文手機首頁與練習頁不再變寬（360/390）
 for(const w of [360,390])for(const lang of ['en','ja','ko','zh-TW'])for(const u of ['index.html','index.html#lab=spread-margin','learn.html']){
   const c=await b.newContext({viewport:{width:w,height:800},isMobile:true,hasTouch:true});await c.route(/googletagmanager/,r=>r.fulfill({status:200,body:''}));
   await c.addInitScript(l=>{localStorage.setItem('haiyi_learn_lang',l);localStorage.setItem('haiyi_intro_seen','1')},lang);const p=await c.newPage();await p.goto(B+u);await p.waitForTimeout(600);
   const r=await p.evaluate(()=>({iw:innerWidth,sw:document.documentElement.scrollWidth}));ok(`${w} ${lang} ${u} 寬度正常`,r.iw===w&&r.sw<=w,JSON.stringify(r));await c.close()}
 // 5. 學院：代號、44px、16px、筆記翻譯、開始練習→風險課 1
 for(const lang of ['zh-TW','en','ja','ko']){const c=await ctx(b,'portrait',lang,true);const p=await c.newPage();await p.goto(B+'learn.html');await p.waitForTimeout(900);
   const r=await p.evaluate(()=>{const vis=e=>{const x=e.getBoundingClientRect();return x.width>0&&x.height>0};
     const small=[...document.querySelectorAll('a,button,summary,input[type=checkbox]')].filter(vis).filter(e=>e.getBoundingClientRect().height<43.5&&!e.closest('.card')).map(e=>(e.textContent||'').trim().slice(0,14)+':'+Math.round(e.getBoundingClientRect().height));
     return {small,q:getComputedStyle(document.getElementById('q')).fontSize,codes:[...document.querySelectorAll('.igc')].map(x=>x.textContent),titles:[...document.querySelectorAll('.card h2')].map(x=>x.textContent).slice(0,3)}});
   ok(lang+' 學院點擊區 44px',!r.small.length,r.small.join(','));ok(lang+' 學院搜尋框 16px',r.q==='16px',r.q);ok(lang+' 學院課程代號',r.codes.length>=6,r.codes.slice(0,4).join(','));
   if(lang!=='zh-TW')ok(lang+' 學院筆記標題已翻譯',r.titles.every(x=>!/[\u4e00-\u9fff]{3,}/.test(x)||lang==='ja'),r.titles.join(' / '));
   if(lang==='zh-TW')await p.screenshot({path:OUT+'academy-portrait.png'});
   await p.goto(B+'learn.html#/note/stop-loss-1r');await p.waitForTimeout(700);const href=await p.getAttribute('.practice a.btnP','href');
   ok(lang+' 停損筆記→風險課 1',/#lab=risk-stop/.test(href),href);if(lang==='zh-TW')await p.screenshot({path:OUT+'note-stoploss-portrait.png',fullPage:true});await c.close()}
 // 6. 舊網址相容
 for(const [u,exp] of [['index.html#adv','courses'],['lab.html','courses'],['campaign.html','index'],['index.html#lab=bb','lab=bollinger']]){const c=await ctx(b,'desktop','zh-TW',true);const p=await c.newPage();await p.goto(B+u);await p.waitForTimeout(1200);
   const url=p.url();const vis=await p.evaluate(()=>{const e=document.getElementById('courses');if(!e)return null;const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0});
   ok('舊網址 '+u,exp==='courses'?vis===true:url.includes(exp),url);await c.close()}
 console.log(res.join('\n'));console.log('FAIL 數：'+res.filter(x=>x.startsWith('FAIL')).length);await b.close()})();
