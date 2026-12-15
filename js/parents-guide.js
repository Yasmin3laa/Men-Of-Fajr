document.addEventListener("DOMContentLoaded", () => {
  // ================= FAQ QUESTIONS =================

  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.closest(".faq-item");
      const answer = faqItem?.querySelector(".faq-answer");
      const icon = question.querySelector("span");

      if (!faqItem || !answer) return;

      // Close other questions
      document.querySelectorAll(".faq-item").forEach((item) => {
        if (item !== faqItem) {
          item.classList.remove("active");

          const otherIcon = item.querySelector(".faq-question span");
          if (otherIcon) otherIcon.textContent = "+";
        }
      });

      // Toggle current question
      faqItem.classList.toggle("active");

      if (icon) {
        icon.textContent = faqItem.classList.contains("active") ? "x" : "+";
      }
    });
  });

  // ================= ASK QUESTIONS =================

  const questionForm = document.getElementById("question-form");
  const nameInput = document.getElementById("parent-name");
  const questionInput = document.getElementById("parent-question");
  const questionsContainer = document.getElementById("questions-container");

  // Check that HTML elements exist
  if (!questionForm || !nameInput || !questionInput || !questionsContainer) {
    console.error("Question form elements are missing. Check the HTML IDs.");
    return;
  }

  // Load saved questions safely
  let savedQuestions = [];

  try {
    savedQuestions = JSON.parse(
      localStorage.getItem("parentQuestions") || "[]",
    );

    if (!Array.isArray(savedQuestions)) {
      savedQuestions = [];
    }
  } catch (error) {
    console.error("Error loading saved questions:", error);
    savedQuestions = [];
  }

  // Save questions
  function saveQuestions() {
    localStorage.setItem("parentQuestions", JSON.stringify(savedQuestions));
  }

  // Display questions
  function displayQuestions() {
    questionsContainer.innerHTML = "";

    if (savedQuestions.length === 0) {
      questionsContainer.innerHTML =
        '<p class="empty-questions">لا توجد أسئلة حتى الآن. كن أول من يشارك سؤاله!</p>';
      return;
    }

    savedQuestions.forEach((item) => {
      const card = document.createElement("div");
      card.className = "question-card";

      const name = document.createElement("h4");
      name.textContent = item.name || "ولي أمر";

      const question = document.createElement("p");
      question.textContent = item.question;

      card.appendChild(name);
      card.appendChild(question);

      questionsContainer.appendChild(card);
    });
  }

  // Add new question
  questionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const question = questionInput.value.trim();

    if (!question) {
      alert("من فضلك اكتب سؤالك.");
      questionInput.focus();
      return;
    }

    const newQuestion = {
      name: name || "ولي أمر",
      question: question,
    };

    savedQuestions.push(newQuestion);

    try {
      saveQuestions();
      displayQuestions();
      questionForm.reset();

      alert("تم إرسال سؤالك بنجاح!");
    } catch (error) {
      console.error("Error saving question:", error);
      alert("حدثت مشكلة أثناء حفظ السؤال. حاولي مرة أخرى.");
    }
  });

  // Initial display
  displayQuestions();
});
