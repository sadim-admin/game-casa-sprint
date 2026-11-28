// Chapter two follows the same five numbered calculations at each level.
// Labels in the stage picker and the destination ticket refer to the same place.
Object.assign(NEW_MISSIONS, {
 habous: {
  fr: {title:"Les Habous",line:"La fresque des artisans",journey:"Mission 08",town:"Arcades",stadium:"Atelier",play:"Rejoindre l’atelier",choose:"Complète le motif",lane:"Choisis le nombre de carreaux manquants",ready:"La fresque prend forme !",briefing:"Aide l’artisan à terminer son zellige. Combien de carreaux manque-t-il ?",arrival:"L’atelier est en vue",finished:"Atelier des Habous",arrived:"La fresque est prête !",correct:"Motifs complétés",again:"Rejouer aux Habous",reward:"Motifs",goalText:"Complète les cinq motifs de la fresque.",jump:"Saute par-dessus la caisse",slide:"Glisse sous le ruban"},
  ar: {title:"حيّ الأحباس",line:"لوحة الزلّيج",journey:"المهمة ٠٨",town:"الأروقة",stadium:"الورشة",play:"توجّه إلى الورشة",choose:"أكمل الزخرفة",lane:"اختر عدد البلاطات الناقصة",ready:"حان وقت الزخرفة!",briefing:"ساعد الصانع على إتمام لوحة الزلّيج. كم بلاطةً تنقصها؟",arrival:"اقتربنا من الورشة",finished:"ورشة الأحباس",arrived:"لوحة الزلّيج جاهزة!",correct:"زخارف مكتملة",again:"أعد جولة الأحباس",reward:"زخارف",goalText:"أكمل الزخارف الخمس في لوحة الزلّيج.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت الشريط"}
 },
 hay: {
  fr: {title:"Hay Mohammadi",line:"Les tambours du quartier",journey:"Mission 09",town:"Ruelle",stadium:"Scène",play:"Suivre les tambours",choose:"Écoute le rythme",lane:"Choisis le total du rythme",ready:"Écoute les tambours !",briefing:"Écoute chaque série de frappes, puis compte aussi les coups de la fin.",arrival:"Les tambours se rassemblent",finished:"Concert du quartier",arrived:"Le concert peut commencer !",correct:"Rythmes trouvés",again:"Rejouer à Hay Mohammadi",reward:"Rythmes",goalText:"Recompose cinq rythmes du quartier.",jump:"Saute par-dessus la caisse",slide:"Glisse sous le ruban"},
  ar: {title:"الحيّ المحمدي",line:"إيقاعات الحيّ",journey:"المهمة ٠٩",town:"الزقاق",stadium:"المنصّة",play:"اتبع الطبول",choose:"استمع إلى الإيقاع",lane:"اختر مجموع النقرات أو نقاطها",ready:"اسمع صوت الطبول!",briefing:"استمع إلى مجموعات النقرات واحسب معها النقرات الأخيرة.",arrival:"اقتربنا من منصّة العزف",finished:"حفلة الحيّ",arrived:"حان وقت العزف!",correct:"إيقاعات صحيحة",again:"أعد جولة الحيّ المحمدي",reward:"إيقاعات",goalText:"اكتشف خمسة إيقاعات في الحيّ.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت الشريط"}
 },
 theatre: {
  fr: {title:"Le Grand Théâtre",line:"Les coulisses du théâtre",journey:"Mission 10",town:"Coulisses",stadium:"Salle",play:"Entrer au théâtre",choose:"Partage à parts égales",lane:"Choisis le nombre de rubans par costume",ready:"Le rideau va se lever !",briefing:"Garde les rubans du rideau. Partage les autres également entre les costumes.",arrival:"La représentation va commencer",finished:"Coulisses traversées",arrived:"Le rideau se lève !",correct:"Partages réussis",again:"Rejouer au théâtre",reward:"Partages",goalText:"Partage les rubans pour préparer le spectacle.",jump:"Saute par-dessus l’accessoire",slide:"Glisse sous le ruban"},
  ar: {title:"المسرح الكبير",line:"كواليس المسرح",journey:"المهمة ١٠",town:"الكواليس",stadium:"القاعة",play:"ادخل المسرح",choose:"وزّع بالتساوي",lane:"اختر عدد الأشرطة لكلّ زيّ",ready:"سيرتفع الستار!",briefing:"ضع أشرطة الستار جانبًا، ثم وزّع الباقي بالتساوي على أزياء العرض.",arrival:"سيبدأ العرض قريبًا",finished:"وصلت إلى قاعة المسرح",arrived:"ارتفع الستار!",correct:"توزيعات صحيحة",again:"أعد جولة المسرح",reward:"توزيعات",goalText:"جهّز أزياء العرض بتوزيع الأشرطة.",jump:"اقفز فوق قطعة الديكور",slide:"انزلق تحت الشريط"}
 },
 sindibad: {
  fr: {title:"Parc Sindibad",line:"La grande roue",journey:"Mission 11",town:"Entrée",stadium:"Grande roue",play:"Ouvrir le manège",choose:"À toi de calculer",lane:"Choisis le résultat de cette étape",ready:"Les passagers arrivent !",briefing:"Suis les mêmes passagers jusqu’à la grande roue. À chaque arrêt, choisis le bon résultat.",arrival:"Tout est prêt pour le départ",finished:"Tour de grande roue",arrived:"La grande roue démarre !",correct:"Étapes réussies",again:"Rejouer à Sindibad",reward:"Étapes",goalText:"Prépare le tour de grande roue en cinq étapes.",jump:"Saute par-dessus la caisse",slide:"Glisse sous le ruban"},
  ar: {title:"حديقة سندباد",line:"العجلة الكبيرة",journey:"المهمة ١١",town:"المدخل",stadium:"العجلة الكبيرة",play:"افتح أبواب اللعبة",choose:"جد النتيجة",lane:"اختر نتيجة هذه الخطوة",ready:"ها هم الركّاب!",briefing:"رافق الركّاب إلى العجلة الكبيرة. اختر النتيجة الصحيحة في كلّ خطوة.",arrival:"كلّ شيء جاهز للانطلاق",finished:"جولة في العجلة الكبيرة",arrived:"انطلقت العجلة الكبيرة!",correct:"خطوات صحيحة",again:"أعد جولة سندباد",reward:"خطوات",goalText:"جهّز رحلة العجلة الكبيرة في خمس خطوات.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت الشريط"}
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
function tileQuestion(level,i,ar){
 const [total,bluePer,greenPer,blueRows=1,greenRows=1]=ZELLIGE_MOTIFS[level-1][i];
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

// The fourth value is the point value of *each* audible beat, extra beats included.
// Every actual rhythm has at most twelve pulses, including its final extra beats.
const DRUM_PATTERNS = [
 [[2,3,1],[2,2,1],[2,2,2],[3,2,2],[2,4,2]],
 [[3,3,1],[2,4,3],[3,3,3],[2,3,2,2],[3,3,1,2]],
 [[2,3,1,3],[2,4,1,4],[3,2,2,6],[2,5,1,7],[3,3,3,8]],
 [[2,3,2,6],[3,2,3,7],[2,4,2,8],[3,3,2,8],[3,3,3,9]],
 [[3,2,1,12],[2,4,1,15],[3,3,1,16],[2,5,1,18],[3,3,3,24]]
];
function drumQuestion(level,i,ar){
 const [groups,hits,extra,unitValue=1]=DRUM_PATTERNS[level-1][i];
 const pulses=groups*hits+extra;
 const rhythm=level===1?Array(groups).fill(hits).join(" + ")+" + "+extra:`${groups} × ${hits} + ${extra}`;
 const prompt=unitValue===1?(ar?"كم نقرة تسمع؟":"Combien de frappes ?"):(ar?"كم نقطة للإيقاع؟":"Combien de points pour ce rythme ?");
 // A short first lesson names both groups explicitly. Later rounds describe
 // repetitions by count so the child can switch to multiplication.
 const speakPattern=i===0&&level===1
  ?(ar?"ثلاث نقرات، ثم ثلاث نقرات، ثم نقرة واحدة.":"Trois frappes, puis trois frappes, puis une dernière.")
  :(ar?`عدد المجموعات ${groups}. في كل مجموعة ${hits}. النقرات الإضافية عددها ${extra}.`:
    `${groups} séries de ${hits} frappes, puis ${extra} ${extra===1?"frappe":"frappes"}.`);
 const scoring=unitValue===1?"":(ar?` قيمة كل نقرة ${unitValue}.`:` Chaque frappe vaut ${unitValue} points.`);
 return {pattern:{groups,hits,extra,unitValue},expression:unitValue===1?rhythm:`(${rhythm}) × ${unitValue}`,
  answer:pulses*unitValue,prompt,spoken:speakPattern+scoring+" "+prompt};
}
Object.assign(LATE_QUESTION_BUILDERS,{hay:drumQuestion});

// [total ribbons, ribbons per curtain, number of costumes, curtains, ribbons for hats].
const THEATRE_RIBBONS = [
 [[10,2,2],[9,3,2],[8,2,3],[10,2,4],[10,2,2,2]],
 [[12,2,2],[16,4,3],[20,2,3],[18,3,4,2],[20,2,4,2]],
 [[36,6,5],[54,6,6],[72,12,5],[84,7,7,2],[96,8,9,3]],
 [[48,6,6,2],[63,7,7,3],[72,6,9,3],[81,4,8,2,9],[96,8,9,2,8]],
 [[96,8,8,3],[108,9,9,3],[128,12,10,3,2],[144,12,8,4,8],[180,15,12,4,12]]
];
function costumeQuestion(level,i,ar){
 const [total,perCurtain,costumes,curtains=1,hats=0]=THEATRE_RIBBONS[level-1][i];
 const reserved=curtains*perCurtain+hats;
 const deduction=(curtains===1?String(perCurtain):`${curtains} × ${perCurtain}`)+(hats?" − "+hats:"");
 const curtainLine=curtains===1
  ?(ar?`نحجز للستار ${perCurtain}.`:`On en garde ${perCurtain} pour le rideau.`)
  :(ar?`عدد الستائر ${curtains}. نحجز لكل ستار ${perCurtain}.`:`${curtains} rideaux prennent chacun ${perCurtain} rubans.`);
 const hatLine=hats?(ar?` ونحجز للقبعات ${hats}.`:` On en garde aussi ${hats} pour les chapeaux.`):"";
 return {ribbons:{total,curtains,perCurtain,hats,costumes},prompt:ar?"كم شريطًا لكلّ زيّ؟":"Rubans par costume ?",
  expression:`(${total} − ${deduction}) ÷ ${costumes}`,answer:(total-reserved)/costumes,
  spoken:ar?`عدد الأشرطة ${total}. ${curtainLine}${hatLine} نوزّع الباقي بالتساوي على ${costumes} من الأزياء. كم شريطًا لكلّ زيّ؟`:
   `${total} rubans. ${curtainLine}${hatLine} Le reste se partage entre ${costumes} costumes. Combien par costume ?`};
}
Object.assign(LATE_QUESTION_BUILDERS,{theatre:costumeQuestion});

// One row is one continuous trip. The first group enters, more passengers
// arrive, some leave, everyone is seated, and the child checks the free seats.
const WHEEL_TRIPS = [
 {groups:2,perGroup:3,boardGroups:1,boardSize:4,leaveGroups:1,leaveSize:2,cabins:2,seats:5},
 {groups:3,perGroup:4,boardGroups:1,boardSize:6,leaveGroups:1,leaveSize:3,cabins:3,seats:6},
 {groups:6,perGroup:8,boardGroups:1,boardSize:14,leaveGroups:1,leaveSize:6,cabins:7,seats:10},
 {groups:7,perGroup:9,boardGroups:3,boardSize:7,leaveGroups:3,leaveSize:4,cabins:9,seats:10},
 {groups:9,perGroup:8,guides:2,boardGroups:3,boardSize:12,leaveGroups:2,leaveSize:10,cabins:10,seats:12}
];
function wheelQuestion(level,i,ar){
 const trip=WHEEL_TRIPS[level-1];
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
