const KEY = "fajrTracker";

const $ = (id) => document.getElementById(id);

/* =========================================
   أسماء الله الحسنى للزخارف
========================================= */

const namesOfAllah = [
  "الرَّحْمَٰن",
  "الرَّحِيم",
  "الْمَلِك",
  "الْقُدُّوس",
  "السَّلَام",
  "الْمُؤْمِن",
  "الْمُهَيْمِن",
  "الْعَزِيز",
  "الْجَبَّار",
  "الْمُتَكَبِّر",
  "الْخَالِق",
  "الْبَارِئ",
  "الْمُصَوِّر",
  "الْغَفَّار",
  "الْقَهَّار",
  "الْوَهَّاب",
  "الرَّزَّاق",
  "الْفَتَّاح",
  "الْعَلِيم",
  "الْقَابِض",
  "الْبَاسِط",
  "الْخَافِض",
  "الرَّافِع",
  "الْمُعِزّ",
  "الْمُذِلّ",
  "السَّمِيع",
  "الْبَصِير",
  "الْحَكَم",
  "الْعَدْل",
  "اللَّطِيف",
  "الْخَبِير",
  "الْحَلِيم",
  "الْعَظِيم",
  "الْغَفُور",
  "الشَّكُور",
  "الْعَلِيّ",
  "الْكَبِير",
  "الْحَفِيظ",
  "الْمُقِيت",
  "الْحَسِيب",
  "الْجَلِيل",
  "الْكَرِيم",
  "الرَّقِيب",
  "الْمُجِيب",
  "الْوَاسِع",
  "الْحَكِيم",
  "الْوَدُود",
  "الْمَجِيد",
  "الْبَاعِث",
  "الشَّهِيد",
  "الْحَقّ",
  "الْوَكِيل",
  "الْقَوِيّ",
  "الْمَتِين",
  "الْوَلِيّ",
  "الْحَمِيد",
  "الْمُحْصِي",
  "الْمُبْدِئ",
  "الْمُعِيد",
  "الْمُحْيِي",
  "الْمُمِيت",
  "الْحَيّ",
  "الْقَيُّوم",
  "الْوَاجِد",
  "الْمَاجِد",
  "الْوَاحِد",
  "الصَّمَد",
  "الْقَادِر",
  "الْمُقْتَدِر",
  "الْمُقَدِّم",
  "الْمُؤَخِّر",
  "الْأَوَّل",
  "الْآخِر",
  "الظَّاهِر",
  "الْبَاطِن",
  "الْوَالِي",
  "الْمُتَعَالِي",
  "الْبَرّ",
  "التَّوَّاب",
  "الْمُنْتَقِم",
  "الْعَفُوّ",
  "الرَّؤُوف",
  "مَالِكُ الْمُلْك",
  "ذُو الْجَلَالِ وَالْإِكْرَام",
  "الْمُقْسِط",
  "الْجَامِع",
  "الْغَنِيّ",
  "الْمُغْنِي",
  "الْمَانِع",
  "الضَّارّ",
  "النَّافِع",
  "النُّور",
  "الْهَادِي",
  "الْبَدِيع",
  "الْبَاقِي",
  "الْوَارِث",
  "الرَّشِيد",
  "الصَّبُور",
];

/* =========================================
   نصائح النية
========================================= */

const intentions = {
  "الفجر في وقته":
    "جهّز ملابس الصلاة ومكانها قبل النوم، واضبط منبهك بعيدًا عن السرير، واطلب من الله العون والثبات.",

  "تنظيم النوم":
    "قدّم موعد نومك تدريجيًا، وابتعد عن الهاتف قبل النوم بنصف ساعة، وقلّل السهر.",

  "القرب من الله":
    "حافظ على الفرائض، وأكثر من الدعاء والاستغفار، واجعل صلاة الفجر بداية يومك.",

  "بناء عادة":
    "ابدأ بخطوات بسيطة وثابتة، وجهّز كل شيء من الليل، ولا تجعل التعثر سببًا للتوقف.",

  "الاستيقاظ بنشاط":
    "نظّم نومك، واشرب الماء بعد الاستيقاظ، واجعل المنبه بعيدًا عن السرير.",
};

/* =========================================
   رسائل التشجيع
========================================= */

