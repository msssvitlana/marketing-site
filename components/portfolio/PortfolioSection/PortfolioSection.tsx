"use client";

import Icon from "@/components/ui/Icon/Icon";
import styles from "./PortfolioSection.module.css";
import Gallery from "../Gallery/Gallery";
import Button from "@/components/ui/Button/Button";
import React, { useState } from "react";
import { GalleryImage } from "@/types/gallery";

type PortfolioSectionProps = {
  anchor: string;
  accent: string;
  title: string;
  images: GalleryImage[];
  classNameSection?: string;
};

const PortfolioSection = ({
  anchor,
  accent,
  title,
  images,
  classNameSection,
}: PortfolioSectionProps) => {
  const [isOpenGallery, setIsOpenGallery] = useState(false);

  const toggleGallery = () => setIsOpenGallery((prev) => !prev);

  return (
    <section
      id={anchor}
      className={`${styles.sectionPortfolio}  ${classNameSection ?? ""} `}
    >
      <div className="container">
        <div
          className={`${styles.sectionHeader} ${isOpenGallery ? styles.open : ""}`}
        >
          <h2 className={styles.sectionTitle}>
            <span className={`accent ${styles.sectionTitleNormal}`}>
              {accent}
            </span>{" "}
            {title}
          </h2>
          <Button
            onClick={toggleGallery}
            className={`${styles.sectionBtn} ${isOpenGallery ? styles.open : ""}`}
            type="button"
            aria-label={
              isOpenGallery ? "Сховати зображення" : "Показати зображення"
            }
            aria-expanded={isOpenGallery}
          >
            <Icon
              className={styles.sectionBtnIcon}
              width={24}
              height={24}
              name="arrow"
            />
          </Button>
        </div>
        <div
          className={`${styles.galleryWrapper} ${
            isOpenGallery ? styles.open : ""
          }`}
        >
          <Gallery images={images} />
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
