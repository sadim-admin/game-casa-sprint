// Chapter two follows the same five numbered calculations at each level.
// Labels in the stage picker and the destination ticket refer to the same place.
Object.assign(NEW_MISSIONS, {
 habous: {
  fr: {title:"Les Habous",line:"La fresque des artisans",journey:"Mission 08",town:"Arcades",stadium:"Atelier",play:"Rejoindre l’atelier",choose:"Complète le motif",lane:"Choisis le nombre de carreaux manquants",ready:"La fresque prend forme !",briefing:"Aide l’artisan à terminer son zellige. Combien de carreaux manque-t-il ?",arrival:"L’atelier est en vue",finished:"Atelier des Habous",arrived:"La fresque est prête !",correct:"Motifs complétés",again:"Rejouer aux Habous",reward:"Motifs",goalText:"Complète les cinq motifs de la fresque.",jump:"Saute par-dessus la caisse",slide:"Glisse sous le ruban"},
  ar: {title:"حيّ الأحباس",line:"لوحة الزلّيج",journey:"المهمة 08",town:"الأروقة",stadium:"الورشة",play:"توجّه إلى الورشة",choose:"أكمل الزخرفة",lane:"اختر عدد البلاطات الناقصة",ready:"حان وقت الزخرفة!",briefing:"ساعد الصانع على إتمام لوحة الزلّيج. كم بلاطةً تنقصها؟",arrival:"اقتربنا من الورشة",finished:"ورشة الأحباس",arrived:"لوحة الزلّيج جاهزة!",correct:"زخارف مكتملة",again:"أعد جولة الأحباس",reward:"زخارف",goalText:"أكمل الزخارف الخمس في لوحة الزلّيج.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت الشريط"}
 },
 sindibad: {
  fr: {title:"Parc Sindibad",line:"La grande roue",journey:"Mission 10",town:"Entrée",stadium:"Grande roue",play:"Ouvrir le manège",choose:"À toi de calculer",lane:"Choisis le résultat de cette étape",ready:"Les passagers arrivent !",briefing:"Suis les mêmes passagers jusqu’à la grande roue. À chaque arrêt, choisis le bon résultat.",arrival:"Tout est prêt pour le départ",finished:"Tour de grande roue",arrived:"La grande roue démarre !",correct:"Étapes réussies",again:"Rejouer à Sindibad",reward:"Étapes",goalText:"Prépare le tour de grande roue en cinq étapes.",jump:"Saute par-dessus la caisse",slide:"Glisse sous le ruban"},
  ar: {title:"حديقة سندباد",line:"العجلة الكبيرة",journey:"المهمة 10",town:"المدخل",stadium:"العجلة الكبيرة",play:"افتح أبواب اللعبة",choose:"جد النتيجة",lane:"اختر نتيجة هذه الخطوة",ready:"ها هم الركّاب!",briefing:"رافق الركّاب إلى العجلة الكبيرة. اختر النتيجة الصحيحة في كلّ خطوة.",arrival:"كلّ شيء جاهز للانطلاق",finished:"جولة في العجلة الكبيرة",arrived:"انطلقت العجلة الكبيرة!",correct:"خطوات صحيحة",again:"أعد جولة سندباد",reward:"خطوات",goalText:"جهّز رحلة العجلة الكبيرة في خمس خطوات.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت الشريط"}
 }
});

// [complete pattern, blue tiles per row, green tiles per row, blue rows, green rows].
// A missing multiplier means the artisan has laid out the tiles as a single row.
const ZELLIGE_MOTIFS = [
 [[9,3,2],[7,2,2],[8,2,3],[10,3,4],[10,2,2,2]],
 [[12,4,3],[15,6,4],[16,4,5],[18,3,5,2],[20,3,4,2,2]],
 [[30,10,8],[42,14,9],[50,12,17],[72,9,18,3],[96,12,8,3,4]],
 [[36,4,6,3],[48,6,3,4,2],[54,5,4,6,3],[63,7,3,5,5],[72,8,5,6,3]],
 [[84,9,4,5,6],[96,8,6,7,5],[108,12,7,6,4],[120,9,8,8,5],[144,12,9,7,6]]
];
function tileQuestion(level,i,ar,replay){
 const [base,bluePer,greenPer,blueRows=1,greenRows=1]=ZELLIGE_MOTIFS[level-1][i];
 const total=base+(replay&&i===0?1:0);
 const tileTerm=(rows,per)=>rows===1?String(per):`(${rows} × ${per})`;
 const amount=(rows,per)=>rows===1?String(per):(ar?`${rows} في ${per}`:`${rows} fois ${per}`);
 const blue=blueRows*bluePer, green=greenRows*greenPer;
 return {
  tiles:{total,blue,green,blueRows,greenRows,bluePer,greenPer},
  expression:tileTerm(blueRows,bluePer)+" + "+tileTerm(greenRows,greenPer)+" + □ = "+total,
  answer:total-blue-green,
  prompt:ar?"كم بلاطة صفراء؟":"Combien de carreaux jaunes ?",
  spoken:ar?`مجموع بلاطات الزخرفة ${total}. عدد البلاطات الزرقاء ${amount(blueRows,bluePer)}، والخضراء ${amount(greenRows,greenPer)}. كم بلاطة صفراء نحتاج؟`:
   `Il faut ${total} carreaux. Pour les bleus, ${amount(blueRows,bluePer)}. Pour les verts, ${amount(greenRows,greenPer)}. Combien de jaunes ?`
 };
}
Object.assign(LATE_QUESTION_BUILDERS,{habous:tileQuestion});

