// The three neighborhood routes use the same five gates and player level as the rest of the line.
Object.assign(NEW_MISSIONS, {
 hay: {
  fr:{title:"Hay Mohammadi",line:"Le facteur de Hay Mohammadi",journey:"Mission 09",town:"Bureau de poste",stadium:"Dernière porte",play:"Partir en tournée",choose:"Trouve l’adresse",lane:"Passe par la bonne porte",ready:"Les lettres sont prêtes !",briefing:"Suis les numéros des maisons. Les trois portes portent des adresses. Passe par la bonne pour livrer la lettre.",arrival:"Voici la dernière rue",finished:"Tournée terminée",arrived:"Retour au bureau de poste !",correct:"Lettres livrées",again:"Rejouer la tournée",reward:"Lettres",goalText:"Trouve cinq adresses pour distribuer le courrier.",jump:"Saute par-dessus les colis",slide:"Glisse sous la banderole"},
  ar:{title:"الحيّ المحمدي",line:"ساعي بريد الحيّ المحمدي",journey:"المهمة 09",town:"مكتب البريد",stadium:"آخر باب",play:"ابدأ جولة البريد",choose:"اعثر على العنوان",lane:"اعبر من الباب ذي الرقم الصحيح",ready:"الرسائل جاهزة!",briefing:"تتبّع أرقام المنازل. أمامك ثلاثة أبواب. اعبر من الباب الذي يحمل العنوان الصحيح لتوصل الرسالة.",arrival:"وصلت إلى آخر شارع",finished:"اكتملت جولة البريد",arrived:"عُدت إلى مكتب البريد!",correct:"رسائل وصلت",again:"أعد جولة البريد",reward:"رسائل",goalText:"اعثر على خمسة عناوين لتوصيل الرسائل.",jump:"اقفز فوق الطرود",slide:"انزلق تحت اللافتة"}
 },
 "atelier-velos": {
  fr:{title:"Sidi Moumen",challenge:"L’atelier de vélos",line:"Sidi Moumen · L’atelier de vélos",journey:"Mission 11",town:"Réserve",stadium:"Atelier de vélos",play:"Rejoindre l’atelier",choose:"Prépare les pièces",lane:"Choisis la bonne quantité",ready:"En route pour l’atelier !",briefing:"Bienvenue à Sidi Moumen ! Pars de la réserve et traverse la rue commerçante jusqu’à l’atelier de vélos. Compte les pièces. Chaque bonne réponse ajoute un vélo au râtelier.",arrival:"Voici l’atelier de Sidi Moumen !",finished:"Sidi Moumen · Fin de mission",arrived:"Te voilà à l’atelier de vélos !",correct:"Vélos préparés",again:"Rejouer à Sidi Moumen",reward:"Vélos",goalText:"Traverse la rue commerçante et livre les pièces pour préparer cinq vélos.",jump:"Saute par-dessus la caisse",slide:"Glisse sous la banderole"},
  ar:{title:"سيدي مومن",challenge:"ورشة الدرّاجات",line:"سيدي مومن · ورشة الدرّاجات",journey:"المهمة 11",town:"المخزن",stadium:"ورشة الدرّاجات",play:"توجّه إلى الورشة",choose:"جهّز القطع",lane:"اختر الكمية الصحيحة",ready:"هيّا إلى الورشة!",briefing:"أهلًا بك في سيدي مومن! انطلق من المخزن واعبر شارع المتاجر حتى تصل إلى ورشة الدرّاجات. احسب عدد القطع. مع كلّ إجابة صحيحة تُضاف درّاجة إلى الحامل.",arrival:"ها هي ورشة سيدي مومن!",finished:"سيدي مومن · نهاية المهمّة",arrived:"وصلت إلى ورشة الدرّاجات!",correct:"درّاجات جاهزة",again:"أعد جولة سيدي مومن",reward:"درّاجات",goalText:"اعبر شارع المتاجر وأوصل القطع لتجهيز خمس درّاجات.",jump:"اقفز فوق الصندوق",slide:"انزلق تحت اللافتة"}
 },
 "jardin-partage": {
  fr:{title:"Anfa",challenge:"Les jardiniers du parc",line:"Anfa · Les jardiniers du parc",journey:"Mission 12",town:"Vélodrome",stadium:"Potager",play:"Entrer dans le parc",choose:"Répartis les plants",lane:"Choisis le nombre de plants par bac",ready:"Le portail est ouvert !",briefing:"Bienvenue à Anfa ! Entre dans le parc du Vélodrome et suis l’allée jusqu’au potager. Répartis les plants entre les bacs. Chaque bonne réponse fait fleurir un bac.",arrival:"Le jardin pédagogique est en vue !",finished:"Anfa · Fin de mission",arrived:"Tu as rejoint le potager du parc !",correct:"Bacs fleuris",again:"Rejouer à Anfa",reward:"Bacs",goalText:"Passe le portail du parc du Vélodrome et fais fleurir cinq bacs au potager.",jump:"Saute par-dessus le banc",slide:"Glisse sous la banderole"},
  ar:{title:"أنفا",challenge:"بستانيّو المنتزه",line:"أنفا · بستانيّو المنتزه",journey:"المهمة 12",town:"الفيلودروم",stadium:"البستان",play:"ادخل المنتزه",choose:"وزّع الشتلات",lane:"اختر عدد الشتلات في كلّ حوض",ready:"بوّابة المنتزه مفتوحة!",briefing:"أهلًا بك في أنفا! ادخل منتزه الفيلودروم واتبع الممرّ حتى البستان. وزّع الشتلات بالتساوي على الأحواض. مع كلّ إجابة صحيحة يزهر حوض جديد.",arrival:"ها هي الحديقة التعليمية!",finished:"أنفا · نهاية المهمّة",arrived:"وصلت إلى بستان المنتزه!",correct:"أحواض مزهرة",again:"أعد جولة أنفا",reward:"أحواض",goalText:"اعبر بوّابة منتزه الفيلودروم وازرع الشتلات لتزهر خمسة أحواض.",jump:"اقفز فوق المقعد",slide:"انزلق تحت اللافتة"}
 }
});

