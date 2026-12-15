const $ = (id) => document.getElementById(id);

/* =========================================
   أسماء الله الحسنى للزخارف الخلفية
========================================= */

const namesOfAllah = [
  "الرحمن",
  "الرحيم",
  "الملك",
  "القدوس",
  "السلام",
  "المؤمن",
  "المهيمن",
  "العزيز",
  "الجبار",
  "المتكبر",
  "الخالق",
  "البارئ",
  "المصور",
  "الغفار",
  "القهار",
  "الوهاب",
  "الرزاق",
  "الفتاح",
  "العليم",
  "القابض",
  "الباسط",
  "الخافض",
  "الرافع",
  "المعز",
  "المذل",
  "السميع",
  "البصير",
  "الحكم",
  "العدل",
  "اللطيف",
  "الخبير",
  "الحليم",
  "العظيم",
  "الغفور",
  "الشكور",
  "العلي",
  "الكبير",
  "الحفيظ",
  "المقيت",
  "الحسيب",
  "الجليل",
  "الكريم",
  "الرقيب",
  "المجيب",
  "الواسع",
  "الحكيم",
  "الودود",
  "المجيد",
  "الباعث",
  "الشهيد",
  "الحق",
  "الوكيل",
  "القوي",
  "المتين",
  "الولي",
  "الحميد",
  "المحصي",
  "المبدئ",
  "المعيد",
  "المحيي",
  "المميت",
  "الحي",
  "القيوم",
  "الواجد",
  "الماجد",
  "الواحد",
  "الصمد",
  "القادر",
  "المقتدر",
  "المقدم",
  "المؤخر",
  "الأول",
  "الآخر",
  "الظاهر",
  "الباطن",
  "الوالي",
  "المتعالي",
  "البر",
  "التواب",
  "المنتقم",
  "العفو",
  "الرؤوف",
  "مالك الملك",
  "ذو الجلال والإكرام",
  "المقسط",
  "الجامع",
  "الغني",
  "المغني",
  "المانع",
  "الضار",
  "النافع",
  "النور",
  "الهادي",
  "البديع",
  "الباقي",
  "الوارث",
  "الرشيد",
  "الصبور",
];

/* =========================================
   رسم الزخارف
========================================= */

function fillOrnaments() {
  const layer = $("ornaments");
  const page = $("sleepPage");

  if (!layer || !page) return;

  layer.innerHTML = "";

  const pageHeight = page.scrollHeight;
  const pageWidth = page.clientWidth;

  const columns = window.innerWidth <= 600 ? 2 : 5;
  const horizontalSpace = pageWidth / columns;
  const verticalSpace = 48;
  const startY = 45;

  const rowsToDraw = Math.ceil(pageHeight / verticalSpace) + 1;

  for (let row = 0; row < rowsToDraw; row++) {
    for (let col = 0; col < columns; col++) {
      const index = (row * columns + col) % namesOfAllah.length;

      // يبدأ ترتيب الأسماء من أقصى اليمين
      const x = pageWidth - (horizontalSpace * col + horizontalSpace / 2);

      const y = startY + row * verticalSpace;

      const ornament = document.createElement("div");

      ornament.className = "ornament";
      ornament.textContent = namesOfAllah[index];

      ornament.style.left = `${x}px`;
      ornament.style.top = `${y}px`;

      layer.appendChild(ornament);
    }
  }

  layer.style.height = `${pageHeight}px`;
}

/* =========================================
   إعدادات الفئات العمرية
========================================= */

const settings = {
  child: {
    hours: [9, 10, 11],

    tips: [
      "حافظ على وقت نوم ثابت كل يوم.",
      "ابتعد عن الشاشات قبل النوم بوقت كافٍ.",
      "اطلب مساعدة أحد أفراد الأسرة لضبط المنبه والاستيقاظ.",
    ],
  },

  teen: {
    hours: [8, 9, 10],

    tips: [
      "قلّل استخدام الهاتف والألعاب قبل النوم.",
      "حاول تثبيت وقت النوم حتى في أيام الإجازة.",
      "جهّز احتياجاتك قبل النوم حتى لا تضطر للسهر.",
    ],
  },

  adult: {
    hours: [7, 8, 9],

    tips: [
      "اجعل لك موعدًا ثابتًا للنوم والاستيقاظ.",
      "خفّف الكافيين في الساعات المتأخرة من اليوم.",
      "ابتعد عن الهاتف قبل النوم واجعل المنبه بعيدًا عن السرير.",
      "إذا كان وقت الفجر مبكرًا، قدّم موعد نومك تدريجيًا.",
    ],
  },
};

