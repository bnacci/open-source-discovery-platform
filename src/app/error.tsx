"use client";

import { Button } from "@/components/shared/Button";
import { useEffect } from "react";

// Only a fixed message is shown: the error itself may contain details
// that visitors shouldn't see.
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Something went wrong</h1>
        <p>This page couldn&apos;t be loaded. Please try again.</p>
      </div>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <Button type="button" onClick={() => retry()}>
          Try again
        </Button>
        <Button isLink href="/" variant="outline">
          Go to the home page
        </Button>
      </div>
    </div>
  );
}
