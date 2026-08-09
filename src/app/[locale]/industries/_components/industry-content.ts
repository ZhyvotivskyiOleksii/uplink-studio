import type { Metadata } from "next";

export type IndustryKey =
  | "ecommerce"
  | "food"
  | "beauty"
  | "construction"
  | "education"
  | "healthcare"
  | "saas"
  | "finance";

export type SupportedIndustryLocale = "en" | "ru" | "uk" | "pl";

export type IndustryProfile = {
  title: string;
  accent: string;
  description: string;
  heroCardTitle: string;
  heroCardText: string;
  tags: [string, string, string];
  audiences: [string, string, string, string];
  features: [string, string, string, string];
};

export type IndustryUi = {
  back: string;
  eyebrow: string;
  startProject: string;
  discuss: string;
  mobileFirst: string;
  statementLabel: string;
  statementTitle: string;
  statementText: string;
  audienceLabel: string;
  audienceTitle: string;
  audienceText: string;
  benefitsLabel: string;
  benefitsTitle: string;
  benefits: Array<{ title: string; description: string }>;
  modulesLabel: string;
  modulesTitle: string;
  moduleDescription: string;
  processLabel: string;
  processTitle: string;
  process: Array<{ title: string; description: string; result: string }>;
  resultLabel: string;
  resultsTitle: string;
  results: string[];
  faqLabel: string;
  faqTitle: string;
  faq: Array<{ question: string; answer: string }>;
  ctaLabel: string;
  ctaTitle: string;
  ctaText: string;
  result: string;
};

