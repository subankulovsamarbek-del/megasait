/* =========================================================
   ЧАТ-БОТ Megasait
   Отвечает на частые вопросы без сервера и бесплатно.
   Чтобы поменять ответы — правьте тексты в BOT ниже.
   Если бот не понял вопрос — предлагает написать в WhatsApp.
   ========================================================= */

// Тексты интерфейса чата (добавляются к переводам сайта)
Object.assign(I18N.ru, { "chat.status": "Онлайн-помощник", "chat.ph": "Напишите вопрос…" });
Object.assign(I18N.kg, { "chat.status": "Онлайн жардамчы", "chat.ph": "Сурооңузду жазыңыз…" });
applyLang(lang);

const BOT = {
  // Ключевые слова (RU + KG, части слов, маленькими буквами)
  intents: {
    hello:   ["привет", "здравств", "салам", "добрый", "доброе", "hi", "hello", "куттуу"],
    thanks:  ["спасибо", "благодар", "рахмат", "thanks", "thank"],
    price:   ["цен", "стоим", "стоит", "прайс", "бюджет", "сом", "дорог", "дешев", "баа", "канча турат", "акча", "тариф"],
    time:    ["срок", "долго", "быстро", "сколько времени", "сколько дней", "когда будет", "готов", "мөөнөт", "канча убакыт", "качан", "канча күн"],
    shop:    ["магазин", "корзин", "товар", "админк", "каталог", "дүкөн", "себет"],
    landing: ["лендинг", "landing", "одностранич", "бир барак"],
    card:    ["визитк"],
    how:     ["как работа", "как вы работа", "офис", "онлайн", "где вы", "адрес", "встреч", "город", "кеңсе", "кантип иште", "дарек", "шаар"],
    payment: ["оплат", "предоплат", "платить", "плачу", "перевод", "карт", "төлө", "которуу"],
    edits:   ["правк", "измени", "исправ", "передел", "не понрав", "оңдо", "өзгөрт"],
    need:    ["что нужно", "что от меня", "материал", "логотип", "текст", "фото", "эмне керек", "менден"],
    support: ["поддерж", "после запуска", "обслуж", "сломал", "колдоо"],
    domain:  ["домен", "хостинг", "vercel", "размест", "сервер", ".kg", ".com"],
    works:   ["портфолио", "пример", "работы", "работ", "megaline", "мегалайн", "иштер", "мисал"],
    seo:     ["seo", "сео", "google", "гугл", "поиск", "продвиж", "издөө"],
    order:   ["заказ", "хочу сайт", "нужен сайт", "связ", "whatsapp", "ватсап", "вотсап", "номер", "менеджер", "человек", "позвон", "буйрутма", "байланыш", "керек сайт"],
  },

  // Ответы. wa: true — добавить кнопку «Написать в WhatsApp»
  answers: {
    ru: {
      hello:   { t: "Здравствуйте! 👋 Я помощник студии Megasait. Спросите про цены, сроки или как мы работаем — отвечу сразу." },
      thanks:  { t: "Пожалуйста! Если появятся вопросы — пишите. А обсудить ваш проект можно в WhatsApp 🙂", wa: true },
      price:   { t: "Наши цены:\n• Лендинг — от 15 000 сом\n• Сайт-визитка — от 25 000 сом\n• Интернет-магазин — от 50 000 сом\n\nТочную стоимость назовём после короткого обсуждения задачи.", wa: true },
      time:    { t: "Сроки:\n• Лендинг — от 3 дней\n• Сайт-визитка — от 5 дней\n• Интернет-магазин — от 10 дней\n\nТочный срок скажем после обсуждения." },
      shop:    { t: "Интернет-магазин — от 50 000 сом, от 10 дней. Входит:\n✓ Каталог и корзина\n✓ Оформление заказа\n✓ Админка для добавления товаров\n✓ Кнопки WhatsApp и Instagram\n✓ Адаптив под телефон\n\nПример нашей работы — магазин ноутбуков Megaline.", wa: true },
      landing: { t: "Лендинг — одностраничный сайт для рекламы товара или услуги. Собирает заявки в WhatsApp.\n\nЦена — от 15 000 сом, срок — от 3 дней.", wa: true },
      card:    { t: "Сайт-визитка — до 5 страниц о вашей компании: услуги, цены, контакты, кнопки соцсетей и базовая SEO-настройка.\n\nЦена — от 25 000 сом, срок — от 5 дней.", wa: true },
      how:     { t: "Мы работаем полностью онлайн, без офиса 💻\n1. Вы пишете в WhatsApp\n2. Обсуждаем задачу онлайн\n3. Делаем сайт и показываем по ссылке\n4. Запускаем\n\nРаботаем по всему Кыргызстану и в других странах." },
      payment: { t: "Обычно 50% предоплата перед началом работы и 50% после того, как сайт готов и вам всё нравится. Оплата переводом — удобным для вас способом." },
      edits:   { t: "Да, правки можно вносить. Мы показываем сайт на каждом этапе, и вы можете попросить изменения до запуска." },
      need:    { t: "От вас нужно:\n• логотип (если есть)\n• тексты о бизнесе\n• фото товаров или услуг\n• контакты\n\nЕсли чего-то нет — поможем подготовить." },
      support: { t: "Да, мы не пропадаем после запуска 🙂 Помогаем с вопросами, обновлениями и правками сайта." },
      domain:  { t: "Поможем купить и подключить домен (например, вашфирма.kg или .com) и разместим сайт в интернете. Всё настроим сами." },
      works:   { t: "Пример нашей работы — интернет-магазин ноутбуков Megaline:\nmegaline-laptop.vercel.app\n\nОстальные работы — в разделе «Работы» на сайте.", link: { href: "https://megaline-laptop.vercel.app/", label: "Открыть Megaline ↗" } },
      seo:     { t: "Да, делаем базовую SEO-настройку: заголовки, описания для Google, быструю загрузку и адаптив. Это помогает сайту находиться в поиске." },
      order:   { t: "Отлично! Напишите нам в WhatsApp — обсудим ваш сайт и назовём цену и сроки. Или заполните форму заявки внизу страницы.", wa: true },
      fallback:{ t: "Хороший вопрос! Чтобы ответить точно, лучше спросить нашего специалиста в WhatsApp — отвечаем быстро.", wa: true },
    },
    kg: {
      hello:   { t: "Саламатсызбы! 👋 Мен Megasait студиясынын жардамчысымын. Баалар, мөөнөттөр же кантип иштээрибиз жөнүндө сураңыз — дароо жооп берем." },
      thanks:  { t: "Эч нерсе эмес! Суроолор болсо — жазыңыз. Долбооруңузду WhatsApp'та талкууласак болот 🙂", wa: true },
      price:   { t: "Биздин баалар:\n• Лендинг — 15 000 сомдон\n• Сайт-визитка — 25 000 сомдон\n• Интернет-дүкөн — 50 000 сомдон\n\nТак бааны тапшырманы кыскача талкуулагандан кийин айтабыз.", wa: true },
      time:    { t: "Мөөнөттөр:\n• Лендинг — 3 күндөн\n• Сайт-визитка — 5 күндөн\n• Интернет-дүкөн — 10 күндөн\n\nТак мөөнөттү талкуулагандан кийин айтабыз." },
      shop:    { t: "Интернет-дүкөн — 50 000 сомдон, 10 күндөн. Ичинде:\n✓ Каталог жана себет\n✓ Буйрутма берүү\n✓ Товар кошуу үчүн админка\n✓ WhatsApp жана Instagram баскычтары\n✓ Телефонго ылайыкталган\n\nБиздин иштин мисалы — Megaline ноутбук дүкөнү.", wa: true },
      landing: { t: "Лендинг — товарды же кызматты жарнамалоо үчүн бир барактуу сайт. Өтүнмөлөрдү WhatsApp'ка чогултат.\n\nБаасы — 15 000 сомдон, мөөнөтү — 3 күндөн.", wa: true },
      card:    { t: "Сайт-визитка — компанияңыз жөнүндө 5 баракка чейин: кызматтар, баалар, байланыштар, соцтармак баскычтары жана негизги SEO.\n\nБаасы — 25 000 сомдон, мөөнөтү — 5 күндөн.", wa: true },
      how:     { t: "Биз толугу менен онлайн, кеңсесиз иштейбиз 💻\n1. WhatsApp'ка жазасыз\n2. Тапшырманы онлайн талкуулайбыз\n3. Сайтты жасап, шилтеме аркылуу көрсөтөбүз\n4. Ишке киргизебиз\n\nБүт Кыргызстан жана башка өлкөлөр боюнча иштейбиз." },
      payment: { t: "Адатта иш башталганга чейин 50% алдын ала төлөм жана сайт даяр болуп, сизге жакканда 50%. Сизге ыңгайлуу жол менен которуу аркылуу төлөйсүз." },
      edits:   { t: "Ооба, оңдоо киргизсе болот. Сайтты ар бир этапта көрсөтөбүз, ишке киргизгенге чейин өзгөртүүлөрдү сурасаңыз болот." },
      need:    { t: "Сизден керек:\n• логотип (бар болсо)\n• бизнес жөнүндө тексттер\n• товарлардын же кызматтардын сүрөттөрү\n• байланыштар\n\nБир нерсе жок болсо — даярдоого жардам беребиз." },
      support: { t: "Ооба, ишке киргизгенден кийин да жоголбойбуз 🙂 Суроолор, жаңылоолор жана оңдоолор боюнча жардам беребиз." },
      domain:  { t: "Доменди (мисалы, сиздинфирма.kg же .com) сатып алууга жана туташтырууга жардам беребиз, сайтты интернетке жайгаштырабыз. Баарын өзүбүз жөндөйбүз." },
      works:   { t: "Биздин иштин мисалы — Megaline ноутбук интернет-дүкөнү:\nmegaline-laptop.vercel.app\n\nКалган иштер — сайттагы «Иштер» бөлүмүндө.", link: { href: "https://megaline-laptop.vercel.app/", label: "Megaline'ды ачуу ↗" } },
      seo:     { t: "Ооба, негизги SEO жөндөөнү жасайбыз: Google үчүн аталыштар жана сүрөттөмөлөр, тез жүктөлүү жана адаптив. Бул сайттын издөөдө табылышына жардам берет." },
      order:   { t: "Сонун! WhatsApp'ка жазыңыз — сайтыңызды талкуулап, бааны жана мөөнөттү айтабыз. Же барактын ылдыйындагы өтүнмө формасын толтуруңуз.", wa: true },
      fallback:{ t: "Жакшы суроо! Так жооп берүү үчүн WhatsApp аркылуу адисибизден сураганыңыз оң — тез жооп беребиз.", wa: true },
    },
  },

  // Быстрые кнопки-подсказки
  chips: {
    ru: [["price", "💰 Цены"], ["time", "⏱ Сроки"], ["how", "💻 Как работаете"], ["shop", "🛒 Интернет-магазин"], ["payment", "💳 Оплата"], ["works", "🖼 Примеры работ"], ["order", "✍️ Заказать сайт"]],
    kg: [["price", "💰 Баалар"], ["time", "⏱ Мөөнөт"], ["how", "💻 Кантип иштейсиз"], ["shop", "🛒 Интернет-дүкөн"], ["payment", "💳 Төлөм"], ["works", "🖼 Иштер"], ["order", "✍️ Буйрутма берүү"]],
  },

  ui: {
    ru: { wa: "Написать в WhatsApp", waMsg: "Здравствуйте! У меня вопрос по сайту" },
    kg: { wa: "WhatsApp'ка жазуу", waMsg: "Саламатсызбы! Сайт боюнча суроом бар" },
  },
};

