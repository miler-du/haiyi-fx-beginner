// 用法：先在 repo 根目錄開 python3 -m http.server 8768，再執行 node tests/academy-flow.js [網址]；截圖存在 tests/out/
// 學院 → 開始練習 → 新手練習教學 → 完成 → 回到筆記，四語、三尺寸
const {chromium}=require('playwright');const BASE=process.argv[2]||'http://127.0.0.1:8768/';const OUT=__dirname+'/out/';require('fs').mkdirSync(OUT,{recursive:true});
const sizes=[['phone',{width:390,height:844},2],['landscape',{width:844,height:390},2],['desktop',{width:1440,height:900},1]];
async function drive(p,n){const steps=await p.evaluate(()=>R.sc.steps.map(s=>s.waitFor));
  for(const w of steps){const [a,arg]=w.split(':');await p.waitForTimeout(400);
    const stepNow=await p.evaluate(()=>R.step);
    const tapCandle=async last=>{const pt=await p.evaluate(l=>{const g=geom(),r=cv.getBoundingClientRect();const i=l?g.vis.length-1:Math.floor(g.vis.length/2);return{x:r.left+i*g.cw+g.cw/2,y:r.top+g.Y(g.vis[i].c)}},last);await p.mouse.click(pt.x,pt.y)};
    if(a==='next')await p.click('#gNext');
    else if(a==='inspect'){await p.locator('#cv').scrollIntoViewIfNeeded();await tapCandle(false)}
    else if(a==='inspectNew'){await p.click('#btnNext');await p.locator('#cv').scrollIntoViewIfNeeded();await tapCandle(true)}
    else if(a==='quiz'){const ans=await p.evaluate(()=>R.sc.steps[R.step].quiz.answer);const wrong=ans===0?1:0;await p.click(`#gQuiz [data-q="${wrong}"]`);await p.waitForTimeout(150);await p.click(`#gQuiz [data-q="${ans}"]`);await p.waitForTimeout(1800)}
    else if(a==='cross'||a==='touch'){await p.click('#btnPlay');await p.waitForFunction(s=>R.step>s,stepNow,{timeout:60000})}
    else if(a==='backtest'){await p.click('#gAct');await p.waitForFunction(s=>R.step>s,stepNow,{timeout:60000})}
    else if(a==='lots'){if(await p.isVisible('#riskApply'))await p.click('#riskApply');else await p.click(`[data-lot="${arg}"]`)}
    else if(a==='risk')await p.fill('#riskIn',arg);
    else if(a==='side')await p.click(arg==='buy'?'#sideBuy':'#sideSell');
    else if(a==='slPrice')await p.fill('#slIn',arg);
    else if(a==='open')await p.click('#submit');
    else if(a==='advance'){for(let i=0;i<+arg;i++)await p.click('#btnNext')}
    else if(a==='close')await p.click('[data-close]');
    else if(a==='closed'){for(let i=0;i<40;i++){if(await p.evaluate(()=>!R.pos.length))break;await p.click('#btnNext');await p.waitForTimeout(40)}}
  }await p.waitForTimeout(1200)}
(async()=>{const b=await chromium.launch();const rep=[];
 for(const [n,vp,d] of sizes){const c=await b.newContext({viewport:vp,deviceScaleFactor:d,locale:'zh-TW',isMobile:n!=='desktop',hasTouch:n!=='desktop'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(BASE+'learn.html');await p.waitForTimeout(800);
  const notes=await (await p.request.get(BASE+'notes.json')).json();const list=Array.isArray(notes)?notes:notes.notes;
  const langs=n==='phone'?['zh-TW','en','ja','ko']:['zh-TW'];
  for(const lg of langs)for(const note of list.filter(x=>x.lesson)){
    await p.evaluate(l=>localStorage.setItem('haiyi_learn_lang',l),lg);
    await p.goto(BASE+'learn.html#/note/'+note.id);await p.reload();await p.waitForTimeout(700);
    const btn=await p.$('.practice a.btnP');if(!btn){rep.push([n,lg,note.id,'NO-BUTTON']);continue}
    if(lg==='zh-TW'&&n==='phone')await p.screenshot({path:OUT+`${n}-${note.id}-note.png`,fullPage:true});
    await btn.click();await p.waitForTimeout(900);
    const st=await p.evaluate(()=>({sc:R&&R.sc&&R.sc.id,step:R.step,lang:document.getElementById('lang').value,card:document.querySelector('#gCard p')?.textContent.slice(0,40)}));
    if(lg==='zh-TW'&&n!=='landscape')await p.screenshot({path:OUT+`${n}-${note.id}-start.png`});
    await drive(p,n);
    const end=await p.evaluate(()=>({open:document.getElementById('endDlg').open,pnl:+(R.bal-R.start).toFixed(2),back:document.getElementById('endNote').getAttribute('href')}));
    if(lg==='zh-TW')await p.screenshot({path:OUT+`${n}-${note.id}-end.png`});
    await p.click('#endNote');await p.waitForTimeout(700);
    rep.push([n,lg,note.id,'lesson='+st.sc,'lang='+st.lang,'end='+end.open,'pnl='+end.pnl,'backTo='+new URL(p.url()).hash,st.card]);
  }
  rep.push([n,'errors',JSON.stringify(errs)]);await c.close()}
 for(const r of rep)console.log(r.join(' | '));await b.close()})();
