import React from "react";

const ImageWithLoading = () => {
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
    <div>
      <div className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 lg:p-12">
        <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl">
          Check your browser&apos;s network tab to observe when image requests
          are made.
        </p>
        <div className="grid gap-8 max-w-4xl w-full">
          {images.map((image) => (
            <div
              key={image.id}
              className="w-full bg-muted/40 rounded overflow-hidden shadow-lg"
            >
              <img
                src={image.src}
                loading="lazy"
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
    </div>
  );
};

export default ImageWithLoading;
