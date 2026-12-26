/* =========================================================
   НАСТРОЙКИ — замените на свои данные
   ========================================================= */
const CONFIG = {
  // Номер WhatsApp только цифрами, с кодом страны, без + и пробелов. Пример: 996555123456
  whatsapp: "996998538553",
  instagram: "https://www.instagram.com/megasait.kg/",
  // Telegram пока нет. Когда появится — вставьте ссылку и верните иконку в index.html
  telegram: "",
};

/* =========================================================
   ОТЗЫВЫ — только настоящие, с разрешения клиента.
   Пока список пустой, блок на сайте не показывается.
   Пример: { name: "Имя", role: "магазин такой-то", text: "Текст отзыва" },
   ========================================================= */
const REVIEWS = [
];

/* =========================================================
   ПЕРЕВОДЫ RU / KG / EN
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
    "works.title": "Наши работы.", "works.sub": "Запущенный проект и концепты — откройте и посмотрите сами.",
    "works.tagShop": "Интернет-магазин", "works.tagLanding": "Лендинг", "works.tagCard": "Сайт-визитка",
    "works.megaline": "Интернет-магазин ноутбуков: каталог, корзина, заказ в WhatsApp.",
    "works.open": "Открыть сайт", "works.soon": "Скоро здесь",
    "works.p1": "Новый проект", "works.phd": "Здесь появится следующая работа.",
    "inc.title": "Что входит в интернет-магазин.",
    "inc.1": "Корзина", "inc.2": "Оформление заказа", "inc.3": "Админка для добавления товаров",
    "inc.4": "Кнопки WhatsApp и Instagram", "inc.5": "Адаптив под телефон", "inc.6": "Быстрая загрузка и SEO",
    "prices.title": "Цены.", "prices.sub": "Честно и прозрачно. Точную стоимость назовём после обсуждения.",
    "p1.price": "<span>от</span> $100", "p2.price": "<span>от</span> $150", "p3.price": "<span>примерно</span> $200",
    "prices.btn": "Заказать", "prices.popular": "Популярный",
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
    "a2": "Лендинг — от 3 дней, сайт-визитка — от 5 дней, интернет-магазин — около 7 дней. Точный срок назовём после обсуждения задачи.",
    "q3": "Можно ли вносить правки?",
    "a3": "Да. Мы показываем сайт на каждом этапе, и вы можете попросить изменения до запуска.",
    "q4": "Что нужно от меня?",
    "a4": "Логотип (если есть), тексты, фото товаров или услуг и контакты. Если чего-то нет — поможем подготовить.",
    "q5": "Как происходит оплата?",
    "a5": "Обычно 50% предоплата перед началом работы и 50% после готовности сайта. Оплата переводом удобным для вас способом.",
    "q6": "Есть ли поддержка после запуска?",
    "a6": "Да. На вопросы отвечаем и свои ошибки исправляем бесплатно. Новые тексты, блоки и страницы добавляем по ценам из раздела «Цены».",
    "form.title": "Обсудим ваш сайт?", "form.sub": "Заполните форму — откроется WhatsApp с готовым сообщением.",
    "form.name": "Имя", "form.namePh": "Как к вам обращаться", "form.phone": "Телефон",
    "form.type": "Тип сайта", "form.unknown": "Пока не знаю", "form.comment": "Комментарий",
    "form.commentPh": "Расскажите коротко о бизнесе и задаче", "form.send": "Отправить",
    "form.err": "Пожалуйста, укажите имя и телефон.",
    "msg.hello": "Здравствуйте! Хочу заказать сайт.", "msg.name": "Имя", "msg.phone": "Телефон",
    "msg.type": "Тип сайта", "msg.comment": "Комментарий",
    "footer.text": "Работаем онлайн по Кыргызстану и всему миру.", "footer.rights": "Все права защищены.",
    "works.concept": "Концепт",
    "works.demo": "Открыть демо",
    "works.you": "Место для вашего сайта",
    "works.youT": "Ваш проект",
    "works.youD": "Расскажите о бизнесе — придумаем сайт под вас.",
    "reviews.title": "Отзывы клиентов.",
    "works.d1": "Лендинг кофейни: меню, отзывы, часы работы и бронь столика.",
    "works.d2": "Сайт салона красоты: услуги с ценами, мастера и запись.",
    "works.d3": "Магазин одежды: каталог с фильтрами и рабочая корзина.",
    "hours": "Отвечаем до 11 января: Пн, Ср, Пт 11:00–16:00; Вт, Чт, Сб, Вс 10:00–20:00 (Бишкек)",
    "hours.later": "Пишите в любое время — ответим, как только сможем",
    "q7": "Сайт будет полностью моим?",
    "a7": "Да. После полной оплаты сайт ваш: дизайн, тексты и файлы остаются у вас.",
    "q8": "Нужно ли платить за хостинг и домен?",
    "a8": "Размещение сайта входит в цену, ежемесячной платы нам нет. Свой домен (например, .kg или .com) — по желанию: он покупается отдельно и оплачивается раз в год регистратору, мы поможем его подключить. Без него сайт работает на бесплатном адресе.",
    "q9": "Что будет, если результат не понравится?",
    "a9": "До запуска покажем сайт и внесём правки. Если после запуска найдётся ошибка с нашей стороны — исправим бесплатно.",
    "q10": "Можно ли потом самому менять тексты и товары?",
    "a10": "В интернет-магазине — да: товары меняются через админку, и мы покажем, как ей пользоваться. Если нужно поменять тексты на лендинге или визитке — напишите нам, поможем.",
    "why.title": "Почему мы.",
    "why.sub": "Всё просто и понятно с первого сообщения.",
    "w1.t": "Сайт видно до запуска",
    "w2.t": "Цена известна заранее",
    "w3.t": "Свои ошибки исправляем бесплатно",
    "w4.t": "Помогаем после запуска",
    "w1.d": "Показываем по ссылке каждый этап, вы просите правки.",
    "w2.d": "Обсуждаем задачу и называем стоимость до начала работы.",
    "w3.d": "Нашли нашу ошибку после запуска — напишите, починим.",
    "w4.d": "Отвечаем на вопросы, обновляем и улучшаем сайт.",
    "works.like": "Хочу такой же",
    "msg.like": "Здравствуйте! Хочу такой же сайт, как демо",
    "up.title": "Уже есть сайт?",
    "up.sub": "Обновим тексты и фото, добавим новые блоки и страницы. Точную цену назовём, когда посмотрим сайт.",
    "up.1": "Поменять текст, фото или цену",
    "up.p1": "$5–10",
    "up.2": "Добавить новый блок",
    "up.p2": "$15–30",
    "up.3": "Добавить страницу",
    "up.p3": "$25–40",
    "up.4": "Корзина, второй язык и другое сложное",
    "up.p4": "от $50",
    "up.5": "Помощь каждый месяц, до 5 мелких правок",
    "up.p5": "$15–25 / мес",
    "up.btn": "Обсудить доработку",
    "team.title": "Кто делает сайты.",
    "team.sub": "Нас трое, и мы любим своё дело.",
    "tm1.t": "Разработчик",
    "tm1.d": "Изучает программирование уже 5 лет и делает сайты для бизнеса. Легко находит общий язык с людьми и в рабочие часы отвечает максимально быстро.",
    "tm2.t": "Напарница",
    "tm2.d": "Почти всегда на связи и помогает быстро отвечать клиентам. Общительная, с юмором, объясняет сложное простыми словами. У неё хороший вкус: помогает с цветами и дизайном. Говорит на кыргызском, русском и английском, понимает узбекский.",
    "tm3.t": "Напарник",
    "tm3.d": "С его идеи всё и началось. Он поверил в нас, вложился в проект и дал нам шанс делать сайты для бизнеса. Поддерживает команду и сейчас.",
    "team.note": "Команда у нас небольшая, зато вы общаетесь напрямую с теми, кто делает ваш сайт.",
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
    "works.title": "Биздин иштер.", "works.sub": "Ишке кирген долбоор жана концепттер — ачып, өзүңүз көрүңүз.",
    "works.tagShop": "Интернет-дүкөн", "works.tagLanding": "Лендинг", "works.tagCard": "Сайт-визитка",
    "works.megaline": "Ноутбук интернет-дүкөнү: каталог, себет, WhatsApp аркылуу буйрутма.",
    "works.open": "Сайтты ачуу", "works.soon": "Жакында",
    "works.p1": "Жаңы долбоор", "works.phd": "Бул жерде кийинки иш пайда болот.",
    "inc.title": "Интернет-дүкөнгө эмне кирет.",
    "inc.1": "Себет", "inc.2": "Буйрутма берүү", "inc.3": "Товар кошуу үчүн админка",
    "inc.4": "WhatsApp жана Instagram баскычтары", "inc.5": "Телефонго ылайыкталган", "inc.6": "Тез жүктөлүү жана SEO",
    "prices.title": "Баалар.", "prices.sub": "Ачык жана так. Так бааны талкуулагандан кийин айтабыз.",
    "p1.price": "$100 <span>баштап</span>", "p2.price": "$150 <span>баштап</span>", "p3.price": "<span>болжол менен</span> $200",
    "prices.btn": "Буйрутма берүү", "prices.popular": "Популярдуу",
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
    "a2": "Лендинг — 3 күндөн, сайт-визитка — 5 күндөн, интернет-дүкөн — болжол менен 7 күн. Так мөөнөттү тапшырманы талкуулагандан кийин айтабыз.",
    "q3": "Оңдоо киргизсе болобу?",
    "a3": "Ооба. Сайтты ар бир этапта көрсөтөбүз, ишке киргизгенге чейин өзгөртүүлөрдү сурасаңыз болот.",
    "q4": "Менден эмне керек?",
    "a4": "Логотип (бар болсо), тексттер, товарлардын же кызматтардын сүрөттөрү жана байланыштар. Бир нерсе жок болсо — даярдоого жардам беребиз.",
    "q5": "Төлөм кантип жүрөт?",
    "a5": "Адатта иш башталганга чейин 50% алдын ала төлөм жана сайт даяр болгондон кийин 50%. Сизге ыңгайлуу жол менен которуу аркылуу төлөйсүз.",
    "q6": "Ишке киргизгенден кийин колдоо барбы?",
    "a6": "Ооба. Суроолорго жооп беребиз жана өз катабызды акысыз оңдойбуз. Жаңы тексттерди, блокторду жана барактарды «Баалар» бөлүмүндөгү баалар менен кошобуз.",
    "form.title": "Сайтыңызды талкуулайлыбы?", "form.sub": "Форманы толтуруңуз — даяр билдирүү менен WhatsApp ачылат.",
    "form.name": "Атыңыз", "form.namePh": "Сизге кантип кайрылабыз", "form.phone": "Телефон",
    "form.type": "Сайттын түрү", "form.unknown": "Азырынча билбейм", "form.comment": "Комментарий",
    "form.commentPh": "Бизнесиңиз жана тапшырма жөнүндө кыскача жазыңыз", "form.send": "Жөнөтүү",
    "form.err": "Сураныч, атыңызды жана телефонуңузду жазыңыз.",
    "msg.hello": "Саламатсызбы! Сайт буйрутма кылгым келет.", "msg.name": "Аты", "msg.phone": "Телефон",
    "msg.type": "Сайттын түрү", "msg.comment": "Комментарий",
    "footer.text": "Кыргызстан жана бүт дүйнө боюнча онлайн иштейбиз.", "footer.rights": "Бардык укуктар корголгон.",
    "works.concept": "Концепт",
    "works.demo": "Демону ачуу",
    "works.you": "Сиздин сайтыңыз үчүн орун",
    "works.youT": "Сиздин долбоор",
    "works.youD": "Бизнесиңиз жөнүндө айтып бериңиз — сизге ылайык сайт ойлоп табабыз.",
    "reviews.title": "Кардарлардын пикирлери.",
    "works.d1": "Кофейнянын лендинги: меню, пикирлер, иш убактысы жана үстөл ээлөө.",
    "works.d2": "Сулуулук салонунун сайты: кызматтар жана баалар, усталар, жазылуу.",
    "works.d3": "Кийим дүкөнү: чыпкалуу каталог жана иштеген себет.",
    "hours": "11-январга чейин жооп беребиз: Дш, Шр, Жм 11:00–16:00; Шш, Бш, Иш, Жк 10:00–20:00 (Бишкек)",
    "hours.later": "Каалаган убакта жазыңыз — мүмкүн болушунча тез жооп беребиз",
    "q7": "Сайт толугу менен меники болобу?",
    "a7": "Ооба. Толук төлөгөндөн кийин сайт сиздики: дизайн, тексттер жана файлдар сизде калат.",
    "q8": "Хостинг жана домен үчүн төлөш керекпи?",
    "a8": "Сайтты жайгаштыруу баага кирет, бизге ай сайын төлөбөйсүз. Өз домениңиз (мисалы, .kg же .com) — каалооңузча: ал өзүнчө сатылып алынат жана жылына бир жолу каттоочуга төлөнөт, туташтырууга жардам беребиз. Домен жок болсо, сайт акысыз даректе иштейт.",
    "q9": "Жыйынтык жакпай калсачы?",
    "a9": "Ишке киргизгенге чейин сайтты көрсөтүп, оңдоолорду киргизебиз. Ишке киргенден кийин биздин ката табылса — акысыз оңдойбуз.",
    "q10": "Кийин тексттерди жана товарларды өзүм өзгөртө аламбы?",
    "a10": "Интернет-дүкөндө — ооба: товарлар админка аркылуу өзгөрөт, кантип колдонууну көрсөтөбүз. Лендингде же визиткада текстти өзгөртүү керек болсо — бизге жазыңыз, жардам беребиз.",
    "why.title": "Эмне үчүн биз.",
    "why.sub": "Биринчи билдирүүдөн тарта баары жөнөкөй жана түшүнүктүү.",
    "w1.t": "Сайтты алдын ала көрөсүз",
    "w1.d": "Ар бир этапты шилтеме аркылуу көрсөтөбүз, оңдоолорду сурасаңыз болот.",
    "w2.t": "Баасы алдын ала белгилүү",
    "w2.d": "Тапшырманы талкуулап, бааны иш башталганга чейин айтабыз.",
    "w3.t": "Өз катабызды акысыз оңдойбуз",
    "w3.d": "Ишке киргенден кийин биздин ката табылса — жазыңыз, оңдойбуз.",
    "w4.t": "Кийин да жардам беребиз",
    "w4.d": "Суроолорго жооп беребиз, сайтты жаңылап, жакшыртабыз.",
    "works.like": "Ушундай сайт керек",
    "msg.like": "Саламатсызбы! Мага ушул демодогудай сайт керек:",
    "up.title": "Сайтыңыз барбы?",
    "up.sub": "Тексттерди жана сүрөттөрдү жаңылайбыз, жаңы блокторду жана барактарды кошобуз. Так бааны сайтты көргөндөн кийин айтабыз.",
    "up.1": "Текстти, сүрөттү же бааны өзгөртүү",
    "up.p1": "$5–10",
    "up.2": "Жаңы блок кошуу",
    "up.p2": "$15–30",
    "up.3": "Барак кошуу",
    "up.p3": "$25–40",
    "up.4": "Себет, экинчи тил жана башка татаал иштер",
    "up.p4": "$50 баштап",
    "up.5": "Ай сайын жардам, 5 майда оңдоого чейин",
    "up.p5": "$15–25 / ай",
    "up.btn": "Талкуулоо",
    "team.title": "Сайттарды ким жасайт.",
    "team.sub": "Биз үчөөбүз, ишибизди жакшы көрөбүз.",
    "tm1.t": "Иштеп чыгуучу",
    "tm1.d": "5 жылдан бери программалоону үйрөнүп, бизнес үчүн сайттарды жасайт. Адамдар менен тез тил табышат жана иш убактысында мүмкүн болушунча тез жооп берет.",
    "tm2.t": "Өнөктөш кыз",
    "tm2.d": "Дээрлик дайыма байланышта жана кардарларга тез жооп берүүгө жардам берет. Ачык, тамашакөй, татаал нерсени жөнөкөй сөз менен түшүндүрөт. Табити жакшы: түстөр жана дизайн боюнча жардам берет. Кыргызча, орусча жана англисче сүйлөйт, өзбекчени түшүнөт.",
    "tm3.t": "Өнөктөш",
    "tm3.d": "Баары анын идеясынан башталган. Ал бизге ишенип, долбоорго салым кошуп, бизнес үчүн сайт жасоого мүмкүнчүлүк берди. Азыр да команданы колдойт.",
    "team.note": "Командабыз чакан, бирок сиз сайтыңызды жасагандар менен түз сүйлөшөсүз.",
  },
  en: {
    "brand.tag": "web studio · websites", "nav.services": "Services", "nav.works": "Work", "nav.prices": "Pricing",
    "nav.process": "How we work", "nav.faq": "FAQ", "nav.cta": "Contact",
    "hero.eyebrow": "WEB STUDIO • ONLINE",
    "hero.title": 'A website for your business. <span class="nowrap">Fast. Beautiful.</span>',
    "hero.sub": "Online stores, landing pages and business card websites, built turnkey. We work online, wherever you are.",
    "hero.cta1": "Order a website", "hero.cta2": "See our work",
    "stats.v1": "from 3", "stats.u1": "days", "stats.l1": "development time",
    "stats.l2": "online, no office", "stats.l3": "mobile-friendly", "stats.l4": "support after launch",
    "services.title": "What we do.",
    "services.sub": "Websites that bring in customers, not just look good.",
    "s1.t": "Landing page", "s1.d": "A one-page website to promote a product or service. Collects leads.",
    "s2.t": "Business card website", "s2.d": "A few pages about your company: services, prices, contacts.",
    "s3.t": "Online store", "s3.d": "Catalog, cart, checkout and an easy admin panel.",
    "s4.t": "Website support", "s4.d": "We update content, fix and improve your website.",
    "works.title": "Our work.", "works.sub": "A live project and concept sites. Open them and see for yourself.",
    "works.tagShop": "Online store", "works.tagLanding": "Landing page", "works.tagCard": "Business card website",
    "works.megaline": "Laptop online store: catalog, cart, orders via WhatsApp.",
    "works.open": "Open website", "works.soon": "Coming soon",
    "works.p1": "New project", "works.phd": "Our next project will appear here.",
    "inc.title": "What an online store includes.",
    "inc.1": "Shopping cart", "inc.2": "Checkout", "inc.3": "Admin panel for adding products",
    "inc.4": "WhatsApp and Instagram buttons", "inc.5": "Mobile-friendly design", "inc.6": "Fast loading and SEO",
    "prices.title": "Pricing.", "prices.sub": "Honest and transparent. We'll give you the exact price after a short chat.",
    "p1.price": "<span>from</span> $100", "p2.price": "<span>from</span> $150", "p3.price": "<span>about</span> $200",
    "prices.btn": "Order", "prices.popular": "Popular",
    "p1.1": "One page", "p1.2": "Lead form to WhatsApp", "p1.3": "Mobile-friendly", "p1.4": "Launch from 3 days",
    "p2.1": "Up to 5 pages", "p2.2": "Services, prices, contacts", "p2.3": "Social media buttons", "p2.4": "Basic SEO setup",
    "p3.1": "Catalog and cart", "p3.2": "Orders via WhatsApp", "p3.3": "Product admin panel", "p3.4": "We'll teach you to use it",
    "process.title": "How we work online.", "process.sub": "No office, no meetings. Everything happens on your phone.",
    "st1.t": "You message us on WhatsApp", "st1.d": "Tell us about your business and what website you need.",
    "st2.t": "We discuss online", "st2.d": "We agree on the details, price and timeline.",
    "st3.t": "We build the site and show you", "st3.d": "You view the result via a link and request changes.",
    "st4.t": "Launch", "st4.d": "We publish the site, connect your domain and keep helping.",
    "faq.title": "Questions and answers.",
    "q1": "How do you work without an office?",
    "a1": "All communication is via WhatsApp and Instagram, with video calls when needed. We share the result as a link, so you can view the site on your phone anytime. We work with clients all over Kyrgyzstan and in other countries.",
    "q2": "How long does development take?",
    "a2": "A landing page takes from 3 days, a business card website from 5 days, an online store in about 7 days. We'll give you the exact timeline after discussing your project.",
    "q3": "Can I request changes?",
    "a3": "Yes. We show you the site at every stage, and you can ask for changes before launch.",
    "q4": "What do you need from me?",
    "a4": "Your logo (if you have one), texts, photos of your products or services, and contacts. If something is missing, we'll help you prepare it.",
    "q5": "How does payment work?",
    "a5": "Usually 50% upfront before we start and 50% once the site is ready. You pay by transfer in whatever way suits you.",
    "q6": "Do you offer support after launch?",
    "a6": "Yes. We answer questions and fix our own mistakes for free. New texts, blocks and pages are added at the rates in the “Pricing” section.",
    "form.title": "Let's talk about your website?", "form.sub": "Fill out the form and WhatsApp will open with a ready message.",
    "form.name": "Name", "form.namePh": "What should we call you", "form.phone": "Phone",
    "form.type": "Website type", "form.unknown": "Not sure yet", "form.comment": "Comment",
    "form.commentPh": "Briefly describe your business and task", "form.send": "Send",
    "form.err": "Please enter your name and phone number.",
    "msg.hello": "Hello! I'd like to order a website.", "msg.name": "Name", "msg.phone": "Phone",
    "msg.type": "Website type", "msg.comment": "Comment",
    "footer.text": "We work online across Kyrgyzstan and worldwide.", "footer.rights": "All rights reserved.",
    "works.concept": "Concept",
    "works.demo": "Open demo",
    "works.you": "Your site could be here",
    "works.youT": "Your project",
    "works.youD": "Tell us about your business and we'll design a site for you.",
    "reviews.title": "Client reviews.",
    "works.d1": "Coffee shop landing page: menu, reviews, opening hours and table booking.",
    "works.d2": "Beauty salon website: services with prices, team and booking.",
    "works.d3": "Clothing store: catalog with filters and a working cart.",
    "hours": "Until January 11 we reply Mon, Wed, Fri 11:00–16:00 and Tue, Thu, Sat, Sun 10:00–20:00 (Bishkek time)",
    "hours.later": "Message us any time and we'll reply as soon as we can",
    "q7": "Will the website be fully mine?",
    "a7": "Yes. Once it's fully paid, the site is yours: the design, texts and files stay with you.",
    "q8": "Do I need to pay for hosting and a domain?",
    "a8": "Putting the site online is included in the price, and we charge no monthly fee. Your own domain (such as .kg or .com) is optional: it's bought separately and paid yearly to the registrar, and we'll help you connect it. Without one, the site runs on a free address.",
    "q9": "What if I don't like the result?",
    "a9": "We show you the site before launch and make changes. If you find a mistake of ours after launch, we fix it for free.",
    "q10": "Can I change texts and products myself later?",
    "a10": "In an online store, yes: products are edited in the admin panel, and we'll show you how to use it. To change texts on a landing page or business card site, message us and we'll help.",
    "why.title": "Why us.",
    "why.sub": "Simple and clear from the first message.",
    "w1.t": "See it before launch",
    "w1.d": "We share a link at every stage, and you ask for changes.",
    "w2.t": "Price agreed upfront",
    "w2.d": "We discuss your project and name the price before we start.",
    "w3.t": "We fix our mistakes for free",
    "w3.d": "Found a mistake of ours after launch? Message us and we'll fix it.",
    "w4.t": "Help after launch",
    "w4.d": "We answer questions, update and improve your site.",
    "works.like": "I want one like this",
    "msg.like": "Hello! I'd like a website like the demo",
    "up.title": "Already have a website?",
    "up.sub": "We'll update texts and photos and add new blocks and pages. We name the exact price once we've seen the site.",
    "up.1": "Change a text, photo or price",
    "up.p1": "$5–10",
    "up.2": "Add a new block",
    "up.p2": "$15–30",
    "up.3": "Add a page",
    "up.p3": "$25–40",
    "up.4": "Cart, second language and other complex work",
    "up.p4": "from $50",
    "up.5": "Monthly help, up to 5 small edits",
    "up.p5": "$15–25 / month",
    "up.btn": "Discuss changes",
    "team.title": "Who makes the websites.",
    "team.sub": "There are three of us, and we love what we do.",
    "tm1.t": "Developer",
    "tm1.d": "Has been learning programming for 5 years and builds websites for businesses. Gets on easily with people and replies as fast as possible during working hours.",
    "tm2.t": "Communication and design",
    "tm2.d": "Almost always in touch and helps us reply to clients quickly. Outgoing, with a sense of humour, and explains complex things in simple words. Has good taste and helps with colours and design. Speaks Kyrgyz, Russian and English, and understands Uzbek.",
    "tm3.t": "Project partner",
    "tm3.d": "It all started with his idea. He believed in us, invested in the project and gave us the chance to make websites for businesses. He still supports the team today.",
    "team.note": "We're a small team, so you talk directly to the people who make your site.",
  },
};

/* ---------- График ответов ----------
   Тексты графика: "hours" в переводах выше. С этой даты вместо него
   автоматически показывается "hours.later". */
