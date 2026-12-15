const STORAGE_KEY = "fajrTracker";

// المراحل الثلاث للرحلة
const stages = [
  {
    days: 40,
    title: "بداية الثبات",
    label: "المرحلة الأولى",
    message:
      "أتممت المرحلة الأولى بنجاح! لقد بدأت تبني عادة عظيمة، فحافظ على ثباتك واستمر في طريقك.",
  },
  {
    days: 80,
    title: "همة مستمرة",
    label: "المرحلة الثانية",
    message:
      "وصلت إلى المرحلة الثانية! ثباتك واجتهادك دليل على قوة عزيمتك. واصل حتى تصل إلى نهاية الرحلة.",
  },
  {
    days: 120,
    title: "رجال الفجر",
    label: "المرحلة الثالثة والأخيرة",
    message:
      "أتممت رحلة رجال الفجر! نسأل الله أن يثبتك على صلاة الفجر، وأن يجعلها نورًا في حياتك، وأن يتقبل منك صالح الأعمال.",
  },
];

function readData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

const data = readData();

const completedDays = Array.isArray(data.completedDays)
  ? data.completedDays
  : [];

const count = completedDays.length;

const name =
  localStorage.getItem("userName") || data.userName || "صاحب الإنجاز";

// عرض اسم المستخدم
document.getElementById("certificateName").textContent = name;

// عرض عدد الأيام
document.getElementById("daysCount").textContent = count;

// عرض تاريخ البداية
if (data.startDate) {
  const [year, month, day] = data.startDate.split("-");

  document.getElementById("startDate").textContent = `${day}/${month}/${year}`;
}

// تحديد آخر مرحلة وصل إليها المستخدم
let currentStage = null;

for (const stage of stages) {
  if (count >= stage.days) {
    currentStage = stage;
  }
}

const achievementText = document.getElementById("achievementText");

const stageLabel = document.getElementById("stageLabel");

const messageText = document.getElementById("messageText");

const printButton = document.getElementById("printButton");

const statusMessage = document.getElementById("statusMessage");

// عرض الشهادة حسب المرحلة
if (currentStage) {
  achievementText.textContent = currentStage.title;

  stageLabel.textContent = currentStage.label;

  messageText.textContent = currentStage.message;

  // السماح بالطباعة بعد أول مرحلة
  printButton.disabled = false;

  if (count >= 120) {
    statusMessage.textContent =
      "مبارك! لقد أتممت المراحل الثلاث ورحلة رجال الفجر كاملة.";
  } else if (count >= 80) {
    statusMessage.textContent =
      "مبارك! أتممت المرحلة الثانية. يمكنك طباعة شهادتك، واستمر حتى المرحلة الأخيرة.";
  } else {
    statusMessage.textContent =
      "مبارك! أتممت المرحلة الأولى. يمكنك الآن طباعة شهادة بداية الثبات.";
  }

  statusMessage.classList.add("completed");
} else {
  // قبل إكمال 40 يومًا
  achievementText.textContent = "بداية الطريق";

  stageLabel.textContent = "رحلتك مستمرة";

  messageText.textContent =
    "كل رحلة عظيمة تبدأ بخطوة. استمر في المحافظة على صلاة الفجر، وستصل بإذن الله.";

  printButton.disabled = true;

  const remainingDays = 40 - count;

  statusMessage.textContent = `أكمل ${remainingDays} يومًا إضافيًا حتى تصل إلى المرحلة الأولى وتتمكن من طباعة شهادتك.`;
}

// التحقق عند الضغط على الطباعة
function printCertificate() {
  const currentData = readData();

  const currentCompletedDays = Array.isArray(currentData.completedDays)
    ? currentData.completedDays
    : [];

  // لا طباعة قبل إكمال أول مرحلة
  if (currentCompletedDays.length < 40) {
    alert("لا يمكنك طباعة الشهادة قبل إكمال 40 يومًا.");
    return;
  }

  window.print();
}
