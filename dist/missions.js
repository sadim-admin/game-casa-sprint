const NEW_MISSIONS = {
 corniche:{
  fr:{title:"La Corniche",line:"Les cerfs-volants",journey:"Mission 03",town:"Passerelle",stadium:"Plage",play:"Courir sur la corniche",choose:"Complète le calcul",lane:"Choisis le nombre manquant",ready:"La mer est en vue !",briefing:"Trouve les nombres manquants pour faire voler tes cerfs-volants.",arrival:"La plage est en vue",finished:"Promenade terminée",arrived:"Bienvenue sur la plage !",correct:"Réussites",again:"Rejouer sur la corniche",reward:"Cerfs-volants",goalText:"Fais voler trois cerfs-volants.",jump:"Saute par-dessus le banc",slide:"Glisse sous le ruban"},
  ar:{title:"الكورنيش",line:"الطائرات الورقية",journey:"المهمة ٠٣",town:"الجسر",stadium:"الشاطئ",play:"اركض على الكورنيش",choose:"أكمل العملية",lane:"اختر العدد الناقص",ready:"ها هو البحر!",briefing:"اختر الأعداد الناقصة لتُطلِق طائراتك الورقية.",arrival:"اقتربنا من الشاطئ",finished:"اكتملت الجولة",arrived:"أهلًا بك على الشاطئ!",correct:"إجابات صحيحة",again:"أعد جولة الكورنيش",reward:"طائرات ورقية",goalText:"أطلِق ثلاث طائرات ورقية.",jump:"اقفز فوق المقعد",slide:"انزلق تحت الشريط"}
 },
 port:{
  fr:{title:"Le Port",line:"Le dernier chargement",journey:"Mission 04",town:"Quai",stadium:"Navire",play:"Rejoindre le quai",choose:"Compte les caisses",lane:"Choisis le bon compte",ready:"Le bateau attend !",briefing:"Compte les caisses de chaque lot pour charger le bateau.",arrival:"Dernier appel sur le quai",finished:"Quai traversé",arrived:"Le bateau prend le large !",correct:"Lots chargés",again:"Rejouer au port",reward:"Lots",goalText:"Charge les lots de caisses sur le bateau.",jump:"Saute par-dessus les caisses",slide:"Glisse sous le cordage"},
  ar:{title:"الميناء",line:"الشحنة الأخيرة",journey:"المهمة ٠٤",town:"الرصيف",stadium:"السفينة",play:"توجّه إلى الرصيف",choose:"عدّ الصناديق",lane:"اختر العدد الصحيح",ready:"السفينة تنتظر!",briefing:"احسب عدد الصناديق في كل دفعة ليُحمَّلَ المركب.",arrival:"النداء الأخير على الرصيف",finished:"وصلت إلى السفينة",arrived:"حان وقت الإبحار!",correct:"دفعات محمّلة",again:"أعد جولة الميناء",reward:"دفعات",goalText:"احسب الصناديق وحمّل السفينة.",jump:"اقفز فوق الصناديق",slide:"انزلق تحت الحبل"}
 },
 market:{
  fr:{title:"Marché central",line:"Le compte est bon",journey:"Mission 05",town:"Étals",stadium:"Halle",play:"Entrer au marché",choose:"Calcule la monnaie",lane:"Choisis la monnaie à rendre",ready:"Ton panier est prêt !",briefing:"Calcule la monnaie à rendre pour remplir ton panier.",arrival:"Le dernier étal approche",finished:"Courses terminées",arrived:"Au bout du marché !",correct:"Achats",again:"Rejouer au marché",reward:"Achats",goalText:"Remplis ton panier en rendant la monnaie juste.",jump:"Saute par-dessus la cagette",slide:"Glisse sous l’auvent"},
  ar:{title:"السوق المركزي",line:"حساب المشتريات",journey:"المهمة ٠٥",town:"البسطات",stadium:"صالة السوق",play:"ادخل السوق",choose:"احسب الباقي",lane:"اختر المبلغ المتبقّي",ready:"سلّتك جاهزة!",briefing:"احسب المبلغ المتبقّي بعد كل عملية شراء لتملأ سلّتك.",arrival:"اقتربنا من آخر بسطة",finished:"اكتملت جولة التسوّق",arrived:"وصلت إلى نهاية السوق!",correct:"مشتريات",again:"أعد جولة السوق",reward:"مشتريات",goalText:"احسب الباقي واملأ سلّتك.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت المظلّة"}
 },
 park:{
  fr:{title:"Parc de la Ligue arabe",line:"Les allées s’illuminent",journey:"Mission 06",town:"Allée",stadium:"Jardin",play:"Entrer dans le parc",choose:"Complète la suite",lane:"Trouve le prochain nombre",ready:"Les lanternes t’attendent !",briefing:"Trouve le prochain nombre de chaque suite pour allumer les lanternes.",arrival:"Dernière allée du jardin",finished:"Jardin traversé",arrived:"Tu as traversé le parc !",correct:"Lanternes",again:"Rejouer au parc",reward:"Lanternes",goalText:"Allume les lanternes en complétant les suites.",jump:"Saute par-dessus le banc",slide:"Glisse sous la guirlande"},
  ar:{title:"حديقة الجامعة العربية",line:"أنوار الممرات",journey:"المهمة ٠٦",town:"الممرّ",stadium:"الحديقة",play:"ادخل الحديقة",choose:"أكمل المتتالية",lane:"اختر العدد التالي",ready:"الفوانيس تنتظرك!",briefing:"اكتشف العدد التالي في كل متتالية لتضيء الفوانيس.",arrival:"الممرّ الأخير في الحديقة",finished:"اكتملت جولة الحديقة",arrived:"عبرت الحديقة!",correct:"فوانيس",again:"أعد جولة الحديقة",reward:"فوانيس",goalText:"أكمل المتتاليات وأضئ الفوانيس.",jump:"اقفز فوق المقعد",slide:"انزلق تحت الزينة"}
 },
 station:{
  fr:{title:"Casa-Voyageurs",line:"Le train mystère",journey:"Mission 07",town:"Hall",stadium:"Quai",play:"Entrer en gare",choose:"Lis le tableau des départs",lane:"Choisis la bonne indication",ready:"Le train va entrer en gare !",briefing:"Lis les numéros de quai et les horaires pour trouver ton train.",arrival:"Le quai est en vue",finished:"Mission en gare terminée",arrived:"Le train est à quai !",correct:"Indices",again:"Rejouer en gare",reward:"Indices",goalText:"Rassemble les indices pour trouver le train.",jump:"Saute par-dessus les bagages",slide:"Glisse sous la banderole"},
  ar:{title:"الدار البيضاء المسافرون",line:"القطار الغامض",journey:"المهمة ٠٧",town:"البهو",stadium:"الرصيف",play:"ادخل المحطة",choose:"اقرأ لوحة المغادرة",lane:"اختر المعلومة الصحيحة",ready:"القطار يقترب!",briefing:"اقرأ أرقام الأرصفة ومواعيد الرحلات لتعثر على قطارك.",arrival:"اقتربنا من الرصيف",finished:"اكتملت مهمة المحطة",arrived:"وصل القطار إلى الرصيف!",correct:"أدلّة",again:"أعد جولة المحطة",reward:"أدلّة",goalText:"اجمع الأدلّة واعثر على قطارك.",jump:"اقفز فوق الحقائب",slide:"انزلق تحت اللافتة"}
 }
};

