import type { AppLocale } from "@/i18n/routing";

type Card = { title: string; desc: string };
type ProcessStep = { title: string; desc: string; result: string };
type FaqItem = { q: string; a: string };

export type LandingCopy = {
  services: string;
  pageName: string;
  hero: {
    title: [string, string, string];
    description: string;
    badges: [string, string, string];
    cta: string;
    uplift: string;
    imageAlt: string;
    visualTitle: string;
    visualDescription: string;
    days: string;
    daysLabel: string;
  };
  definition: {
    eyebrow: string;
    backgroundWord: string;
    title: string;
    first: [string, string, string, string, string, string];
    second: [string, string, string];
    tags: [string, string, string, string, string, string];
    conversionMetric: string;
    timeMetric: string;
    timeSuffix: string;
    summary: string;
    cta: string;
  };
  audience: {
    eyebrow: string;
    title: string;
    previous: string;
    next: string;
    cards: [Card, Card, Card, Card];
  };
  benefits: {
    eyebrow: string;
    title: string;
    items: [string, string, string, string, string, string];
  };
  difference: {
    eyebrow: string;
    title: string;
    description: string;
    points: [string, string, string];
    cta: string;
    imageAlt: string;
    visualTitle: string;
    visualDescription: string;
    distractions: string;
    result: string;
    shorterPath: string;
    oneGoal: string;
    insteadOfChaos: string;
  };
  process: {
    title: string;
    resultLabel: string;
    steps: [ProcessStep, ProcessStep, ProcessStep, ProcessStep, ProcessStep];
  };
  results: {
    eyebrow: string;
    title: string;
    description: string;
    items: [string, string, string, string];
  };
  packages: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: [FaqItem, FaqItem, FaqItem, FaqItem, FaqItem];
    ctaTitle: string;
    ctaDescription: string;
    cta: string;
  };
};

