"use client";

import { GalleryImage } from "@/types/gallery";
import styles from "./Gallery.module.css";
import Image from "next/image";
import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import Icon from "@/components/ui/Icon/Icon";

type GalleryProps = {
  images: GalleryImage[];
};

const Gallery = ({ images }: GalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const selectedImage = images[currentIndex];

  const totalCount = images.length;

  const currentCount = currentIndex + 1;

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) setCurrentIndex(currentIndex + 1);
  };

  console.log(images);
  console.log(currentIndex);
  console.log(selectedImage);

  return (
    <section className={styles.sectionGallery}>
      <div className={styles.galleryPreview}>
        <Button
          type="button"
          className={styles.galleryBtn}
          aria-label="Попереднє зображення"
          onClick={handlePrev}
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
        >
          <Icon
            width={24}
            height={24}
            name="arrow"
            className={styles.galleryNextBtnIcon}
          />
        </Button>
      </div>

      <ul className={styles.galleryThumbnails}>
        {images.map(({ id, alt, src }) => (
          <li className={styles.galleryThumbnailsItem} key={id}>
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