// All recorded questions have a stable ID. The route, order and distractors
// can vary on a replay without changing the meaning of a voice clip.
const CORNICHE_ROWS = [
 [[2,5],[4,9],[6,10],[3,8],[1,7]],
 [[8,15],[7,19],[9,17],[6,20],[8,13]],
 [[28,50],[36,70],[45,73],[19,42],[54,91]],
 [[3,18],[4,28],[6,54],[8,32],[7,56]],
 [[6,8,56],[8,7,72],[5,9,61],[4,8,50],[7,6,60]]
];
function kiteQuestion(level,i,ar) {
 const [a,b,total]=CORNICHE_ROWS[level-1][i];
 const prompt=ar?"ما العدد الناقص؟":"Quel nombre manque ?";
 if(level===5)return {
  prompt,expression:`(${a} × ${b}) + □ = ${total}`,answer:total-a*b,
  spoken:ar?`حاصل ضرب ${a} في ${b}، زائد أيّ عدد يساوي ${total}؟`:`${a} fois ${b}, plus combien, donne ${total} ?`};
 if(level===4)return {
  prompt,expression:`${a} × □ = ${b}`,answer:b/a,
  spoken:ar?`${a} ضرب أي عدد يساوي ${b}؟`:`${a} fois combien donne ${b} ?`};
 return {prompt,expression:`${a} + □ = ${b}`,answer:b-a,
  spoken:ar?`${a} زائد أيّ عدد يساوي ${b}؟`:`${a} plus combien donne ${b} ?`};
}

