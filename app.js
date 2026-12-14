"use strict";

const translations = {
  en: {
    title: "Azimly | Goals and habit tracking",
    description: "Track your daily habits, keep your streak going and reach your goals. Download Azimly for iPhone or try the interactive web demo.",
    today: "Today", streakCount: "12 days", summit: "Today’s summit", taskScore: "3/4 goals complete", pct: "75%",
    habitHeading: "My habits", journey: "Journey", stats: "Stats", settings: "Settings",
    day0: "Mon", day1: "Tue", day2: "Wed", day3: "Thu", day4: "Fri", day5: "Sat", day6: "Sun",
    waterName: "Drink water", waterAmt: "8 / 8 glasses", readingName: "Read", readingAmt: "20 / 20 pages",
    walkingName: "Walk", walkingAmt: "8,000 / 8,000 steps", trainingName: "Exercise", trainingAmt: "15 / 30 min",
    androidTry: "Try the web demo", androidStatus: "The Google Play link is awaiting verification.",
    skip: "Skip to content",
    nav: "Main navigation",
    lang: "Language selection",
    navFeatures: "Features",
    navScreens: "Screens",
    navDownload: "Download Free",
    pickerSubtitle: "Choose the store for your phone.",
    pickerApple: "Download free for iPhone",
    pickerPlay: "Search for Azimly on Android",
    navFaq: "FAQ",
    heroLabel: "Goals and habit tracking",
    heroLine1: "This time,",
    heroLine2: "you stick with it.",
    heroBody: "Exercise, read, drink water or wake up earlier. Whatever habit you want to build, Azimly is with you every day. Download for free and choose your first goal.",
    appStoreDownload: "Download on the App Store",
    stores: "App stores",
    qrLabel: "Open the download page on your phone",
    qrText: "Scan to download",
    heroScreenAlt: "Illustrative Azimly screen with three out of four daily goals complete.",
    problemTitle: "Joined the gym in January and forgot about it by February?",
    problemBody: "Today you walked for 10 minutes. Tomorrow, another 10. Azimly adds up those small steps and shows your streak and weekly progress.",
    featuresLabel: "Features",
    featuresTitle: "Every step brings you closer to the summit.",
    featureStreakTitle: "Streak tracking",
    featureStreak: "See how many days you have kept going. Each day you complete adds to your streak.",
    featureGoalsTitle: "Measurable goals",
    featureGoals: "Read 10 pages, solve 50 questions or work out. Choose the target and the days you want to do it.",
    featureChartsTitle: "Progress charts",
    featureCharts: "Compare your progress by week and month. See the pages you have read, questions you have solved and more.",
    featureSavingsTitle: "Savings and debt tracking",
    featureSavings: "Log cash or gold savings and see how much you have left on a debt repayment goal.",
    featureDayTitle: "Smart reminders",
    featureDay: "Azimly schedules reminders on your device based on when you usually log your habits.",
    featureLanguageTitle: "Turkish interface",
    featureLanguage: "Manage habits and savings goals in the app’s Turkish interface.",
    howLabel: "How it works",
    howTitle: "Get started in three steps.",
    step1Title: "Download",
    step1: "Download Azimly for free on your iPhone.",
    step2Title: "Choose a habit",
    step2: "Decide what to aim for and which days to do it.",
    step3Title: "Log it each day",
    step3: "Mark what you complete and follow your streak and progress.",
    screensLabel: "App screens",
    screensTitle: "Take a closer look at Azimly.",
    gallery: "Azimly app screenshots",
    galleryPrev: "Previous",
    galleryNext: "Next",
    screenToday: "Check off daily goals.",
    screenTodayAlt: "Today screen",
    screenJourney: "Climb one step at a time.",
    screenJourneyAlt: "Journey screen",
    screenStreak: "See your streak on a calendar.",
    screenStreakAlt: "Streak and progress charts",
    screenSavings: "Track savings and expenses.",
    screenSavingsAlt: "Savings and financial goals",
    screenStats: "Plan your day and reach the summit.",
    screenStatsAlt: "Today and Journey screens",
    demoLabel: "Interactive demo",
    demoTitle: "Try a goal now.",
    demoBody: "Choose a habit, set a target and add some sample progress.",
    chooseHabit: "Choose a habit",
    walk: "Walking",
    read: "Reading",
    save: "Saving",
    setGoal: "Target amount",
    applyGoal: "Save target",
    presets: "Sample targets",
    localNote: "Your demo data is saved in this browser.",
    yourProgress: "Your progress",
    progress: "Goal progress",
    undo: "Undo last entry",
    quizTitle: "Which habit fits you?",
    quickQuiz: "Quick quiz",
    close: "Close",
    question1: "What do you need more of in your day?",
    motion: "Time away from the desk to move",
    focus: "A quiet moment away from screens",
    fund: "Money set aside for a dream",
    question2: "How would you like to start?",
    easy: "Something that fits even a busy day",
    medium: "A little challenge",
    hard: "A bigger first step",
    recommended: "Your suggested starting goal",
    applyTemplate: "Try this goal in the demo",
    again: "Start over",
    reviewsTitle: "User reviews",
    press: "Press kit",
    pressCopy: "Azimly helps people track daily habits, streaks and savings goals. Each completed habit represents one step up a mountain.",
    pressFiles: "App icon, five store images and a short introduction in English and Turkish.",
    zip: "Download press kit (ZIP)",
    faqTitle: "Frequently asked questions",
    faq1: "Is the app free? What does Premium include?",
    faq1Answer: "You can download Azimly for free. Its features unlock with monthly Premium or a lifetime purchase. The monthly plan starts with a 7-day trial and becomes a paid subscription unless canceled.",
    faq2: "How is my data handled?",
    faq2Answer: "The app stores your habit and goal records on your device. You can manage technical crash reports in Settings. See the privacy policy for details on your rights. This web demo’s data stays in your browser.",
    faq3: "Can I use it without internet access?",
    faq3Answer: "Habit records are stored on your device. Live gold and exchange rates and store transactions use an internet connection.",
    faq4: "Will my progress carry over to a new phone?",
    faq4Answer: "Your records are stored on your device. Before changing phones, export an .azimly backup from Settings and save it somewhere you can access.",
    faq5: "How many habits can I add?",
    faq5Answer: "Try three habits independently in the web demo. Contact support for the current limit in the app.",
    faq6: "Where can I download the Android version?",
    faq6Answer: "The Google Play link will be added to the store section once it has been verified.",
    privacyLink: "Privacy policy",
    privacyFooter: "Privacy and KVKK",
    termsLink: "Terms of use",
    contactLink: "Contact",
    footerNav: "Footer navigation",
    downloadLabel: "Download Azimly",
    downloadTitle: "Start today.",
    downloadBody: "A year from now, you’ll be glad you did.",
    mobileSub: "Goals and habit tracking",
    mobileDownload: "Free download",
    mobileAndroid: "Try the demo",
    backTop: "Back to top"
  }
};

