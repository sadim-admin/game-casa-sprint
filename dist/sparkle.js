// A short upward shimmer, rendered once per audio context and shared by all missions.
const SparkleSound=(()=>{
 let context,buffer,active;
 function makeBuffer(audio){
  const duration=.40;
  const clip=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate);
  const samples=clip.getChannelData(0);
  // Start time, frequency, upward sweep (Hz/s), peak amplitude and decay time.
  const glints=[[0,1220,2150,.20,.066],[.056,1790,1760,.14,.075],[.098,2670,1180,.060,.060]];
  for(const [start,hz,sweep,volume,decay] of glints){
   const first=Math.round(start*audio.sampleRate);
   for(let i=first;i<samples.length;i++){
    const t=(i-first)/audio.sampleRate;
    const phase=2*Math.PI*t*(hz+sweep*t/2);
    const attack=Math.min(1,t/.006),tail=Math.min(1,(samples.length-1-i)/(audio.sampleRate*.018));
    samples[i]+=volume*attack*tail*Math.exp(-t/decay)*Math.sin(phase);
   }
  }
  return clip;
 }
 async function unlock(){
  // Start or resume from the player's tap, well before the first gate.
  const AudioContextType=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextType)return;
  try{
   if(!context||context.state==="closed"){
    context=new AudioContextType();
    buffer=makeBuffer(context);
   }
   if(context.state!=="running")await context.resume();
  }catch{/* Gameplay and visual rewards also work without audio output. */}
 }
 function stop(){
  if(!active)return;
  active.stop();active=null;
 }
 function play(){
  if(!buffer||context?.state!=="running")return;
  stop();
  const source=context.createBufferSource();
  source.buffer=buffer;
  source.connect(context.destination);
  source.onended=()=>{source.disconnect();if(active===source)active=null};
  source.start();active=source;
 }
 return {unlock,play,stop};
})();
