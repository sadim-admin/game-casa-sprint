const NEW_MISSIONS = {
 corniche:{
  fr:{title:"La Corniche",line:"Les cerfs-volants",journey:"Mission 03",town:"Passerelle",stadium:"Plage",play:"Courir sur la corniche",choose:"Complète le calcul",lane:"Choisis le nombre manquant",ready:"La mer est en vue !",briefing:"Trouve les nombres manquants pour faire voler tes cerfs-volants.",arrival:"La plage est en vue",finished:"Promenade terminée",arrived:"Bienvenue sur la plage !",correct:"Réussites",again:"Rejouer sur la corniche",reward:"Cerfs-volants",goalText:"Fais voler trois cerfs-volants.",jump:"Saute par-dessus le banc",slide:"Glisse sous le ruban"},
  ar:{title:"الكورنيش",line:"الطائرات الورقية",journey:"المهمة 03",town:"الجسر",stadium:"الشاطئ",play:"اركض على الكورنيش",choose:"أكمل العملية",lane:"اختر العدد الناقص",ready:"ها هو البحر!",briefing:"اختر الأعداد الناقصة لتُطلِق طائراتك الورقية.",arrival:"اقتربنا من الشاطئ",finished:"اكتملت الجولة",arrived:"أهلًا بك على الشاطئ!",correct:"إجابات صحيحة",again:"أعد جولة الكورنيش",reward:"طائرات ورقية",goalText:"أطلِق ثلاث طائرات ورقية.",jump:"اقفز فوق المقعد",slide:"انزلق تحت الشريط"}
 },
 port:{
  fr:{title:"Le Port",line:"Le dernier chargement",journey:"Mission 04",town:"Quai",stadium:"Navire",play:"Rejoindre le quai",choose:"Compte les caisses",lane:"Choisis le bon compte",ready:"Le bateau attend !",briefing:"Compte les caisses de chaque lot pour charger le bateau.",arrival:"Dernier appel sur le quai",finished:"Quai traversé",arrived:"Le bateau prend le large !",correct:"Lots chargés",again:"Rejouer au port",reward:"Lots",goalText:"Charge les lots de caisses sur le bateau.",jump:"Saute par-dessus les caisses",slide:"Glisse sous le cordage"},
  ar:{title:"الميناء",line:"الشحنة الأخيرة",journey:"المهمة 04",town:"الرصيف",stadium:"السفينة",play:"توجّه إلى الرصيف",choose:"عدّ الصناديق",lane:"اختر العدد الصحيح",ready:"السفينة تنتظر!",briefing:"احسب عدد الصناديق في كل دفعة ليُحمَّلَ المركب.",arrival:"النداء الأخير على الرصيف",finished:"وصلت إلى السفينة",arrived:"حان وقت الإبحار!",correct:"دفعات محمّلة",again:"أعد جولة الميناء",reward:"دفعات",goalText:"احسب الصناديق وحمّل السفينة.",jump:"اقفز فوق الصناديق",slide:"انزلق تحت الحبل"}
 },
 market:{
  fr:{title:"Marché central",line:"Le compte est bon",journey:"Mission 05",town:"Étals",stadium:"Halle",play:"Entrer au marché",choose:"Calcule la monnaie",lane:"Choisis la monnaie à rendre",ready:"Ton panier est prêt !",briefing:"Calcule la monnaie à rendre pour remplir ton panier.",arrival:"Le dernier étal approche",finished:"Courses terminées",arrived:"Au bout du marché !",correct:"Achats",again:"Rejouer au marché",reward:"Achats",goalText:"Remplis ton panier en rendant la monnaie juste.",jump:"Saute par-dessus la cagette",slide:"Glisse sous l’auvent"},
  ar:{title:"السوق المركزي",line:"حساب المشتريات",journey:"المهمة 05",town:"البسطات",stadium:"صالة السوق",play:"ادخل السوق",choose:"احسب الباقي",lane:"اختر المبلغ المتبقّي",ready:"سلّتك جاهزة!",briefing:"احسب المبلغ المتبقّي بعد كل عملية شراء لتملأ سلّتك.",arrival:"اقتربنا من آخر بسطة",finished:"اكتملت جولة التسوّق",arrived:"وصلت إلى نهاية السوق!",correct:"مشتريات",again:"أعد جولة السوق",reward:"مشتريات",goalText:"احسب الباقي واملأ سلّتك.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت المظلّة"}
 },
 park:{
  fr:{title:"Parc de la Ligue arabe",line:"Les allées s’illuminent",journey:"Mission 06",town:"Allée",stadium:"Jardin",play:"Entrer dans le parc",choose:"Complète la suite",lane:"Trouve le nombre caché",ready:"Les lanternes t’attendent !",briefing:"Trouve le nombre caché dans chaque suite pour allumer les lanternes.",arrival:"Dernière allée du jardin",finished:"Jardin traversé",arrived:"Tu as traversé le parc !",correct:"Lanternes",again:"Rejouer au parc",reward:"Lanternes",goalText:"Allume les lanternes en complétant les suites.",jump:"Saute par-dessus le banc",slide:"Glisse sous la guirlande"},
  ar:{title:"حديقة الجامعة العربية",line:"أنوار الممرات",journey:"المهمة 06",town:"الممرّ",stadium:"الحديقة",play:"ادخل الحديقة",choose:"أكمل المتتالية",lane:"اختر العدد المخفي",ready:"الفوانيس تنتظرك!",briefing:"اكتشف العدد المخفي في كل متتالية لتضيء الفوانيس.",arrival:"الممرّ الأخير في الحديقة",finished:"اكتملت جولة الحديقة",arrived:"عبرت الحديقة!",correct:"فوانيس",again:"أعد جولة الحديقة",reward:"فوانيس",goalText:"أكمل المتتاليات وأضئ الفوانيس.",jump:"اقفز فوق المقعد",slide:"انزلق تحت الزينة"}
 },
 station:{
  fr:{title:"Casa-Voyageurs",line:"Le train mystère",journey:"Mission 07",town:"Hall",stadium:"Quai",play:"Entrer en gare",choose:"Lis le tableau des départs",lane:"Choisis la bonne indication",ready:"Le train va entrer en gare !",briefing:"Lis les numéros de quai et les horaires pour trouver ton train.",arrival:"Le quai est en vue",finished:"Mission en gare terminée",arrived:"Le train est à quai !",correct:"Indices",again:"Rejouer en gare",reward:"Indices",goalText:"Rassemble les indices pour trouver le train.",jump:"Saute par-dessus les bagages",slide:"Glisse sous la banderole"},
  ar:{title:"الدار البيضاء المسافرون",line:"القطار الغامض",journey:"المهمة 07",town:"البهو",stadium:"الرصيف",play:"ادخل المحطة",choose:"اقرأ لوحة المغادرة",lane:"اختر المعلومة الصحيحة",ready:"القطار يقترب!",briefing:"اقرأ أرقام الأرصفة ومواعيد الرحلات لتعثر على قطارك.",arrival:"اقتربنا من الرصيف",finished:"اكتملت مهمة المحطة",arrived:"وصل القطار إلى الرصيف!",correct:"أدلّة",again:"أعد جولة المحطة",reward:"أدلّة",goalText:"اجمع الأدلّة واعثر على قطارك.",jump:"اقفز فوق الحقائب",slide:"انزلق تحت اللافتة"}
 }
};

