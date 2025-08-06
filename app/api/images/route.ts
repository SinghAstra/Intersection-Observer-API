import { ImageItem } from "@/interfaces/infinite-scrolling";
import { NextResponse } from "next/server";

// Simulate a database or a large dataset of 100 images
// In a real application, this data would come from a database or external service
const ALL_IMAGES: ImageItem[] = Array.from({ length: 100 }).map((_, i) => {
  const randomNumber = Math.floor(Math.random() * 8) + 1;
  return {
    id: `random-image-${i + 1}`,
    url: `/image-${randomNumber}.jpg`,
    alt: `Random image ${randomNumber}`,
  };
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "12", 10);

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedImages = ALL_IMAGES.slice(startIndex, endIndex);

  const hasMore = endIndex < ALL_IMAGES.length;

  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({
    images: paginatedImages,
    hasMore: hasMore,
    currentPage: page,
    totalPages: Math.ceil(ALL_IMAGES.length / limit),
    totalItems: ALL_IMAGES.length,
  });
}
