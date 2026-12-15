// =====================================
// 1- SHOW MESSAGE (رسائل الموقع)
// =====================================

var messageTimer;

function showMessage(message) {
  var oldMessage = document.getElementById("siteMessage");

  if (oldMessage) {
    oldMessage.remove();
  }

  clearTimeout(messageTimer);

  var box = document.createElement("div");

  box.id = "siteMessage";
  box.innerText = message;

  box.style.position = "fixed";
  box.style.bottom = "25px";
  box.style.left = "50%";
  box.style.transform = "translateX(-50%)";
  box.style.backgroundColor = "#26394d";
  box.style.color = "#f8f1df";
  box.style.padding = "15px 30px";
  box.style.borderRadius = "20px";
  box.style.fontSize = "18px";
  box.style.textAlign = "center";
  box.style.zIndex = "1000";
  box.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";

  document.body.appendChild(box);

  messageTimer = setTimeout(function () {
    box.remove();
  }, 2500);
}

// =====================================
// 2- COPY BUTTONS (أزرار النسخ)
// =====================================

var copyButtons = document.querySelectorAll(".card button, .zekr-card button");

copyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var textToCopy = "";

    // النسخ في صفحة فضائل صلاة الفجر
    if (button.closest(".card")) {
      textToCopy =
        button.previousElementSibling.previousElementSibling.innerText;
    }

    // النسخ في صفحة روتين الصباح
    else if (button.closest(".zekr-card")) {
      textToCopy = button.parentElement.querySelectorAll("p")[0].innerText;
    }

    navigator.clipboard
      .writeText(textToCopy)

      .then(function () {
        showMessage("تم النسخ بنجاح ❤️");
      })

      .catch(function () {
        showMessage("تعذر النسخ، حاولي مرة أخرى");
      });
  });
});

// =====================================
// 3- ELECTRONIC TASBEEH (السبحة الإلكترونية)
// =====================================

var tasbeehButton = document.getElementById("tasbeehBtn");
var resetButton = document.getElementById("resetBtn");
var count = document.getElementById("count");
var zekr = document.getElementById("zekr");

var azkar = [
  "أستغفر الله العظيم",

  "سبحان الله وبحمده سبحان الله العظيم",

  "لا إله إلا الله وحده لا شريك له",

  "لا حول ولا قوة إلا بالله العلي العظيم",
];

var currentZekr = 0;
var counter = 0;

// زر التسبيح
if (tasbeehButton) {
  tasbeehButton.addEventListener("click", function () {
    counter++;

    count.innerText = counter;

    if (counter === 100) {
      if (currentZekr < azkar.length - 1) {
        currentZekr++;

        counter = 0;

        zekr.innerText = azkar[currentZekr];

        count.innerText = counter;

        showMessage("أحسنتِ ❤️ ننتقل إلى الذكر التالي");
      } else {
        showMessage("ما شاء الله! أتممتِ الأذكار الأربعة 🌸");

        tasbeehButton.disabled = true;
      }
    }
  });
}

// زر إعادة البداية
if (resetButton) {
  resetButton.addEventListener("click", function () {
    currentZekr = 0;

    counter = 0;

    zekr.innerText = azkar[0];

    count.innerText = 0;

    tasbeehButton.disabled = false;

    showMessage("بدأنا من جديد 🌸");
  });
}

// =====================================
// 4- CHECKLIST (معدل الإنجاز)
// =====================================

var checklist = document.querySelector(".checklist");

if (checklist) {
  var tasksList = document.getElementById("tasksList");
  var taskInput = document.getElementById("taskInput");
  var addTaskBtn = document.getElementById("addTaskBtn");

  var progress = checklist.querySelector("progress");
  var result = checklist.querySelector(".progress-card p");

  // تحديث نسبة الإنجاز
  function updateProgress() {
    var allTasks = checklist.querySelectorAll('input[type="checkbox"]');

    var completedTasks = checklist.querySelectorAll(
      'input[type="checkbox"]:checked',
    );

    var total = allTasks.length;
    var completed = completedTasks.length;

    var percentage = 0;

    if (total > 0) {
      percentage = Math.round((completed / total) * 100);
    }

    if (progress) {
      progress.value = percentage;
    }

    if (result) {
      result.innerText =
        "تم إنجاز " +
        completed +
        " من " +
        total +
        " مهام (" +
        percentage +
        "%)";
    }
  }

  // متابعة تحديد المهام
  checklist.addEventListener("change", function (event) {
    if (event.target.type === "checkbox") {
      var task = event.target.closest(".task-item");

      if (task) {
        task.classList.toggle("completed", event.target.checked);
      }

      updateProgress();
    }
  });

  // =====================================
  // إضافة المهام الجديدة
  // =====================================

  if (addTaskBtn && taskInput && tasksList) {
    function addTask() {
      var taskText = taskInput.value.trim();

      if (taskText === "") {
        showMessage("اكتبي المهمة أولاً 🌸");
        return;
      }

      var task = document.createElement("div");
      task.className = "task-item";

      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";

      var text = document.createElement("span");
      text.innerText = taskText;

      var editBtn = document.createElement("button");
      editBtn.innerText = "تعديل";
      editBtn.className = "edit-btn";

      var deleteBtn = document.createElement("button");
      deleteBtn.innerText = "حذف";
      deleteBtn.className = "delete-btn";

      task.appendChild(checkbox);
      task.appendChild(text);
      task.appendChild(editBtn);
      task.appendChild(deleteBtn);

      tasksList.appendChild(task);

      taskInput.value = "";

      updateProgress();
    }

    // الضغط على زر الإضافة
    addTaskBtn.addEventListener("click", addTask);

    // الإضافة بالضغط على Enter
    taskInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        addTask();
      }
    });

    // =====================================
    // تعديل وحذف المهام داخل الموقع
    // =====================================

    tasksList.addEventListener("click", function (event) {
      var task = event.target.closest(".task-item");

      if (!task) return;

      // حذف المهمة
      if (event.target.classList.contains("delete-btn")) {
        task.remove();

        updateProgress();
      }

      // الضغط على تعديل
      else if (event.target.classList.contains("edit-btn")) {
        var oldText = task.querySelector("span");

        var editInput = document.createElement("input");

        editInput.type = "text";
        editInput.value = oldText.innerText;

        task.replaceChild(editInput, oldText);

        event.target.innerText = "حفظ";
        event.target.classList.remove("edit-btn");
        event.target.classList.add("save-btn");

        editInput.focus();
      }

      // الضغط على حفظ
      else if (event.target.classList.contains("save-btn")) {
        var editInput = task.querySelector("input[type='text']");

        if (editInput.value.trim() === "") {
          showMessage("اكتبي اسم المهمة أولاً 🌸");
          return;
        }

        var newText = document.createElement("span");

        newText.innerText = editInput.value.trim();

        task.replaceChild(newText, editInput);

        event.target.innerText = "تعديل";
        event.target.classList.remove("save-btn");
        event.target.classList.add("edit-btn");
      }
    });
  }

  // حساب الإنجاز عند فتح الصفحة
  updateProgress();
}