// The Corniche and Port builders can reuse these recorded questions by ID.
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

const MARKET_BASKETS = [
 // A pair of equal prices recalls the piles at the port. Each final basket
 // uses a repeated price before the pattern-finding mission in the park.
 [[10,[2,2]], [10,[2,3]], [10,[3,4]], [10,[2,2,3]], [10,[3,3,2]]],
 [[10,[3,3]], [20,[5,7]], [20,[8,5]], [20,[3,3,8]], [20,[4,4,7]]],
 [[50,[10,10]], [50,[12,17]], [50,[18,24]], [100,[15,15,24]], [100,[18,18,37]]],
 [[50,[8],3,'market-5d'], [100,[12],3,'market-5a'], [100,[15],4,'market-5b'], [100,[7,9],5], [100,[8,11],7]],
 [[100,[13],5,'market-5e'], [100,[9,5],6], [150,[12,17],8], [200,[17,28],9], [200,[24,13,13],7]]
];
function marketQuestion(level,i,ar,replay){
 const [original,prices,quantity,recorded]=MARKET_BASKETS[level-1][i];
 const paid=original+(replay&&i===0?5:0);
 const [first,...extras]=prices;
 const cost=(quantity||1)*first+extras.reduce((sum,price)=>sum+price,0);
 const parts=[quantity?`${quantity} × ${first}`:String(first),...extras];
 const expression=`${paid} − (${parts.join(" + ")})`;
 let spoken;
 if(recorded){
  spoken=ar?`الثمن هو ${quantity} في ${first}. دفعتُ ${paid}. كم درهمًا أستردّ؟`:
    `${quantity} articles à ${first} dirhams. Je donne ${paid}. Quelle monnaie me rend-on ?`;
 }else if(quantity){
  const rest=extras.join(ar?" و":" et ");
  spoken=ar?`أشتري ${quantity} تفاحات. ثمن الواحدة ${first} درهمًا. وأضيف مشترياتٍ ثمنها ${rest}. أدفع ${paid}. كم أستردّ؟`:
    `${quantity} pommes à ${first} dirhams chacune. J'ajoute ${extras.length===1?"un achat à":"deux achats à"} ${rest} dirhams. Je donne ${paid}. Combien me rend-on ?`;
 }else{
  const fruits=ar?[`التفاحة ${first}`,`والإجاصة ${extras[0]}`,...(extras.length===2?[`والتينة ${extras[1]}`]:[])]:
    [`une pomme à ${first}`,`une poire à ${extras[0]}`,...(extras.length===2?[`une figue à ${extras[1]}`]:[])];
  spoken=ar?`أسعار الفواكه بالدرهم. ${fruits.join("، ")}. أدفع ${paid}. كم أستردّ؟`:
    `Au marché, ${fruits.join(", ")} dirhams. Je donne ${paid}. Combien me rend-on ?`;
 }
 return {voiceId:recorded||"market-p"+level+"abcde"[i],expression,answer:paid-cost,
  prompt:ar?"الباقي بالدرهم؟":"Monnaie à rendre en DH ?",spoken};
}

