/* =========================================================
   НАСТРОЙКИ — замените на свои данные
   ========================================================= */
const CONFIG = {
  // Номер WhatsApp только цифрами, с кодом страны, без + и пробелов. Пример: 996555123456
  whatsapp: "996998538553",
  instagram: "https://instagram.com/your_studio",
  telegram: "https://t.me/your_studio",
};

/* =========================================================
   ПЕРЕВОДЫ RU / KG
   ========================================================= */
const I18N = {
  ru: {
    "brand.tag": "веб-студия · сайты", "nav.services": "Услуги", "nav.works": "Работы", "nav.prices": "Цены",
    "nav.process": "Как работаем", "nav.faq": "Вопросы", "nav.cta": "Связаться",
    "hero.eyebrow": "ВЕБ-СТУДИЯ • ОНЛАЙН",
    "hero.title": 'Сайт для вашего бизнеса. <span class="nowrap">Быстро. Красиво.</span>',
    "hero.sub": "Интернет-магазины, лендинги и сайты-визитки под ключ. Работаем онлайн — из любого города.",
    "hero.cta1": "Заказать сайт", "hero.cta2": "Смотреть работы",
    "stats.v1": "от 3", "stats.u1": "дней", "stats.l1": "срок разработки",
    "stats.l2": "онлайн, без офиса", "stats.l3": "адаптив под телефон", "stats.l4": "поддержка после запуска",
    "services.title": "Что мы делаем.",
    "services.sub": "Сайты, которые приводят клиентов, а не просто красиво выглядят.",
    "s1.t": "Лендинг", "s1.d": "Одностраничный сайт для рекламы товара или услуги. Собирает заявки.",
    "s2.t": "Сайт-визитка", "s2.d": "Несколько страниц о компании: услуги, цены, контакты.",
    "s3.t": "Интернет-магазин", "s3.d": "Каталог, корзина, оформление заказа и удобная админка.",
    "s4.t": "Поддержка сайта", "s4.d": "Обновляем контент, исправляем и улучшаем ваш сайт.",
    "works.title": "Наши работы.", "works.sub": "Реальные проекты для реального бизнеса.",
    "works.tagShop": "Интернет-магазин", "works.tagLanding": "Лендинг", "works.tagCard": "Сайт-визитка",
    "works.megaline": "Интернет-магазин ноутбуков: каталог, корзина, заказ в WhatsApp.",
    "works.open": "Открыть сайт", "works.soon": "Скоро здесь",
    "works.p1": "Новый проект", "works.phd": "Здесь появится следующая работа.",
    "inc.title": "Что входит в интернет-магазин.",
    "inc.1": "Корзина", "inc.2": "Оформление заказа", "inc.3": "Админка для добавления товаров",
    "inc.4": "Кнопки WhatsApp и Instagram", "inc.5": "Адаптив под телефон", "inc.6": "Быстрая загрузка и SEO",
    "prices.title": "Цены.", "prices.sub": "Честно и прозрачно. Точную стоимость назовём после обсуждения.",
    "prices.from": "от", "prices.cur": "сом", "prices.btn": "Заказать", "prices.popular": "Популярный",
    "p1.1": "Одна страница", "p1.2": "Форма заявки в WhatsApp", "p1.3": "Адаптив под телефон", "p1.4": "Запуск от 3 дней",
    "p2.1": "До 5 страниц", "p2.2": "Услуги, цены, контакты", "p2.3": "Кнопки соцсетей", "p2.4": "Базовая SEO-настройка",
    "p3.1": "Каталог и корзина", "p3.2": "Заказы в WhatsApp", "p3.3": "Админка для товаров", "p3.4": "Обучим пользоваться",
    "process.title": "Как мы работаем онлайн.", "process.sub": "Без офиса и встреч. Всё — в вашем телефоне.",
    "st1.t": "Пишете в WhatsApp", "st1.d": "Расскажите о бизнесе и какой сайт нужен.",
    "st2.t": "Обсуждаем онлайн", "st2.d": "Уточняем детали, цену и сроки.",
    "st3.t": "Делаем сайт и показываем вам", "st3.d": "Вы смотрите результат по ссылке и вносите правки.",
    "st4.t": "Запуск", "st4.d": "Публикуем сайт, подключаем домен и помогаем дальше.",
    "faq.title": "Вопросы и ответы.",
    "q1": "Как вы работаете без офиса?",
    "a1": "Всё общение — в WhatsApp и Instagram, при необходимости созваниваемся по видео. Результат показываем по ссылке: вы смотрите сайт с телефона в любое время. Работаем с клиентами по всему Кыргызстану и в других странах.",
    "q2": "Сколько времени занимает разработка?",
    "a2": "Лендинг — от 3 дней, сайт-визитка — от 5 дней, интернет-магазин — от 10 дней. Точный срок назовём после обсуждения задачи.",
    "q3": "Можно ли вносить правки?",
    "a3": "Да. Мы показываем сайт на каждом этапе, и вы можете попросить изменения до запуска.",
    "q4": "Что нужно от меня?",
    "a4": "Логотип (если есть), тексты, фото товаров или услуг и контакты. Если чего-то нет — поможем подготовить.",
    "q5": "Как происходит оплата?",
    "a5": "Обычно 50% предоплата перед началом работы и 50% после готовности сайта. Оплата переводом удобным для вас способом.",
    "q6": "Есть ли поддержка после запуска?",
    "a6": "Да. Помогаем с вопросами, обновлениями и правками и после запуска сайта.",
    "form.title": "Обсудим ваш сайт?", "form.sub": "Заполните форму — откроется WhatsApp с готовым сообщением.",
    "form.name": "Имя", "form.namePh": "Как к вам обращаться", "form.phone": "Телефон",
    "form.type": "Тип сайта", "form.unknown": "Пока не знаю", "form.comment": "Комментарий",
    "form.commentPh": "Расскажите коротко о бизнесе и задаче", "form.send": "Отправить",
    "form.err": "Пожалуйста, укажите имя и телефон.",
    "msg.hello": "Здравствуйте! Хочу заказать сайт.", "msg.name": "Имя", "msg.phone": "Телефон",
    "msg.type": "Тип сайта", "msg.comment": "Комментарий",
    "footer.text": "Работаем онлайн по Кыргызстану и всему миру.", "footer.rights": "Все права защищены.",
  },
  kg: {
    "brand.tag": "веб-студия · сайттар", "nav.services": "Кызматтар", "nav.works": "Иштер", "nav.prices": "Баалар",
    "nav.process": "Кантип иштейбиз", "nav.faq": "Суроолор", "nav.cta": "Байланышуу",
    "hero.eyebrow": "ВЕБ-СТУДИЯ • ОНЛАЙН",
    "hero.title": 'Бизнесиңиз үчүн сайт. <span class="nowrap">Тез. Кооз.</span>',
    "hero.sub": "Интернет-дүкөндөр, лендингдер жана сайт-визиткалар ачкычка чейин. Онлайн иштейбиз — каалаган шаардан.",
    "hero.cta1": "Сайт буйрутма кылуу", "hero.cta2": "Иштерди көрүү",
    "stats.v1": "3", "stats.u1": "күндөн", "stats.l1": "иштеп чыгуу мөөнөтү",
    "stats.l2": "онлайн, кеңсесиз", "stats.l3": "телефонго ылайыкталган", "stats.l4": "ишке киргизгенден кийин колдоо",
    "services.title": "Биз эмне кылабыз.",
    "services.sub": "Жөн гана кооз эмес, кардар алып келген сайттар.",
    "s1.t": "Лендинг", "s1.d": "Товарды же кызматты жарнамалоо үчүн бир барактуу сайт. Өтүнмөлөрдү чогултат.",
    "s2.t": "Сайт-визитка", "s2.d": "Компания жөнүндө бир нече барак: кызматтар, баалар, байланыштар.",
    "s3.t": "Интернет-дүкөн", "s3.d": "Каталог, себет, буйрутма берүү жана ыңгайлуу админка.",
    "s4.t": "Сайтты колдоо", "s4.d": "Мазмунун жаңылайбыз, сайтыңызды оңдоп, жакшыртабыз.",
    "works.title": "Биздин иштер.", "works.sub": "Чыныгы бизнес үчүн чыныгы долбоорлор.",
    "works.tagShop": "Интернет-дүкөн", "works.tagLanding": "Лендинг", "works.tagCard": "Сайт-визитка",
    "works.megaline": "Ноутбук интернет-дүкөнү: каталог, себет, WhatsApp аркылуу буйрутма.",
    "works.open": "Сайтты ачуу", "works.soon": "Жакында",
    "works.p1": "Жаңы долбоор", "works.phd": "Бул жерде кийинки иш пайда болот.",
    "inc.title": "Интернет-дүкөнгө эмне кирет.",
    "inc.1": "Себет", "inc.2": "Буйрутма берүү", "inc.3": "Товар кошуу үчүн админка",
    "inc.4": "WhatsApp жана Instagram баскычтары", "inc.5": "Телефонго ылайыкталган", "inc.6": "Тез жүктөлүү жана SEO",
    "prices.title": "Баалар.", "prices.sub": "Ачык жана так. Так бааны талкуулагандан кийин айтабыз.",
    "prices.from": "", "prices.cur": "сомдон", "prices.btn": "Буйрутма берүү", "prices.popular": "Популярдуу",
    "p1.1": "Бир барак", "p1.2": "WhatsApp'ка өтүнмө формасы", "p1.3": "Телефонго ылайыкталган", "p1.4": "3 күндөн ишке киргизүү",
    "p2.1": "5 баракка чейин", "p2.2": "Кызматтар, баалар, байланыштар", "p2.3": "Соцтармак баскычтары", "p2.4": "Негизги SEO жөндөө",
    "p3.1": "Каталог жана себет", "p3.2": "WhatsApp аркылуу буйрутмалар", "p3.3": "Товарлар үчүн админка", "p3.4": "Колдонууга үйрөтөбүз",
    "process.title": "Онлайн кантип иштейбиз.", "process.sub": "Кеңсесиз жана жолугушуусуз. Баары — телефонуңузда.",
    "st1.t": "WhatsApp'ка жазасыз", "st1.d": "Бизнесиңиз жана кандай сайт керек экенин айтып бериңиз.",
    "st2.t": "Онлайн талкуулайбыз", "st2.d": "Деталдарды, бааны жана мөөнөттү тактайбыз.",
    "st3.t": "Сайтты жасап, сизге көрсөтөбүз", "st3.d": "Натыйжаны шилтеме аркылуу көрүп, оңдоолорду киргизесиз.",
    "st4.t": "Ишке киргизүү", "st4.d": "Сайтты жарыялап, доменди туташтырып, андан ары жардам беребиз.",
    "faq.title": "Суроолор жана жооптор.",
    "q1": "Кеңсесиз кантип иштейсиздер?",
    "a1": "Бардык байланыш — WhatsApp жана Instagram аркылуу, керек болсо видео аркылуу сүйлөшөбүз. Натыйжаны шилтеме аркылуу көрсөтөбүз: сайтты каалаган убакта телефондон көрө аласыз. Кыргызстандын бардык аймактарындагы жана башка өлкөлөрдөгү кардарлар менен иштейбиз.",
    "q2": "Иштеп чыгуу канча убакыт алат?",
    "a2": "Лендинг — 3 күндөн, сайт-визитка — 5 күндөн, интернет-дүкөн — 10 күндөн. Так мөөнөттү тапшырманы талкуулагандан кийин айтабыз.",
    "q3": "Оңдоо киргизсе болобу?",
    "a3": "Ооба. Сайтты ар бир этапта көрсөтөбүз, ишке киргизгенге чейин өзгөртүүлөрдү сурасаңыз болот.",
    "q4": "Менден эмне керек?",
    "a4": "Логотип (бар болсо), тексттер, товарлардын же кызматтардын сүрөттөрү жана байланыштар. Бир нерсе жок болсо — даярдоого жардам беребиз.",
    "q5": "Төлөм кантип жүрөт?",
    "a5": "Адатта иш башталганга чейин 50% алдын ала төлөм жана сайт даяр болгондон кийин 50%. Сизге ыңгайлуу жол менен которуу аркылуу төлөйсүз.",
    "q6": "Ишке киргизгенден кийин колдоо барбы?",
    "a6": "Ооба. Сайт ишке киргенден кийин да суроолор, жаңылоолор жана оңдоолор боюнча жардам беребиз.",
    "form.title": "Сайтыңызды талкуулайлыбы?", "form.sub": "Форманы толтуруңуз — даяр билдирүү менен WhatsApp ачылат.",
    "form.name": "Атыңыз", "form.namePh": "Сизге кантип кайрылабыз", "form.phone": "Телефон",
    "form.type": "Сайттын түрү", "form.unknown": "Азырынча билбейм", "form.comment": "Комментарий",
    "form.commentPh": "Бизнесиңиз жана тапшырма жөнүндө кыскача жазыңыз", "form.send": "Жөнөтүү",
    "form.err": "Сураныч, атыңызды жана телефонуңузду жазыңыз.",
    "msg.hello": "Саламатсызбы! Сайт буйрутма кылгым келет.", "msg.name": "Аты", "msg.phone": "Телефон",
    "msg.type": "Сайттын түрү", "msg.comment": "Комментарий",
    "footer.text": "Кыргызстан жана бүт дүйнө боюнча онлайн иштейбиз.", "footer.rights": "Бардык укуктар корголгон.",
  },
};

