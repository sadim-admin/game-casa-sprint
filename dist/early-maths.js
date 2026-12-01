// The last score in each session introduces the missing starting value on the Corniche.
const SCORE_TARGETS = [
 [[3,5], [4,7], [5,9], [6,10], [2,9]],
 [[8,12], [7,14], [9,16], [8,20], [7,18]],
 [[28,40], [37,52], [46,70], [58,83], [26,75]]
];
const SCORE_SERIES = [[3,4,16], [4,5,27], [6,4,32], [7,6,50], [7,4,33]];
const SCORE_FRACTIONS = [[24,2,0], [36,3,0], [48,4,0], [54,3,7], [72,4,9]];

function scoreQuestion(level,i,ar,replay){
 const voiceId="stadium-p"+level+"abcde"[i];
 const remaining=ar?"كم هدفًا ينقصك؟":"Combien de buts manque-t-il ?";
 if(level<=3){
  const [goals,base]=SCORE_TARGETS[level-1][i];
  const target=base+(replay&&i===0?1:0);
  if(i===4)return {voiceId,prompt:ar?"كم كان رصيدك؟":"Combien de buts au départ ?",
   expression:`${target} − ${goals}`,answer:target-goals,
   spoken:ar?`ارتفع رصيدك بمقدار ${goals} ليبلغ ${target}. كم هدفًا كان لديك قبل ذلك؟`:
    `Tu marques encore ${goals} buts et ton total passe à ${target}. Combien de buts avais-tu avant ?`};
  return {voiceId,prompt:remaining,expression:`${target} − ${goals}`,answer:target-goals,
   spoken:ar?`عدد الأهداف المطلوب ${target}. سجّلت منها ${goals}. كم هدفًا ينقصك؟`:
    `Tu as marqué ${goals} buts. Combien t’en manque-t-il pour arriver à ${target} ?`};
 }
 if(level===4){
  const [rounds,per,base]=SCORE_SERIES[i];
  const target=base+(replay&&i===0?1:0);
  if(i===4){
   const bonus=target-rounds*per;
   return {voiceId,prompt:ar?"كم جولة لعبت؟":"Combien de séries ?",
    expression:`(${target} − ${bonus}) ÷ ${per}`,answer:rounds,
    spoken:ar?`سجّلتَ ${per} أهداف في كل جولة. عدد الأهداف الإضافية ${bonus}، والمجموع ${target}. كم جولة لعبت؟`:
     `Tu marques ${per} buts par série, puis ${bonus} buts bonus. Avec ${target} buts au total, combien de séries as-tu jouées ?`};
  }
  return {voiceId,prompt:remaining,expression:`${target} − (${rounds} × ${per})`,answer:target-rounds*per,
   spoken:ar?`عدد الجولات ${rounds}. سجّلتَ ${per} أهداف في كل جولة. كم هدفًا ينقصك لتصل إلى ${target}؟`:
    `Tu marques ${per} buts par série pendant ${rounds} séries. Combien t’en manque-t-il pour atteindre ${target} ?`};
 }
 const [base,divisor,bonus]=SCORE_FRACTIONS[i];
 const target=base+(replay&&i===0?divisor:0);
 const share=ar?({2:"النصف",3:"الثلث",4:"الربع"})[divisor]:({2:"la moitié",3:"le tiers",4:"le quart"})[divisor];
 const extra=bonus?(ar?`، ثم أضفتَ ${bonus} أهداف`:`, puis encore ${bonus} buts`):"";
 return {voiceId,prompt:remaining,expression:`${target} − (${target} ÷ ${divisor}${bonus?" + "+bonus:""})`,
  answer:target-target/divisor-bonus,
  spoken:ar?`عدد الأهداف المطلوب ${target}. سجّلتَ ${share}${extra}. كم هدفًا ينقصك؟`:
   `Ton objectif est de ${target} buts. Tu en as marqué ${share}${extra}. Combien t’en manque-t-il ?`};
}

const KITE_STARTS = [
 [[3,8],[4,10],[-2,6],[2,8],[3,10]],
 [[6,15],[8,17],[-7,9],[3,17],[4,19]],
 [[19,42],[28,61],[-27,46],[15,73],[24,95]]
];
const KITE_FACTORS = [
 [[0,0,0],[6,3,51],[7,-4,52],[8,5,77],[9,-7,65]],
 [[0,0,0],[6,8,56],[-4,7,16],[7,-9,54],[-5,6,24]]
];