const textNodes = [...document.querySelectorAll("[data-t], [data-aria], [data-title], [data-alt]")];
translations.tr = {
  title: document.title,
  description: document.querySelector('[name="description"]').content
};

for (const node of textNodes) {
  if (node.dataset.t) translations.tr[node.dataset.t] = node.textContent;
  if (node.dataset.aria) translations.tr[node.dataset.aria] = node.getAttribute("aria-label");
  if (node.dataset.title) translations.tr[node.dataset.title] = node.title;
  if (node.dataset.alt) translations.tr[node.dataset.alt] = node.alt;
}

const demoCopy = {
  tr: {
    units: { walk: ["adım", "adım"], read: ["sayfa", "sayfa"], save: ["₺", "₺"] },
    remaining: amount => amount + " kaldı",
    add: amount => amount + " ekle",
    complete: "Hedef tamamlandı",
    ongoing: "Devam ediyor",
    addProgress: "İlerleme ekle",
    invalid: "1 ile 100.000 arasında bir tam sayı gir.",
    saved: "Hedef kaydedildi."
  },
  en: {
    units: { walk: ["step", "steps"], read: ["page", "pages"], save: ["₺", "₺"] },
    remaining: amount => amount + " remaining",
    add: amount => "Add " + amount,
    complete: "Goal complete",
    ongoing: "In progress",
    addProgress: "Add progress",
    invalid: "Enter a whole number between 1 and 100,000.",
    saved: "Target saved."
  }
};

