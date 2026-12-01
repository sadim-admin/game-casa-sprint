// The first seven stops teach one operation at a time before the transfer at Casa-Voyageurs.
const OPERATION_INTRO_IDS={corniche:"corniche-line-go",park:"park-line-go",station:"station-line-go"};
Object.assign(NEW_MISSIONS.corniche.fr,{choose:"Compte les cerfs-volants",lane:"Choisis le total",briefing:"Compte les cerfs-volants dans chaque groupe pour les faire décoller.",goalText:"Compte les cerfs-volants par groupes pour les faire décoller."});
Object.assign(NEW_MISSIONS.corniche.ar,{choose:"عُدَّ الطائرات الورقية",lane:"اختر المجموع",briefing:"عُدَّ الطائرات الورقية في كل مجموعة لتُطلقها في السماء.",goalText:"عُدَّ مجموعات الطائرات الورقية وأطلقها."});
Object.assign(NEW_MISSIONS.park.fr,{choose:"Partage les lanternes",lane:"Choisis la part de chaque allée",briefing:"Répartis les lanternes en parts égales pour éclairer chaque allée.",goalText:"Éclaire les allées en partageant les lanternes à parts égales."});
Object.assign(NEW_MISSIONS.park.ar,{choose:"وزّع الفوانيس",lane:"اختر نصيب كل ممرّ",briefing:"وزّع الفوانيس بالتساوي لتُضيء كل ممرّ في الحديقة.",goalText:"وزّع الفوانيس بالتساوي بين ممرّات الحديقة."});
Object.assign(NEW_MISSIONS.station.fr,{choose:"Résous l’indice de la gare",lane:"Choisis la réponse",briefing:"Écoute chaque indice et choisis comment le résoudre pour trouver ton train.",goalText:"Résous cinq petits problèmes pour retrouver ton train."});
Object.assign(NEW_MISSIONS.station.ar,{choose:"حلّ لغز المحطة",lane:"اختر الإجابة الصحيحة",briefing:"استمع إلى كل دليل واختر طريقة حلّه لتجد قطارك.",goalText:"حلّ خمس مسائل لتعثر على قطارك."});

const TRAM_CHANGES=[
 [3,2,-1,3,-2,4], [7,6,-4,8,-6,9], [18,14,-9,27,-16,34], [35,28,-17,46,-38,57], [64,47,-39,86,-57,98]
];
const REPLAY_TRAM_CHANGES=[
 [2,3,-2,4,-1,3],[6,7,-5,9,-7,8],[17,16,-12,28,-19,33],
 [38,26,-18,49,-36,53],[68,45,-36,84,-59,96]
];
function tramPassengers(level,i,ar,replay){
 const [initial,...changes]=(replay?REPLAY_TRAM_CHANGES:TRAM_CHANGES)[level-1];
 const before=changes.slice(0,i).reduce((count,change)=>count+change,initial);
 const change=changes[i],amount=Math.abs(change),enter=change>0;
 const expression=`${before} ${enter?"+":"−"} ${amount}`;
 const movement=ar?(enter?"عدد مَن صعدوا":"عدد مَن نزلوا"):(enter?"montent":"descendent");
 const first=ar?`عدد ركّاب الترام ${before}.`:`Il y a ${before} passagers dans le tram.`;
 const action=ar?`${movement} ${amount}.`:
  amount===1?(enter?"Un passager monte.":"Un passager descend."):`${amount} passagers ${movement}.`;
 const prompt=ar?(enter?"الترام · صعود ركّاب":"الترام · نزول ركّاب"):
  (enter?"Tram · des passagers montent":"Tram · des passagers descendent");
 return {voiceId:"city-line-"+level+"abcde"[i],expression,answer:before+change,prompt,
  spoken:first+" "+action+" "+(ar?"كم راكبًا في الترام الآن؟":"Combien y a-t-il de passagers maintenant ?")};
}

