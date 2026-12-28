// تشغيل الأكاديمية وتسجيل دخول ولي الأمر والطالبة والتحقق من الصلاحيات.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js?v=2";

const status = document.getElementById("connection-status");
const loginPanel = document.querySelector(".login-panel");
const hero = document.querySelector(".hero");
const studentDashboard = document.getElementById("student-dashboard");
const dashboardWelcome = document.getElementById("dashboard-welcome");
const dashboardLogoutButton = document.getElementById("dashboard-logout-button");
const parentForm = document.getElementById("parent-login-form");
const parentEmailInput = document.getElementById("parent-email");
const parentPasswordInput = document.getElementById("parent-password");
const parentLoginButton = document.getElementById("parent-login-button");
const parentMessage = document.getElementById("login-message");
const parentSession = document.getElementById("parent-session");
const parentCheckMessage = document.getElementById("parent-check-message");
const parentLogoutButton = document.getElementById("parent-logout-button");

const studentForm = document.getElementById("student-login-form");
const studentUsernameInput = document.getElementById("student-username");
const studentPasswordInput = document.getElementById("student-password");
const studentLoginButton = document.getElementById("student-login-button");
const studentMessage = document.getElementById("student-login-message");
const studentSession = document.getElementById("student-session");
const studentWelcome = document.getElementById("student-welcome");
const studentLogoutButton = document.getElementById("student-logout-button");

// بداية السجل التعليمي المعتمد؛ المحاولات السابقة لهذا الوقت كانت تجريبية ولا تدخل في العدادات.
const progressResetAt = new Date("2026-12-14T23:52:46+03:00");
const isCurrentProgressAttempt = (attempt) => {
  const createdAt = attempt.createdAt?.toDate?.();
  return Boolean(createdAt && createdAt >= progressResetAt);
};