const habits = {
  walk: { target: 8000, increment: 1000, presets: [5000, 8000, 10000] },
  read: { target: 20, increment: 5, presets: [10, 20, 30] },
  save: { target: 1000, increment: 100, presets: [500, 1000, 2500] }
};
const maxTarget = 100000;
const storageKey = "azimly-demo-v1";
const elements = {
  form: document.querySelector("#goal-form"),
  goal: document.querySelector("#goal"),
  unit: document.querySelector("#goal-unit"),
  error: document.querySelector("#goal-error"),
  presets: document.querySelector("#presets"),
  title: document.querySelector("#result-title"),
  status: document.querySelector("#result-status"),
  ring: document.querySelector("#progress-ring"),
  percent: document.querySelector("#result-percent"),
  value: document.querySelector("#result-value"),
  remaining: document.querySelector("#result-remaining"),
  add: document.querySelector("#add-progress"),
  addLabel: document.querySelector("#add-label"),
  undo: document.querySelector("#undo-progress"),
  announcement: document.querySelector("#announcement")
};
const habitInputs = [...document.querySelectorAll("[name=habit]")];
const languageButtons = [...document.querySelectorAll("[data-lang]")];

function validAmount(value) {
  return Number.isInteger(value) && value >= 1 && value <= maxTarget;
}

function loadState() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    saved = null;
  }

  const entries = {};
  for (const [name, config] of Object.entries(habits)) {
    const entry = saved?.entries?.[name];
    const validHistory = Array.isArray(entry?.history)
      && entry.history.length <= maxTarget
      && entry.history.every(value => Number.isInteger(value) && value > 0 && value <= config.increment)
      && entry.history.reduce((total, value) => total + value, 0) <= maxTarget;
    entries[name] = {
      target: validAmount(entry?.target) ? entry.target : config.target,
      history: validHistory ? entry.history : []
    };
  }

  return {
    lang: saved?.lang === "en" ? "en" : "tr",
    habit: Object.hasOwn(habits, saved?.habit) ? saved.habit : "walk",
    entries
  };
}

const state = loadState();

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The current demo remains usable when browser storage is disabled.
  }
}

function format(value, style = "decimal") {
  return new Intl.NumberFormat(state.lang === "tr" ? "tr-TR" : "en-US", { style }).format(value);
}

function unitFor(amount) {
  return demoCopy[state.lang].units[state.habit][amount === 1 ? 0 : 1];
}

function amountText(amount) {
  return format(amount) + " " + unitFor(amount);
}

function clearError() {
  elements.error.hidden = true;
  elements.goal.removeAttribute("aria-invalid");
}

function showError() {
  elements.error.textContent = demoCopy[state.lang].invalid;
  elements.error.hidden = false;
  elements.goal.setAttribute("aria-invalid", "true");
}

function renderProgress() {
  const entry = state.entries[state.habit];
  const progress = entry.history.reduce((total, amount) => total + amount, 0);
  const remaining = Math.max(0, entry.target - progress);
  const achieved = remaining === 0;
  const percent = achieved ? 100 : Math.floor(progress / entry.target * 100);
  const increment = Math.min(habits[state.habit].increment, remaining);
  const copy = demoCopy[state.lang];

  elements.title.textContent = translations[state.lang][state.habit];
  elements.status.textContent = achieved ? copy.complete : copy.ongoing;
  elements.status.classList.toggle("complete", achieved);
  elements.ring.style.setProperty("--fill", percent + "%");
  elements.ring.setAttribute("aria-valuenow", String(percent));
  elements.percent.textContent = format(percent / 100, "percent");
  elements.value.textContent = format(progress) + " / " + amountText(entry.target);
  elements.remaining.textContent = achieved ? "" : copy.remaining(amountText(remaining));
  elements.remaining.hidden = achieved;
  elements.addLabel.textContent = achieved ? copy.addProgress : copy.add(amountText(increment));
  elements.add.disabled = achieved;
  elements.undo.disabled = entry.history.length === 0;
  return { increment, achieved };
}

