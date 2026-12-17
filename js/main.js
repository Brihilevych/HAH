// Edit this object to personalize every visible message and image caption.
const birthdayData = {
  name: "Кохана",
  language: "З днем народження",
  intro: "Сьогодні весь світ святкує тебе. А я — найбільше.",
  labels: {
    open: "Відкрити",
    ourStory: "Наша історія",
    storyIntro: "Маленькі миті, з яких складається моє найулюбленіше «ми».",
    gallery: "Наші миті",
    galleryIntro: "Кожне фото — ще одна причина усміхнутися.",
    reasons: "Чому я тебе кохаю",
    reasonsIntro: "Натисни на картку — там маленьке зізнання.",
    revealReason: "Відкрити зізнання",
    finalHeading: "Зі святом, моє сонце!",
    clickMe: "Натисни ❤️",
    musicPlay: "Увімкнути музику ♫",
    musicPause: "Пауза музики ♫",
    musicUnavailable: "Додай файл assets/music.mp3, щоб увімкнути музику.",
    close: "Закрити",
    previous: "Попереднє фото",
    next: "Наступне фото",
    skip: "Перейти до вмісту",
    footer: "Зроблено з любов’ю ✦",
    noScript: "Для цього сайту потрібно увімкнути JavaScript.",
    photoAlt: "Наша пам’ять",
    photoCaption: "Наша мить",
    imageUnavailable: "Не вдалося завантажити це фото."
  },
  memories: [
    { date: "Той особливий день", title: "Знайомство, яке змінило все", text: "Я й досі пам’ятаю, як легко ти змусила мене усміхнутися. Відтоді мої дні стали теплішими.", photo: 1, alt: "Наша перша спільна прогулянка" },
    { date: "Наше маленьке літо", title: "Довгі прогулянки й короткі ночі", text: "Ми загубилися в розмовах, знайшли улюблені місця й зрозуміли: разом добре будь-де.", photo: 2, alt: "Ми разом на літній прогулянці" },
    { date: "Один із найкращих вечорів", title: "Ти, я і зоряне небо", text: "Нічого грандіозного — тільки ми, тихий сміх і відчуття, що саме тут мені й місце.", photo: 3, alt: "Затишний вечір удвох" },
    { date: "Історія триває", title: "Моє улюблене «далі»", text: "Попереду ще стільки спільних пригод. Я хочу проживати кожну з них поруч із тобою.", photo: 4, alt: "Наша улюблена спільна мить" }
  ],
  photos: [
    { photo: 1, caption: "Початок нашої історії", alt: "Тепла мить удвох" },
    { photo: 2, caption: "День, який хочеться повторити", alt: "Спільна прогулянка" },
    { photo: 3, caption: "Трохи магії й багато нас", alt: "Романтичний вечір" },
    { photo: 4, caption: "Моє улюблене місце — поруч", alt: "Закохана пара на природі" },
    { photo: 5, caption: "Щасливі просто так", alt: "Щаслива спільна мить" },
    { photo: 6, caption: "Сміх, який я бережу", alt: "Ми сміємося разом" },
    { photo: 7, caption: "Наш маленький всесвіт", alt: "Затишна мить удвох" },
    { photo: 8, caption: "Ще одне «пам’ятаєш?»", alt: "Спільна пригода" },
    { photo: 9, caption: "Разом — найкраще", alt: "Ми разом у подорожі" },
    { photo: 10, caption: "І це тільки початок", alt: "Щасливі разом" }
  ],
  reasons: [
    "Ти вмієш знаходити світло навіть у звичайному дні.",
    "Твій сміх — мій найулюбленіший звук.",
    "Поруч із тобою я можу бути собою.",
    "Ти робиш будь-яке місце схожим на дім.",
    "Твоє добре серце надихає мене щодня.",
    "З тобою навіть тиша — затишна."
  ],
  finalMessage: "Бажаю тобі стільки радості, скільки тепла ти даруєш усім навколо.\nНехай здійснюється задумане, поруч будуть найдорожчі люди,\nа кожен новий день приносить привід усміхнутися.\n\nДякую, що ти є. Я дуже тебе кохаю.",
  signature: "Завжди твій ❤️"
};

const site = document.querySelector("#site");
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const makeImage = (index, alt, className = "") => {
  const image = el("img", className);
  image.src = `photos/photo${index}.jpg`;
  image.alt = alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    image.alt = `${alt} — ${birthdayData.labels.imageUnavailable}`;
  }, { once: true });
  return image;
};

