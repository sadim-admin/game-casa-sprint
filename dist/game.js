"use strict";
const $=id=>document.getElementById(id);
const icons={sliders:'<path d="M4 7h6m4 0h6M4 17h10m4 0h2"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>'};
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">'+icons[el.dataset.icon]+'</svg>');
const KEY="casa-sprint-profiles-v1";
const fresh=()=>({id:"first",name:"",lang:"fr",level:1,slow:1,voice:true,stageId:"city",bests:{}});
let profiles=[fresh()],activeId="first";
try{const value=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(value?.profiles)&&value.profiles.length){profiles=value.profiles.map(p=>({...fresh(),...p,level:Math.max(1,Math.min(5,Math.round(p.level)||1)),slow:[0,1,2].includes(p.slow)?p.slow:1,lang:p.lang==="ar"?"ar":"fr",bests:p.bests||{}}));activeId=profiles.some(p=>p.id===value.activeId)?value.activeId:profiles[0].id}}catch{}
let p=profiles.find(p=>p.id===activeId),copy=COPY[p.lang];
const requestedStage=new URLSearchParams(location.search).get("stage");
if(requestedStage==="stade")p.stageId="stadium";
function onPitch(){return p.stageId==="stadium"}
function recordKey(){return onPitch()?"stadium-"+p.level:p.level}
function save(){try{localStorage.setItem(KEY,JSON.stringify({profiles,activeId}))}catch{}}
const number=n=>p.lang==="ar"?String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[+d]):String(n);
const nameOf=profile=>profile.name||COPY[profile.lang].defaultName;
const gateTimes=[7.1,8.4,12],roadTime=7.9,gateTime=()=>gateTimes[p.slow],totalTime=()=>3+5*(roadTime+gateTime())+4.5;
function refresh(){
 copy=onPitch()?{...COPY[p.lang],...STADIUM_COPY[p.lang]}:COPY[p.lang];document.documentElement.lang=p.lang;document.documentElement.dir=p.lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(el=>el.textContent=copy[el.dataset.t]);document.querySelectorAll("[data-label]").forEach(el=>el.setAttribute("aria-label",copy[el.dataset.label]));
 $("level").replaceChildren(...copy.levels.map((v,i)=>new Option(number(i+1)+" · "+v,i+1)));$("level").value=p.level;
 $("newName").placeholder=copy.newName;$("playerSelect").replaceChildren(...profiles.map(person=>new Option(nameOf(person),person.id)));$("playerSelect").value=p.id;$("voice").checked=p.voice;
 document.querySelectorAll("#lang button,#slow button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===String(b.parentElement.id==="lang"?p.lang:p.slow))));
 document.querySelectorAll("[data-stage]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.stage===(onPitch()?"stadium":"city"))));
 g.stageId=onPitch()?"stadium":"city";
 $("quick").textContent=copy.level+" "+number(p.level)+" · "+copy.levels[p.level-1];$("record").textContent=p.bests[recordKey()]==null?copy.first:copy.best+" · "+number(p.bests[recordKey()]);
 $("duration").textContent="≈ "+number(Math.round(totalTime()/5)*5)+" "+copy.seconds;
}
let voicePlayer=new Audio(),voiceRun=0;
function silence(){voiceRun++;voicePlayer.onerror=null;voicePlayer.pause();if(window.speechSynthesis)window.speechSynthesis.cancel()}
function say(id,text,preview=false){silence();if(!p.voice&&!preview)return;const token=voiceRun;let handled=false;
 const fallback=()=>{if(handled||token!==voiceRun||!window.speechSynthesis)return;handled=true;const msg=new SpeechSynthesisUtterance(text);msg.lang=p.lang==="ar"?"ar":"fr-FR";msg.rate=.92;const v=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith(p.lang));if(v)msg.voice=v;window.speechSynthesis.speak(msg)};
 voicePlayer.src="audio/"+p.lang+"-"+id+".mp3";voicePlayer.onerror=fallback;voicePlayer.play().catch(fallback)
}
const base=()=>({mode:"home",stageId:onPitch()?"stadium":"city",shot:null,clock:0,distance:0,progress:0,lit:0,visualLane:0,targetLane:0,jump:0,slide:0,shake:0,event:null,points:0,correct:0,time:0,step:-1,noticeTime:0});
let g=base(),gesture=null,seq=[],last=performance.now(),ready=false;
const cap=(n,min,max)=>Math.max(min,Math.min(max,n));
function visible(mode){$("home").hidden=mode!=="home";$("playing").hidden=!(mode==="running"||mode==="paused");$("results").hidden=mode!=="results";$("veil").style.opacity=mode==="running"||mode==="paused"?".25":"1"}
function notice(msg,seconds=1.7){$("notice").textContent=msg;$("notice").hidden=false;g.noticeTime=seconds}
function hud(){ $("points").textContent=number(g.points);
 $("lights").classList.toggle("stadiumHud",onPitch());
 if(onPitch()){
  const tally=copy.goals+" "+number(g.correct)+" / "+number(5);
  $("lights").textContent=tally;$("lights").setAttribute("aria-label",tally);return;
 }
$("lights").innerHTML=[0,1,2].map(i=>'<i class="'+(i<g.lit?"on":"")+'"></i>').join("");$("lights").setAttribute("aria-label",copy.lightGoal+" "+number(g.lit)+"/"+number(3))}
function makeSequence(){const result=[{kind:"intro",len:3}];for(const [idx,q] of missionQuestions(p.level).entries()){
 result.push({kind:"road",len:roadTime,type:idx%2?"slide":"jump",lane:idx===0?0:shuffled([-1,0,1])[0]},{kind:"gate",len:gateTime(),q})}
 result.push({kind:"finish",len:4.5});return result}
function start(){if(!ready)return;silence();g=base();g.mode="running";seq=makeSequence();g.elapsedStep=0;visible("running");$("quiz").hidden=true;$("notice").hidden=true;$("progress").style.width="0";hud();advance();last=performance.now()}
function advance(){
 if(++g.step>=seq.length){finish();return}
 g.elapsedStep=0;g.event=null;const step=seq[g.step];$("quiz").hidden=step.kind!=="gate";
 if(step.kind==="intro"){$("tip").textContent=copy.move;notice(copy.ready,2);say(onPitch()?"stadium-go":"go",onPitch()?copy.briefing:copy.gestures)}
 if(step.kind==="road"){$("tip").textContent=copy[step.type];g.event={type:step.type,lane:step.lane,z:.04,resolved:false}}
 if(step.kind==="gate"){const q=step.q;$("expression").textContent=number(q.expression);$("tip").textContent=copy.lane;g.event={type:"gate",options:q.options.map(number),z:.63,resolved:false};say(q.id,q.expression)}
 if(step.kind==="finish"){g.arriving=true;$("tip").textContent=copy.arrival}
}
function finish(){g.mode="results";g.event=null;g.progress=1;const best=Math.max(g.points,p.bests[recordKey()]||0);p.bests[recordKey()]=best;save();$("totalScore").textContent=number(g.points);$("correct").textContent=number(g.correct)+" / "+number(5);$("best").textContent=number(best);$("resultProfile").textContent=nameOf(p)+" · "+copy.level+" "+number(p.level);$("nextStage").hidden=onPitch();$("replay").className=onPitch()?"start":"secondary";visible("results");say(onPitch()?"stadium-finish":"finish",copy.arrived)}
function resolve(s,e){
 e.resolved=true;
 if(s.kind==="gate"){const lane=Math.round(g.visualLane),missed=Math.abs(lane-g.visualLane)>.29;const ok=!missed&&s.q.options[lane+1]===s.q.answer;
  if(onPitch())g.shot={time:g.time,lane,origin:g.visualLane,goal:ok};

  if(ok){g.correct++;g.lit=Math.min(3,g.correct);g.points+=10;notice((onPitch()?copy.goal+"  ":"")+"＋"+number(10)+"  ·  "+("\u2066"+number(s.q.solution)+"\u2069"),2.4)}
  else if(missed){notice(copy.miss+"  ·  "+number(0))}
  else{const loss=Math.min(5,g.points);g.points-=loss;notice((onPitch()?copy.offTarget:(p.lang==="ar"?"إجابة خاطئة":"Réponse incorrecte"))+"  ·  "+(loss?"−"+number(loss)+"  ·  ":"")+("\u2066"+number(s.q.solution)+"\u2069"),2.7)}
  $("quiz").hidden=true;$("tip").textContent="";hud()
 }else{const onLane=Math.abs(g.visualLane-s.lane)<.48,cleared=s.type==="jump"?Math.sin(g.jump*Math.PI)>.31:inLowSlide(g.slide);if(onLane&&!cleared){g.shake=.55;notice(copy.bump)}else{notice(copy.cleared,.9)}$("tip").textContent=""}
}
function tick(dt){
 g.clock+=dt;if(g.mode!=="running")return;
 g.time+=dt;g.elapsedStep+=dt;g.progress=cap(g.time/totalTime(),0,1);$("progress").style.width=(100*g.progress)+"%";
 g.visualLane+=(g.targetLane-g.visualLane)*(1-Math.exp(-dt*15));g.shake=Math.max(0,g.shake-dt);
 for(const key of ["jump","slide"])if(g[key]>0){g[key]+=dt/(key==="jump"?.95:1.12);if(g[key]>=1)g[key]=0}
 if(g.noticeTime>0){g.noticeTime-=dt;if(g.noticeTime<=0)$("notice").hidden=true}
 const s=seq[g.step],u=g.elapsedStep/s.len;g.distance+=dt*(s.kind==="gate"?[1,.66,.42][p.slow]:1.2);
 if(g.event){const e=g.event;const approach=s.kind==="gate"?.88:.8;const t=u/approach;
 // Once the portals are readable, the eased approach leaves time to choose a lane.
 e.z=s.kind==="gate"?.63+.37*Math.pow(Math.max(0,t),1.85):.055+.945*Math.pow(Math.max(0,t),2.2);
 
 if(t>=1&&!e.resolved)resolve(s,e);if(e.z>1.35)g.event=null
 }if(u>=1)advance();
}
function frame(time){const dt=Math.min(.35,Math.max(0,(time-last)/1000));last=time;if(g.mode!=="paused")tick(dt);Scene.paint(g);requestAnimationFrame(frame)}
function lane(n){if(g.mode==="running")g.targetLane=cap(n,-1,1)}
function action(type){if(g.mode==="running"&&!g.slide&&!g.jump)g[type]=.001}
function pause(){if(g.mode!=="running")return;g.mode="paused";gesture=null;silence();$("break").showModal()}
function resume(){if(g.mode!=="paused")return;$("break").close();g.mode="running";last=performance.now();const s=seq[g.step];if(s.kind==="gate"&&!g.event?.resolved&&g.event)say(s.q.id,s.q.expression)}
function home(){if($("break").open)$("break").close();silence();g=base();refresh();visible("home")}
function openSettings(){if(g.mode!=="home")return;$("newRow").hidden=true;$("newName").value="";refresh();$("sheet").showModal()}
$("settingsBtn").onclick=$("quick").onclick=openSettings;$("closeSettings").onclick=()=>$("sheet").close();$("settingsForm").onsubmit=e=>{e.preventDefault();$("sheet").close()};
$("playerSelect").onchange=e=>{activeId=e.target.value;p=profiles.find(v=>v.id===activeId);$("newRow").hidden=true;save();refresh()};
$("addPlayer").onclick=()=>{$("newRow").hidden=false;$("newName").focus()};
function addProfile(){const name=$("newName").value.trim();if(!name){$("newName").focus();return}p={...fresh(),id:crypto.randomUUID(),name,lang:p.lang};profiles.push(p);activeId=p.id;save();refresh();$("newRow").hidden=true;$("newName").value=""}
$("confirmAdd").onclick=addProfile;$("newName").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();addProfile()}};
for(const id of ["slow","lang"])$(id).onclick=e=>{if(!e.target.matches("button"))return;const value=e.target.dataset.v;if(id==="slow")p.slow=+value;else p.lang=value;save();refresh()};
$("sample").onclick=()=>say("1a",p.lang==="ar"?"كم يساوي ثلاثة زائد أربعة؟":"Combien font trois plus quatre ?",true);$("sheet").addEventListener("close",silence);
$("voice").onchange=e=>{p.voice=e.target.checked;save()};$("level").onchange=e=>{p.level=+e.target.value;save();refresh()};
function selectStage(stageId){
 p.stageId=stageId;save();refresh();
}
$("missions").onclick=e=>{
 const button=e.target.closest("button[data-stage]");
 if(button)selectStage(button.dataset.stage);
};
$("nextStage").onclick=()=>{selectStage("stadium");start()};
$("start").onclick=$("replay").onclick=start;$("pause").onclick=pause;$("resume").onclick=resume;$("quit").onclick=$("back").onclick=home;
$("break").addEventListener("cancel",e=>{e.preventDefault();resume()});document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});window.addEventListener("blur",pause);
const stage=$("stage");stage.addEventListener("pointerdown",e=>{if(g.mode!=="running"||e.target.closest("button,dialog")||gesture)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId)});
// A deliberate downward swipe takes effect while the thumb is still on screen.
stage.addEventListener("pointermove",e=>{
 if(!gesture || gesture.used || e.pointerId!==gesture.id || g.mode!=="running")return;
 const down=e.clientY-gesture.y, across=Math.abs(e.clientX-gesture.x);
 if(down>=22 && down>across*1.3){gesture.used=true;action("slide")}
});
stage.addEventListener("pointercancel",()=>{gesture=null});stage.addEventListener("pointerup",e=>{if(g.mode!=="running"||!gesture||e.pointerId!==gesture.id)return;const {x,y,used}=gesture;gesture=null;if(used)return;const dx=e.clientX-x,dy=e.clientY-y;if(Math.max(Math.abs(dx),Math.abs(dy))<16){const r=stage.getBoundingClientRect();lane(Math.min(2,Math.floor(3*(e.clientX-r.left)/r.width))-1);return}if(Math.abs(dx)>Math.abs(dy))lane(g.targetLane+Math.sign(dx));else action(dy<0?"jump":"slide")});
window.addEventListener("keydown",e=>{if(g.mode!=="running"||e.repeat)return;const commands={ArrowLeft:()=>lane(g.targetLane-1),ArrowRight:()=>lane(g.targetLane+1),ArrowUp:()=>action("jump")," ":()=>action("jump"),ArrowDown:()=>action("slide"),Escape:pause,p:pause};if(commands[e.key]){e.preventDefault();commands[e.key]()}});
refresh();visible("home");$("start").disabled=true;Scene.ready.then(()=>{ready=true;$("start").disabled=false}).catch(()=>{notice("Recharge la page pour charger le décor.");$("start").textContent="Recharger";$("start").disabled=false;$("start").onclick=()=>location.reload()});requestAnimationFrame(frame);
