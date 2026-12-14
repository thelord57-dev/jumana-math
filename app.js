// نقطة تشغيل أكاديمية جمانة للرياضيات.
// لا نفعّل تسجيل الدخول أو قراءة بيانات الطالبة قبل إعداد Firebase وقواعد الأمان.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js?v=2";

const status = document.getElementById("connection-status");
const isConfigured = firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "ضع-مفتاح-apiKey-هنا" &&
  firebaseConfig.projectId &&
  firebaseConfig.projectId !== "ضع-projectId-هنا";

if (!isConfigured) {
  if (status) status.textContent = "الواجهة جاهزة — ننتظر إعداد اتصال Firebase.";
} else {
  try {
    const app = initializeApp(firebaseConfig);
    getAuth(app);
    if (status) status.textContent = "تم تهيئة اتصال Firebase. تسجيل الدخول سيُفعّل بعد إعداد قواعد الأمان.";
  } catch (error) {
    console.error("Firebase initialization failed:", error);
    if (status) status.textContent = "تعذر تهيئة الاتصال. راجع إعدادات Firebase.";
  }
}