const HOURS_UNTIL = "2027-01-11T00:00:00+06:00";
if (Date.now() >= Date.parse(HOURS_UNTIL)) {
  Object.values(I18N).forEach((d) => (d["hours"] = d["hours.later"]));
}

/* ---------- Язык ---------- */
let lang = "ru";
try { lang = localStorage.getItem("lang") || "ru"; } catch (e) {}

function applyLang(next) {
  lang = I18N[next] ? next : "ru";
  const dict = I18N[lang];
  document.documentElement.lang = lang === "kg" ? "ky" : lang;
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
// Кнопки «Хочу такой же» под демо-сайтами: WhatsApp с готовым сообщением
function updateLikeLinks() {
  document.querySelectorAll("[data-like]").forEach((a) => (a.href = waLink(`${I18N[lang]["msg.like"]} «${a.dataset.like}»`)));
}
updateLikeLinks();
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", updateLikeLinks));
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Отзывы ---------- */
if (REVIEWS.length) {
  const grid = document.getElementById("reviewsGrid");
  REVIEWS.forEach((r) => {
    const card = document.createElement("article");
    card.className = "card review reveal";
    [["p", r.text], ["b", r.name], ["small", r.role]].forEach(([tag, text]) => {
      if (!text) return;
      const el = document.createElement(tag);
      el.textContent = text;
      card.appendChild(el);
    });
    grid.appendChild(card);
  });
  document.getElementById("reviews").hidden = false;
}

const nav = document.querySelector(".nav");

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