const UI: Record<SupportedIndustryLocale, IndustryUi> = {
  en: {
    back: "Back to industries",
    eyebrow: "Industry digital solution",
    startProject: "Start a project",
    discuss: "Discuss the project",
    mobileFirst: "mobile-first",
    statementLabel: "Business-first approach",
    statementTitle: "NOT JUST A WEBSITE. A CLEAR CUSTOMER JOURNEY.",
    statementText: "We connect positioning, content, SEO, conversion and automation into one coherent system designed around how people actually choose in this industry.",
    audienceLabel: "Who it is for",
    audienceTitle: "BUILT AROUND REAL BUSINESS MODELS",
    audienceText: "The structure adapts to the sales process, customer expectations and operational reality of every company.",
    benefitsLabel: "Business value",
    benefitsTitle: "WHAT THE WEBSITE SHOULD DELIVER",
    benefits: [
      { title: "A clear offer", description: "Visitors understand what you provide, who it is for and why they should choose you." },
      { title: "Mobile conversion", description: "Every important action stays simple and comfortable on a phone." },
      { title: "Search visibility", description: "Technical SEO and useful content create a foundation for organic demand." },
      { title: "Lead automation", description: "Forms, CRM, booking and notifications reduce repetitive manual work." },
      { title: "Trust and proof", description: "Cases, reviews, certificates and numbers answer objections before contact." },
      { title: "Measurable growth", description: "Analytics shows which channels, pages and offers generate business results." },
    ],
    modulesLabel: "What we build",
    modulesTitle: "CORE MODULES FOR {industry}",
    moduleDescription: "Each module is designed as part of one conversion path, not as a disconnected template block.",
    processLabel: "How we work",
    processTitle: "FROM INDUSTRY CONTEXT TO A WORKING PRODUCT",
    process: [
      { title: "Research and goals", description: "We study the offer, audience, competitors and the action a customer must take.", result: "Strategy" },
      { title: "Structure and content", description: "We build the page hierarchy, messages and conversion paths before visual design.", result: "Prototype" },
      { title: "Design and development", description: "We create the visual system, responsive interface and required integrations.", result: "Product" },
      { title: "Launch and growth", description: "We test, connect analytics and prepare the website for SEO and campaigns.", result: "Growth" },
    ],
    resultLabel: "Business outcome",
    resultsTitle: "A WEBSITE THAT WORKS AFTER LAUNCH",
    results: ["More qualified enquiries", "A shorter path to decision", "Stronger organic visibility", "A platform ready to scale"],
    faqLabel: "FAQ",
    faqTitle: "QUESTIONS BEFORE STARTING",
    faq: [
      { question: "Will the website be tailored to our industry?", answer: "Yes. The structure, content priorities, integrations and visual language are built around your audience and sales process." },
      { question: "Can you connect our CRM, booking or catalogue?", answer: "Yes. We plan integrations at the structure stage and connect the tools required for daily operations." },
      { question: "Will the website support SEO and advertising?", answer: "Yes. We prepare technical SEO, analytics and landing paths for organic search, Google Ads and Meta campaigns." },
      { question: "Can the website grow after launch?", answer: "Yes. We use a modular architecture so new pages, languages, services and integrations can be added without rebuilding everything." },
    ],
    ctaLabel: "Your next step",
    ctaTitle: "READY TO TURN YOUR INDUSTRY EXPERTISE INTO A STRONG DIGITAL PRODUCT?",
    ctaText: "Tell us about the business, goals and current bottlenecks. We will propose a clear structure and implementation plan.",
    result: "Result",
  },
  ru: {
    back: "Назад к отраслям",
    eyebrow: "Цифровое решение для отрасли",
    startProject: "Начать проект",
    discuss: "Обсудить проект",
    mobileFirst: "адаптивный",
    statementLabel: "Подход от задач бизнеса",
    statementTitle: "НЕ ПРОСТО САЙТ. ПОНЯТНЫЙ ПУТЬ КЛИЕНТА.",
    statementText: "Мы объединяем позиционирование, контент, SEO, конверсию и автоматизацию в одну систему, построенную вокруг реального выбора клиента в этой отрасли.",
    audienceLabel: "Для кого",
    audienceTitle: "ПОД РЕАЛЬНЫЕ БИЗНЕС-МОДЕЛИ",
    audienceText: "Структура учитывает процесс продажи, ожидания клиентов и ежедневную работу каждой компании.",
    benefitsLabel: "Польза для бизнеса",
    benefitsTitle: "ЧТО ДОЛЖЕН ДАВАТЬ САЙТ",
    benefits: [
      { title: "Понятное предложение", description: "Посетитель сразу понимает, что вы предлагаете, для кого и почему стоит выбрать вас." },
      { title: "Конверсия на мобильном", description: "Все важные действия остаются простыми и удобными на телефоне." },
      { title: "Видимость в поиске", description: "Техническое SEO и полезный контент создают основу органического спроса." },
      { title: "Автоматизация заявок", description: "Формы, CRM, запись и уведомления сокращают повторяющуюся ручную работу." },
      { title: "Доверие и доказательства", description: "Кейсы, отзывы, сертификаты и цифры закрывают возражения до контакта." },
      { title: "Измеримый рост", description: "Аналитика показывает, какие каналы, страницы и предложения дают результат." },
    ],
    modulesLabel: "Что создаём",
    modulesTitle: "КЛЮЧЕВЫЕ МОДУЛИ ДЛЯ {industry}",
    moduleDescription: "Каждый модуль работает внутри единого пути к заявке, а не выглядит отдельным шаблонным блоком.",
    processLabel: "Как работаем",
    processTitle: "ОТ КОНТЕКСТА ОТРАСЛИ ДО РАБОТАЮЩЕГО ПРОДУКТА",
    process: [
      { title: "Исследование и цели", description: "Разбираем предложение, аудиторию, конкурентов и главное действие клиента.", result: "Стратегия" },
      { title: "Структура и контент", description: "До дизайна проектируем иерархию страниц, сообщения и путь к конверсии.", result: "Прототип" },
      { title: "Дизайн и разработка", description: "Создаём визуальную систему, адаптивный интерфейс и необходимые интеграции.", result: "Продукт" },
      { title: "Запуск и рост", description: "Тестируем, подключаем аналитику и готовим сайт к SEO и рекламе.", result: "Рост" },
    ],
    resultLabel: "Результат для бизнеса",
    resultsTitle: "САЙТ, КОТОРЫЙ РАБОТАЕТ ПОСЛЕ ЗАПУСКА",
    results: ["Больше целевых обращений", "Короче путь к решению", "Сильнее позиции в поиске", "Готовность к масштабированию"],
    faqLabel: "FAQ",
    faqTitle: "ВОПРОСЫ ПЕРЕД СТАРТОМ",
    faq: [
      { question: "Сайт будет адаптирован именно под нашу отрасль?", answer: "Да. Структура, приоритеты контента, интеграции и визуальный язык строятся вокруг вашей аудитории и процесса продажи." },
      { question: "Можно подключить CRM, запись или каталог?", answer: "Да. Мы планируем интеграции на этапе структуры и подключаем инструменты, необходимые в ежедневной работе." },
      { question: "Сайт будет готов к SEO и рекламе?", answer: "Да. Мы настраиваем техническую основу SEO, аналитику и посадочные пути для поиска, Google Ads и Meta." },
      { question: "Можно развивать сайт после запуска?", answer: "Да. Модульная архитектура позволяет добавлять страницы, языки, услуги и интеграции без полной переделки." },
    ],
    ctaLabel: "Следующий шаг",
    ctaTitle: "ГОТОВЫ ПРЕВРАТИТЬ ОТРАСЛЕВУЮ ЭКСПЕРТИЗУ В СИЛЬНЫЙ ЦИФРОВОЙ ПРОДУКТ?",
    ctaText: "Расскажите о бизнесе, целях и текущих ограничениях. Мы предложим понятную структуру и план реализации.",
    result: "Результат",
  },
  uk: {
    back: "Назад до галузей",
    eyebrow: "Цифрове рішення для галузі",
    startProject: "Почати проєкт",
    discuss: "Обговорити проєкт",
    mobileFirst: "адаптивний",
    statementLabel: "Підхід від завдань бізнесу",
    statementTitle: "НЕ ПРОСТО САЙТ. ЗРОЗУМІЛИЙ ШЛЯХ КЛІЄНТА.",
    statementText: "Ми поєднуємо позиціонування, контент, SEO, конверсію та автоматизацію в одну систему, побудовану навколо реального вибору клієнта в цій галузі.",
    audienceLabel: "Для кого",
    audienceTitle: "ПІД РЕАЛЬНІ БІЗНЕС-МОДЕЛІ",
    audienceText: "Структура враховує процес продажу, очікування клієнтів і щоденну роботу кожної компанії.",
    benefitsLabel: "Користь для бізнесу",
    benefitsTitle: "ЩО МАЄ ДАВАТИ САЙТ",
    benefits: [
      { title: "Зрозуміла пропозиція", description: "Відвідувач одразу розуміє, що ви пропонуєте, для кого і чому варто обрати вас." },
      { title: "Конверсія на мобільному", description: "Усі важливі дії залишаються простими та зручними на телефоні." },
      { title: "Видимість у пошуку", description: "Технічне SEO й корисний контент створюють основу органічного попиту." },
      { title: "Автоматизація заявок", description: "Форми, CRM, запис і сповіщення скорочують повторювану ручну роботу." },
      { title: "Довіра та докази", description: "Кейси, відгуки, сертифікати й цифри закривають заперечення до контакту." },
      { title: "Вимірюване зростання", description: "Аналітика показує, які канали, сторінки та пропозиції дають результат." },
    ],
    modulesLabel: "Що створюємо",
    modulesTitle: "КЛЮЧОВІ МОДУЛІ ДЛЯ {industry}",
    moduleDescription: "Кожен модуль працює всередині єдиного шляху до заявки, а не виглядає окремим шаблонним блоком.",
    processLabel: "Як працюємо",
    processTitle: "ВІД КОНТЕКСТУ ГАЛУЗІ ДО ПРАЦЮЮЧОГО ПРОДУКТУ",
    process: [
      { title: "Дослідження та цілі", description: "Розбираємо пропозицію, аудиторію, конкурентів і головну дію клієнта.", result: "Стратегія" },
      { title: "Структура та контент", description: "До дизайну проєктуємо ієрархію сторінок, повідомлення та шлях до конверсії.", result: "Прототип" },
      { title: "Дизайн і розробка", description: "Створюємо візуальну систему, адаптивний інтерфейс і потрібні інтеграції.", result: "Продукт" },
      { title: "Запуск і зростання", description: "Тестуємо, підключаємо аналітику та готуємо сайт до SEO й реклами.", result: "Зростання" },
    ],
    resultLabel: "Результат для бізнесу",
    resultsTitle: "САЙТ, ЯКИЙ ПРАЦЮЄ ПІСЛЯ ЗАПУСКУ",
    results: ["Більше цільових звернень", "Коротший шлях до рішення", "Сильніші позиції в пошуку", "Готовність до масштабування"],
    faqLabel: "FAQ",
    faqTitle: "ЗАПИТАННЯ ПЕРЕД СТАРТОМ",
    faq: [
      { question: "Сайт буде адаптований саме під нашу галузь?", answer: "Так. Структура, пріоритети контенту, інтеграції та візуальна мова будуються навколо вашої аудиторії й процесу продажу." },
      { question: "Можна підключити CRM, запис або каталог?", answer: "Так. Ми плануємо інтеграції на етапі структури та підключаємо інструменти, потрібні в щоденній роботі." },
      { question: "Сайт буде готовий до SEO та реклами?", answer: "Так. Ми налаштовуємо технічну основу SEO, аналітику й посадкові шляхи для пошуку, Google Ads і Meta." },
      { question: "Можна розвивати сайт після запуску?", answer: "Так. Модульна архітектура дозволяє додавати сторінки, мови, послуги й інтеграції без повної перебудови." },
    ],
    ctaLabel: "Наступний крок",
    ctaTitle: "ГОТОВІ ПЕРЕТВОРИТИ ГАЛУЗЕВУ ЕКСПЕРТИЗУ НА СИЛЬНИЙ ЦИФРОВИЙ ПРОДУКТ?",
    ctaText: "Розкажіть про бізнес, цілі й поточні обмеження. Ми запропонуємо зрозумілу структуру та план реалізації.",
    result: "Результат",
  },
  pl: {
    back: "Wróć do branż",
    eyebrow: "Cyfrowe rozwiązanie dla branży",
    startProject: "Rozpocznij projekt",
    discuss: "Omów projekt",
    mobileFirst: "mobile-first",
    statementLabel: "Podejście od celów biznesu",
    statementTitle: "NIE TYLKO STRONA. JASNA ŚCIEŻKA KLIENTA.",
    statementText: "Łączymy pozycjonowanie marki, treści, SEO, konwersję i automatyzację w jeden system oparty na tym, jak klienci naprawdę wybierają w tej branży.",
    audienceLabel: "Dla kogo",
    audienceTitle: "DLA PRAWDZIWYCH MODELI BIZNESOWYCH",
    audienceText: "Struktura uwzględnia proces sprzedaży, oczekiwania klientów i codzienną pracę każdej firmy.",
    benefitsLabel: "Wartość dla biznesu",
    benefitsTitle: "CO POWINNA DAWAĆ STRONA",
    benefits: [
      { title: "Jasna oferta", description: "Odbiorca od razu rozumie, co oferujesz, dla kogo i dlaczego warto wybrać Twoją firmę." },
      { title: "Konwersja mobilna", description: "Każda ważna akcja pozostaje prosta i wygodna na telefonie." },
      { title: "Widoczność w wyszukiwarce", description: "Techniczne SEO i przydatne treści budują podstawę popytu organicznego." },
      { title: "Automatyzacja zapytań", description: "Formularze, CRM, rezerwacje i powiadomienia ograniczają ręczną pracę." },
      { title: "Zaufanie i dowody", description: "Realizacje, opinie, certyfikaty i liczby odpowiadają na obiekcje przed kontaktem." },
      { title: "Mierzalny wzrost", description: "Analityka pokazuje, które kanały, strony i oferty przynoszą wyniki." },
    ],
    modulesLabel: "Co budujemy",
    modulesTitle: "KLUCZOWE MODUŁY DLA {industry}",
    moduleDescription: "Każdy moduł działa wewnątrz jednej ścieżki do zapytania, zamiast być przypadkowym blokiem szablonu.",
    processLabel: "Jak pracujemy",
    processTitle: "OD KONTEKSTU BRANŻY DO DZIAŁAJĄCEGO PRODUKTU",
    process: [
      { title: "Badanie i cele", description: "Analizujemy ofertę, odbiorców, konkurencję i najważniejszą akcję klienta.", result: "Strategia" },
      { title: "Struktura i treści", description: "Przed projektowaniem warstwy wizualnej układamy hierarchię stron, komunikaty i ścieżki konwersji.", result: "Prototyp" },
      { title: "Projekt i wdrożenie", description: "Tworzymy system wizualny, responsywny interfejs i potrzebne integracje.", result: "Produkt" },
      { title: "Start i rozwój", description: "Testujemy, podłączamy analitykę oraz przygotowujemy stronę pod SEO i kampanie.", result: "Wzrost" },
    ],
    resultLabel: "Wynik biznesowy",
    resultsTitle: "STRONA, KTÓRA PRACUJE PO PUBLIKACJI",
    results: ["Więcej jakościowych zapytań", "Krótsza droga do decyzji", "Lepsza widoczność organiczna", "Platforma gotowa do skalowania"],
    faqLabel: "FAQ",
    faqTitle: "PYTANIA PRZED STARTEM",
    faq: [
      { question: "Czy strona będzie dopasowana do naszej branży?", answer: "Tak. Struktura, priorytety treści, integracje i język wizualny powstają wokół odbiorców oraz procesu sprzedaży." },
      { question: "Czy możecie podłączyć CRM, rezerwacje lub katalog?", answer: "Tak. Integracje planujemy już na etapie struktury i łączymy narzędzia potrzebne w codziennej pracy." },
      { question: "Czy strona będzie gotowa pod SEO i reklamę?", answer: "Tak. Przygotowujemy techniczne SEO, analitykę i ścieżki docelowe dla wyszukiwarki, Google Ads oraz Meta." },
      { question: "Czy stronę można rozwijać po starcie?", answer: "Tak. Modułowa architektura pozwala dodawać strony, języki, usługi i integracje bez przebudowy od zera." },
    ],
    ctaLabel: "Następny krok",
    ctaTitle: "GOTOWI ZMIENIĆ EKSPERTYZĘ BRANŻOWĄ W MOCNY PRODUKT CYFROWY?",
    ctaText: "Opowiedz nam o firmie, celach i obecnych ograniczeniach. Zaproponujemy jasną strukturę oraz plan realizacji.",
    result: "Rezultat",
  },
};

