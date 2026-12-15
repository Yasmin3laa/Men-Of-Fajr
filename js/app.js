/* =========================================
   MEN OF FAJR - SHARED COMPONENTS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // =====================================
  // 1. MOBILE NAVIGATION
  // =====================================

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");

      menuBtn.setAttribute("aria-expanded", isOpen);

      menuBtn.textContent = isOpen ? "✕" : "☰";

      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "إغلاق القائمة" : "فتح القائمة",
      );
    });

    // Close menu when clicking outside

    document.addEventListener("click", (event) => {
      if (!menuBtn.contains(event.target) && !navLinks.contains(event.target)) {
        navLinks.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "فتح القائمة");
      }
    });

    // Close menu after clicking a link

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  // =====================================
  // 2. DROPDOWN MENU
  // =====================================

  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");

  const dropdown = dropdownToggle?.closest(".nav-dropdown");

  if (dropdownToggle && dropdownMenu && dropdown) {
    dropdownToggle.addEventListener("click", (event) => {
      event.stopPropagation();

      const isOpen = dropdown.classList.toggle("open");

      dropdownToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close dropdown when clicking outside

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");

        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    });

    // Close dropdown after selecting a link

    dropdownMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        dropdown.classList.remove("open");

        dropdownToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // =====================================
  // 3. ACTIVE NAVIGATION LINK
  // =====================================

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");

      link.setAttribute("aria-current", "page");

      // Highlight dropdown parent if current page is inside it

      const parentDropdown = link.closest(".nav-dropdown");

      if (parentDropdown) {
        const toggle = parentDropdown.querySelector(".dropdown-toggle");

        if (toggle) {
          toggle.classList.add("active");
        }
      }
    }
  });

  // =====================================
  // 4. CURRENT YEAR
  // =====================================

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // =====================================
  // 5. CLOSE MOBILE MENU ON RESIZE
  // =====================================

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100 && menuBtn && navLinks) {
      navLinks.classList.remove("show");

      menuBtn.setAttribute("aria-expanded", "false");

      menuBtn.textContent = "☰";
    }
  });
});