function updatePresetSelection() {
  for (const button of elements.presets.children) {
    button.setAttribute("aria-pressed", String(Number(button.dataset.amount) === state.entries[state.habit].target));
  }
}

function renderOptions() {
  elements.unit.textContent = unitFor(2);
  elements.presets.replaceChildren();
  for (const preset of habits[state.habit].presets) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.amount = String(preset);
    button.textContent = amountText(preset);
    elements.presets.append(button);
  }
  updatePresetSelection();
}

function setTarget(target) {
  state.entries[state.habit].target = target;
  elements.goal.value = target;
  clearError();
  updatePresetSelection();
  renderProgress();
  persist();
  elements.announcement.textContent = demoCopy[state.lang].saved + " " + elements.value.textContent;
}

// Cycle the seven original cards. One card waits just off the left edge for reverse swipes.
const reviewSlider = (() => {
  const viewport = document.querySelector(".review-viewport");
  const track = document.querySelector("#review-track");
  const dots = document.querySelector(".review-dots");
  const prev = document.querySelector("#review-prev");
  const next = document.querySelector("#review-next");
  const play = document.querySelector("#review-play");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const delay = 5000;
  let index = 0, step = 0, visible = 0, timer, motion, drag;
  let inView = false, hover = false, paused = reduced.matches;
  let lang = "tr";
  const labels = {
    tr: ["Önceki yorum", "Sonraki yorum", "Otomatik geçişi duraklat", "Otomatik geçişi başlat"],
    en: ["Previous review", "Next review", "Pause autoplay", "Start autoplay"]
  };

  function schedule() {
    clearTimeout(timer);
    if (!inView || paused || hover || drag || document.hidden || track.childElementCount <= visible) return;
    timer = setTimeout(() => move(1), delay);
  }

  function updateControls() {
    const names = labels[lang];
    [prev, next, play].forEach((button, i) => {
      const label = names[i === 2 && paused ? 3 : i];
      button.setAttribute("aria-label", label);
      button.title = label;
    });
    play.querySelector("path").setAttribute("d", paused ? "M8 5l10 7-10 7Z" : "M9 6v12m6-12v12");
  }

  const translate = x => "translateX(" + x + "px)";
  function move(direction, offset = 0) {
    const count = track.childElementCount;
    if (!count || !step) return;
    motion?.cancel();
    index = (index + direction + count) % count;
    const canSlide = count > visible;
    const origin = canSlide ? -step : 0;
    Array.from(track.children).forEach((card, i) => {
      const position = (i - index + count) % count;
      const order = canSlide && position === count - 1 ? -1 : position;
      card.style.order = order;
      card.setAttribute("aria-hidden", String(order < 0 || order >= visible));
      dots.children[i].classList.toggle("current", i === index);
    });
    track.style.transform = translate(origin);
    if (canSlide && !reduced.matches && (direction || offset)) {
      motion = track.animate([
        { transform: translate(origin + direction * step + offset) },
        { transform: translate(origin) }
      ], { duration: 460, easing: "cubic-bezier(.22,.72,.25,1)" });
    }
    schedule();
  }

  function measure() {
    if (!track.firstElementChild) return;
    const gap = parseFloat(getComputedStyle(track).columnGap);
    step = track.firstElementChild.getBoundingClientRect().width + gap;
    visible = Math.round((viewport.clientWidth + gap) / step);
    viewport.nextElementSibling.hidden = track.childElementCount <= visible;
    drag = null;
    move(0);
  }

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  play.addEventListener("click", () => {
    paused = !paused;
    updateControls();
    schedule();
  });
  viewport.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  });
  viewport.addEventListener("pointerenter", event => {
    hover = event.pointerType === "mouse";
    schedule();
  });
  viewport.addEventListener("pointerleave", () => { hover = false; schedule(); });
  viewport.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || track.childElementCount <= visible) return;
    motion?.cancel();
    drag = { id: event.pointerId, start: event.clientX, dx: 0 };
    viewport.setPointerCapture(event.pointerId);
    schedule();
  });
  viewport.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    drag.dx = Math.max(-step, Math.min(step, event.clientX - drag.start));
    track.style.transform = translate(-step + drag.dx);
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    const dx = drag.dx;
    drag = null;
    const advance = event.type === "pointerup" && Math.abs(dx) > Math.min(45, step * .15);
    move(advance ? -Math.sign(dx) : 0, dx);
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    viewport.addEventListener(type, release);
  }
  let wheelEnd = 0;
  viewport.addEventListener("wheel", event => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || event.ctrlKey) return;
    event.preventDefault();
    if (event.timeStamp > wheelEnd) move(Math.sign(event.deltaX));
    wheelEnd = event.timeStamp + 180;
  }, { passive: false });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    updateControls();
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  new ResizeObserver(measure).observe(viewport);
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .35;
    schedule();
  }, { threshold: .35 }).observe(viewport);
  return {
    refresh(language) {
      lang = language;
      dots.replaceChildren(...Array.from(track.children, () => document.createElement("span")));
      updateControls();
      measure();
    }
  };
})();

