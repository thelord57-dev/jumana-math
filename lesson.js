// نشاط تفاعلي للدرس الأول: الآحاد والعشرات، مع حفظ المحاولة في Firestore.
const lessonId = "place-value-ones-tens";
const questions = [
  {
    title: "كيف نكوّن عشرة؟",
    prompt: "عندما نجمع 10 مكعبات آحاد، فإننا نحصل على:",
    visual: "▣　▣　▣　▣　▣　▣　▣　▣　▣　▣",
    options: ["عشرة واحدة", "آحادان", "مئة واحدة"],
    correct: 0,
    explain: "رائع! كل 10 آحاد تكوّن عشرة واحدة."
  },
  {
    title: "نحلل العدد 24",
    prompt: "في العدد 24، كم عشرة وكم آحادًا؟",
    visual: "عشرتان + أربعة مكعبات آحاد",
    options: ["4 عشرات و2 آحاد", "عشرتان و4 آحاد", "عشرتان و2 آحاد"],
    correct: 1,
    explain: "صحيح! 24 = 20 + 4، أي عشرتان و4 آحاد."
  },
  {
    title: "أكوّن العدد",
    prompt: "إذا كان لدينا 3 عشرات و5 آحاد، فما العدد؟",
    visual: "30 + 5 = ؟",
    options: ["53", "30", "35"],
    correct: 2,
    explain: "أحسنتِ! 3 عشرات تساوي 30، ومع 5 آحاد يصبح العدد 35."
  }
];

const startButton = document.getElementById("start-lesson-button");
const launch = document.querySelector(".lesson-launch");
const activity = document.getElementById("lesson-activity");
const finished = document.getElementById("lesson-finished");
const title = document.getElementById("lesson-question-title");
const prompt = document.getElementById("lesson-question-prompt");
const visual = document.getElementById("lesson-visual");
const options = document.getElementById("lesson-options");
const feedback = document.getElementById("lesson-feedback");
const count = document.getElementById("lesson-question-count");
const nextButton = document.getElementById("lesson-next-button");
const retryButton = document.getElementById("lesson-retry-button");
const saveStatus = document.getElementById("lesson-save-status");

let current = 0;
let answeredCorrectly = false;
let answers = [];

function renderQuestion() {
  const question = questions[current];
  answeredCorrectly = false;
  count.textContent = `السؤال ${current + 1} من ${questions.length}`;
  title.textContent = question.title;
  prompt.textContent = question.prompt;
  visual.textContent = question.visual;
  feedback.textContent = "";
  feedback.className = "lesson-feedback";
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length - 1 ? "إنهاء المغامرة" : "السؤال التالي";
  options.replaceChildren();

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-option";
    button.textContent = option;
    button.addEventListener("click", () => {
      if (answeredCorrectly) return;
      if (index === question.correct) {
        answeredCorrectly = true;
        answers[current] = index;
        feedback.textContent = question.explain;
        feedback.classList.add("correct");
        nextButton.disabled = false;
        [...options.children].forEach((item, itemIndex) => {
          item.disabled = true;
          if (itemIndex === index) item.classList.add("chosen-correct");
        });
      } else {
        feedback.textContent = "ليست هذه الإجابة. حاولي مرة أخرى، وفكري في قيمة كل عشرة.";
        feedback.classList.add("try-again");
        button.classList.add("chosen-wrong");
      }
    });
    options.append(button);
  });
}

function startLesson() {
  current = 0;
  answers = [];
  if (saveStatus) saveStatus.textContent = "";
  launch.hidden = true;
  finished.hidden = true;
  activity.hidden = false;
  renderQuestion();
}

async function saveAttempt() {
  if (!saveStatus) return;
  saveStatus.textContent = "جارٍ حفظ إنجازك...";
  if (typeof window.saveJumanaLessonAttempt !== "function") {
    saveStatus.textContent = "لم يكتمل اتصال الحفظ. أعيدي تحميل الصفحة وحاولي مرة أخرى.";
    return;
  }
  try {
    await window.saveJumanaLessonAttempt({ lessonId, answers });
    saveStatus.textContent = "تم حفظ إجاباتك بنجاح! 🌟";
  } catch (error) {
    console.error("Saving lesson attempt failed:", error);
    saveStatus.textContent = "لم نتمكن من حفظ المحاولة. تحققي من اتصال الإنترنت والصلاحيات ثم أعيدي النشاط.";
  }
}

startButton?.addEventListener("click", startLesson);
retryButton?.addEventListener("click", startLesson);
nextButton?.addEventListener("click", async () => {
  if (!answeredCorrectly) return;
  if (current < questions.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    activity.hidden = true;
    finished.hidden = false;
    await saveAttempt();
  }
});