const KITE_GROUPS=[
 [[2,2],[3,2],[2,4],[3,3],[2,5]],
 [[2,5],[3,4],[4,3],[3,5],[4,5]],
 [[3,8],[4,7],[5,9],[6,8],[7,9]],
 [[3,12],[4,12],[6,8],[7,9],[8,12]],
 [[4,15],[6,14],[7,15],[8,16],[9,18]]
];
function kiteFamilies(level,i,ar,replay){
 const [groups,count]=KITE_GROUPS[level-1][i];
 const per=count+(replay&&i===0?1:0),total=groups*per;
 const expanded=Array(groups).fill(String(per)).join(" + ");
 const product=`${groups} × ${per}`;
 const expression=i<2?expanded:product;
 const solution=i<2?`${expanded} = ${product} = ${total}`:`${product} = ${total}`;
 const spoken=ar?`عدد مجموعات الطائرات الورقية ${groups}. في كل مجموعة ${per}. كم طائرة ورقية في السماء؟`:
  `${groups} groupes de ${per} cerfs-volants. Combien de cerfs-volants y a-t-il dans le ciel ?`;
 return {voiceId:"corniche-line-"+level+"abcde"[i],expression,solution,answer:total,
  prompt:ar?"كم طائرة ورقية؟":"Combien de cerfs-volants ?",spoken,kiteGroups:{groups,per}};
}

const ORANGE_PRICES=[
 [[10,3,2],[10,2,3],[10,2,4],[10,3,3],[10,4,2,1]],
 [[15,3,3],[20,4,3],[20,3,5],[20,4,4,2],[20,5,3,4]],
 [[50,4,7],[50,6,7],[100,8,9],[100,7,11,8],[100,8,12,3]]
];
function orangeChange(level,i,ar,replay){
 if(level>3)return marketQuestion(level,i,ar,replay);
 const [given,quantity,price,extra=0]=ORANGE_PRICES[level-1][i];
 const paid=given+(replay&&i===0?1:0);
 const expression=`${paid} − (${quantity} × ${price}${extra?" + "+extra:""})`;
 const bread=ar?" وأشتري خبزًا أيضًا. ثمن الخبز بالدراهم "+extra+".":" J’achète aussi du pain pour "+extra+(extra===1?" dirham.":" dirhams.");
 const spoken=ar?`أشتري برتقالًا. عدد البرتقالات ${quantity}. ثمن الواحدة بالدراهم ${price}.${extra?bread:""} أدفع ${paid}. كم درهمًا أستردّ؟`:
  `J’achète ${quantity} oranges à ${price} dirhams chacune.${extra?bread:""} Je donne ${paid} dirhams. Combien me rend-on ?`;
 return {voiceId:"market-line-"+level+"abcde"[i],expression,answer:paid-quantity*price-extra,
  prompt:ar?"الباقي بالدرهم؟":"Monnaie à rendre en DH ?",spoken};
}

const LANTERN_SHARES=[
 [[8,2],[6,3],[9,3],[8,4],[10,2]],
 [[12,3],[16,4],[15,3],[18,3],[20,4]],
 [[24,4],[35,5],[42,6],[54,6],[72,8]],
 [[36,4],[48,6],[56,7],[72,8],[96,8]],
 [[84,7],[88,8],[117,9],[120,8],[168,12]]
];
function shareLanterns(level,i,ar,replay){
 const [baseTotal,groups]=LANTERN_SHARES[level-1][i];
 const total=baseTotal+(replay?(i%2===0?-groups:groups):0);
 return {voiceId:"park-line-"+level+"abcde"[i],expression:`${total} ÷ ${groups}`,answer:total/groups,
  prompt:ar?"كم فانوسًا في كل ممرّ؟":"Combien de lanternes par allée ?",
  spoken:ar?`عدد الفوانيس ${total}. أوزّعها بالتساوي بين ممرّات عددها ${groups}. كم فانوسًا أضع في كل ممرّ؟`:
   `Je répartis ${total} lanternes à parts égales entre ${groups} allées. Combien de lanternes y aura-t-il par allée ?`,
  sharing:{total,groups}};
}