export const landingCopy: Record<AppLocale, LandingCopy> = {
  en: {
    services: "Services",
    pageName: "Landing Page",
    hero: {
      title: ["Landing page,", "that sells", "your service"],
      description: "A modern page designed for conversions, advertising and measurable business results.",
      badges: ["launch from 7 days", "Google Ads ready", "mobile-first"],
      cta: "Start a project",
      uplift: "more enquiries",
      imageAlt: "Visual example of a conversion-focused landing page",
      visualTitle: "An offer without distractions",
      visualDescription: "One goal: a customer enquiry.",
      days: "7 days",
      daysLabel: "fast campaign launch",
    },
    definition: {
      eyebrow: "Definition",
      backgroundWord: "Landing",
      title: "A landing page is a customer acquisition system",
      first: [
        "This is not an ordinary subpage. It is a page designed",
        "for one purpose: to turn traffic from advertising",
        "and search engines",
        "into real customer enquiries. A landing page guides the user",
        "without distractions: from the first click to contact.",
        "",
      ],
      second: [
        "Every element — headline, image and button — serves",
        "and is arranged so the visitor has no reason to leave. No menu, no diverted attention and no unnecessary subpages. Only",
        "measured in enquiries and sales.",
      ],
      tags: ["#conversion", "#Google Ads", "#SEO", "#forms", "#one goal", "#result"],
      conversionMetric: "more conversions than a standard company website",
      timeMetric: "project delivery from the brief",
      timeSuffix: " days",
      summary: "We design every landing page around one goal — so the visitor has no reason to leave without making contact. Design, copy and structure are all focused on results.",
      cta: "Request a free quote",
    },
    audience: {
      eyebrow: "Who it is for",
      title: "Who needs a landing page?",
      previous: "Previous card",
      next: "Next card",
      cards: [
        { title: "You invest in ads", desc: "For companies already getting traffic from Google or Facebook that want more calls and enquiry forms." },
        { title: "You sell one service", desc: "For companies that need to present one specific offer clearly and guide customers directly to contact." },
        { title: "You run a local business", desc: "For beauty, healthcare, construction and local services where customers must quickly understand the offer." },
        { title: "You are testing a new offer", desc: "For businesses that want to validate a product, service or promotion without building a large company website." },
      ],
    },
    benefits: {
      eyebrow: "Outcome",
      title: "What does a landing page deliver?",
      items: ["More customer enquiries", "Better advertising performance", "Higher conversion than a standard page", "A clear message for visitors", "A faster sales or service launch", "Measurable business results"],
    },
    difference: {
      eyebrow: "No distractions",
      title: "Why does a standard website not perform as well?",
      description: "A standard website presents everything at once: navigation, blog, services, many buttons and a lot of copy. A landing page guides the customer through one path — from an ad to contact.",
      points: ["fewer distractions for the customer", "one clear goal on the page", "a shorter path to the form"],
      cta: "Check a landing page for your offer",
      imageAlt: "A landing page without distractions",
      visualTitle: "An offer without chaos",
      visualDescription: "One path: from advertising to customer contact.",
      distractions: "distractions",
      result: "Result",
      shorterPath: "a shorter path to contact",
      oneGoal: "1 goal",
      insteadOfChaos: "instead of chaos",
    },
    process: {
      title: "How we work together",
      resultLabel: "Result:",
      steps: [
        { title: "Needs and goals analysis", desc: "We define the offer, audience, traffic sources and the action the customer should take.", result: "Strategy" },
        { title: "Page structure design", desc: "We map the sales journey from the first screen to the form or contact action.", result: "Structure" },
        { title: "Design creation", desc: "We create a modern look tailored to the industry, brand and customer expectations.", result: "Design" },
        { title: "Development and testing", desc: "We build the page and verify speed, mobile UX, forms and every key interaction.", result: "Ready page" },
        { title: "Publication and launch", desc: "We launch the landing page and prepare it for traffic from advertising and search engines.", result: "Launch" },
      ],
    },
    results: {
      eyebrow: "Results",
      title: "Results you can achieve",
      description: "A well-designed landing page creates measurable change — more enquiries, better ad performance and a faster return on investment.",
      items: ["More customers from the internet", "More effective advertising", "A stronger presentation of your offer", "Faster business growth"],
    },
    packages: {
      eyebrow: "Choose a package",
      title: "Choose a solution tailored to your business",
      description: "Starter gives you a fast launch. Pro is for companies that want more enquiries, more effective advertising and stronger sales.",
      cta: "View packages",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      items: [
        { q: "How much does a landing page cost?", a: "The price depends on the project scope, design level, content and functionality. On the home page you can choose a package matched to your business goal." },
        { q: "How long does delivery take?", a: "We can prepare a focused landing page from 7 days. More advanced projects with copy and advertising campaign preparation usually take from 14 days." },
        { q: "Will the page work on mobile?", a: "Yes. Every landing page is designed mobile-first because a large share of advertising and social media traffic comes from mobile devices." },
        { q: "Can I edit the page later?", a: "Yes. We can provide a simple content editing system or continue to maintain the page for you." },
        { q: "Is a landing page suitable for advertising?", a: "Yes. That is one of its main advantages: a clear message, one goal and a structure prepared for Google Ads, Facebook Ads and local campaigns." },
      ],
      ctaTitle: "Do you have an offer you want to sell more effectively?",
      ctaDescription: "Let us build a landing page that guides customers directly to a decision.",
      cta: "Start a project",
    },
  },
  ru: {
    services: "Услуги",
    pageName: "Лендинг",
    hero: {
      title: ["Лендинг,", "который продаёт", "вашу услугу"],
      description: "Современная страница, созданная для конверсии, рекламы и измеримых бизнес-результатов.",
      badges: ["запуск от 7 дней", "для Google Ads", "mobile-first"],
      cta: "Начать проект",
      uplift: "больше заявок",
      imageAlt: "Визуальный пример продающего лендинга",
      visualTitle: "Предложение без отвлечений",
      visualDescription: "Одна цель: заявка от клиента.",
      days: "7 дней",
      daysLabel: "быстрый запуск кампании",
    },
    definition: {
      eyebrow: "Определение",
      backgroundWord: "Лендинг",
      title: "Лендинг — это система привлечения клиентов",
      first: [
        "Это не обычная подстраница. Это страница, созданная",
        "с одной целью: превратить трафик из рекламы",
        "и поисковых систем",
        "в реальные обращения клиентов. Лендинг ведёт пользователя",
        "без отвлечений: от первого клика до контакта.",
        "",
      ],
      second: [
        "Каждый элемент — заголовок, изображение и кнопка — служит",
        "и расположен так, чтобы клиенту не хотелось уходить. Без меню, отвлечения внимания и лишних страниц. Только",
        "который измеряется заявками и продажами.",
      ],
      tags: ["#конверсия", "#Google Ads", "#SEO", "#формы", "#одна цель", "#результат"],
      conversionMetric: "больше конверсий, чем у обычного сайта компании",
      timeMetric: "срок реализации проекта от брифа",
      timeSuffix: " дней",
      summary: "Проектируем каждый лендинг под одну цель — чтобы клиент не уходил, не оставив контакты. Дизайн, тексты и структура подчинены результату.",
      cta: "Получить бесплатный расчёт",
    },
    audience: {
      eyebrow: "Для кого",
      title: "Кому нужен лендинг?",
      previous: "Предыдущая карточка",
      next: "Следующая карточка",
      cards: [
        { title: "Вы платите за рекламу", desc: "Для компаний, которые получают трафик из Google или Facebook, но хотят больше звонков и заявок." },
        { title: "Вы продаёте одну услугу", desc: "Для компаний, которым нужно ясно показать конкретное предложение и привести клиента прямо к контакту." },
        { title: "У вас локальный бизнес", desc: "Для beauty, медицины, строительства и локальных услуг, где клиент должен быстро понять предложение." },
        { title: "Вы тестируете новую оферту", desc: "Для бизнеса, который хочет проверить продукт, услугу или акцию без разработки большого корпоративного сайта." },
      ],
    },
    benefits: {
      eyebrow: "Результат",
      title: "Что даёт лендинг?",
      items: ["Больше обращений клиентов", "Выше эффективность рекламы", "Конверсия выше, чем у обычной страницы", "Понятное сообщение для пользователя", "Быстрый запуск продаж или услуги", "Измеримые результаты для бизнеса"],
    },
    difference: {
      eyebrow: "Без отвлечений",
      title: "Почему обычный сайт работает не так эффективно?",
      description: "Обычный сайт показывает всё одновременно: меню, блог, услуги, много кнопок и текста. Лендинг ведёт клиента по одному сценарию — от рекламы до контакта.",
      points: ["меньше отвлечений для клиента", "одна понятная цель на странице", "короче путь до формы"],
      cta: "Проверить лендинг для своей оферты",
      imageAlt: "Лендинг без отвлекающих элементов",
      visualTitle: "Оферта без хаоса",
      visualDescription: "Один сценарий: от рекламы до контакта клиента.",
      distractions: "отвлечений",
      result: "Результат",
      shorterPath: "короче путь до контакта",
      oneGoal: "1 цель",
      insteadOfChaos: "вместо хаоса",
    },
    process: {
      title: "Процесс работы",
      resultLabel: "Результат:",
      steps: [
        { title: "Анализ потребностей и целей", desc: "Определяем предложение, аудиторию, источники трафика и действие, которое должен совершить клиент.", result: "Стратегия" },
        { title: "Проектирование структуры", desc: "Выстраиваем сценарий продаж: от первого экрана до формы или контакта.", result: "Структура" },
        { title: "Создание дизайна", desc: "Создаём современный визуал под отрасль, бренд и ожидания клиентов.", result: "Дизайн" },
        { title: "Разработка и тестирование", desc: "Собираем страницу, проверяем скорость, мобильную версию, формы и корректность работы.", result: "Готовая страница" },
        { title: "Публикация и запуск", desc: "Запускаем лендинг и готовим его к трафику из рекламы и поисковых систем.", result: "Запуск" },
      ],
    },
    results: {
      eyebrow: "Результаты",
      title: "Каких результатов можно достичь",
      description: "Хорошо спроектированный лендинг меняет показатели: больше заявок, эффективнее реклама и быстрее возврат инвестиций.",
      items: ["Больше клиентов из интернета", "Выше эффективность рекламы", "Сильнее презентация предложения", "Быстрее развитие бизнеса"],
    },
    packages: {
      eyebrow: "Выбор пакета",
      title: "Выберите решение для вашего бизнеса",
      description: "Starter обеспечивает быстрый запуск. Pro подходит компаниям, которым нужно больше заявок, эффективнее реклама и сильнее продажи.",
      cta: "Смотреть пакеты",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Часто задаваемые вопросы",
      items: [
        { q: "Сколько стоит лендинг?", a: "Цена зависит от объёма проекта, уровня дизайна, текстов и функций. На главной странице можно выбрать пакет под вашу бизнес-цель." },
        { q: "Сколько времени занимает разработка?", a: "Простой лендинг можно подготовить от 7 дней. Более сложные проекты с текстами и подготовкой под рекламные кампании обычно занимают от 14 дней." },
        { q: "Страница будет работать на телефоне?", a: "Да. Каждый лендинг мы проектируем mobile-first, потому что значительная часть трафика из рекламы и социальных сетей приходит со смартфонов." },
        { q: "Смогу ли я редактировать страницу?", a: "Да. Мы можем подключить простую систему редактирования или оставить страницу на нашем техническом сопровождении." },
        { q: "Лендинг подходит для рекламы?", a: "Да. Это одно из его главных преимуществ: ясный посыл, одна цель и структура под Google Ads, Facebook Ads и локальные кампании." },
      ],
      ctaTitle: "Есть предложение, которое хотите продавать эффективнее?",
      ctaDescription: "Создадим лендинг, который ведёт клиента прямо к решению.",
      cta: "Начать проект",
    },
  },
  uk: {
    services: "Послуги",
    pageName: "Лендінг",
    hero: {
      title: ["Лендінг,", "що продає", "вашу послугу"],
      description: "Сучасна сторінка, створена для конверсії, реклами та вимірюваних бізнес-результатів.",
      badges: ["запуск від 7 днів", "для Google Ads", "mobile-first"],
      cta: "Почати проєкт",
      uplift: "більше звернень",
      imageAlt: "Візуальний приклад конверсійного лендінгу",
      visualTitle: "Пропозиція без відволікань",
      visualDescription: "Одна мета: звернення клієнта.",
      days: "7 днів",
      daysLabel: "швидкий запуск кампанії",
    },
    definition: {
      eyebrow: "Визначення",
      backgroundWord: "Лендінг",
      title: "Лендінг — це система залучення клієнтів",
      first: [
        "Це не звичайна підсторінка. Це сторінка, створена",
        "з однією метою: перетворити трафік із реклами",
        "та пошукових систем",
        "на реальні звернення клієнтів. Лендінг веде користувача",
        "без відволікань: від першого кліку до контакту.",
        "",
      ],
      second: [
        "Кожен елемент — заголовок, зображення та кнопка — працює на",
        "і розміщений так, щоб клієнт не мав причини йти. Без меню, відволікання уваги та зайвих сторінок. Лише",
        "який вимірюється зверненнями та продажами.",
      ],
      tags: ["#конверсія", "#Google Ads", "#SEO", "#форми", "#одна мета", "#результат"],
      conversionMetric: "більше конверсій, ніж на звичайному сайті компанії",
      timeMetric: "термін реалізації проєкту від брифу",
      timeSuffix: " днів",
      summary: "Проєктуємо кожен лендінг під одну мету — щоб клієнт не пішов, не залишивши контакту. Дизайн, тексти та структура підпорядковані результату.",
      cta: "Замовити безкоштовний розрахунок",
    },
    audience: {
      eyebrow: "Для кого",
      title: "Кому потрібен лендінг?",
      previous: "Попередня картка",
      next: "Наступна картка",
      cards: [
        { title: "Ви платите за рекламу", desc: "Для компаній, які отримують трафік із Google або Facebook, але хочуть більше дзвінків і заявок." },
        { title: "Ви продаєте одну послугу", desc: "Для компаній, яким потрібно чітко показати конкретну пропозицію та привести клієнта прямо до контакту." },
        { title: "У вас локальний бізнес", desc: "Для beauty, медицини, будівництва й локальних послуг, де клієнт має швидко зрозуміти пропозицію." },
        { title: "Ви тестуєте нову пропозицію", desc: "Для бізнесів, які хочуть перевірити продукт, послугу чи акцію без розробки великого корпоративного сайту." },
      ],
    },
    benefits: {
      eyebrow: "Результат",
      title: "Що дає лендінг?",
      items: ["Більше звернень клієнтів", "Вища ефективність реклами", "Конверсія вища, ніж у звичайної сторінки", "Зрозумілий меседж для користувача", "Швидкий запуск продажів або послуги", "Вимірювані бізнес-результати"],
    },
    difference: {
      eyebrow: "Без відволікань",
      title: "Чому звичайний сайт працює не так ефективно?",
      description: "Звичайний сайт показує все одночасно: меню, блог, послуги, багато кнопок і тексту. Лендінг веде клієнта одним сценарієм — від реклами до контакту.",
      points: ["менше відволікань для клієнта", "одна зрозуміла мета на сторінці", "коротший шлях до форми"],
      cta: "Перевірити лендінг для своєї пропозиції",
      imageAlt: "Лендінг без відволікаючих елементів",
      visualTitle: "Пропозиція без хаосу",
      visualDescription: "Один сценарій: від реклами до контакту клієнта.",
      distractions: "відволікань",
      result: "Результат",
      shorterPath: "коротший шлях до контакту",
      oneGoal: "1 мета",
      insteadOfChaos: "замість хаосу",
    },
    process: {
      title: "Процес співпраці",
      resultLabel: "Результат:",
      steps: [
        { title: "Аналіз потреб і цілей", desc: "Визначаємо пропозицію, аудиторію, джерела трафіку та дію, яку має виконати клієнт.", result: "Стратегія" },
        { title: "Проєктування структури", desc: "Будуємо сценарій продажів: від першого екрана до форми чи контакту.", result: "Структура" },
        { title: "Створення дизайну", desc: "Створюємо сучасний вигляд відповідно до галузі, бренду та очікувань клієнтів.", result: "Дизайн" },
        { title: "Розробка й тестування", desc: "Розробляємо сторінку, перевіряємо швидкість, мобільну версію, форми та коректність роботи.", result: "Готова сторінка" },
        { title: "Публікація та запуск", desc: "Запускаємо лендінг і готуємо його до трафіку з реклами та пошукових систем.", result: "Запуск" },
      ],
    },
    results: {
      eyebrow: "Результати",
      title: "Яких результатів можна досягти",
      description: "Добре спроєктований лендінг змінює показники: більше звернень, ефективніша реклама та швидше повернення інвестицій.",
      items: ["Більше клієнтів з інтернету", "Вища ефективність реклами", "Сильніша презентація пропозиції", "Швидший розвиток бізнесу"],
    },
    packages: {
      eyebrow: "Вибір пакета",
      title: "Оберіть рішення для вашого бізнесу",
      description: "Starter забезпечує швидкий запуск. Pro підходить компаніям, які прагнуть більше звернень, ефективнішої реклами та сильніших продажів.",
      cta: "Переглянути пакети",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Поширені запитання",
      items: [
        { q: "Скільки коштує лендінг?", a: "Ціна залежить від обсягу проєкту, рівня дизайну, текстів і функцій. На головній сторінці можна обрати пакет відповідно до вашої бізнес-мети." },
        { q: "Скільки часу займає розробка?", a: "Простий лендінг можемо підготувати від 7 днів. Складніші проєкти з текстами й підготовкою до рекламних кампаній зазвичай займають від 14 днів." },
        { q: "Сторінка працюватиме на телефоні?", a: "Так. Кожен лендінг проєктуємо mobile-first, адже значна частина трафіку з реклами та соціальних мереж надходить зі смартфонів." },
        { q: "Чи зможу я редагувати сторінку?", a: "Так. Можемо підключити просту систему редагування або залишити сторінку на нашому технічному супроводі." },
        { q: "Лендінг підходить для реклами?", a: "Так. Це одна з його головних переваг: чіткий меседж, одна мета та структура для Google Ads, Facebook Ads і локальних кампаній." },
      ],
      ctaTitle: "Маєте пропозицію, яку хочете продавати ефективніше?",
      ctaDescription: "Створімо лендінг, який веде клієнта прямо до рішення.",
      cta: "Почати проєкт",
    },
  },
  pl: {
    services: "Usługi",
    pageName: "Landing Page",
    hero: {
      title: ["Landing page,", "który sprzedaje", "usługę"],
      description: "Nowoczesna strona zaprojektowana pod konwersję, reklamy i realne wyniki biznesowe.",
      badges: ["start od 7 dni", "pod Google Ads", "mobile-first"],
      cta: "Rozpocznij projekt",
      uplift: "więcej zapytań",
      imageAlt: "Przykład wizualny landing page",
      visualTitle: "Oferta bez rozproszeń",
      visualDescription: "Jeden cel: kontakt od klienta.",
      days: "7 dni",
      daysLabel: "szybki start kampanii",
    },
    definition: {
      eyebrow: "Definicja",
      backgroundWord: "Landing",
      title: "Landing page to system pozyskiwania klientów",
      first: [
        "To nie jest zwykła podstrona. To strona zaprojektowana",
        "w jednym celu: zamienić ruch z reklam",
        "i wyszukiwarki",
        "w realne zapytania od klientów. Landing prowadzi użytkownika",
        "bez rozproszeń: od pierwszego kliknięcia do kontaktu.",
        "",
      ],
      second: [
        "Każdy element — nagłówek, obraz, przycisk — służy",
        "i jest ułożony tak, żeby klient nie miał powodu wychodzić. Bez menu, bez odwrócenia uwagi, bez zbędnych podstron. Tylko",
        "który mierzysz w zapytaniach i sprzedaży.",
      ],
      tags: ["#konwersja", "#Google Ads", "#SEO", "#formularze", "#jednemu celowi", "#wynik"],
      conversionMetric: "więcej konwersji niż zwykła strona firmowa",
      timeMetric: "czas realizacji projektu od briefu",
      timeSuffix: " dni",
      summary: "Projektujemy każdy landing pod jeden cel — żeby klient nie miał powodu wychodzić bez zostawienia kontaktu. Design, teksty i struktura podporządkowane wynikom.",
      cta: "Zamów bezpłatną wycenę",
    },
    audience: {
      eyebrow: "Dla kogo",
      title: "Dla kogo jest landing page?",
      previous: "Poprzednia karta",
      next: "Następna karta",
      cards: [
        { title: "Płacisz za reklamy", desc: "Dla firm które mają ruch z Google lub Facebooka, ale chcą więcej telefonów i formularzy od klientów." },
        { title: "Sprzedajesz jedną usługę", desc: "Dla firm które chcą jasno pokazać konkretną ofertę i poprowadzić klienta prosto do kontaktu." },
        { title: "Masz lokalny biznes", desc: "Dla beauty, medycyny, budowlanki i usług lokalnych, gdzie klient ma szybko zrozumieć co dostaje." },
        { title: "Testujesz nową ofertę", desc: "Dla biznesów które chcą sprawdzić produkt, usługę lub promocję bez budowania dużej strony firmowej." },
      ],
    },
    benefits: {
      eyebrow: "Wynik",
      title: "Co daje landing page?",
      items: ["Więcej zapytań od klientów", "Lepsza skuteczność reklam", "Wyższa konwersja niż zwykła strona", "Jasny przekaz dla użytkownika", "Szybki start sprzedaży lub usług", "Realne wyniki biznesowe"],
    },
    difference: {
      eyebrow: "Bez rozproszeń",
      title: "Dlaczego zwykła strona nie działa tak dobrze?",
      description: "Zwykła strona pokazuje wszystko naraz: menu, blog, ofertę, wiele przycisków i dużo tekstu. Landing page prowadzi klienta jednym scenariuszem: od reklamy do kontaktu.",
      points: ["mniej rozproszeń dla klienta", "jeden jasny cel na stronie", "krótsza droga do formularza"],
      cta: "Sprawdź landing dla swojej oferty",
      imageAlt: "Landing page bez rozproszeń",
      visualTitle: "Oferta bez chaosu",
      visualDescription: "Jeden scenariusz: od reklamy do kontaktu klienta.",
      distractions: "rozproszeń",
      result: "Rezultat",
      shorterPath: "krótsza droga do kontaktu",
      oneGoal: "1 cel",
      insteadOfChaos: "zamiast chaosu",
    },
    process: {
      title: "Proces współpracy",
      resultLabel: "Rezultat:",
      steps: [
        { title: "Analiza potrzeb i celów", desc: "Ustalamy ofertę, odbiorców, źródła ruchu i akcję, którą ma wykonać klient.", result: "Strategia" },
        { title: "Projekt struktury strony", desc: "Układamy scenariusz sprzedaży: od pierwszego ekranu po formularz lub kontakt.", result: "Struktura" },
        { title: "Tworzenie designu", desc: "Budujemy nowoczesny wygląd dopasowany do branży, marki i oczekiwań klientów.", result: "Design" },
        { title: "Wdrożenie i testy", desc: "Kodujemy stronę, sprawdzamy szybkość, mobile, formularze i poprawność działania.", result: "Gotowa strona" },
        { title: "Publikacja i start", desc: "Uruchamiamy landing i przygotowujemy go pod ruch z reklam oraz wyszukiwarki.", result: "Start" },
      ],
    },
    results: {
      eyebrow: "Rezultaty",
      title: "Efekty które możesz osiągnąć",
      description: "Dobrze zaprojektowany landing page to realna zmiana w liczbach — więcej zapytań, lepsze wyniki reklam, szybszy zwrot z inwestycji.",
      items: ["Więcej klientów z internetu", "Większa skuteczność reklam", "Lepsza prezentacja oferty", "Szybszy rozwój biznesu"],
    },
    packages: {
      eyebrow: "Wybór pakietu",
      title: "Wybierz rozwiązanie dopasowane do Twojego biznesu",
      description: "Starter daje szybki start. Pro jest dla firm, które chcą więcej zapytań, lepsze reklamy i mocniejszą sprzedaż.",
      cta: "Zobacz pakiety",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Najczęściej zadawane pytania",
      items: [
        { q: "Ile kosztuje landing page?", a: "Cena zależy od zakresu projektu, poziomu designu, treści i funkcji. Na stronie głównej możesz wybrać pakiet dopasowany do celu biznesowego." },
        { q: "Ile trwa realizacja?", a: "Najprostszy landing możemy przygotować od 7 dni. Bardziej rozbudowane projekty, z treściami i przygotowaniem pod kampanie reklamowe, zwykle trwają od 14 dni." },
        { q: "Czy strona będzie działać na telefonie?", a: "Tak. Każdy landing page projektujemy mobile-first, bo duża część ruchu z reklam i social mediów przychodzi właśnie z telefonu." },
        { q: "Czy mogę później edytować stronę?", a: "Tak. Możemy przygotować prosty system edycji treści albo zostawić stronę pod naszą dalszą obsługą techniczną." },
        { q: "Czy landing page nadaje się pod reklamy?", a: "Tak. To właśnie jedna z głównych zalet landing page: jasny przekaz, jeden cel i struktura przygotowana pod Google Ads, Facebook Ads oraz kampanie lokalne." },
      ],
      ctaTitle: "Masz ofertę, którą chcesz sprzedawać skuteczniej?",
      ctaDescription: "Zbudujmy landing, który prowadzi klienta prosto do decyzji.",
      cta: "Rozpocznij projekt",
    },
  },
};

export function getLandingCopy(locale: string): LandingCopy {
  return landingCopy[locale as AppLocale] ?? landingCopy.en;
}
