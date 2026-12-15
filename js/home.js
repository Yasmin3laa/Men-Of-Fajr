// NAVBAR MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.innerHTML = isOpen ? "✕" : "☰";
});

// DROPDOWN MENU

const dropdownToggle = document.getElementById("dropdownToggle");
const dropdown = document.querySelector(".nav-dropdown");

dropdownToggle.addEventListener("click", () => {
  const isOpen = dropdown.classList.toggle("open");

  dropdownToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-container")) {
    navLinks.classList.remove("active");
    dropdown.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");
    dropdownToggle.setAttribute("aria-expanded", "false");

    menuBtn.innerHTML = "☰";
  }
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    dropdown.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");
    dropdownToggle.setAttribute("aria-expanded", "false");

    menuBtn.innerHTML = "☰";
  });
});

/* =================================
   FAJR COUNTDOWN
================================= */
document.addEventListener("DOMContentLoaded", () => {
  const fajrInput = document.getElementById("fajr-time");
  const saveBtn = document.getElementById("save-fajr-time");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");
  const message = document.getElementById("countdown-message");

  if (!fajrInput || !saveBtn) return;

  // Load saved time
  const savedTime = localStorage.getItem("fajrTime");

  if (savedTime) {
    fajrInput.value = savedTime;
  }

  // Calculate next Fajr
  function getNextFajr() {
    const time = fajrInput.value;

    if (!time) return null;

    const [hours, minutes] = time.split(":").map(Number);
    const now = new Date();
    const fajrDate = new Date(now);

    fajrDate.setHours(hours, minutes, 0, 0);

    // If today's Fajr has passed
    if (fajrDate <= now) {
      fajrDate.setDate(fajrDate.getDate() + 1);
    }

    return fajrDate;
  }

  // Update countdown
  function updateCountdown() {
    const target = getNextFajr();

    if (!target) {
      message.textContent = "من فضلك اختار موعد الفجر.";
      return;
    }

    const now = new Date();
    const difference = target - now;
    const totalSeconds = Math.floor(difference / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
    message.textContent =
      "الموعد القادم: " +
      target.toLocaleTimeString("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
      });
  }

  // Save selected time
  saveBtn.addEventListener("click", () => {
    if (!fajrInput.value) {
      message.textContent = "من فضلك اختار موعد الفجر أولاً.";
      return;
    }

    localStorage.setItem("fajrTime", fajrInput.value);

    updateCountdown();

    message.textContent = "تم حفظ موعد الفجر بنجاح ✓";
  });

  updateCountdown();

  setInterval(updateCountdown, 1000);
});
