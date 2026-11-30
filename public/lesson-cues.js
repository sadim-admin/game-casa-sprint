const LessonCues = (() => {
 function addGroup(container,count,kind){
  const group=document.createElement("span");group.className="cueGroup";container.append(group);
  for(let n=0;n<count;n++){
   const dot=document.createElement("i");dot.className=kind;group.append(dot);
  }
 }
 function show(q,ar){
  const box=document.getElementById("lessonCues");box.replaceChildren();box.hidden=true;
  const groups=q.kiteGroups,share=q.sharing;
  if(groups&&groups.groups<=5&&groups.groups*groups.per<=20){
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
 return {show};
})();
