import {
  CompanyAdvantage,
  CompanyPrinciple,
  CompanyService,
  CompanyStat,
  CompanyWorkProcessStep,
  CompanyFeature,
} from "@/types/company";

export const companyPhone = "+380673327701";

export const companyStats: CompanyStat[] = [
  {
    id: "experience",
    value: "10+",
    label: "Років досвіду",
  },
  {
    id: "projects",
    value: "50+",
    label: "Реалізованих проєктів",
  },
  {
    id: "services",
    value: "4+",
    label: "Напрямки послуг",
  },
  {
    id: "clients",
    value: "30+",
    label: "Задоволених клієнтів",
  },
];

export const companyPrinciples: CompanyPrinciple[] = [
  {
    id: "quality",
    title: "Висока якість",
    description:
      "Перевірені матеріали та сучасне обладнання для найкращого результату.",
    icon: "quality",
  },
  {
    id: "lightbulb",
    title: "Креативні рішення",
    description:
      "Втілюємо нестандартні ідеї, що допоможуть вашому бренду виділитися.",
    icon: "lightbulb",
  },
  {
    id: "clipboard-check",
    title: "Гарантія якості",
    description:
      "Надаємо гарантію на всі виготовлені конструкції та виконані роботи.",
    icon: "clipboard_check",
  },
  {
    id: "stopwatch",
    title: "Дотримання термінів",
    description:
      "Цінуємо ваш час. Гарантуємо виконання всіх робіт чітко в обумовлені строки.",
    icon: "stopwatch",
  },
];

export const companyAdvantages: CompanyAdvantage[] = [
  {
    id: "production",
    description: "Власне виробництво повного циклу.",
  },
  {
    id: "full-service",
    description: "Комплексний підхід до реалізації проєктів.",
  },
  {
    id: "experience",
    description: "Досвід роботи з різними сферами бізнесу.",
  },
  {
    id: "installation",
    description: "Професійний монтаж та встановлення.",
  },
  {
    id: "support",
    description: "Консультації та підтримка на всіх етапах.",
  },
];

export const companyFeatures: CompanyFeature[] = [
  {
    id: "approach",
    label: "Комплексний підхід",
    icon: "approach",
  },
  {
    id: "individual",
    label: "Індивідуальні рішення",
    icon: "individual",
  },
  {
    id: "project",
    label: "Складні проєкти",
    icon: "project",
  },
  {
    id: "team",
    label: "Досвідчена команда",
    icon: "team",
  },
];

export const companyServices: CompanyService[] = [
  {
    id: "print",
    anchor: "print-large-format",
    photo: "/images/portfolio/printing/rescue-vehicle-branding.avif",
    title: "Поліграфія і широкоформатний друк",
    description:
      "Професійні рішення для створення будь-якої друкованої продукції — від базових матеріалів до складних багатосторінкових та брендованих виробів. Забезпечуємо повний цикл: від підбору матеріалів і технологій до виготовлення та монтажу, гарантуючи оптимальний результат за якістю, термінами та бюджетом.",
  },
  {
    id: "window",
    anchor: "window-display-decor",
    photo: "/images/portfolio/printing/rescue-vehicle-branding.avif",
    title: "Оформлення вітрин і декор інтер'єру",
    description:
      "Професійне рішення для перетворення вікон магазинів та офісів на функціональні елементи маркетингу та інтер’єру. Послуга охоплює повний цикл робіт: від зовнішнього брендування фасадів до внутрішнього зонування простору.",
  },
  {
    id: "outdoor",
    anchor: "outdoor-advertising",
    photo: "/images/portfolio/printing/rescue-vehicle-branding.avif",
    title: "Зовнішня реклама",
    description:
      "Комплексні рішення для створення ефективної зовнішньої реклами будь-якого масштабу — від локальних вивісок до великих рекламних конструкцій. Використовуємо сучасні технології, якісні матеріали та професійну світлотехніку, щоб забезпечити максимальну видимість і довговічність ваших рекламних рішень.",
  },
  {
    id: "nonpromo",
    anchor: "non-promotional-products",
    photo: "/images/portfolio/printing/rescue-vehicle-branding.avif",
    title: "Нерекламна продукція",
    description:
      "Функціональні рішення для облаштування комерційних та офісних просторів, що поєднують практичність і сучасний вигляд. Від індивідуальних металоконструкцій до систем освітлення та підсвітки — створюємо елементи, які покращують простір, підвищують комфорт і підкреслюють стиль вашого бізнесу.",
  },
];

export const workProcess: CompanyWorkProcessStep[] = [
  {
    id: "task-analysis",
    stepIcon: {
      icon: "step-1",
      width: 25,
    },
    title: "Аналіз задачі",
    description: "Детально вивчаємо ваші потреби та цілі проєкту.",
  },
  {
    id: "concept-development",
    stepIcon: {
      icon: "step-2",
      width: 38,
    },
    title: "Розробка концепції",
    description: "Створюємо дизайн-проєкт з урахуванням ваших побажань.",
  },
  {
    id: "production",
    stepIcon: {
      icon: "step-3",
      width: 37,
    },
    title: "Виробництво",
    description: "Використовуємо сучасне обладнання та якісні матеріали.",
  },
  {
    id: "implementation",
    stepIcon: {
      icon: "step-4",
      width: 40,
    },
    title: "Монтаж / реалізація",
    description:
      "Виконуємо професійний монтаж та забезпечуємо якісний результат.",
  },
];
