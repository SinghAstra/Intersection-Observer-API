"use client";
import type React from "react";
import { useEffect, useRef, useState } from "react";

interface LazyImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

const LazyImage = ({ src, alt, width, height, className }: LazyImageProps) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!imageRef.current) {
      return;
    }

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.0,
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    observer.observe(imageRef.current);

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [src, imageRef]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  console.log("imageSrc is ", imageSrc);
  console.log("imageRef.current is ", imageRef.current);

  return (
    <img
      ref={imageRef}
      src={imageSrc === null ? "/placeholder.jpg" : imageSrc}
      alt={alt}
      width={width}
      height={height}
      className={`${className} transition-opacity duration-500 ${
        isLoaded ? "opacity-100" : "opacity-0"
      }`}
      onLoad={handleImageLoad}
    />
  );
};

export default LazyImage;