function windQuestion(level,i,ar){
 const voiceId="corniche-p"+level+"abcde"[i];
 const prompt=ar?"ما العدد الناقص؟":"Quel nombre manque ?";
 if(level<=3){
  const [change,total]=KITE_STARTS[level-1][i];
  const repeated=i>=3;
  const amount=Math.abs(change);
  const operator=change<0?"−":"+";
  const operation=ar?(change<0?"طرحتُ منه":"أضفتُ إليه"):(change<0?"Je lui enlève":"Je lui ajoute");
  const repeat=repeated?(ar?" مرّتين":" deux fois"):"";
  return {voiceId,prompt,
   expression:`□ ${operator} ${amount}${repeated?" + "+amount:""} = ${total}`,
   answer:total-change*(repeated?2:1),
   spoken:ar?`أفكّر في عدد. ${operation} ${amount}${repeat} فحصلتُ على ${total}. ما العدد؟`:
    `Je pense à un nombre. ${operation} ${amount}${repeat} et j’obtiens ${total}. Quel est ce nombre ?`};
 }
 if(i===0){
  const index=level===4?1:0;
  return {...kiteQuestion(level,index,ar),voiceId:"corniche-"+level+"abcde"[index]};
 }
 const [factor,shift,total]=KITE_FACTORS[level-4][i];
 const divide=factor<0, magnitude=Math.abs(factor);
 const repeated=level===5&&i===4;
 const remainder=total-shift*(repeated?2:1);
 const op=shift<0?"−":"+",amount=Math.abs(shift);
 const scale=ar?(divide?"أقسمه على":"أضربه في"):(divide?"Je le divise par":"Je le multiplie par");
 const adjust=ar?(shift<0?"أطرح":"أضيف"):(shift<0?"j’enlève":"j’ajoute");
 const repeat=repeated?(ar?" مرّتين":" deux fois"):"";
 return {voiceId,prompt,answer:divide?remainder*magnitude:remainder/magnitude,
  expression:`□ ${divide?"÷":"×"} ${magnitude} ${op} ${amount}${repeated?" + "+amount:""} = ${total}`,
  spoken:ar?`أفكّر في عدد. ${scale} ${magnitude}، ثم ${adjust} ${amount}${repeat}. النتيجة ${total}. ما العدد؟`:
   `Je pense à un nombre. ${scale} ${magnitude}, puis ${adjust} ${amount}${repeat}. J’obtiens ${total}. Quel est ce nombre ?`};
}

// Each row gives the stacks and crates per stack, then the size and count
// of any deliveries taken off the quay. The final delivery leads into change-making.
const DOCK_LOADS = [
 [[3,2],[2,4],[3,3],[3,3,2],[2,5,3]],
 [[3,4],[4,4],[5,3,2],[4,5,6],[3,6,3,2]],
 [[4,12],[6,10],[5,13,8],[7,12,9],[6,15,8,2]],
 [[6,7],[7,8,6],[9,7,8],[8,9,5,2],[9,8,6,3]],
 [[7,7,5],[8,9,7,2],[9,8,6,3],[9,10,7,4],[8,12,9,5]]
];

function dockQuestion(level,i,ar,replay){
 const [stacks,original,take=0,deliveries=1]=DOCK_LOADS[level-1][i];
 const per=original+(replay&&i===0?1:0);
 const prior=PORT_ROWS[level-1].findIndex(([s,p,r=0])=>s===stacks&&p===per&&r===take);
 if(prior>=0&&deliveries===1){
  return {...cargoQuestion(level,prior,ar),voiceId:"port-"+level+"abcde"[prior]};
 }
 const grouped=level===1?Array(stacks).fill(per).join(" + "):`${stacks} × ${per}`;
 const amount=deliveries===1?String(take):`(${deliveries} × ${take})`;
 const expression=take?`(${grouped}) − ${amount}`:grouped;
 const loading=ar?`عدد الرصّات ${stacks}. في كل رصّة ${per}.`:`${stacks} piles de ${per} caisses.`;
 let dispatch=ar?"كم صندوقًا بالمجموع؟":"Combien de caisses en tout ?";
 if(take&&deliveries===1){
  dispatch=ar?`نسحب ${take}. كم صندوقًا يبقى؟`:`On en retire ${take}. Combien en reste-t-il ?`;
 }else if(take){
  dispatch=ar?`عدد الشحنات المغادرة ${deliveries}. عدد الصناديق في كلّ شحنة ${take}. كم صندوقًا يبقى؟`:
   `${deliveries} livraisons de ${take} caisses quittent le quai. Combien de caisses reste-t-il ?`;
 }
 return {voiceId:"port-p"+level+"abcde"[i],stacks,per,expression,answer:stacks*per-take*deliveries,
  prompt:ar?(take?"كم صندوقًا يبقى؟":"كم صندوقًا؟"):(take?"Caisses restantes ?":"Combien de caisses ?"),
  spoken:loading+" "+dispatch};
}

const EARLY_QUESTION_BUILDERS={stadium:scoreQuestion,corniche:windQuestion,port:dockQuestion};