const TERMINAL_CLUES = [
 [[3,4],[8,3],[3,2],[8,2],[8,2,1]],
 [[8,7],[18,9],[4,4],[18,3],[16,2,3]],
 [[37,28],[72,28],[8,7],[84,7],[72,6,5]],
 [[48,37],[96,47],[9,8],[96,8],[96,8,7]],
 [[85,76],[150,67],[12,14],[144,12],[168,12,8]]
];
function terminalPuzzle(level,i,ar,replay){
 const [initial,b,c]=TERMINAL_CLUES[level-1][i];
 const a=initial+(replay&&i===0?1:0);
 let expression,answer,cardText;
 if(i===0){
  expression=`${a} + ${b}`;answer=a+b;
  cardText=ar?`عدد المنتظرين على الرصيف ${a}. وصل ${b} آخرون. كم شخصًا ينتظر الآن؟`:
   `${a} voyageurs attendent. ${b} autres arrivent. Combien attendent maintenant ?`;
 }else if(i===1){
  expression=`${a} − ${b}`;answer=a-b;
  cardText=ar?`عدد التذاكر المتاحة ${a}. بعتُ منها ${b}. كم تذكرة بقيت؟`:
   `Le guichet a ${a} billets. Il en vend ${b}. Combien en reste-t-il ?`;
 }else if(i===2){
  expression=`${a} × ${b}`;answer=a*b;
  cardText=ar?`عدد صفوف المقاعد ${a}. في كل صفّ ${b}. كم مقعدًا في القاعة؟`:
   `${a} rangées de ${b} sièges dans le hall. Combien de sièges en tout ?`;
 }else if(i===3){
  expression=`${a} ÷ ${b}`;answer=a/b;
  cardText=ar?`عدد الصناديق ${a}. عدد العربات ${b}. توضع الحمولة بالتساوي فيها. كم صندوقًا في كل عربة؟`:
   `${a} colis sont répartis à parts égales sur ${b} chariots. Combien par chariot ?`;
 }else{
  expression=`(${a} ÷ ${b}) − ${c}`;answer=a/b-c;
  const leave=c===1?"Une personne descend du premier wagon.":`${c} personnes descendent du premier wagon.`;
  cardText=ar?`عدد الركّاب ${a}. ركب كلَّ عربة العددُ نفسه. عدد العربات ${b}. ثم نزل من العربة الأولى ${c}. كم راكبًا بقي فيها؟`:
   `${a} voyageurs se répartissent à parts égales dans ${b} wagons. ${leave} Combien reste-t-il dans le premier wagon ?`;
 }
 return {voiceId:"station-line-"+level+"abcde"[i],cardText,spoken:cardText,expression,answer,
  prompt:ar?"دليل المحطة":"L’indice de la gare"};
}

function groupedCrates(level,i,ar,replay){
 const q=dockQuestion(level,i,ar,replay);
 if(level!==1)return q;
 const {stacks:groups,per}=q;
 const take=DOCK_LOADS[0][i][2]||0;
 const batches=`${groups} × ${per}`;
 return {...q,expression:take?`(${batches}) − ${take}`:batches};
}

const OPERATION_BUILDERS={city:tramPassengers,stadium:scoreQuestion,corniche:kiteFamilies,
 port:groupedCrates,market:orangeChange,park:shareLanterns,station:terminalPuzzle};

function operationQuestions(stage,level,lang,replay=false){
 const make=OPERATION_BUILDERS[stage], limit=[10,20,100,Infinity,Infinity][level-1];
 const offsets=level<3?[-3,-2,-1,1,2,3]:[-10,-5,-3,-2,-1,1,2,3,5,10];
 return Array.from("abcde",(letter,i)=>{
  const q=make(level,i,lang==="ar",replay),id=stage+"-line-"+level+letter;
  const near=shuffled(offsets).map(d=>q.answer+d).filter(n=>n>=0&&n<=limit);
  const changed=replay&&(stage==="city"||stage==="park"||i===0);
  const revised=stage==="park"&&level===5&&[1,2,4].includes(i);
  const voiceId=changed?id+"-replay":revised?id+"-revised":q.voiceId||id;
  return {...q,id,voiceId,options:shuffled([q.answer,...near.slice(0,2)]),
   solution:q.solution||q.expression+" = "+q.answer};
 });
}
