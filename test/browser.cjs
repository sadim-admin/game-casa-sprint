const assert=require('node:assert/strict');
const {chromium}=require('playwright');
// Run against dist/ served locally. Playwright and its Chromium browser must be installed.
const site=process.argv[2]||'http://127.0.0.1:18743';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--disable-dev-shm-usage']});
 try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  // Deterministic clock for reproducible contact and gate tests, using real input and canvas.
  window.requestAnimationFrame=()=>1;
  window.draws={};
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage=function(image,...rest){
   if(image.src&&this.canvas.id==='world'){
    const name=image.src.split('/').pop();
    if(name==='answer-arch.webp') (window.draws.arch||=[]).push(rest);
    if(['slide.webp','crouch.webp','runner0.webp'].includes(name)){
     const m=this.getTransform();
     const d=this.canvas.width/this.canvas.clientWidth;
     window.draws[name]={x:(m.e+m.a*rest[0])/d,y:(m.f+m.d*rest[1])/d,w:m.a*rest[2]/d,h:m.d*rest[3]/d};
    }
   }
   return draw.call(this,image,...rest);
  };
 });
 const ev=(fn,arg)=>page.evaluate(fn,arg);
 const click=id=>page.locator('#'+id).click();
 const paint=()=>ev(()=>{window.draws.arch=[];Scene.paint(g)});
 const go=async()=>{
  await page.goto(site+'/?stage=anfa');
  await page.waitForFunction(()=>typeof ready!=='undefined'&&ready,null,{polling:100,timeout:20000});
 };
 await go();
 assert.equal(await ev(()=>p.stageId),'city');
 await click('chooseMission');
 assert.equal(await page.locator('[data-stage="jardin-partage"]').isDisabled(),true);
 assert.equal(await page.locator('#missions button:enabled').count(),1);
 await click('closeMission');
 await click('settingsBtn');
 if(await page.locator('#voice').isChecked())await page.locator('#voice').uncheck();
 await page.locator('#sparkle').uncheck();
 await click('closeSettings');
 await click('start');
 const nextGate=()=>ev(()=>{while(seq[g.step].kind!=='gate')tick(.05);});
 await nextGate();
 await paint();
 const plaque=async(index,x)=>{
  const a=await ev(i=>{const [x,y,w,h]=window.draws.arch.slice(-3)[i];const r=$('world').getBoundingClientRect();return {x:r.x+x+w/2,y:r.y+y+h*.153,w,h}},index);
  await page.touchscreen.tap(x??(a.x+(index===0?1:-1)*a.w*.26),a.y);
  assert.equal(await ev(()=>g.targetLane),index-1);
 };
 await plaque(2,254);
 console.log('PASS fresh Anfa URL/picker and right answer plaque x=254 at 390×844');
 for(const [w,h] of [[360,800],[390,844],[1280,900]]){
  await page.setViewportSize({width:w,height:h});
  for(const z of [.63,.93]){
   await ev(z=>{g.event.z=z},z);await paint();
   for(const i of [0,2])await plaque(i);
   const coords=await ev(()=>{const [x,y,w,h]=draws.arch.at(-3);const r=$('world').getBoundingClientRect();return [r.x+x+w*.6,r.y+y+h*.65]});
   await page.touchscreen.tap(...coords);assert.equal(await ev(()=>g.targetLane),-1);
   const track=await ev(()=>{const r=$('world').getBoundingClientRect();return [r.x+r.width*.9,r.y+r.height*.93]});
   await page.touchscreen.tap(...track);assert.equal(await ev(()=>g.targetLane),1);
  }
 }
 console.log('PASS both outer plaques, opening and track at two depths, three viewports');
 await page.setViewportSize({width:390,height:844});
 const complete=async(n)=>{
  for(let i=0;i<5;i++){
   await nextGate();await paint();
   const target=await ev(ok=>{const q=g.event.q;return ok?q.options.indexOf(q.answer):q.options.findIndex(x=>x!==q.answer)},i<n);
   await plaque(target);
   await ev(()=>tick(seq[g.step].len-g.elapsedStep));
  }
  await ev(()=>tick(seq[g.step].len-g.elapsedStep));
  assert.equal(await page.locator('#correct').textContent(),n+' / 5');
 };
 await complete(0);
 assert.equal(await page.locator('#nextStage').isVisible(),false);
 assert.match(await page.locator('#results h2').textContent(),/Réessaie/);
 await click('replay');await complete(3);
 assert.equal(await page.locator('#nextStage').isVisible(),true);
 await click('nextStage');assert.equal(await ev(()=>p.stageId),'stadium');
 await page.reload();await page.waitForFunction(()=>ready,null,{polling:100});
 await click('chooseMission');assert.equal(await page.locator('#missions button:enabled').count(),2);await click('closeMission');
 await click('settingsBtn');await click('addPlayer');await page.locator('#newName').fill('Nora');await click('confirmAdd');await click('closeSettings');
 await click('chooseMission');assert.equal(await page.locator('#missions button:enabled').count(),1);await click('closeMission');
 console.log('PASS actual 0/5, retry, exact 3/5 pass, Continue, reload and second child');
 assert.equal(await ev(()=>loadProfile({stageId:'anfa',bests:{1:30,'facteur-2':17}}).bests['facteur-2']),17);
 assert.deepEqual(await ev(()=>loadProfile({stageId:'stadium',bests:{1:30}}).unlocked),['city','stadium']);
 assert.deepEqual(await ev(()=>loadProfile({stageId:'anfa',bests:{1:0}}).unlocked),['city']);
 await click('start');
 const campaign=await ev(()=>{
  p=fresh();p.voice=false;p.sparkle=false;profiles=[p];activeId=p.id;
  const reports=[];
  for(const [rank,id] of STAGES.entries()){
   selectStage(id);
   for(const correct of [0,goal(id)]){
    start();
    let elapsed=0;
    while(g.mode==='running'){
     if(++elapsed>3000)throw Error('campaign timed out '+id+' step '+g.step+' / '+g.elapsedStep);
     const s=seq[g.step];
     if(s.kind==='gate'){
      const good=g.correct<correct;
      lane(s.q.options.findIndex(x=>good?x===s.q.answer:x!==s.q.answer)-1);
     }
     tick(.25);
    }
    const next=STAGES[rank+1];
    if(g.correct!==correct||(!correct&&next&&p.unlocked.includes(next)))throw Error(id+' progression');
    if($('nextStage').hidden!==(!correct||!next))throw Error(id+' Continue');
    if(!correct&&$('results').querySelector('h2').textContent!==copy.retry)throw Error(id+' failure text');
   }
   reports.push(id);
  }
  selectStage('city');start();g.correct=0;finish();
  if(p.unlocked.length!==12||!$('nextStage').hidden)throw Error('replay revoked access');
  return reports.length;
 });
 console.log('PASS 0/5 and exact mission goal at all',campaign,'stations, all 11 unlocks and retained replay access');
 for(const lang of ['fr','ar']){
  await ev(lang=>{p.lang=lang;p.voice=false;selectStage('city');refresh();start();pause()},lang);
  assert.match(await page.locator('#break .keyboardHelp').textContent(),lang==='fr'?/Espace/:/المسافة/);
  await click('resume');
 }
 const hud=await ev(()=>{
  let count=0;
  for(const id of ['city','jardin-partage'])for(const speed of [0,1,2])for(const slow of [0,1,2]){
   p.speed=speed;p.slow=slow;selectStage(id);start();tick(seq[0].len+.01);
   const nominal=seq[g.step].pace;
   while(seq[g.step].kind!=='gate')tick(.05);
   tick(.02);
   if(Math.abs(g.runPace-nominal*[1,.66,.42][slow])>1e-10||!$('paceValue').textContent.includes('×'))throw Error('HUD '+id);
   count++;
  }
  return count;
 });
 console.log('PASS',hud,'live HUD combinations and French/Arabic pause controls');
 const checks=await ev(()=>{
  selectStage('city');p.speed=1;p.slow=1;p.voice=false;p.sparkle=false;
  const results=[];
  for(const type of ['jump','slide']){
   for(const phase of [.001,.03,.045,.05,.06,.10,.55,.77,.84,.86,.873,.90,.925]){
    const outcomes=[];
    for(const increments of [Array(9).fill(1/60),[.15],[.1,.05]]){
     start();tick(seq[0].len);
     const s=seq[g.step];s.type=type;g.event.type=type;s.fullWidth=true;
     g.elapsedStep=s.len*.8-.05;g[type]=phase;
     increments.forEach(tick);
     outcomes.push(g.stumble>0);
    }
    const contact=phase+.05/(type==='jump'?.95:1.12);
    const clear=type==='jump'?Math.sin(contact*Math.PI)>.31:inLowSlide(contact);
    if(outcomes.some(x=>x===clear))throw new Error(JSON.stringify({type,phase,clear,outcomes}));
    results.push([type,phase,...outcomes]);
   }
  }
  for(const speed of [0,1,2]){
   p.speed=speed;start();tick(seq[0].len);
   if($('tip').textContent!==copy.barrierAhead)throw new Error('preview');
   while($('tip').textContent!==copy.jumpNow)tick(1/60);
   tick(.18);window.dispatchEvent(new KeyboardEvent('keydown',{key:' '}));tick(.5);
   if(g.stumble||!g.event.resolved)throw new Error('cue timing '+speed);
  }
  return results.length;
 });
 console.log('PASS',checks,'jump/slide contact trajectories at 60 fps, 100/150 ms, and cue-only jumps at all speeds');
 const count=await ev(()=>{
  let runs=0;
  for(const id of STAGES)for(const lang of ['fr','ar'])for(const level of [1,2,3,4,5]){
   p.stageId=id;p.lang=lang;p.level=level;p.voice=true;refresh();
   if(!$('quick').textContent.includes(copy.levels[level-1])||!$('missionGoal').textContent.includes(goalText(id)))throw Error('ticket');
   for(const speed of [0,1,2])for(const slow of [0,1,2]){
    p.speed=speed;p.slow=slow;const steps=makeSequence();
    for(const [i,s] of steps.entries())if(s.kind==='gate'){
     if(s.pace!==steps[i-1].pace*[1,.66,.42][slow])throw Error('pace');
     if(s.len*.88<audioSeconds(s.q.voiceId)+1.4)throw Error('voice too short');
    }
    runs++;
   }
  }
  return runs;
 });
 console.log('PASS',count,'stage/language/level/speed/slowdown settings with gate pace and voice time');
 for(const [w,h] of [[360,800],[390,844]]){
  await page.setViewportSize({width:w,height:h});
  for(const side of [-1,1]){
   const poses=await ev(side=>{
    p.stageId='jardin-partage';p.unlocked=[...STAGES];p.voice=false;p.sparkle=false;refresh();start();
    lane(side);tick(1.5);g.strideClock=0;Scene.paint(g);
    action('slide');tick(.03);Scene.paint(g);tick(.2);Scene.paint(g);
    return ['runner0.webp','crouch.webp','slide.webp'].map(name=>draws[name]);
   },side);
   for(const pose of poses){
    assert.ok(pose.x>=0&&pose.x+pose.w<=w,JSON.stringify(pose));
    assert.ok(Math.abs(pose.y+pose.h-h*.85)<2);
    assert.ok(Math.abs(poses[0].h-pose.h)<1);
   }
  }
 }
 console.log('PASS grounded, equal-scale running/crouch/slide in both outer lanes at 360×800 and 390×844');
 const cdp=await ctx.newCDPSession(page);
 const touch=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
 for(const [dx,dy,key,expected] of [[-68,0,'targetLane',-1],[68,0,'targetLane',1],[0,-68,'jump',.001],[0,68,'slide',.001]]){
  await ev(()=>{g.targetLane=0;g.jump=g.slide=0});
  await touch('touchStart',[[185,600,1]]);await touch('touchMove',[[185+dx,600+dy,1]]);
  assert.equal(await ev(key=>g[key],key),expected);
  // A second finger can land, cancel or lift without consuming the primary gesture.
  await touch('touchStart',[[185+dx,600+dy,1],[85,600,2]]);
  await ev(()=>{for(const t of ['pointercancel','pointerup'])stage.dispatchEvent(new PointerEvent(t,{pointerId:gesture.id+1,bubbles:true}));});
  assert.equal(await ev(()=>gesture?.used),true);
  await touch('touchMove',[[185-dx,600-dy,1],[85,600,2]]);
  await touch('touchEnd',[]);assert.equal(await ev(key=>g[key],key),expected);
 }
 await touch('touchStart',[[60,600,1]]);await touch('touchCancel',[]);
 assert.equal(await ev(()=>gesture),null);
 console.log('PASS held, reversed, released, cancelled and multi-pointer touch gestures in Chromium');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
