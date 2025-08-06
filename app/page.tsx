import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col gap-4 items-center justify-center">
      <p className="text-4xl">Intersection Observer API</p>
      <Link
        className={cn(
          buttonVariants({ variant: "outline" }),
          "hover:bg-muted/40"
        )}
        href="/lazy-loading"
      >
        Lazy Loading
      </Link>
      <Link
        className={cn(
          buttonVariants({ variant: "outline" }),
          "hover:bg-muted/40"
        )}
        href="/infinite-scrolling"
      >
        Infinite Scrolling
      </Link>
    </div>
  );
};

export default Home;