const PORT_ROWS = [
 [[2,2],[2,3],[3,3],[2,5],[2,4]], [[3,4],[4,4],[2,9],[5,3],[4,5]],
 [[4,10],[3,12],[5,8],[6,5],[4,12]], [[6,7],[7,8],[9,6],[8,8],[7,7]],
 [[6,8,6],[8,5,7],[9,6,8],[7,7,5],[5,9,7]]
];
function cargoQuestion(level,i,ar){
 const [stacks,per,unloaded=0]=PORT_ROWS[level-1][i];
 const grouped=level===1?Array(stacks).fill(per).join(" + "):`${stacks} × ${per}`;
 const expression=unloaded?`(${grouped}) − ${unloaded}`:grouped;
 const spoken=ar?`عدد الرصّات ${stacks}. في كل رصّة ${per}.`:`${stacks} piles de ${per} caisses.`;
 return {expression,answer:stacks*per-unloaded,stacks,per,
  prompt:ar?(unloaded?"كم صندوقًا بقي؟":"كم صندوقًا؟"):(unloaded?"Caisses restantes ?":"Combien de caisses ?"),
  spoken:spoken+" "+(ar?(unloaded?`نسحب ${unloaded}. كم بقي؟`:"كم صندوقًا بالمجموع؟"):
   (unloaded?`On en retire ${unloaded}. Combien en reste-t-il ?`:"Combien de caisses en tout ?"))};
}

const MARKET_ROWS = [
 [[10,7],[5,3],[10,4],[10,6],[5,1]], [[20,8],[20,13],[20,9],[20,14],[20,7]],
 [[50,27],[50,38],[100,64],[50,19],[100,55]], [[50,12,8],[50,16,7],[100,25,30],[50,14,11],[100,35,17]],
 [[100,3,12],[100,4,15],[100,6,9],[50,3,8],[100,5,13]]
];
function marketQuestion(level,i,ar){
 const [paid,a,b]=MARKET_ROWS[level-1][i];
 const cost=level===5?a*b:level===4?a+b:a;
 const price=level===5?`${a} × ${b}`:level===4?`${a} + ${b}`:String(a);
 const spokenPrice=ar?(level===5?`الثمن هو ${a} في ${b}`:level===4?`الثمن هو ${a} زائد ${b}`:`الثمن ${a}`):
   (level===5?`${a} articles à ${b} dirhams`:level===4?`Deux achats, ${a} et ${b} dirhams`:`Un achat à ${a} dirhams`);
 return {expression:`${paid} − ${level>=4?"("+price+")":price}`,answer:paid-cost,
  prompt:ar?"الباقي بالدرهم؟":"Monnaie à rendre en DH ?",
  spoken:ar?`${spokenPrice}. دفعتُ ${paid}. كم درهمًا أستردّ؟`:`${spokenPrice}. Je donne ${paid}. Quelle monnaie me rend-on ?`};
}

