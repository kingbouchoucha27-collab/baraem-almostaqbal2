
const languages = {
  ar: {
    welcome: "مرحباً يا بطل!",
    subtitle: "هيا نكتشف أشياء جديدة اليوم",
    description: "اختر نشاطك المفضل وابدأ التعلّم بطريقة ممتعة.",
    learning: "ماذا سنتعلّم؟",
    letters: "الحروف",
    numbers: "الأرقام",
    animals: "الحيوانات",
    quiz: "اختبر نفسك",
    lettersTitle: "الحروف العربية",
    numbersTitle: "الأرقام",
    animalsTitle: "عالم الحيوانات",
    instruction: "اضغط على البطاقة لتسمع الكلمة.",
    activity: "نشاط اليوم",
    footer: "صُمّم بحب لأطفالنا ❤️",
    correct: "رائع! إجابة صحيحة 🎉",
    wrong: "حاول مرة أخرى في السؤال القادم 💪",
    result: "أحسنت! نتيجتك",
    again: "العب مرة أخرى",
    questions: [
      ["ما الحرف الذي تبدأ به كلمة أسد؟", ["أ","ب","ت","ج"], "أ"],
      ["كم عدد أصابع اليد الواحدة؟", ["٣","٤","٥","٦"], "٥"],
      ["أيّ حيوان يقول مواء؟", ["كلب 🐶","قطة 🐱","أسد 🦁","فيل 🐘"], "قطة 🐱"],
      ["ما الرقم الذي يأتي بعد ٢؟", ["١","٣","٥","٧"], "٣"]
    ]
  },
  fr: {
    welcome: "Bonjour champion !",
    subtitle: "Découvrons de nouvelles choses !",
    description: "Choisis ton activité préférée et apprends en t'amusant.",
    learning: "Qu'allons-nous apprendre ?",
    letters: "Lettres",
    numbers: "Nombres",
    animals: "Animaux",
    quiz: "Petit quiz",
    lettersTitle: "Lettres arabes",
    numbersTitle: "Les nombres",
    animalsTitle: "Le monde des animaux",
    instruction: "Appuie sur une carte pour écouter le mot.",
    activity: "Activité du jour",
    footer: "Créé avec amour pour les enfants ❤️",
    correct: "Bravo ! Bonne réponse 🎉",
    wrong: "Essaie encore à la prochaine question 💪",
    result: "Bravo ! Ton score :",
    again: "Rejouer",
    questions: [
      ["Quelle lettre commence le mot الأسد ?", ["أ","ب","ت","ج"], "أ"],
      ["Combien de doigts sur une main ?", ["٣","٤","٥","٦"], "٥"],
      ["Quel animal miaule ?", ["Chien 🐶","Chat 🐱","Lion 🦁","Éléphant 🐘"], "Chat 🐱"],
      ["Quel nombre vient après ٢ ?", ["١","٣","٥","٧"], "٣"]
    ]
  },
  en: {
    welcome: "Hello, little champion!",
    subtitle: "Let's discover new things today!",
    description: "Choose your favorite activity and have fun learning.",
    learning: "What will we learn?",
    letters: "Letters",
    numbers: "Numbers",
    animals: "Animals",
    quiz: "Take a quiz",
    lettersTitle: "Arabic Letters",
    numbersTitle: "Numbers",
    animalsTitle: "Animal World",
    instruction: "Tap a card to hear the word.",
    activity: "Today's Activity",
    footer: "Made with love for children ❤️",
    correct: "Great! Correct answer 🎉",
    wrong: "Try again on the next question 💪",
    result: "Well done! Your score:",
    again: "Play again",
    questions: [
      ["Which letter starts the Arabic word for lion?", ["أ","ب","ت","ج"], "أ"],
      ["How many fingers are on one hand?", ["٣","٤","٥","٦"], "٥"],
      ["Which animal says meow?", ["Dog 🐶","Cat 🐱","Lion 🦁","Elephant 🐘"], "Cat 🐱"],
      ["Which number comes after ٢?", ["١","٣","٥","٧"], "٣"]
    ]
  }
};