function renderReviews(lang) {
  const template = document.querySelector("#review-template");
  const cards = azimlyReviews.map(review => {
    const card = template.content.cloneNode(true);
    const rating = card.querySelector(".review-rating");
    rating.firstElementChild.textContent = "★".repeat(review.rating);
    rating.lastElementChild.textContent = "★".repeat(5 - review.rating);
    rating.setAttribute("aria-label", lang === "tr"
      ? "5 üzerinden " + review.rating + " yıldız"
      : review.rating + " out of 5 stars");
    card.querySelector("blockquote").textContent = "“" + review[lang] + "”";
    card.querySelector(".review-avatar").textContent = review.name.trim()
      .split(/\s+/).slice(0, 2).map(word => word[0]).join("");
    card.querySelector("strong").textContent = review.name;
    const source = card.querySelector("small");
    if (review.source?.trim()) source.textContent = review.source.trim();
    else source.remove();
    return card;
  });
  document.querySelector(".review-grid").replaceChildren(...cards);
  reviewSlider.refresh(lang);
}

function setLanguage() {
  const copy = translations[state.lang];
  document.documentElement.lang = state.lang;
  document.title = copy.title;
  document.querySelector('[name="description"]').content = copy.description;
  for (const node of textNodes) {
    if (node.dataset.t) node.textContent = copy[node.dataset.t];
    if (node.dataset.aria) node.setAttribute("aria-label", copy[node.dataset.aria]);
    if (node.dataset.title) node.title = copy[node.dataset.title];
    if (node.dataset.alt) node.alt = copy[node.dataset.alt];
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
  }
  for (const badge of document.querySelectorAll("img[data-tr][data-en]")) {
    if (badge.getAttribute("src") !== badge.dataset[state.lang]) badge.src = badge.dataset[state.lang];
  }
  renderReviews(state.lang);
  for (const link of document.querySelectorAll("a[data-legal]")) {
    link.hash = state.lang === "en" ? "en" : "";
  }
  if (!elements.error.hidden) showError();
  renderOptions();
  renderProgress();
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    elements.announcement.textContent = "";
    setLanguage();
    persist();
  });
}

for (const input of habitInputs) {
  input.checked = input.value === state.habit;
  input.addEventListener("change", () => {
    state.habit = input.value;
    elements.goal.value = state.entries[state.habit].target;
    clearError();
    renderOptions();
    renderProgress();
    persist();
  });
}

