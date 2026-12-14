// مغامرة تفاعلية متكاملة مدتها التعليمية المستهدفة 20 دقيقة.
const lessonId = "place-value-ones-tens";
const stages = [
 {name:"بوابة مدينة الأعداد",minutes:3,type:"intro",prompt:"وصلت جمانة إلى مدينة الأعداد، لكن بوابة الكنز لا تفتح إلا لمن تعرف سر العشرة! هل أنت مستعدة للمغامرة؟",visual:'<div class="adventure-scene"><span class="scene-emoji">🏰</span><span class="scene-emoji">🗝️</span><span class="scene-emoji">🎁</span></div><p class="visual-caption">مهمتك: اكتشاف كيف تتحول 10 آحاد إلى عشرة واحدة.</p>'},
 {name:"اكتشفي سر العشرة",minutes:4,type:"learn",prompt:"عدّي المكعبات الصغيرة. عندما نجمع 10 آحاد ونضمها في حزمة واحدة، نحصل على عشرة واحدة.",visual:'<div class="blocks-demo"><div class="ten-rod"><span>١٠</span><small>عشرة واحدة</small></div><div class="ones-demo"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><p class="visual-caption">كل مكعب صغير = آحاد واحد، والحزمة = عشرة.</p>',questions:[{prompt:"إذا جمعنا 10 مكعبات آحاد، فماذا نحصل؟",options:["عشرة واحدة","خمسة آحاد","مئة واحدة"],correct:0,explain:"أحسنتِ! عشرة آحاد تكوّن عشرة واحدة."}]},
 {name:"لعبة صانعة الأعداد",minutes:5,type:"practice",prompt:"ساعدي جمانة في تركيب الأعداد. فكّري في العشرات أولًا، ثم الآحاد.",visual:'<div class="game-scene"><span>🧺</span><span>🟦</span><span>🟨</span><span>🧩</span></div><p class="visual-caption">اختاري الإجابة الصحيحة لتنتقلي إلى المهمة التالية.</p>',questions:[
  {prompt:"في العدد 20، كم عشرة؟",options:["عشرتان","عشرة واحدة","عشر آحاد"],correct:0,explain:"صحيح! 20 تعني عشرتين."},
  {prompt:"في العدد 34، كم آحادًا؟",options:["3 آحاد","4 آحاد","34 آحادًا"],correct:1,explain:"رائع! الرقم 4 في منزلة الآحاد."},
  {prompt:"أي تمثيل يكوّن العدد 16؟",options:["عشرة و6 آحاد","6 عشرات وآحاد واحد","عشرتان و6 آحاد"],correct:0,explain:"ممتاز! 16 = 10 + 6."}]},
 {name:"تحدي حارسة الأعداد",minutes:5,type:"challenge",prompt:"اقتربتِ من الكنز! أجيبي عن تحديات الحارسة لتثبتي أنك خبيرة في العشرات والآحاد.",visual:'<div class="guardian-scene"><span>🦉</span><span>⭐</span><span>🔐</span></div><p class="visual-caption">ركّزي جيدًا، فكل تحدٍّ يقربك من الكنز.</p>',questions:[
  {prompt:"لديك 4 عشرات و2 آحاد. ما العدد؟",options:["24","42","402"],correct:1,explain:"صحيح! 4 عشرات تساوي 40، ومع آحادين يصبح العدد 42."},
  {prompt:"ما تحليل العدد 57؟",options:["5 عشرات و7 آحاد","7 عشرات و5 آحاد","5 آحاد و7 عشرات"],correct:0,explain:"أحسنتِ! 57 = 50 + 7."},
  {prompt:"أي العددين أكبر؟",options:["36","63","متساويان"],correct:1,explain:"رائع! 6 عشرات أكبر من 3 عشرات، إذن 63 أكبر."}]},
 {name:"اختبار وسام البطلة",minutes:3,type:"quiz",prompt:"هذا هو الاختبار الأخير. أجيبي عن الأسئلة الثلاثة لتحصلي على وسام الآحاد والعشرات.",visual:'<div class="medal-scene"><span>🏅</span><span>🌟</span><span>🎀</span></div><p class="visual-caption">ثلاث إجابات صحيحة تفتح لك وسام اليوم!</p>',questions:[
  {prompt:"عندما نجمع 10 مكعبات آحاد، فإننا نحصل على:",options:["عشرة واحدة","آحادان","مئة واحدة"],correct:0,explain:"رائع! كل 10 آحاد تكوّن عشرة واحدة."},
  {prompt:"في العدد 24، كم عشرة وكم آحادًا؟",options:["4 عشرات و2 آحاد","عشرتان و4 آحاد","عشرتان و2 آحاد"],correct:1,explain:"صحيح! 24 = 20 + 4، أي عشرتان و4 آحاد."},
  {prompt:"إذا كان لدينا 3 عشرات و5 آحاد، فما العدد؟",options:["53","30","35"],correct:2,explain:"أحسنتِ! 3 عشرات تساوي 30، ومع 5 آحاد يصبح العدد 35."}]}
];
const startButton=document.getElementById("start-lesson-button"),launch=document.querySelector(".lesson-launch"),activity=document.getElementById("lesson-activity"),finished=document.getElementById("lesson-finished"),title=document.getElementById("lesson-question-title"),prompt=document.getElementById("lesson-question-prompt"),visual=document.getElementById("lesson-visual"),options=document.getElementById("lesson-options"),feedback=document.getElementById("lesson-feedback"),count=document.getElementById("lesson-question-count"),nextButton=document.getElementById("lesson-next-button"),retryButton=document.getElementById("lesson-retry-button"),saveStatus=document.getElementById("lesson-save-status"),stageName=document.getElementById("lesson-stage-name"),stageTime=document.getElementById("lesson-stage-time"),stageProgress=document.getElementById("lesson-stage-progress");
let currentStage=0,currentQuestion=0,answeredCorrectly=false,answers=[];
function renderStage(){
 const stage=stages[currentStage];currentQuestion=0;answeredCorrectly=stage.type==="intro";
 title.textContent=stage.name;prompt.textContent=stage.prompt;visual.innerHTML=stage.visual;options.replaceChildren();
 feedback.textContent=stage.type==="intro"?"اضغطي على زر الانطلاق عندما تكونين مستعدة.":"";feedback.className="lesson-feedback";
 count.textContent=`المحطة ${currentStage+1} من ${stages.length}`;
 if(stageName)stageName.textContent=stage.name;if(stageTime)stageTime.textContent=`الوقت المقترح: ${stage.minutes} دقائق`;
 if(stageProgress)stageProgress.style.width=`${((currentStage+1)/stages.length)*100}%`;
 nextButton.disabled=!answeredCorrectly;nextButton.textContent=currentStage===stages.length-1?"إنهاء المغامرة":"متابعة";
 if(stage.type!=="intro")renderQuestion();
}
function renderQuestion(){
 const stage=stages[currentStage],q=stage.questions[currentQuestion];answeredCorrectly=false;
 count.textContent=stage.questions.length>1?`المحطة ${currentStage+1} من ${stages.length} · التحدي ${currentQuestion+1} من ${stage.questions.length}`:`المحطة ${currentStage+1} من ${stages.length}`;
 prompt.textContent=q.prompt;feedback.textContent="اختاري إجابتك.";feedback.className="lesson-feedback";nextButton.disabled=true;
 nextButton.textContent=currentStage===stages.length-1&&currentQuestion===stage.questions.length-1?"احصلي على الوسام":"السؤال التالي";options.replaceChildren();
 q.options.forEach((option,index)=>{const button=document.createElement("button");button.type="button";button.className="lesson-option";button.textContent=option;
  button.addEventListener("click",()=>{if(answeredCorrectly)return;if(index===q.correct){answeredCorrectly=true;if(stage.type==="quiz")answers[currentQuestion]=index;feedback.textContent=q.explain;feedback.classList.add("correct");nextButton.disabled=false;[...options.children].forEach((item,i)=>{item.disabled=true;if(i===index)item.classList.add("chosen-correct");});}else{feedback.textContent="محاولة جميلة! أعيدي التفكير، ثم حاولي مرة أخرى. 🌷";feedback.classList.add("try-again");button.classList.add("chosen-wrong");}});options.append(button);});
}
function startLesson(){currentStage=0;currentQuestion=0;answers=[];if(saveStatus)saveStatus.textContent="";launch.hidden=true;finished.hidden=true;activity.hidden=false;renderStage();}
function advance(){
 const stage=stages[currentStage];if(!answeredCorrectly)return;
 if(stage.type!=="intro"&&currentQuestion<stage.questions.length-1){currentQuestion++;renderQuestion();return;}
 if(currentStage<stages.length-1){currentStage++;renderStage();return;}
 activity.hidden=true;finished.hidden=false;saveAttempt();
}
async function saveAttempt(){
 if(!saveStatus)return;saveStatus.textContent="جارٍ حفظ إنجازك...";
 if(typeof window.saveJumanaLessonAttempt!=="function"){saveStatus.textContent="لم يكتمل اتصال الحفظ. أعيدي تحميل الصفحة وحاولي مرة أخرى.";return;}
 try{await window.saveJumanaLessonAttempt({lessonId,answers});saveStatus.textContent="تم حفظ إنجازك بنجاح! 🌟";}
 catch(error){console.error("Saving lesson attempt failed:",error);saveStatus.textContent="لم نتمكن من حفظ المحاولة. تحققي من اتصال الإنترنت والصلاحيات ثم أعيدي النشاط.";}
}
startButton?.addEventListener("click",startLesson);retryButton?.addEventListener("click",startLesson);nextButton?.addEventListener("click",advance);
