import React from "react";
import LazyImage from "./lazy-image";

const IntersectionObserver = () => {
  const images = [
    {
      id: 1,
      src: "/image-1.jpg",
      width: 600,
      height: 400,
    },
    {
      id: 2,
      src: "/image-2.jpg",
      width: 500,
      height: 300,
    },
    {
      id: 3,
      src: "/image-3.jpg",
      width: 700,
      height: 500,
    },
    {
      id: 4,
      src: "/image-4.jpg",
      width: 550,
      height: 350,
    },
    {
      id: 5,
      src: "/image-5.jpg",
      width: 650,
      height: 450,
    },
    {
      id: 6,
      src: "/image-6.jpg",
      width: 580,
      height: 380,
    },
    {
      id: 7,
      src: "/image-7.jpg",
      width: 620,
      height: 420,
    },
    {
      id: 8,
      src: "/image-8.jpg",
      width: 520,
      height: 320,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 lg:p-12">
      <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl">
        This page demonstrates custom lazy loading using the Intersection
        Observer API. Images will only load when they enter the viewport.
        Observe the network tab to see image requests as you scroll.
      </p>
      <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl">
        The root margin in this case is `0px` for demonstration purposes. In
        real world project one will set it to like 200px in order to load the
        images that are bout to be visible in the viewport.
      </p>
      <div className="grid gap-8 max-w-4xl w-full">
        {images.map((image) => (
          <div
            key={image.id}
            className="w-full bg-muted/40 rounded overflow-hidden shadow-lg"
            style={{ minHeight: image.height }}
          >
            <LazyImage
              src={image.src}
              alt="Image"
              width={image.width}
              height={image.height}
              className="w-full h-auto object-cover"
            />
            <div className="p-4 text-center text-sm ">Image {image.id}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntersectionObserver;