function neighborhoodCard(cardText,prompt,expression,answer){
 return {cardText,prompt,spoken:cardText+" "+prompt,expression,answer};
}

// Starting door, signed number of doors to walk, number of identical blocks, doors to retrace.
const POSTAL_WALKS = [
 [[2,1],[3,2],[9,-1],[2,3],[10,-3]],
 [[6,2],[7,3],[17,-3],[4,2,3],[18,-2,3]],
 [[18,3],[43,-6],[28,4,3],[77,-5,3],[48,6,3,2]],
 [[24,4,3],[83,-3,5],[36,5,4,2],[119,-6,4,3],[65,7,4,5]],
 [[78,6,5,3],[153,-7,5,4],[96,8,6,5],[217,-9,6,7],[125,12,7,9]]
];
function postalQuestion(level,i,ar,replay){
 const [base,move,blocks=1,retrace=0]=POSTAL_WALKS[level-1][i];
 const start=base+(replay&&i===0?2:0);
 const doors=Math.abs(move), forward=move>0;
 const direction=ar?(forward?"تقدّم":"تراجع"):(forward?"Avance":"Recule");
 const instruction=ar
  ?(blocks===1?(doors===1?direction+" بابًا واحدًا":direction+" بعدد أبواب قدره "+doors):direction+" عبر "+blocks+" مقاطع. عدد الأبواب في كلّ مقطع "+doors)
  :(blocks===1?direction+(doors===1?" d’une porte":" de "+doors+" portes"):direction+" de "+doors+" portes, "+blocks+" fois");
 const turn=retrace?(ar?" ثم اعكس الاتجاه. عدد الأبواب في طريق العودة "+retrace+".":" Puis fais demi-tour sur "+retrace+(retrace===1?" porte.":" portes.")):"";
 const text=ar?"أنت عند الباب "+start+". الأرقام تزيد بمقدار اثنين. "+instruction+"."+turn:
  "Départ au "+start+". Numéros de 2 en 2. "+instruction+"."+turn;
 const distance=(blocks>1?blocks+" × ":"")+doors+" × 2";
 const expression=start+(forward?" + ":" − ")+distance+(retrace?(forward?" − ":" + ")+retrace+" × 2":"");
 return {...neighborhoodCard(text,ar?"ما رقم الباب؟":"Quel numéro de porte ?",expression,start+2*(move*blocks-(forward?retrace:-retrace))),postalDoor:true};
}

