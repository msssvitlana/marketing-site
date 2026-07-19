import {
  CompanyAdvantage,
  CompanyPrinciple,
  CompanyStat,
} from "@/types/company";

export const COMPANY_PHONE = "+380673327701";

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
    id: "analytics",
    title: "Висока якість",
    description:
      "Перевірені матеріали та сучасне обладнання для найкращого результату.",
    icon: "analytics",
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