function createIntro() {
  const section = el("section", "hero");
  section.id = "intro";
  section.setAttribute("aria-labelledby", "hero-title");
  const field = el("div", "heart-field");
  field.setAttribute("aria-hidden", "true");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 16; i += 1) {
      const heart = el("span", "floating-heart", "♥");
      heart.style.left = `${(i * 37 + 8) % 100}%`;
      heart.style.setProperty("--duration", `${8 + (i % 5) * 1.8}s`);
      heart.style.setProperty("--delay", `${-(i % 8) * 1.4}s`);
      heart.style.fontSize = `${12 + (i % 4) * 7}px`;
      field.append(heart);
    }
  }
  const content = el("div", "hero-content");
  content.append(el("p", "hero-ornament", "✦  ♡  ✦"));
  content.append(el("p", "hero-kicker", birthdayData.language));
  const heading = el("h1", "hero-title script");
  heading.id = "hero-title";
  heading.append(document.createTextNode(`${birthdayData.language}, ${birthdayData.name}! `));
  heading.append(el("span", "hero-heart", "♥"));
  content.append(heading);
  content.append(el("p", "hero-subtitle", birthdayData.intro));
  const button = el("a", "button", `${birthdayData.labels.open} ↓`);
  button.href = "#story";
  content.append(button);
  section.append(field, content);
  return section;
}

function makeSectionHeading(label, title, intro) {
  const wrap = el("div", "section-heading reveal");
  wrap.append(el("p", "eyebrow", label));
  wrap.append(el("h2", "section-title script", title));
  wrap.append(el("div", "heart-divider", "♥"));
  wrap.append(el("p", "section-intro", intro));
  return wrap;
}

function createStory() {
  const section = el("section", "section story");
  section.id = "story";
  section.setAttribute("aria-labelledby", "story-heading");
  const inner = el("div", "section-inner");
  const heading = makeSectionHeading("♡", birthdayData.labels.ourStory, birthdayData.labels.storyIntro);
  heading.querySelector("h2").id = "story-heading";
  inner.append(heading);
  const timeline = el("div", "timeline");
  birthdayData.memories.forEach((memory) => {
    const item = el("article", "memory reveal");
    const card = el("div", "memory-card");
    card.append(makeImage(memory.photo, memory.alt, "memory-photo"));
    const copy = el("div", "memory-copy");
    copy.append(el("p", "memory-date", memory.date));
    copy.append(el("h3", "memory-title", memory.title));
    copy.append(el("p", "memory-text", memory.text));
    card.append(copy);
    item.append(card);
    timeline.append(item);
  });
  inner.append(timeline);
  section.append(inner);
  return section;
}

function createGallery() {
  const section = el("section", "section gallery");
  section.id = "gallery";
  section.setAttribute("aria-labelledby", "gallery-heading");
  const inner = el("div", "section-inner");
  const heading = makeSectionHeading("♡", birthdayData.labels.gallery, birthdayData.labels.galleryIntro);
  heading.querySelector("h2").id = "gallery-heading";
  inner.append(heading);
  const grid = el("div", "gallery-grid");
  birthdayData.photos.forEach((photo, index) => {
    const button = el("button", "gallery-item reveal");
    button.type = "button";
    button.setAttribute("aria-label", `${photo.caption} — ${birthdayData.labels.photoAlt}`);
    button.dataset.index = String(index);
    button.append(makeImage(photo.photo, photo.alt));
    button.append(el("span", "gallery-caption", photo.caption));
    grid.append(button);
  });
  inner.append(grid);
  section.append(inner);
  return section;
}

function createReasons() {
  const section = el("section", "section reasons");
  section.id = "reasons";
  section.setAttribute("aria-labelledby", "reasons-heading");
  const inner = el("div", "section-inner");
  const heading = makeSectionHeading("♡", birthdayData.labels.reasons, birthdayData.labels.reasonsIntro);
  heading.querySelector("h2").id = "reasons-heading";
  inner.append(heading);
  const grid = el("div", "reasons-grid");
  birthdayData.reasons.forEach((reason, index) => {
    const card = el("button", "reason-card reveal");
    card.type = "button";
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-label", `${birthdayData.labels.revealReason} ${index + 1}`);
    const front = el("span", "reason-front");
    front.append(el("span", "reason-heart", "♥"));
    front.append(el("span", "reason-prompt", `${birthdayData.labels.revealReason} ${index + 1}`));
    const back = el("span", "reason-back");
    back.append(el("span", "reason-heart", "♥"));
    back.append(el("span", "", reason));
    card.append(front, back);
    card.addEventListener("click", () => {
      card.setAttribute("aria-expanded", String(card.getAttribute("aria-expanded") !== "true"));
    });
    grid.append(card);
  });
  inner.append(grid);
  section.append(inner);
  return section;
}

function createFinale() {
  const section = el("section", "section finale");
  section.id = "finale";
  section.setAttribute("aria-labelledby", "final-heading");
  const content = el("div", "finale-content reveal");
  content.append(el("p", "eyebrow", "♡"));
  const heading = el("h2", "finale-title script", birthdayData.labels.finalHeading);
  heading.id = "final-heading";
  content.append(heading, el("div", "heart-divider", "♥"));
  content.append(el("p", "final-message", birthdayData.finalMessage));
  content.append(el("p", "final-signature script", birthdayData.signature));
  const button = el("button", "button", birthdayData.labels.clickMe);
  button.type = "button";
  button.addEventListener("click", () => burstHearts(window.innerWidth / 2, window.innerHeight / 2, 24));
  content.append(button);
  section.append(content);
  return section;
}

