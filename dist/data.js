const COPY = {
fr:{line:"Ligne du stade",subtitle:"La course de calcul mental",journey:"Trajet 01",town:"Centre-ville",stadium:"Stade",play:"Prendre le départ",settings:"Réglages",profile:"Carnet du coureur",player:"Profil de jeu",newPlayer:"Ajouter un enfant",newName:"Prénom ou surnom",save:"Enregistrer",language:"Langue",mathLevel:"Niveau de calcul",levels:["Jusqu’à 10","Jusqu’à 20","Jusqu’à 100","Tables","Calcul astucieux"],level:"Niveau",slowLabel:"Ralentissement aux portiques",normal:"Aucun",light:"Léger",strong:"Fort",listen:"Écouter",voice:"Voix et consignes",done:"C’est prêt",close:"Fermer",choose:"Choisis ta voie",pause:"Pause",paused:"Course en pause",resume:"Reprendre la course",home:"Retour au départ",finished:"Station découverte",arrived:"Bienvenue au stade !",score:"Score",correct:"Réussites",best:"Record",again:"Rejouer le trajet",gestures:"Glisse à gauche ou à droite pour changer de voie, vers le haut pour sauter et vers le bas pour glisser.",move:"Glisse à gauche ou à droite pour changer de voie",jump:"Barrière · glisse vers le haut ou change de voie",slide:"Banderole · glisse vers le bas ou change de voie",lane:"Passe sous le bon nombre",cleared:"Bien évité !",bump:"Obstacle touché · la course continue",miss:"Portique manqué",arrival:"Prochaine station · Stade",defaultName:"Coureur",first:"Premier départ",ready:"En route pour le stade !",seconds:"s",lightGoal:"Projecteurs allumés"},
ar:{line:"خطّ الملعب",subtitle:"سباق الحساب الذهني",journey:"الرحلة 01",town:"وسط المدينة",stadium:"الملعب",play:"ابدأ السباق",settings:"الإعدادات",profile:"بطاقة العدّاء",player:"ملف اللاعب",newPlayer:"إضافة لاعب",newName:"الاسم أو اللقب",save:"حفظ",language:"اللغة",mathLevel:"مستوى الحساب",levels:["حتى 10","حتى 20","حتى 100","جداول الضرب","تحدّي الحساب"],level:"المستوى",slowLabel:"إبطاء السباق عند البوّابات",normal:"بدون إبطاء",light:"خفيف",strong:"كبير",listen:"استمع",voice:"الصوت والتعليمات",done:"تمّ",close:"إغلاق",choose:"اختر مسارك",pause:"إيقاف مؤقت",paused:"استراحة قصيرة",resume:"واصل السباق",home:"العودة إلى البداية",finished:"اكتشفت محطة جديدة",arrived:"أهلًا بك في الملعب!",score:"النقاط",correct:"إجابات صحيحة",best:"أفضل نتيجة",again:"أعد السباق",gestures:"اسحب يمينًا أو يسارًا لتغيير المسار، وإلى الأعلى للقفز، وإلى الأسفل للانزلاق.",move:"اسحب يمينًا أو يسارًا لتغيير المسار",jump:"حاجز · اسحب إلى الأعلى أو غيّر المسار",slide:"لافتة · اسحب إلى الأسفل أو غيّر المسار",lane:"اعبر تحت العدد الصحيح",cleared:"أحسنت التجاوز!",bump:"اصطدمت بالحاجز · واصل السباق",miss:"فاتتك البوّابة",arrival:"المحطة القادمة · الملعب",defaultName:"العدّاء",first:"الرحلة الأولى",ready:"هيا إلى الملعب!",seconds:"ث",lightGoal:"مصابيح مضاءة"}
};
// Each row follows the teaching order. IDs keep the matching recordings from earlier versions.
const CITY_QUESTIONS=[
 [["city-p1a","3 + 2",5],["1a","3 + 4",7],["1c","5 + 4",9],["1d","8 − 3",5],["1b","10 − 6",4]],
 [["2c","9 + 9",18],["2a","8 + 7",15],["2d","17 − 8",9],["2b","14 − 6",8],["2e","7 + □ = 20",13]],
 [["3d","38 + 22",60],["3a","52 − 19",33],["3b","27 + 15",42],["3c","60 − 24",36],["3e","45 + □ = 70",25]],
 [["4c","9 × 4",36],["4b","42 ÷ 6",7],["4a","7 × 8",56],["4d","63 ÷ 7",9],["4e","6 × □ = 30",5]],
 [["5c","½ × 90",45],["5a","¼ × 80",20],["5e","¾ × 40",30],["5b","(8 × 6) + 7",55],["5d","(72 ÷ 8) + 9",18]]
];
function shuffled(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
function missionQuestions(level,lang="fr"){
 return CITY_QUESTIONS[level-1].map(([id,expression,answer])=>{
  const delta=level>=3&&answer>12?shuffled([1,2,5,10])[0]:1;
  const ceiling=[10,20,100,Infinity,Infinity][level-1];
  const alternatives=[answer+delta,answer-delta,answer+1,answer-1,answer+2,answer-2]
   .filter(n=>n>=0&&n<=ceiling);
  const distractors=[...new Set(alternatives)].slice(0,2);
  return {id,expression,answer,
   spoken:id==="city-p1a"?(lang==="ar"?"كم يساوي ثلاثة زائد اثنين؟":"Combien font trois plus deux ?"):undefined,
   options:shuffled([answer,...distractors]),
   solution:expression.includes("□")?expression.replace("□",String(answer)):expression+" = "+answer};
 });
}

// Entry and recovery use the bent-knee pose on either side of the low slide.
function inLowSlide(phase){return phase >= .075 && phase <= .925}

Object.assign(COPY.fr,{missions:"Choisir une mission",cityTab:"Centre-ville",stadiumTab:"Stade",enterStadium:"Entrer dans le stade"});
Object.assign(COPY.ar,{missions:"اختر المهمة",cityTab:"وسط المدينة",stadiumTab:"الملعب",enterStadium:"ادخل الملعب"});
const STADIUM_COPY = {
 fr:{line:"Entraînement au stade",journey:"Mission 02",town:"Tunnel",stadium:"Penalty",play:"Entrer sur le terrain",choose:"Vise le bon nombre",lane:"Passe sous l’arche pour tirer",jump:"Plots · saute ou change de voie",slide:"Ruban · glisse ou change de voie",ready:"À toi de jouer !",briefing:"Évite les obstacles et vise le bon nombre pour marquer.",arrival:"Fin de la séance de tirs",finished:"Entraînement terminé",arrived:"Coup de sifflet final !",correct:"Buts marqués",again:"Rejouer au stade",goals:"Buts",goal:"But !",offTarget:"Tir à côté"},
 ar:{line:"تدريب في الملعب",journey:"المهمة 02",town:"النفق",stadium:"ركلة جزاء",play:"ادخل أرضية الملعب",choose:"صوّب نحو العدد الصحيح",lane:"اعبر تحت القوس لتسدّد",jump:"أقماع · اقفز أو غيّر المسار",slide:"شريط · انزلق أو غيّر المسار",ready:"حان دورك!",briefing:"تجاوز الحواجز واختر العدد الصحيح لتسجّل هدفًا.",arrival:"انتهت جولة التسديد",finished:"اكتمل التدريب",arrived:"صافرة النهاية!",correct:"الأهداف",again:"أعد التدريب",goals:"الأهداف",goal:"هدف!",offTarget:"الكرة خارج المرمى"}
};

Object.assign(COPY.fr,{sparkle:"Son de bonne réponse",listenSparkle:"Écouter le son de bonne réponse",vibration:"Vibrations",speedLabel:"Vitesse de course",paceEasy:"Tranquille",paceSport:"Sport",paceSprint:"Sprint",next:"Continuer",dodge:"Deux voies bloquées · vise la voie libre",stumble:"Obstacle touché · tu reprends ton élan",goalText:"Allume les trois projecteurs du stade."});
Object.assign(COPY.ar,{sparkle:"صوت الإجابة الصحيحة",listenSparkle:"استمع إلى صوت الإجابة الصحيحة",vibration:"الاهتزاز",speedLabel:"سرعة الجري",paceEasy:"هادئة",paceSport:"رياضية",paceSprint:"سريعة",next:"تابع إلى",dodge:"مساران مغلقان · اختر المسار المفتوح",stumble:"اصطدمت بالحاجز · استعد سرعتك",goalText:"أضئ مصابيح الملعب الثلاثة."});
STADIUM_COPY.fr.goalText="Marque cinq buts en cinq tirs.";
STADIUM_COPY.ar.goalText="سجّل خمسة أهداف في خمس تسديدات.";

Object.assign(COPY.fr,{
 keys:"Clavier · ← et → pour changer de voie, ↑ ou Espace pour sauter, ↓ pour glisser.",
 barrierAhead:"Une barrière approche. Attends le signal pour sauter.",
 jumpNow:"Saute maintenant !",retry:"Réessaie pour atteindre l’objectif."
});
Object.assign(COPY.ar,{
 keys:"لوحة المفاتيح: السهمان الأيسر والأيمن لتغيير المسار، والسهم الأعلى أو مفتاح المسافة للقفز، والسهم الأسفل للانزلاق.",
 barrierAhead:"أمامك حاجز. انتظر إشارة القفز.",
 jumpNow:"اقفز الآن!",retry:"حاول مجددًا لتحقيق الهدف."
});
