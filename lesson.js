// نشاط تمهيدي تفاعلي للدرس الأول: الآحاد والعشرات.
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

let current = 0;
let answeredCorrectly = false;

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
  launch.hidden = true;
  finished.hidden = true;
  activity.hidden = false;
  renderQuestion();
}

startButton?.addEventListener("click", startLesson);
retryButton?.addEventListener("click", startLesson);
nextButton?.addEventListener("click", () => {
  if (!answeredCorrectly) return;
  if (current < questions.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    activity.hidden = true;
    finished.hidden = false;
  }
});
