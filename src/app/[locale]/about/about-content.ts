import type { AppLocale } from "@/i18n/routing";

export type AboutContent = {
  metadataTitle: string;
  metadataDescription: string;
  metadataKeywords: string[];
  imageAlt: string;
  eyebrow: string;
  heroTop: string;
  heroAccent: string;
  heroBottom: string;
  heroDescription: string;
  heroTags: string[];
  primaryCta: string;
  secondaryCta: string;
  photoLabel: string;
  photoNote: string;
  projectsLabel: string;
  connectedTeamLabel: string;
  stats: { value: string; label: string }[];
  storyEyebrow: string;
  storyGhost: string;
  storyTitle: string;
  storyLines: { before: string; tag: string; after: string; color: string }[];
  principlesEyebrow: string;
  principlesTitle: string;
  principlesAccent: string;
  principles: { title: string; text: string }[];
  rolesEyebrow: string;
  rolesTitle: string;
  rolesDescription: string;
  roles: { title: string; text: string; tag: string }[];
  processEyebrow: string;
  processTitle: string;
  processDescription: string;
  process: { title: string; text: string; result: string }[];
  partnershipEyebrow: string;
  partnershipTitle: string;
  partnershipText: string;
  partnershipPoints: string[];
  promiseLabel: string;
  promiseTitle: string;
  promiseText: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

export const ABOUT_CONTENT: Record<AppLocale, AboutContent> = {
  en: {
    metadataTitle: "About Uplink Studio | Web Design & Development Team",
    metadataDescription: "Meet Uplink Studio — a focused web design and development team creating high-converting websites, e-commerce platforms and digital products for ambitious businesses and agencies.",
    metadataKeywords: ["about web design agency", "web development team", "website design studio", "digital product team", "web development partner", "Uplink Studio"],
    imageAlt: "Uplink Studio web design and development team collaborating on a website project",
    eyebrow: "ABOUT UPLINK STUDIO",
    heroTop: "A SMALL TEAM FOR",
    heroAccent: "BIG DIGITAL",
    heroBottom: "AMBITIONS",
    heroDescription: "Strategy, design and engineering stay in one conversation. You work directly with the people who think, design and build your product.",
    heroTags: ["#strategy", "#web design", "#development", "#growth"],
    primaryCta: "Start a project",
    secondaryCta: "How we work",
    photoLabel: "REAL PEOPLE. CLEAR RESPONSIBILITY.",
    photoNote: "One team from the first brief to launch and growth.",
    projectsLabel: "websites",
    connectedTeamLabel: "one connected team",
    stats: [
      { value: "200+", label: "websites delivered" },
      { value: "3+", label: "years building" },
      { value: "4+", label: "localisation languages" },
      { value: "100%", label: "accountable" },
    ],
    storyEyebrow: "WHY WE EXIST",
    storyGhost: "UPLINK",
    storyTitle: "WE TURN COMPLEX IDEAS INTO CLEAR DIGITAL PRODUCTS",
    storyLines: [
      { before: "A strong website begins with", tag: "#clarity", after: "— who it is for, what it must explain and what the visitor should do next.", color: "#ccff00" },
      { before: "We connect positioning with", tag: "#design", after: "and engineering, so the visual idea survives real content, mobile screens and everyday use.", color: "#8b5cf6" },
      { before: "Every decision is measured against a", tag: "#business result", after: ": more trust, better leads, stronger sales or a product that works without friction.", color: "#22d3ee" },
    ],
    principlesEyebrow: "OUR PRINCIPLES",
    principlesTitle: "THE WAY WE WORK IS PART OF",
    principlesAccent: "WHAT WE DELIVER",
    principles: [
      { title: "Clarity before pixels", text: "We define the audience, offer and key action before opening the design file." },
      { title: "Design with a job", text: "Every screen must explain, guide or persuade — decoration alone is never enough." },
      { title: "Build for real life", text: "Fast loading, responsive behaviour, editable content and clean integrations are part of the design." },
      { title: "Stay accountable", text: "You know what is happening, who owns it and what the next decision is." },
    ],
    rolesEyebrow: "ONE CONNECTED TEAM",
    rolesTitle: "FOUR DISCIPLINES. ONE SHARED OUTCOME.",
    rolesDescription: "No relay race between disconnected suppliers. Strategy, UX, visual design and development shape the same product together.",
    roles: [
      { title: "Strategy", text: "Research, positioning, structure and priorities that give the project a clear commercial direction.", tag: "#direction" },
      { title: "UX & Design", text: "Interfaces that feel distinctive, stay understandable and lead people toward action.", tag: "#experience" },
      { title: "Development", text: "Fast, secure and scalable implementation built for real content, devices and integrations.", tag: "#engineering" },
      { title: "Growth", text: "Analytics, SEO foundations and ongoing improvements after the first release.", tag: "#momentum" },
    ],
    processEyebrow: "HOW COLLABORATION FEELS",
    processTitle: "FROM AN UNCLEAR IDEA TO A PRODUCT READY TO WORK",
    processDescription: "A compact process keeps decisions moving without hiding complexity from you.",
    process: [
      { title: "Understand", text: "We unpack the business, audience, offer, constraints and the result the project must create.", result: "shared brief" },
      { title: "Structure", text: "We map the user journey, content hierarchy, pages and conversion path before visual polish.", result: "clear blueprint" },
      { title: "Design & build", text: "Design and development progress together with visible checkpoints and practical feedback.", result: "working product" },
      { title: "Launch & improve", text: "We test, measure, hand over and keep improving what creates the most value.", result: "measurable growth" },
    ],
    partnershipEyebrow: "A BETTER PARTNERSHIP",
    partnershipTitle: "NO BLACK BOX BETWEEN YOUR IDEA AND THE FINAL PRODUCT",
    partnershipText: "Good work needs honest conversations. We explain trade-offs, surface risks early and keep the project understandable for both technical and non-technical teams.",
    partnershipPoints: ["Direct contact with the people doing the work", "A visible scope, priorities and next steps", "Feedback translated into decisions, not endless revisions", "Launch documentation and a clear path for future development"],
    promiseLabel: "OUR PROMISE",
    promiseTitle: "WE CARE ABOUT WHAT HAPPENS AFTER THE SCREENSHOT.",
    promiseText: "The real test begins when customers use the site, your team edits it and campaigns send traffic. We design for that moment.",
    ctaEyebrow: "LET'S TALK",
    ctaTitle: "NEED A TEAM THAT CAN THINK AND BUILD?",
    ctaText: "Tell us what you are trying to change in your business. We will help turn it into a clear digital plan.",
    ctaButton: "Discuss your project",
  },
  ru: {
    metadataTitle: "О Uplink Studio | Команда веб-дизайна и разработки",
    metadataDescription: "Uplink Studio — команда веб-дизайна и разработки, которая создаёт продающие сайты, интернет-магазины и цифровые продукты для бизнеса и агентств.",
    metadataKeywords: ["команда разработки сайтов", "студия веб дизайна", "агентство разработки сайтов", "веб студия", "разработка цифровых продуктов", "Uplink Studio"],
    imageAlt: "Команда Uplink Studio работает над дизайном и разработкой сайта",
    eyebrow: "О UPLINK STUDIO",
    heroTop: "НЕБОЛЬШАЯ КОМАНДА ДЛЯ",
    heroAccent: "БОЛЬШИХ ЦИФРОВЫХ",
    heroBottom: "АМБИЦИЙ",
    heroDescription: "Стратегия, дизайн и разработка остаются в одном диалоге. Вы напрямую работаете с людьми, которые думают, проектируют и создают продукт.",
    heroTags: ["#стратегия", "#веб-дизайн", "#разработка", "#рост"],
    primaryCta: "Начать проект",
    secondaryCta: "Как мы работаем",
    photoLabel: "ЖИВЫЕ ЛЮДИ. ПОНЯТНАЯ ОТВЕТСТВЕННОСТЬ.",
    photoNote: "Одна команда — от первого брифа до запуска и развития.",
    projectsLabel: "сайтов",
    connectedTeamLabel: "единая команда",
    stats: [
      { value: "200+", label: "созданных сайтов" },
      { value: "3+", label: "года разработки" },
      { value: "4+", label: "языка локализации" },
      { value: "100%", label: "ответственности" },
    ],
    storyEyebrow: "ЗАЧЕМ МЫ СУЩЕСТВУЕМ",
    storyGhost: "UPLINK",
    storyTitle: "ПРЕВРАЩАЕМ СЛОЖНЫЕ ИДЕИ В ПОНЯТНЫЕ ЦИФРОВЫЕ ПРОДУКТЫ",
    storyLines: [
      { before: "Сильный сайт начинается с", tag: "#ясности", after: "— для кого он создан, что должен объяснить и какое действие должен сделать посетитель.", color: "#ccff00" },
      { before: "Мы соединяем позиционирование с", tag: "#дизайном", after: "и разработкой, чтобы визуальная идея выдерживала реальный контент, мобильные экраны и ежедневное использование.", color: "#8b5cf6" },
      { before: "Каждое решение проверяем через", tag: "#результат бизнеса", after: ": больше доверия, качественнее заявки, сильнее продажи или продукт без лишнего трения.", color: "#22d3ee" },
    ],
    principlesEyebrow: "НАШИ ПРИНЦИПЫ",
    principlesTitle: "КАК МЫ РАБОТАЕМ — ЧАСТЬ",
    principlesAccent: "ТОГО, ЧТО ВЫ ПОЛУЧАЕТЕ",
    principles: [
      { title: "Сначала ясность", text: "Определяем аудиторию, предложение и главное действие до открытия дизайн-макета." },
      { title: "Дизайн с задачей", text: "Каждый экран должен объяснять, направлять или убеждать — одного декора недостаточно." },
      { title: "Для реальной жизни", text: "Скорость, адаптивность, редактирование контента и интеграции входят в дизайн продукта." },
      { title: "Личная ответственность", text: "Вы знаете, что происходит, кто отвечает и какое решение нужно принять дальше." },
    ],
    rolesEyebrow: "ЕДИНАЯ КОМАНДА",
    rolesTitle: "ЧЕТЫРЕ ДИСЦИПЛИНЫ. ОДИН ОБЩИЙ РЕЗУЛЬТАТ.",
    rolesDescription: "Без эстафеты между разрозненными подрядчиками. Стратегия, UX, визуальный дизайн и разработка создают один продукт вместе.",
    roles: [
      { title: "Стратегия", text: "Исследование, позиционирование, структура и приоритеты, которые задают коммерческое направление.", tag: "#направление" },
      { title: "UX и дизайн", text: "Интерфейсы с характером, которые остаются понятными и ведут человека к действию.", tag: "#опыт" },
      { title: "Разработка", text: "Быстрая, безопасная и масштабируемая реализация для реального контента и интеграций.", tag: "#инженерия" },
      { title: "Рост", text: "Аналитика, SEO-основа и постоянные улучшения после первого релиза.", tag: "#динамика" },
    ],
    processEyebrow: "КАК ПРОХОДИТ СОТРУДНИЧЕСТВО",
    processTitle: "ОТ НЕЯСНОЙ ИДЕИ ДО ПРОДУКТА, ГОТОВОГО РАБОТАТЬ",
    processDescription: "Компактный процесс двигает решения вперёд и не прячет от вас сложность.",
    process: [
      { title: "Понять", text: "Разбираем бизнес, аудиторию, предложение, ограничения и результат, который должен создать проект.", result: "единый бриф" },
      { title: "Спроектировать", text: "Строим путь пользователя, иерархию контента, страницы и сценарий конверсии.", result: "ясный план" },
      { title: "Создать", text: "Дизайн и разработка идут вместе, с понятными контрольными точками и обратной связью.", result: "рабочий продукт" },
      { title: "Запустить и улучшать", text: "Тестируем, измеряем, передаём и развиваем то, что создаёт максимальную ценность.", result: "измеримый рост" },
    ],
    partnershipEyebrow: "ДРУГОЙ УРОВЕНЬ ПАРТНЁРСТВА",
    partnershipTitle: "БЕЗ ЧЁРНОГО ЯЩИКА МЕЖДУ ВАШЕЙ ИДЕЕЙ И ГОТОВЫМ ПРОДУКТОМ",
    partnershipText: "Хорошая работа требует честного диалога. Мы объясняем компромиссы, заранее показываем риски и делаем проект понятным для технических и бизнес-команд.",
    partnershipPoints: ["Прямой контакт с людьми, которые выполняют работу", "Прозрачные объём, приоритеты и следующие шаги", "Обратная связь превращается в решения, а не бесконечные правки", "Документация после запуска и понятный путь дальнейшего развития"],
    promiseLabel: "НАШЕ ОБЕЩАНИЕ",
    promiseTitle: "НАМ ВАЖНО, ЧТО ПРОИСХОДИТ ПОСЛЕ КРАСИВОГО СКРИНШОТА.",
    promiseText: "Настоящая проверка начинается, когда сайт используют клиенты, команда редактирует контент, а реклама приводит трафик. Мы проектируем именно для этого момента.",
    ctaEyebrow: "ДАВАЙТЕ ОБСУДИМ",
    ctaTitle: "НУЖНА КОМАНДА, КОТОРАЯ УМЕЕТ ДУМАТЬ И СОЗДАВАТЬ?",
    ctaText: "Расскажите, что хотите изменить в бизнесе. Мы поможем превратить задачу в ясный цифровой план.",
    ctaButton: "Обсудить проект",
  },
  uk: {
    metadataTitle: "Про Uplink Studio | Команда вебдизайну та розробки",
    metadataDescription: "Uplink Studio — команда вебдизайну та розробки, яка створює конверсійні сайти, інтернет-магазини й цифрові продукти для бізнесу та агенцій.",
    metadataKeywords: ["команда розробки сайтів", "студія вебдизайну", "агенція розробки сайтів", "вебстудія", "розробка цифрових продуктів", "Uplink Studio"],
    imageAlt: "Команда Uplink Studio працює над дизайном і розробкою сайту",
    eyebrow: "ПРО UPLINK STUDIO",
    heroTop: "НЕВЕЛИКА КОМАНДА ДЛЯ",
    heroAccent: "ВЕЛИКИХ ЦИФРОВИХ",
    heroBottom: "АМБІЦІЙ",
    heroDescription: "Стратегія, дизайн і розробка залишаються в одній розмові. Ви напряму працюєте з людьми, які думають, проєктують і створюють продукт.",
    heroTags: ["#стратегія", "#вебдизайн", "#розробка", "#зростання"],
    primaryCta: "Почати проєкт",
    secondaryCta: "Як ми працюємо",
    photoLabel: "ЖИВІ ЛЮДИ. ЗРОЗУМІЛА ВІДПОВІДАЛЬНІСТЬ.",
    photoNote: "Одна команда — від першого брифу до запуску й розвитку.",
    projectsLabel: "сайтів",
    connectedTeamLabel: "єдина команда",
    stats: [
      { value: "200+", label: "створених сайтів" },
      { value: "3+", label: "роки розробки" },
      { value: "4+", label: "мови локалізації" },
      { value: "100%", label: "відповідальності" },
    ],
    storyEyebrow: "НАВІЩО МИ ІСНУЄМО",
    storyGhost: "UPLINK",
    storyTitle: "ПЕРЕТВОРЮЄМО СКЛАДНІ ІДЕЇ НА ЗРОЗУМІЛІ ЦИФРОВІ ПРОДУКТИ",
    storyLines: [
      { before: "Сильний сайт починається з", tag: "#ясності", after: "— для кого його створено, що він має пояснити і яку дію повинен зробити відвідувач.", color: "#ccff00" },
      { before: "Ми поєднуємо позиціонування з", tag: "#дизайном", after: "і розробкою, щоб візуальна ідея витримувала реальний контент, мобільні екрани й щоденне використання.", color: "#8b5cf6" },
      { before: "Кожне рішення перевіряємо через", tag: "#результат бізнесу", after: ": більше довіри, якісніші заявки, сильніші продажі або продукт без зайвого тертя.", color: "#22d3ee" },
    ],
    principlesEyebrow: "НАШІ ПРИНЦИПИ",
    principlesTitle: "ЯК МИ ПРАЦЮЄМО — ЧАСТИНА",
    principlesAccent: "ТОГО, ЩО ВИ ОТРИМУЄТЕ",
    principles: [
      { title: "Спочатку ясність", text: "Визначаємо аудиторію, пропозицію та головну дію до відкриття дизайн-макета." },
      { title: "Дизайн із завданням", text: "Кожен екран має пояснювати, спрямовувати або переконувати — одного декору недостатньо." },
      { title: "Для реального життя", text: "Швидкість, адаптивність, редагування контенту та інтеграції входять у дизайн продукту." },
      { title: "Особиста відповідальність", text: "Ви знаєте, що відбувається, хто відповідає і яке рішення потрібне далі." },
    ],
    rolesEyebrow: "ЄДИНА КОМАНДА",
    rolesTitle: "ЧОТИРИ ДИСЦИПЛІНИ. ОДИН СПІЛЬНИЙ РЕЗУЛЬТАТ.",
    rolesDescription: "Без естафети між розрізненими підрядниками. Стратегія, UX, візуальний дизайн і розробка створюють один продукт разом.",
    roles: [
      { title: "Стратегія", text: "Дослідження, позиціонування, структура та пріоритети, що задають комерційний напрям.", tag: "#напрям" },
      { title: "UX і дизайн", text: "Інтерфейси з характером, які залишаються зрозумілими та ведуть людину до дії.", tag: "#досвід" },
      { title: "Розробка", text: "Швидка, безпечна й масштабована реалізація для реального контенту та інтеграцій.", tag: "#інженерія" },
      { title: "Зростання", text: "Аналітика, SEO-основа та постійні покращення після першого релізу.", tag: "#динаміка" },
    ],
    processEyebrow: "ЯК ВІДБУВАЄТЬСЯ СПІВПРАЦЯ",
    processTitle: "ВІД НЕЧІТКОЇ ІДЕЇ ДО ПРОДУКТУ, ГОТОВОГО ПРАЦЮВАТИ",
    processDescription: "Компактний процес рухає рішення вперед і не приховує від вас складність.",
    process: [
      { title: "Зрозуміти", text: "Розбираємо бізнес, аудиторію, пропозицію, обмеження та результат, який має створити проєкт.", result: "спільний бриф" },
      { title: "Спроєктувати", text: "Будуємо шлях користувача, ієрархію контенту, сторінки та сценарій конверсії.", result: "чіткий план" },
      { title: "Створити", text: "Дизайн і розробка рухаються разом, із зрозумілими контрольними точками та зворотним зв’язком.", result: "робочий продукт" },
      { title: "Запустити й покращувати", text: "Тестуємо, вимірюємо, передаємо й розвиваємо те, що створює найбільшу цінність.", result: "вимірюване зростання" },
    ],
    partnershipEyebrow: "ІНШИЙ РІВЕНЬ ПАРТНЕРСТВА",
    partnershipTitle: "БЕЗ ЧОРНОЇ СКРИНЬКИ МІЖ ВАШОЮ ІДЕЄЮ ТА ГОТОВИМ ПРОДУКТОМ",
    partnershipText: "Хороша робота потребує чесного діалогу. Ми пояснюємо компроміси, завчасно показуємо ризики й робимо проєкт зрозумілим для технічних і бізнес-команд.",
    partnershipPoints: ["Прямий контакт із людьми, які виконують роботу", "Прозорі обсяг, пріоритети та наступні кроки", "Зворотний зв’язок перетворюється на рішення, а не нескінченні правки", "Документація після запуску й зрозумілий шлях подальшого розвитку"],
    promiseLabel: "НАША ОБІЦЯНКА",
    promiseTitle: "НАМ ВАЖЛИВО, ЩО ВІДБУВАЄТЬСЯ ПІСЛЯ КРАСИВОГО СКРИНШОТА.",
    promiseText: "Справжня перевірка починається, коли сайт використовують клієнти, команда редагує контент, а реклама приводить трафік. Ми проєктуємо саме для цього моменту.",
    ctaEyebrow: "ПОГОВОРІМО",
    ctaTitle: "ПОТРІБНА КОМАНДА, ЯКА ВМІЄ ДУМАТИ Й СТВОРЮВАТИ?",
    ctaText: "Розкажіть, що хочете змінити в бізнесі. Ми допоможемо перетворити завдання на чіткий цифровий план.",
    ctaButton: "Обговорити проєкт",
  },
  pl: {
    metadataTitle: "O Uplink Studio | Zespół projektowania i tworzenia stron",
    metadataDescription: "Uplink Studio to zespół projektowania i tworzenia stron, sklepów internetowych oraz produktów cyfrowych dla firm i agencji.",
    metadataKeywords: ["zespół tworzenia stron", "studio projektowania stron", "agencja tworzenia stron", "projektowanie stron internetowych", "rozwój produktów cyfrowych", "Uplink Studio"],
    imageAlt: "Zespół Uplink Studio pracujący nad projektem i budową strony internetowej",
    eyebrow: "O UPLINK STUDIO",
    heroTop: "MAŁY ZESPÓŁ DLA",
    heroAccent: "DUŻYCH CYFROWYCH",
    heroBottom: "AMBICJI",
    heroDescription: "Strategia, projektowanie i wdrożenie pozostają w jednej rozmowie. Pracujesz bezpośrednio z ludźmi, którzy myślą, projektują i budują produkt.",
    heroTags: ["#strategia", "#projektowanie", "#wdrożenie", "#wzrost"],
    primaryCta: "Rozpocznij projekt",
    secondaryCta: "Jak pracujemy",
    photoLabel: "PRAWDZIWI LUDZIE. JASNA ODPOWIEDZIALNOŚĆ.",
    photoNote: "Jeden zespół od pierwszego briefu po start i rozwój.",
    projectsLabel: "stron",
    connectedTeamLabel: "jeden zespół",
    stats: [
      { value: "200+", label: "stworzonych stron" },
      { value: "3+", label: "lata tworzenia" },
      { value: "4+", label: "języki lokalizacji" },
      { value: "100%", label: "odpowiedzialności" },
    ],
    storyEyebrow: "PO CO ISTNIEJEMY",
    storyGhost: "UPLINK",
    storyTitle: "ZAMIENIAMY ZŁOŻONE POMYSŁY W CZYTELNE PRODUKTY CYFROWE",
    storyLines: [
      { before: "Mocna strona zaczyna się od", tag: "#jasności", after: "— dla kogo powstaje, co ma wyjaśnić i co odwiedzający powinien zrobić dalej.", color: "#ccff00" },
      { before: "Łączymy pozycjonowanie z", tag: "#projektem", after: "i wdrożeniem, aby pomysł wizualny działał z prawdziwą treścią, na telefonie i w codziennym użyciu.", color: "#8b5cf6" },
      { before: "Każdą decyzję oceniamy przez", tag: "#wynik biznesowy", after: ": większe zaufanie, lepsze leady, mocniejszą sprzedaż lub produkt bez zbędnych tarć.", color: "#22d3ee" },
    ],
    principlesEyebrow: "NASZE ZASADY",
    principlesTitle: "SPOSÓB PRACY JEST CZĘŚCIĄ",
    principlesAccent: "TEGO, CO DOSTARCZAMY",
    principles: [
      { title: "Najpierw jasność", text: "Określamy odbiorców, ofertę i najważniejszą akcję przed otwarciem pliku projektowego." },
      { title: "Projekt ma zadanie", text: "Każdy ekran powinien wyjaśniać, prowadzić lub przekonywać — dekoracja nie wystarczy." },
      { title: "Budujemy do użytku", text: "Szybkość, responsywność, edycja treści i integracje są częścią projektu." },
      { title: "Bierzemy odpowiedzialność", text: "Wiesz, co się dzieje, kto za to odpowiada i jaka decyzja jest następna." },
    ],
    rolesEyebrow: "JEDEN ZESPÓŁ",
    rolesTitle: "CZTERY DYSCYPLINY. JEDEN WSPÓLNY REZULTAT.",
    rolesDescription: "Bez sztafety między przypadkowymi wykonawcami. Strategia, UX, projektowanie i wdrożenie wspólnie kształtują ten sam produkt.",
    roles: [
      { title: "Strategia", text: "Badania, pozycjonowanie, struktura i priorytety nadające projektowi kierunek biznesowy.", tag: "#kierunek" },
      { title: "UX i projekt", text: "Interfejsy z charakterem, które pozostają zrozumiałe i prowadzą użytkownika do działania.", tag: "#doświadczenie" },
      { title: "Wdrożenie", text: "Szybka, bezpieczna i skalowalna realizacja dla realnych treści oraz integracji.", tag: "#inżynieria" },
      { title: "Wzrost", text: "Analityka, fundamenty SEO i ciągłe ulepszenia po pierwszym uruchomieniu.", tag: "#momentum" },
    ],
    processEyebrow: "JAK WYGLĄDA WSPÓŁPRACA",
    processTitle: "OD NIEJASNEGO POMYSŁU DO PRODUKTU GOTOWEGO DO PRACY",
    processDescription: "Kompaktowy proces przyspiesza decyzje i nie ukrywa przed Tobą złożoności.",
    process: [
      { title: "Zrozumieć", text: "Poznajemy biznes, odbiorców, ofertę, ograniczenia i rezultat, który projekt ma stworzyć.", result: "wspólny brief" },
      { title: "Ułożyć strukturę", text: "Mapujemy ścieżkę użytkownika, hierarchię treści, strony i drogę do konwersji.", result: "czytelny plan" },
      { title: "Zaprojektować i zbudować", text: "Projekt i wdrożenie idą razem, z widocznymi etapami oraz praktycznym feedbackiem.", result: "działający produkt" },
      { title: "Uruchomić i rozwijać", text: "Testujemy, mierzymy, przekazujemy i poprawiamy to, co tworzy największą wartość.", result: "mierzalny wzrost" },
    ],
    partnershipEyebrow: "LEPSZE PARTNERSTWO",
    partnershipTitle: "BEZ CZARNEJ SKRZYNKI MIĘDZY TWOIM POMYSŁEM A GOTOWYM PRODUKTEM",
    partnershipText: "Dobra praca wymaga szczerej rozmowy. Wyjaśniamy kompromisy, wcześnie pokazujemy ryzyka i sprawiamy, że projekt jest zrozumiały dla zespołów technicznych i biznesowych.",
    partnershipPoints: ["Bezpośredni kontakt z ludźmi wykonującymi pracę", "Widoczny zakres, priorytety i kolejne kroki", "Feedback zamieniany w decyzje, a nie niekończące się poprawki", "Dokumentacja po starcie i jasna droga dalszego rozwoju"],
    promiseLabel: "NASZA OBIETNICA",
    promiseTitle: "LICZY SIĘ TO, CO DZIEJE SIĘ PO ŁADNYM SCREENSHOCIE.",
    promiseText: "Prawdziwy test zaczyna się, gdy klienci korzystają ze strony, zespół edytuje treści, a kampanie wysyłają ruch. Projektujemy właśnie na ten moment.",
    ctaEyebrow: "POROZMAWIAJMY",
    ctaTitle: "POTRZEBUJESZ ZESPOŁU, KTÓRY POTRAFI MYŚLEĆ I BUDOWAĆ?",
    ctaText: "Opowiedz, co chcesz zmienić w swojej firmie. Pomożemy zamienić zadanie w jasny plan cyfrowy.",
    ctaButton: "Omów projekt",
  },
};