const words = {
  ar: {
    letters: [["أ","أسد 🦁"],["ب","بطة 🦆"],["ت","تفاحة 🍎"],["ث","ثعلب 🦊"],["ج","جمل 🐪"],["ح","حصان 🐴"],["خ","خروف 🐑"],["د","دب 🐻"],["ر","رمان 🍎"],["ز","زرافة 🦒"],["س","سمكة 🐟"],["ش","شمس ☀️"]],
    numbers: [["١","واحد"],["٢","اثنان"],["٣","ثلاثة"],["٤","أربعة"],["٥","خمسة"],["٦","ستة"],["٧","سبعة"],["٨","ثمانية"],["٩","تسعة"],["١٠","عشرة"]],
    animals: [["🐱","قطة"],["🐶","كلب"],["🦁","أسد"],["🐘","فيل"],["🐰","أرنب"],["🐵","قرد"],["🦒","زرافة"],["🐼","باندا"]]
  },
  fr: {
    letters: [["أ","Lion 🦁"],["ب","Canard 🦆"],["ت","Pomme 🍎"],["ث","Renard 🦊"],["ج","Chameau 🐪"],["ح","Cheval 🐴"],["خ","Mouton 🐑"],["د","Ours 🐻"],["ر","Grenade 🍎"],["ز","Girafe 🦒"],["س","Poisson 🐟"],["ش","Soleil ☀️"]],
    numbers: [["١","Un"],["٢","Deux"],["٣","Trois"],["٤","Quatre"],["٥","Cinq"],["٦","Six"],["٧","Sept"],["٨","Huit"],["٩","Neuf"],["١٠","Dix"]],
    animals: [["🐱","Chat"],["🐶","Chien"],["🦁","Lion"],["🐘","Éléphant"],["🐰","Lapin"],["🐵","Singe"],["🦒","Girafe"],["🐼","Panda"]]
  },
  en: {
    letters: [["أ","Lion 🦁"],["ب","Duck 🦆"],["ت","Apple 🍎"],["ث","Fox 🦊"],["ج","Camel 🐪"],["ح","Horse 🐴"],["خ","Sheep 🐑"],["د","Bear 🐻"],["ر","Pomegranate 🍎"],["ز","Giraffe 🦒"],["س","Fish 🐟"],["ش","Sun ☀️"]],
    numbers: [["١","One"],["٢","Two"],["٣","Three"],["٤","Four"],["٥","Five"],["٦","Six"],["٧","Seven"],["٨","Eight"],["٩","Nine"],["١٠","Ten"]],
    animals: [["🐱","Cat"],["🐶","Dog"],["🦁","Lion"],["🐘","Elephant"],["🐰","Rabbit"],["🐵","Monkey"],["🦒","Giraffe"],["🐼","Panda"]]
  }
};

let lang = "ar";
const title = document.getElementById("activity-title");
const content = document.getElementById("activity-content");

function speak(value) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(value);
  u.lang = lang === "ar" ? "ar-SA" : lang === "fr" ? "fr-FR" : "en-US";
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

function addLanguageButtons() {
  const header = document.querySelector(".top");
  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:12px";
  [["ar","العربية"],["fr","Français"],["en","English"]].forEach(([code,label]) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "padding:9px 14px;border:0;border-radius:20px;background:#2463a6;color:white;font-weight:bold";
    b.onclick = () => { lang = code; updatePage(); };
    bar.appendChild(b);
  });
  header.after(bar);
}

