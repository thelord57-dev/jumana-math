// تشغيل الأكاديمية وتسجيل دخول ولي الأمر.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js?v=2";

const status = document.getElementById("connection-status");
const form = document.getElementById("parent-login-form");
const emailInput = document.getElementById("parent-email");
const passwordInput = document.getElementById("parent-password");
const loginButton = document.getElementById("parent-login-button");
const message = document.getElementById("login-message");
const sessionBox = document.getElementById("parent-session");
const logoutButton = document.getElementById("parent-logout-button");

const isConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "ضع-مفتاح-apiKey-هنا" &&
  firebaseConfig.projectId &&
  firebaseConfig.projectId !== "ضع-projectId-هنا"
);

if (!isConfigured) {
  if (status) status.textContent = "الواجهة جاهزة — ننتظر إعداد اتصال Firebase.";
  if (form) form.hidden = true;
} else {
  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);

    if (status) status.textContent = "تم تهيئة اتصال Firebase.";
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      message.textContent = "";
      loginButton.disabled = true;
      loginButton.textContent = "جارٍ التحقق...";
      try {
        await signInWithEmailAndPassword(
          auth,
          emailInput.value.trim(),
          passwordInput.value
        );
        passwordInput.value = "";
        message.textContent = "تم تسجيل الدخول.";
      } catch (error) {
        const messages = {
          "auth/invalid-credential": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
          "auth/user-not-found": "لا يوجد حساب بهذا البريد الإلكتروني.",
          "auth/wrong-password": "كلمة المرور غير صحيحة.",
          "auth/too-many-requests": "محاولات كثيرة. انتظر قليلًا ثم حاول مجددًا.",
          "auth/network-request-failed": "تعذر الاتصال. تحقق من الإنترنت وحاول مجددًا."
        };
        message.textContent = messages[error.code] || "تعذر تسجيل الدخول. تحقق من البيانات وحاول مجددًا.";
      } finally {
        loginButton.disabled = false;
        loginButton.textContent = "دخول ولي الأمر";
      }
    });

    logoutButton?.addEventListener("click", async () => {
      await signOut(auth);
      message.textContent = "تم تسجيل الخروج.";
    });

    onAuthStateChanged(auth, (user) => {
      const signedIn = Boolean(user);
      form.hidden = signedIn;
      sessionBox.hidden = !signedIn;
      if (signedIn) {
        message.textContent = "أنت مسجل الدخول بحساب ولي الأمر.";
      }
    });
  } catch (error) {
    console.error("Firebase initialization failed:", error);
    if (status) status.textContent = "تعذر تهيئة الاتصال. راجع إعدادات Firebase.";
    if (message) message.textContent = "تعذر تشغيل خدمة الدخول حاليًا.";
  }
}