const PROFILES: Record<SupportedIndustryLocale, Record<IndustryKey, IndustryProfile>> = {
  en: {
    ecommerce: {
      title: "E-commerce",
      accent: "FROM PRODUCT TO REPEAT PURCHASE",
      description: "Conversion-focused online stores with a clear catalogue, fast checkout, payments, analytics and automation built around how customers actually buy.",
      heroCardTitle: "A shorter path to purchase",
      heroCardText: "Product discovery, trust and checkout in one coherent flow.",
      tags: ["#conversion UX", "#checkout", "#integrations"],
      audiences: ["DTC and lifestyle brands", "B2B product catalogues", "Retailers moving online", "Subscription businesses"],
      features: ["Product catalogue", "Smart filters and search", "Payments and checkout", "Stock and CRM integrations"],
    },
    food: {
      title: "Food & HoReCa",
      accent: "FROM FIRST LOOK TO BOOKING",
      description: "Websites for restaurants, hotels and food brands that turn atmosphere, menu and location into reservations, orders and direct customer relationships.",
      heroCardTitle: "An appetite that leads to action",
      heroCardText: "Visual storytelling, menu and booking without unnecessary steps.",
      tags: ["#online booking", "#menu UX", "#local SEO"],
      audiences: ["Restaurants and cafés", "Hotels and hospitality", "Catering companies", "Food and beverage brands"],
      features: ["Interactive menu", "Table or room booking", "Local SEO pages", "Delivery integrations"],
    },
    beauty: {
      title: "Beauty & Wellness",
      accent: "FROM DISCOVERY TO APPOINTMENT",
      description: "Premium websites for salons, clinics and wellness brands that build trust, present treatments clearly and make booking effortless.",
      heroCardTitle: "Beauty supported by clarity",
      heroCardText: "Treatments, specialists, proof and appointment in one experience.",
      tags: ["#online booking", "#treatment pages", "#trust"],
      audiences: ["Beauty salons", "Aesthetic clinics", "Wellness studios", "Cosmetics brands"],
      features: ["Treatment catalogue", "Specialist profiles", "Online appointments", "Before-and-after gallery"],
    },
    construction: {
      title: "Construction & Real Estate",
      accent: "FROM PROJECT TO QUALIFIED LEAD",
      description: "Credible digital platforms for developers, builders and property experts that explain complex offers and convert research into serious enquiries.",
      heroCardTitle: "Projects clients can understand",
      heroCardText: "Clear presentation, proof, locations and a direct route to contact.",
      tags: ["#project portfolio", "#lead generation", "#local SEO"],
      audiences: ["Property developers", "Construction companies", "Architectural studios", "Real estate agencies"],
      features: ["Project catalogue", "Interactive locations", "Case studies", "Lead qualification forms"],
    },
    education: {
      title: "Education",
      accent: "FROM KNOWLEDGE TO ENROLMENT",
      description: "Websites and learning platforms that make programmes easy to compare, demonstrate outcomes and move candidates confidently toward enrolment.",
      heroCardTitle: "A clear route to learning",
      heroCardText: "Programme, outcomes, educators and enrolment without confusion.",
      tags: ["#course catalogue", "#enrolment", "#LMS"],
      audiences: ["Private schools", "Online academies", "Training companies", "Universities and programmes"],
      features: ["Course catalogue", "Application flow", "Student portal", "LMS and payment integrations"],
    },
    healthcare: {
      title: "Healthcare",
      accent: "FROM TRUST TO APPOINTMENT",
      description: "Accessible and secure websites for clinics and medical services that explain care clearly, build confidence and simplify appointment booking.",
      heroCardTitle: "Care begins with clarity",
      heroCardText: "Services, doctors, trust and booking designed around the patient.",
      tags: ["#patient UX", "#booking", "#data security"],
      audiences: ["Private clinics", "Dental practices", "Diagnostic centres", "Health-tech services"],
      features: ["Medical service pages", "Doctor profiles", "Secure booking", "Patient system integrations"],
    },
    saas: {
      title: "IT & SaaS",
      accent: "FROM PRODUCT IDEA TO ACTIVE USERS",
      description: "Marketing websites and product interfaces for technology companies that explain value quickly, support acquisition and scale with the product.",
      heroCardTitle: "Complex product. Clear value.",
      heroCardText: "Positioning, demos, onboarding and conversion in one system.",
      tags: ["#product design", "#SaaS growth", "#onboarding"],
      audiences: ["Early-stage startups", "B2B SaaS companies", "Technology providers", "Internal product teams"],
      features: ["Product marketing site", "Interactive demo", "User onboarding", "Dashboard and API integrations"],
    },
    finance: {
      title: "Finance & Consulting",
      accent: "FROM EXPERTISE TO CONFIDENT ENQUIRY",
      description: "Authoritative websites for financial and advisory businesses that communicate expertise, protect trust and turn complex services into clear decisions.",
      heroCardTitle: "Confidence before contact",
      heroCardText: "Expertise, services and proof presented with absolute clarity.",
      tags: ["#authority", "#lead quality", "#secure UX"],
      audiences: ["Consulting firms", "Financial advisors", "Accounting companies", "Investment and fintech brands"],
      features: ["Service architecture", "Expert profiles", "Insights and reports", "Secure enquiry flows"],
    },
  },
  ru: {
    ecommerce: {
      title: "Интернет-магазины",
      accent: "КОТОРЫЕ ПРОДАЮТ",
      description: "Конверсионные интернет-магазины с понятным каталогом, быстрым оформлением, платежами, аналитикой и автоматизацией под реальное поведение покупателей.",
      heroCardTitle: "Короче путь к покупке",
      heroCardText: "Поиск товара, доверие и checkout в одном понятном сценарии.",
      tags: ["#UX конверсии", "#checkout", "#интеграции"],
      audiences: ["DTC и lifestyle-бренды", "B2B-каталоги товаров", "Ритейл с выходом онлайн", "Подписочные продукты"],
      features: ["Каталог товаров", "Умные фильтры и поиск", "Платежи и checkout", "Интеграции склада и CRM"],
    },
    food: {
      title: "Food & HoReCa",
      accent: "ОТ ПЕРВОГО ВЗГЛЯДА ДО БРОНИ",
      description: "Сайты для ресторанов, отелей и food-брендов, которые превращают атмосферу, меню и локацию в бронирования, заказы и прямой контакт.",
      heroCardTitle: "Аппетит, который ведёт к действию",
      heroCardText: "Визуальная подача, меню и бронь без лишних шагов.",
      tags: ["#онлайн-бронирование", "#UX меню", "#локальное SEO"],
      audiences: ["Рестораны и кафе", "Отели и HoReCa", "Кейтеринговые компании", "Бренды еды и напитков"],
      features: ["Интерактивное меню", "Бронь столов или номеров", "Страницы локального SEO", "Интеграции доставки"],
    },
    beauty: {
      title: "Красота и здоровье",
      accent: "ОТ ЗНАКОМСТВА ДО ЗАПИСИ",
      description: "Премиальные сайты для салонов, клиник и wellness-брендов, которые создают доверие, понятно показывают процедуры и упрощают запись.",
      heroCardTitle: "Красота, подкреплённая ясностью",
      heroCardText: "Процедуры, специалисты, доказательства и запись в одном опыте.",
      tags: ["#онлайн-запись", "#страницы процедур", "#доверие"],
      audiences: ["Салоны красоты", "Эстетические клиники", "Wellness-студии", "Косметические бренды"],
      features: ["Каталог процедур", "Профили специалистов", "Онлайн-запись", "Галерея до и после"],
    },
    construction: {
      title: "Строительство и недвижимость",
      accent: "ОТ ПРОЕКТА ДО ЦЕЛЕВОЙ ЗАЯВКИ",
      description: "Убедительные цифровые платформы для девелоперов, строителей и экспертов недвижимости, которые объясняют сложное предложение и приводят серьёзные обращения.",
      heroCardTitle: "Проекты, которые легко понять",
      heroCardText: "Понятная презентация, доказательства, локации и прямой путь к контакту.",
      tags: ["#портфолио проектов", "#лидогенерация", "#локальное SEO"],
      audiences: ["Девелоперы", "Строительные компании", "Архитектурные студии", "Агентства недвижимости"],
      features: ["Каталог объектов", "Интерактивные локации", "Кейсы проектов", "Формы квалификации заявок"],
    },
    education: {
      title: "Образование",
      accent: "ОТ ЗНАНИЙ ДО ЗАЧИСЛЕНИЯ",
      description: "Сайты и учебные платформы, которые помогают сравнить программы, увидеть результаты и уверенно перейти к подаче заявки.",
      heroCardTitle: "Понятный путь к обучению",
      heroCardText: "Программа, результаты, преподаватели и поступление без путаницы.",
      tags: ["#каталог курсов", "#зачисление", "#LMS"],
      audiences: ["Частные школы", "Онлайн-академии", "Учебные компании", "Университетские программы"],
      features: ["Каталог курсов", "Сценарий поступления", "Кабинет студента", "Интеграции LMS и платежей"],
    },
    healthcare: {
      title: "Медицина",
      accent: "ОТ ДОВЕРИЯ ДО ЗАПИСИ",
      description: "Доступные и безопасные сайты для клиник и медицинских сервисов, которые понятно объясняют лечение, создают уверенность и упрощают запись.",
      heroCardTitle: "Забота начинается с ясности",
      heroCardText: "Услуги, врачи, доверие и запись вокруг потребностей пациента.",
      tags: ["#UX пациента", "#запись", "#защита данных"],
      audiences: ["Частные клиники", "Стоматологии", "Диагностические центры", "Health-tech сервисы"],
      features: ["Страницы медицинских услуг", "Профили врачей", "Безопасная запись", "Интеграции медицинских систем"],
    },
    saas: {
      title: "IT & SaaS",
      accent: "ОТ ИДЕИ ПРОДУКТА ДО АКТИВНЫХ ПОЛЬЗОВАТЕЛЕЙ",
      description: "Маркетинговые сайты и продуктовые интерфейсы для технологических компаний, которые быстро объясняют ценность, помогают привлечению и растут вместе с продуктом.",
      heroCardTitle: "Сложный продукт. Понятная ценность.",
      heroCardText: "Позиционирование, демо, onboarding и конверсия в одной системе.",
      tags: ["#продуктовый дизайн", "#рост SaaS", "#onboarding"],
      audiences: ["Стартапы на ранней стадии", "B2B SaaS-компании", "Технологические провайдеры", "Внутренние продуктовые команды"],
      features: ["Маркетинговый сайт продукта", "Интерактивное демо", "Onboarding пользователей", "Dashboard и API-интеграции"],
    },
    finance: {
      title: "Финансы и консалтинг",
      accent: "ОТ ЭКСПЕРТНОСТИ ДО УВЕРЕННОЙ ЗАЯВКИ",
      description: "Авторитетные сайты для финансовых и консалтинговых компаний, которые передают экспертизу, укрепляют доверие и превращают сложные услуги в понятный выбор.",
      heroCardTitle: "Уверенность ещё до контакта",
      heroCardText: "Экспертиза, услуги и доказательства с абсолютной ясностью.",
      tags: ["#авторитет", "#качество лидов", "#безопасный UX"],
      audiences: ["Консалтинговые компании", "Финансовые советники", "Бухгалтерские компании", "Инвестиционные и fintech-бренды"],
      features: ["Архитектура услуг", "Профили экспертов", "Исследования и отчёты", "Безопасные формы обращения"],
    },
  },
  uk: {
    ecommerce: {
      title: "Інтернет-магазини",
      accent: "ВІД ТОВАРУ ДО ПОВТОРНОЇ ПОКУПКИ",
      description: "Конверсійні інтернет-магазини зі зрозумілим каталогом, швидким оформленням, платежами, аналітикою й автоматизацією під реальну поведінку покупців.",
      heroCardTitle: "Коротший шлях до покупки",
      heroCardText: "Пошук товару, довіра та checkout в одному зрозумілому сценарії.",
      tags: ["#UX конверсії", "#checkout", "#інтеграції"],
      audiences: ["DTC та lifestyle-бренди", "B2B-каталоги товарів", "Ритейл із виходом онлайн", "Підписні продукти"],
      features: ["Каталог товарів", "Розумні фільтри та пошук", "Платежі й checkout", "Інтеграції складу та CRM"],
    },
    food: {
      title: "Food & HoReCa",
      accent: "ВІД ПЕРШОГО ПОГЛЯДУ ДО БРОНЮВАННЯ",
      description: "Сайти для ресторанів, готелів і food-брендів, які перетворюють атмосферу, меню та локацію на бронювання, замовлення й прямий контакт.",
      heroCardTitle: "Апетит, що веде до дії",
      heroCardText: "Візуальна подача, меню та бронювання без зайвих кроків.",
      tags: ["#онлайн-бронювання", "#UX меню", "#локальне SEO"],
      audiences: ["Ресторани й кафе", "Готелі та HoReCa", "Кейтерингові компанії", "Бренди їжі та напоїв"],
      features: ["Інтерактивне меню", "Бронювання столів або номерів", "Сторінки локального SEO", "Інтеграції доставки"],
    },
    beauty: {
      title: "Краса і здоров'я",
      accent: "ВІД ЗНАЙОМСТВА ДО ЗАПИСУ",
      description: "Преміальні сайти для салонів, клінік і wellness-брендів, які створюють довіру, зрозуміло показують процедури та спрощують запис.",
      heroCardTitle: "Краса, підкріплена ясністю",
      heroCardText: "Процедури, фахівці, докази й запис в одному досвіді.",
      tags: ["#онлайн-запис", "#сторінки процедур", "#довіра"],
      audiences: ["Салони краси", "Естетичні клініки", "Wellness-студії", "Косметичні бренди"],
      features: ["Каталог процедур", "Профілі фахівців", "Онлайн-запис", "Галерея до і після"],
    },
    construction: {
      title: "Будівництво та нерухомість",
      accent: "ВІД ПРОЄКТУ ДО ЦІЛЬОВОЇ ЗАЯВКИ",
      description: "Переконливі цифрові платформи для девелоперів, будівельників та експертів нерухомості, які пояснюють складну пропозицію й приводять серйозні звернення.",
      heroCardTitle: "Проєкти, які легко зрозуміти",
      heroCardText: "Зрозуміла презентація, докази, локації та прямий шлях до контакту.",
      tags: ["#портфоліо проєктів", "#лідогенерація", "#локальне SEO"],
      audiences: ["Девелопери", "Будівельні компанії", "Архітектурні студії", "Агентства нерухомості"],
      features: ["Каталог об'єктів", "Інтерактивні локації", "Кейси проєктів", "Форми кваліфікації заявок"],
    },
    education: {
      title: "Освіта",
      accent: "ВІД ЗНАНЬ ДО ЗАРАХУВАННЯ",
      description: "Сайти й навчальні платформи, які допомагають порівняти програми, побачити результати та впевнено перейти до подання заявки.",
      heroCardTitle: "Зрозумілий шлях до навчання",
      heroCardText: "Програма, результати, викладачі та вступ без плутанини.",
      tags: ["#каталог курсів", "#зарахування", "#LMS"],
      audiences: ["Приватні школи", "Онлайн-академії", "Навчальні компанії", "Університетські програми"],
      features: ["Каталог курсів", "Сценарій вступу", "Кабінет студента", "Інтеграції LMS і платежів"],
    },
    healthcare: {
      title: "Медицина",
      accent: "ВІД ДОВІРИ ДО ЗАПИСУ",
      description: "Доступні й безпечні сайти для клінік і медичних сервісів, які зрозуміло пояснюють лікування, створюють упевненість та спрощують запис.",
      heroCardTitle: "Турбота починається з ясності",
      heroCardText: "Послуги, лікарі, довіра й запис навколо потреб пацієнта.",
      tags: ["#UX пацієнта", "#запис", "#захист даних"],
      audiences: ["Приватні клініки", "Стоматології", "Діагностичні центри", "Health-tech сервіси"],
      features: ["Сторінки медичних послуг", "Профілі лікарів", "Безпечний запис", "Інтеграції медичних систем"],
    },
    saas: {
      title: "IT & SaaS",
      accent: "ВІД ІДЕЇ ПРОДУКТУ ДО АКТИВНИХ КОРИСТУВАЧІВ",
      description: "Маркетингові сайти й продуктові інтерфейси для технологічних компаній, які швидко пояснюють цінність, допомагають залученню та ростуть разом із продуктом.",
      heroCardTitle: "Складний продукт. Зрозуміла цінність.",
      heroCardText: "Позиціонування, демо, onboarding і конверсія в одній системі.",
      tags: ["#продуктовий дизайн", "#зростання SaaS", "#onboarding"],
      audiences: ["Стартапи на ранній стадії", "B2B SaaS-компанії", "Технологічні провайдери", "Внутрішні продуктові команди"],
      features: ["Маркетинговий сайт продукту", "Інтерактивне демо", "Onboarding користувачів", "Dashboard і API-інтеграції"],
    },
    finance: {
      title: "Фінанси та консалтинг",
      accent: "ВІД ЕКСПЕРТНОСТІ ДО ВПЕВНЕНОЇ ЗАЯВКИ",
      description: "Авторитетні сайти для фінансових і консалтингових компаній, які передають експертизу, зміцнюють довіру та перетворюють складні послуги на зрозумілий вибір.",
      heroCardTitle: "Упевненість ще до контакту",
      heroCardText: "Експертиза, послуги та докази з абсолютною ясністю.",
      tags: ["#авторитет", "#якість лідів", "#безпечний UX"],
      audiences: ["Консалтингові компанії", "Фінансові радники", "Бухгалтерські компанії", "Інвестиційні та fintech-бренди"],
      features: ["Архітектура послуг", "Профілі експертів", "Дослідження та звіти", "Безпечні форми звернення"],
    },
  },
  pl: {
    ecommerce: {
      title: "Sklepy internetowe",
      accent: "OD PRODUKTU DO KOLEJNEGO ZAKUPU",
      description: "Sklepy nastawione na konwersję: czytelny katalog, szybka finalizacja zakupu, płatności, analityka i automatyzacja dopasowane do sposobu, w jaki kupują klienci.",
      heroCardTitle: "Krótsza droga do zakupu",
      heroCardText: "Odkrywanie produktów, zaufanie i zakup w jednym spójnym procesie.",
      tags: ["#UX konwersji", "#zakup", "#integracje"],
      audiences: ["Marki DTC i lifestyle", "Katalogi produktowe B2B", "Retail wchodzący online", "Biznesy subskrypcyjne"],
      features: ["Katalog produktów", "Inteligentne filtry i wyszukiwarka", "Płatności i finalizacja zakupu", "Integracje magazynu i CRM"],
    },
    food: {
      title: "Food & HoReCa",
      accent: "OD PIERWSZEGO WRAŻENIA DO REZERWACJI",
      description: "Strony dla restauracji, hoteli i marek food, które zamieniają atmosferę, menu i lokalizację w rezerwacje, zamówienia oraz bezpośrednie relacje.",
      heroCardTitle: "Apetyt, który prowadzi do działania",
      heroCardText: "Obraz, menu i rezerwacja bez zbędnych kroków.",
      tags: ["#rezerwacje online", "#UX menu", "#lokalne SEO"],
      audiences: ["Restauracje i kawiarnie", "Hotele i hospitality", "Firmy cateringowe", "Marki spożywcze i napojowe"],
      features: ["Interaktywne menu", "Rezerwacja stolika lub pokoju", "Strony pod lokalne SEO", "Integracje dostaw"],
    },
    beauty: {
      title: "Beauty & Wellness",
      accent: "OD ODKRYCIA DO WIZYTY",
      description: "Premium strony dla salonów, klinik i marek wellness, które budują zaufanie, jasno prezentują zabiegi i maksymalnie ułatwiają rezerwację.",
      heroCardTitle: "Piękno wsparte przejrzystością",
      heroCardText: "Zabiegi, specjaliści, dowody i rezerwacja w jednym doświadczeniu.",
      tags: ["#rezerwacje online", "#strony zabiegów", "#zaufanie"],
      audiences: ["Salony beauty", "Kliniki estetyczne", "Studia wellness", "Marki kosmetyczne"],
      features: ["Katalog zabiegów", "Profile specjalistów", "Rezerwacja online", "Galeria przed i po"],
    },
    construction: {
      title: "Budownictwo i nieruchomości",
      accent: "OD PROJEKTU DO WARTOŚCIOWEGO LEADA",
      description: "Wiarygodne platformy dla deweloperów, firm budowlanych i ekspertów nieruchomości, które wyjaśniają złożoną ofertę i generują poważne zapytania.",
      heroCardTitle: "Projekty, które łatwo zrozumieć",
      heroCardText: "Czytelna prezentacja, dowody, lokalizacje i prosta droga do kontaktu.",
      tags: ["#portfolio projektów", "#pozyskiwanie leadów", "#lokalne SEO"],
      audiences: ["Deweloperzy", "Firmy budowlane", "Studia architektoniczne", "Agencje nieruchomości"],
      features: ["Katalog inwestycji", "Interaktywne lokalizacje", "Realizacje", "Formularze kwalifikacji leadów"],
    },
    education: {
      title: "Edukacja",
      accent: "OD WIEDZY DO ZAPISU",
      description: "Strony i platformy edukacyjne, które ułatwiają porównanie programów, pokazują rezultaty i pewnie prowadzą kandydata do zapisu.",
      heroCardTitle: "Jasna droga do nauki",
      heroCardText: "Program, efekty, prowadzący i zapis bez chaosu.",
      tags: ["#katalog kursów", "#zapisy", "#LMS"],
      audiences: ["Szkoły prywatne", "Akademie online", "Firmy szkoleniowe", "Programy uczelniane"],
      features: ["Katalog kursów", "Proces aplikacji", "Panel studenta", "Integracje LMS i płatności"],
    },
    healthcare: {
      title: "Medycyna",
      accent: "OD ZAUFANIA DO WIZYTY",
      description: "Dostępne i bezpieczne strony dla klinik oraz usług medycznych, które jasno opisują opiekę, budują pewność i upraszczają rezerwację wizyty.",
      heroCardTitle: "Opieka zaczyna się od jasności",
      heroCardText: "Usługi, lekarze, zaufanie i rezerwacja zaprojektowane wokół pacjenta.",
      tags: ["#UX pacjenta", "#rezerwacje", "#bezpieczeństwo danych"],
      audiences: ["Prywatne kliniki", "Gabinety stomatologiczne", "Centra diagnostyczne", "Usługi health-tech"],
      features: ["Strony usług medycznych", "Profile lekarzy", "Bezpieczna rezerwacja", "Integracje systemów medycznych"],
    },
    saas: {
      title: "IT & SaaS",
      accent: "OD POMYSŁU DO AKTYWNYCH UŻYTKOWNIKÓW",
      description: "Strony marketingowe i interfejsy produktowe dla firm technologicznych, które szybko tłumaczą wartość, wspierają pozyskanie i skalują się razem z produktem.",
      heroCardTitle: "Złożony produkt. Jasna wartość.",
      heroCardText: "Pozycjonowanie, demo, wdrożenie użytkownika i konwersja w jednym systemie.",
      tags: ["#projekt produktu", "#wzrost SaaS", "#wdrożenie użytkownika"],
      audiences: ["Startupy early-stage", "Firmy B2B SaaS", "Dostawcy technologii", "Wewnętrzne zespoły produktowe"],
      features: ["Marketingowa strona produktu", "Interaktywne demo", "Wdrożenie użytkowników", "Panel i integracje API"],
    },
    finance: {
      title: "Finanse i consulting",
      accent: "OD EKSPERTYZY DO PEWNEGO ZAPYTANIA",
      description: "Autorytatywne strony dla firm finansowych i doradczych, które komunikują ekspertyzę, chronią zaufanie i zamieniają złożone usługi w jasne decyzje.",
      heroCardTitle: "Pewność jeszcze przed kontaktem",
      heroCardText: "Ekspertyza, usługi i dowody przedstawione z pełną przejrzystością.",
      tags: ["#autorytet", "#jakość leadów", "#bezpieczny UX"],
      audiences: ["Firmy consultingowe", "Doradcy finansowi", "Biura rachunkowe", "Marki inwestycyjne i fintech"],
      features: ["Architektura usług", "Profile ekspertów", "Raporty i wnioski", "Bezpieczne formularze kontaktu"],
    },
  },
};