const quotes = [
  "كل فجر جديد فرصة لبداية أجمل.",

  "ابدأ بما تستطيع واستعن بالله.",

  "الثبات أن تعود من جديد بعد كل تعثر.",

  "خطوة اليوم تصنع عادة الغد.",

  "لا تنتظر أن تكون مثاليًا، فقط استمر.",

  "من صدق مع الله أعانه الله.",

  "اجعل الفجر موعدًا لا تتنازل عنه.",
];

const verses = [
  {
    text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    source: "سورة الشرح، الآية 5",
  },

  {
    text: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ",
    source: "سورة البقرة، الآية 45",
  },

  {
    text: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    source: "سورة البقرة، الآية 152",
  },

  {
    text: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    source: "سورة البقرة، الآية 153",
  },

  {
    text: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ",
    source: "سورة هود، الآية 88",
  },

  {
    text: "وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
    source: "سورة آل عمران، الآية 134",
  },
];

/* =========================================
   القائمة الرئيسية
========================================= */

const menuBtn = $("menuBtn");
const navLinks = $("navLinks");
const dropdownToggle = $("dropdownToggle");
const dropdown = dropdownToggle.closest(".nav-dropdown");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", isOpen);
});

dropdownToggle.addEventListener("click", (event) => {
  event.stopPropagation();

  const isOpen = dropdown.classList.toggle("open");

  dropdownToggle.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove("open");

    dropdownToggle.setAttribute("aria-expanded", "false");
  }
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");

    dropdown.classList.remove("open");

    dropdownToggle.setAttribute("aria-expanded", "false");
  });
});

/* =========================================
   الزخارف بأسماء الله الحسنى
========================================= */

function fillOrnaments() {
  const layer = $("ornaments");

  const page = $("page");

  if (!layer || !page) return;

  layer.innerHTML = "";

  const pageRect = page.getBoundingClientRect();

  const footer = page.querySelector("footer");

  const height = Math.max(
    page.clientHeight,
    footer.getBoundingClientRect().bottom - pageRect.top + 10,
  );

  const width = page.clientWidth;

  const wordWidth = 105;
  const wordHeight = 25;

  const colGap = 110;
  const rowGap = 34;

  layer.style.height = height + "px";

  const blockers = [
    ...document.querySelectorAll("header, main > section, footer"),
  ].map((element) => {
    const rect = element.getBoundingClientRect();

    return {
      left: rect.left - pageRect.left,
      right: rect.right - pageRect.left,

      top: rect.top - pageRect.top,
      bottom: rect.bottom - pageRect.top,
    };
  });

  let nameIndex = 0;

  for (let y = 5; y + wordHeight < height; y += rowGap) {
    for (let x = width - wordWidth - 2; x >= 2; x -= colGap) {
      const candidate = {
        left: x,
        right: x + wordWidth,

        top: y,
        bottom: y + wordHeight,
      };

      const overlaps = blockers.some((blocker) => {
        return !(
          candidate.right <= blocker.left ||
          candidate.left >= blocker.right ||
          candidate.bottom <= blocker.top ||
          candidate.top >= blocker.bottom
        );
      });

      if (overlaps) continue;

      const word = document.createElement("span");

      word.className = "ornament";

      word.textContent = namesOfAllah[nameIndex % namesOfAllah.length];

      word.style.top = y + "px";

      word.style.left = x + "px";

      layer.appendChild(word);

      nameIndex++;
    }
  }
}

/* =========================================
   التعامل مع التاريخ
========================================= */

