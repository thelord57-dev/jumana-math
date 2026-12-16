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
}
];
let activeDay=dayPlans[0],stages=activeDay.stages,currentStage=0,currentQuestion=0,answeredCorrectly=false,answers=[];
const weekButton=document.getElementById("lesson-week-button"),weekSection=document.querySelector(".week");
const launch=document.querySelector(".lesson-launch"),activity=document.getElementById("lesson-activity"),finished=document.getElementById("lesson-finished"),title=document.getElementById("lesson-question-title"),prompt=document.getElementById("lesson-question-prompt"),visual=document.getElementById("lesson-visual"),options=document.getElementById("lesson-options"),feedback=document.getElementById("lesson-feedback"),count=document.getElementById("lesson-question-count"),nextButton=document.getElementById("lesson-next-button"),retryButton=document.getElementById("lesson-retry-button"),saveStatus=document.getElementById("lesson-save-status"),stageName=document.getElementById("lesson-stage-name"),stageTime=document.getElementById("lesson-stage-time"),stageProgress=document.getElementById("lesson-stage-progress");
function renderStage(){const stage=stages[currentStage];currentQuestion=0;answeredCorrectly=stage.type==="intro";title.textContent=stage.name;prompt.textContent=stage.prompt;visual.innerHTML=stage.visual;options.replaceChildren();feedback.textContent=stage.type==="intro"?"اضغطي على زر الانطلاق عندما تكونين مستعدة.":"";feedback.className="lesson-feedback";count.textContent=`اليوم ${activeDay.day} · المحطة ${currentStage+1} من ${stages.length}`;if(stageName)stageName.textContent=stage.name;if(stageTime)stageTime.textContent=`الوقت المقترح: ${stage.minutes} دقائق`;if(stageProgress)stageProgress.style.width=`${((currentStage+1)/stages.length)*100}%`;nextButton.disabled=!answeredCorrectly;nextButton.textContent=currentStage===stages.length-1?"إنهاء اليوم":"متابعة";if(stage.type!=="intro")renderQuestion();}
function renderQuestion(){const stage=stages[currentStage],q=stage.questions[currentQuestion];answeredCorrectly=false;count.textContent=`${activeDay.day} · المحطة ${currentStage+1} من ${stages.length} · السؤال ${currentQuestion+1} من ${stage.questions.length}`;prompt.textContent=q.prompt;feedback.textContent="اختاري إجابتك.";feedback.className="lesson-feedback";nextButton.disabled=true;nextButton.textContent=currentStage===stages.length-1&&currentQuestion===stage.questions.length-1?"احصلي على الوسام":"السؤال التالي";options.replaceChildren();q.options.forEach((option,index)=>{const button=document.createElement("button");button.type="button";button.className="lesson-option";button.textContent=option;button.addEventListener("click",()=>{if(answeredCorrectly)return;if(stage.type==="quiz"&&answers[currentQuestion]===undefined)answers[currentQuestion]=index;if(index===q.correct){answeredCorrectly=true;feedback.textContent=q.explain;feedback.classList.add("correct");nextButton.disabled=false;[...options.children].forEach((item,i)=>{item.disabled=true;if(i===index)item.classList.add("chosen-correct");});}else{feedback.textContent="محاولة جميلة! أعيدي التفكير، ثم حاولي مرة أخرى. 🌷";feedback.classList.add("try-again");button.classList.add("chosen-wrong");}});options.append(button);});}
function startDay(dayId){activeDay=dayPlans.find(day=>day.id===dayId)||dayPlans[0];stages=activeDay.stages;currentStage=0;currentQuestion=0;answers=[];if(saveStatus)saveStatus.textContent="";if(launch)launch.hidden=true;document.querySelector(".week")?.setAttribute("hidden","");finished.hidden=true;activity.hidden=false;renderStage();activity.scrollIntoView?.({behavior:"smooth",block:"start"});}
function advance(){const stage=stages[currentStage];if(!answeredCorrectly)return;if(stage.type!=="intro"&&currentQuestion<stage.questions.length-1){currentQuestion++;renderQuestion();return;}if(currentStage<stages.length-1){currentStage++;renderStage();return;}activity.hidden=true;finished.hidden=false;const heading=finished.querySelector("h2");const paragraph=finished.querySelector("p:not(#lesson-save-status)");if(heading)heading.textContent="أحسنتِ يا جمانة!";if(paragraph)paragraph.textContent=`أنهيتِ ${activeDay.title}. فخورة بكِ يا بطلة!`;saveAttempt();}
async function saveAttempt(){if(!saveStatus)return;saveStatus.textContent="جارٍ حفظ إنجازك...";if(typeof window.saveJumanaLessonAttempt!=="function"){saveStatus.textContent="لم يكتمل اتصال الحفظ. أعيدي تحميل الصفحة وحاولي مرة أخرى.";return;}try{await window.saveJumanaLessonAttempt({lessonId:activeDay.id,answers});saveStatus.textContent="تم حفظ إنجازك بنجاح! 🌟";window.dispatchEvent(new CustomEvent("jumana-day-completed",{detail:{lessonId:activeDay.id}}));}catch(error){console.error("Saving lesson attempt failed:",error);saveStatus.textContent="لم نتمكن من حفظ المحاولة. تحققي من الاتصال والصلاحيات.";} }
document.querySelectorAll("[data-week-day]").forEach(button=>button.addEventListener("click",()=>startDay(button.dataset.weekDay)));
retryButton?.addEventListener("click",()=>startDay(activeDay.id));weekButton?.addEventListener("click",()=>{finished.hidden=true;activity.hidden=true;if(weekSection)weekSection.hidden=false;if(launch)launch.hidden=true;weekSection?.scrollIntoView?.({behavior:"smooth",block:"start"});});nextButton?.addEventListener("click",advance);
