"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageItem } from "@/interfaces/infinite-scrolling";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";

const InfiniteScrolling = () => {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef<HTMLDivElement>(null);
  const itemsPerPage = 12;

  // Function to fetch images from our paginated local API route
  const fetchMoreImages = useCallback(async (pageNumber: number) => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/images?page=${pageNumber}&limit=${itemsPerPage}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      const newImages: ImageItem[] = data.images;
      const apiHasMore: boolean = data.hasMore;

      if (newImages.length === 0) {
        setHasMore(false);
      } else {
        setImages((prevImages) => [...prevImages, ...newImages]);
        setHasMore(apiHasMore);
      }
    } catch (error) {
      console.log("Failed to fetch images");
      if (error instanceof Error) {
        console.log("error.stack is ", error.stack);
        console.log("error.message is ", error.message);
      }
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasMore || !loaderRef.current) return;

    const observerOptions = {
      root: null,
      rootMargin: "20px",
      threshold: 1.0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && !loading) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );
    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
      observer.disconnect();
    };
  }, [loading, hasMore]);

  useEffect(() => {
    fetchMoreImages(page);
  }, [page, fetchMoreImages]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        Infinite Image Scroll (Paginated Local Images)
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <Card key={image.id} className="overflow-hidden rounded-lg shadow-md">
            <CardContent className="p-0">
              <Image
                src={image.url || "/placeholder.jpg"}
                alt={image.alt}
                width={400}
                height={300}
                className="w-full h-auto object-cover aspect-square"
                priority={false}
                loading="lazy"
              />
            </CardContent>
          </Card>
        ))}
        {/* Loading skeletons when data is being fetched */}
        {loading &&
          Array.from({ length: 4 }).map((_, index) => (
            <Card
              key={`skeleton-${index}`}
              className="overflow-hidden rounded-lg shadow-md"
            >
              <CardContent className="p-0">
                <Skeleton className="w-full h-[300px] aspect-square" />
              </CardContent>
            </Card>
          ))}
      </div>
      {/* The loading indicator element that the Intersection Observer watches */}
      {hasMore && (
        <div ref={loaderRef} className="flex justify-center py-8">
          {loading ? (
            <p className="text-lg text-muted-foreground">
              Loading more images...
            </p>
          ) : (
            <p className="text-lg text-muted-foreground">
              Scroll down to load more
            </p>
          )}
        </div>
      )}
      {!hasMore && !loading && (
        <div className="flex justify-center py-8">
          <p className="text-lg text-muted-foreground">
            You&apos;ve reached the end of the available images!
          </p>
        </div>
      )}
    </div>
  );
};

export default InfiniteScrolling;
