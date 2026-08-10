import { PortfolioSectionData } from "@/types/portfolio";
import { printingGallery } from "./gallery";

export const portfolioSections: PortfolioSectionData[] = [
  {
    id: "printing",
    anchor: "print-large-format",
    accent: "Поліграфія і",
    title: "широкоформатний друк",
    images: printingGallery,
  },
  {
    id: "windows",
    anchor: "window-display-decor",
    accent: "Оформлення вітрин і",
    title: "декор інтер'єру",
    images: printingGallery,
  },
  {
    id: "outdoor",
    anchor: "outdoor-advertising",
    accent: "Зовнішня",
    title: "реклама",
    images: printingGallery,
  },
  {
    id: "nonpromo",
    anchor: "non-promotional-products",
    accent: "Нерекламна",
    title: "продукція",
    images: printingGallery,
  },
];
