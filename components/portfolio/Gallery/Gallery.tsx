"use client";

import { GalleryImage } from "@/types/gallery";
import styles from "./Gallery.module.css";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button/Button";
import Icon from "@/components/ui/Icon/Icon";

type GalleryProps = {
  images: GalleryImage[];
};

const Gallery = ({ images }: GalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const thumbnailsRef = useRef<HTMLUListElement>(null);

  const handleScrollCheck = () => {
    const isMobile = window.matchMedia("(max-width: 767px)");

    if (!isMobile.matches) return;

    const thumbnails = thumbnailsRef.current;

    if (!thumbnails) return;
    const thumbnailsRect = thumbnails.getBoundingClientRect();

    const thumbnailsCenter = thumbnailsRect.left + thumbnailsRect.width / 2;

    const thumbnailItems = thumbnails.querySelectorAll("li");

    let closestIndex = 0;
    let closestDistance = Infinity;

    thumbnailItems.forEach((item, index) => {
      const rect = item.getBoundingClientRect();

      const center = rect.left + rect.width / 2;

      const distance = Math.abs(center - thumbnailsCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCurrentIndex(closestIndex);
  };

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1440px)");

    if (!isDesktop.matches) return;

    const thumbnails = thumbnailsRef.current;

    if (!thumbnails) return;

    const thumbnailItems = thumbnails.querySelectorAll("li");

    const selectedThumbnail = thumbnailItems[currentIndex];

    if (!selectedThumbnail) return;

    const thumbnailsRect = thumbnails.getBoundingClientRect();
    const selectedThumbnailRect = selectedThumbnail.getBoundingClientRect();

    const thumbnailsCenter = thumbnailsRect.left + thumbnailsRect.width / 2;

    const selectedThumbnailCenter =
      selectedThumbnailRect.left + selectedThumbnailRect.width / 2;

    const distance = selectedThumbnailCenter - thumbnailsCenter;

    thumbnails.scrollLeft += distance;
  }, [currentIndex]);

  const selectedImage = images[currentIndex];

  const totalCount = images.length;

  const currentCount = currentIndex + 1;

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handleClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className={styles.sectionGallery}>
      <div className={styles.galleryPreview}>
        <Button
          type="button"
          className={styles.galleryBtn}
          aria-label="Попереднє зображення"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          <Icon
            width={24}
            height={24}
            name="arrow"
            className={styles.galleryPrevBtnIcon}
          />
        </Button>
        <Image
          className={styles.galleryPreviewImage}
          alt={selectedImage.alt}
          width={704}
          height={469}
          src={selectedImage.src}
        />
        <Button
          type="button"
          className={styles.galleryBtn}
          aria-label="Наступне зображення"
          onClick={handleNext}
          disabled={currentIndex === images.length - 1}
        >
          <Icon
            width={24}
            height={24}
            name="arrow"
            className={styles.galleryNextBtnIcon}
          />
        </Button>
      </div>

      <ul
        className={styles.galleryThumbnails}
        ref={thumbnailsRef}
        onScroll={handleScrollCheck}
      >
        {images.map(({ id, alt, src }, index) => (
          <li
            className={`${styles.galleryThumbnailsItem} ${
              currentIndex === index ? styles.galleryThumbnailsItemActive : ""
            }`}
            key={id}
            onClick={() => handleClick(index)}
          >
            <Image
              className={styles.galleryThumbnailsImage}
              src={src}
              width={314}
              height={191}
              alt={alt}
            />
          </li>
        ))}
      </ul>
      <p className={styles.galleryControlsCount}>
        {currentCount} / {totalCount}
      </p>
    </section>
  );
};

export default Gallery;