// مفاتيح الإجابات الصحيحة لاختبارات الأيام المنشورة.
const correctAnswersByLesson = {
  "week1-day1": [0, 1, 0],
  "week1-day2": [0, 0, 1],
  "week1-day3": [2, 0, 1],
  "week1-day4": [2, 2, 1],
  "week1-day5": [2, 1, 2],
  "week2-day1": [1, 0, 2],
  "week2-day2": [1, 0, 2],
  "week2-day3": [1, 1, 0],
  "week2-day4": [0, 0, 0],
  "week2-day5": [0, 2, 0],
  "week2-day6": [0, 1, 0],
  "week2-day7": [2, 0, 1],
  "week3-day1": [1, 1, 0],
  "week3-day2": [1, 0, 2],
  "week3-day3": [0, 2, 1],
  "week3-day4": [2, 2, 0],
  "week3-day5": [1, 0, 2],
  "week3-day6": [0, 1, 1],
  "week3-day7": [2, 2, 0],
  "week4-day1": [2, 0, 2],
  "week4-day2": [2, 1, 1],
  "week4-day3": [2, 0, 0],
  "week4-day4": [2, 1, 2],
  "week4-day5": [2, 2, 1],
  "week4-day6": [2, 0, 0],
  "week4-day7": [0, 1, 2],
  "week5-day1": [2, 2, 1],
  "week5-day2": [1, 2, 0],
  "week5-day3": [0, 1, 2],
  "week5-day4": [2, 0, 1],
  "week5-day5": [1, 1, 0],
  "week5-day6": [0, 2, 2],
  "week5-day7": [0, 0, 1],
  "week6-day1": [2, 1, 0],
  "week6-day2": [2, 2, 1],
  "week6-day3": [2, 0, 0],
  "week6-day4": [2, 1, 2],
  "week6-day5": [2, 0, 1],
  "week6-day6": [1, 1, 0],
  "week6-day7": [0, 2, 2],
  "week7-day1": [0, 2, 1],
  "week7-day2": [2, 1, 0],
  "week7-day3": [1, 0, 2],
  "week7-day4": [0, 2, 1],
  "week7-day5": [2, 1, 0],
  "week7-day6": [1, 0, 2],
  "week7-day7": [0, 2, 1],
  "week8-day1": [0, 2, 1],
  "week8-day2": [2, 1, 0],
  "week8-day3": [1, 0, 2],
  "week8-day4": [0, 2, 1],
  "week8-day5": [2, 1, 0],
  "week9-day1": [0, 2, 1],
  "week9-day2": [2, 1, 0],
  "week9-day3": [1, 0, 2],
  "week9-day4": [0, 2, 1],
  "week9-day5": [2, 1, 0],
  "week9-day6": [1, 0, 2],
  "week10-day1": [0, 2, 1],
  "week10-day2": [2, 1, 0],
  "week10-day3": [1, 0, 2],
  "week10-day4": [0, 2, 1],
  "week10-day5": [2, 1, 0],
  "week11-day1": [0, 2, 1],
  "week11-day2": [2, 1, 0],
  "week11-day3": [1, 0, 2],
  "week11-day4": [0, 2, 1],
  "week11-day5": [0, 1, 0],
};
const lessonTitles = {
  "week1-day1": "الأحد: الآحاد والعشرات",
  "week1-day2": "الاثنين: تكوين الأعداد",
  "week1-day3": "الثلاثاء: تفكيك الأعداد",
  "week1-day4": "الأربعاء: قراءة ومقارنة الأعداد",
  "week1-day5": "الخميس: اختبار الأسبوع",
  "week2-day1": "الأحد: الأنماط العددية",
  "week2-day2": "الاثنين: العد القفزي",
  "week2-day3": "الثلاثاء: تقدير الكميات",
  "week2-day4": "الأربعاء: ترتيب الأعداد",
  "week2-day5": "الخميس: مقارنة الأعداد",
  "week2-day6": "الجمعة: مراجعة الأعداد",
  "week2-day7": "السبت: اختبار الأسبوع الثاني",
  "week3-day1": "الأحد: أفهم معنى الجمع",
  "week3-day2": "الاثنين: أجمع بالعد إلى الأمام",
  "week3-day3": "الثلاثاء: أتعلم حقائق الضعف",
  "week3-day4": "الأربعاء: أستخدم شبه الضعف",
  "week3-day5": "الخميس: أكوّن عشرة لأجمع",
  "week3-day6": "الجمعة: أحل مسائل الجمع",
  "week3-day7": "السبت: مراجعة الجمع واختبار الأسبوع",
  "week4-day1": "الأحد: أجمع العشرات",
  "week4-day2": "الاثنين: أجمع عددًا من رقمين وآخر من رقم واحد",
  "week4-day3": "الثلاثاء: أجمع عددين من رقمين دون إعادة التجميع",
  "week4-day4": "الأربعاء: أعيد التجميع في الجمع",
  "week4-day5": "الخميس: أجمع عددين مع إعادة التجميع",
  "week4-day6": "الجمعة: أحل مسائل الجمع ذات الرقمين",
  "week4-day7": "السبت: اختبار الجمع للأسبوع الرابع",
  "week5-day1": "الأحد: أفهم معنى الطرح",
  "week5-day2": "الاثنين: أطرح بالعد إلى الخلف",
  "week5-day3": "الثلاثاء: أطرح العشرات الكاملة",
  "week5-day4": "الأربعاء: أربط الجمع بالطرح",
  "week5-day5": "الخميس: أطرح عددين من رقمين دون إعادة التجميع",
  "week5-day6": "الجمعة: أعيد التجميع في الطرح",
  "week5-day7": "السبت: مراجعة الطرح واختبار الأسبوع",
  "week6-day1": "الأحد: أصنف البيانات في مجموعات",
  "week6-day2": "الاثنين: أستخدم علامات العد",
  "week6-day3": "الثلاثاء: أقرأ جدول البيانات",
  "week6-day4": "الأربعاء: أمثل البيانات بالصور",
  "week6-day5": "الخميس: أقارن البيانات وأستنتج",
  "week6-day6": "الجمعة: أحل أسئلة من البيانات",
  "week6-day7": "السبت: مشروع البيانات واختبار الأسبوع",
  "week7-day1": "الأحد: أتعرف خصائص الجمع",
  "week7-day2": "الاثنين: أمثل الجمع بالرسم",
  "week7-day3": "الثلاثاء: أجمع العدد ونفسه أو أطرح واحدًا",
  "week7-day4": "الأربعاء: أجمع ثلاثة أعداد",
  "week7-day5": "الخميس: أختار خطة لحل مسألة جمع",
  "week7-day6": "الجمعة: أقدر ناتج الجمع",
  "week7-day7": "السبت: مراجعة الجمع واختبار الفصل",
  "week8-day1": "الأحد: أجمع ثلاثة أعداد من رقمين",
  "week8-day2": "الاثنين: أقدر الجمع وأتحقق من الناتج",
  "week8-day3": "الثلاثاء: أحل مسائل جمع متنوعة",
  "week8-day4": "الأربعاء: أراجع الجمع ذو الرقمين",
  "week8-day5": "الخميس: اختبار الجمع الشامل",
  "week9-day1": "الأحد: أطرح الصفر والكل",
  "week9-day2": "الاثنين: أطرح باستعمال حقائق الضعف",
  "week9-day3": "الثلاثاء: أكتشف العدد المفقود والحقائق المترابطة",
  "week9-day4": "الأربعاء: أطرح عددًا من رقم واحد من عدد من رقمين",
  "week9-day5": "الخميس: أتحقق من الطرح وأقدر الناتج",
  "week9-day6": "الجمعة: مراجعة الطرح واختبار الأسبوع",
  "week10-day1": "الأحد: أطرح عددين من رقمين وأتحقق",
  "week10-day2": "الاثنين: أقدر ناتج الطرح",
  "week10-day3": "الثلاثاء: أكتب جملة عددية للمسألة",
  "week10-day4": "الأربعاء: مراجعة الطرح ذو الرقمين",
  "week10-day5": "الخميس: اختبار الطرح الشامل",
  "week11-day1": "الأحد: أنشئ جدول بيانات وأقرأه",
  "week11-day2": "الاثنين: أمثل البيانات بالأعمدة",
  "week11-day3": "الثلاثاء: أتعرف الأحداث الأكيد والمستحيل",
  "week11-day4": "الأربعاء: أقارن البيانات وأستنتج",
  "week11-day5": "الخميس: مشروع البيانات والاختبار الختامي",
};
function renderDayCompletion(attempts = []) {
  const completedIds = new Set(
    attempts
      .filter(isCurrentProgressAttempt)
      .map((attempt) => attempt.lessonId)
      .filter((lessonId) => Object.hasOwn(lessonTitles, lessonId))
  );
  document.querySelectorAll(".day-card [data-week-day]").forEach((button) => {
    const lessonId = button.dataset.weekDay;
    const card = button.closest(".day-card");
    if (!card || !Object.hasOwn(lessonTitles, lessonId)) return;
    const completed = completedIds.has(lessonId);
    card.classList.toggle("is-completed", completed);
    let statusBadge = card.querySelector(".day-status");
    if (!statusBadge) {
      statusBadge = document.createElement("span");
      statusBadge.className = "day-status";
      card.querySelector(".day")?.insertAdjacentElement("afterend", statusBadge);
    }
    statusBadge.textContent = completed ? "مكتمل ✓" : "جديد";
    statusBadge.setAttribute("aria-label", completed ? "تم إكمال هذا اليوم" : "لم يكتمل هذا اليوم بعد");
    const isWeeklyTest = lessonId === "week1-day5" || /-day7$/.test(lessonId);
    button.textContent = completed
      ? (isWeeklyTest ? "إعادة الاختبار" : "إعادة الدرس")
      : (isWeeklyTest ? "ابدئي اختبار الأسبوع" : `ابدئي درس ${lessonTitles[lessonId].split(":")[0]}`);
  });
}

