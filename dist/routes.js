// Artwork, obstacles and collectible scenery for the Casablanca routes.
const Routes = (() => {
 const styles = {
  corniche: {sky:"#79c9e6",ground:"#d3b58e",accent:"#197c96",rail:"#fff3cf",jump:"bench",dodge:"beacon"},
  port: {sky:"#85c8df",ground:"#ac9f86",accent:"#cb643c",rail:"#ffdd96",jump:"crates",dodge:"cargo"},
  market: {sky:"#e1ba85",ground:"#bc946e",accent:"#b73d45",rail:"#ffe6b2",jump:"produce",dodge:"stall"},
  park: {sky:"#8986b9",ground:"#978779",accent:"#24806f",rail:"#fee49a",jump:"bench",dodge:"planter"},
  station: {sky:"#b6c7cc",ground:"#b0a798",accent:"#225c85",rail:"#ffeea1",jump:"case",dodge:"luggage"},
  habous: {sky:"#86bcdc",ground:"#cf9972",accent:"#186f86",rail:"#f7ce87",jump:"crates",dodge:"tiles"},
  hay: {sky:"#83bfda",ground:"#c98868",accent:"#c45c2a",rail:"#f6ba54",jump:"crates",dodge:"mail"},
  "atelier-velos": {destination:"sidi-moumen-atelier",sky:"#8acddf",ground:"#c58659",accent:"#167977",rail:"#edc680",jump:"crates",dodge:"cycle"},
  "jardin-partage": {destination:"anfa-potager",sky:"#86c6de",ground:"#ba9c73",accent:"#387d50",rail:"#e9bf71",jump:"bench",dodge:"planter"},
  sindibad: {sky:"#db9db7",ground:"#c08478",accent:"#288d92",rail:"#ffdf80",jump:"crates",dodge:"kiosk"}
 };
 const flowerColors = ["#efb9a1","#f5d770","#d3b9df","#fcf0d6","#f5a2a5"];
 const plates = new Map();
 const colors = ["#ffb43e","#de5342","#27a393","#4268aa","#ab669d"];
 function plateFor(id){
  if(!plates.has(id)){
   const image=new Image();
   image.src="art/"+id+".webp";
   plates.set(id,image);
  }
  return plates.get(id);
 }
 function polygon(ctx,fill,points){
  ctx.fillStyle=fill;ctx.beginPath();
  points.forEach(([x,y],i)=>{if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});
  ctx.closePath();ctx.fill();
 }
 function stroke(ctx,ink,width,points){
  ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.beginPath();
  points.forEach(([x,y],i)=>{if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});
  ctx.stroke();
 }
 function rect(ctx,fill,x,y,w,h,r=0){
  ctx.fillStyle=fill;
  if(!r){ctx.fillRect(x,y,w,h);return}
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
 }
 function oval(ctx,fill,x,y,rx,ry){
  ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
 }
 function kite(ctx,x,y,size,index,time){
  ctx.save();ctx.translate(x,y);ctx.rotate(-.18+.09*Math.sin(time*1.7+index));ctx.scale(size,size);
  const tail=Math.sin(time*2+index)*.28;
  stroke(ctx,"#ffedc8",.055,[[0,1],[tail,1.35],[-tail,1.7],[tail*.6,2.05]]);
  for(const [py,px] of [[1.4,tail],[1.8,-tail*.65]]){
   polygon(ctx,"#ffd478",[[px-.19,py-.07],[px+.19,py+.07],[px+.18,py-.08],[px-.19,py+.07]]);
  }
  polygon(ctx,colors[index%colors.length],[[0,-.86],[.81,-.03],[0,1.07],[-.81,-.03]]);
  polygon(ctx,"#fff0bf",[[0,-.86],[0,.04],[-.81,-.03]]);
  polygon(ctx,"#1c7180",[[0,.04],[0,1.07],[.81,-.03]]);
  stroke(ctx,"#173e4b",.045,[[0,-.86],[.81,-.03],[0,1.07],[-.81,-.03],[0,-.86]]);
  ctx.restore();
 }
 function drawKites(ctx,w,h,g,age){
  const count=Math.min(g.correct,3);
  for(let i=0;i<count;i++){
   const release=i===count-1&&g.correct<=3?Math.min(1,age/1.45):1;
   const x=w*([.16,.80,.30][i]+.025*Math.sin(g.clock*.9+i)-.05*(1-release));
   const y=h*([.27,.25,.32][i]+.15*(1-release)+.010*Math.sin(g.clock*1.4+i));
   ctx.save();ctx.globalAlpha=.5;stroke(ctx,"#fef6d7",Math.max(.7,w*.0017),[[x,y],[x-w*.055,y+h*.10],[x-w*.15,h*.49]]);ctx.restore();
   kite(ctx,x,y,w*.042,i,g.clock);
  }
 }
 function container(ctx,x,y,unit,index){
  const hue=colors[index%colors.length];
  rect(ctx,hue,x,y,unit*1.5,unit);
  polygon(ctx,"#0003",[[x+unit*1.5,y],[x+unit*1.71,y-unit*.14],[x+unit*1.71,y+unit*.86],[x+unit*1.5,y+unit]]);
  polygon(ctx,"#f8dba5",[[x,y],[x+unit*.22,y-unit*.14],[x+unit*1.71,y-unit*.14],[x+unit*1.5,y]]);
  for(let i=1;i<6;i++)rect(ctx,"#ffffff45",x+unit*i*.22,y+unit*.10,unit*.048,unit*.80);
 }
 function drawCargo(ctx,w,h,g,age){
  // Match the real deck on the left and the overhead beam in the harbour painting.
  const count=Math.min(5,g.correct), unit=w*.026, reach=Math.min(1,age/1.55);
  let hookX=w*.72, hookY=h*.255;
  for(let i=0;i<count;i++){
   const column=i%3,row=Math.floor(i/3);
   const px=w*(.128+column*.049),dy=h*(.239+column*.017);
   const py=dy-unit*(row+1);
   let x=px,y=py;
   if(i===count-1&&age<1.55){
    x=w*.72+(px-w*.72)*reach;
    y=h*.33+(py-h*.33)*reach-Math.sin(Math.PI*reach)*h*.094;
    hookX=x+unit*.75;hookY=y;
   }
   container(ctx,x,y,unit,i);
  }
  const beamY=h*(.09+.06*hookX/w);
  rect(ctx,"#8c6035",hookX-unit*.44,beamY,unit*.88,unit*.35);
  stroke(ctx,"#65523e",Math.max(1,w*.0025),[[hookX,beamY+unit*.25],[hookX,hookY]]);
  stroke(ctx,"#d3a24a",Math.max(1,w*.003),[[hookX,hookY],[hookX+unit*.16,hookY+unit*.2],[hookX+unit*.32,hookY]]);
 }
 function fruit(ctx,x,y,r,index){
  const skin=["#ff9d2c","#bd4235","#e7b633","#b96b94","#69a153"][index%5];
  oval(ctx,skin,x,y,r,r*.93);oval(ctx,"#fff6c785",x-r*.35,y-r*.33,r*.22,r*.15);
  stroke(ctx,"#715032",r*.14,[[x,y-r*.62],[x+r*.21,y-r*1.2]]);oval(ctx,"#38774a",x+r*.35,y-r*.95,r*.32,r*.13);
 }
 function drawBasket(ctx,w,h,g,age){
  const u=Math.min(w*.0028,h*.0016),cx=w*.865,cy=h*.366,count=Math.min(g.correct,5);
  ctx.save();ctx.translate(cx,cy);ctx.scale(u,u);
  ctx.strokeStyle="#704027";ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,-10,22,18,0,Math.PI,2*Math.PI);ctx.stroke();
  const slots=[[-13,-7],[11,-7],[0,-17],[-14,-20],[14,-19]];
  for(let i=0;i<count;i++){
   let [x,y]=slots[i];
   if(i===count-1&&age<1){const p=age;x-=46*(1-p);y-=38*(1-p)+Math.sin(p*Math.PI)*14}
   fruit(ctx,x,y,9.5,i);
  }
  polygon(ctx,"#b3763f",[[-31,-6],[31,-6],[24,16],[-23,16]]);
  polygon(ctx,"#f6bf69",[[-32,-8],[32,-8],[30,-3],[-31,-3]]);
  for(const y of [2,8,13])stroke(ctx,"#e2a455",1.8,[[-24,y],[24,y]]);
  for(let x=-20;x<23;x+=8)stroke(ctx,"#70462788",1.4,[[x,-3],[x*.77,15]]);
  ctx.restore();
 }
 function lamp(ctx,x,y,size,on,pulse){
  if(on){
   const r=size*(2.5+.35*pulse);
   const glow=ctx.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,"#fff588db");glow.addColorStop(.35,"#ffca5980");glow.addColorStop(1,"#ffbb3d00");
   rect(ctx,glow,x-r,y-r,2*r,2*r);
  }
  polygon(ctx,"#31534e",[[x,y-1.5*size],[x+.8*size,y-.65*size],[x+.55*size,y+.8*size],[x,y+1.14*size],[x-.55*size,y+.8*size],[x-.8*size,y-.65*size]]);
  polygon(ctx,on?"#ffe899":"#7a9a98",[[x-.53*size,y-.54*size],[x+.53*size,y-.54*size],[x+.35*size,y+.63*size],[x-.35*size,y+.63*size]]);
  stroke(ctx,"#9d784b",size*.10,[[x,y-.6*size],[x,y+.72*size]]);
 }
 function drawLanterns(ctx,w,h,g,age){
  const a=w*.035, b=w*.965;
  const points=Array.from({length:19},(_,i)=>{const t=i/18;return [a+(b-a)*t,h*(.265+t*.015+.09*Math.sin(Math.PI*t))]});
  stroke(ctx,"#293e47",Math.max(1,w*.003),points);
  for(let i=0;i<5;i++){
   const [x,y]=points[2+i*3];const size=w*.022;
   stroke(ctx,"#333e40",Math.max(1,w*.002),[[x,y],[x,y+size]]);
   lamp(ctx,x,y+2.2*size,size,i<g.correct,i===g.correct-1?Math.max(0,1-age):0);
  }
 }
 function drawStationLayers(ctx,w,h,base,zoom,pivotX,g){
  const empty=plateFor("station-empty"),train=plateFor("station-train");
  if(!empty.complete||!train.complete||!empty.naturalWidth||!train.naturalWidth)return false;
  // These coordinates correspond to the train and columns in the 816x1450
  // plate. The train follows its rail towards the camera and stops at the quay.
  const bw=816,bh=1450,elapsed=g.mode==="results"?4.5:(g.elapsedStep||0);
  const approach=g.arriving||g.mode==="results"?Math.min(1,elapsed/3.35):0;
  ctx.save();ctx.translate(w*pivotX*(1-zoom),h*.43*(1-zoom));ctx.scale(w*zoom/bw,h*zoom/bh);
  ctx.drawImage(empty,0,0,bw,bh);
  if(approach>0){
   const ease=approach*approach*(3-2*approach);
   const scale=.035+.965*ease, vx=bw*.46,vy=bh*.48;
   ctx.drawImage(train,vx*(1-scale),vy+(599-vy)*scale,305*scale,153*scale);
   // Stone pillars on the platform stand in front of the railway siding.
   for(const [x,width] of [[105,28],[204,16],[258,12],[287,8],[304,7]]){
    ctx.drawImage(empty,x,595,width,170,x,595,width,170);
   }
   if(approach>.92){
    ctx.globalAlpha=(approach-.92)/.08;ctx.drawImage(base,0,0,bw,bh);
   }
  }
  ctx.restore();return true;
 }
 function drawDeparture(ctx,w,h,g,age){
  // The platform on the left holds the train. At the finale the camera
  // turns towards its nose; the five lamps on the board indicate collected clues.
  const bx=w*.71,by=h*.325;
  const mid=bx+w*.095;
  stroke(ctx,"#776d59",Math.max(1,w*.004),[[mid,by-h*.045],[mid,by]]);
  rect(ctx,"#bba36a",bx-w*.003,by-w*.003,w*.196,w*.054,w*.008);
  rect(ctx,"#25444b",bx,by,w*.19,w*.048,w*.008);
  for(let i=0;i<5;i++){const r=w*.010;oval(ctx,i<g.correct?"#ffc955":"#60746c",bx+w*(.022+i*.035),by+w*.024,r,r)}
 }
 function drawMosaic(ctx,w,h,g,age){
  // Mask the unlaid segments on the artisan's actual eight-point tile panel.
  const cx=w*.488,cy=h*.333,rx=w*.070,ry=h*.042;
  ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);
  for(let i=0;i<5;i++){
   const from=-Math.PI/2+i*Math.PI*2/5,to=from+Math.PI*2/5;
   ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,1,from,to);ctx.closePath();
   if(i>=g.correct){ctx.fillStyle="#a77b49";ctx.fill();ctx.lineWidth=.045;ctx.strokeStyle="#c9a778";ctx.stroke()}
   else if(i===g.correct-1&&age<.8){ctx.fillStyle="rgba(255,233,152,"+(.75*(1-age/.8))+")";ctx.fill()}
  }
  ctx.restore();
 }
 function envelope(ctx,x,y,size){
  rect(ctx,"#956a36",x-size*.51,y-size*.33,size*1.02,size*.68,size*.07);
  rect(ctx,"#fff1bf",x-size*.47,y-size*.29,size*.94,size*.57,size*.04);
  stroke(ctx,"#bb8b52",size*.04,[[x-size*.44,y-size*.24],[x,y+size*.04],[x+size*.44,y-size*.24]]);
 }
 function mailbox(ctx,x,y,scale,delivered){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  rect(ctx,"#30595c",-3,-31,6,31,1);
  rect(ctx,"#bb8027",-15,-55,30,32,4);
  rect(ctx,"#f6c443",-15,-56,28,30,4);
  rect(ctx,"#344c4b",-11,-49,20,4,1);
  if(delivered)envelope(ctx,0,-39,14);
  ctx.restore();
 }
 function drawDeliveries(ctx,w,h,g,age){
  for(let i=0;i<5;i++){
   const x=w*(i%2?.85:.15),y=h*(.46+Math.floor(i/2)*.043);
   mailbox(ctx,x,y,w*(.0014+Math.floor(i/2)*.00015),i<g.correct);
   if(i===g.correct-1&&age<.8){
    const t=age/.8;
    envelope(ctx,w*.5+(x-w*.5)*t,h*.58+(y-h*.58)*t-h*.075*Math.sin(t*Math.PI),w*.063*(1-t*.55));
   }
  }
 }
 function bicycle(ctx,x,y,scale,color){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  for(const axle of [-19,19]){
   ctx.beginPath();ctx.arc(axle,-11,11,0,2*Math.PI);ctx.strokeStyle="#253f47";ctx.lineWidth=3;ctx.stroke();
   for(let i=0;i<4;i++){
    const dx=10*Math.cos(i*Math.PI/4),dy=10*Math.sin(i*Math.PI/4);
    stroke(ctx,"#c3c6ab",.8,[[axle-dx,-11-dy],[axle+dx,-11+dy]]);
   }
  }
  stroke(ctx,color,3.2,[[-19,-11],[-8,-24],[0,-11],[-19,-11]]);
  stroke(ctx,color,3.2,[[0,-11],[12,-25],[-8,-24]]);
  stroke(ctx,"#24464a",2.2,[[19,-11],[11,-29],[16,-31]]);
  stroke(ctx,"#263a3d",2.8,[[-10,-28],[-7,-22]]);
  stroke(ctx,"#653f29",3.2,[[-16,-28],[-6,-28]]);
  ctx.restore();
 }
 function drawRepairs(ctx,w,h,g,age){
  for(let i=0;i<5;i++){
   const x=w*(i%2?.84:.16),y=h*(.47+Math.floor(i/2)*.049);
   const scale=w*(.0018+.00018*Math.floor(i/2));
   stroke(ctx,"#42615c",2.6,[[x-12*scale,y],[x-12*scale,y-10*scale],[x+12*scale,y-10*scale],[x+12*scale,y]]);
   if(i<g.correct){
    const travel=i===g.correct-1?Math.max(0,1-age/.7):0;
    bicycle(ctx,x+travel*w*.10,y,scale,colors[i]);
   }
  }
 }
 function drawGarden(ctx,w,h,g,age){
  for(let i=0;i<5;i++){
   const x=w*(i%2?.82:.18),y=h*(.45+Math.floor(i/2)*.052);
   const size=w*(.071+Math.floor(i/2)*.009);
   rect(ctx,"#9b5b37",x-size*.55,y,size*1.1,size*.35,size*.05);
   rect(ctx,"#694b30",x-size*.53,y-size*.05,size*1.06,size*.15,size*.035);
   if(i>=g.correct)continue;
   const grown=i===g.correct-1?Math.min(1,.12+age/.65):1;
   for(let j=-1;j<=1;j++){
    const px=x+j*size*.32,top=y-size*(j===0?.69:.49)*grown;
    stroke(ctx,"#386e3e",size*.067,[[px,y],[px,top]]);
    oval(ctx,"#539347",px-size*.08,top+size*.09*grown,size*.12*grown,size*.06*grown);
    oval(ctx,"#82b757",px+size*.07,top,size*.11*grown,size*.07*grown);
    const radius=size*.095*grown;
    for(let k=0;k<5;k++){
     const angle=k*Math.PI*2/5-Math.PI/2;
     oval(ctx,flowerColors[i],px+Math.cos(angle)*radius,top+Math.sin(angle)*radius,radius*.73,radius*.76);
    }
    oval(ctx,"#ffbc4f",px,top,radius*.59,radius*.59);
   }
  }
 }
 function passenger(ctx,x,y,unit,i){
  oval(ctx,["#976545","#c38a5d","#8b5742","#c89968"][i%4],x,y-unit*.78,unit*.32,unit*.33);
  rect(ctx,colors[i%5],x-unit*.44,y-unit*.4,unit*.88,unit*.66,unit*.15);
 }
 function drawBoarding(ctx,w,h,g){
  const count=g.passengers??0;
  if(!count)return;
  const unit=Math.min(w*.027,h*.014);
  const x=w*.80,y=h*.326;
  if(count>10){
   rect(ctx,"#244944ed",x-unit*3,y-unit*1.3,unit*6,unit*2.2,unit*.48);
   passenger(ctx,x-unit*1.85,y+unit*.26,unit,0);
   ctx.textAlign="center";ctx.font="bold "+Math.round(unit*1.15)+"px system-ui";ctx.fillStyle="#ffe7a5";
   ctx.fillText("× "+number(count),x+unit*.58,y+unit*.23);
   return;
  }
  const cols=Math.min(5,count),rows=Math.ceil(count/5);
  rect(ctx,"#244944ed",x-(cols+.8)*unit*.55,y-unit,unit*(cols+.8)*1.1,unit*(rows*1.4+1.15),unit*.5);
  for(let i=0;i<count;i++)passenger(ctx,x+(i%5-(cols-1)/2)*unit*1.08,y+(Math.floor(i/5)*1.37+.15)*unit,unit,i);
  ctx.textAlign="center";ctx.font="bold "+Math.round(unit*.98)+"px system-ui";ctx.fillStyle="#ffe7a5";
  ctx.fillText(number(count),x,y+unit*(rows*1.38+.02));
 }
 function drawWheel(ctx,w,h,g){
  const empty=plateFor("sindibad-clear"),car=plateFor("sindibad-gondola"),front=plateFor("sindibad-front");
  if(![empty,car,front].every(im=>im.complete&&im.naturalWidth))return false;
  ctx.drawImage(empty,0,0,w,h);
  const bw=816,bh=1450,cx=193,cy=306,count=16;
  const elapsed=g.mode==="results"?4.5:g.arriving?g.elapsedStep:0;
  const angle=.22*Math.max(0,elapsed-.25)+.019*Math.max(0,elapsed-.25)**2;
  const point=(a,r)=>[cx+r*(176*Math.cos(a)+35*Math.sin(a)),cy+r*210*Math.sin(a)];
  ctx.save();ctx.scale(w/bw,h/bh);
  for(const r of [.16,.86,1]){
   const points=Array.from({length:65},(_,i)=>point(i*Math.PI/32,r));
   stroke(ctx,r===1?"#f7bd5f":"#aa584e",r===1?5:2.8,points);
  }
  for(let i=0;i<count;i++){
   const a=angle+i*Math.PI*2/count,tip=point(a,1),next=point(a+Math.PI/count,.86);
   stroke(ctx,i%2?"#a8525b":"#ed9661",2.9,[[cx,cy],tip,next]);
   oval(ctx,"#ffe892",tip[0],tip[1],3.5,3.5);
  }
  oval(ctx,"#37898b",cx,cy,18,19);oval(ctx,"#ffd27a",cx,cy,11,12);
  for(let i=0;i<count;i++){
   const [x,y]=point(angle+i*2*Math.PI/count,1);
   ctx.drawImage(car,x-21,y-1,42,48);
   if(g.boarded&&i<g.cabins){
    const aboard=g.passengers/g.cabins;
    for(let k=0;k<aboard;k++)passenger(ctx,x+(k%3-1)*7,y+23+Math.floor(k/3)*4,5,i+k);
   }
  }
  ctx.drawImage(front,0,0,415,650);ctx.restore();
  return true;
 }
 const illustrators={corniche:drawKites,port:drawCargo,market:drawBasket,park:drawLanterns,station:drawDeparture,
  habous:drawMosaic,hay:drawDeliveries,"atelier-velos":drawRepairs,"jardin-partage":drawGarden,sindibad:drawBoarding};
 function drawCountingPiles(ctx,w,h,e){
  if(e?.type!=="gate"||e.resolved||!Number.isInteger(e.stacks)||!Number.isInteger(e.per))return;
  if(e.stacks<1||e.stacks>5||e.per<1||e.per>5)return;
  const size=Math.min(w*.039,h*.017),gap=size*.40,padding=size*.54;
  const innerWidth=size*e.stacks+gap*(e.stacks-1),left=(w-innerWidth)/2,bottom=h*.379;
  rect(ctx,"#133f3aeb",left-padding,bottom-size*e.per-padding,innerWidth+2*padding,size*e.per+2*padding,size*.45);
  for(let column=0;column<e.stacks;column++){
   for(let row=0;row<e.per;row++){
    const x=left+column*(size+gap),y=bottom-(row+1)*size;
    rect(ctx,"#edbf78",x+1,y+1,size-2,size-2,1);
    stroke(ctx,"#85592f",Math.max(.8,size*.1),[[x+size*.22,y+size*.74],[x+size*.78,y+size*.21]]);
   }
  }
 }
 function drawTrackEdges(ctx,w,xAt,yAt,id,style,trip){
  const phase=(trip*.38)%1;
  for(let i=6;i>=0;i--){
   const depth=1.9/(1.5+i-phase);
   if(depth>1.3)continue;
   const side=id==="port"?-1:1;
   const x=xAt(side*1.84,depth),y=yAt(depth);
   const u=w*.0023*depth;
   ctx.save();ctx.translate(x,y);ctx.scale(u,u);
   if(id==="corniche"||id==="port"){
    oval(ctx,"#534a454d",1,1,8,2);
    rect(ctx,style.accent,-5,-17,10,17,2);rect(ctx,"#f4c86c",-6,-15,12,4,1);
    rect(ctx,"#294f58",-7,-2,14,3,1);
   }else if(id==="station"){
    polygon(ctx,"#f4ce80b0",[[-4,0],[5,0],[4,-13],[-4,-13]]);
   }else{
    const foliage=id==="market"?"#57904c":"#436849";
    rect(ctx,"#ac7658",-6,-9,12,9,2);
    oval(ctx,foliage,0,-12,8,7);oval(ctx,"#b5bc76",-2,-15,3,3);
   }
   ctx.restore();
  }
 }
 function drawScenery(ctx,w,h,xAt,yAt,g){
  const id=g.stageId,style=styles[id],im=plateFor(id);
  const destination=style.destination?plateFor(style.destination):null;
  let zoom=1+.07*(g.progress||0),pivotX=.5;
  if(im.complete&&im.naturalWidth){
   if(id==="station"&&(g.arriving||g.mode==="results")){
    const elapsed=g.mode==="results"?1:Math.min(1,(g.elapsedStep||0)/3.5);
    const ease=elapsed*elapsed*(3-2*elapsed);
    zoom+=ease*.56;pivotX-=ease*.46;
   }
   if(["habous","hay","sindibad","atelier-velos","jardin-partage"].includes(id)&&g.arriving){
    const end=g.mode==="results"?1:Math.min(1,g.elapsedStep/3.4);
    zoom+=end*end*(3-2*end)*.35;
    if(id==="sindibad")pivotX=.27;
   }
   const stationLayers=id==="station"&&g.mode!=="home"&&drawStationLayers(ctx,w,h,im,zoom,pivotX,g);
   if(!stationLayers){
    ctx.save();ctx.translate(w*pivotX*(1-zoom),h*.43*(1-zoom));ctx.scale(zoom,zoom);
    if(!(id==="sindibad"&&g.mode!=="home"&&drawWheel(ctx,w,h,g)))ctx.drawImage(im,0,0,w,h);
    if(destination?.complete&&destination.naturalWidth&&g.progress>.57){
     // The second half of each run takes place at its destination.
     const t=Math.min(1,(g.progress-.57)/.12);
     ctx.globalAlpha=t*t*(3-2*t);
     ctx.drawImage(destination,0,0,w,h);
    }
    ctx.restore();
   }
  }else{
   const sky=ctx.createLinearGradient(0,0,0,h*.44);
   sky.addColorStop(0,style.sky);sky.addColorStop(1,"#ffe8bc");
   rect(ctx,sky,0,0,w,h*.44);rect(ctx,style.ground,0,h*.44,w,h*.56);
  }
  if(g.mode==="home")return;
  drawTrackEdges(ctx,w,xAt,yAt,id,style,g.distance);
  // Road studs originate near the horizon, sliding towards the camera.
  const phase=(g.distance*.64)%1;
  for(let row=0;row<15;row++){
   const z=2.04/(16-row-phase);
   if(z>1.48)continue;
   for(const lane of [-.5,.5]){
    const front=z+.12*z*z, thickness=Math.max(.7,w*.007*z);
    stroke(ctx,"#fff4c9ad",thickness,[[xAt(lane,z),yAt(z)],[xAt(lane,front),yAt(front)]]);
   }
  }
  const age=g.rewardAt==null?Infinity:Math.max(0,g.time-g.rewardAt);
  ctx.save();
  if(id==="habous"){
   ctx.translate(w*pivotX*(1-zoom),h*.43*(1-zoom));ctx.scale(zoom,zoom);
  }
  illustrators[id](ctx,w,h,g,age);ctx.restore();
  if(id==="port")drawCountingPiles(ctx,w,h,g.event);
 }
 function crate(ctx,x,y,width,height){
  rect(ctx,"#80522f",x,y,width,height,2);rect(ctx,"#be8b4e",x+2,y+2,width-4,height-4,1);
  for(let i=1;i<4;i++)stroke(ctx,"#82552f",1.6,[[x+width*i/4,y+4],[x+width*i/4,y+height-4]]);
  stroke(ctx,"#e1b97b",3.6,[[x+4,y+height-4],[x+width-4,y+4]]);
  for(const px of [x+3,x+width-3]){oval(ctx,"#6c563b",px,y+3,1,1);oval(ctx,"#6c563b",px,y+height-3,1,1)}
 }
 function seaBeacon(ctx){
  rect(ctx,"#546764",-24,-10,48,10,3);rect(ctx,"#efdfbf",-15,-63,30,54,6);
  for(const y of [-56,-31])rect(ctx,"#da6654",-15,y,30,9);
  polygon(ctx,"#257687",[[-20,-62],[0,-76],[20,-62]]);
  oval(ctx,"#ffdd83",0,-57,5,3);
 }
 function bag(ctx,x,y,w,h,ink){
  rect(ctx,"#444746",x+w*.3,y-5,w*.41,8,2);
  rect(ctx,ink,x,y,w,h,4);
  rect(ctx,"#ffda8d",x+w*.22,y,w*.08,h);rect(ctx,"#ffda8d",x+w*.72,y,w*.08,h);
  for(const p of [.18,.82])oval(ctx,"#363e3c",x+w*p,y+h,3,3);
 }
 function drawJump(ctx,style){
  switch(style.jump){
   case "bench":
    rect(ctx,"#3c5c58",-31,-11,5,11);rect(ctx,"#3c5c58",26,-11,5,11);
    rect(ctx,"#8f623a",-38,-23,76,12,2);rect(ctx,"#e8bb78",-38,-24,76,5,2);break;
   case "crates":
    crate(ctx,-35,-22,32,22);crate(ctx,0,-25,36,25);break;
   case "produce":for(let i=0;i<4;i++)fruit(ctx,-24+i*16,-20,8,i);crate(ctx,-35,-18,70,18);break;
   case "case":bag(ctx,-34,-26,68,23,"#276e78");break;
  }
 }
 function drawBlock(ctx,id,style){
  switch(style?.dodge){
   case "beacon":seaBeacon(ctx);break;
   case "cargo":container(ctx,-38,-49,45,1);container(ctx,-29,-77,26,3);break;
   case "stall":
    crate(ctx,-30,-45,60,41);for(let i=0;i<4;i++)fruit(ctx,-20+i*13,-48,8,i);rect(ctx,"#5c513f",-28,-78,4,38);rect(ctx,"#5c513f",24,-78,4,38);
    polygon(ctx,"#c64a40",[[-37,-70],[-27,-84],[27,-84],[37,-70]]);
    for(let x=-28;x<=22;x+=17)rect(ctx,"#ffe5a7",x,-77,7,9);break;
   case "planter":
    for(let i=-2;i<=2;i++){const fy=-47-Math.cos(i)*11;stroke(ctx,"#458354",3,[[i*12,-32],[i*13,fy]]);oval(ctx,"#6e9f51",i*13,fy,12,10);oval(ctx,i%2?"#ef9977":"#ffd16d",i*13+3,fy-7,5,4)}
    polygon(ctx,"#b26845",[[-33,-34],[33,-34],[24,-2],[-25,-2]]);rect(ctx,"#de9c68",-36,-36,72,7,2);break;
   case "luggage":bag(ctx,-32,-39,65,35,"#47767d");bag(ctx,-18,-70,42,28,"#af6344");break;
   case "tiles":
    crate(ctx,-33,-43,66,42);rect(ctx,"#bf994e",-30,-65,60,30,2);
    for(let i=0;i<5;i++)polygon(ctx,i%2?"#247e78":"#315e95",[[-27+i*11,-49],[-21+i*11,-59],[-15+i*11,-49],[-21+i*11,-40]]);break;
   case "mail":mailbox(ctx,0,0,1.55,true);break;
   case "cycle":
    rect(ctx,"#546d67",-34,-7,68,7,2);bicycle(ctx,0,-6,1.12,"#e5aa3f");break;
   case "kiosk":
    rect(ctx,"#229088",-28,-55,56,50,3);rect(ctx,"#eed69a",-21,-48,42,19,2);
    polygon(ctx,"#d7614e",[[-37,-54],[0,-82],[36,-54]]);rect(ctx,"#efbc64",-36,-55,72,6,1);break;
   default:
    if(id==="stadium"){
     rect(ctx,"#224e55",-31,-52,62,48,6);
     for(let x=-22;x<=22;x+=11)stroke(ctx,"#6ca39d",2,[[x,-47],[x,-9]]);
     rect(ctx,"#eab25a",-35,-55,70,7,2);oval(ctx,"#263c39",-21,-2,5,5);oval(ctx,"#263c39",21,-2,5,5);
    }else{crate(ctx,-32,-44,64,44);crate(ctx,-22,-72,45,27)}
  }
 }
 function drawObstacle(ctx,id,type,x,y,scale,runnerHeight){
  const style=styles[id];ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  if(type==="slide"){
   const hem=-runnerHeight*.68/scale,top=hem-25;
   stroke(ctx,"#62706a",1.3,[[-180,top-16],[-46,top+1],[46,top+1],[180,top-16]]);
   if(id==="port"){
    stroke(ctx,"#6b4a2c",6,[[-50,hem-6],[0,hem],[50,hem-6]]);
    for(let x=-48;x<48;x+=8){const sag=6-Math.abs(x)*.12;stroke(ctx,"#f0ca81",2.2,[[x,hem-7+sag],[x+4,hem-4+sag]])}
   }else if(id==="park"){
    stroke(ctx,"#445744",2,[[-50,top],[0,top+5],[50,top]]);
    for(let i=-2;i<=2;i++)lamp(ctx,i*19,top+12-Math.abs(i),5.6,true,0);
   }else if(id==="market"){
    polygon(ctx,"#964941",[[-43,top-9],[42,top-9],[54,hem-5],[-54,hem-5]]);
    for(let i=0;i<7;i++){
     const x=-42+i*12,front=-54+i*15;
     polygon(ctx,i%2?"#ffe1a6":style.accent,[[x,top-9],[x+12,top-9],[front+16,hem-5],[front,hem-5]]);
     rect(ctx,i%2?"#eac38f":"#a23a39",front,hem-6,16,7,2);
    }
   }else{
    polygon(ctx,style.accent,[[-50,top],[50,top],[45,hem-5],[-48,hem-5]]);
    stroke(ctx,"#ffe7a2",2,[[-48,top+3],[47,top+3]]);
    for(let i=-43;i<=41;i+=12)polygon(ctx,"#ffe4a3",[[i,hem-7],[i+10,hem-7],[i+5,hem]]);
   }
  }else{
   oval(ctx,"#302b263b",2,-1,type==="dodge"?34:38,5);
   if(type==="dodge")drawBlock(ctx,id,style);else drawJump(ctx,style);
  }
  ctx.restore();
 }
 function drawFinale(ctx,w,h,g){
  if(!g.arriving&&g.mode!=="results")return;
  if(!g.correct||g.mode==="results")return;
  const elapsed=g.elapsedStep||0;
  ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,elapsed*2,4.5-elapsed));
  for(let i=0;i<28;i++){
   const x=((i*71)%97)/97*w+Math.sin(i+elapsed*2)*w*.025;
   const y=(-.15+((i*83)%71)/71*.53+elapsed*.17)*h;
   ctx.save();ctx.translate(x,y);ctx.rotate(elapsed*2+i);
   rect(ctx,colors[i%5],0,0,w*.008,w*.018,1);ctx.restore();
  }
  ctx.restore();
 }
 return {has:id=>Object.hasOwn(styles,id),drawScenery,drawObstacle,drawFinale};
})();