const PARK_PATTERNS = [
 // [numbers on the lanterns, position of the unlit lantern]
 [[[2,4,6,8],2], [[1,3,5,7,9],2], [[10,8,6,4,2],2], [[9,7,5,3,1],1], [[10,7,4,1],1]],
 [[[4,8,12,16,20],2], [[3,6,9,12,15],1], [[2,6,10,14,18],1], [[20,16,12,8,4],2], [[19,15,11,7,3],1]],
 [[[10,20,30,40,50],2], [[8,16,24,32,40],1], [[13,24,35,46,57],2], [[92,78,64,50,36],2], [[87,71,55,39,23],1]],
 [[[2,4,8,16,32],2], [[3,9,27,81],2], [[5,10,20,40,80],1], [[96,48,24,12,6],2], [[81,27,9,3,1],1]],
 [[[2,4,7,11,16],3], [[3,6,10,15,21],2], [[2,4,8,14,22],2], [[40,38,34,28,20],2], [[50,47,42,35,26,15],1]]
];
function lanternQuestion(level,i,ar){
 const [numbers,gap]=PARK_PATTERNS[level-1][i];
 const line=numbers.map((n,j)=>j===gap?"□":n);
 const reading=line.map(n=>n==="□"?(ar?"عدد مخفي":"un nombre caché"):n);
 return {voiceId:"park-p"+level+"abcde"[i],expression:line.join(" · "),answer:numbers[gap],
  prompt:ar?"ما العدد المخفي؟":"Quel nombre est caché ?",
  spoken:ar?`${reading.join("، ")}. ما العدد المخفي؟`:`${reading.join(", ")}. Quel nombre est caché ?`,
  solution:numbers.join(" · ")};
}

