"use strict";
const $=id=>document.getElementById(id);
const icons={sliders:'<path d="M4 7h6m4 0h6M4 17h10m4 0h2"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>'};
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">'+icons[el.dataset.icon]+'</svg>');
const STAGES = ["city","stadium","corniche","port","market","park","station","habous","hay","sindibad","atelier-velos","jardin-partage"];
const STAGE_ALIASES = {stade:"stadium",marche:"market",parc:"park",gare:"station","hay-mohammadi":"hay","sidi-moumen":"atelier-velos",anfa:"jardin-partage",theatre:"sindibad"};
const STAGE_ART = {city:"background",stadium:"pitch"};
const SPEED_NAMES = ["paceEasy","paceSport","paceSprint"];
const MOVE_SYMBOLS = {jump:"↑",slide:"↓",dodge:"↔"};
const MOVE_NAMES = {
 fr:{jump:"Sauter",slide:"Glisser",dodge:"Changer de voie"},
 ar:{jump:"اقفز",slide:"انزلق",dodge:"غيّر المسار"}
};
const gateTimes = [7.1,8.4,12];
const answerWindowSeconds = 1.5;
const KEY="casa-sprint-profiles-v1";
const fresh=()=>({id:"first",name:"",lang:"fr",level:1,slow:1,speed:1,voice:true,sparkle:true,vibration:true,stageId:"city",bests:{},unlocked:["city"],variants:{}});
function goal(id){return id==="city"||id==="corniche"?3:5}
function bestKey(id,level){return id==="city"?String(level):(id==="hay"?"facteur":id)+"-"+level}
function loadProfile(saved){
 const profile={...fresh(),...saved};
 profile.bests=saved.bests||{};
 profile.variants=saved.variants||{};
 profile.lang=saved.lang==="ar"?"ar":"fr";
 profile.level=Math.max(1,Math.min(5,Math.round(saved.level)||1));
 for(const field of ["speed","slow"])if(![0,1,2].includes(profile[field]))profile[field]=1;
 const unlocked=new Set(["city"]);
 if(Array.isArray(saved.unlocked)){
  for(const id of saved.unlocked)if(STAGES.includes(id))unlocked.add(id);
 }else{
  // A v13 score is a lower bound on correct answers (10 each, with penalties).
  for(const [rank,id] of STAGES.entries()){
   if([1,2,3,4,5].some(level=>profile.bests[bestKey(id,level)]>=10*goal(id))){
    unlocked.add(id);
    if(STAGES[rank+1])unlocked.add(STAGES[rank+1]);
   }
  }
 }
 profile.unlocked=[...unlocked];
 const id=STAGE_ALIASES[saved.stageId]||saved.stageId;
 profile.stageId=unlocked.has(id)?id:"city";
 return profile;
}
let profiles=[fresh()],activeId="first";
try{
 const saved=JSON.parse(localStorage.getItem(KEY));
 if(Array.isArray(saved?.profiles)&&saved.profiles.length){
  profiles=saved.profiles.map(loadProfile);
  activeId=profiles.some(v=>v.id===saved.activeId)?saved.activeId:profiles[0].id;
 }
}catch{}
let p=profiles.find(v=>v.id===activeId),copy=COPY[p.lang];
const urlStage=new URLSearchParams(location.search).get("stage");
const requestedStage=STAGE_ALIASES[urlStage]||urlStage;
if(p.unlocked.includes(requestedStage))p.stageId=requestedStage;
function onPitch(){return p.stageId==="stadium"}
function recordKey(){return bestKey(p.stageId,p.level)}
function save(){try{localStorage.setItem(KEY,JSON.stringify({profiles,activeId}))}catch{}}
const nameOf=profile=>profile.name||COPY[profile.lang].defaultName;
const LEVEL_FOUR={
 city:["Additions et soustractions","الجمع والطرح"],stadium:["Séries et buts manquants","المجموعات والأهداف الناقصة"],
 corniche:["Multiplications","الضرب"],port:["Lots et livraisons","الرصّات والشحنات"],
 market:["Prix et monnaie","الأسعار والباقي"],park:["Divisions en parts égales","القسمة بالتساوي"],
 station:["Problèmes à résoudre","حلّ المسائل"],habous:["Carreaux manquants","البلاطات الناقصة"],
 hay:["Pas de 2 et trajets","العدّ بمقدار 2 وتتبع المسار"],sindibad:["Groupes et partage","المجموعات والتوزيع"],
 "atelier-velos":["Lots de pièces","مجموعات القطع"],"jardin-partage":["Partage des plants","توزيع الشتلات"]
};
function goalText(id){
 if(id==="corniche")return p.lang==="fr"?"Réponds aux 5 questions. Avec 3 bonnes réponses, tes 3 cerfs-volants décollent.":"أجب عن الأسئلة الـ5. تكفي 3 إجابات صحيحة لإطلاق 3 طائرات ورقية.";
 return p.lang==="fr"?goal(id)+" bonnes réponses sur 5.":goal(id)+" إجابات صحيحة من أصل 5.";
}
function stageCopy(id){
 const baseCopy={...COPY[p.lang],levels:[...COPY[p.lang].levels]};
 baseCopy.levels[3]=LEVEL_FOUR[id][p.lang==="ar"?1:0];
 if(id==="city")return {...baseCopy,title:baseCopy.cityTab};
 if(id==="stadium")return {...baseCopy,...STADIUM_COPY[p.lang],title:baseCopy.stadiumTab};
 return {...baseCopy,...NEW_MISSIONS[id][p.lang]};
}
function audioSeconds(id){
 return (typeof QUESTION_VOICE_SECONDS==="undefined"?0:QUESTION_VOICE_SECONDS[p.lang+"-"+id])||0;
}
function gateTime(q){
 const reading=q.cardText ? q.cardText.split(/\s+/).length*.34+2.5 : 0;
 const spokenTime=(q.spoken||q.expression).split(/\s+/).length*.45+1;
 const voice=p.voice?(audioSeconds(q.voiceId||q.id)||spokenTime):0;
 const timeNeededBeforeAnswer=Math.max(reading,voice)+answerWindowSeconds+p.slow;
 return Math.max(gateTimes[p.slow],timeNeededBeforeAnswer/.88);
}
function displayMath(text){
 // Anchor clocks and operands to keep mixed Arabic math in reading order.
 return p.lang==="ar"?text.replace(/\d+(?::\d+)?/g,v=>"\u200e"+v+"\u200e"):text;
}
function inlineMath(text){
 return p.lang==="ar"?"\u2066"+text+"\u2069":text;
}
function introTime(){
 const opening=roadLayout(STAGES.indexOf(p.stageId),0);
 const beforeQuiz=opening.count*opening.segmentTime;
 // Give the longer bilingual control instructions room on quick starts.
 const voiceLength=audioSeconds(voiceId("go"))||((copy.briefing||"").split(/\s+/).length*.45+1);
 return p.voice?Math.max(3,voiceLength+.3-beforeQuiz):3;
}
function routeQuestions(){
 const build=Object.hasOwn(OPERATION_BUILDERS,p.stageId)?operationQuestions:newMissionQuestions;
 return build(p.stageId,p.level,p.lang,p.variants[recordKey()]===1);
}
function overviewTime(){
 const index=STAGES.indexOf(p.stageId);
 return routeQuestions().reduce((duration,question,round)=>{
  const layout=roadLayout(index,round);
  return duration+layout.count*layout.segmentTime+gateTime(question);
 },introTime()+4.5);
}
function buildPicker(){
 const items=STAGES.map((id,i)=>{
  const words=stageCopy(id), button=document.createElement("button");
  button.type="button";button.className="missionChoice";button.dataset.stage=id;
  button.disabled=!p.unlocked.includes(id);
  button.setAttribute("aria-pressed",String(id===p.stageId));
  const image=document.createElement("img");image.alt="";image.src="art/"+(STAGE_ART[id]||id)+".webp";
  const caption=document.createElement("span"),title=document.createElement("strong"),desc=document.createElement("small");
  title.textContent=words.title;desc.textContent=(button.disabled?(p.lang==="fr"?"Station verrouillée · ":"محطة مقفلة · "):"")+goalText(id);caption.append(title,desc);
  const order=document.createElement("b");order.className="ordinal";order.dir="ltr";order.textContent=(i+1)+"/"+STAGES.length;
  button.append(image,caption,order);return button;
 });
 $("missions").replaceChildren(...items);
}
function refresh(){
 copy=stageCopy(p.stageId);document.documentElement.lang=p.lang;document.documentElement.dir=p.lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(el=>el.textContent=copy[el.dataset.t]);
 document.querySelectorAll("[data-label]").forEach(el=>el.setAttribute("aria-label",copy[el.dataset.label]));
 $("level").replaceChildren(...copy.levels.map((v,i)=>new Option((i+1)+" · "+v,i+1)));$("level").value=p.level;
 $("newName").placeholder=copy.newName;$("playerSelect").replaceChildren(...profiles.map(person=>new Option(nameOf(person),person.id)));$("playerSelect").value=p.id;$("voice").checked=p.voice;
 $("sparkle").checked=p.sparkle;$("sparkleSample").disabled=!p.sparkle;
 $("vibration").checked=p.vibration;
 document.querySelectorAll("#lang button,#slow button,#speed button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===String(p[b.parentElement.id]))));
 g.stageId=p.stageId;
 $("missionGoal").textContent=(p.stageId==="corniche"?"":copy.goalText+" ")+goalText(p.stageId);
 $("quick").textContent=copy.level+" "+p.level+" · "+copy.levels[p.level-1];
 $("quickSpeed").textContent=copy.speedLabel+" · "+copy[SPEED_NAMES[p.speed]];$("quickSpeed").setAttribute("aria-label",copy.speedLabel+" · "+copy[SPEED_NAMES[p.speed]]);
 $("record").textContent=p.bests[recordKey()]==null?copy.first:copy.best+" · "+p.bests[recordKey()];
 $("duration").textContent="≈ "+(Math.round(overviewTime()/5)*5)+" "+copy.seconds;
}
let voicePlayer=new Audio(),voiceRun=0;
function silence(){voiceRun++;voicePlayer.onerror=null;voicePlayer.pause();if(window.speechSynthesis){window.speechSynthesis.cancel();if(window.speechSynthesis.paused)window.speechSynthesis.resume()}}
function recordingPath(id){
 return "audio/"+p.lang+"-"+id+".mp3"+(p.lang==="ar"?"?v=mahmoud-1":"");
}
function say(id,text,preview=false){silence();if(!p.voice&&!preview)return;const token=voiceRun;let handled=false;
 const fallback=()=>{if(handled||token!==voiceRun||!window.speechSynthesis)return;handled=true;const msg=new SpeechSynthesisUtterance(text);msg.lang=p.lang==="ar"?"ar":"fr-FR";msg.rate=.92;const v=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith(p.lang));if(v)msg.voice=v;window.speechSynthesis.speak(msg)};
 if(!audioSeconds(id)){fallback();return}
 voicePlayer.src=recordingPath(id);voicePlayer.onerror=fallback;voicePlayer.play().catch(fallback)
}
const base=()=>({mode:"home",stageId:p.stageId,shot:null,rewardAt:null,clock:0,strideClock:0,runPace:1,stumble:0,distance:0,progress:0,lit:0,visualLane:0,targetLane:0,jump:0,slide:0,shake:0,event:null,points:0,correct:0,time:0,step:-1,noticeTime:0});
let g=base(),gesture=null,seq=[],last=performance.now(),ready=false;
const cap=(n,min,max)=>Math.max(min,Math.min(max,n));
function visible(mode){$("home").hidden=mode!=="home";$("playing").hidden=!(mode==="running"||mode==="paused");$("results").hidden=mode!=="results";$("veil").style.opacity=mode==="running"||mode==="paused"?".25":"1"}
function notice(msg,seconds=1.7){$("notice").textContent=msg;$("notice").hidden=false;g.noticeTime=seconds}
function hud(){
 $("points").textContent=String(g.points);
 const lights=$("lights"),route=NEW_MISSIONS[p.stageId];
 lights.classList.toggle("stadiumHud",onPitch());lights.classList.toggle("routeHud",!!route);
 if(onPitch()||route){
  const max=goal(p.stageId);
  const tally=(onPitch()?copy.goals:copy.reward)+" "+inlineMath(Math.min(g.correct,max)+" / "+max);
  lights.textContent=tally;lights.setAttribute("aria-label",tally);return;
 }
 lights.innerHTML=[0,1,2].map(i=>'<i class="'+(i<g.lit?"on":"")+'"></i>').join("");
 lights.setAttribute("aria-label",copy.lightGoal+" "+inlineMath(g.lit+"/3"));
}
function roadLayout(rank,round){
 return courseLayout(rank,round,p.speed);
}
function makeSequence(){
 const rank=STAGES.indexOf(p.stageId);
 const result=[{kind:"intro",len:introTime(),pace:roadLayout(rank,0).pace}];
 routeQuestions().forEach((q,round)=>{
  const layout=roadLayout(rank,round);
  layout.types.forEach((type,beat)=>{
   const fullWidth=layout.count>1&&type!=="dodge";
   result.push({kind:"road",len:layout.segmentTime,pace:layout.pace,type,rank,beat,teaching:rank===0&&round===0&&beat===0,moves:layout.types,fullWidth});
  });
  result.push({kind:"gate",len:gateTime(q),pace:layout.pace*[1,.66,.42][p.slow],q});
 });
 result.push({kind:"finish",len:4.5,pace:1});
 let offset=0;for(const step of result){step.offset=offset;offset+=step.len}
 return result;
}
function start(){
 if(!ready||!p.unlocked.includes(p.stageId))return;silence();SparkleSound.stop();if(p.sparkle)SparkleSound.unlock();
 gesture=null;g=base();g.mode="running";seq=makeSequence();
 p.variants[recordKey()]=p.variants[recordKey()]===1?0:1;save();
 g.duration=seq.at(-1).offset+seq.at(-1).len;
 visible("running");$("quiz").hidden=true;$("notice").hidden=true;$("progress").style.width="0";hud();advance();last=performance.now();
}
function voiceId(kind){
 if(kind==="go"&&OPERATION_INTRO_IDS[p.stageId])return OPERATION_INTRO_IDS[p.stageId];
 if(p.stageId==="city")return kind;
 return (p.stageId==="hay"?"facteur":p.stageId)+"-"+kind;
}
function showMoves(step){
 const strip=$("moveSequence");
 strip.hidden=step.kind!=="road"||step.moves.length<2;
 if(strip.hidden)return;
 const names=MOVE_NAMES[p.lang];
 strip.setAttribute("aria-label",step.moves.slice(step.beat).map(type=>names[type]).join(p.lang==="ar"?"، ":", "));
 strip.replaceChildren(...step.moves.map((type,i)=>{
  const mark=document.createElement("span");
  mark.textContent=MOVE_SYMBOLS[type];
  mark.className=i===step.beat?"current":i<step.beat?"past":"";
  mark.setAttribute("aria-hidden","true");
  return mark;
 }));
}
function advance(){
 if(++g.step>=seq.length){finish();return}
 g.elapsedStep=0;g.event=null;const step=seq[g.step];g.runPace=step.pace;
 showMoves(step);
 $("quiz").hidden=step.kind!=="gate";
 if(step.kind==="intro"){
  $("tip").textContent=matchMedia("(any-pointer: fine)").matches?copy.keys:copy.move;notice(copy.ready,2);say(voiceId("go"),copy.briefing||copy.gestures);
 }else if(step.kind==="road"){
  const current=Math.round(g.visualLane);
  step.lane=current;
  if(step.type==="dodge"){
   // The first lane changes on the corniche take a single thumb swipe.
   const safeLane=shuffled([-1,0,1].filter(lane=>lane!==current&&(step.rank>2||Math.abs(lane-current)===1)))[0];
   step.blockedLanes=[-1,0,1].filter(lane=>lane!==safeLane);
  }
  $("tip").textContent=onPitch()&&step.fullWidth?MOVE_NAMES[p.lang][step.type]:copy[step.type];
  if(step.teaching)$("tip").textContent=copy.barrierAhead;
  g.event={type:step.type,lane:step.lane,fullWidth:step.fullWidth,blockedLanes:step.blockedLanes,z:.1,resolved:false};
 }else if(step.kind==="gate"){
  const q=step.q;
  $("questionPrompt").textContent=q.prompt||copy.choose;
  const expression=$("expression");
  expression.dir=q.cardText?(p.lang==="ar"?"rtl":"ltr"):"ltr";
  expression.textContent=q.cardText||displayMath(q.expression);
  expression.classList.toggle("storyText",!!q.cardText);
  expression.classList.toggle("longMath",!q.cardText&&q.expression.length>13);
  LessonCues.show(q,p.lang==="ar");
  const lastPlatform=p.stageId==="station"&&seq[g.step+1]?.kind==="finish";
  $("tip").textContent=lastPlatform?(p.lang==="ar"?"اختر الإجابة التي تقود إلى رصيف القطار":"Choisis la réponse qui mène au quai du train"):copy.lane;
  g.event={type:"gate",options:q.options.map(String),q,stacks:q.stacks,per:q.per,z:.63,resolved:false};
  if(q.passengers!==undefined){g.passengers=q.passengers;g.cabins=q.cabins}
  say(q.voiceId||q.id,q.spoken||q.expression);
 }else{
  g.arriving=true;$("tip").textContent=copy.arrival;
 }
}
function finish(){
 g.mode="results";g.event=null;g.progress=1;
 const passed=g.correct>=goal(p.stageId);
 const next=STAGES[STAGES.indexOf(p.stageId)+1];
 if(passed&&next&&!p.unlocked.includes(next))p.unlocked.push(next);
 const key=recordKey(),best=Math.max(g.points,p.bests[key]||0);p.bests[key]=best;save();
 $("totalScore").textContent=String(g.points);
 $("correct").textContent=g.correct+" / 5";$("best").textContent=String(best);
 $("resultProfile").textContent=nameOf(p)+" · "+copy.level+" "+p.level;
 $("results").querySelector("h2").textContent=passed?copy.arrived:copy.retry;
 $("results").querySelector(".small").textContent=passed?copy.finished:goalText(p.stageId);
 $("nextStage").hidden=!passed||!next;
 if(next)$("nextStage").textContent=copy.next+" · "+stageCopy(next).title;
 $("replay").className=passed&&next?"secondary":"start";visible("results");
 say(passed?voiceId("finish"):"retry",passed?copy.arrived:copy.retry);
}
function vibrate(pattern){
 if(!p.vibration || typeof navigator.vibrate!=="function")return;
 try{navigator.vibrate(pattern)}catch{/* An embedded browser may decline haptics. */}
}
function resolve(s,e){
 if(e.resolved)return;
 e.resolved=true;
 if(s.kind==="gate"){
  const lane=Math.round(g.visualLane),missed=Math.abs(lane-g.visualLane)>.29,ok=!missed&&s.q.options[lane+1]===s.q.answer;
  e.chosenLane=missed?null:lane;
  e.answerLane=s.q.options.indexOf(s.q.answer)-1;
  e.resolvedAt=g.time;
  if(onPitch())g.shot={time:g.time,lane,origin:g.visualLane,goal:ok};
  if(s.q.passengersAfter!==undefined)g.passengers=s.q.passengersAfter;
  if(s.q.cabins>0)g.boarded=true;
  const solution="\u2066"+displayMath(s.q.solution)+"\u2069";
  if(ok){
   g.correct++;g.lit=Math.min(3,g.correct);g.rewardAt=g.time;g.points+=10;
   if(p.sparkle)SparkleSound.play();
   notice((onPitch()?copy.goal+"  ":"")+inlineMath("＋10")+"  ·  "+solution,2.4);
  }else if(missed){notice(copy.miss+"  ·  0")}
  else{
   vibrate([32,48,32]);
   const loss=Math.min(5,g.points);g.points-=loss;
   notice((onPitch()?copy.offTarget:(p.lang==="ar"?"إجابة خاطئة":"Réponse incorrecte"))+"  ·  "+(loss?inlineMath("−"+loss)+"  ·  ":"")+solution,2.7);
  }
  $("quiz").hidden=true;$("tip").textContent="";hud();return;
 }
 const blocked=s.type==="dodge"?s.blockedLanes.includes(Math.round(g.visualLane)):s.fullWidth||Math.abs(g.visualLane-s.lane)<.48;
 const cleared=s.type==="jump"?Math.sin(g.jump*Math.PI)>.31:s.type==="slide"&&inLowSlide(g.slide);
 if(blocked&&!cleared){g.shake=.55;g.stumble=.85;vibrate(85);notice(copy.stumble,1.2)}
 else notice(copy.cleared,.75);
 $("tip").textContent="";
}
// Split at the actual contact instant, stumble recovery and segment boundary.
function tick(dt){
 g.clock+=dt;
 while(dt>1e-9&&g.mode==="running"){
  const s=seq[g.step], travel=s.kind==="road"&&g.stumble>0?.58:1;
  const boundary=g.event&&!g.event.resolved?s.len*(s.kind==="gate"?.88:.8):s.len;
  const timeToBoundary=Math.max(0,(boundary-g.elapsedStep)/travel);
  const slice=Math.min(dt,timeToBoundary,g.stumble>0?g.stumble:Infinity);
  updateStep(slice,travel);
  dt-=slice;
 }
}
function updateStep(dt,travel){
 const s=seq[g.step];
 g.time+=dt;
 g.elapsedStep+=dt*travel;
 // Allow the recorded Arabic question to finish before the answer window.
 if(s.kind==="gate"&&p.voice&&p.lang==="ar"&&!g.event?.resolved){
  const answerStart=s.len*.88-answerWindowSeconds-p.slow;
  if(g.elapsedStep>answerStart&&(s.voiceWait||0)<12&&
     voicePlayer.src.endsWith("/"+recordingPath(s.q.voiceId||s.q.id))&&
     !voicePlayer.paused&&!voicePlayer.ended&&!voicePlayer.error){
   g.elapsedStep=answerStart;
   s.voiceWait=(s.voiceWait||0)+dt;
  }
 }
 // Give a slow device voice time to finish the directions before the child chooses a door.
 if(s.kind==="gate" && !g.event?.resolved && p.voice &&
    window.speechSynthesis?.speaking && g.elapsedStep>s.len*.70 && (s.voiceWait||0)<12){
  g.elapsedStep=s.len*.70;
  s.voiceWait=(s.voiceWait||0)+dt;
 }
 g.progress=cap((s.offset+g.elapsedStep)/g.duration,0,1);$("progress").style.width=100*g.progress+"%";
 g.runPace=s.pace*travel;g.strideClock+=dt*g.runPace;
 const meter=g.runPace.toFixed(2).replace(".",p.lang==="fr"?",":"٫")+"×";
 if($("paceValue").textContent!==meter)$("paceValue").textContent=meter;
 g.distance+=dt*g.runPace*(s.kind==="gate"?1:1.2);
 g.visualLane+=(g.targetLane-g.visualLane)*(1-Math.exp(-dt*15));
 g.shake=Math.max(0,g.shake-dt);g.stumble=Math.max(0,g.stumble-dt);
 for(const key of ["jump","slide"])if(g[key]>0){g[key]+=dt/(key==="jump"?.95:1.12);if(g[key]>=1)g[key]=0}
 if(g.noticeTime>0){g.noticeTime-=dt;if(g.noticeTime<=0)$("notice").hidden=true}
 const u=g.elapsedStep/s.len;
 if(g.event){
  const e=g.event,t=u/(s.kind==="gate"?.88:.8);
  e.z=s.kind==="gate"?.63+.37*Math.pow(t,1.85):.10+.90*Math.pow(t,1.95);
  if(s.teaching&&!e.resolved&&!s.cued&&s.len*.8-g.elapsedStep<=.56){
   s.cued=true;$("tip").textContent=copy.jumpNow;notice(copy.jumpNow,.65);
  }
  if(t>=1-1e-10&&!e.resolved)resolve(s,e);
  if(e.z>1.35)g.event=null;
 }
 if(u>=1-1e-10)advance();
}
function frame(time){const dt=Math.min(.35,Math.max(0,(time-last)/1000));last=time;if(g.mode!=="paused")tick(dt);Scene.paint(g);requestAnimationFrame(frame)}
function lane(n){if(g.mode==="running")g.targetLane=cap(n,-1,1)}
function action(type){if(g.mode==="running"&&!g.slide&&!g.jump)g[type]=.001}
function pause(){
 if(g.mode!=="running")return;
 g.mode="paused";gesture=null;SparkleSound.stop();
 g.resumeClip=p.voice&&!voicePlayer.paused&&!voicePlayer.ended&&!voicePlayer.error;
 voicePlayer.pause();
 if(window.speechSynthesis?.speaking)window.speechSynthesis.pause();
 $("break").showModal();
}
function resume(){
 if(g.mode!=="paused")return;
 $("break").close();g.mode="running";last=performance.now();
 if(p.sparkle)SparkleSound.unlock();
 if(window.speechSynthesis?.paused)window.speechSynthesis.resume();
 if(g.resumeClip)voicePlayer.play().catch(()=>{});
 g.resumeClip=false;
}
function home(){SparkleSound.stop();if($("break").open)$("break").close();silence();g=base();refresh();visible("home")}
function openSettings(){if(g.mode!=="home")return;$("newRow").hidden=true;$("newName").value="";refresh();$("sheet").showModal()}
$("settingsBtn").onclick=$("quick").onclick=$("quickSpeed").onclick=openSettings;$("closeSettings").onclick=()=>$("sheet").close();$("settingsForm").onsubmit=e=>{e.preventDefault();$("sheet").close()};
$("playerSelect").onchange=e=>{activeId=e.target.value;p=profiles.find(v=>v.id===activeId);$("newRow").hidden=true;save();refresh()};
$("addPlayer").onclick=()=>{$("newRow").hidden=false;$("newName").focus()};
function addProfile(){const name=$("newName").value.trim();if(!name){$("newName").focus();return}p={...fresh(),id:crypto.randomUUID(),name,lang:p.lang};profiles.push(p);activeId=p.id;save();refresh();$("newRow").hidden=true;$("newName").value=""}
$("confirmAdd").onclick=addProfile;$("newName").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();addProfile()}};
for(const id of ["speed","slow","lang"])$(id).onclick=e=>{if(!e.target.matches("button"))return;const value=e.target.dataset.v;p[id]=id==="lang"?value:+value;save();refresh()};
$("sample").onclick=()=>{SparkleSound.stop();say("1a",p.lang==="ar"?"كم يساوي ثلاثة زائد أربعة؟":"Combien font trois plus quatre ?",true)};
$("sparkleSample").onclick=async()=>{
 silence();await SparkleSound.unlock();
 if($("sheet").open&&p.sparkle)SparkleSound.play();
};
$("sheet").addEventListener("close",()=>{silence();SparkleSound.stop()});
$("sparkle").onchange=e=>{
 p.sparkle=e.target.checked;
 if(!p.sparkle)SparkleSound.stop();
 save();refresh();
};
$("vibration").onchange=e=>{p.vibration=e.target.checked;save()};
$("voice").onchange=e=>{p.voice=e.target.checked;save();refresh()};$("level").onchange=e=>{p.level=+e.target.value;save();refresh()};
function selectStage(id){
 if(!p.unlocked.includes(id))return;
 p.stageId=id;save();refresh();
}
$("chooseMission").onclick=()=>{buildPicker();$("missionDialog").showModal();$("missions").querySelector('[aria-pressed="true"]')?.scrollIntoView({block:"nearest"})};
$("closeMission").onclick=()=>$("missionDialog").close();
$("missions").onclick=e=>{
 const button=e.target.closest("button[data-stage]");
 if(button&&!button.disabled){selectStage(button.dataset.stage);$("missionDialog").close()}
};
$("nextStage").onclick=()=>{
 const next=STAGES[STAGES.indexOf(p.stageId)+1];
 if(g.mode==="results"&&g.correct>=goal(p.stageId)&&p.unlocked.includes(next)){selectStage(next);start()}
};
$("start").onclick=$("replay").onclick=start;$("pause").onclick=pause;$("resume").onclick=resume;$("quit").onclick=$("back").onclick=home;
$("break").addEventListener("cancel",e=>{e.preventDefault();resume()});document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});window.addEventListener("blur",pause);
const stage=$("stage");stage.addEventListener("pointerdown",e=>{if(g.mode!=="running"||e.target.closest("button,dialog")||gesture)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId)});
function swipe(e){
 if(!gesture||gesture.used||e.pointerId!==gesture.id||g.mode!=="running")return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))<22)return;
 gesture.used=true;
 if(Math.abs(dx)>Math.abs(dy))lane(g.targetLane+Math.sign(dx));
 else action(dy<0?"jump":"slide");
}
stage.addEventListener("pointermove",swipe);
function cancelGesture(e){if(gesture?.id===e.pointerId)gesture=null}
stage.addEventListener("pointercancel",cancelGesture);
stage.addEventListener("lostpointercapture",cancelGesture);
stage.addEventListener("pointerup",e=>{
 if(!gesture||e.pointerId!==gesture.id||g.mode!=="running")return;
 swipe(e);
 if(!gesture.used){
  const r=$("world").getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const gateLane=g.event?.type==="gate"&&!g.event.resolved?Scene.gateLaneAt(x,y):null;
  lane(gateLane??Math.floor(3*x/r.width)-1);
 }
 gesture=null;
});
window.addEventListener("keydown",e=>{if(g.mode!=="running"||e.repeat)return;const commands={ArrowLeft:()=>lane(g.targetLane-1),ArrowRight:()=>lane(g.targetLane+1),ArrowUp:()=>action("jump")," ":()=>action("jump"),ArrowDown:()=>action("slide"),Escape:pause,p:pause};if(commands[e.key]){e.preventDefault();commands[e.key]()}});
refresh();visible("home");$("start").disabled=true;Scene.ready.then(()=>{ready=true;$("start").disabled=false}).catch(()=>{notice("Recharge la page pour charger le décor.");$("start").textContent="Recharger";$("start").disabled=false;$("start").onclick=()=>location.reload()});requestAnimationFrame(frame);
