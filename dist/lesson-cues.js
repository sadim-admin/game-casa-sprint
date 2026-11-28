// The pulse clock drives the dots and percussion together, including after a pause.
const LessonCues = (() => {
 const beat = .36, groupGap = .26;
 let context, noise, dots=[];
 function enableSound(){
  const AudioContextType=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextType)return;
  try{
   if(!context)context=new AudioContextType();
   if(context.state!=="running")context.resume().catch(()=>{});
  }catch{}
 }
 function quiet(){
  if(context?.state==="running")context.suspend().catch(()=>{});
 }
 function strike(voice,volume){
  if(!context||context.state!=="running")return;
  const t=context.currentTime, gain=context.createGain();
  gain.connect(context.destination);
  const tonal=voice===0||voice===3;
  const length=[.17,.065,.10,.24,.13][voice];
  gain.gain.setValueAtTime(.001,t);
  gain.gain.exponentialRampToValueAtTime(volume,t+.007);
  gain.gain.exponentialRampToValueAtTime(.0001,t+length);
  let source,filter;
  if(tonal){
   source=context.createOscillator();source.type="sine";
   source.frequency.setValueAtTime(voice===0?180:118,t);
   source.frequency.exponentialRampToValueAtTime(voice===0?68:46,t+length);
   source.connect(gain);
  }else{
   if(!noise){
    noise=context.createBuffer(1,Math.ceil(context.sampleRate*.28),context.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   }
   source=context.createBufferSource();source.buffer=noise;
   filter=context.createBiquadFilter();filter.type="bandpass";
   filter.frequency.value=[0,1900,4900,0,900][voice];filter.Q.value=.8;
   source.connect(filter);filter.connect(gain);
  }
  source.onended=()=>{source.disconnect();filter?.disconnect();gain.disconnect()};
  source.start(t);source.stop(t+length+.015);
 }
 function phrase(pattern){
  const groups=Array(pattern.groups).fill(pattern.hits);
  if(pattern.extra)groups.push(pattern.extra);
  let start=0;const times=[];
  for(const size of groups){
   for(let i=0;i<size;i++)times.push(start+i*beat);
   start+=size*beat+groupGap;
  }
  return {groups,times,length:times.at(-1)+beat};
 }
 function addGroup(container,count,kind){
  const group=document.createElement("span");group.className="cueGroup";container.append(group);
  for(let n=0;n<count;n++){
   const dot=document.createElement("i");dot.className=kind;group.append(dot);
   if(kind==="drumBeat")dots.push(dot);
  }
 }
 function show(q,ar){
  const box=document.getElementById("lessonCues");box.replaceChildren();box.hidden=true;dots=[];
  const groups=q.kiteGroups,share=q.sharing;
  if(q.pattern){
   for(const count of phrase(q.pattern).groups)addGroup(box,count,"drumBeat");
   box.setAttribute("aria-label",ar?"نمط الضربات":"Motif de percussion");
  }else if(groups&&groups.groups<=5&&groups.groups*groups.per<=20){
   for(let i=0;i<groups.groups;i++)addGroup(box,groups.per,"kiteMark");
   box.setAttribute("aria-label",ar?"مجموعات الطائرات الورقية":"Groupes de cerfs-volants");
  }else if(share&&share.total<=20&&share.groups<=6&&share.total%share.groups===0){
   for(let i=0;i<share.groups;i++)addGroup(box,share.total/share.groups,"lampMark");
   box.setAttribute("aria-label",ar?"الفوانيس موزّعة على الممرات":"Lanternes réparties dans les allées");
  }else if(q.tiles&&q.tiles.total<=20){
   addGroup(box,q.tiles.blue,"blueTile");addGroup(box,q.tiles.green,"greenTile");
   box.setAttribute("aria-label",ar?"البلاطات الزرقاء والخضراء":"Carreaux bleus et verts");
  }else return;
  box.hidden=false;
 }
 function updatePattern(event,time,sound){
  const performance=event.phrase;
  while(event.nextBeat<performance.times.length&&time>=performance.times[event.nextBeat]){
   const i=event.nextBeat++;
   if(i>0&&dots[i-1])dots[i-1].className="drumBeat played";
   if(dots[i])dots[i].className="drumBeat playing";
   if(sound)strike(0,.24);
  }
  if(time>=performance.length&&dots.length)dots[dots.length-1].className="drumBeat played";
 }
 function ensemble(correct,clock,sound){
  if(!sound||!correct)return;
  const slot=clock%8;
  if(slot===0||slot===4)strike(0,.13);
  if(correct>=2&&(slot===2||slot===6))strike(1,.10);
  if(correct>=3&&slot%2===1)strike(2,.065);
  if(correct>=4&&(slot===0||slot===5))strike(3,.095);
  if(correct>=5&&(slot===3||slot===7))strike(4,.085);
 }
 return {enableSound,quiet,phrase,show,updatePattern,ensemble};
})();