const PLATFORM_WALKS = [
 [2,3,-1], [3,4,-2], [7,-3,2], [4,3,-2,4], [9,-4,2,-5]
];
// Hour, minute, scheduled wait, minutes per delay, number of delays,
// minutes already spent waiting. Delay/elapsed time are given to the child.
const TIMETABLES = [
 [[9,0,10,2], [10,4,6,3], [11,3,10,4], [8,4,12,5], [9,2,13,5]],
 [[9,15,25,5], [14,40,30,5,1,0,"station-5a"], [10,55,25,8,1,0,"station-5b"], [16,45,32,6,1,0,"station-5d"], [11,50,38,12,1,0,"station-5e"]],
 [[9,45,30,5,2], [8,48,27,3,4], [11,54,33,4,5], [14,42,43,6,5], [16,49,46,7,6]],
 [[10,55,35,5,3], [14,48,44,5,4], [11,51,53,7,4], [15,46,72,6,5,4], [16,43,83,7,6,8]]
];
function trainQuestion(level,i,ar) {
 const newId="station-p"+level+"abcde"[i];
 if(level===1){
  const [start,...moves]=PLATFORM_WALKS[i];
  const path=moves.map(move=>(move>0?"+ ":"− ")+Math.abs(move)).join(" ");
  const directions=moves.map(move=>ar?(move>0?"أضف ":"اطرح ")+Math.abs(move):
    (move>0?"avance de ":"recule de ")+Math.abs(move));
  return {voiceId:newId,expression:start+" "+path,answer:start+moves.reduce((a,b)=>a+b,0),
   prompt:ar?"إلى أي رصيف تصل؟":"À quel quai arrives-tu ?",
   spoken:ar?`ابدأ من الرصيف رقم ${start}. ${directions.join("، ثمّ ")}. ما رقم رصيفك الآن؟`:
    `Pars du quai ${start}. ${directions.join(", puis ")}. À quel quai arrives-tu ?`};
 }
 const [hour,minute,wait,delay,repeats=1,elapsed=0,recorded]=TIMETABLES[level-2][i];
 const departure=hour*60+minute+wait;
 const clock=minutes=>Math.floor(minutes/60)+":"+String(minutes%60).padStart(2,"0");
 const sayTime=(h,m)=>ar?(m?`${h} و${m} دقيقة`:`${h} تمامًا`):(m?`${h} heures ${m}`:`${h} heures`);
 const from=sayTime(hour,minute),to=sayTime(Math.floor(departure/60),departure%60);
 const scheduled=clock(hour*60+minute)+" → "+clock(departure);
 const extension=repeats>1?`${repeats} × ${delay}′`:`${delay}′`;
 const expression=scheduled+" + "+extension+(elapsed?` − ${elapsed}′`:"");
 const answer=wait+repeats*delay-elapsed;
 const prompt=ar?"كم دقيقة ننتظر؟":"Attente en minutes ?";
 let spoken;
 if(recorded){
  spoken=ar?`الساعة ${from}. موعد القطار ${to}. يتأخر ${delay} دقائق. كم دقيقة ننتظر؟`:
    `Il est ${from}. Départ à ${to}. ${delay} minutes de retard. Combien de minutes d’attente ?`;
 }else{
  const delayText=ar?(repeats===1?`التأخير بالدقائق: ${delay}.`:
    `عدد التأخيرات ${repeats}. مدة كل تأخير بالدقائق: ${delay}.`):
    (repeats===1?`${delay} minutes de retard.`:`${repeats} retards de ${delay} minutes chacun.`);
  const elapsedText=elapsed?(ar?` انتظرتُ ${elapsed} دقائق.`:` J'ai déjà attendu ${elapsed} minutes.`):"";
  spoken=ar?`الساعة ${from}. موعد القطار ${to}. ${delayText}${elapsedText} كم دقيقة بقيت؟`:
    `Il est ${from}. Départ prévu à ${to}. ${delayText}${elapsedText} Combien reste-t-il de minutes ?`;
 }
 return {voiceId:recorded||newId,expression,answer,prompt,spoken,
  solution:ar?`${answer} د`:`${answer} min`};
}

const LATE_QUESTION_BUILDERS = {market:marketQuestion,park:lanternQuestion,station:trainQuestion};
function newMissionQuestions(stageId,level,lang,replay=false){
 const make=LATE_QUESTION_BUILDERS[stageId]||EARLY_QUESTION_BUILDERS[stageId];
 const ceiling=[10,20,100,Infinity,Infinity][level-1];
 const offsets=level<=2?[-3,-2,-1,1,2,3]:[-10,-5,-3,-2,-1,1,2,3,5,10];
 return Array.from("abcde",(letter,i)=>{
  const q=make(level,i,lang==="ar",replay);
  // All three postal candidates are real addresses on the same side of the street.
  const steps=q.postalDoor?[-6,-4,-2,2,4,6]:offsets;
  const minimum=q.postalDoor?1:0;
  const distractors=shuffled(steps).map(d=>q.answer+d)
   .filter(n=>n>=minimum&&n<=ceiling).slice(0,2);
  const id=(q.postalDoor?"facteur":stageId)+"-"+level+letter;
  const solution=q.solution||(q.expression.includes("□")?q.expression.replace("□",String(q.answer)):q.expression+" = "+q.answer);
  const changed=replay&&(stageId==="sindibad"||stageId==="jardin-partage"||i===0);
  const revised=stageId==="jardin-partage"&&level===2&&[1,2,4].includes(i);
  const voiceId=changed?id+"-replay":revised?id+"-revised":q.voiceId||id;
  return {...q,id,voiceId,solution,options:shuffled([q.answer,...distractors])};
 });
}
