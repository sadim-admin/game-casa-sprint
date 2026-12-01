// Match the grass and goal to the runner's ground plane and lane coordinates.
const TrainingPitch = (() => {
 function line(ctx, x1,y1,x2,y2,color,width) {
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
 }
 function net(ctx,x,y,w,h) {
  const left=x-w/2, top=y-h, right=x+w/2;
  ctx.fillStyle="rgba(14,61,44,.17)";ctx.fillRect(left,top,w,h);
  for(let i=1;i<16;i++)line(ctx,left+w*i/16,top,left+w*i/16,y,"#f1f6df88",.75);
  for(let i=1;i<6;i++)line(ctx,left,top+h*i/6,right,top+h*i/6,"#f1f6df88",.75);
  ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(left,top);ctx.lineTo(right,top);ctx.lineTo(right,y);
  ctx.strokeStyle="#315448";ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle="#fffae5";ctx.lineWidth=2.5;ctx.stroke();
 }
 function grass(ctx,w,h,xAt,yAt,g) {
  const phase=(g.distance*.5)%1;
  for(let i=1;i<18;i++){
   const z=2.15/(i+1-phase);
   if(z>1.4)continue;
   const near=2.15/(i+.5-phase);
   const y=yAt(z);
   ctx.fillStyle="rgba(198,232,133,.09)";ctx.fillRect(0,y,w,yAt(near)-y);
   for(const side of [-.5,.5]){
    line(ctx,xAt(side,z),y,xAt(side,z+.11*z*z),yAt(z+.11*z*z),"rgba(253,253,214,.65)",Math.max(.6,w*.006*z));
   }
  }
  for(const edge of [-1.55,1.55])line(ctx,xAt(edge,.18),yAt(.18),xAt(edge,1.6),yAt(1.6),"#f2f6ddaa",2);
 }
 function goalGeometry(w,h,xAt,yAt){
  return {x:xAt(0,.3),y:yAt(.26),width:w*.42,height:h*.087};
 }
 function drawField(ctx,w,h,xAt,yAt,g,field,tunnel){
  const intro=g.mode==="home"?0:Math.min(1,Math.max(0,(g.time-1)/3));
  if(field.complete&&field.naturalWidth){
   const zoom=1+.045*(g.progress||0);
   ctx.drawImage(field,w*.5*(1-zoom),h*.43*(1-zoom),w*zoom,h*zoom);
   const goal=goalGeometry(w,h,xAt,yAt);
   grass(ctx,w,h,xAt,yAt,g);net(ctx,goal.x,goal.y,goal.width,goal.height);
  }
  if(intro<1&&tunnel.complete&&tunnel.naturalWidth){
   ctx.save();ctx.globalAlpha=1-intro;const zoom=1+.24*intro;
   ctx.drawImage(tunnel,w*.5*(1-zoom),h*.43*(1-zoom),w*zoom,h*zoom);ctx.restore();
  }
 }
 function cones(ctx,x,y,scale){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  for(const offset of [-25,0,25]){
   ctx.fillStyle="#34543e70";ctx.beginPath();ctx.ellipse(offset+3,1,13,3,0,0,2*Math.PI);ctx.fill();
   ctx.fillStyle="#fd7d32";ctx.beginPath();ctx.moveTo(offset-9,-2);ctx.lineTo(offset-2,-26);ctx.lineTo(offset+2,-26);ctx.lineTo(offset+9,-2);ctx.closePath();ctx.fill();
   line(ctx,offset-4,-13,offset+4,-13,"#fff6c8",4);
   ctx.fillStyle="#cd511d";ctx.fillRect(offset-11,-3,22,4);
  }
  ctx.restore();
 }
 function ball(ctx,x,y,r,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.clip();
  const tone=ctx.createRadialGradient(-r*.35,-r*.45,0,0,0,r);tone.addColorStop(0,"#fffbea");tone.addColorStop(.8,"#eee9cf");tone.addColorStop(1,"#a9bea8");
  ctx.fillStyle=tone;ctx.fillRect(-r,-r,r*2,r*2);
  for(const [cx,cy,size] of [[0,0,.42],[-.78,-.57,.38],[.83,-.55,.37],[-.65,.78,.35],[.68,.78,.36]]){
   ctx.beginPath();
   for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;const px=r*(cx+size*Math.cos(a)),py=r*(cy+size*Math.sin(a));if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}
   ctx.closePath();ctx.fillStyle="#183c3c";ctx.fill();
  }
  ctx.restore();
 }
 // The runner's feet touch the ground at depth 1. A touch sends the ball
 // upfield before it comes back within reach of the next stride.
 function dribblePosition(w,h,xAt,yAt,lane,time) {
  const bounce = Math.abs(Math.sin(time*6));
  const depth = .87 - .08*bounce;
  const radius = Math.min(w*.034,h*.019)*depth;
  const ground = yAt(depth);
  // Keep the ball on the field side of the outside lanes and let it
  // cross smoothly as the runner cuts from the centre into the right lane.
  const turn = Math.max(0, Math.min(1,lane));
  const side = 1 - 2*turn*turn*(3-2*turn);
  const x = xAt(lane,1) + side*Math.min(w*.09,h*.052);
  return {x,y:ground-radius*(1+.58*bounce),ground,radius};
 }
 function drawBall(ctx,w,h,xAt,yAt,g) {
  if((g.mode!=="running"&&g.mode!=="paused")||g.time<3)return;
  const shot=g.shot, elapsed=shot?g.time-shot.time:Infinity;
  if(elapsed<1.9){
   const start=dribblePosition(w,h,xAt,yAt,shot.origin,shot.time);
   const t=Math.min(1,elapsed/1.12),goal=goalGeometry(w,h,xAt,yAt);
   const side=shot.lane<0?-1:1;
   const tx=goal.x+(shot.goal?shot.lane*.32:side*.65)*goal.width;
   const ty=goal.y-goal.height*(shot.goal?.57:.36);
   const x=start.x+(tx-start.x)*t*t, y=start.y+(ty-start.y)*t-Math.sin(Math.PI*t)*h*.10;
   ball(ctx,x,y,start.radius*(1-.65*t),shot.time*6+t*8);
   if(t===1&&shot.goal){const fade=Math.max(0,1-(elapsed-1.12)/.78);ctx.save();ctx.globalAlpha=fade;ctx.strokeStyle="#ffda51";ctx.lineWidth=2;ctx.beginPath();ctx.arc(tx,ty,start.radius*(1+3*(1-fade)),0,2*Math.PI);ctx.stroke();ctx.restore()}
   return;
  }
  if(g.arriving)return;
  const pos=dribblePosition(w,h,xAt,yAt,g.visualLane,g.time);
  ctx.save();ctx.fillStyle="rgba(24,52,25,.32)";ctx.beginPath();
  ctx.ellipse(pos.x,pos.ground,pos.radius*.9,pos.radius*.24,0,0,Math.PI*2);
  ctx.fill();ctx.restore();
  ball(ctx,pos.x,pos.y,pos.radius,g.time*6);
 }
 return {drawField,cones,drawBall};
})();