function updatePage() {
  const t = languages[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelector(".welcome .eyebrow").textContent = t.welcome;
  document.querySelector(".welcome h2").textContent = t.subtitle;
  document.querySelector(".welcome p").textContent = t.description;
  document.querySelector(".section h2").textContent = t.learning;
  const labels = [t.letters,t.numbers,t.animals,t.quiz];
  document.querySelectorAll("[data-view]").forEach((b,i) => {
    b.querySelector("b").textContent = labels[i];
  });
  document.querySelector("footer p").textContent = t.footer;
  showCards("letters");
}

function showCards(type) {
  const t = languages[lang];
  const data = words[lang][type];
  title.textContent = type === "letters" ? t.lettersTitle :
    type === "numbers" ? t.numbersTitle : t.animalsTitle;
  content.innerHTML = `<p>${t.instruction}</p><div class="items"></div>`;
  const list = content.querySelector(".items");
  data.forEach(([symbol,label]) => {
    const b = document.createElement("button");
    b.className = "item";
    const strong = document.createElement("strong");
    const small = document.createElement("small");
    strong.textContent = symbol;
    small.textContent = label;
    b.append(strong,small);
    b.onclick = () => speak(label);
    list.appendChild(b);
  });
}

function showQuiz() {
  const t = languages[lang];
  title.textContent = t.quiz;
  let index = 0, score = 0;
  function render() {
    if (index >= t.questions.length) {
      content.innerHTML = "";
      const result = document.createElement("div");
      result.className = "quiz-question";
      result.textContent = `${t.result} ${score} / ${t.questions.length} ⭐`;
      const again = document.createElement("button");
      again.className = "answer";
      again.textContent = t.again;
      again.onclick = () => { index = 0; score = 0; render(); };
      content.append(result,again);
      return;
    }
    const q = t.questions[index];
    content.innerHTML = `<div class="quiz-question">${index+1}. ${q[0]}</div><div class="answers"></div><div class="feedback"></div>`;
    const area = content.querySelector(".answers");
    q[1].forEach(answer => {
      const b = document.createElement("button");
      b.className = "answer";
      b.textContent = answer;
      b.onclick = () => {
        if (area.dataset.done) return;
        area.dataset.done = "1";
        const ok = answer === q[2];
        if (ok) { score++; b.classList.add("correct"); }
        else {
          b.classList.add("wrong");
          [...area.children].find(x => x.textContent === q[2])?.classList.add("correct");
        }
        content.querySelector(".feedback").textContent = ok ? t.correct : t.wrong;
        setTimeout(() => { index++; render(); }, 1100);
      };
      area.appendChild(b);
    });
  }
  render();
}

document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    const v = btn.dataset.view;
    if (v === "quiz") showQuiz();
    else if (v === "letters") showCards("letters");
    else if (v === "numbers") showCards("numbers");
    else if (v === "animals") showCards("animals");
    document.getElementById("activity").scrollIntoView({behavior:"smooth",block:"start"});
  });
});

addLanguageButtons();
updatePage();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

      const again = document.createElement("button");
      again.className = "answer";
      again.textContent = t.again;
      again.onclick = () => { index = 0; score = 0; render(); };
      content.append(result,again);
      return;
    }
    const q = t.questions[index];
    content.innerHTML = `<div class="quiz-question">${index+1}. ${q[0]}</div><div class="answers"></div><div class="feedback"></div>`;
    const area = content.querySelector(".answers");
    q[1].forEach(answer => {
      const b = document.createElement("button");
      b.className = "answer";
      b.textContent = answer;
      b.onclick = () => {
        if (area.dataset.done) return;
        area.dataset.done = "1";
        const ok = answer === q[2];
        if (ok) { score++; b.classList.add("correct"); }
        else {
          b.classList.add("wrong");
          [...area.children].find(x => x.textContent === q[2])?.classList.add("correct");
        }
        content.querySelector(".feedback").textContent = ok ? t.correct : t.wrong;
        setTimeout(() => { index++; render(); }, 1100);
      };
      area.appendChild(b);
    });
  }
  render();
}

document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    const v = btn.dataset.view;
    if (v === "quiz") showQuiz();
    else if (v === "letters") showCards("letters");
    else if (v === "numbers") showCards("numbers");
    else if (v === "animals") showCards("animals");
    document.getElementById("activity").scrollIntoView({behavior:"smooth",block:"start"});
  });
});

addLanguageButtons();
updatePage();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