function resolveLocale(locale: string): SupportedIndustryLocale {
  return locale === "ru" || locale === "uk" || locale === "pl" ? locale : "en";
}

export function getIndustryProfile(locale: string, industry: IndustryKey): IndustryProfile {
  return PROFILES[resolveLocale(locale)][industry];
}

export function getIndustryUi(locale: string): IndustryUi {
  return UI[resolveLocale(locale)];
}

export function fillIndustry(template: string, industry: string): string {
  return template.replace("{industry}", industry);
}

export function getIndustryMetadata(
  locale: string,
  industry: IndustryKey,
  slug: string,
): Metadata {
  const profile = getIndustryProfile(locale, industry);
  const canonical = `/${locale}/industries/${slug}`;

  return {
    title: `${profile.title} — Uplink Studio`,
    description: profile.description,
    alternates: {
      canonical,
      languages: {
        en: `/en/industries/${slug}`,
        ru: `/ru/industries/${slug}`,
        uk: `/uk/industries/${slug}`,
        pl: `/pl/industries/${slug}`,
        "x-default": `/en/industries/${slug}`,
      },
    },
    openGraph: {
      title: `${profile.title} — Uplink Studio`,
      description: profile.description,
      images: [INDUSTRY_SEO_IMAGES[industry]],
    },
  };
}

const INDUSTRY_SEO_IMAGES: Record<IndustryKey, string> = {
  ecommerce: "/image/industries/ecommerce.webp",
  food: "/image/industries/food.webp",
  beauty: "/image/industries/beauty.webp",
  construction: "/image/industries/construction.webp",
  education: "/image/industries/education.webp",
  healthcare: "/image/industries/healthcare.webp",
  saas: "/image/industries/saas.webp",
  finance: "/image/industries/finance.webp",
};