function getRiyadhDateKey(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function renderDailySummary(attempts) {
  const todayKey = getRiyadhDateKey(new Date());
  const todayAttempts = attempts
    .map((attempt) => ({ ...attempt, _date: attempt.createdAt?.toDate?.() }))
    .filter((attempt) => attempt._date && getRiyadhDateKey(attempt._date) === todayKey)
    .sort((a, b) => b._date - a._date);

  const section = document.createElement("section");
  section.className = "parent-daily-overview";
  const heading = document.createElement("h4");
  heading.textContent = "تقرير أداء اليوم الكامل";
  section.append(heading);

  const dateLine = document.createElement("p");
  dateLine.className = "muted";
  dateLine.textContent = new Date().toLocaleDateString("ar-SA", {
    timeZone: "Asia/Riyadh", weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  section.append(dateLine);

  if (!todayAttempts.length) {
    const empty = document.createElement("p");
    empty.textContent = "لا توجد محاولة محفوظة لهذا اليوم حتى الآن. إكمال النشاط دون نجاح الحفظ لا ينشئ تقريرًا.";
    section.append(empty);
    return section;
  }

  const latestByLesson = new Map();
  for (const attempt of todayAttempts) {
    if (Object.hasOwn(lessonTitles, attempt.lessonId) && !latestByLesson.has(attempt.lessonId)) {
      latestByLesson.set(attempt.lessonId, attempt);
    }
  }

  for (const [lessonId, attempt] of latestByLesson) {
    const lesson = document.createElement("article");
    lesson.className = "parent-daily-result";
    const title = document.createElement("strong");
    title.textContent = lessonTitles[lessonId] || "درس اليوم";
    lesson.append(title);

    if (!Array.isArray(attempt.responses) || !attempt.responses.length) {
      const legacy = document.createElement("p");
      legacy.textContent = "هذه محاولة قديمة سُجل فيها الاختبار الختامي فقط؛ لم تكن تفاصيل إجابات المحطات تُحفظ وقتها، لذلك لا يمكن استرجاعها بأثر رجعي.";
      lesson.append(legacy);
      section.append(lesson);
      continue;
    }

    const firstByQuestion = new Map();
    const byStage = new Map();
    for (const response of attempt.responses) {
      const questionKey = `${response.stageIndex}:${response.questionIndex}`;
      if (!firstByQuestion.has(questionKey)) firstByQuestion.set(questionKey, response);
      const stageKey = String(response.stageIndex);
      if (!byStage.has(stageKey)) byStage.set(stageKey, { name: response.stageName || "محطة", responses: [] });
      byStage.get(stageKey).responses.push(response);
    }

    const firstAnswers = [...firstByQuestion.values()];
    const correctCount = firstAnswers.filter(item => item.isCorrect).length;
    const wrongCount = firstAnswers.length - correctCount;
    const percent = firstAnswers.length ? Math.round(correctCount / firstAnswers.length * 100) : 0;
    const metrics = document.createElement("p");
    metrics.textContent = `حصيلة الدرس: ${correctCount} صحيحة من ${firstAnswers.length} سؤالًا · ${wrongCount} أخطاء في الإجابة الأولى · نسبة الإتقان الأولية ${percent}%`;
    lesson.append(metrics);

    const retryWins = attempt.responses.filter(item => item.attemptNumber > 1 && item.isCorrect).length;
    if (retryWins) {
      const retryNote = document.createElement("p");
      retryNote.className = "muted";
      retryNote.textContent = `نجحت في تصحيح ${retryWins} إجابة بعد المحاولة الأولى.`;
      lesson.append(retryNote);
    }

    for (const stage of byStage.values()) {
      const stageBlock = document.createElement("div");
      stageBlock.className = "parent-stage-report";
      const stageTitle = document.createElement("h5");
      stageTitle.textContent = stage.name;
      stageBlock.append(stageTitle);

      const uniqueStageQuestions = new Map();
      for (const response of stage.responses) {
        const key = String(response.questionIndex);
        if (!uniqueStageQuestions.has(key)) uniqueStageQuestions.set(key, []);
        uniqueStageQuestions.get(key).push(response);
      }
      const stageFirst = [...uniqueStageQuestions.values()].map(items => items[0]);
      const stageCorrect = stageFirst.filter(item => item.isCorrect).length;
      const stagePercent = stageFirst.length ? Math.round(stageCorrect / stageFirst.length * 100) : 0;
      const stageScore = document.createElement("p");
      stageScore.textContent = `نتيجة المحطة: ${stageCorrect} من ${stageFirst.length} · ${stagePercent}%`;
      stageBlock.append(stageScore);

      for (const [questionNumber, questionResponses] of uniqueStageQuestions) {
        const first = questionResponses[0];
        const question = document.createElement("div");
        question.className = "parent-question-detail";
        const promptLine = document.createElement("p");
        promptLine.textContent = `السؤال ${Number(questionNumber) + 1}: ${first.prompt}`;
        question.append(promptLine);

        questionResponses.forEach((response) => {
          const answerLine = document.createElement("p");
          const chosen = response.options?.[response.selectedIndex] ?? "إجابة غير محددة";
          const correctAnswer = response.options?.[response.correctIndex] ?? "غير متاحة";
          answerLine.textContent = response.isCorrect
            ? `✓ ${response.attemptNumber === 1 ? "الإجابة الأولى" : "المحاولة " + response.attemptNumber}: ${chosen} — صحيحة`
            : `✗ ${response.attemptNumber === 1 ? "الإجابة الأولى" : "المحاولة " + response.attemptNumber}: ${chosen} — غير صحيحة؛ الصحيح: ${correctAnswer}`;
          answerLine.className = response.isCorrect ? "answer-correct" : "answer-wrong";
          question.append(answerLine);
        });
        stageBlock.append(question);
      }
      lesson.append(stageBlock);
    }

    const time = document.createElement("small");
    time.textContent = `وقت الحفظ: ${attempt._date.toLocaleTimeString("ar-SA", { timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit" })}`;
    lesson.append(time);
    section.append(lesson);
  }

  const note = document.createElement("p");
  note.className = "muted";
  note.textContent = "نسبة الإتقان محسوبة من أول إجابة لكل سؤال في جميع المحطات؛ وتُعرض المحاولات اللاحقة أيضًا لتوضيح ما صححته الطالبة. الأسئلة التي لم تصل إليها لا تدخل في النسبة.";
  section.append(note);
  return section;
}
function summarizeProgress(attempts) {
  // نحتسب أفضل نتيجة محفوظة لكل يوم، فلا تتضخم الدرجات بسبب إعادة النشاط.
  const bestByLesson = new Map();
  for (const attempt of attempts) {
    const correct = correctAnswersByLesson[attempt.lessonId];
    if (!correct || !Array.isArray(attempt.answers)) continue;
    const score = attempt.answers.reduce((sum, answer, index) =>
      sum + (answer === correct[index] ? 1 : 0), 0);
    const previous = bestByLesson.get(attempt.lessonId);
    if (!previous || score > previous.score) bestByLesson.set(attempt.lessonId, { ...attempt, score });
  }
  const bestAttempts = [...bestByLesson.values()];
  const completed = bestAttempts.length;
  const totalScore = bestAttempts.reduce((sum, item) => sum + item.score, 0);
  const maxScore = completed * 3;
  const percentage = maxScore ? Math.round(totalScore / maxScore * 100) : 0;
  const latestWeek = bestAttempts.reduce((latest, item) => {
    const weekNumber = Number(item.lessonId.match(/^week(\\d+)-/)?.[1] || 0);
    return Math.max(latest, weekNumber);
  }, 0);
  const latestWeekAttempts = bestAttempts.filter(item => item.lessonId.startsWith(`week${latestWeek}-`));
  const latestWeekScore = latestWeekAttempts.reduce((sum, item) => sum + item.score, 0);
  const weeklyPercentage = latestWeekAttempts.length
    ? Math.round(latestWeekScore / (latestWeekAttempts.length * 3) * 100)
    : 0;
  let level = "في بداية الرحلة";
  if (percentage >= 85) level = "متمكنة";
  else if (percentage >= 70) level = "جيدة جدًا";
  else if (percentage >= 50) level = "نامية";
  else if (completed) level = "تحتاج إلى تدريب";
  const badges = [];
  if (completed >= 1) badges.push("🌷 بداية موفقة");
  if (completed >= 3) badges.push("📚 محبة التعلم");
  if (completed >= 5) badges.push("🏅 إنجاز متواصل");
  if (completed >= 12) badges.push("🌈 أكملت أول 12 يومًا");
  if (completed && percentage === 100) badges.push("👑 نجمة التفوق");
  if (completed >= 5 && percentage >= 80) badges.push("🏆 بطلة الرياضيات");
  return { bestAttempts, completed, totalScore, maxScore, percentage, weeklyPercentage, level, badges };
}

const isConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "ضع-مفتاح-apiKey-هنا" &&
  firebaseConfig.projectId &&
  firebaseConfig.projectId !== "ضع-projectId-هنا"
);

if (!isConfigured) {
  if (status) status.textContent = "الواجهة جاهزة — ننتظر إعداد اتصال Firebase.";
  if (parentForm) parentForm.hidden = true;
  if (studentForm) studentForm.hidden = true;
} else {
  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    // تحديث شارات الأيام فور حفظ الاختبار، دون الحاجة إلى تسجيل الخروج.
    window.addEventListener("jumana-day-completed", (event) => {
      const lessonId = event.detail?.lessonId;
      if (!Object.hasOwn(lessonTitles, lessonId)) return;
      const button = document.querySelector(`.day-card [data-week-day="${lessonId}"]`);
      const card = button?.closest(".day-card");
      if (!button || !card) return;
      card.classList.add("is-completed");
      let statusBadge = card.querySelector(".day-status");
      if (!statusBadge) {
        statusBadge = document.createElement("span");
        statusBadge.className = "day-status";
        card.querySelector(".day")?.insertAdjacentElement("afterend", statusBadge);
      }
      statusBadge.textContent = "مكتمل ✓";
      statusBadge.setAttribute("aria-label", "تم إكمال هذا اليوم");
      button.textContent = /-day7$/.test(lessonId) || lessonId === "week1-day5" ? "إعادة الاختبار" : "إعادة الدرس";
    });

    // تحفظ المحاولة تحت ملف الطالبة المسجل دخولها فقط.
    window.saveJumanaLessonAttempt = async ({ lessonId, answers, responses }) => {
      const activeUser = auth.currentUser;
      if (!activeUser) throw new Error("يجب تسجيل الدخول أولًا.");
      if (!Object.hasOwn(correctAnswersByLesson, lessonId)) throw new Error("هذا اليوم غير منشور بعد.");
      if (!Array.isArray(answers) || answers.length !== 3 ||
          answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 2)) {
        throw new Error("بيانات الاختبار الختامي غير مكتملة.");
      }
      if (!Array.isArray(responses) || responses.length === 0 || responses.length > 150 ||
          responses.some((item) => !Number.isInteger(item.stageIndex) ||
            !Number.isInteger(item.questionIndex) || !Number.isInteger(item.selectedIndex) ||
            !Number.isInteger(item.correctIndex) || typeof item.isCorrect !== "boolean" ||
            !Array.isArray(item.options) || item.options.length !== 3)) {
        throw new Error("تعذر تجهيز تفاصيل إجابات الدرس كاملة.");
      }
      const studentRef = doc(db, "students", activeUser.uid);
      const studentSnapshot = await getDoc(studentRef);
      if (!studentSnapshot.exists()) throw new Error("لم يتم العثور على ملف الطالبة.");
      if (studentSnapshot.data().parentUid == null) throw new Error("ملف الطالبة غير مكتمل الربط بولي الأمر.");
      return addDoc(collection(db, "students", activeUser.uid, "attempts"), {
        studentUid: activeUser.uid,
        lessonId,
        answers,
        responses,
        createdAt: serverTimestamp()
      });
    };

    if (status) status.textContent = "تم تهيئة اتصال Firebase.";

    parentForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      parentMessage.textContent = "";
      parentLoginButton.disabled = true;
      parentLoginButton.textContent = "جارٍ التحقق...";
      try {
        await signInWithEmailAndPassword(
          auth,
          parentEmailInput.value.trim(),
          parentPasswordInput.value
        );
        parentPasswordInput.value = "";
        parentMessage.textContent = "تم تسجيل الدخول.";
      } catch (error) {
        parentMessage.textContent = authErrorMessage(error);
      } finally {
        parentLoginButton.disabled = false;
        parentLoginButton.textContent = "دخول ولي الأمر";
      }
    });

    studentForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      studentMessage.textContent = "";
      studentLoginButton.disabled = true;
      studentLoginButton.textContent = "جارٍ الدخول...";
      const username = studentUsernameInput.value.trim().toLowerCase();

      if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
        studentMessage.textContent = "اكتبي اسم المستخدم بشكل صحيح.";
        studentLoginButton.disabled = false;
        studentLoginButton.textContent = "دخول الطالبة";
        return;
      }

      try {
        // اسم المستخدم يقابل البريد الداخلي الذي أُنشئ للحساب في Firebase Authentication.
        const internalEmail = `${username}@students.jumana-math.invalid`;
        await signInWithEmailAndPassword(auth, internalEmail, studentPasswordInput.value);
        studentPasswordInput.value = "";
        studentMessage.textContent = "تم تسجيل الدخول.";
      } catch (error) {
        studentMessage.textContent = authErrorMessage(error);
      } finally {
        studentLoginButton.disabled = false;
        studentLoginButton.textContent = "دخول الطالبة";
      }
    });

    const logout = async () => {
      await signOut(auth);
      if (parentMessage) parentMessage.textContent = "تم تسجيل الخروج.";
      if (studentMessage) studentMessage.textContent = "تم تسجيل الخروج.";
    };
    parentLogoutButton?.addEventListener("click", logout);
    studentLogoutButton?.addEventListener("click", logout);
    dashboardLogoutButton?.addEventListener("click", logout);

    onAuthStateChanged(auth, async (user) => {
      const signedIn = Boolean(user);
      if (loginPanel) loginPanel.hidden = false;
      if (hero) hero.hidden = false;
      if (studentDashboard) studentDashboard.hidden = true;
      if (parentForm) parentForm.hidden = signedIn;
      if (studentForm) studentForm.hidden = signedIn;
      if (parentSession) parentSession.hidden = true;
      if (studentSession) studentSession.hidden = true;

      if (!signedIn) {
        if (parentCheckMessage) parentCheckMessage.textContent = "";
        if (studentWelcome) studentWelcome.textContent = "";
        return;
      }

      try {
        // قد ترفض القواعد حساب الطالبة من قراءة مستند parents ذي UID مختلف.
        // نتعامل مع رفض هذه القراءة كإشارة للانتقال إلى التحقق من ملف الطالبة.
        let parentSnapshot = null;
        try {
          parentSnapshot = await getDoc(doc(db, "parents", user.uid));
        } catch (parentReadError) {
          if (parentReadError.code !== "permission-denied") throw parentReadError;
        }
        if (parentSnapshot?.exists() && parentSnapshot.data().role === "parent") {
          if (parentSession) parentSession.hidden = false;
          if (parentCheckMessage) {
            parentCheckMessage.textContent = "جارٍ التحقق من الطالبات المرتبطات بحسابك...";
          }

          const studentsQuery = query(
            collection(db, "students"),
            where("parentUid", "==", user.uid)
          );
          const studentsSnapshot = await getDocs(studentsQuery);

          if (studentsSnapshot.empty) {
            parentCheckMessage.textContent =
              "تم التحقق من حساب ولي الأمر، لكن لا توجد طالبات مرتبطات به حتى الآن.";
            return;
          }

          const parentDashboard = document.getElementById("parent-dashboard");
          const parentStudentsList = document.getElementById("parent-students-list");
          if (parentDashboard) parentDashboard.hidden = false;
          if (parentStudentsList) parentStudentsList.replaceChildren();

          let totalAttempts = 0;
          for (const studentDoc of studentsSnapshot.docs) {
            const studentData = studentDoc.data();
            const attemptsSnapshot = await getDocs(
              collection(db, "students", studentDoc.id, "attempts")
            );
            const currentAttempts = attemptsSnapshot.docs.filter((item) => isCurrentProgressAttempt(item.data()));
            totalAttempts += currentAttempts.length;

            const card = document.createElement("article");
            card.className = "parent-student-card";
            const heading = document.createElement("h3");
            heading.textContent = studentData.displayName || "طالبة";
            const summary = document.createElement("p");
            summary.className = "parent-student-summary";
            const attempts = currentAttempts
              .map((item) => ({ id: item.id, ...item.data() }))
              .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
            renderDayCompletion(attempts);
        const progress = summarizeProgress(attempts);
            summary.textContent = `الدروس المكتملة: ${progress.completed} من 40 · المحاولات المحفوظة: ${attempts.length}`;
            const metrics = document.createElement("div");
            metrics.className = "parent-metrics";
            [
              [`الدرجة`, `${progress.totalScore} / ${progress.maxScore || 15}`],
              ["المستوى", progress.level],
              ["نسبة الإتقان", `${progress.percentage}%`],
              ["إتقان آخر أسبوع", `${progress.weeklyPercentage}%`]
            ].forEach(([label, value]) => {
              const metric = document.createElement("div");
              metric.className = "parent-metric";
              const strong = document.createElement("strong");
              strong.textContent = value;
              const small = document.createElement("small");
              small.textContent = label;
              metric.append(strong, small);
              metrics.append(metric);
            });
            const badges = document.createElement("p");
            badges.className = "parent-badges";
            badges.textContent = progress.badges.length
              ? `الأوسمة: ${progress.badges.join(" · ")}`
              : "الأوسمة: ستظهر مع أول إنجاز.";
            card.append(heading, summary, metrics, badges);
            const weeklyOverview = document.createElement("div");
            weeklyOverview.className = "parent-weekly-overview";
            const weeklyHeading = document.createElement("h4");
            weeklyHeading.textContent = "ملخص الأسابيع";
            weeklyOverview.append(weeklyHeading);
            for (let week = 1; week <= 6; week++) {
              const weekAttempts = progress.bestAttempts.filter(item => item.lessonId.startsWith(`week${week}-`));
              const weekScore = weekAttempts.reduce((sum, item) => sum + item.score, 0);
              const weekMax = weekAttempts.length * 3;
              const weekLine = document.createElement("p");
              const weekPercent = weekMax ? Math.round(weekScore / weekMax * 100) : 0;
              weekLine.textContent = `الأسبوع ${week}: ${weekAttempts.length}/${week === 1 ? 5 : 7} أيام · ${weekScore}/${weekMax || 0} · ${weekPercent}%`;
              weeklyOverview.append(weekLine);
            }
            card.append(weeklyOverview);
            card.append(renderDailySummary(attempts));

            if (attempts.length === 0) {
              const empty = document.createElement("p");
              empty.className = "muted";
              empty.textContent = "لم تسجل هذه الطالبة محاولات بعد.";
              card.append(empty);
            }

            for (const attempt of attempts) {
              const detail = document.createElement("details");
              detail.className = "parent-attempt";
              const summaryLine = document.createElement("summary");
              const dayLabels = lessonTitles;
              summaryLine.textContent = dayLabels[attempt.lessonId] || "نشاط تعليمي";
              const dayScore = (attempt.answers || []).reduce((sum, answer, index) =>
                sum + (answer === (correctAnswersByLesson[attempt.lessonId] || [])[index] ? 1 : 0), 0);
              summaryLine.textContent += ` · الدرجة: ${dayScore}/3`;
              const date = document.createElement("p");
              date.className = "muted";
              date.textContent = attempt.createdAt?.toDate
                ? attempt.createdAt.toDate().toLocaleString("ar-SA")
                : "وقت الحفظ غير متاح";
              const answerList = document.createElement("ol");
              const answerSets = {
                "week1-day1": [["10 آحاد تساوي:", ["عشرة واحدة","آحادين","مئة واحدة"]], ["في العدد 24، كم عشرة وكم آحادًا؟", ["4 عشرات و2 آحاد","عشرتان و4 آحاد","عشرتان و2 آحاد"]], ["3 عشرات و5 آحاد تكوّن العدد:", ["53","30","35"]]],
                "week1-day2": [["4 عشرات و6 آحاد تساوي:", ["64","46","10"]], ["العدد 82 يتكون من:", ["8 عشرات و2 آحاد","2 عشرات و8 آحاد","8 آحاد و2 عشرات"]], ["3 عشرات و0 آحاد تساوي:", ["3","30","300"]]],
                "week1-day3": [["تحليل 35 هو:", ["30 + 5","3 + 50","5 + 3"]], ["ما العدد الذي يمثله 60 + 9؟", ["96","69","609"]], ["قيمة الرقم 4 في العدد ٤٢ هي:", ["4","40","2"]]],
                "week1-day4": [["أي العددين أكبر؟ 47 أم 74", ["47","74","متساويان"]], ["رتبي تصاعديًا: 31، 13، 21", ["13، 21، 31","31، 21، 13","21، 13، 31"]], ["العدد الأصغر هو:", ["66","60","69"]]],
                "week1-day5": [["في العدد 83، كم عشرة وكم آحادًا؟", ["8 عشرات و3 آحاد","3 عشرات و8 آحاد","8 آحاد و3 عشرات"]], ["أي تحليل صحيح للعدد ٤٦؟", ["40 + 6","4 + 60","6 + 4"]], ["أي العددين أكبر؟ 58 أم 85", ["58","85","متساويان"]]]
              };
              const promptsAndChoices = answerSets[attempt.lessonId] || [];
              (attempt.answers || []).forEach((answer, index) => {
                const item = document.createElement("li");
                const entry = promptsAndChoices[index];
                item.textContent = `${entry?.[0] || "الإجابة المختارة"}: ${entry?.[1]?.[answer] ?? `الخيار ${answer + 1}`}`;
                answerList.append(item);
              });
              detail.append(summaryLine, date, answerList);
              card.append(detail);
            }
            parentStudentsList?.append(card);
          }

          parentCheckMessage.textContent = `تم التحقق بنجاح. عدد الطالبات: ${studentsSnapshot.size} · إجمالي المحاولات المحفوظة: ${totalAttempts}.`;
          return;
        }

        // ثانيًا: إذا لم يكن حساب ولي أمر، نتحقق من ملف الطالبة ذات UID نفسه.
        const studentSnapshot = await getDoc(doc(db, "students", user.uid));
        if (!studentSnapshot.exists()) {
          throw new Error("لم يُعثر على ملف للطالبة أو ولي الأمر.");
        }
        const studentData = studentSnapshot.data();
        if (studentSession) studentSession.hidden = false;
        if (loginPanel) loginPanel.hidden = true;
        if (hero) hero.hidden = true;
        if (studentDashboard) studentDashboard.hidden = false;
        if (dashboardWelcome) dashboardWelcome.textContent = `أهلًا بك يا ${studentData.displayName || "بطلتنا"} 🌷`;
        if (studentWelcome) {
          studentWelcome.textContent = `أهلًا بك يا ${studentData.displayName || "بطلتنا"}! حسابك جاهز، وستظهر أنشطتك هنا.`;
        }

        // تحميل محاولات الطالبة لحساب مؤشرات التقدم من السجلات المحفوظة.
        const progressNote = document.getElementById("progress-note");
        if (progressNote) progressNote.textContent = "جارٍ تحميل إنجازاتك...";
        const attemptsSnapshot = await getDocs(
          collection(db, "students", user.uid, "attempts")
        );
        const attempts = attemptsSnapshot.docs.map((item) => item.data()).filter(isCurrentProgressAttempt);
        renderDayCompletion(attempts);
        const progress = summarizeProgress(attempts);
        const completedLessons = progress.completed;
        const earnedStars = progress.totalScore;
        const publishedLessons = 40;
        const completionRate = Math.min(100, Math.round((completedLessons / publishedLessons) * 100));
        const levelElement = document.getElementById("student-level");
        const scoreElement = document.getElementById("student-score");
        const badgesElement = document.getElementById("student-badges");
        if (levelElement) levelElement.textContent = progress.level;
        if (scoreElement) scoreElement.textContent = `${progress.totalScore} / ${progress.maxScore || 15}`;
        if (badgesElement) badgesElement.textContent = progress.badges.length ? progress.badges.join(" · ") : "ستحصلين على أول وسام بعد إنجاز درس.";

        const completedElement = document.getElementById("completed-lessons");
        const starsElement = document.getElementById("earned-stars");
        const rateElement = document.getElementById("completion-rate");
        if (completedElement) completedElement.textContent = String(completedLessons);
        if (starsElement) starsElement.textContent = String(earnedStars);
        if (rateElement) rateElement.textContent = `${completionRate}%`;
        const progressBar = document.querySelector(".progress");
        const progressFill = document.querySelector(".progress span");
        if (progressBar) progressBar.setAttribute("aria-valuenow", String(completionRate));
        if (progressFill) progressFill.style.width = `${completionRate}%`;
        if (progressNote) {
          progressNote.textContent = attempts.length
            ? `آخر إنجاز: ${attempts
                .map((attempt) => attempt.createdAt?.toDate?.())
                .filter(Boolean)
                .sort((a, b) => b - a)[0]?.toLocaleString("ar-SA") || "تم تسجيله بنجاح"}. نسبة الإنجاز محسوبة من الأيام المنشورة حاليًا.`
            : "لم تسجلي إنجازًا بعد. ابدئي مغامرتك الأولى!";
        }
        return;

      } catch (error) {
        console.error("Account permission check failed:", error);
        const errorText = error.code === "permission-denied"
          ? "تعذر قراءة الملف بسبب الصلاحيات. راجع قواعد Firestore."
          : "تعذر إكمال التحقق من قاعدة البيانات. حاول تحديث الصفحة.";
        if (parentSession && !parentSession.hidden && parentCheckMessage) {
          parentCheckMessage.textContent = errorText;
        } else {
          const progressNote = document.getElementById("progress-note");
          if (progressNote) progressNote.textContent = errorText;
          if (studentMessage) studentMessage.textContent = errorText;
        }
      }
    });
  } catch (error) {
    console.error("Firebase initialization failed:", error);
    if (status) status.textContent = "تعذر تهيئة الاتصال. راجع إعدادات Firebase.";
    if (parentMessage) parentMessage.textContent = "تعذر تشغيل خدمة الدخول حاليًا.";
  }
}

function authErrorMessage(error) {
  const messages = {
    "auth/invalid-credential": "اسم المستخدم أو كلمة المرور غير صحيحة.",
    "auth/user-not-found": "لا يوجد حساب بهذا الاسم.",
    "auth/wrong-password": "كلمة المرور غير صحيحة.",
    "auth/too-many-requests": "محاولات كثيرة. انتظري قليلًا ثم حاولي مجددًا.",
    "auth/network-request-failed": "تعذر الاتصال. تحققي من الإنترنت وحاولي مجددًا."
  };
  return messages[error.code] || "تعذر تسجيل الدخول. تحققي من البيانات وحاولي مجددًا.";
}
