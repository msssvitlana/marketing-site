import { GalleryImage } from "./gallery";

export type PortfolioSectionData = {
  id: string;
  anchor: string;
  accent: string;
  title: string;
  images: GalleryImage[];
};
