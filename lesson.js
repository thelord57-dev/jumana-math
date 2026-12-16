// برنامج الأسبوع الأول: الآحاد والعشرات، خمسة أيام × 20 دقيقة.
const dayPlans = [
{
 id:"week1-day1",day:"الأحد",title:"أكتشف الآحاد والعشرات",goal:"أتعرف إلى الآحاد والعشرات وأفهم أن 10 آحاد تكوّن عشرة واحدة.",
 stages:[
 {name:"بوابة مدينة الأعداد",minutes:3,type:"intro",prompt:"وصلت جمانة إلى مدينة الأعداد! هل أنت مستعدة لاكتشاف سر العشرة؟",visual:'<div class="adventure-scene"><span class="scene-emoji">🏰</span><span class="scene-emoji">🗝️</span><span class="scene-emoji">🎁</span></div><p class="visual-caption">مهمتك: اكتشاف كيف تتحول 10 آحاد إلى عشرة واحدة.</p>'},
 {name:"اكتشفي سر العشرة",minutes:4,type:"learn",prompt:"كل مكعب صغير يمثل آحادًا واحدًا. عندما نجمع 10 آحاد ونضمها في حزمة، نحصل على عشرة واحدة.",visual:'<div class="blocks-demo"><div class="ten-rod"><span>١٠</span><small>عشرة واحدة</small></div><div class="ones-demo"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><p class="visual-caption">١٠ آحاد = عشرة واحدة.</p>',questions:[{prompt:"إذا جمعنا 10 مكعبات آحاد، فماذا نحصل؟",options:["عشرة واحدة","خمسة آحاد","مئة واحدة"],correct:0,explain:"أحسنتِ! عشرة آحاد تكوّن عشرة واحدة."}]},
 {name:"لعبة صانعة الأعداد",minutes:5,type:"practice",prompt:"ركّبي الأعداد، وفكّري في العشرات أولًا ثم الآحاد.",visual:'<div class="game-scene"><span>🧺</span><span>🟦</span><span>🟨</span><span>🧩</span></div><p class="visual-caption">كل عشرة مجموعة من عشرة آحاد.</p>',questions:[
 {prompt:"في العدد 20، كم عشرة؟",options:["عشرتان","عشرة واحدة","عشر آحاد"],correct:0,explain:"صحيح! 20 تعني عشرتين."},
 {prompt:"في العدد 34، كم آحادًا؟",options:["3 آحاد","4 آحاد","34 آحادًا"],correct:1,explain:"رائع! الرقم 4 في منزلة الآحاد."},
 {prompt:"أي تمثيل يكوّن العدد 16؟",options:["عشرة و6 آحاد","6 عشرات وآحاد واحد","عشرتان و6 آحاد"],correct:0,explain:"ممتاز! 16 = 10 + 6."}]},
 {name:"تحدي حارسة الأعداد",minutes:5,type:"challenge",prompt:"أجيبي عن التحديات لتثبتي فهمك للعشرات والآحاد.",visual:'<div class="guardian-scene"><span>🦉</span><span>⭐</span><span>🔐</span></div><p class="visual-caption">تذكري: الرقم الأيسر للعشرات، والأيمن للآحاد في الأعداد المكونة من رقمين.</p>',questions:[
 {prompt:"لديك 4 عشرات و2 آحاد. ما العدد؟",options:["24","42","402"],correct:1,explain:"4 عشرات = 40، ومع آحادين يصبح العدد 42."},
 {prompt:"ما تحليل العدد 57؟",options:["5 عشرات و7 آحاد","7 عشرات و5 آحاد","5 آحاد و7 عشرات"],correct:0,explain:"أحسنتِ! 57 = 50 + 7."},
 {prompt:"أي العددين أكبر؟",options:["36","63","متساويان"],correct:1,explain:"63 أكبر؛ لأن فيه 6 عشرات."}]},
 {name:"اختبار وسام البطلة",minutes:3,type:"quiz",prompt:"أجيبي عن الأسئلة الثلاثة لتحصلي على وسام اليوم.",visual:'<div class="medal-scene"><span>🏅</span><span>🌟</span><span>🎀</span></div><p class="visual-caption">ثلاث إجابات صحيحة تفتح لك الوسام!</p>',questions:[
 {prompt:"10 آحاد تساوي:",options:["عشرة واحدة","آحادين","مئة واحدة"],correct:0,explain:"رائع! 10 آحاد تكوّن عشرة واحدة."},
 {prompt:"في العدد 24، كم عشرة وكم آحادًا؟",options:["4 عشرات و2 آحاد","عشرتان و4 آحاد","عشرتان و2 آحاد"],correct:1,explain:"24 = عشرتان و4 آحاد."},
 {prompt:"3 عشرات و5 آحاد تكوّن العدد:",options:["53","30","35"],correct:2,explain:"3 عشرات = 30، ومع 5 آحاد يصبح العدد 35."}]}
 ]
},
{
 id:"week1-day2",day:"الاثنين",title:"أكوّن الأعداد",goal:"أمثل الأعداد بالعشرات والآحاد وأكوّن العدد من مكوناته.",
 stages:[
 {name:"سوق المكعبات",minutes:3,type:"intro",prompt:"اليوم سنزور سوق المكعبات. كل حزمة فيها عشرة مكعبات، وكل مكعب منفرد يمثل واحدًا.",visual:'<div class="adventure-scene"><span>🏪</span><span>🧺</span><span>🟦</span></div><p class="visual-caption">اجمعي الحزم والمكعبات لتصنعي العدد المطلوب.</p>'},
 {name:"حزمة ومكعبات",minutes:4,type:"learn",prompt:"إذا كان لدينا حزمتان من العشرات و3 مكعبات منفردة، فالعدد هو 23.",visual:'<div class="blocks-demo"><div class="ten-rod"><span>١٠</span><small>عشرة</small></div><div class="ten-rod"><span>١٠</span><small>عشرة</small></div><div class="ones-demo"><i></i><i></i><i></i></div></div><p class="visual-caption">عشرتان + 3 آحاد = 23.</p>',questions:[{prompt:"حزمة واحدة و5 مكعبات منفردة تكوّن:",options:["15","51","6"],correct:0,explain:"صحيح! عشرة واحدة وخمسة آحاد تساوي 15."}]},
 {name:"ابني العدد",minutes:5,type:"practice",prompt:"حوّلي العشرات والآحاد إلى أعداد.",visual:'<div class="game-scene"><span>🧱</span><span>🔟</span><span>➕</span><span>⭐</span></div>',questions:[
 {prompt:"3 عشرات و2 آحاد تساوي:",options:["32","23","5"],correct:0,explain:"3 عشرات = 30، ومع 2 يصبح العدد 32."},
 {prompt:"4 عشرات و7 آحاد تساوي:",options:["47","74","11"],correct:0,explain:"أحسنتِ! 40 + 7 = 47."},
 {prompt:"أي عدد يتكون من 6 عشرات و1 آحاد؟",options:["16","61","60"],correct:1,explain:"6 عشرات وواحد = 61."}]},
 {name:"تحدي سلة الأعداد",minutes:5,type:"challenge",prompt:"اختاري العدد الذي يطابق الوصف بدقة.",visual:'<div class="guardian-scene"><span>🧺</span><span>🎯</span><span>🔢</span></div>',questions:[
 {prompt:"عدد فيه 5 عشرات ولا آحاد.",options:["5","50","15"],correct:1,explain:"5 عشرات تساوي 50."},
 {prompt:"عدد فيه 2 عشرات و9 آحاد.",options:["29","92","209"],correct:0,explain:"عشرتان و9 آحاد تساوي 29."},
 {prompt:"أي تمثيل يكوّن 74؟",options:["7 عشرات و4 آحاد","4 عشرات و7 آحاد","7 آحاد و4 عشرات"],correct:0,explain:"70 + 4 = 74."}]},
 {name:"اختبار صانعة الأعداد",minutes:3,type:"quiz",prompt:"ثلاثة أسئلة أخيرة لتثبيت مهارة تكوين الأعداد.",visual:'<div class="medal-scene"><span>🏅</span><span>🧮</span><span>🌟</span></div>',questions:[
 {prompt:"4 عشرات و6 آحاد تساوي:",options:["64","46","10"],correct:1,explain:"40 + 6 = 46."},
 {prompt:"العدد 82 يتكون من:",options:["8 عشرات و2 آحاد","2 عشرات و8 آحاد","8 آحاد و2 عشرات"],correct:0,explain:"82 فيه 8 عشرات و2 آحاد."},
 {prompt:"3 عشرات و0 آحاد تساوي:",options:["3","30","300"],correct:1,explain:"ثلاث عشرات تساوي 30."}]}
 ]
},
{
 id:"week1-day3",day:"الثلاثاء",title:"أفكك الأعداد",goal:"أحلل العدد إلى عشرات وآحاد وأكتبه في صورة مجموع.",
 stages:[
 {name:"مختبر التفكيك",minutes:3,type:"intro",prompt:"في المختبر سنفكك العدد إلى جزأين: عشرات وآحاد، ثم نعيد تركيبه.",visual:'<div class="adventure-scene"><span>🔬</span><span>🧩</span><span>🔢</span></div><p class="visual-caption">مثال: 36 = 30 + 6.</p>'},
 {name:"سر التحليل",minutes:4,type:"learn",prompt:"في العدد 42، الرقم 4 يعني 4 عشرات أي 40، والرقم 2 يعني آحادين. لذلك 42 = 40 + 2.",visual:'<div class="blocks-demo"><div class="ten-rod"><span>٤٠</span><small>أربع عشرات</small></div><div class="ones-demo"><i></i><i></i></div></div><p class="visual-caption">٤٢ = ٤٠ + ٢.</p>',questions:[{prompt:"العدد 53 يساوي:",options:["50 + 3","5 + 30","30 + 5"],correct:0,explain:"صحيح! 5 عشرات و3 آحاد."}]},
 {name:"فككي العدد",minutes:5,type:"practice",prompt:"اختاري التحليل الصحيح لكل عدد.",visual:'<div class="game-scene"><span>🔢</span><span>➗</span><span>🟦</span><span>🟨</span></div>',questions:[
 {prompt:"تحليل العدد 27 هو:",options:["20 + 7","2 + 70","7 + 2"],correct:0,explain:"20 تمثل العشرتين و7 تمثل الآحاد."},
 {prompt:"تحليل العدد 64 هو:",options:["60 + 4","6 + 40","40 + 6"],correct:0,explain:"6 عشرات = 60، و4 آحاد."},
 {prompt:"أي عدد يمثله 80 + 5؟",options:["58","85","805"],correct:1,explain:"80 + 5 = 85."}]},
 {name:"تحدي المحللة",minutes:5,type:"challenge",prompt:"انتبهي إلى قيمة الرقم ومكانه.",visual:'<div class="guardian-scene"><span>🦉</span><span>🧠</span><span>✨</span></div>',questions:[
 {prompt:"في العدد 91، قيمة الرقم 9 هي:",options:["9","90","1"],correct:1,explain:"الرقم 9 في منزلة العشرات، فقيمته 90."},
 {prompt:"أي عدد يساوي 40 + 8؟",options:["84","48","408"],correct:1,explain:"أربع عشرات وثمانية آحاد تساوي 48."},
 {prompt:"في العدد 70، كم آحادًا؟",options:["0","7","70"],correct:0,explain:"70 يتكون من 7 عشرات وصفر آحاد."}]},
 {name:"اختبار التفكيك",minutes:3,type:"quiz",prompt:"اختبري قدرتك على تحليل الأعداد.",visual:'<div class="medal-scene"><span>🏅</span><span>🧩</span><span>🌟</span></div>',questions:[
 {prompt:"تحليل 35 هو:",options:["30 + 5","3 + 50","5 + 3"],correct:0,explain:"35 = 30 + 5."},
 {prompt:"ما العدد الذي يمثله 60 + 9؟",options:["96","69","609"],correct:1,explain:"60 + 9 = 69."},
 {prompt:"قيمة الرقم 4 في العدد  forty".replace("forty","٤٢")+" هي:",options:["4","40","2"],correct:1,explain:"في 42، الرقم 4 في منزلة العشرات وقيمته 40."}]}
 ]
},
{
 id:"week1-day4",day:"الأربعاء",title:"أقرأ وأقارن الأعداد",goal:"أقرأ الأعداد وأقارن بينها بالتركيز على منزلة العشرات أولًا.",
 stages:[
 {name:"مكتبة الأعداد",minutes:3,type:"intro",prompt:"وصلنا إلى مكتبة الأعداد. سنقرأ الأعداد ونكتشف أيها أكبر وأيها أصغر.",visual:'<div class="adventure-scene"><span>📚</span><span>🔢</span><span>🔍</span></div><p class="visual-caption">عند المقارنة نبدأ بمنزلة العشرات.</p>'},
 {name:"من الأكبر؟",minutes:4,type:"learn",prompt:"عند مقارنة 52 و38 ننظر إلى العشرات: في 52 خمس عشرات، وفي 38 ثلاث عشرات؛ إذن 52 أكبر.",visual:'<div class="blocks-demo"><div class="ten-rod"><span>٥٠</span><small>٥ عشرات</small></div><div class="ten-rod"><span>٣٠</span><small>٣ عشرات</small></div></div><p class="visual-caption">٥٢ أكبر من ٣٨.</p>',questions:[{prompt:"أي العددين أكبر: 46 أم 62؟",options:["46","62","متساويان"],correct:1,explain:"62 أكبر لأن 6 عشرات أكبر من 4 عشرات."}]},
 {name:"قارني بذكاء",minutes:5,type:"practice",prompt:"اختاري العدد الأكبر في كل مرة.",visual:'<div class="game-scene"><span>⚖️</span><span>🔢</span><span>⭐</span></div>',questions:[
 {prompt:"أي العددين أكبر؟ 29 أم 35",options:["29","35","متساويان"],correct:1,explain:"35 أكبر؛ لأن فيه 3 عشرات."},
 {prompt:"أي العددين أصغر؟ 71 أم 17",options:["71","17","متساويان"],correct:1,explain:"17 أصغر؛ لأن فيه عشرة واحدة فقط."},
 {prompt:"رتبي من الأصغر إلى الأكبر: 24، 42، 18",options:["18، 24، 42","42، 24، 18","24، 18، 42"],correct:0,explain:"الترتيب الصحيح يبدأ بـ18 ثم 24 ثم 42."}]},
 {name:"تحدي قارئة الأعداد",minutes:5,type:"challenge",prompt:"اقرئي العدد جيدًا ثم قارنيه بالعدد الآخر.",visual:'<div class="guardian-scene"><span>🦉</span><span>📖</span><span>🏆</span></div>',questions:[
 {prompt:"أي عدد يأتي بعد 59 مباشرة؟",options:["58","60","69"],correct:1,explain:"بعد 59 يأتي 60."},
 {prompt:"أي عدد يقع بين 40 و42؟",options:["39","41","43"],correct:1,explain:"41 يقع بين 40 و42."},
 {prompt:"أي العددين أكبر؟ 80 أم 8",options:["80","8","متساويان"],correct:0,explain:"80 فيه 8 عشرات، أما 8 ففيه 8 آحاد فقط."}]},
 {name:"اختبار المقارنة",minutes:3,type:"quiz",prompt:"ثلاثة أسئلة قبل أن تصلي إلى الاختبار الأسبوعي.",visual:'<div class="medal-scene"><span>🏅</span><span>⚖️</span><span>🌟</span></div>',questions:[
 {prompt:"أي العددين أكبر؟ 47 أم 74",options:["47","74","متساويان"],correct:1,explain:"74 أكبر لأن فيه 7 عشرات."},
 {prompt:"رتبي تصاعديًا: 31، 13، 21",options:["13، 21، 31","31، 21، 13","21، 13، 31"],correct:0,explain:"نبدأ بالأصغر 13 ثم 21 ثم 31."},
 {prompt:"العدد الأصغر هو:",options:["66","60","69"],correct:1,explain:"60 أصغر من 66 و69."}]}
 ]
},
{
 id:"week1-day5",day:"الخميس",title:"اختبار الأسبوع وميدالية التفوق",goal:"أراجع العشرات والآحاد وتكوين الأعداد وتحليلها ومقارنتها.",
 stages:[
 {name:"مراجعة سريعة",minutes:3,type:"intro",prompt:"اليوم يوم الاحتفال! تذكري: كل 10 آحاد تكوّن عشرة، ونقرأ العشرات أولًا ثم الآحاد.",visual:'<div class="adventure-scene"><span>🎉</span><span>🏅</span><span>🌟</span></div><p class="visual-caption">خذي نفسًا عميقًا، أنتِ قادرة على النجاح.</p>'},
 {name:"تذكري القاعدة",minutes:4,type:"learn",prompt:"العدد ٤٨ يتكون من ٤ عشرات و٨ آحاد، ويمكن تحليله إلى ٤٠ + ٨.",visual:'<div class="blocks-demo"><div class="ten-rod"><span>٤٠</span><small>عشرات</small></div><div class="ones-demo"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><p class="visual-caption">٤٨ = ٤٠ + ٨.</p>',questions:[{prompt:"كم آحادًا في العدد 48؟",options:["4","8","40"],correct:1,explain:"الرقم 8 في منزلة الآحاد."}]},
 {name:"تدريب قبل الاختبار",minutes:5,type:"practice",prompt:"راجعي المهارات الأساسية قبل الاختبار النهائي.",visual:'<div class="game-scene"><span>📝</span><span>🧮</span><span>💡</span></div>',questions:[
 {prompt:"7 عشرات و2 آحاد تساوي:",options:["27","72","702"],correct:1,explain:"70 + 2 = 72."},
 {prompt:"تحليل 56 هو:",options:["50 + 6","5 + 60","6 + 5"],correct:0,explain:"56 = 50 + 6."},
 {prompt:"أي العددين أكبر؟ 43 أم 34",options:["43","34","متساويان"],correct:0,explain:"43 أكبر لأن فيه 4 عشرات."}]},
 {name:"تحدي البطلة",minutes:5,type:"challenge",prompt:"هذه آخر فرصة للتدرب. اقرئي السؤال بهدوء.",visual:'<div class="guardian-scene"><span>🦉</span><span>👑</span><span>🎯</span></div>',questions:[
 {prompt:"10 آحاد تكوّن:",options:["عشرة واحدة","عشرتين","مئة"],correct:0,explain:"عشرة آحاد تكوّن عشرة واحدة."},
 {prompt:"قيمة الرقم 6 في 67 هي:",options:["6","60","7"],correct:1,explain:"6 في منزلة العشرات، فقيمته 60."},
 {prompt:"العدد الذي يساوي 20 + 9 هو:",options:["92","29","209"],correct:1,explain:"20 + 9 = 29."}]},
 {name:"اختبار الأسبوع",minutes:3,type:"quiz",prompt:"اختبار الأسبوع: أجيبي عن الأسئلة الثلاثة لتحصلي على ميدالية الأسبوع الأول.",visual:'<div class="medal-scene"><span>🏆</span><span>🎖️</span><span>🌟</span></div>',questions:[
 {prompt:"في العدد 83، كم عشرة وكم آحادًا؟",options:["8 عشرات و3 آحاد","3 عشرات و8 آحاد","8 آحاد و3 عشرات"],correct:0,explain:"83 يتكون من 8 عشرات و3 آحاد."},
 {prompt:"أي تحليل صحيح للعدد  forty".replace("forty","٤٦")+"؟",options:["40 + 6","4 + 60","6 + 4"],correct:0,explain:"46 = 40 + 6."},
 {prompt:"أي العددين أكبر؟ 58 أم 85",options:["58","85","متساويان"],correct:1,explain:"85 أكبر لأن فيه 8 عشرات."}]}
 ]
},

{
 id:"week2-day1",day:"الأحد",title:"أكتشف الأنماط العددية",goal:"أتعرف إلى النمط وأحدد القاعدة التي تتكرر.",
 stages:[
 {name:"حديقة الأنماط",minutes:3,type:"intro",prompt:"أهلًا بك في حديقة الأنماط! لاحظي كيف تتكرر الألوان والأعداد، ثم اكتشفي القاعدة.",visual:'<div class="adventure-scene"><span>🌷</span><span>🌼</span><span>🌷</span><span>🌼</span></div><p class="visual-caption">وردة، زهرة، وردة، زهرة... ما الشكل التالي؟</p>'},
 {name:"ما النمط؟",minutes:4,type:"learn",prompt:"النمط ترتيب يتكرر وفق قاعدة. قد تكون القاعدة إضافة العدد نفسه كل مرة، مثل 2، 4، 6، 8؛ نضيف 2 في كل خطوة.",visual:'<div class="pattern-row"><span>٢</span><b>→</b><span>٤</span><b>→</b><span>٦</span><b>→</b><span>٨</span></div><p class="visual-caption">القاعدة: نضيف ٢ كل مرة.</p>',questions:[{prompt:"ما العدد التالي في النمط: 5، 10، 15، ...؟",options:["16","20","25"],correct:1,explain:"نضيف 5 كل مرة، إذن العدد التالي 20."}]},
 {name:"أكملي السلسلة",minutes:5,type:"practice",prompt:"راقبي الفرق بين كل عدد والذي يليه، ثم اختاري العدد الناقص.",visual:'<div class="game-scene"><span>🔢</span><span>🧩</span><span>✨</span></div>',questions:[
 {prompt:"3، 6، 9، 12، ...",options:["13","14","15"],correct:2,explain:"نضيف 3، لذلك 12 + 3 = 15."},
 {prompt:"20، 30، 40، ...",options:["45","50","60"],correct:1,explain:"نضيف عشرة في كل مرة، فالعدد التالي 50."},
 {prompt:"18، 16، 14، ...",options:["13","12","10"],correct:1,explain:"نطرح 2 في كل مرة، فالعدد التالي 12."}]},
 {name:"تحدي خبيرة الأنماط",minutes:5,type:"challenge",prompt:"بعض الأنماط تصعد وبعضها ينخفض. اكتشفي القاعدة قبل الإجابة.",visual:'<div class="guardian-scene"><span>🦋</span><span>🔍</span><span>🏅</span></div>',questions:[
 {prompt:"ما قاعدة النمط 10، 20، 30، 40؟",options:["نضيف 5","نضيف 10","نطرح 10"],correct:1,explain:"كل عدد يزيد عشرة عن العدد السابق."},
 {prompt:"أكملي: 45، 40، 35، ...",options:["25","30","32"],correct:1,explain:"نطرح 5 كل مرة، إذن 35 - 5 = 30."},
 {prompt:"أي نمط يزيد بمقدار 2؟",options:["2، 4، 6، 8","1، 3، 6، 10","9، 8، 7، 6"],correct:0,explain:"النمط الأول يزيد بمقدار 2 في كل خطوة."}]},
 {name:"اختبار صديقة الأنماط",minutes:3,type:"quiz",prompt:"ثلاثة أسئلة لتتأكدي أنك أتقنتِ الأنماط العددية.",visual:'<div class="medal-scene"><span>🏅</span><span>🔢</span><span>🌟</span></div>',questions:[
 {prompt:"ما العدد التالي: 7، 14، 21، ...؟",options:["27","28","29"],correct:1,explain:"نضيف 7، فيكون العدد التالي 28."},
 {prompt:"أكملي: 50، 40، 30، ...",options:["25","20","10"],correct:1,explain:"نطرح 10، فالعدد التالي 20."},
 {prompt:"ما قاعدة النمط 4، 8، 12، 16؟",options:["نضيف 2","نضيف 3","نضيف 4"],correct:2,explain:"نضيف أربعة في كل مرة."}]}
 ]
},
{
 id:"week2-day2",day:"الاثنين",title:"أعدّ قفزيًا وأقرأ لوحة المئة",goal:"أعدّ بالعشرات والخمسات وأحدد الأعداد على لوحة المئة.",
 stages:[
 {name:"لوحة المئة",minutes:3,type:"intro",prompt:"اليوم سنزور لوحة المئة. سنقفز بين الأعداد بدلًا من عدّها واحدًا واحدًا.",visual:'<div class="adventure-scene"><span>🗺️</span><span>💯</span><span>🚀</span></div><p class="visual-caption">القفز بالعشرات يجعل العد أسرع.</p>'},
 {name:"القفز بالعشرات",minutes:4,type:"learn",prompt:"عندما نبدأ من 10 ونضيف عشرة كل مرة نحصل على 10، 20، 30، 40، 50. رقم الآحاد يبقى صفرًا.",visual:'<div class="pattern-row"><span>١٠</span><b>→</b><span>٢٠</span><b>→</b><span>٣٠</span><b>→</b><span>٤٠</span></div>',questions:[{prompt:"ما العدد الذي يأتي بعد 60 عند العد بالعشرات؟",options:["61","65","70"],correct:2,explain:"بعد 60 بعشرة واحدة نصل إلى 70."}]},
 {name:"عدّي بالقفز",minutes:5,type:"practice",prompt:"تخيلي أنك تقفزين على لوحة المئة. اختاري العدد الذي تهبطين عليه.",visual:'<div class="game-scene"><span>🦘</span><span>🔟</span><span>💯</span></div>',questions:[
 {prompt:"5، 10، 15، ...",options:["16","20","25"],correct:1,explain:"نضيف خمسة، فالعدد التالي 20."},
 {prompt:"30، 40، 50، ...",options:["55","60","70"],correct:1,explain:"نضيف عشرة، فالعدد التالي 60."},
 {prompt:"ابدئي من 22 واقفزي عشرة واحدة. أين تصلين؟",options:["23","32","42"],correct:1,explain:"22 + 10 = 32."}]},
 {name:"تحدي القفزات",minutes:5,type:"challenge",prompt:"انتبهي إلى نقطة البداية وعدد القفزات.",visual:'<div class="guardian-scene"><span>🐰</span><span>🎯</span><span>⭐</span></div>',questions:[
 {prompt:"ابدئي من 15 واقفزي 5، ثم 5. أين تصلين؟",options:["20","25","30"],correct:1,explain:"15 ثم 20 ثم 25."},
 {prompt:"ما العدد الخامس عند العد بالعشرات بدءًا من 10؟",options:["40","50","60"],correct:1,explain:"10، 20، 30، 40، 50."},
 {prompt:"أي الأعداد يأتي بين 65 و75 عند القفز بالعشرات؟",options:["66","70","80"],correct:1,explain:"70 يقع بين 65 و75."}]},
 {name:"اختبار لوحة المئة",minutes:3,type:"quiz",prompt:"اختبار قصير في العد القفزي.",visual:'<div class="medal-scene"><span>🏅</span><span>💯</span><span>🌟</span></div>',questions:[
 {prompt:"40، 50، 60، ...",options:["65","70","80"],correct:1,explain:"العدد التالي 70."},
 {prompt:"ما العدد الذي يسبق 35 بخمسة؟",options:["25","30","40"],correct:1,explain:"35 - 5 = 30."},
 {prompt:"22، 32، 42، ...",options:["43","50","52"],correct:2,explain:"نضيف عشرة، فيكون العدد 52."}]}
 ]
},
{
 id:"week2-day3",day:"الثلاثاء",title:"أقدّر الكميات",goal:"أستخدم التقدير لأحدد كمية قريبة قبل العد الدقيق.",
 stages:[
 {name:"متجر الألعاب",minutes:3,type:"intro",prompt:"في متجر الألعاب نحتاج أحيانًا إلى تقدير عدد الأشياء بسرعة قبل عدّها واحدة واحدة.",visual:'<div class="adventure-scene"><span>🧸</span><span>🛍️</span><span>🔢</span></div>'},
 {name:"ما معنى التقدير؟",minutes:4,type:"learn",prompt:"التقدير هو تخمين قريب ومعقول للكمية. ننظر إلى المجموعة ونقارنها بمجموعات نعرف عددها، ثم نختار عددًا قريبًا.",visual:'<div class="estimate-scene"><span>🍎 🍎 🍎 🍎 🍎</span><span>🍎 🍎 🍎 🍎 🍎</span><b>حوالي ١٠ تفاحات</b></div>',questions:[{prompt:"إذا رأيت مجموعة فيها نحو 20 قطعة، فأي تقدير مناسب؟",options:["2","20","90"],correct:1,explain:"20 هو التقدير الأقرب للمجموعة."}]},
 {name:"اختاري التقدير الأقرب",minutes:5,type:"practice",prompt:"لا تحتاجين إلى عدّ كل شيء. اختاري العدد الأقرب لما تصفينه.",visual:'<div class="game-scene"><span>🍇</span><span>🧺</span><span>🔍</span></div>',questions:[
 {prompt:"مجموعة أكبر قليلًا من 10 وأقل من 20. أي تقدير مناسب؟",options:["15","50","90"],correct:0,explain:"15 تقدير يقع بين 10 و20."},
 {prompt:"مجموعة قريبة من 30. أي تقدير تختارين؟",options:["3","30","80"],correct:1,explain:"30 هو العدد القريب من الكمية."},
 {prompt:"هل التقدير يحتاج دائمًا إلى عد كل عنصر؟",options:["نعم","لا"],correct:1,explain:"لا، التقدير يساعدنا على إيجاد كمية قريبة بسرعة."}]},
 {name:"تحدي المتجر",minutes:5,type:"challenge",prompt:"فكري في حجم المجموعة، ثم اختاري التقدير المعقول.",visual:'<div class="guardian-scene"><span>🛒</span><span>🧠</span><span>🎯</span></div>',questions:[
 {prompt:"على رف صغير نحو 8 كتب. أي تقدير أقرب؟",options:["10","40","80"],correct:0,explain:"10 قريب من 8."},
 {prompt:"في صندوق كبير نحو 45 كرة. أي تقدير أقرب؟",options:["5","40","90"],correct:1,explain:"40 أقرب إلى 45 من الخيارات الأخرى."},
 {prompt:"لديك 19 قلمًا تقريبًا. أي تقدير مناسب؟",options:["20","2","70"],correct:0,explain:"20 أقرب عدد إلى 19."}]},
 {name:"اختبار التقدير",minutes:3,type:"quiz",prompt:"اختبري قدرتك على اختيار تقدير معقول.",visual:'<div class="medal-scene"><span>🏅</span><span>🧺</span><span>🌟</span></div>',questions:[
 {prompt:"أي تقدير أقرب إلى 29؟",options:["3","30","90"],correct:1,explain:"30 هو الأقرب إلى 29."},
 {prompt:"أي تقدير أقرب إلى 51؟",options:["10","50","100"],correct:1,explain:"50 هو الأقرب إلى 51."},
 {prompt:"التقدير هو:",options:["إجابة قريبة معقولة","عدّ دقيق دائمًا","اختيار عشوائي"],correct:0,explain:"التقدير تخمين قريب ومعقول."}]}
 ]
},
{
 id:"week2-day4",day:"الأربعاء",title:"أرتّب الأعداد",goal:"أرتب مجموعة أعداد تصاعديًا وتنازليًا.",
 stages:[
 {name:"سباق الأعداد",minutes:3,type:"intro",prompt:"الأعداد تستعد لسباق! سنرتبها من الأصغر إلى الأكبر، ثم من الأكبر إلى الأصغر.",visual:'<div class="adventure-scene"><span>🏁</span><span>🔢</span><span>🏃‍♀️</span></div>'},
 {name:"تصاعدي وتنازلي",minutes:4,type:"learn",prompt:"التصاعدي يعني نبدأ بالأصغر ثم الأكبر. التنازلي يعني نبدأ بالأكبر ثم الأصغر.",visual:'<div class="pattern-row"><span>١٢</span><b>←</b><span>٢٤</span><b>←</b><span>٣٦</span></div><p class="visual-caption">من اليسار إلى اليمين: ترتيب تصاعدي.</p>',questions:[{prompt:"أي ترتيب يبدأ بالأصغر؟",options:["تنازلي","تصاعدي","عشوائي"],correct:1,explain:"الترتيب التصاعدي يبدأ بالأصغر."}]},
 {name:"رتبي المجموعة",minutes:5,type:"practice",prompt:"قارني العشرات أولًا، ثم رتبي الأعداد.",visual:'<div class="game-scene"><span>🥇</span><span>🥈</span><span>🥉</span></div>',questions:[
 {prompt:"رتبي 12، 21، 18 تصاعديًا.",options:["12، 18، 21","21، 18، 12","18، 12، 21"],correct:0,explain:"12 أصغر ثم 18 ثم 21."},
 {prompt:"رتبي 35، 53، 25 تصاعديًا.",options:["53، 35، 25","25، 35، 53","35، 25، 53"],correct:1,explain:"25 ثم 35 ثم 53."},
 {prompt:"رتبي 40، 10، 30 تنازليًا.",options:["10، 30، 40","30، 40، 10","40، 30، 10"],correct:2,explain:"التنازلي يبدأ بالأكبر: 40 ثم 30 ثم 10."}]},
 {name:"تحدي قائدة السباق",minutes:5,type:"challenge",prompt:"تأكدي من اتجاه الترتيب قبل اختيار الإجابة.",visual:'<div class="guardian-scene"><span>🏆</span><span>🏁</span><span>👑</span></div>',questions:[
 {prompt:"أي مجموعة مرتبة تصاعديًا؟",options:["9، 19، 29","29، 19، 9","19، 9، 29"],correct:0,explain:"كل عدد أكبر من الذي قبله."},
 {prompt:"أي مجموعة مرتبة تنازليًا؟",options:["14، 24، 34","34، 24، 14","24، 34، 14"],correct:1,explain:"نبدأ بـ34 ثم 24 ثم 14."},
 {prompt:"ما العدد الأوسط بعد ترتيب 17، 71، 27 تصاعديًا؟",options:["17","27","71"],correct:1,explain:"الترتيب 17، 27، 71، والعدد الأوسط 27."}]},
 {name:"اختبار الترتيب",minutes:3,type:"quiz",prompt:"ثلاثة أسئلة لإنهاء مغامرة الترتيب.",visual:'<div class="medal-scene"><span>🏅</span><span>🔢</span><span>🌟</span></div>',questions:[
 {prompt:"رتبي 22، 12، 32 تصاعديًا.",options:["12، 22، 32","32، 22، 12","22، 12، 32"],correct:0,explain:"12 ثم 22 ثم 32."},
 {prompt:"رتبي 8، 80، 18 تصاعديًا.",options:["80، 18، 8","8، 18، 80","18، 8، 80"],correct:1,explain:"8 أصغر من 18، و18 أصغر من 80."},
 {prompt:"الترتيب التنازلي يبدأ من:",options:["الأصغر","الأكبر","الصفر دائمًا"],correct:1,explain:"التنازلي يبدأ بالأكبر."}]}
 ]
},
{
 id:"week2-day5",day:"الخميس",title:"أقارن الأعداد وأستخدم الرموز",goal:"أقارن الأعداد وأستخدم أكبر من وأصغر من ويساوي.",
 stages:[
 {name:"ميزان المقارنة",minutes:3,type:"intro",prompt:"في مدينة المقارنة يوجد ميزان يساعدنا على معرفة العدد الأكبر والعدد الأصغر.",visual:'<div class="adventure-scene"><span>⚖️</span><span>🔢</span><span>✨</span></div>'},
 {name:"الرموز الثلاثة",minutes:4,type:"learn",prompt:"نستخدم الرمز > بمعنى أكبر من، والرمز < بمعنى أصغر من، والرمز = بمعنى يساوي. ابدئي بمقارنة العشرات.",visual:'<div class="symbol-row"><span>٣٥</span><b> &gt; </b><span>٢٨</span><b> · </b><span>١٢</span><b> = </b><span>١٢</span></div>',questions:[{prompt:"أي رمز نضع بين 45 و32؟",options:["<",">","="],correct:1,explain:"45 أكبر من 32، لذلك نستخدم >."}]},
 {name:"اختاري الرمز",minutes:5,type:"practice",prompt:"قارني العددين ثم اختاري الرمز المناسب.",visual:'<div class="game-scene"><span>⚖️</span><span>🔎</span><span>🧮</span></div>',questions:[
 {prompt:"18 __ 21",options:[">","<","="],correct:1,explain:"18 أصغر من 21."},
 {prompt:"67 __ 45",options:[">","<","="],correct:0,explain:"67 أكبر من 45."},
 {prompt:"30 __ 30",options:[">","<","="],correct:2,explain:"العددان متساويان."}]},
 {name:"تحدي ميزان الأعداد",minutes:5,type:"challenge",prompt:"بعض الأعداد متقاربة؛ ركزي على العشرات ثم الآحاد.",visual:'<div class="guardian-scene"><span>🦉</span><span>⚖️</span><span>🎯</span></div>',questions:[
 {prompt:"54 __ 59",options:[">","<","="],correct:1,explain:"العشرات متساوية، و4 آحاد أقل من 9 آحاد."},
 {prompt:"80 __ 8",options:[">","<","="],correct:0,explain:"80 فيه 8 عشرات، وهو أكبر من 8 آحاد."},
 {prompt:"42 __ 42",options:[">","<","="],correct:2,explain:"العددان متساويان."}]},
 {name:"اختبار الرموز",minutes:3,type:"quiz",prompt:"أجيبي عن الأسئلة الثلاثة لتحصلي على وسام المقارنة.",visual:'<div class="medal-scene"><span>🏅</span><span>⚖️</span><span>🌟</span></div>',questions:[
 {prompt:"29 __ 31",options:[">","<","="],correct:1,explain:"29 أصغر من 31."},
 {prompt:"76 __ 67",options:[">","<","="],correct:0,explain:"76 أكبر من 67."},
 {prompt:"55 __ 55",options:[">","<","="],correct:2,explain:"العددان متساويان."}]}
 ]
},
{
 id:"week2-day6",day:"الجمعة",title:"مراجعة ممتعة: رحلة الأعداد",goal:"أراجع الأنماط والعد القفزي والتقدير والترتيب والمقارنة.",
 stages:[
 {name:"خريطة الكنز",minutes:3,type:"intro",prompt:"وصلتِ إلى خريطة الكنز! ستجمعين المفاتيح من مهارات الأسبوع كله.",visual:'<div class="adventure-scene"><span>🗺️</span><span>🗝️</span><span>💎</span></div>'},
 {name:"محطة الأنماط والعد",minutes:4,type:"learn",prompt:"تذكري: اكتشفي القاعدة في النمط، واقفزي بالخمسة أو العشرة لتعدّي بسرعة.",visual:'<div class="pattern-row"><span>١٠</span><b>→</b><span>١٥</span><b>→</b><span>٢٠</span></div>',questions:[{prompt:"ما العدد التالي: 25، 30، 35؟",options:["36","40","45"],correct:1,explain:"نضيف خمسة، فالعدد التالي 40."}]},
 {name:"محطة الترتيب والتقدير",minutes:5,type:"practice",prompt:"اختاري الإجابة التي تجمع بين التفكير الدقيق والتقدير المعقول.",visual:'<div class="game-scene"><span>📚</span><span>🧺</span><span>🔢</span></div>',questions:[
 {prompt:"رتبي 14، 41، 24 تصاعديًا.",options:["14، 24، 41","41، 24، 14","24، 14، 41"],correct:0,explain:"14 ثم 24 ثم 41."},
 {prompt:"أي عدد أقرب إلى 49؟",options:["10","50","90"],correct:1,explain:"50 يبعد واحدًا فقط عن 49."},
 {prompt:"ما العدد التالي: 30، 40، 50؟",options:["55","60","70"],correct:1,explain:"نضيف عشرة، فالعدد التالي 60."}]},
 {name:"تحدي الكنز",minutes:5,type:"challenge",prompt:"أنت قريبة من الكنز! أجيبي عن كل تحدٍّ بهدوء.",visual:'<div class="guardian-scene"><span>🦉</span><span>💎</span><span>🔐</span></div>',questions:[
 {prompt:"أي رمز صحيح: 38 __ 83؟",options:[">","<","="],correct:1,explain:"38 أصغر من 83."},
 {prompt:"أكملي: 9، 18، 27، ...",options:["30","36","37"],correct:1,explain:"نضيف 9، فالعدد التالي 36."},
 {prompt:"رتبي 60، 6، 16 تنازليًا.",options:["6، 16، 60","60، 16، 6","16، 60، 6"],correct:1,explain:"60 أكبر ثم 16 ثم 6."}]},
 {name:"اختبار مراجعة الأسبوع",minutes:3,type:"quiz",prompt:"اختبار المراجعة: اجمعي ثلاث نجوم جديدة.",visual:'<div class="medal-scene"><span>🏅</span><span>💎</span><span>🌟</span></div>',questions:[
 {prompt:"أكملي: 12، 22، 32، ...",options:["40","42","52"],correct:1,explain:"نضيف عشرة، فالعدد التالي 42."},
 {prompt:"أي ترتيب تصاعدي صحيح؟",options:["45، 35، 25","25، 35، 45","35، 25، 45"],correct:1,explain:"نبدأ بالأصغر 25."},
 {prompt:"أي رمز صحيح: 71 __ 17؟",options:["<",">","="],correct:1,explain:"71 أكبر من 17."}]}
 ]
},
{
 id:"week2-day7",day:"السبت",title:"اختبار الأسبوع الثاني والاحتفال",goal:"أثبت ما تعلمته في مهارات الأعداد حتى 100.",
 stages:[
 {name:"استعدي للاحتفال",minutes:3,type:"intro",prompt:"هذا يوم إنجازك! راجعي القواعد وخذي وقتك في قراءة كل سؤال.",visual:'<div class="adventure-scene"><span>🎉</span><span>👑</span><span>🏆</span></div>'},
 {name:"مراجعة القواعد",minutes:4,type:"learn",prompt:"النمط له قاعدة، والتقدير عدد قريب، والترتيب التصاعدي من الأصغر للأكبر، والمقارنة بالرموز > و< و=.",visual:'<div class="pattern-row"><span>٢٥</span><b> &lt; </b><span>٥٢</span><b> · </b><span>٣٠</span><b> = </b><span>٣٠</span></div>',questions:[{prompt:"ما معنى الترتيب التصاعدي؟",options:["من الأكبر للأصغر","من الأصغر للأكبر","ترتيب عشوائي"],correct:1,explain:"التصاعدي يبدأ بالأصغر ويتجه للأكبر."}]},
 {name:"تدريب الاستعداد",minutes:5,type:"practice",prompt:"هذه أسئلة تدريبية قبل اختبار الأسبوع.",visual:'<div class="game-scene"><span>📝</span><span>💡</span><span>⭐</span></div>',questions:[
 {prompt:"أكملي: 15، 20، 25، ...",options:["28","30","35"],correct:1,explain:"نضيف خمسة، فالعدد التالي 30."},
 {prompt:"أي عدد أقرب إلى 68؟",options:["60","30","90"],correct:0,explain:"60 يبعد 8، وهو الأقرب."},
 {prompt:"أي رمز صحيح: 44 __ 44؟",options:[">","<","="],correct:2,explain:"العددان متساويان."}]},
 {name:"تحدي النجمة الذهبية",minutes:5,type:"challenge",prompt:"ثلاثة تحديات أخيرة. أنت تستطيعين!",visual:'<div class="guardian-scene"><span>🦋</span><span>👑</span><span>🌟</span></div>',questions:[
 {prompt:"رتبي 19، 91، 29 تصاعديًا.",options:["19، 29، 91","91، 29، 19","29، 19، 91"],correct:0,explain:"19 ثم 29 ثم 91."},
 {prompt:"أكملي: 70، 60، 50، ...",options:["45","40","30"],correct:1,explain:"نطرح عشرة، فالعدد التالي 40."},
 {prompt:"أي عدد يساوي 5 عشرات و3 آحاد؟",options:["35","53","503"],correct:1,explain:"5 عشرات = 50، ومع 3 آحاد يصبح 53."}]},
 {name:"اختبار الأسبوع الثاني",minutes:3,type:"quiz",prompt:"اختبارك النهائي لهذا الأسبوع. بالتوفيق يا بطلة!",visual:'<div class="medal-scene"><span>🏆</span><span>🎖️</span><span>🌟</span></div>',questions:[
 {prompt:"ما العدد التالي: 6، 12، 18، ...؟",options:["22","24","26"],correct:1,explain:"نضيف 6، فالعدد التالي 24."},
 {prompt:"أي ترتيب تنازلي صحيح؟",options:["12، 22، 32","32، 22، 12","22، 32، 12"],correct:1,explain:"التنازلي يبدأ بالأكبر."},
 {prompt:"أي رمز صحيح: 58 __ 85؟",options:[">","<","="],correct:1,explain:"58 أصغر من 85."}]}
 ]
}

];
let activeDay=dayPlans[0],stages=activeDay.stages,currentStage=0,currentQuestion=0,answeredCorrectly=false,answers=[];
const weekButton=document.getElementById("lesson-week-button"),weekSection=document.querySelector(".week");
const launch=document.querySelector(".lesson-launch"),activity=document.getElementById("lesson-activity"),finished=document.getElementById("lesson-finished"),title=document.getElementById("lesson-question-title"),prompt=document.getElementById("lesson-question-prompt"),visual=document.getElementById("lesson-visual"),options=document.getElementById("lesson-options"),feedback=document.getElementById("lesson-feedback"),count=document.getElementById("lesson-question-count"),nextButton=document.getElementById("lesson-next-button"),retryButton=document.getElementById("lesson-retry-button"),saveStatus=document.getElementById("lesson-save-status"),stageName=document.getElementById("lesson-stage-name"),stageTime=document.getElementById("lesson-stage-time"),stageProgress=document.getElementById("lesson-stage-progress");
const speakButton=document.getElementById("lesson-speak-button");
function speakCurrentContent(){
 if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){
  if(feedback)feedback.textContent="ميزة القراءة الصوتية غير متاحة في هذا المتصفح.";
  return;
 }
 window.speechSynthesis.cancel();
 const stage=stages[currentStage];
 const q=stage.type==="intro"?null:stage.questions[currentQuestion];
 const utterance=new SpeechSynthesisUtterance([stage.prompt,q?.prompt].filter(Boolean).join(". "));
 utterance.lang="ar-SA";
 utterance.rate=0.88;
 const voices=window.speechSynthesis.getVoices();
 const arabicVoice=voices.find(voice=>voice.lang.toLowerCase().startsWith("ar"));
 if(arabicVoice)utterance.voice=arabicVoice;
 speakButton.textContent="🔊 جارٍ الاستماع...";
 utterance.onend=()=>{speakButton.textContent="🔊 استمعي إلى الشرح";};
 utterance.onerror=()=>{speakButton.textContent="🔊 أعيدي الاستماع";};
 window.speechSynthesis.speak(utterance);
}
speakButton?.addEventListener("click",speakCurrentContent);
function renderStage(){const stage=stages[currentStage];currentQuestion=0;answeredCorrectly=stage.type==="intro";title.textContent=stage.name;prompt.textContent=stage.prompt;visual.innerHTML=stage.visual;options.replaceChildren();feedback.textContent=stage.type==="intro"?"اضغطي على زر الانطلاق عندما تكونين مستعدة.":"";feedback.className="lesson-feedback";count.textContent=`اليوم ${activeDay.day} · المحطة ${currentStage+1} من ${stages.length}`;if(stageName)stageName.textContent=stage.name;if(stageTime)stageTime.textContent=`الوقت المقترح: ${stage.minutes} دقائق`;if(stageProgress)stageProgress.style.width=`${((currentStage+1)/stages.length)*100}%`;nextButton.disabled=!answeredCorrectly;nextButton.textContent=currentStage===stages.length-1?"إنهاء اليوم":"متابعة";if(stage.type!=="intro")renderQuestion();}
function renderQuestion(){const stage=stages[currentStage],q=stage.questions[currentQuestion];answeredCorrectly=false;count.textContent=`${activeDay.day} · المحطة ${currentStage+1} من ${stages.length} · السؤال ${currentQuestion+1} من ${stage.questions.length}`;prompt.textContent=q.prompt;feedback.textContent="اختاري إجابتك.";feedback.className="lesson-feedback";nextButton.disabled=true;nextButton.textContent=currentStage===stages.length-1&&currentQuestion===stage.questions.length-1?"احصلي على الوسام":"السؤال التالي";options.replaceChildren();q.options.forEach((option,index)=>{const button=document.createElement("button");button.type="button";button.className="lesson-option";button.textContent=option;button.addEventListener("click",()=>{if(answeredCorrectly)return;if(stage.type==="quiz"&&answers[currentQuestion]===undefined)answers[currentQuestion]=index;if(index===q.correct){answeredCorrectly=true;feedback.textContent=q.explain;feedback.classList.add("correct");nextButton.disabled=false;[...options.children].forEach((item,i)=>{item.disabled=true;if(i===index)item.classList.add("chosen-correct");});}else{feedback.textContent="محاولة جميلة! أعيدي التفكير، ثم حاولي مرة أخرى. 🌷";feedback.classList.add("try-again");button.classList.add("chosen-wrong");}});options.append(button);});}
function startDay(dayId){window.speechSynthesis?.cancel?.();activeDay=dayPlans.find(day=>day.id===dayId)||dayPlans[0];stages=activeDay.stages;currentStage=0;currentQuestion=0;answers=[];if(saveStatus)saveStatus.textContent="";if(launch)launch.hidden=true;document.querySelector(".week")?.setAttribute("hidden","");finished.hidden=true;activity.hidden=false;renderStage();activity.scrollIntoView?.({behavior:"smooth",block:"start"});}
function advance(){const stage=stages[currentStage];if(!answeredCorrectly)return;if(stage.type!=="intro"&&currentQuestion<stage.questions.length-1){currentQuestion++;renderQuestion();return;}if(currentStage<stages.length-1){currentStage++;renderStage();return;}activity.hidden=true;finished.hidden=false;const heading=finished.querySelector("h2");const paragraph=finished.querySelector("p:not(#lesson-save-status)");if(heading)heading.textContent="أحسنتِ يا جمانة!";if(paragraph)paragraph.textContent=`أنهيتِ ${activeDay.title}. فخورة بكِ يا بطلة!`;saveAttempt();}
async function saveAttempt(){if(!saveStatus)return;saveStatus.textContent="جارٍ حفظ إنجازك...";if(typeof window.saveJumanaLessonAttempt!=="function"){saveStatus.textContent="لم يكتمل اتصال الحفظ. أعيدي تحميل الصفحة وحاولي مرة أخرى.";return;}try{await window.saveJumanaLessonAttempt({lessonId:activeDay.id,answers});saveStatus.textContent="تم حفظ إنجازك بنجاح! 🌟";window.dispatchEvent(new CustomEvent("jumana-day-completed",{detail:{lessonId:activeDay.id}}));}catch(error){console.error("Saving lesson attempt failed:",error);saveStatus.textContent="لم نتمكن من حفظ المحاولة. تحققي من الاتصال والصلاحيات.";} }
document.querySelectorAll("[data-week-day]").forEach(button=>button.addEventListener("click",()=>startDay(button.dataset.weekDay)));
retryButton?.addEventListener("click",()=>startDay(activeDay.id));weekButton?.addEventListener("click",()=>{finished.hidden=true;activity.hidden=true;if(weekSection)weekSection.hidden=false;if(launch)launch.hidden=true;weekSection?.scrollIntoView?.({behavior:"smooth",block:"start"});});nextButton?.addEventListener("click",advance);