function todayString() {
  const d = new Date();

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function parseDate(value) {
  const [y, m, d] = value.split("-").map(Number);

  return new Date(y, m - 1, d);
}

function addDays(value, count) {
  const d = parseDate(value);

  d.setDate(d.getDate() + count);

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function betweenDates(a, b) {
  return Math.floor((parseDate(b) - parseDate(a)) / 86400000);
}

/* =========================================
   المراحل والأهداف
========================================= */

function lengthOfStage(stage) {
  return stage === 1 ? 40 : 120;
}

function targetsOfStage(stage) {
  return stage === 1 ? [7, 21, 40] : [40, 80, 120];
}

function newJourney(startDate) {
  return {
    startDate,

    stageStartDate: startDate,

    stage: 1,

    completedDays: [],

    notes: {},

    intention: "",

    history: [],

    awards: [],
  };
}

/* =========================================
   تحميل البيانات المحفوظة
========================================= */

let data;

try {
  data = JSON.parse(localStorage.getItem(KEY)) || null;
} catch (error) {
  data = null;
}

if (!data) {
  data = newJourney(todayString());
} else {
  if (!data.startDate) {
    data.startDate = todayString();
  }

  if (!data.stageStartDate) {
    data.stageStartDate = data.startDate;
  }

  if (!data.stage) {
    data.stage = 1;
  }

  if (!Array.isArray(data.completedDays)) {
    data.completedDays = [];
  }

  if (!data.notes) {
    data.notes = {};
  }

  if (!Array.isArray(data.history)) {
    data.history = [];
  }

  if (!Array.isArray(data.awards)) {
    data.awards = [];
  }

  if (!data.intention) {
    data.intention = "";
  }
}

/* =========================================
   حفظ البيانات
========================================= */

function save() {
  localStorage.setItem(KEY, JSON.stringify(data));
}

/* =========================================
   رسائل التنبيه
========================================= */

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4500);
}

/* =========================================
   حساب الأيام المتاحة
========================================= */

function availableDays() {
  return Math.max(
    0,

    Math.min(
      lengthOfStage(data.stage),

      betweenDates(data.stageStartDate, todayString()) + 1,
    ),
  );
}

/* =========================================
   التأكد من إكمال المرحلة
========================================= */

function allDaysComplete() {
  const max = lengthOfStage(data.stage);

  for (let i = 1; i <= max; i++) {
    if (!data.completedDays.includes(i)) {
      return false;
    }
  }

  return true;
}

/* =========================================
   رسالة المرحلة الحالية
========================================= */

function currentPhrase() {
  const count = data.completedDays.length;

  const targets = targetsOfStage(data.stage);

  let period = 0;

  targets.forEach((n, i) => {
    if (count >= n) {
      period = i + 1;
    }
  });

  const phrases = [
    "بداية الطريق تحتاج إلى صدق النية، والثبات يحتاج إلى صبر.",

    "ما أجمل أن يصبح الفجر موعدًا ثابتًا بينك وبين الله.",

    "كل فجر تستيقظ له هو انتصار على الكسل والغفلة.",

    "الثبات ليس ألا تتعب، بل أن تعود كلما تعثرت.",

    "اجعل الفجر بداية يومك، واجعل رضا الله غايتك.",
  ];

  return phrases[(data.stage - 1 + period) % phrases.length];
}

/* =========================================
   إنهاء المرحلة والانتقال للمرحلة التالية
========================================= */

function finishStage() {
  const max = lengthOfStage(data.stage);

  if (!allDaysComplete()) return;

  const award = {
    stage: data.stage,

    days: max,

    startDate: data.stageStartDate,

    endDate: addDays(data.stageStartDate, max - 1),

    name: localStorage.getItem("userName") || "صاحب الإنجاز",

    phrase: currentPhrase(),
  };

  data.awards.push(award);

  data.history.push({
    stage: data.stage,

    days: max,

    startDate: data.stageStartDate,

    endDate: award.endDate,
  });

  data.stage++;

  data.stageStartDate = addDays(data.stageStartDate, max);

  data.completedDays = [];

  data.notes = {};

  save();

  showToast("مبارك! أتممت المرحلة بنجاح. بدأت المرحلة الجديدة.");
}

/* =========================================
   عرض التقدم والأيام
========================================= */