elements.form.addEventListener("submit", event => {
  event.preventDefault();
  const value = elements.goal.valueAsNumber;
  if (!validAmount(value) || !/^\d+$/.test(elements.goal.value)) {
    showError();
    elements.goal.focus();
    return;
  }
  setTarget(value);
});
elements.goal.addEventListener("input", clearError);
elements.presets.addEventListener("click", event => {
  const preset = event.target.closest("button[data-amount]");
  if (preset) setTarget(Number(preset.dataset.amount));
});

elements.add.addEventListener("click", () => {
  const { increment } = renderProgress();
  if (increment === 0) return;
  state.entries[state.habit].history.push(increment);
  const result = renderProgress();
  persist();
  elements.announcement.textContent = elements.value.textContent + ". " + elements.status.textContent + ".";
  if (result.achieved) elements.undo.focus();
});

elements.undo.addEventListener("click", () => {
  state.entries[state.habit].history.pop();
  renderProgress();
  persist();
  elements.announcement.textContent = elements.value.textContent;
  if (elements.undo.disabled) elements.add.focus();
});

elements.goal.value = state.entries[state.habit].target;
setLanguage();

const screenTrack = document.querySelector("#screen-track");
const galleryButtons = [...document.querySelectorAll("[data-slide]")];

function updateGalleryControls() {
  const availableScroll = screenTrack.scrollWidth - screenTrack.clientWidth;
  galleryButtons[0].disabled = screenTrack.scrollLeft <= 2;
  galleryButtons[1].disabled = screenTrack.scrollLeft >= availableScroll - 2;
}

for (const button of galleryButtons) {
  button.addEventListener("click", () => {
    const [first, second] = screenTrack.children;
    const distance = second.offsetLeft - first.offsetLeft;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    screenTrack.scrollBy({ left: distance * Number(button.dataset.slide), behavior });
  });
}
screenTrack.addEventListener("scroll", updateGalleryControls, { passive: true });
new ResizeObserver(updateGalleryControls).observe(screenTrack);
updateGalleryControls();

const quiz = document.querySelector("#quiz");
const restart = document.querySelector("#restart-quiz");
let recommendation;

function showStep(id) {
  for (const step of quiz.querySelectorAll(".quiz-step")) step.hidden = step.id !== id;
  restart.hidden = id === "interests";
  quiz.querySelector(".quiz-step:not([hidden]) button").focus();
}

document.querySelector("#start-quiz").addEventListener("click", () => {
  quiz.showModal();
  showStep("interests");
});
restart.addEventListener("click", () => showStep("interests"));
for (const choice of quiz.querySelectorAll("[data-choice]")) {
  choice.addEventListener("click", () => {
    recommendation = { habit: choice.dataset.choice };
    showStep("capacity");
  });
}
for (const option of quiz.querySelectorAll("[data-size]")) {
  option.addEventListener("click", () => {
    const habit = recommendation.habit;
    const target = habits[habit].presets[option.dataset.size];
    recommendation.target = target;
    const unit = demoCopy[state.lang].units[habit][1];
    document.querySelector("#recommendation").textContent =
      translations[state.lang][habit] + " · " + format(target) + " " + unit;
    showStep("suggestion");
  });
}
document.querySelector("#apply-recommendation").addEventListener("click", () => {
  quiz.close();
  const input = habitInputs.find(item => item.value === recommendation.habit);
  input.click();
  setTarget(recommendation.target);
  elements.goal.focus({ preventScroll: true });
  document.querySelector("#demo-panel").scrollIntoView({ block: "start" });
});

const storePicker = document.querySelector("#store-picker");
document.querySelector(".nav-download").addEventListener("click", () => storePicker.showModal());
storePicker.addEventListener("click", event => {
  if (event.target !== storePicker) return;
  const bounds = storePicker.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) storePicker.close();
});

document.querySelector("#open-press").addEventListener("click", () => {
  document.querySelector("#press").showModal();
});