/* ---------- Логика ---------- */
(() => {
  const root = document.getElementById("chat");
  const fab = document.getElementById("chatFab");
  const panel = document.getElementById("chatPanel");
  const body = document.getElementById("chatBody");
  const chipsBox = document.getElementById("chatChips");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatText");
  const dot = document.getElementById("chatDot");
  let started = false;
  let lastQuestion = "";

  function setOpen(open) {
    root.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    if (open) {
      dot.classList.add("hide");
      if (!started) { started = true; botSay("hello"); }
      if (matchMedia("(min-width: 641px)").matches) setTimeout(() => input.focus(), 300);
    }
  }
  fab.addEventListener("click", () => setOpen(!root.classList.contains("open")));
  document.getElementById("chatClose").addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addMsg(text, who) {
    const m = document.createElement("div");
    m.className = `msg ${who}`;
    m.textContent = text;
    body.appendChild(m);
    scrollDown();
    return m;
  }

  function botSay(intent) {
    const a = BOT.answers[lang][intent] || BOT.answers[lang].fallback;
    const typing = document.createElement("div");
    typing.className = "msg bot typing";
    typing.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(typing);
    scrollDown();
    const delay = Math.min(400 + a.t.length * 6, 1400);
    setTimeout(() => {
      typing.remove();
      const m = addMsg(a.t, "bot");
      if (a.wa || a.link) {
        const br = document.createElement("br");
        const btn = document.createElement("a");
        btn.className = "msg-btn";
        btn.target = "_blank";
        btn.rel = "noopener";
        if (a.link) { btn.href = a.link.href; btn.textContent = a.link.label; }
        else {
          const text = lastQuestion ? `${BOT.ui[lang].waMsg}: ${lastQuestion}` : BOT.ui[lang].waMsg;
          btn.href = waLink(text);
          btn.textContent = BOT.ui[lang].wa;
        }
        m.append(br, btn);
      }
      scrollDown();
    }, delay);
  }

  function detect(text) {
    const q = text.toLowerCase().replace(/ё/g, "е");
    let best = "fallback", bestScore = 0;
    for (const [intent, words] of Object.entries(BOT.intents)) {
      const score = words.reduce((s, w) => s + (q.includes(w) ? w.length : 0), 0);
      if (score > bestScore) { best = intent; bestScore = score; }
    }
    return best;
  }

  function ask(text, intent) {
    text = text.trim();
    if (!text) return;
    addMsg(text, "user");
    lastQuestion = intent ? "" : text;
    botSay(intent || detect(text));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });

  function renderChips() {
    chipsBox.innerHTML = "";
    BOT.chips[lang].forEach(([intent, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => ask(label.replace(/^\S+\s/, ""), intent));
      chipsBox.appendChild(b);
    });
  }
  renderChips();
  // Смена языка на сайте меняет и язык чата
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", renderChips));
})();