function render() {
  const max = lengthOfStage(data.stage);

  const count = data.completedDays.length;

  const percent = Math.round((count / max) * 100);

  /* الإحصائيات */

  $("done").textContent = count;

  $("left").textContent = max - count;

  $("percent").textContent = percent + "%";

  /* شريط التقدم */

  $("progressText").textContent = `${count} من ${max} يوم`;

  $("progress").style.width = percent + "%";

  /* الأهداف */

  $("goalTitle").textContent =
    data.stage === 1 ? "أهداف المرحلة الأولى" : "أهداف المرحلة " + data.stage;

  $("targets").innerHTML = "";

  targetsOfStage(data.stage).forEach((target) => {
    const item = document.createElement("span");

    item.className = "target" + (count >= target ? " done" : "");

    item.textContent = (count >= target ? "✓ " : "") + target + " يوم";

    $("targets").appendChild(item);
  });

  /* أيام التحدي */

  $("days").innerHTML = "";

  const available = availableDays();

  for (let i = 1; i <= max; i++) {
    const isDone = data.completedDays.includes(i);

    const locked = i > available;

    const btn = document.createElement("button");

    btn.type = "button";

    btn.className =
      "day " +
      (isDone ? "done" : locked ? "locked" : "pending") +
      (i === available ? " today" : "");

    btn.disabled = locked;

    btn.innerHTML = `

      <b>${isDone ? "✓" : i}</b>

      <small>
        ${isDone ? "مكتمل" : locked ? "لم يحن بعد" : "اليوم " + i}
      </small>

    `;

    btn.addEventListener("click", () => {
      toggleDay(i);
    });

    $("days").appendChild(btn);
  }

  requestAnimationFrame(fillOrnaments);
}

/* =========================================
   تسجيل اليوم أو إلغاء تسجيله
========================================= */

function toggleDay(day) {
  const index = data.completedDays.indexOf(day);

  if (index === -1) {
    data.completedDays.push(day);

    data.completedDays.sort((a, b) => a - b);
  } else {
    data.completedDays.splice(index, 1);
  }

  save();

  if (allDaysComplete()) {
    finishStage();
  }

  render();
}

/* =========================================
   الاسم
========================================= */

$("name").value = localStorage.getItem("userName") || "";

$("saveName").addEventListener("click", () => {
  const name = $("name").value.trim();

  if (!name) {
    alert("اكتب اسمك أولًا.");

    return;
  }

  localStorage.setItem("userName", name);

  showToast("تم حفظ الاسم بنجاح.");
});

/* =========================================
   اختيار النية
========================================= */

function updateIntentionAdvice() {
  const value = data.intention;

  document.querySelectorAll(".intention-option").forEach((option) => {
    option.classList.toggle(
      "selected",

      option.dataset.value === value,
    );
  });

  if (value && intentions[value]) {
    $("adviceText").textContent = intentions[value];

    $("intentionAdvice").classList.add("show");
  } else {
    $("intentionAdvice").classList.remove("show");

    $("adviceText").textContent = "";
  }
}

document.querySelectorAll(".intention-option").forEach((option) => {
  option.addEventListener("click", () => {
    data.intention = option.dataset.value;

    save();

    updateIntentionAdvice();
  });
});

/* =========================================
   تاريخ بداية الرحلة
========================================= */

$("startDate").value = data.startDate;

$("startDate").max = todayString();

$("startDate").addEventListener("change", () => {
  const value = $("startDate").value;

  if (!value) return;

  if (value > todayString()) {
    $("startDate").value = data.startDate;

    showToast("لا يمكن اختيار تاريخ في المستقبل.");

    return;
  }

  const confirmed = confirm(
    "تغيير تاريخ البداية سيعيد تقدم الرحلة الحالية إلى البداية. هل تريد الاستمرار؟",
  );

  if (!confirmed) {
    $("startDate").value = data.startDate;

    return;
  }

  data = newJourney(value);

  save();

  updateIntentionAdvice();

  render();

  showToast("تم تحديث بداية رحلتك.");
});

/* =========================================
   رسالة جديدة عند الضغط
========================================= */

$("quote").addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);

  $("message").textContent = quotes[randomIndex];
});

/* =========================================
   الرسائل التلقائية
========================================= */

function periodicMessage() {
  const name = localStorage.getItem("userName") || "صاحب الرحلة";

  const useVerse = Math.random() < 0.55;

  if (useVerse) {
    const verse = verses[Math.floor(Math.random() * verses.length)];

    showToast(`رسالة لك يا ${name}: ${verse.text} — ${verse.source}`);
  } else {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    showToast(`رسالة لك يا ${name}: ${quote}`);
  }
}

/* =========================================
   تشغيل الصفحة
========================================= */

render();

updateIntentionAdvice();

window.addEventListener("resize", fillOrnaments);

window.addEventListener("load", fillOrnaments);

/* أول رسالة بعد 3 ثوانٍ */

setTimeout(periodicMessage, 3000);

/* رسالة جديدة كل 30 ثانية */

setInterval(periodicMessage, 30000);