// Batches, bicycles per batch, pieces per bicycle, spare pieces, pieces already on the bench.
const BIKE_ORDERS = [
 [[1,2,2,0,0],[1,3,2,1,0],[1,4,2,0,2],[1,4,2,1,0],[1,4,2,2,3]],
 [[1,4,2,2,0],[1,4,4,1,0],[1,5,2,2,3],[2,3,2,1,2],[2,4,2,3,4]],
 [[1,8,4,3,0],[2,6,2,4,0],[3,5,4,0,7],[3,7,2,6,8],[4,5,4,8,11]],
 [[3,6,2,4,0],[3,7,4,3,5],[4,6,4,8,12],[5,7,2,9,13],[4,8,4,7,15]],
 [[4,8,4,9,14],[5,9,2,12,17],[6,7,4,15,23],[7,8,2,18,29],[8,9,4,25,38]]
];
function bikeQuestion(level,i,ar,replay){
 const [lots,bikes,per,baseSpare,stock]=BIKE_ORDERS[level-1][i];
 const spare=baseSpare+(replay&&i===0?1:0);
 const item=per===2?(ar?"العجلات":"roues"):(ar?"عواكس الضوء":"réflecteurs");
 const order=ar?(lots===1?"عدد الدرّاجات "+bikes:"عدد الدفعات "+lots+"، وعدد الدرّاجات في كلّ دفعة "+bikes):
  (lots===1?bikes+" vélos":lots+" lots de "+bikes+" vélos");
 let text=ar?order+". عدد "+item+" لكلّ درّاجة "+per+".":order+", "+per+" "+item+" par vélo.";
 if(spare)text+=ar?" أضف للاحتياط "+spare+".":" Ajoute "+spare+" de secours.";
 if(stock)text+=ar?" على الطاولة منها "+stock+".":" Déjà sur l’établi : "+stock+".";
 const expression=(lots===1?"":lots+" × ")+bikes+" × "+per+(spare?" + "+spare:"")+(stock?" − "+stock:"");
 return neighborhoodCard(text,ar?"ما الكمية المطلوبة من المخزن؟":"Combien en prendre en réserve ?",expression,lots*bikes*per+spare-stock);
}

// Trays, plants per tray, plants set aside for school, beds, plants already in each bed.
const GARDEN_DELIVERIES = [
 [[1,6,0,2,0],[1,8,2,3,0],[1,10,2,4,0],[1,9,3,2,1],[2,5,2,2,0]],
 [[1,12,0,3,1],[1,16,7,3,0],[1,18,6,4,3],[2,9,2,4,0],[2,10,4,2,0]],
 [[1,24,4,5,0],[1,45,5,5,2],[3,12,4,4,1],[4,15,6,6,2],[5,16,8,8,0]],
 [[3,12,6,5,1],[4,15,4,7,2],[6,12,8,8,3],[5,18,9,9,4],[7,12,12,8,0]],
 [[5,24,12,9,3],[6,25,10,10,4],[8,24,12,12,5],[9,28,12,15,6],[12,24,18,15,0]]
];
function gardenQuestion(level,i,ar,replay){
 const [trays,per,reserve,beds,planted]=GARDEN_DELIVERIES[level-1][i];
 const already=planted+(replay?(i%2===0?2:1):0);
 let text=ar?(trays===1?"عدد الشتلات "+per:"عدد الصواني "+trays+"، وعدد الشتلات في كلّ صينية "+per):
  (trays===1?per+" plants":trays+" plateaux de "+per+" plants");
 text+=".";
 if(reserve)text+=ar?" احجز للمدرسة "+reserve+".":" Garde "+reserve+" pour l’école.";
 text+=ar?" وزّع الباقي بالتساوي على الأحواض وعددها "+beds+".":" Partage "+(reserve?"le reste":"les plants")+" entre "+beds+" bacs à parts égales.";
 if(already)text+=ar?" في كلّ حوض مسبقًا "+already+".":" Chaque bac en contient déjà "+already+".";
 const total=trays===1?String(per):trays+" × "+per;
 const available=reserve?"("+total+" − "+reserve+")":total;
 return neighborhoodCard(text,ar?"كم شتلة في كلّ حوض في النهاية؟":"Au final, combien par bac ?",available+" ÷ "+beds+(already?" + "+already:""),(trays*per-reserve)/beds+already);
}
Object.assign(LATE_QUESTION_BUILDERS,{hay:postalQuestion,"atelier-velos":bikeQuestion,"jardin-partage":gardenQuestion});