/* ---------- Язык ---------- */
let lang = "ru";
try { lang = localStorage.getItem("lang") || "ru"; } catch (e) {}

function applyLang(next) {
  lang = I18N[next] ? next : "ru";
  const dict = I18N[lang];
  document.documentElement.lang = lang === "kg" ? "ky" : "ru";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const v = dict[el.dataset.i18nPh];
    if (v !== undefined) el.placeholder = v;
  });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
applyLang(lang);

/* ---------- Ссылки на соцсети ---------- */
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
document.querySelectorAll(".js-wa").forEach((a) => (a.href = waLink()));
document.querySelectorAll(".js-ig").forEach((a) => (a.href = CONFIG.instagram));
document.querySelectorAll(".js-tg").forEach((a) => (a.href = CONFIG.telegram));
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Мобильное меню ---------- */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const nav = document.querySelector(".nav");
function toggleMenu(open) {
  navLinks.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
}
burger.addEventListener("click", () => toggleMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));
document.addEventListener("click", (e) => { if (!nav.contains(e.target)) toggleMenu(false); });

/* ---------- Появление при прокрутке ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

// Лёгкая «лесенка» для элементов в одном ряду
document.querySelectorAll(".grid, .stats, .works, .steps, .faq, .btn-row").forEach((group) => {
  [...group.children].forEach((child, i) => {
    if (child.classList.contains("reveal")) child.style.setProperty("--d", `${Math.min(i, 5) * 0.08}s`);
  });
});
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Увеличение картинок при скролле ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroLaptop = document.querySelector('[data-zoom="hero"]');
const zoomMedia = document.querySelectorAll(".work-media[data-zoom]");
let ticking = false;

function onScroll() {
  const vh = innerHeight;
  nav.classList.toggle("scrolled", scrollY > 20);
  if (!reduceMotion) {
    // Ноутбук: из 0.88 → 1 по мере прокрутки
    if (heroLaptop) {
      const r = heroLaptop.getBoundingClientRect();
      const p = Math.min(Math.max((vh - r.top) / (vh * 0.9), 0), 1);
      heroLaptop.style.transform = `scale(${0.88 + p * 0.12})`;
    }
    // Работы: картинка внутри карточки плавно «отъезжает» 1.12 → 1
    zoomMedia.forEach((m) => {
      const r = m.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.min(Math.max((vh - r.top) / (vh * 0.8), 0), 1);
      m.style.setProperty("--z", (1.12 - p * 0.12).toFixed(4));
    });
  }
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", onScroll);
onScroll();

/* ---------- FAQ ---------- */
document.querySelectorAll(".qa .q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const qa = btn.parentElement;
    const open = !qa.classList.contains("open");
    document.querySelectorAll(".qa.open").forEach((o) => { o.classList.remove("open"); o.querySelector(".q").setAttribute("aria-expanded", "false"); });
    qa.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  });
});

