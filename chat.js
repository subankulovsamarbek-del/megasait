/* =========================================================
   ЧАТ-БОТ Megasait
   Отвечает на частые вопросы без сервера и бесплатно.
   Чтобы поменять ответы — правьте тексты в BOT ниже.
   Если бот не понял вопрос — предлагает написать в WhatsApp.
   ========================================================= */

// Тексты интерфейса чата (добавляются к переводам сайта)
Object.assign(I18N.ru, { "chat.status": "Онлайн-помощник", "chat.ph": "Напишите вопрос…" });
Object.assign(I18N.kg, { "chat.status": "Онлайн жардамчы", "chat.ph": "Сурооңузду жазыңыз…" });
Object.assign(I18N.en, { "chat.status": "Online assistant", "chat.ph": "Type your question…" });
applyLang(lang);

const BOT = {
  // Ключевые слова (RU + KG + EN, части слов, маленькими буквами)
  intents: {
    hello:   ["привет", "здравств", "салам", "добрый", "доброе", "hi", "hello", "куттуу", "hey", "good morning", "good afternoon"],
    thanks:  ["спасибо", "благодар", "рахмат", "thanks", "thank"],
    price:   ["цен", "стоим", "стоит", "прайс", "бюджет", "сом", "доллар", "$", "дорог", "дешев", "баа", "канча турат", "акча", "тариф", "price", "pricing", "cost", "how much", "budget", "expensive", "cheap", "dollar"],
    time:    ["срок", "долго", "быстро", "сколько времени", "сколько дней", "когда будет", "готов", "мөөнөт", "канча убакыт", "качан", "канча күн", "how long", "deadline", "timeline", "days", "when", "fast"],
    shop:    ["магазин", "корзин", "товар", "админк", "каталог", "дүкөн", "себет", "store", "shop", "cart", "catalog", "e-commerce", "ecommerce", "product"],
    landing: ["лендинг", "landing", "одностранич", "бир барак", "one page", "one-page"],
    card:    ["визитк", "business card", "company site"],
    how:     ["как работа", "как вы работа", "офис", "онлайн", "где вы", "адрес", "встреч", "город", "кеңсе", "кантип иште", "дарек", "шаар", "how do you work", "office", "online", "where are you", "address", "meeting", "city"],
    payment: ["оплат", "предоплат", "платить", "плачу", "перевод", "карт", "төлө", "которуу", "payment", "pay", "prepay", "transfer", "card payment"],
    edits:   ["правк", "измени", "исправ", "передел", "не понрав", "оңдо", "өзгөрт", "change", "edit", "revision", "fix", "don't like"],
    need:    ["что нужно", "что от меня", "материал", "логотип", "текст", "фото", "эмне керек", "менден", "what do you need", "from me", "logo", "photos", "materials"],
    support: ["поддерж", "доработ", "есть сайт", "готовый сайт", "сайтым бар", "have a website", "existing site", "после запуска", "обслуж", "сломал", "колдоо", "support", "after launch", "maintenance", "broken"],
    domain:  ["домен", "хостинг", "vercel", "размест", "сервер", ".kg", ".com", "domain", "hosting", "server"],
    works:   ["портфолио", "пример", "работы", "работ", "megaline", "мегалайн", "иштер", "мисал", "portfolio", "example", "your work", "projects"],
    seo:     ["seo", "сео", "google", "гугл", "поиск", "продвиж", "издөө", "search", "promotion"],
    hours:   ["график", "часы работы", "режим работы", "время работы", "когда отвеч", "когда работа", "выходн", "иш убакты", "качан жооп", "working hours", "opening hours", "when do you reply"],
    order:   ["заказ", "хочу сайт", "нужен сайт", "связ", "whatsapp", "ватсап", "вотсап", "номер", "менеджер", "человек", "позвон", "буйрутма", "байланыш", "керек сайт", "order", "i want a website", "need a website", "contact", "phone number", "manager", "call me"],
  },

  // Ответы. wa: true — добавить кнопку «Написать в WhatsApp»
  answers: {
    ru: {
      hello:   { t: "Здравствуйте! 👋 Я помощник студии Megasait. Спросите про цены, сроки или как мы работаем — отвечу сразу." },
      thanks:  { t: "Пожалуйста! Если появятся вопросы — пишите. А обсудить ваш проект можно в WhatsApp 🙂", wa: true },
      price:   { t: "Наши цены:\n• Лендинг — от $100\n• Сайт-визитка — от $150\n• Интернет-магазин — примерно $200\n\nТочную стоимость назовём после короткого обсуждения задачи.", wa: true },
      time:    { t: "Сроки:\n• Лендинг — от 3 дней\n• Сайт-визитка — от 5 дней\n• Интернет-магазин — около 7 дней\n\nТочный срок скажем после обсуждения." },
      shop:    { t: "Интернет-магазин — примерно $200, около 7 дней. Входит:\n✓ Каталог и корзина\n✓ Оформление заказа\n✓ Админка для добавления товаров\n✓ Кнопки WhatsApp и Instagram\n✓ Адаптив под телефон\n\nПример нашей работы — магазин ноутбуков Megaline.", wa: true },
      landing: { t: "Лендинг — одностраничный сайт для рекламы товара или услуги. Собирает заявки в WhatsApp.\n\nЦена — от $100, срок — от 3 дней.", wa: true },
      card:    { t: "Сайт-визитка — до 5 страниц о вашей компании: услуги, цены, контакты, кнопки соцсетей и базовая SEO-настройка.\n\nЦена — от $150, срок — от 5 дней.", wa: true },
      how:     { t: "Мы работаем полностью онлайн, без офиса 💻\n1. Вы пишете в WhatsApp\n2. Обсуждаем задачу онлайн\n3. Делаем сайт и показываем по ссылке\n4. Запускаем\n\nРаботаем по всему Кыргызстану и в других странах." },
      payment: { t: "Обычно 50% предоплата перед началом работы и 50% после того, как сайт готов и вам всё нравится. Оплата переводом — удобным для вас способом." },
      edits:   { t: "Да, правки можно вносить. Мы показываем сайт на каждом этапе, и вы можете попросить изменения до запуска." },
      need:    { t: "От вас нужно:\n• логотип (если есть)\n• тексты о бизнесе\n• фото товаров или услуг\n• контакты\n\nЕсли чего-то нет — поможем подготовить." },
      support: { t: "Да, мы не пропадаем после запуска 🙂 На вопросы отвечаем и свои ошибки исправляем бесплатно.\n\nДоработка готового сайта:\n• Текст, фото или цена — $5–10\n• Новый блок — $15–30\n• Новая страница — $25–40\n• Сложное — от $50\n• Помощь каждый месяц — $15–25", wa: true },
      domain:  { t: "Поможем купить и подключить домен (например, вашфирма.kg или .com) и разместим сайт в интернете. Всё настроим сами." },
      works:   { t: "Пример нашей работы — интернет-магазин ноутбуков Megaline:\nmegaline-laptop.vercel.app\n\nЕщё три демо-сайта (кофейня, салон, магазин одежды) — в разделе «Работы».", link: { href: "https://megaline-laptop.vercel.app/", label: "Открыть Megaline ↗" } },
      seo:     { t: "Да, делаем базовую SEO-настройку: заголовки, описания для Google, быструю загрузку и адаптив. Это помогает сайту находиться в поиске." },
      order:   { t: "Отлично! Напишите нам в WhatsApp — обсудим ваш сайт и назовём цену и сроки. Или заполните форму заявки внизу страницы.", wa: true },
      hours:   { t: `${I18N.ru.hours}.`, wa: true },
      fallback:{ t: `Хороший вопрос! Чтобы ответить точно, лучше спросить нашего специалиста в WhatsApp. ${I18N.ru.hours}.`, wa: true },
    },
    kg: {
      hello:   { t: "Саламатсызбы! 👋 Мен Megasait студиясынын жардамчысымын. Баалар, мөөнөттөр же кантип иштээрибиз жөнүндө сураңыз — дароо жооп берем." },
      thanks:  { t: "Эч нерсе эмес! Суроолор болсо — жазыңыз. Долбооруңузду WhatsApp'та талкууласак болот 🙂", wa: true },
      price:   { t: "Биздин баалар:\n• Лендинг — $100 баштап\n• Сайт-визитка — $150 баштап\n• Интернет-дүкөн — болжол менен $200\n\nТак бааны тапшырманы кыскача талкуулагандан кийин айтабыз.", wa: true },
      time:    { t: "Мөөнөттөр:\n• Лендинг — 3 күндөн\n• Сайт-визитка — 5 күндөн\n• Интернет-дүкөн — болжол менен 7 күн\n\nТак мөөнөттү талкуулагандан кийин айтабыз." },
      shop:    { t: "Интернет-дүкөн — болжол менен $200, болжол менен 7 күн. Ичинде:\n✓ Каталог жана себет\n✓ Буйрутма берүү\n✓ Товар кошуу үчүн админка\n✓ WhatsApp жана Instagram баскычтары\n✓ Телефонго ылайыкталган\n\nБиздин иштин мисалы — Megaline ноутбук дүкөнү.", wa: true },
      landing: { t: "Лендинг — товарды же кызматты жарнамалоо үчүн бир барактуу сайт. Өтүнмөлөрдү WhatsApp'ка чогултат.\n\nБаасы — $100 баштап, мөөнөтү — 3 күндөн.", wa: true },
      card:    { t: "Сайт-визитка — компанияңыз жөнүндө 5 баракка чейин: кызматтар, баалар, байланыштар, соцтармак баскычтары жана негизги SEO.\n\nБаасы — $150 баштап, мөөнөтү — 5 күндөн.", wa: true },
      how:     { t: "Биз толугу менен онлайн, кеңсесиз иштейбиз 💻\n1. WhatsApp'ка жазасыз\n2. Тапшырманы онлайн талкуулайбыз\n3. Сайтты жасап, шилтеме аркылуу көрсөтөбүз\n4. Ишке киргизебиз\n\nБүт Кыргызстан жана башка өлкөлөр боюнча иштейбиз." },
      payment: { t: "Адатта иш башталганга чейин 50% алдын ала төлөм жана сайт даяр болуп, сизге жакканда 50%. Сизге ыңгайлуу жол менен которуу аркылуу төлөйсүз." },
      edits:   { t: "Ооба, оңдоо киргизсе болот. Сайтты ар бир этапта көрсөтөбүз, ишке киргизгенге чейин өзгөртүүлөрдү сурасаңыз болот." },
      need:    { t: "Сизден керек:\n• логотип (бар болсо)\n• бизнес жөнүндө тексттер\n• товарлардын же кызматтардын сүрөттөрү\n• байланыштар\n\nБир нерсе жок болсо — даярдоого жардам беребиз." },
      support: { t: "Ооба, ишке киргизгенден кийин да жоголбойбуз 🙂 Суроолорго жооп беребиз жана өз катабызды акысыз оңдойбуз.\n\nДаяр сайтты жакшыртуу:\n• Текст, сүрөт же баа — $5–10\n• Жаңы блок — $15–30\n• Жаңы барак — $25–40\n• Татаал иштер — $50 баштап\n• Ай сайын жардам — $15–25", wa: true },
      domain:  { t: "Доменди (мисалы, сиздинфирма.kg же .com) сатып алууга жана туташтырууга жардам беребиз, сайтты интернетке жайгаштырабыз. Баарын өзүбүз жөндөйбүз." },
      works:   { t: "Биздин иштин мисалы — Megaline ноутбук интернет-дүкөнү:\nmegaline-laptop.vercel.app\n\nДагы үч демо-сайт (кофейня, салон, кийим дүкөнү) — «Иштер» бөлүмүндө.", link: { href: "https://megaline-laptop.vercel.app/", label: "Megaline'ды ачуу ↗" } },
      seo:     { t: "Ооба, негизги SEO жөндөөнү жасайбыз: Google үчүн аталыштар жана сүрөттөмөлөр, тез жүктөлүү жана адаптив. Бул сайттын издөөдө табылышына жардам берет." },
      order:   { t: "Сонун! WhatsApp'ка жазыңыз — сайтыңызды талкуулап, бааны жана мөөнөттү айтабыз. Же барактын ылдыйындагы өтүнмө формасын толтуруңуз.", wa: true },
      hours:   { t: `${I18N.kg.hours}.`, wa: true },
      fallback:{ t: `Жакшы суроо! Так жооп берүү үчүн WhatsApp аркылуу адисибизден сураганыңыз оң. ${I18N.kg.hours}.`, wa: true },
    },
    en: {
      hello:   { t: "Hello! 👋 I'm the Megasait studio assistant. Ask me about prices, timelines or how we work, and I'll answer right away." },
      thanks:  { t: "You're welcome! If you have more questions, just ask. We can also discuss your project on WhatsApp 🙂", wa: true },
      price:   { t: "Our prices:\n• Landing page: from $100\n• Business card website: from $150\n• Online store: about $200\n\nWe'll give you the exact price after a short chat about your project.", wa: true },
      time:    { t: "Timelines:\n• Landing page: from 3 days\n• Business card website: from 5 days\n• Online store: about 7 days\n\nWe'll confirm the exact timeline after discussing your project." },
      shop:    { t: "Online store: about $200, about 7 days. Includes:\n✓ Catalog and cart\n✓ Checkout\n✓ Admin panel for adding products\n✓ WhatsApp and Instagram buttons\n✓ Mobile-friendly design\n\nExample of our work: the Megaline laptop store.", wa: true },
      landing: { t: "A landing page is a one-page website to promote a product or service. It collects leads straight to WhatsApp.\n\nPrice: from $100, timeline: from 3 days.", wa: true },
      card:    { t: "A business card website is up to 5 pages about your company: services, prices, contacts, social media buttons and basic SEO.\n\nPrice: from $150, timeline: from 5 days.", wa: true },
      how:     { t: "We work fully online, no office 💻\n1. You message us on WhatsApp\n2. We discuss your project online\n3. We build the site and share it via a link\n4. We launch it\n\nWe work across Kyrgyzstan and in other countries." },
      payment: { t: "Usually 50% upfront before we start and 50% once the site is ready and you're happy with it. You pay by transfer in whatever way suits you." },
      edits:   { t: "Yes, you can request changes. We show you the site at every stage, and you can ask for edits before launch." },
      need:    { t: "What we need from you:\n• your logo (if you have one)\n• texts about your business\n• photos of your products or services\n• contacts\n\nIf something is missing, we'll help you prepare it." },
      support: { t: "Yes, we don't disappear after launch 🙂 We answer questions and fix our own mistakes for free.\n\nChanges to an existing site:\n• Text, photo or price: $5–10\n• New block: $15–30\n• New page: $25–40\n• Complex work: from $50\n• Monthly help: $15–25", wa: true },
      domain:  { t: "We'll help you buy and connect a domain (for example, yourcompany.kg or .com) and put your site online. We set everything up ourselves." },
      works:   { t: "Example of our work: the Megaline laptop online store:\nmegaline-laptop.vercel.app\n\nThree more demo sites (coffee shop, salon, clothing store) are in the “Work” section.", link: { href: "https://megaline-laptop.vercel.app/", label: "Open Megaline ↗" } },
      seo:     { t: "Yes, we do basic SEO setup: titles, descriptions for Google, fast loading and mobile-friendly design. This helps your site show up in search." },
      order:   { t: "Great! Message us on WhatsApp and we'll discuss your website, price and timeline. Or fill out the order form at the bottom of the page.", wa: true },
      hours:   { t: `${I18N.en.hours}.`, wa: true },
      fallback:{ t: `Good question! To answer it accurately, it's best to ask our specialist on WhatsApp. ${I18N.en.hours}.`, wa: true },
    },
  },

  // Быстрые кнопки-подсказки
  chips: {
    ru: [["price", "💰 Цены"], ["time", "⏱ Сроки"], ["how", "💻 Как работаете"], ["shop", "🛒 Интернет-магазин"], ["payment", "💳 Оплата"], ["works", "🖼 Примеры работ"], ["order", "✍️ Заказать сайт"]],
    kg: [["price", "💰 Баалар"], ["time", "⏱ Мөөнөт"], ["how", "💻 Кантип иштейсиз"], ["shop", "🛒 Интернет-дүкөн"], ["payment", "💳 Төлөм"], ["works", "🖼 Иштер"], ["order", "✍️ Буйрутма берүү"]],
    en: [["price", "💰 Prices"], ["time", "⏱ Timelines"], ["how", "💻 How you work"], ["shop", "🛒 Online store"], ["payment", "💳 Payment"], ["works", "🖼 Our work"], ["order", "✍️ Order a website"]],
  },

  ui: {
    ru: { wa: "Написать в WhatsApp", waMsg: "Здравствуйте! У меня вопрос по сайту" },
    kg: { wa: "WhatsApp'ка жазуу", waMsg: "Саламатсызбы! Сайт боюнча суроом бар" },
    en: { wa: "Message on WhatsApp", waMsg: "Hello! I have a question about a website" },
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