// One row is one continuous trip. The first group enters, more passengers
// arrive, some leave, everyone is seated, and the child checks the free seats.
const WHEEL_TRIPS = [
 {groups:2,perGroup:3,boardGroups:1,boardSize:4,leaveGroups:1,leaveSize:2,cabins:2,seats:5},
 {groups:3,perGroup:4,boardGroups:1,boardSize:6,leaveGroups:1,leaveSize:3,cabins:3,seats:6},
 {groups:6,perGroup:8,boardGroups:1,boardSize:14,leaveGroups:1,leaveSize:6,cabins:7,seats:10},
 {groups:7,perGroup:9,boardGroups:3,boardSize:7,leaveGroups:3,leaveSize:4,cabins:9,seats:10},
 {groups:9,perGroup:8,guides:2,boardGroups:3,boardSize:12,leaveGroups:2,leaveSize:10,cabins:10,seats:12}
];
// Alternate passenger counts keep the five stops linked and each cabin share integral.
const REPLAY_WHEEL_TRIPS=[
 {perGroup:2,boardSize:5,leaveSize:3},{perGroup:3,boardSize:9,leaveSize:6},
 {perGroup:7,boardSize:20,leaveSize:13},{perGroup:9,boardSize:9,leaveSize:6},
 {perGroup:8,boardSize:14,leaveSize:13}
];
function wheelQuestion(level,i,ar,replay){
 const trip=replay?{...WHEEL_TRIPS[level-1],...REPLAY_WHEEL_TRIPS[level-1]}:WHEEL_TRIPS[level-1];
 const {groups,perGroup,guides=0,boardGroups,boardSize,leaveGroups,leaveSize,cabins,seats}=trip;
 const first=groups*perGroup+guides;
 const boarded=first+boardGroups*boardSize;
 const riders=boarded-leaveGroups*leaveSize;
 const inCabin=riders/cabins;
 // Labels describe operations in everyday language. Only the correction
 // reveals the mathematical expression that models the story.
 const card=(fr,arabic)=>ar?arabic:fr;
 const askCount=card("Combien de passagers ?","كم راكبًا؟");
 const pack=(statement,ask,expression,answer,before,after,countCabins)=>({
  prompt:ask,cardText:statement,spoken:statement+" "+ask,expression,answer,
  passengers:before,passengersAfter:after,cabins:countCabins,
  solution:expression+" = "+answer
 });
 switch(i){
  case 0:{
   const statement=card(
    `${groups} groupes de ${perGroup} enfants arrivent.${guides?" Deux guides les accompagnent.":""}`,
    `تصل مجموعات من الأطفال. عدد المجموعات ${groups}، وفي كل مجموعة ${perGroup}.${guides?" ومعهم مرشدان.":""}`);
   return pack(statement,askCount,`${groups} × ${perGroup}`+(guides?" + "+guides:""),first,0,first,0);
  }
  case 1:{
   const extra=boardGroups===1?String(boardSize):`${boardGroups} × ${boardSize}`;
   const statement=boardGroups===1
    ?card(`Ils sont ${first}. Encore ${boardSize} passagers les rejoignent.`,`عدد الركّاب ${first}. ينضمّ إليهم ${boardSize} آخرون.`)
    :card(`Ils sont ${first}. Encore ${boardGroups} groupes de ${boardSize} les rejoignent.`,`عدد الركّاب ${first}. تنضمّ إليهم ${boardGroups} مجموعات، في كلّ منها ${boardSize}.`);
   return pack(statement,askCount,`${first} + ${extra}`,boarded,first,boarded,0);
  }
  case 2:{
   const fewer=leaveGroups===1?String(leaveSize):`${leaveGroups} × ${leaveSize}`;
   const statement=leaveGroups===1
    ?card(`Ils sont ${boarded}. ${leaveSize} quittent la file.`,`عدد الركّاب ${boarded}. يغادر الصفّ منهم ${leaveSize}.`)
    :card(`Ils sont ${boarded}. ${leaveGroups} groupes de ${leaveSize} quittent la file.`,`عدد الركّاب ${boarded}. تغادر الصفّ مجموعات عددها ${leaveGroups}، وفي كلّ منها ${leaveSize}.`);
   return pack(statement,card("Combien restent ?","كم بقي من الركّاب؟"),`${boarded} − ${fewer}`,riders,boarded,riders,0);
  }
  case 3:{
   const statement=card(`${riders} passagers se répartissent également dans ${cabins} nacelles.`,
    `يتوزّع الركّاب بالتساوي. عددهم ${riders}، وعدد المقصورات ${cabins}.`);
   return pack(statement,card("Combien par nacelle ?","كم راكبًا في كلّ مقصورة؟"),`${riders} ÷ ${cabins}`,inCabin,riders,riders,cabins);
  }
  case 4:{
   const statement=card(`${cabins} nacelles de ${seats} places. Dans chacune, ${inCabin} places sont occupées.`,
    `عدد المقصورات ${cabins}. في كلّ واحدة ${seats} ${seats>10?"مقعدًا":"مقاعد"}، والمشغول منها ${inCabin}.`);
   return pack(statement,card("Places libres en tout ?","كم مقعدًا فارغًا في المجموع؟"),
    `${cabins} × (${seats} − ${inCabin})`,cabins*(seats-inCabin),riders,riders,cabins);
  }
 }
}
Object.assign(LATE_QUESTION_BUILDERS,{sindibad:wheelQuestion});
