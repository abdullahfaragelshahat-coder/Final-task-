const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeBtn = document.getElementById("themeBtn");
const toggleSectionBtn = document.getElementById("toggleSectionBtn");
const comparisonSection = document.getElementById("comparisonSection");

let isWelcomed = false;
welcomeBtn.addEventListener("click", () => {
  isWelcomed = !isWelcomed;
  welcomeMessage.style.display = "block";

  if (isWelcomed) {
    welcomeMessage.textContent =
      "أهلاً بك في صفحتي البحثية! يسعدني استعراضك لمحتوى التكليف النهائي.";
  } else {
    welcomeMessage.textContent =
      "تم تحديث الرسالة: أهلاً بك مجدداً، يمكنك تجربة الأزرار الأخرى في الأعلى.";
  }
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

toggleSectionBtn.addEventListener("click", () => {
  const isHidden = comparisonSection.style.display === "none";
  comparisonSection.style.display = isHidden ? "block" : "none";
});