/* ---------- Кнопки «Заказать» в тарифах выбирают тип сайта ---------- */
const typeSelect = document.getElementById("fType");
document.querySelectorAll("[data-type]").forEach((a) => a.addEventListener("click", () => (typeSelect.value = a.dataset.type)));

/* ---------- Форма → WhatsApp ---------- */
const form = document.getElementById("orderForm");
const errBox = document.getElementById("formError");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = I18N[lang];
  const f = form.elements;
  const name = f.name.value.trim();
  const phone = f.phone.value.trim();
  f.name.classList.toggle("invalid", !name);
  f.phone.classList.toggle("invalid", phone.replace(/\D/g, "").length < 6);
  if (!name || phone.replace(/\D/g, "").length < 6) { errBox.textContent = d["form.err"]; return; }
  errBox.textContent = "";

  const typeText = typeSelect.options[typeSelect.selectedIndex].text;
  const comment = f.comment.value.trim();
  const lines = [
    d["msg.hello"], "",
    `${d["msg.name"]}: ${name}`,
    `${d["msg.phone"]}: ${phone}`,
    `${d["msg.type"]}: ${typeText}`,
  ];
  if (comment) lines.push(`${d["msg.comment"]}: ${comment}`);
  // Открываем WhatsApp обычной ссылкой — так работает везде, в т.ч. на телефонах
  const a = document.createElement("a");
  a.href = waLink(lines.join("\n"));
  a.target = "_blank";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
});
