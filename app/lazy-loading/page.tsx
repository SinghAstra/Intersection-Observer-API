import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

function LazyLoading() {
  return (
    <main className="flex min-h-screen flex-col gap-2 items-center justify-center p-4 md:p-8 lg:p-12">
      <h1 className="text-4xl mb-2 text-center">
        Lazy Loading Images means to load Image only once they are visible or
        about to be visible in viewport. This Improves initial page load and
        thereby performance and user experience.
      </h1>
      <p className="text-lg text-muted-foreground mb-2 text-center max-w-2xl">
        In order to observer below sections Check your browser&apos;s network
        tab to observe when image requests are made.
      </p>
      <Link
        className={cn(
          buttonVariants({ variant: "outline" }),
          "hover:bg-muted/40"
        )}
        href="/lazy-loading/next-image"
      >
        Lazy Loading - Next Image
      </Link>
      <Link
        className={cn(
          buttonVariants({ variant: "outline" }),
          "hover:bg-muted/40"
        )}
        href="/lazy-loading/image-with-loading"
      >
        Lazy Loading - img with loading attribute
      </Link>
      <Link
        className={cn(
          buttonVariants({ variant: "outline" }),
          "hover:bg-muted/40"
        )}
        href="/lazy-loading/intersection-observer"
      >
        Lazy Loading - with Intersection Observer
      </Link>
    </main>
  );
}

export default LazyLoading;