/* =========================================
   تحويل الوقت إلى نظام 12 ساعة
========================================= */

function formatTime(total) {
  total = ((total % 1440) + 1440) % 1440;

  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  const period = hours >= 12 ? "PM" : "AM";

  let displayHours = hours % 12;

  if (displayHours === 0) {
    displayHours = 12;
  }

  return `${String(displayHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;
}

/* =========================================
   عرض النصائح حسب العمر
========================================= */

function renderTips() {
  const age = $("age");
  const tips = $("tips");

  if (!age || !tips) return;

  const group = age.value;

  tips.innerHTML = "";

  settings[group].tips.forEach((tip) => {
    const li = document.createElement("li");

    li.textContent = tip;

    tips.appendChild(li);
  });
}

/* =========================================
   حساب مواعيد النوم
========================================= */

function calculate() {
  const value = $("fajr").value;

  if (!value) {
    $("result").classList.remove("show");
    return;
  }

  const [hours, minutes] = value.split(":").map(Number);

  const wakeTime = hours * 60 + minutes;

  const ageGroup = $("age").value;

  const sleepOptions = settings[ageGroup].hours;

  const labels = ["اختيار أول", "اختيار ثانٍ", "اختيار ثالث"];

  $("times").innerHTML = "";

  sleepOptions.forEach((hour, index) => {
    const card = document.createElement("div");

    card.className = "time";

    // نطرح ساعات النوم و15 دقيقة للاستغراق في النوم
    const sleepTime = wakeTime - hour * 60 - 15;

    card.innerHTML = `
      <div class="duration">${labels[index]}</div>

      <strong>${formatTime(sleepTime)}</strong>

      <small>
        ${hour} ساعات نوم + 15 دقيقة للاستغراق
      </small>
    `;

    $("times").appendChild(card);
  });

  $("range").textContent =
    "اختر الموعد المناسب لك حتى تحصل على عدد ساعات النوم المقترح لفئتك العمرية.";

  $("result").classList.add("show");

  requestAnimationFrame(fillOrnaments);
}

/* =========================================
   أحداث الحاسبة
========================================= */

// زر حساب مواعيد النوم
$("calc").addEventListener("click", calculate);

// تغيير موعد الفجر
$("fajr").addEventListener("change", () => {
  if ($("result").classList.contains("show")) {
    calculate();
  }
});

// تغيير الفئة العمرية
$("age").addEventListener("change", () => {
  renderTips();

  if ($("result").classList.contains("show")) {
    calculate();
  }
});

// عرض النصائح عند فتح الصفحة
renderTips();

/* =========================================
   قائمة الاستعداد للنوم
========================================= */

const CHECK_KEY = "fajrNightChecklist";

let saved = [];

try {
  saved = JSON.parse(localStorage.getItem(CHECK_KEY)) || [];

  if (!Array.isArray(saved)) {
    saved = [];
  }
} catch (error) {
  saved = [];
}

// جميع مربعات الاختيار
const boxes = [...document.querySelectorAll("#checks input")];

// استرجاع الاختيارات المحفوظة
boxes.forEach((box) => {
  box.checked = saved.includes(box.value);
});

/* =========================================
   تحديث التقدم وحفظ الاختيارات
========================================= */

function updateChecklist() {
  const selected = boxes.filter((box) => box.checked).map((box) => box.value);

  try {
    localStorage.setItem(CHECK_KEY, JSON.stringify(selected));
  } catch (error) {
    console.warn("تعذر حفظ القائمة على هذا الجهاز.");
  }

  // تحديث عدد الخطوات
  $("count").textContent = `${selected.length} من 5 خطوات`;

  // تحديث شريط التقدم
  $("bar").style.width = `${(selected.length / 5) * 100}%`;
}

// الاستماع لتغيير الاختيارات
boxes.forEach((box) => {
  box.addEventListener("change", updateChecklist);
});

/* =========================================
   إعادة ضبط القائمة
========================================= */

$("reset").addEventListener("click", () => {
  boxes.forEach((box) => {
    box.checked = false;
  });

  updateChecklist();
});

// تحديث القائمة عند فتح الصفحة
updateChecklist();

/* =========================================
   تحديث الزخارف
========================================= */

window.addEventListener("load", fillOrnaments);

window.addEventListener("resize", fillOrnaments);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(fillOrnaments);
}

fillOrnaments();
