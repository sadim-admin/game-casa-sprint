// Perspective positions are in screen fractions, with depth 0 at the horizon.
const Scene=(()=>{
 const canvas=document.getElementById("world"), c=canvas.getContext("2d",{alpha:false});
 const load=name=>{const im=new Image();im.src="art/"+name+".webp";return im};
 const bg=load("background"), stadium=load("stadium"), runners=[0,1,2,3].map(i=>load("runner"+i));
 const pitch=load("pitch"), tunnel=load("tunnel");
 const arch=load("answer-arch"), crouch=load("crouch"), slidePose=load("slide");
 const cheer=load("runner-cheer");
 const ready=Promise.all([bg,arch,crouch,slidePose,cheer,pitch,tunnel,...runners].map(im=>im.decode()));
 let w=0,h=0,dpr=0,paving=null;
 function makePaving(){
  const tile=document.createElement("canvas");tile.width=640;tile.height=260;const a=tile.getContext("2d");
  a.drawImage(bg,105,978,630,345,0,0,640,260);
  for(let row=0;row<5;row++){const y=row*52;pathTile(0,y,640,y);for(let col=-1;col<7;col++){const x=col*110+(row%2)*55;pathTile(x,y,x,y+52)}}
  function pathTile(x,y,tx,ty){a.beginPath();a.moveTo(x,y);a.lineTo(tx,ty);a.strokeStyle="#8d705844";a.lineWidth=2;a.stroke()}
  return tile
 }
 function resize(){const ratio=Math.min(window.devicePixelRatio||1,2),width=canvas.clientWidth,height=canvas.clientHeight;if(width!==w||height!==h||ratio!==dpr){w=width;h=height;dpr=ratio;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);c.setTransform(dpr,0,0,dpr,0,0)}}
 function poly(coords,fill){c.beginPath();coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill()}
 function box(x,y,width,height,r,fill){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,width,height,r);c.fill()}
 function path(points,stroke,line){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
 function diamond(x,y,r,col){poly([[x-r,y],[x,y-r],[x+r,y],[x,y+r]],col)}
 function drawGateResult(x,top,width,height,correct,award){
  const ink=correct?"#0c634c":"#9d3536";
  const rim=correct?"#aff9cd":"#ffe0cf";
  c.save();
  // Trace the inside edge of the actual arch, leaving its number and doorway readable.
  c.beginPath();
  c.moveTo(x-width*.40,top+height*.96);
  c.lineTo(x-width*.40,top+height*.46);
  c.bezierCurveTo(x-width*.40,top+height*.22,x+width*.40,top+height*.22,x+width*.40,top+height*.46);
  c.lineTo(x+width*.40,top+height*.96);
  c.lineCap="round";c.lineJoin="round";
  c.strokeStyle=ink;c.lineWidth=Math.max(4,width*.051);c.stroke();
  c.strokeStyle=rim;c.lineWidth=Math.max(2,width*.022);c.stroke();

  const size=Math.max(23,Math.min(38,width*.25));
  const badgeWidth=award?size*2.65:size*1.22;
  const y=top+height*.009;
  const left=x-badgeWidth/2;
  box(left,y-size/2,badgeWidth,size,size/2,ink);
  c.strokeStyle=rim;c.lineWidth=2;c.stroke();
  const markX=award?left+size*.63:x;
  const radius=size*.19;
  if(correct){
   path([[markX-radius,y],[markX-radius*.2,y+radius*.78],[markX+radius*1.22,y-radius*.85]],"#fff9e9",size*.10);
  }else{
   path([[markX-radius,y-radius],[markX+radius,y+radius]],"#fff9e9",size*.10);
   path([[markX+radius,y-radius],[markX-radius,y+radius]],"#fff9e9",size*.10);
  }
  if(award){
   c.fillStyle="#fff9e9";c.direction="ltr";c.font="bold "+size*.58+"px system-ui, sans-serif";
   c.fillText("+10",left+size*1.72,y+size*.025);
  }
  c.restore();
 }
 let gateBounds=[];
 function gateLaneAt(x,y){
  return gateBounds.find(b=>x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom)?.lane;
 }
 function drawGates(event, depth, runnerHeight, xAt, groundY, age){
  // The clear opening occupies 74% of the texture height. At depth 1 its
  // apex should clear the standing runner by a quarter of his height.
  const height = runnerHeight * 1.25 * depth / .74;
  const width = w * .304 * depth;
  const top = groundY - height;
  const plaqueY = top + height * .153;
  const fontSize = Math.max(18, Math.min(width * .31, height * .104));
  c.save();
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "900 " + fontSize + "px system-ui, sans-serif";
  if(event.resolved)c.globalAlpha=Math.max(0,Math.min(1,(1.15-age)/.23));
  for (let lane = -1; lane <= 1; lane++){
   const x = xAt(lane, depth);
   if(!event.resolved)gateBounds.push({lane,left:x-width/2,right:x+width/2,top,bottom:groundY});
   const correct=event.resolved&&lane===event.answerLane;
   const chosen=event.resolved&&lane===event.chosenLane;
   c.save();
   if(event.resolved&&!correct&&!chosen)c.globalAlpha*=.30;
   if(event.q.postalDoor){
    const dw=width*.70,dh=height*.69,dx=x-dw/2,dy=groundY-dh;
    const shade=["#22665e","#874f34","#35678a"][lane+1];
    box(dx,dy,dw,dh,Math.max(2,dw*.12),shade);
    path([[x,dy+dh*.10],[x,groundY]],"#efce885c",Math.max(1,dw*.021));
    box(x-dw*.21,dy+dh*.43,dw*.42,dh*.052,1,"#efcc80");
    box(x-dw*.16,dy+dh*.445,dw*.32,dh*.019,1,"#324941");
    box(x+dw*.26,dy+dh*.61,dw*.073,dh*.05,2,"#f4c470");
   }
   c.drawImage(arch, x - width / 2, top, width, height);
   c.fillStyle="#fff5d7";
   c.fillText(event.options[lane + 1], x, plaqueY, width * .59);
   if(correct||chosen)drawGateResult(x,top,width,height,correct,correct&&chosen);
   c.restore();
  }
  c.restore();
 }
 function barrier(x,y,s,type,runnerHeight){c.save();c.translate(x,y);c.scale(s,s);if(type==="jump"){
 box(-36,-30,72,19,2,"#e59d48");box(-34,-27,68,12,1,"#844a2b");for(let j=-30;j<30;j+=17)poly([[j,-26],[j+8,-26],[j+2,-16],[j-6,-16]],"#ffe4a0");box(-31,-12,6,12,1,"#493c38");box(25,-12,6,12,1,"#493c38")
 }else{
  // The pennants clear the extended slide, but catch a standing runner.
  const hem = -runnerHeight * .68 / s;
  const top = hem - 35;
  // Suspend the banner over its lane so the outstretched foot has room.
  path([[-1400,top-72],[-50,top-4],[50,top-4],[1400,top-72]],"#584e43",1.1);
  for(const dx of [-45,45])box(dx,top-5,2,7,1,"#b18854");
  box(-51,top,102,28,2,"#177e76");
  path([[-49,top+5],[49,top+5]],"#f6d78a",2);
  for(let dx=-36;dx<=36;dx+=18)diamond(dx,top+16,4,"#ffd469");
  for(let dx=-49;dx<49;dx+=10)poly([[dx,hem-8],[dx+9,hem-8],[dx+4,hem]],"#e6b150");
 }
 c.restore()}
 function pole(x,y,s){c.save();c.translate(x,y);c.scale(s,s);box(-3,-124,6,124,2,"#345354");box(-5,-5,10,5,1,"#627270");path([[0,-121],[0,-129],[11,-135],[21,-135]],"#314d4b",2.5);box(16,-136,11,4,1,"#f0c875");c.restore()}
 function paint(g){
  gateBounds=[];resize();if(!w||!h)return;const home=g.mode==="home",t=g.clock,trip=g.distance,prog=g.progress||0;
  c.save();if(g.shake>0)c.translate(Math.sin(g.shake*80)*3*g.shake,0);
  const onPitch=g.stageId==="stadium", onRoute=Routes.has(g.stageId);
  const zoom=1+.10*prog, bx=w*(onPitch||onRoute?.5:.482),by=h*.437,ground=h*.85;
  c.fillStyle="#83cbe9";c.fillRect(0,0,w,h);
  if(!onPitch&&!onRoute&&bg.complete&&bg.naturalWidth){c.drawImage(bg,bx*(1-zoom),by*(1-zoom),w*zoom,h*zoom)}
  const xAt=(lane,z)=>bx+lane*w*.304*z, yAt=z=>by+(ground-by)*z;
  if(onRoute){
   Routes.drawScenery(c,w,h,xAt,yAt,g);
  }else if(onPitch){
   TrainingPitch.drawField(c,w,h,xAt,yAt,g,pitch,tunnel);
  }else{
  // Moving paving fills the boulevard in perspective while preserving its painted edges.
  if(!home&&bg.naturalWidth){
   if(!paving)paving=makePaving();const offset=trip*.55%1;
   for(let row=-1;row<17;row++){
    const far=2.4/(row+2.8-offset),near=2.4/Math.max(.2,row+1.8-offset);
    if(far>1.65)continue; const x1=xAt(-2.35,far),x2=xAt(2.35,far),x3=xAt(2.35,near),x4=xAt(-2.35,near),y1=yAt(far),y2=yAt(near);
    c.save();c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y1);c.lineTo(x3,y2);c.lineTo(x4,y2);c.closePath();c.clip();c.globalAlpha=.42*Math.min(1,far*1.9);
    c.drawImage(paving,x4,y1,x3-x4,y2-y1+.6);c.restore()
   }
  }
  // Ground joints and lane markers stream toward the camera.
  const phase=((trip*.78)%1+1)%1;
  for(let i=0;i<20;i++){const z=2.5/(21-i-phase);if(z>1.53)continue;const y=yAt(z);
   path([[xAt(-2.15,z),y],[xAt(2.15,z),y]],"rgba(112,77,59,"+Math.min(.2,z*.17)+")",Math.max(.3,z*1.1));
   for(const lane of [-.5,.5]){let z2=z+Math.min(.15,z*z*.13);path([[xAt(lane,z),y],[xAt(lane,z2),yAt(z2)]],"rgba(255,238,191,"+Math.min(.8,.28+z*.55)+")",Math.max(.6,w*.008*z))}
  }
  for(let i=0;i<7;i++){const z=1.65/(8-i-((trip*.25)%1));if(z>1.6)continue;for(const side of [-1,1]){const x=xAt(side*2.75,z);if(x>-.15*w&&x<w*1.15)pole(x,yAt(z),z*w/405)}}
  // Physical stadium lights can be seen in the distance as answers accumulate.
  for(let i=0;i<g.lit;i++){const x=bx+(i-1)*w*.035,y=by-h*.039;const halo=c.createRadialGradient(x,y,0,x,y,w*.035);halo.addColorStop(0,"#ffffc5");halo.addColorStop(.3,"#ffdd73ca");halo.addColorStop(1,"#ffe68800");c.fillStyle=halo;c.fillRect(x-w*.035,y-w*.035,w*.07,w*.07)}
  }
  const feet=home?h*.724:ground;
  const runnerH=h*(home?.31:.26),jump=Math.sin(Math.PI*g.jump)*h*.136;
  // Reserve the widest pose for all three poses so the feet keep one ground anchor.
  const margin=Math.min(w/2,runnerH*slidePose.naturalWidth/(2*(runners[0].naturalHeight||500))+2);
  const runnerX=home?bx:Math.max(margin,Math.min(w-margin,xAt(g.visualLane,1)));
  function drawRunner(){
   const running = g.mode === "running" || g.mode === "paused";
   let sprite = runners[running ? Math.floor((g.strideClock ?? t) * 9) % runners.length : 0];
   const cheering=running && g.event?.type==="gate" && g.rewardAt!==null && g.time-g.rewardAt<.55;
   if(g.slide > 0) sprite = inLowSlide(g.slide) ? slidePose : crouch;
   else if(cheering && !g.jump) sprite=cheer;
   // Every pose has the same 500-pixel ground-registered frame height and
   // head scale. Extra transparent space above a bent pose preserves its size.
   const width = runnerH * sprite.naturalWidth / runners[0].naturalHeight;
   const bob = running && !g.slide ? Math.sin((g.strideClock ?? t) * 18) * 1.3 : 0;
   c.fillStyle="rgba(70,46,48,"+(.25-.12*g.jump)+")";
   c.beginPath();c.ellipse(runnerX,feet-1,runnerH*(g.slide?.30:.21),runnerH*.036,0,0,Math.PI*2);c.fill();
   if(!sprite.complete || !sprite.naturalWidth)return;
   c.save();c.translate(runnerX,feet-jump);c.rotate((g.targetLane-g.visualLane)*.085);
   c.drawImage(sprite,-width/2,-runnerH+bob,width,runnerH);c.restore();
  }
  function drawEvent(){if(!g.event)return;const e=g.event, z=e.z; if(z<.02||z>1.55)return;
   if(e.type==="gate"){
    const age=e.resolved?g.time-e.resolvedAt:0;
    const depth=e.resolved?1:z;
    if(age<1.15)drawGates(e,depth,runnerH,xAt,yAt(depth),age);
   }else if(e.type==="dodge"){
    for(const lane of (e.blockedLanes || [e.lane]))Routes.drawObstacle(c,g.stageId,"dodge",xAt(lane,z),yAt(z),w*.0029*z,runnerH*z);
   }else{
    const lanes=e.fullWidth?[-1,0,1]:[e.lane];
    for(const lane of lanes){
     const x=xAt(lane,z),y=yAt(z),scale=w*.0029*z;
     if(onRoute)Routes.drawObstacle(c,g.stageId,e.type,x,y,scale,runnerH*z);
     else if(onPitch&&e.type==="jump")TrainingPitch.cones(c,x,y,scale);
     else barrier(x,y,scale,e.type,runnerH*z);
    }
   }
  }
  // Keep the resolved arch behind the celebration and the stadium shot.
  const inFront=g.event && g.event.z>1 && !(g.event.type==="gate" && g.event.resolved);
  if(!inFront)drawEvent();
  if(onPitch)TrainingPitch.drawBall(c,w,h,xAt,yAt,g);
  drawRunner();
  if(inFront)drawEvent();
  if(onRoute)Routes.drawFinale(c,w,h,g);
  if(!onRoute&&!onPitch&&(g.mode==="results"||g.arriving)&&stadium.complete&&stadium.naturalWidth){
   c.globalAlpha=g.mode==="results"?1:Math.min(1,g.elapsedStep/3.2);c.drawImage(stadium,0,0,w,h);c.globalAlpha=1;
  }
  c.restore()
 }
 return{paint,ready,gateLaneAt};
})();
