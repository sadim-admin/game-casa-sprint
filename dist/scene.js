// Perspective positions are in screen fractions, with depth 0 at the horizon.
const Scene=(()=>{
 const canvas=document.getElementById("world"), c=canvas.getContext("2d",{alpha:false});
 const load=name=>{const im=new Image();im.src="art/"+name+".webp";return im};
 const bg=load("background"), stadium=load("stadium"), runners=[0,1,2,3].map(i=>load("runner"+i));
 const ready=Promise.all([bg,...runners].map(im=>im.decode()));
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
 function gate(x,y,s,num){
  c.save();c.translate(x,y);c.scale(s,s);
  // An ogee arcade and glazed tile band, with identical materials for each answer.
  c.fillStyle="#9c6446";c.beginPath();c.moveTo(-49,0);c.lineTo(-49,-112);c.lineTo(49,-112);c.lineTo(49,0);c.lineTo(38,0);c.lineTo(38,-43);c.bezierCurveTo(38,-59,12,-62,0,-79);c.bezierCurveTo(-12,-62,-38,-59,-38,-43);c.lineTo(-38,0);c.fill();
  c.fillStyle="#efc58a";c.beginPath();c.moveTo(-50,0);c.lineTo(-50,-116);c.lineTo(46,-116);c.lineTo(46,0);c.lineTo(39,0);c.lineTo(39,-44);c.bezierCurveTo(39,-61,12,-67,-1,-82);c.bezierCurveTo(-14,-66,-42,-60,-42,-44);c.lineTo(-42,0);c.fill();
  box(-52,-119,100,5,1,"#fce0a0");box(-48,-114,92,4,0,"#bc8653");box(-43,-109,83,29,5,"#093f43");c.strokeStyle="#f8d77f";c.lineWidth=2;c.strokeRect(-40,-106,77,23);
  c.fillStyle="#fff7d6";c.textAlign="center";c.textBaseline="middle";c.font="900 "+Math.max(22,16/s)+"px system-ui,sans-serif";c.fillText(num,-1,-94);
  for(const px of [-46,42]){box(px-3,-39,6,38,0,"#228477");for(let j=0;j<4;j++)diamond(px,-6-j*9,2.8,"#f7d17e");box(px-5,-3,10,3,0,"#f9da99")}
  c.restore();
 }
 function barrier(x,y,s,type){c.save();c.translate(x,y);c.scale(s,s);if(type==="jump"){
 box(-36,-30,72,19,2,"#e59d48");box(-34,-27,68,12,1,"#844a2b");for(let j=-30;j<30;j+=17)poly([[j,-26],[j+8,-26],[j+2,-16],[j-6,-16]],"#ffe4a0");box(-31,-12,6,12,1,"#493c38");box(25,-12,6,12,1,"#493c38")
 }else{for(let dx of [-42,39])box(dx,-83,4,83,1,"#675843");box(-43,-82,86,35,2,"#177e76");path([[-42,-76],[42,-76]],"#f6d78a",2);for(let dx=-29;dx<40;dx+=15)diamond(dx,-63,4,"#ffd469");for(let dx=-39;dx<40;dx+=9)poly([[dx,-48],[dx+8,-48],[dx+4,-41]],"#e6b150")}
 c.restore()}
 function pole(x,y,s){c.save();c.translate(x,y);c.scale(s,s);box(-3,-124,6,124,2,"#345354");box(-5,-5,10,5,1,"#627270");path([[0,-121],[0,-129],[11,-135],[21,-135]],"#314d4b",2.5);box(16,-136,11,4,1,"#f0c875");c.restore()}
 function paint(g){
  resize();if(!w||!h)return;const home=g.mode==="home",t=g.clock,trip=g.distance,prog=g.progress||0;
  c.save();if(g.shake>0)c.translate(Math.sin(g.shake*80)*3*g.shake,0);
  const zoom=1+.10*prog, bx=w*.482,by=h*.437,ground=h*.85;
  c.fillStyle="#83cbe9";c.fillRect(0,0,w,h);
  if(bg.complete&&bg.naturalWidth){c.drawImage(bg,bx*(1-zoom),by*(1-zoom),w*zoom,h*zoom)}
  const xAt=(lane,z)=>bx+lane*w*.304*z, yAt=z=>by+(ground-by)*z;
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
  const runnerX=home?bx:xAt(g.visualLane,1),feet=home?h*.724:ground,runnerH=h*(home?.31:.26),jump=Math.sin(Math.PI*g.jump)*h*.136, slide=Math.sin(Math.PI*g.slide);
  const drawRunner=()=>{const run=g.mode==="running";let idx=run?Math.floor(t*9)%4:0;const sprite=runners[idx];let rh=runnerH*(1-.42*slide);let rw=rh*(sprite.naturalWidth/(sprite.naturalHeight||1))*(1+.42*slide);
   c.fillStyle="rgba(70,46,48,"+(.25-.12*g.jump)+")";c.beginPath();c.ellipse(runnerX,feet-1,rh*.21,rh*.036,0,0,Math.PI*2);c.fill();
   if(sprite.complete&&sprite.naturalWidth){c.save();c.translate(runnerX,feet-jump);c.rotate((g.targetLane-g.visualLane)*.085);c.drawImage(sprite,-rw/2,-rh+(run?Math.sin(t*18)*1.3:0),rw,rh);c.restore()}};
  function drawEvent(){if(!g.event)return;const e=g.event, z=e.z; if(z<.02||z>1.55)return;
   if(e.type==="gate"){for(let i=0;i<3;i++)gate(xAt(i-1,z),yAt(z),w*.00283*z,e.options[i])}
   else barrier(xAt(e.lane,z),yAt(z),w*.0029*z,e.type);
  }
  if(!g.event||g.event.z<=1){drawEvent();drawRunner()}else{drawRunner();drawEvent()}
  if((g.mode==="results"||g.arriving)&&stadium.complete&&stadium.naturalWidth){
   c.globalAlpha=g.mode==="results"?1:Math.min(1,g.elapsedStep/3.2);c.drawImage(stadium,0,0,w,h);c.globalAlpha=1;
  }
  c.restore()
 }
 return{paint,ready};
})();
