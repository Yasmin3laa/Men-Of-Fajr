document.addEventListener("DOMContentLoaded", () => {
  // ================= ELEMENTS =================

  const storiesContainer = document.getElementById("stories-container");
  const showFormButton = document.getElementById("show-story-form");
  const storyForm = document.getElementById("story-form");

  const nameInput = document.getElementById("story-name");
  const titleInput = document.getElementById("story-title");
  const contentInput = document.getElementById("story-content");

  const message = document.getElementById("story-message");

  // Check HTML elements
  if (
    !storiesContainer ||
    !showFormButton ||
    !storyForm ||
    !nameInput ||
    !titleInput ||
    !contentInput
  ) {
    console.error("Stories page elements are missing. Check HTML IDs.");
    return;
  }

  // ================= DEFAULT STORIES =================

  const defaultStories = [
    {
      name: "أحمد",
      title: "بداية جديدة مع صلاة الفجر",
      content:
        "كنت أجد صعوبة في الاستيقاظ مبكرًا، لكن بدأت أنظم وقت نومي وأستعين بالمنبه. مع الوقت أصبحت صلاة الفجر جزءًا مهمًا من يومي.",
    },
    {
      name: "محمد",
      title: "التشجيع يصنع الفرق",
      content:
        "اتفقنا أنا وأصدقائي أن نشجع بعضنا على الاستيقاظ لصلاة الفجر. وجود أشخاص يشاركونك نفس الهدف يجعل الرحلة أسهل.",
    },
    {
      name: "عمر",
      title: "خطوة صغيرة كل يوم",
      content:
        "تعلمت أن الاستمرار يحتاج إلى صبر وتنظيم. بدأت بخطوات بسيطة، وأصبحت أكثر حرصًا على الاستعداد للنوم مبكرًا.",
    },
  ];

  // ================= LOAD STORIES =================

  let savedStories = [];

  try {
    const storedStories = JSON.parse(
      localStorage.getItem("menOfFajrStories") || "[]",
    );

    if (Array.isArray(storedStories)) {
      savedStories = storedStories;
    }
  } catch (error) {
    console.error("Could not load saved stories:", error);
  }

  // ================= DISPLAY STORIES =================

  function displayStories() {
    storiesContainer.innerHTML = "";

    const allStories = [...savedStories, ...defaultStories];

    if (allStories.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "empty-stories";
      emptyMessage.textContent =
        "لا توجد قصص حتى الآن. كن أول من يشارك تجربته!";
      storiesContainer.appendChild(emptyMessage);
      return;
    }

    allStories.forEach((story) => {
      const card = document.createElement("article");
      card.className = "story-card";

      const title = document.createElement("h3");
      title.textContent = story.title;

      const content = document.createElement("p");
      content.textContent = story.content;

      const author = document.createElement("div");
      author.className = "story-author";

      const authorIcon = document.createElement("span");
      authorIcon.className = "story-author-icon";
      authorIcon.textContent = "☾";

      const authorName = document.createElement("span");
      authorName.textContent = story.name || "شاب من رجال الفجر";

      author.appendChild(authorIcon);
      author.appendChild(authorName);

      card.appendChild(title);
      card.appendChild(content);
      card.appendChild(author);

      storiesContainer.appendChild(card);
    });
  }

  // ================= SHOW / HIDE FORM =================

  showFormButton.addEventListener("click", () => {
    const isHidden = storyForm.hidden;

    storyForm.hidden = !isHidden;

    showFormButton.setAttribute("aria-expanded", String(isHidden));

    showFormButton.innerHTML = isHidden
      ? "إخفاء النموذج <span>−</span>"
      : "شارك قصتك الآن <span>＋</span>";

    if (isHidden) {
      storyForm.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      nameInput.focus();
    }
  });

  // ================= SAVE STORY =================

  storyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!name || !title || !content) {
      message.textContent = "من فضلك املأ جميع البيانات.";
      return;
    }

    const newStory = {
      name: name,
      title: title,
      content: content,
    };

    savedStories.unshift(newStory);

    try {
      localStorage.setItem("menOfFajrStories", JSON.stringify(savedStories));

      displayStories();

      storyForm.reset();
      storyForm.hidden = true;

      showFormButton.setAttribute("aria-expanded", "false");
      showFormButton.innerHTML = "شارك قصتك الآن <span>＋</span>";

      message.textContent = "تم نشر قصتك بنجاح، شكرًا لمشاركتك!";

      storiesContainer.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } catch (error) {
      savedStories.shift();

      console.error("Could not save story:", error);

      message.textContent =
        "تعذر حفظ القصة. تأكد من مساحة التخزين وحاول مرة أخرى.";
    }
  });

  // ================= INITIALIZE =================

  displayStories();

  // Update footer year
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