function createLightbox() {
  const dialog = el("div", "lightbox");
  dialog.hidden = true;
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", birthdayData.labels.gallery);
  const close = el("button", "icon-button lightbox-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", birthdayData.labels.close);
  const previous = el("button", "icon-button lightbox-prev", "‹");
  previous.type = "button";
  previous.setAttribute("aria-label", birthdayData.labels.previous);
  const next = el("button", "icon-button lightbox-next", "›");
  next.type = "button";
  next.setAttribute("aria-label", birthdayData.labels.next);
  const frame = el("div", "lightbox-frame");
  const image = el("img", "lightbox-image");
  const caption = el("p", "lightbox-caption");
  frame.append(image, caption);
  dialog.append(close, previous, frame, next);
  return { dialog, close, previous, next, image, caption };
}

function burstHearts(x, y, count) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i += 1) {
    const heart = el("span", "burst-heart", "♥");
    const angle = (Math.PI * 2 * i) / count;
    const distance = 70 + Math.random() * 150;
    heart.style.setProperty("--x", `${x}px`);
    heart.style.setProperty("--y", `${y}px`);
    heart.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    heart.style.setProperty("--dy", `${Math.sin(angle) * distance - 40}px`);
    heart.style.setProperty("--size", `${14 + Math.random() * 18}px`);
    heart.style.setProperty("--rotate", `${Math.random() * 80 - 40}deg`);
    document.body.append(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
}

function startCelebration(section) {
  if (section.dataset.celebrated) return;
  section.dataset.celebrated = "true";
  burstHearts(window.innerWidth / 2, window.innerHeight * .42, 30);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 22; i += 1) {
    const sparkle = el("span", "sparkle", i % 2 ? "✦" : "♥");
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.style.setProperty("--top", `${10 + Math.random() * 75}%`);
    sparkle.style.setProperty("--left", `${5 + Math.random() * 90}%`);
    section.append(sparkle);
    sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
  }
}

function setupObservers() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reveals.forEach((node) => node.classList.add("is-visible"));
    return;
  }
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  reveals.forEach((node) => revealObserver.observe(node));
  const finaleObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      startCelebration(document.querySelector("#finale"));
      observer.disconnect();
    }
  }, { threshold: .3 });
  finaleObserver.observe(document.querySelector("#finale"));
}

function setupLightbox(lightbox) {
  const buttons = [...document.querySelectorAll(".gallery-item")];
  let current = 0;
  let previousFocus = null;
  let touchStartX = null;
  const showPhoto = (index) => {
    current = (index + buttons.length) % buttons.length;
    const photo = birthdayData.photos[current];
    lightbox.image.src = `photos/photo${photo.photo}.jpg`;
    lightbox.image.alt = photo.alt;
    lightbox.caption.textContent = photo.caption;
  };
  const close = () => {
    lightbox.dialog.hidden = true;
    document.body.style.overflow = "";
    previousFocus?.focus();
  };
  buttons.forEach((button, index) => button.addEventListener("click", () => {
    previousFocus = button;
    showPhoto(index);
    lightbox.dialog.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.close.focus();
  }));
  lightbox.close.addEventListener("click", close);
  lightbox.previous.addEventListener("click", () => showPhoto(current - 1));
  lightbox.next.addEventListener("click", () => showPhoto(current + 1));
  lightbox.dialog.addEventListener("click", (event) => {
    if (event.target === lightbox.dialog) close();
  });
  lightbox.dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
  lightbox.image.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  lightbox.image.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45) showPhoto(current + (distance < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });
}

function setupMusic() {
  const audio = el("audio");
  audio.src = "assets/music.mp3";
  audio.loop = true;
  audio.preload = "none";
  const button = el("button", "music-toggle", birthdayData.labels.musicPlay);
  button.type = "button";
  button.setAttribute("aria-label", birthdayData.labels.musicPlay);
  button.hidden = false;
  const toast = el("p", "toast", birthdayData.labels.musicUnavailable);
  toast.hidden = true;
  document.body.append(audio, button, toast);
  audio.addEventListener("error", () => {
    toast.hidden = false;
    window.setTimeout(() => { toast.hidden = true; }, 3500);
  });
  button.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        button.textContent = birthdayData.labels.musicPause;
        button.setAttribute("aria-label", birthdayData.labels.musicPause);
      } catch (error) {
        toast.textContent = birthdayData.labels.musicUnavailable;
        toast.hidden = false;
        window.setTimeout(() => { toast.hidden = true; }, 3500);
      }
    } else {
      audio.pause();
      button.textContent = birthdayData.labels.musicPlay;
      button.setAttribute("aria-label", birthdayData.labels.musicPlay);
    }
  });
}

const main = el("main");
main.id = "content";
main.append(createIntro(), createStory(), createGallery(), createReasons(), createFinale());
site.replaceChildren(main);
const footer = el("footer", "footer-note", birthdayData.labels.footer);
site.append(footer);
const lightbox = createLightbox();
site.append(lightbox.dialog);
setupLightbox(lightbox);
setupMusic();
setupObservers();