const PARK_ROWS = [
 [[1,1],[6,1],[2,2],[8,-1],[4,1]],
 [[3,3],[2,4],[18,-2],[5,3],[17,-3]],
 [[12,6],[40,-5],[15,8],[65,-7],[9,9]],
 [[3,2],[2,3],[64,.5],[5,2],[4,2]],
 [[2,2,1],[3,3,1],[5,2,2],[50,-3,-1],[40,-2,-2]]
];
function lanternQuestion(level,i,ar){
 const [start,step,growth=0]=PARK_ROWS[level-1][i];
 const terms=[start];
 const visible=level===5?4:3;
 for(let n=0;n<visible;n++){
  const last=terms[terms.length-1];
  terms.push(level===4?last*step:last+step+n*growth);
 }
 const answer=terms.pop();
 return {expression:[...terms,"□"].join(" · "),answer,
  prompt:ar?"ما العدد التالي؟":"Quel nombre vient ensuite ?",
  spoken:terms.join("، ")+(ar?"؛ ما العدد التالي؟":" ; quel nombre vient ensuite ?")};
}

const NEXT_PLATFORMS=[2,7,4,5,9];
const TIMETABLE_ROWS=[
 [[9,5,10],[10,10,5],[15,0,15],[8,20,10],[11,5,15]],
 [[14,35,20],[10,50,20],[8,40,30],[15,45,25],[12,25,30]],
 [[13,48,35],[7,45,50],[10,55,40],[16,18,48],[11,52,38]],
 [[14,40,30,5],[10,55,25,8],[9,30,45,7],[16,45,32,6],[11,50,38,12]]
];
function trainQuestion(level,i,ar) {
 if(level===1){
  const previous=NEXT_PLATFORMS[i];
  return {expression:`${previous} → □`,answer:previous+1,prompt:ar?"رقم الرصيف التالي؟":"Quel quai vient juste après ?",
   spoken:ar?`أنت على الرصيف رقم ${previous}. ما رقم الرصيف التالي؟`:`Tu es au quai ${previous}. Quel numéro vient juste après ?`};
 }
 const [hour,minute,wait,delay=0]=TIMETABLE_ROWS[level-2][i];
 const departure=hour*60+minute+wait;
 const displayClock=minutes=>Math.floor(minutes/60)+":"+String(minutes%60).padStart(2,"0");
 const from=displayClock(hour*60+minute), to=displayClock(departure);
 const prompt=ar?"كم دقيقة ننتظر؟":"Attente en minutes ?";
 const expression=`${from} → ${to}`+(delay?` + ${delay}′`:"");
 const verbalTime=(h,m)=>ar?(m?`${h} و${m} دقيقة`:`${h} تمامًا`):(m?`${h} heures ${m}`:`${h} heures`);
 const fromSpeech=verbalTime(hour,minute),toSpeech=verbalTime(Math.floor(departure/60),departure%60);
 const spoken=ar?`الساعة ${fromSpeech}. موعد القطار ${toSpeech}. ${delay?`يتأخر ${delay} دقائق. `:""}كم دقيقة ننتظر؟`:
  `Il est ${fromSpeech}. Départ à ${toSpeech}. ${delay?`${delay} minutes de retard. `:""}Combien de minutes d’attente ?`;
 return {expression,answer:wait+delay,prompt,spoken,
  solution:ar?`${wait+delay} د`:`${wait+delay} min`};
}

const QUESTION_BUILDERS = {
 corniche:kiteQuestion, port:cargoQuestion, market:marketQuestion, park:lanternQuestion, station:trainQuestion
};

function newMissionQuestions(stageId,level,lang){
 const make=QUESTION_BUILDERS[stageId];
 const questions=[];
 for(let i=0;i<5;i++){
  const q=make(level,i,lang==="ar");
  // Alternatives vary in both directions. Picking the median won't solve the quiz.
  const offsets=level<=2?[-3,-2,-1,1,2,3]:[-10,-5,-3,-2,-1,1,2,3,5,10];
  const distractors=shuffled(offsets).map(d=>q.answer+d).filter(n=>n>=0).slice(0,2);
  const solution=q.solution||(q.expression.includes("□")?q.expression.replace("□",String(q.answer)):q.expression+" = "+q.answer);
  questions.push({...q,solution,id:stageId+"-"+level+"abcde"[i],options:shuffled([q.answer,...distractors])});
 }
 return shuffled(questions);
}
